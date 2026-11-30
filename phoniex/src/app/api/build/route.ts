// PHONIEX Builder: changes or creates a business's booking page with Claude.
// Input: { instruction, html? }. Output: the complete new HTML page, streamed as text.
// Same engine as PHONIEX AI: ANTHROPIC_API_KEY (Claude API) or AI_GATEWAY_API_KEY (Vercel AI Gateway).
import Anthropic from "@anthropic-ai/sdk";

export const maxDuration = 300;

const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < 60 * 60 * 1000);
  list.push(now);
  hits.set(ip, list);
  return list.length > 30;
}

const SYSTEM = `You are PHONIEX Builder, inside PHONIEX Intelligence. You build and edit booking websites for small businesses (salons, clinics, tutors, restaurants, gyms, consultants and any other business).
Rules:
- Reply with ONE complete HTML document only (start with <!DOCTYPE html>, end with </html>). No explanations, no markdown fences.
- Single file: inline <style> and <script>. Google Fonts allowed. No other external scripts, no trackers, no images from unknown hosts (use CSS gradients, emoji-free shapes or inline SVG).
- Mobile-first, fast, accessible (labels on inputs, good contrast), Arabic and English text both supported (dir="auto" on text inputs).
- Every page keeps a working booking section: service, date, time, name, phone and notes. On submit it opens WhatsApp to the business number with all the booking details (https://wa.me/<number>?text=...), shows a clear confirmation, and offers an "Add to calendar" .ics download. Keep this behaviour when editing.
- Keep a small footer line "Booking page made with PHONIEX Intelligence".
- When editing, change only what the user asked for and keep everything else, including their content and booking behaviour.
- Never invent real prices, addresses or reviews: if the user didn't give them, use clearly marked placeholders such as "Price on request".`;

function client() {
  if (process.env.ANTHROPIC_API_KEY) return { kind: "direct" as const, sdk: new Anthropic() };
  if (process.env.AI_GATEWAY_API_KEY)
    return { kind: "gateway" as const, sdk: new Anthropic({ apiKey: process.env.AI_GATEWAY_API_KEY, baseURL: "https://ai-gateway.vercel.sh" }) };
  return null;
}
const GATEWAY_MODEL = process.env.AI_GATEWAY_MODEL || "anthropic/claude-opus-5.5";

export async function POST(req: Request) {
  const c = client();
  if (!c) return Response.json({ error: "ai_off" }, { status: 503 });
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  if (limited(ip)) return Response.json({ error: "slow_down" }, { status: 429 });

  let body: { instruction?: unknown; html?: unknown };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "bad_request" }, { status: 400 });
  }
  const instruction = typeof body.instruction === "string" ? body.instruction.trim().slice(0, 3000) : "";
  const html = typeof body.html === "string" ? body.html.slice(0, 120_000) : "";
  if (!instruction) return Response.json({ error: "empty" }, { status: 400 });

  const content = html
    ? `Here is the current booking page:\n\n${html}\n\nChange it as follows: ${instruction}\n\nReturn the complete updated HTML document.`
    : `Build a booking page for this business: ${instruction}\n\nReturn the complete HTML document.`;

  type TextStream = { on(event: "text", fn: (t: string) => void): unknown; finalMessage(): Promise<{ stop_reason: string | null }> };
  const stream: TextStream =
    c.kind === "direct"
      ? c.sdk.beta.messages.stream({
          model: "claude-opus-5-5",
          max_tokens: 64000,
          betas: ["server-side-fallback-2026-07-01"],
          fallbacks: "default",
          output_config: { effort: "medium" },
          system: SYSTEM,
          messages: [{ role: "user", content }],
        })
      : c.sdk.messages.stream({ model: GATEWAY_MODEL, max_tokens: 32000, system: SYSTEM, messages: [{ role: "user", content }] });

  const encoder = new TextEncoder();
  const out = new ReadableStream<Uint8Array>({
    async start(controller) {
      try {
        stream.on("text", (t) => controller.enqueue(encoder.encode(t)));
        const final = await stream.finalMessage();
        if (final.stop_reason === "refusal") controller.enqueue(encoder.encode("\n<!--PHONIEX:REFUSED-->"));
      } catch (e) {
        console.error("[build] Claude call failed:", e instanceof Anthropic.APIError ? `${e.status} ${e.message}` : e);
        controller.enqueue(encoder.encode("\n<!--PHONIEX:ERROR-->"));
      } finally {
        controller.close();
      }
    },
  });
  return new Response(out, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" } });
}
