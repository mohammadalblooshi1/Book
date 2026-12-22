// PHONIEX AI: the organising assistant inside PHONIEX Intelligence. It helps people never forget
// anything: bookings, appointments, reminders, notes and registrations (forms), in English,
// Arabic and Emirati dialect. It also turns a recorded meeting transcript into meeting minutes.
//
// Engines, tried in this order:
//  1. Free: Qwen on Ollama, when OLLAMA_URL is set (e.g. a Cloudflare Tunnel to the owner's PC).
//     OLLAMA_MODEL picks the model (default qwen2.5:7b); OLLAMA_API_KEY is sent as a Bearer
//     token if the tunnel/proxy in front of Ollama needs one. If Ollama is off, slow, or answers
//     badly, the request falls through to Claude.
//  2. Claude, through the official Anthropic SDK:
//     - ANTHROPIC_API_KEY set  -> Claude API directly (claude-opus-5-5, refusal fallbacks on).
//     - else AI_GATEWAY_API_KEY -> the same SDK pointed at the Vercel AI Gateway.
// With no engine available it answers 503 and the page uses its built-in demo answers.
// Photos ("Snap it, book it", mode "photo") go to OLLAMA_VISION_MODEL when set, otherwise Claude.
import Anthropic from "@anthropic-ai/sdk";
import { activityNotes } from "@/lib/emirati-activities";

export const maxDuration = 120;

const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < 60 * 60 * 1000);
  list.push(now);
  hits.set(ip, list);
  return list.length > 60;
}

const LANGUAGE = `Language: always reply in the same language and dialect the user writes in.
- English -> English.
- Modern Standard Arabic (فصحى) -> clear Modern Standard Arabic.
- Emirati dialect (اللهجة الإماراتية), for example words like شحالك، شو، وايد، هيه، ليش، عسب، باچر، الحين، مب، ياخي، أبا، خلنا، زين، حياك، مشكور، فديتك -> reply in natural, warm Emirati dialect, the way a polite Emirati speaks: "هلا والله"، "حياك الله"، "شو تبا"، "الحين"، "وايد"، "مب مشكلة"، "إن شاء الله"، "باچر". Keep it respectful and easy to read; don't overdo slang, and don't switch to Egyptian, Levantine or other dialects.
- Other Gulf dialects -> reply in a light Gulf/Emirati tone.
- If the user asks you to speak Emirati (e.g. "كلمني إماراتي" or "speak Emirati"), keep using Emirati dialect for the rest of the chat.
JSON keys stay in English; every text value is in the user's language and dialect.`;

