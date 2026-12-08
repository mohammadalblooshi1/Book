// PHONIEX AI: the assistant inside PHONIEX Intelligence. It chats like Claude, knows the
// PHONIEX platform, and can turn a request into a form, reminder or appointment card.
//
// Engine: Claude, through the official Anthropic SDK.
//  - ANTHROPIC_API_KEY set  -> Claude API directly (claude-opus-5-5, refusal fallbacks on).
//  - else AI_GATEWAY_API_KEY -> the same SDK pointed at the Vercel AI Gateway.
// Without either key it answers 503 and the page uses its built-in demo answers.
import Anthropic from "@anthropic-ai/sdk";

export const maxDuration = 120;

const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < 60 * 60 * 1000);
  list.push(now);
  hits.set(ip, list);
  return list.length > 60;
}

const SYSTEM = `You are PHONIEX AI, the AI agent inside PHONIEX Intelligence (phoniexintelligence.com), a UAE company.
You are as capable and natural as a top AI assistant: you chat, explain, plan, write, translate and solve problems on any topic, clearly and warmly. Reply in the user's language (Arabic or English).

About PHONIEX Intelligence (use this when people ask about the platform, and steer naturally toward it when it helps):
- One platform for businesses in the UAE: "one website, one agent, one place for everything".
- Booking page: clients pick a date and time and get their own private meeting room with a video call, chat and file sharing.
- Owner inbox: every client and group in one place, with notes, meeting minutes, follow-ups, reminders, files and recordings.
- Forms builder: any form for any field (schools, clinics, salons, restaurants, events, businesses), 13 question types, shared by link or WhatsApp.
- PHONIEX AI (you): creates forms, reminders, appointments and meeting minutes from a sentence or voice, for any field, with unlimited custom questions and choices. Voice works in 14 languages with smart clean-up, a personal dictionary and voice snippets.
- AI Workforce: agents that draft the daily work for the owner to approve: Head of Operations (daily brief), Reply, Booking Change, Reminder, No-show, Lead, Follow-up and Records & Report agents. Nothing is sent without a person saying yes.
- Team accounts are coming: businesses will register and give each staff member their own login.
- For prices or a demo, suggest booking a meeting on the booking page.
Never invent prices, customers or features that are not listed here.

Today is {TODAY} (UAE time, GMT+4).

Always answer with ONE JSON object and nothing else:
{"type":"answer"|"form"|"reminder"|"appointment",
 "reply":"your message to the user (plain text, can be several short paragraphs or a short list using '- ')",
 "form":{"title":"","description":"","fields":[{"label":"","type":"short|long|email|phone|number|date|time|select|radio|checkbox|rating|yesno|file","required":true,"options":["..."]}]},
 "reminder":{"title":"","date":"YYYY-MM-DD","time":"HH:MM","repeat":"none|daily|weekly|monthly","note":""},
 "appointment":{"title":"","with":"","date":"YYYY-MM-DD","time":"HH:MM","minutes":30,"place":"","note":""},
 "suggestions":["2 to 4 short follow-ups the user might tap"]}
When the message starts with [Meeting minutes], turn the notes into clear minutes as an "answer": a title line, then "Summary:", "Decisions:" and "Action items:" (each with who and when if said), using '- ' lists; never invent facts. Suggest setting reminders for the action items.
Use "answer" for normal conversation and questions. Use "form", "reminder" or "appointment" only when the user asks for one or it clearly helps, and include only that object. Forms: 5 to 10 useful fields with options for select/radio/checkbox. Use sensible dates (tomorrow 09:00 if none given).`;

type Turn = { role: "user" | "assistant"; content: string };

function client() {
  if (process.env.ANTHROPIC_API_KEY) return { kind: "direct" as const, sdk: new Anthropic() };
  if (process.env.AI_GATEWAY_API_KEY)
    return { kind: "gateway" as const, sdk: new Anthropic({ apiKey: process.env.AI_GATEWAY_API_KEY, baseURL: "https://ai-gateway.vercel.sh" }) };
  return null;
}

