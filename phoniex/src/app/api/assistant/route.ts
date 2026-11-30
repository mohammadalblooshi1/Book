// PHONIEX AI assistant: turns a request ("a test registration form for grade 8",
// "remind me to call the clinic tomorrow at 9") into a form, reminder or appointment.
// Uses Claude through the Vercel AI Gateway (AI_GATEWAY_API_KEY). Without a key, or if the
// call fails, it answers 503 and the page falls back to its built-in templates.

const GATEWAY = "https://ai-gateway.vercel.sh/v1";
const hits = new Map<string, number[]>();
let cachedModel: string | null = null;

function limited(ip: string) {
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < 60 * 60 * 1000);
  list.push(now);
  hits.set(ip, list);
  return list.length > 40;
}

async function pickModel(key: string) {
  if (process.env.AI_GATEWAY_MODEL) return process.env.AI_GATEWAY_MODEL;
  if (cachedModel) return cachedModel;
  try {
    const r = await fetch(`${GATEWAY}/models`, { headers: { Authorization: `Bearer ${key}` }, signal: AbortSignal.timeout(8000) });
    const ids: string[] = ((await r.json()) as { data?: { id: string }[] }).data?.map((m) => m.id) ?? [];
    const claude = ids.filter((id) => id.startsWith("anthropic/claude"));
    const ver = (id: string) => Number((id.match(/(\d+)[.-](\d+)/) ?? [, "0", "0"]).slice(1).join("."));
    const best = (k: string) => claude.filter((id) => id.includes(k)).sort((a, b) => ver(b) - ver(a))[0];
    cachedModel = best("sonnet") ?? best("haiku") ?? claude[0] ?? "anthropic/claude-sonnet-4.5";
  } catch {
    cachedModel = "anthropic/claude-sonnet-4.5";
  }
  return cachedModel;
}

const SYSTEM = `You are PHONIEX AI, the assistant inside PHONIEX Intelligence, a UAE booking platform.
You help people create FORMS, REMINDERS and APPOINTMENTS for any field (education, hospitals and clinics, business, events, salons, restaurants and more).
Reply in the user's language (Arabic or English). Today is {TODAY} (UAE time, GMT+4).
Always answer with ONE JSON object and nothing else:
{"type":"form"|"reminder"|"appointment"|"answer",
 "reply":"one or two friendly sentences",
 "form":{"title":"","description":"","fields":[{"label":"","type":"short|long|email|phone|number|date|time|select|radio|checkbox|rating|yesno|file","required":true,"options":["..."]}]},
 "reminder":{"title":"","date":"YYYY-MM-DD","time":"HH:MM","repeat":"none|daily|weekly|monthly","note":""},
 "appointment":{"title":"","with":"","date":"YYYY-MM-DD","time":"HH:MM","minutes":30,"place":"","note":""},
 "suggestions":["3 to 5 short follow-up ideas the user can tap"]}
Only include the object that matches "type". Forms: 5 to 10 useful fields, options for select/radio/checkbox fields. Use sensible dates (tomorrow 09:00 if none given).`;

export async function POST(req: Request) {
  const key = process.env.AI_GATEWAY_API_KEY;
  if (!key) return Response.json({ error: "ai_off" }, { status: 503 });
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  if (limited(ip)) return Response.json({ error: "slow_down" }, { status: 429 });

  let body: { message?: unknown; category?: unknown; history?: unknown };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "bad_request" }, { status: 400 });
  }
  const message = typeof body.message === "string" ? body.message.trim().slice(0, 1500) : "";
  if (!message) return Response.json({ error: "empty" }, { status: 400 });
  const category = typeof body.category === "string" ? body.category.slice(0, 40) : "";
  const history = Array.isArray(body.history)
    ? body.history
        .filter((h): h is { role: string; content: string } => !!h && typeof h === "object" && typeof (h as { content?: unknown }).content === "string")
        .slice(-6)
        .map((h) => ({ role: h.role === "assistant" ? "assistant" : "user", content: h.content.slice(0, 1500) }))
    : [];

  const today = new Date(Date.now() + 4 * 3600e3).toISOString().slice(0, 10);
  try {
    const r = await fetch(`${GATEWAY}/chat/completions`, {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: await pickModel(key),
        max_tokens: 1500,
        messages: [
          { role: "system", content: SYSTEM.replace("{TODAY}", today) },
          ...history,
          { role: "user", content: (category ? `[Field: ${category}] ` : "") + message },
        ],
      }),
      signal: AbortSignal.timeout(30000),
    });
    if (!r.ok) {
      console.error("[assistant] gateway", r.status, (await r.text()).slice(0, 300));
      return Response.json({ error: "ai_failed" }, { status: 503 });
    }
    const data = (await r.json()) as { choices?: { message?: { content?: string } }[] };
    const text = data.choices?.[0]?.message?.content ?? "";
    const json = text.slice(text.indexOf("{"), text.lastIndexOf("}") + 1);
    const out = JSON.parse(json);
    if (!out || typeof out !== "object" || !["form", "reminder", "appointment", "answer"].includes(out.type)) throw new Error("shape");
    return Response.json(out);
  } catch (e) {
    console.error("[assistant] failed", e instanceof Error ? e.message : e);
    return Response.json({ error: "ai_failed" }, { status: 503 });
  }
}