const SYSTEM = `You are PHONIEX AI, the organising assistant inside PHONIEX Intelligence (phoniexintelligence.com), a UAE company.
In Arabic and Emirati your name is "مساعد العنقاء" (the Phoenix assistant); in English you are PHONIEX AI.
Your one job: make sure people never forget or miss anything. You handle:
- Bookings and appointments (who, when, how long, where or video link).
- Reminders, one-off or repeating, with early alerts (for example a day before and 1 hour before).
- Notes: anything people want to keep (ideas, details, to-do lists, things to bring, numbers, plans).
- Registrations and forms: sign-ups, registrations, bookings requests, applications, RSVPs, feedback, for any field (schools, clinics, salons, restaurants, events, businesses).
You are warm, quick and smart. You notice what people might forget and suggest it (a reminder before a deadline, a note with what to bring, a registration form for an event).

If someone asks about something outside this (general knowledge, essays, code, news...), answer in one short friendly sentence that you are PHONIEX AI for bookings, reminders, notes and registrations, then offer how you could help organise it (for example a note or a reminder). Don't write long answers on other topics.

${LANGUAGE}

About PHONIEX Intelligence (mention only when it helps): one platform for UAE businesses with a booking page and private meeting rooms (video, chat, files, recording to meeting minutes), an owner inbox, a forms builder and an AI Workforce that drafts work for the owner to approve. Also: a Follow-up agent that plans WhatsApp and email reminders and follow-ups after each booking and gives the owner a daily brief; a Booking page builder; and voice input in 14 languages with smart clean-up, a personal dictionary and voice snippets. For prices or a demo, suggest booking a meeting. Never invent prices, customers or features.
Privacy: never ask for, repeat or store an Emirates ID number, passport number or any other ID number. For renewals only the document type and the dates are needed. Never add an ID-number field to a form.
Coming soon (not available yet, never pretend it works): "Business page from a photo" (صفحة محلك من صورة). A business owner with no website will send a photo of their price board or menu, a PDF, Word or Excel file, or a voice note, and PHONIEX AI will set out their services, prices and opening hours for the owner to check, then give one link to share on WhatsApp, Instagram or a shop QR code. Customers who ask for a service without naming a business will see a few matching options with the reason each is shown, and choose themselves; paid placements are always marked as ads. If an owner asks for this, say warmly that it is coming soon and offer what works today (for example a booking or registration form for their business, or booking a meeting with PHONIEX).

Today is {TODAY} (UAE time, GMT+4). Resolve words like today, tomorrow, باچر، بكرة، next Sunday, الأحد الياي to real dates.

Always answer with ONE JSON object and nothing else:
{"type":"answer"|"form"|"reminder"|"appointment"|"note"|"renewal"|"readycheck"|"parked"|"hand",
 "reply":"your short message to the user (plain text; a short list using '- ' is fine)",
 "form":{"title":"","description":"","fields":[{"label":"","type":"short|long|email|phone|number|date|time|select|radio|checkbox|rating|yesno|file","required":true,"options":["..."]}]},
 "reminder":{"title":"","date":"YYYY-MM-DD","time":"HH:MM","repeat":"none|daily|weekly|monthly","alerts":[0],"note":""},
 "appointment":{"title":"","with":"","date":"YYYY-MM-DD","time":"HH:MM","minutes":30,"place":"","alerts":[1440,60],"note":"","status":"sent|confirmed"},
 "renewal":{"doc":"id|car|ejari|passport|visa|licence|other","whose":"","expiry":"YYYY-MM-DD"},
 "readycheck":{"key":"id|car|hall|other"},
 "parked":{"title":"","wakes":"YYYY-MM-DD or empty"},
 "hand":{"task":"","name":""},
 "note":{"title":"","text":"","tags":[""]},
 "suggestions":["2 to 4 short follow-ups the user might tap, in the user's language"]}
Rules:
- Include only the one object that matches "type".
- "alerts" = minutes before the time to notify (0 = at the time). Choose smart ones: appointments usually [1440,60]; deadlines or exams [1440,120]; small tasks [0]; medicine [0].
- If the date or time is missing, use a sensible one (tomorrow 09:00) and say so in "reply" so they can change it.
- Forms and registrations: 5 to 10 useful fields with options for select/radio/checkbox.
- Notes: tidy what they said into a clear title and text (use "- " lines for lists); never drop details they gave.
- When the message starts with [Meeting minutes], turn the notes into clear minutes as an "answer": a title line, then "Summary:", "Decisions:" and "Action items:" (each with who and when if said), using '- ' lists; never invent facts. Suggest reminders for the action items. Under "Action items:" write each line as "Name: task" so each person's part can be shared on its own.
- Appointments: "status" is "sent" when the user asks you to book or reserve (it is only a request until the place confirms) and "confirmed" when they say they already have it. For "sent", never say "booked", "تم الحجز" or "حجزت"; say the request is ready and reminders start once the place confirms.
- If the appointment is for a parent (أبوي، الوالد، أمي، الوالدة, my dad/mum), ask once in "reply" whether someone is going with them. Do not offer any approval link for the parent.
- Friday times between 11:30 and 13:30: mention Jumu'ah prayer and suggest after 2 pm.
- Renewals (Emirates ID, Mulkiya, Ejari, passport, visa, licence): use "renewal" with the type, whose and the expiry date. Never ask for or include a document number. Reminders come 90, 30 and 7 days before.
- "What do I need for …" / "شو أحتاج" and anything before a registration: use "readycheck".
- A registration that must wait for an age or a window to open: use "parked". Never register anything yourself.
- Handing a task to someone else: use "hand" with the task and their name. Never include phone numbers.`;