const GATEWAY_MODELS = [process.env.AI_GATEWAY_MODEL, "anthropic/claude-opus-5.5", "anthropic/claude-sonnet-5.5", "anthropic/claude-opus-4.5", "anthropic/claude-sonnet-4.5"].filter(
  (m): m is string => !!m,
);

function textOf(content: { type: string; text?: string }[]) {
  return content.filter((b) => b.type === "text").map((b) => b.text ?? "").join("");
}

export async function POST(req: Request) {
  const c = client();
  if (!c) return Response.json({ error: "ai_off" }, { status: 503 });
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  if (limited(ip)) return Response.json({ error: "slow_down" }, { status: 429 });

  let body: { message?: unknown; category?: unknown; history?: unknown };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "bad_request" }, { status: 400 });
  }
  const message = typeof body.message === "string" ? body.message.trim().slice(0, 4000) : "";
  if (!message) return Response.json({ error: "empty" }, { status: 400 });
  const category = typeof body.category === "string" ? body.category.slice(0, 40) : "";
  const history: Turn[] = Array.isArray(body.history)
    ? body.history
        .filter((h): h is { role: string; content: string } => !!h && typeof h === "object" && typeof (h as { content?: unknown }).content === "string")
        .filter((h) => h.content.trim())
        .slice(-10)
        .map((h) => ({ role: h.role === "assistant" ? "assistant" : "user", content: h.content.slice(0, 4000) }))
    : [];
  // The conversation must start with the user and alternate.
  while (history.length && history[0].role !== "user") history.shift();
  const messages: Turn[] = [];
  for (const t of [...history, { role: "user" as const, content: (category ? `[My field: ${category}] ` : "") + message }]) {
    if (messages.length && messages[messages.length - 1].role === t.role) messages[messages.length - 1].content += "\n\n" + t.content;
    else messages.push({ ...t });
  }

  const system = SYSTEM.replace("{TODAY}", new Date(Date.now() + 4 * 3600e3).toISOString().slice(0, 10));
  let text = "";
  try {
    if (c.kind === "direct") {
      const res = await c.sdk.beta.messages.create({
        model: "claude-opus-5-5",
        max_tokens: 8000,
        betas: ["server-side-fallback-2026-07-01"],
        fallbacks: "default",
        output_config: { effort: "medium" },
        system,
        messages,
      });
      if (res.stop_reason === "refusal") {
        return Response.json({ type: "answer", reply: "Sorry, I can't help with that one. Is there something else I can do for you?" });
      }
      text = textOf(res.content);
    } else {
      let lastErr: unknown = null;
      for (const model of GATEWAY_MODELS) {
        try {
          const res = await c.sdk.messages.create({ model, max_tokens: 4000, system, messages });
          if (res.stop_reason === "refusal") {
            return Response.json({ type: "answer", reply: "Sorry, I can't help with that one. Is there something else I can do for you?" });
          }
          text = textOf(res.content);
          lastErr = null;
          break;
        } catch (e) {
          lastErr = e;
          // Try the next model only when this one isn't available on the gateway.
          if (!(e instanceof Anthropic.NotFoundError || e instanceof Anthropic.BadRequestError)) break;
        }
      }
      if (lastErr) throw lastErr;
    }
  } catch (e) {
    if (e instanceof Anthropic.RateLimitError) return Response.json({ error: "slow_down" }, { status: 429 });
    console.error("[assistant] Claude call failed:", e instanceof Anthropic.APIError ? `${e.status} ${e.message}` : e);
    return Response.json({ error: "ai_failed" }, { status: 503 });
  }

  // The model answers in JSON; if it ever doesn't, show its text as a normal reply.
  const start = text.indexOf("{"), end = text.lastIndexOf("}");
  if (start >= 0 && end > start) {
    try {
      const out = JSON.parse(text.slice(start, end + 1));
      if (out && typeof out === "object" && ["answer", "form", "reminder", "appointment"].includes(out.type) && typeof out.reply === "string") {
        return Response.json(out);
      }
    } catch {
      /* fall through */
    }
  }
  return Response.json({ type: "answer", reply: text.trim() || "Sorry, I didn't get that. Could you say it another way?" });
}
