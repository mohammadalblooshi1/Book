// PHONIEX Social: AI help for social media posts (ideas, write, rewrite, hashtags, Emirati Arabic version).
// Input: { task, text?, topic?, business?, channels?, lang? }. Output: { ideas?: string[], text?: string, hashtags?: string[], posts?: string[] }.
// Task "week" writes 5 posts from the business's booking page details (sent in topic).
// Same engine as PHONIEX AI: ANTHROPIC_API_KEY (Claude API) or AI_GATEWAY_API_KEY (Vercel AI Gateway).
import Anthropic from "@anthropic-ai/sdk";

export const maxDuration = 60;

const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < 60 * 60 * 1000);
  list.push(now);
  hits.set(ip, list);
  return list.length > 60;
}

function client() {
  if (process.env.ANTHROPIC_API_KEY) return { kind: "direct" as const, sdk: new Anthropic() };
  if (process.env.AI_GATEWAY_API_KEY)
    return { kind: "gateway" as const, sdk: new Anthropic({ apiKey: process.env.AI_GATEWAY_API_KEY, baseURL: "https://ai-gateway.vercel.sh" }) };
  return null;
}
const GATEWAY_MODEL = process.env.AI_GATEWAY_MODEL || "anthropic/claude-opus-5.5";

const SYSTEM = `You are the writing helper inside PHONIEX Social, part of PHONIEX Intelligence, a UAE company.
You help small UAE businesses and people plan social media posts.
Rules:
- Write in the language asked: "en" English, "ar" warm Emirati Arabic (not Egyptian or Levantine), "both" English first then Emirati Arabic.
- Respect UAE culture and law: modest, respectful, no politics, no religion jokes, no flags, no medical or financial promises, no fake reviews, no invented prices, discounts, awards or numbers. If a fact is missing, leave a clear blank like [price].
- Keep each channel's limits in mind: X 280 characters, Instagram and TikTok captions short with a strong first line, LinkedIn professional.
- Plain text only, no markdown. Emojis are fine but few.
Always answer with ONE JSON object and nothing else.
For task "ideas": {"ideas": ["...", ...]} with 6 short post ideas (one line each) that fit the business and the season in the UAE.
For tasks "write", "rewrite", "shorter", "friendlier", "arabic": {"text": "the post"}.
For task "hashtags": {"hashtags": ["#...", ...]} with 6 to 10 relevant hashtags, mixing English and Arabic when useful.
For task "week": {"posts": ["...", ...]} with 5 different ready-to-post captions for the coming week, written only from the business details given (services, prices exactly as given, area). Each ends with a short call to book, e.g. "Book from the link in our bio". Mix: one service highlight, one behind the scenes, one tip, one question to followers, one weekend or occasion post.`;

function textOf(content: { type: string; text?: string }[]) {
  return content.filter((b) => b.type === "text").map((b) => b.text ?? "").join("");
}
const clip = (v: unknown, n: number) => (typeof v === "string" ? v.trim().slice(0, n) : "");

export async function POST(req: Request) {
  const c = client();
  if (!c) return Response.json({ error: "ai_off" }, { status: 503 });
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  if (limited(ip)) return Response.json({ error: "slow_down" }, { status: 429 });

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "bad_request" }, { status: 400 });
  }
  const task = clip(body.task, 20);
  if (!["ideas", "write", "rewrite", "shorter", "friendlier", "arabic", "hashtags", "week"].includes(task)) return Response.json({ error: "bad_task" }, { status: 400 });
  const text = clip(body.text, 3000), topic = clip(body.topic, 1500), business = clip(body.business, 300);
  const lang = ["en", "ar", "both"].includes(clip(body.lang, 4)) ? clip(body.lang, 4) : "en";
  const channels = Array.isArray(body.channels) ? body.channels.filter((x) => typeof x === "string").slice(0, 8).join(", ") : "";
  if ((task === "ideas" || task === "write" || task === "week") && !topic && !business && !text) return Response.json({ error: "empty" }, { status: 400 });
  if (!["ideas", "write", "week"].includes(task) && !text) return Response.json({ error: "empty" }, { status: 400 });

  const ask = `Task: ${task}
Language: ${task === "arabic" ? "ar" : lang}
Business: ${business || "(not given)"}
Channels: ${channels || "(not given)"}
Today (UAE): ${new Date().toLocaleDateString("en-GB", { timeZone: "Asia/Dubai", weekday: "long", day: "numeric", month: "long", year: "numeric" })}
Topic: ${topic || "(not given)"}
Current post: ${text || "(none)"}`;

  try {
    let out = "";
    if (c.kind === "direct") {
      const res = await c.sdk.beta.messages.create({
        model: "claude-opus-5-5",
        max_tokens: 4000,
        betas: ["server-side-fallback-2026-07-01"],
        fallbacks: "default",
        output_config: { effort: "low" },
        system: SYSTEM,
        messages: [{ role: "user", content: ask }],
      });
      if (res.stop_reason === "refusal") return Response.json({ error: "refused" }, { status: 422 });
      out = textOf(res.content);
    } else {
      const res = await c.sdk.messages.create({ model: GATEWAY_MODEL, max_tokens: 2000, system: SYSTEM, messages: [{ role: "user", content: ask }] });
      if (res.stop_reason === "refusal") return Response.json({ error: "refused" }, { status: 422 });
      out = textOf(res.content);
    }
    const s = out.indexOf("{"), e = out.lastIndexOf("}");
    const j = s >= 0 && e > s ? JSON.parse(out.slice(s, e + 1)) : null;
    if (!j || typeof j !== "object") return Response.json({ error: "fail" }, { status: 502 });
    const ideas = Array.isArray(j.ideas) ? j.ideas.filter((x: unknown) => typeof x === "string").slice(0, 10) : undefined;
    const hashtags = Array.isArray(j.hashtags) ? j.hashtags.filter((x: unknown) => typeof x === "string").slice(0, 12) : undefined;
    const posts = Array.isArray(j.posts) ? j.posts.filter((x: unknown) => typeof x === "string").slice(0, 7).map((x: string) => x.slice(0, 2200)) : undefined;
    const t = typeof j.text === "string" ? j.text.slice(0, 4000) : undefined;
    return Response.json({ ideas, hashtags, text: t, posts });
  } catch (err) {
    console.error("[social] Claude call failed:", err instanceof Anthropic.APIError ? `${err.status} ${err.message}` : err);
    return Response.json({ error: "fail" }, { status: 502 });
  }
}