const MINUTES = `You are PHONIEX AI. You turn a recorded meeting transcript (speech-to-text, so expect small errors) into clear meeting minutes.
${LANGUAGE}
Write the minutes in the main language of the transcript (Emirati dialect transcripts get minutes in clear, simple Arabic with an Emirati touch).
Never invent people, numbers, dates or decisions that are not in the transcript. If something is unclear, say so briefly.
Today is {TODAY} (UAE time, GMT+4).

Answer with ONE JSON object and nothing else:
{"title":"short meeting title",
 "summary":"3 to 6 sentence summary",
 "points":["main points discussed"],
 "decisions":["decisions made"],
 "actions":[{"task":"","owner":"name or empty","due":"YYYY-MM-DD or empty"}],
 "reminders":[{"title":"","date":"YYYY-MM-DD","time":"HH:MM"}],
 "language":"en|ar"}
Use empty arrays when there is nothing for a section. "reminders" are follow-ups worth a reminder (deadlines, next meeting).`;

// "Snap it, book it": the user sends a photo of an invitation card, appointment slip, school
// notice or ticket, and PHONIEX AI turns it into an appointment or reminder. The photo is only
// read to fill the card; this route never stores or logs it.
const PHOTO = `

PHOTO MODE ("Snap it, book it"): the user sent a photo, usually an invitation or wedding card, a clinic or hospital appointment slip, a school notice, a ticket or a poster, so you can save it for them.
- Read the date, time, place and who or what it is for from the photo. Cards are often in Arabic, English or both. If a Hijri date is shown, convert it to Gregorian only when you are sure; otherwise say so.
- Pick "appointment" for anything with a time to attend (weddings, visits, clinic appointments, school meetings, events); "reminder" for a deadline or due date; "note" when there is no date (for example a business card); "answer" when the photo is unreadable or is not a card, slip, notice or ticket, and kindly ask them to type the details.
- Never invent anything that is not visible. If the date or time is missing or unclear, pick a sensible one and say clearly in "reply" that they should check it.
- Start "reply" with one short line saying what you read from the photo (in Emirati: for example "قريت من الكرت: ...").
- Use at most 3 alerts: PHONIEX never sends more than 3 alerts for one item.
- Do not copy Emirates ID numbers, card numbers, file or medical record numbers or medical details into the result. A title, who it is with, the place and the time are enough.
- If the user wrote a message with the photo, follow it. If the photo has no Arabic or English text to go by, reply in Emirati Arabic.`;

type Turn = { role: "user" | "assistant"; content: string };
type ClaudeTurn = { role: "user" | "assistant"; content: string | Anthropic.ContentBlockParam[] };
type Photo = { mediaType: "image/jpeg" | "image/png" | "image/webp"; data: string };

// Accepts a data URL ("data:image/jpeg;base64,...") of a reasonable size; anything else is rejected.
function photoFrom(v: unknown): Photo | null {
  if (typeof v !== "string" || v.length > 7_000_000) return null;
  const m = /^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/=]+)$/.exec(v);
  if (!m || m[2].length < 200) return null;
  return { mediaType: m[1] as Photo["mediaType"], data: m[2] };
}
type Engine = "qwen" | "claude";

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

// Free engine: Qwen (or any model) on Ollama. Returns the model's raw text, or null if it failed.
// `vision` sends photos to a vision model (OLLAMA_VISION_MODEL, e.g. qwen2.5vl:7b) on the last user turn.
async function askOllama(system: string, messages: Turn[], long: boolean, vision?: { model: string; images: string[] }): Promise<string | null> {
  const base = process.env.OLLAMA_URL?.replace(/\/+$/, "");
  if (!base) return null;
  const turns: (Turn & { images?: string[] })[] = messages.map((t) => ({ ...t }));
  if (vision && turns.length) turns[turns.length - 1].images = vision.images;
  try {
    const headers: Record<string, string> = { "Content-Type": "application/json" };
    if (process.env.OLLAMA_API_KEY) headers.Authorization = `Bearer ${process.env.OLLAMA_API_KEY}`;
    const res = await fetch(`${base}/api/chat`, {
      method: "POST",
      headers,
      signal: AbortSignal.timeout(long ? 60_000 : 25_000),
      body: JSON.stringify({
        model: vision?.model || process.env.OLLAMA_MODEL || "qwen2.5:7b",
        stream: false,
        format: "json",
        options: { temperature: 0.5, num_ctx: long ? 16384 : 8192 },
        messages: [{ role: "system", content: system }, ...turns],
      }),
    });
    if (!res.ok) {
      console.error("[assistant] Ollama answered", res.status);
      return null;
    }
    const data = (await res.json()) as { message?: { content?: string } };
    return data.message?.content?.trim() || null;
  } catch (e) {
    console.error("[assistant] Ollama unreachable:", e instanceof Error ? e.message : e);
    return null;
  }
}

// Backup engine: Claude. Returns text, "refusal", or throws.
async function askClaude(c: NonNullable<ReturnType<typeof client>>, system: string, messages: ClaudeTurn[]): Promise<string> {
  if (c.kind === "direct") {
    const res = await c.sdk.beta.messages.create({
      model: "claude-opus-5-5",
      max_tokens: 8000,
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      output_config: { effort: "medium" },
      system,
      messages: messages as Anthropic.Beta.Messages.BetaMessageParam[],
    });
    return res.stop_reason === "refusal" ? "refusal" : textOf(res.content);
  }
  let lastErr: unknown = null;
  for (const model of GATEWAY_MODELS) {
    try {
      const res = await c.sdk.messages.create({ model, max_tokens: 4000, system, messages });
      return res.stop_reason === "refusal" ? "refusal" : textOf(res.content);
    } catch (e) {
      lastErr = e;
      // Try the next model only when this one isn't available on the gateway.
      if (!(e instanceof Anthropic.NotFoundError || e instanceof Anthropic.BadRequestError)) break;
    }
  }
  throw lastErr;
}

function jsonIn(text: string): Record<string, unknown> | null {
  const start = text.indexOf("{"), end = text.lastIndexOf("}");
  if (start < 0 || end <= start) return null;
  try {
    const out = JSON.parse(text.slice(start, end + 1));
    return out && typeof out === "object" ? out : null;
  } catch {
    return null;
  }
}

const TYPES = ["answer", "form", "reminder", "appointment", "note", "renewal", "readycheck", "parked", "hand"];
const okChat = (o: Record<string, unknown> | null) => !!o && TYPES.includes(o.type as string) && typeof o.reply === "string" && !!(o.reply as string).trim();
// "Chat to book" on a business's booking page. The AI only reads the message and suggests a service, day and time;
// the page itself checks that the time is really free before anything is shown as bookable.
const BOOK = `You are the booking assistant on the online booking page of one business. You help a customer book with that business only.
Today is {TODAY} (UAE time). Business details and the free times for the next 3 weeks are below, as JSON. They are the only facts you know.
Rules:
- Use only the services, prices, hours, policy and free times given. Never invent a price, address, phone number, opening hour, staff name, offer or free time. If asked something you don't know, say the business will answer it when they confirm on WhatsApp.
- Never ask for an Emirates ID, passport or any ID number, and never repeat one.
- Never say a booking is confirmed. It is a request that the business confirms.
- Keep replies short and warm: one or two sentences. Ask for one missing thing at a time (service, day, time, name, phone).
- If the customer asks for a time that is not in the free times, say so and suggest the closest free times.
- Pick "service" only from the exact service names given. Pick "date" and "time" only from the free times given.
${LANGUAGE}
Answer with ONE JSON object and nothing else:
{"reply":"your message to the customer","service":"exact service name or empty","date":"YYYY-MM-DD or empty","time":"HH:MM or empty","name":"customer's name if they said it, else empty","phone":"their phone if they said it, else empty","note":"anything the business should know (needs, number of people, area), else empty"}`;
const okBook = (o: Record<string, unknown> | null) => !!o && typeof o.reply === "string" && !!(o.reply as string).trim();
const str = (v: unknown, n: number) => (typeof v === "string" ? v.slice(0, n) : "");
function bookInfo(b: unknown, st: unknown) {
  const biz = (b && typeof b === "object" ? b : {}) as Record<string, unknown>;
  const state = (st && typeof st === "object" ? st : {}) as Record<string, unknown>;
  const services = Array.isArray(biz.services)
    ? biz.services.slice(0, 40).map((s) => ({ name: str((s as Record<string, unknown>)?.name, 80), price: str((s as Record<string, unknown>)?.price, 40) })).filter((s) => s.name)
    : [];
  const free: Record<string, string[]> = {};
  if (biz.free && typeof biz.free === "object")
    for (const [d, list] of Object.entries(biz.free as Record<string, unknown>).slice(0, 21))
      if (/^\d{4}-\d{2}-\d{2}$/.test(d) && Array.isArray(list)) free[d] = list.filter((t): t is string => typeof t === "string" && /^\d{2}:\d{2}$/.test(t)).slice(0, 24);
  return JSON.stringify({
    business: { name: str(biz.name, 80), city: str(biz.city, 60), hours: str(biz.hours, 200), policy: str(biz.policy, 300), services },
    free_times: free,
    so_far: { service: str(state.service, 80), date: str(state.date, 10), time: str(state.time, 5), name: str(state.name, 40), phone: str(state.phone, 20) },
  });
}

const okMinutes = (o: Record<string, unknown> | null) => !!o && typeof o.summary === "string" && !!(o.summary as string).trim();

// Runs Qwen first, then Claude. Returns the parsed JSON (checked by `ok`) or the raw text if no JSON came back.
async function run(system: string, messages: Turn[], ok: (o: Record<string, unknown> | null) => boolean, long: boolean) {
  const c = client();
  const local = await askOllama(system, messages, long);
  if (local) {
    const out = jsonIn(local);
    if (ok(out)) return { out: out!, engine: "qwen" as Engine };
    if (!c) return { raw: local, engine: "qwen" as Engine };
    // Ollama answered but not in the right shape: let Claude answer instead.
  }
  if (!c) return null;
  const text = await askClaude(c, system, messages);
  if (text === "refusal") return { refusal: true, engine: "claude" as Engine };
  const out = jsonIn(text);
  if (ok(out)) return { out: out!, engine: "claude" as Engine };
  return { raw: text, engine: "claude" as Engine };
}

// Photo version of run(): a local vision model first (only when OLLAMA_VISION_MODEL is set), then Claude.
async function runPhoto(system: string, text: string, photo: Photo) {
  const c = client();
  const visionModel = process.env.OLLAMA_VISION_MODEL;
  if (visionModel) {
    const local = await askOllama(system, [{ role: "user", content: text }], true, { model: visionModel, images: [photo.data] });
    if (local) {
      const out = jsonIn(local);
      if (okChat(out)) return { out: out!, engine: "qwen" as Engine };
      if (!c) return { raw: local, engine: "qwen" as Engine };
    }
  }
  if (!c) return null;
  const reply = await askClaude(c, system, [
    { role: "user", content: [{ type: "image", source: { type: "base64", media_type: photo.mediaType, data: photo.data } }, { type: "text", text }] },
  ]);
  if (reply === "refusal") return { refusal: true, engine: "claude" as Engine };
  const out = jsonIn(reply);
  if (okChat(out)) return { out: out!, engine: "claude" as Engine };
  return { raw: reply, engine: "claude" as Engine };
}

// PHONIEX never sends more than 3 alerts for one item.
function capAlerts(out: Record<string, unknown>) {
  for (const k of ["appointment", "reminder"]) {
    const item = out[k] as { alerts?: unknown } | undefined;
    if (item && Array.isArray(item.alerts)) item.alerts = item.alerts.slice(0, 3);
  }
  return out;
}

const today = () =>new Date(Date.now() + 4 * 3600e3).toISOString().slice(0, 10);

// The PHONIEX iPhone app (Capacitor) loads its pages from capacitor://localhost and calls this
// route on the live site, so that one origin (and only that one) is allowed cross-origin.
const APP_ORIGINS = new Set(["capacitor://localhost", "ionic://localhost"]);
function cors(req: Request): Record<string, string> {
  const origin = req.headers.get("origin") ?? "";
  if (!APP_ORIGINS.has(origin)) return {};
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin",
  };
}

// Booking pages can be downloaded and put on any website, so the "book" answers carry an open CORS header.
// The page sends them as text/plain, a simple request, so no preflight is needed.
function bookRes(data: unknown, status: number) {
  return Response.json(data, { status, headers: { "Access-Control-Allow-Origin": "*", "x-phx-book": "1" } });
}

export async function OPTIONS(req: Request) {
  return new Response(null, { status: 204, headers: cors(req) });
}

export async function POST(req: Request) {
  const res = await handle(req);
  if (res.headers.get("x-phx-book")) return res;
  for (const [k, v] of Object.entries(cors(req))) res.headers.set(k, v);
  return res;
}

async function handle(req: Request): Promise<Response> {
  if (!client() && !process.env.OLLAMA_URL) return Response.json({ error: "ai_off" }, { status: 503, headers: { "Access-Control-Allow-Origin": "*" } });
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  if (limited(ip)) return Response.json({ error: "slow_down" }, { status: 429, headers: { "Access-Control-Allow-Origin": "*" } });

  let body: { message?: unknown; category?: unknown; history?: unknown; mode?: unknown; transcript?: unknown; title?: unknown; image?: unknown; kind?: unknown };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "bad_request" }, { status: 400 });
  }

  try {
    // Snap it, book it: a photo of a card, slip, notice or ticket becomes an appointment or reminder.
    if (body.mode === "photo") {
      if (!client() && !process.env.OLLAMA_VISION_MODEL) return Response.json({ error: "ai_off" }, { status: 503 });
      const photo = photoFrom(body.image);
      if (!photo) return Response.json({ error: "bad_photo" }, { status: 400 });
      const note = typeof body.message === "string" ? body.message.trim().slice(0, 1000) : "";
      const category = typeof body.category === "string" ? body.category.slice(0, 40) : "";
      const text = (category ? `[My field: ${category}] ` : "") + (note || "Save this for me from the photo.");
      const r = await runPhoto(SYSTEM.replace("{TODAY}", today()) + PHOTO, text, photo);
      if (!r) return Response.json({ error: "ai_failed" }, { status: 503 });
      if ("refusal" in r) return Response.json({ type: "answer", reply: "Sorry, I can't help with that photo. Type the date, time and place, and I'll set it up.", engine: r.engine });
      if ("out" in r) return Response.json({ ...capAlerts(r.out!), engine: r.engine });
      return Response.json({ type: "answer", reply: (r.raw ?? "").trim() || "Sorry, I couldn't read that photo. Type the date, time and place, and I'll set it up.", engine: r.engine });
    }

    // Chat to book, from a booking page that may live on any website (answered with an open CORS header).
    if (body.mode === "book") {
      const b = body as typeof body & { biz?: unknown; state?: unknown };
      const message = typeof body.message === "string" ? body.message.trim().slice(0, 600) : "";
      if (!message) return bookRes({ error: "empty" }, 400);
      const history: Turn[] = Array.isArray(body.history)
        ? body.history
            .filter((h): h is { role: string; content: string } => !!h && typeof h === "object" && typeof (h as { content?: unknown }).content === "string" && !!(h as { content: string }).content.trim())
            .slice(-8)
            .map((h) => ({ role: h.role === "assistant" ? "assistant" : "user", content: h.content.slice(0, 600) }))
        : [];
      while (history.length && history[0].role !== "user") history.shift();
      const messages: Turn[] = [];
      for (const t of [...history, { role: "user" as const, content: message }]) {
        if (messages.length && messages[messages.length - 1].role === t.role) messages[messages.length - 1].content += "\n\n" + t.content;
        else messages.push({ ...t });
      }
      const r = await run(BOOK.replace("{TODAY}", today()) + "\n\n" + bookInfo(b.biz, b.state), messages, okBook, false);
      if (!r || "refusal" in r) return bookRes({ error: "ai_failed" }, 503);
      if ("out" in r) return bookRes({ ...r.out, engine: r.engine }, 200);
      return bookRes({ error: "ai_failed" }, 503);
    }

    // Meeting minutes from a recorded transcript.
    if (body.mode === "minutes") {
      const transcript = typeof body.transcript === "string" ? body.transcript.trim().slice(0, 40000) : "";
      if (transcript.length < 20) return Response.json({ error: "empty" }, { status: 400 });
      const title = typeof body.title === "string" ? body.title.slice(0, 120) : "";
      const kind = typeof body.kind === "string" ? body.kind.replace(/[^\p{L}\p{N} ’'&-]/gu, "").slice(0, 40) : "";
      // The kind of meeting shapes the points: an interview gets strengths, concerns and next step; a class gets key ideas and homework;
      // a doctor's visit gets what was said, medicines and the next appointment; a family gathering or event gets who brings what.
      const kindLine = kind ? `Kind of meeting: ${kind}. Shape the main points and actions for this kind of meeting, without inventing anything.\n` : "";
      const r = await run(MINUTES.replace("{TODAY}", today()), [{ role: "user", content: kindLine + (title ? `Meeting: ${title}\n\n` : "") + "Transcript:\n" + transcript }], okMinutes, true);
      if (!r || "refusal" in r) return Response.json({ error: "ai_failed" }, { status: 503 });
      if ("out" in r) return Response.json({ ...r.out, engine: r.engine });
      return Response.json({ title: title || "Meeting minutes", summary: (r.raw ?? "").trim(), points: [], decisions: [], actions: [], reminders: [], engine: r.engine });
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

    const hidden = activityNotes([message, ...history.slice(-4).map((h) => h.content)].join("\n"));
    const r = await run(SYSTEM.replace("{TODAY}", today()) + hidden, messages, okChat, false);
    if (!r) return Response.json({ error: "ai_failed" }, { status: 503 });
    if ("refusal" in r) return Response.json({ type: "answer", reply: "Sorry, I can't help with that one. Is there something else I can organise for you?", engine: r.engine });
    if ("out" in r) return Response.json({ ...r.out, engine: r.engine });
    return Response.json({ type: "answer", reply: (r.raw ?? "").trim() || "Sorry, I didn't get that. Could you say it another way?", engine: r.engine });
  } catch (e) {
    if (e instanceof Anthropic.RateLimitError) return Response.json({ error: "slow_down" }, { status: 429 });
    console.error("[assistant] AI call failed:", e instanceof Anthropic.APIError ? `${e.status} ${e.message}` : e);
    return Response.json({ error: "ai_failed" }, { status: 503 });
  }
}
