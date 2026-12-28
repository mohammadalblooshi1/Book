# PHONIEX reference gap analysis: fireflies.ai, metafor.io, getbaqi.co (28 Dec 2026)

## What was read (and what failed)
- fireflies.ai: homepage, /voice-agents, /notetaker, /daily-brief read with WebFetch. The first guesses /product/voice-agents and /product/ai-notetaker returned 404; real paths were taken from the homepage links (curl). Note: the fetch tool summarises pages. Where it labelled "UI ideas" for Fireflies it often said the page did not describe motion, so the UI notes below are marked (suggested) unless they are page content.
- metafor.io: one-page site (anchors #demo #features #about #wish only; no other pages exist). Read: homepage text (fetched HTML, text extracted), /llms.txt, site.css (animation names), app.js (it is a React bundle). That is 3 extra resources, as there are no extra pages.
- getbaqi.co: **FAILED.** getbaqi.co and www.getbaqi.co do not resolve in this session (the host is outside the allowed network domains, or does not exist). Nothing about Baqi is written here; it must be allowed in the session's network settings and re-run. No gaps were filled from memory.

---

## 1. fireflies.ai
**What it is:** an AI notetaker grown into a work assistant named "Fred": joins meetings, transcribes, summarises, drafts emails, answers questions across company knowledge, runs Voice Agent calls; 100+ integrations, MCP support.

**Homepage structure (in order):** Hero → AI Notetaker → Email Assistant → Slack Assistant → Fireflies Talk (dictation) → Fred Finds Answers → Knowledge Base → Knowledge Search → Tasks → Personal Assistant (daily brief, meeting prep) → Analytics → Fred Handles What's Next (automation) → AskFred → FredBots (scheduled recurring tasks) → Live Assist (in-call coaching) → Voice Agents → Talk To Fred Wherever You Work → One Fred. Many Roles (Sales / Recruiting / Marketing / Leadership) → Works With Your Tools → Enterprise Security → Testimonials → FAQ → closing "Work, Handled."

**Hero:** "Fred Remembers. Never Re-Explain." Fred keeps context from every meeting so you don't repeat yourself.

**Key features:** notes, transcripts, action items with owners; email triage and drafts; Slack catch-ups; knowledge search; task tracking across sources; deal analytics; Voice Agents; 200+ "AI Skills"; scheduled FredBots; Live Assist.

**Sub-pages:**
- /notetaker: hero "The #1 AI Notetaker For Your Meetings"; sections: capture automatically, accuracy, 100+ languages, speaker labels, auto language detection, AI summaries (Key Decisions, Action Items with owners, custom note templates, expandable summaries), capture anywhere (desktop no-bot, calendar bot, mobile, Chrome, file upload), "Remember every conversation" (search by keyword/speaker/time, AskFred Q&A over past meetings, Soundbites clips, timestamped comments), AI Skills, conversation intelligence (talk time, sentiment, topics), integrations, Live Assist, security, FAQ, "Meet Fred".
- /voice-agents: hero "Fireflies AI Voice Agents: automate routine calls at scale"; 4 use cases (screening interviews, sales discovery, inbound lead qualification, user research); "How it works" 4 steps (set questions + guardrails → connect knowledge → share a link → agent runs the call); human-like conversation (follow-ups grounded in knowledge, voice cloning ~30 s setup, 70+ languages, voice/accent/tone control); end-to-end (scorecard, CRM update, next steps, 24/7); "continue / pause / hand off" conversation loop; security; FAQ (incl. "Do they sound natural?"); final CTA "Let Voice Agents Run Your Next Call". The human "steps in when it matters".
- /daily-brief: "One Personalized Brief for Everything" with sections Action Items ("Commitments and follow-ups, surfaced before they're forgotten"), Popular Topics, Blockers, Open Questions (waiting for your reply), "Meetings. Email. Slack. All In One Brief.", "Built For However You Work" (role variants: individual, managers, sales/CS, recruiters); closing "Stop Catching Up. Start Moving Forward."
- No avatar/talking-mascot page exists in the homepage links (searched: /talk is dictation, /voice-agents is the closest).

**UI / motion ideas:** role tabs ("One Fred. Many Roles"); assistant personified by a name ("Fred"); (suggested) split view transcript ↔ summary with bullets jumping to timestamps; live transcript on one side and outputs filling on the other; voice samples per accent inside the FAQ answer.

**Trust / contact:** SOC 2 Type II, ISO 42001, GDPR, HIPAA/FERPA badges; "no training on customer data"; bot-visibility / recording transparency; testimonials; FAQ. No phone/email contact in content.

**AI-assistant ideas:** "never re-explain" memory; pre-meeting brief + post-meeting follow-up; "what did I miss" catch-up; ask questions across past meetings with cited sources; scheduled recurring bots; in-call live suggestions; voice agent that runs a call from a shared link with guardrails and hand-off.

**CTAs:** free plan ("No credit card required"), "Meet Fred", "Start capturing every conversation", book a demo.

## 2. metafor.io
**What it is:** a no-code "AI data engineer" (early access) that moves data from any source to any destination; you describe a pipeline in one sentence to your own AI assistant (Claude, ChatGPT, Gemini) or use its UI. Registered as Metafor FZ-LLC (UAE).

**Homepage structure (in order):** Nav (Demo / Features / About / Request access) → Hero with email "Get access" + "One sentence in. A pipeline out. Watch the video" → "What data wishes do you have?" wish form → Features ("Your AI data engineer. Simple for anyone. Always available.": Integrations, Scale, Data quality, Audit trail, Context layer, Access) → "Ask your AI. Or our UI." (assistant logos) → "Plug in anything. Reshape everything. Code nothing. Missing yours? Tell us" → "Bring your data. Keep control of it. Early teams shape the product." + request access → Footer → About (why, beliefs, founding team, "Meet Ward" 30-min booking link, LinkedIn, company registration).

**Hero:** "Move data from anywhere, to anywhere." / "Your top AI data engineer, without any engineering skills." / "Zero wait, zero dependency, max scale, max value."

**Key features:** connect anything; volume + low latency; checks before every write ("the write waits and tells you why"); full audit trail ("every action, on the record"); context layer for your AI; isolated teams, admin/member roles, secrets encrypted "and never shown again".

**UI / motion (from its CSS/markup):** keyframes named orbit / orbit-r (things orbiting a core), pulseRing / demoRing (pulsing ring on the demo play button), fxbreathe / fxfloat / fxdrift (ambient breathing, floating, drifting), blink (typing cursor), dash (animated dashed line = data flowing), glow, lift; hero "ha-arrive / ha-turn / ha-in / ha-out" (words arriving and turning); a sticky scroll scene ("uni-stick / uni-track / uni-core / uni-ask / uni-say": an "ask" that a central core "says" back as you scroll); a demo stage with a play hit-area. Big serif + mono type mix (Instrument Serif, Inter Tight, IBM Plex Mono).

**Trust / contact:** "We use your email only to reply to you"; hidden honeypot field on every form ("Leave this empty"); beliefs incl. "The plain truth. No hype, no made-up numbers."; real founder with a 30-min booking link; company registration line; /llms.txt describing the product for AI tools (and disambiguating its name).

**AI-assistant ideas:** "Ask your AI. Or our UI." (work from the assistant you already use); one sentence → a built result; "Missing yours? Tell us"; context handed to your AI.

**CTAs:** Get access / Request access / Start; Watch the video; Send (wish); Tell us; Meet Ward; LinkedIn.

## 3. getbaqi.co
Not read: the host does not resolve here. Allow getbaqi.co in the network settings and re-run this part.

---

## PHONIEX today (what was checked)
- home.html sections: Hero (mini chat card "Hello! I'm PHONIEX…", Listen) → "Who is PHONIEX for?" two doors + "Your kind of place" strip (salon … university, hospital, company, government) → "Meet your PHONIEX" personal film (+ layout options A/B/C) → "What PHONIEX does" skills grid (point = phoenix explains) → "Why PHONIEX is different" (6 cards) → "One message in, one reminder out" scroll story with phone → final "Tell PHONIEX what you need" + wish box → Contact (ask assistant / book a meeting).
- assistant.html views: request, appointment, upcoming, reminder, renewal, note, form, know, log (activity log), settings; phx-brief.js one-minute spoken briefing card (today, tomorrow, renewals) with lines lighting as spoken; phx-talk.js voice + live captions; phx-arrive.js fly-in; phx-skills.js "My skills" + "Watching for you"; phx-approve.js approval card; assistant-tools.js meeting checklist + "Since last time".
- room.html: record with consent, AI minutes (summary, decisions, actions, "Each person's part", "Open items before the next meeting"); no search across saved minutes.
- builder.html: 84 sections, FAQ section for pages, share link; no mic (0 SpeechRecognition); no "why is this closed".
- social.html: Buffer-like planner; no mic.
- followup.html: messages to approve, coming up, automatic sending "coming with accounts".
- Not found anywhere: honeypot fields, meeting recall Q&A, talk-time/speaker stats, "Blockers / Open questions" brief sections, rehearsal/test mode, role-tuned brief, sticky "ask → answer" scroll scene, voice/accent picker for the phoenix.

---

## Gap table
Status: YES (where) / PARTLY / NO. Size S/M/L. Every "own version" is PHONIEX's, not a copy; no prices, testimonials, logos, numbers, certifications or contact details are invented; never asks for ID/passport numbers.

| # | Idea (source) | In PHONIEX? | PHONIEX own version | Where | Size |
|---|---|---|---|---|---|
| 1 | Named, personified assistant "Fred" (FF) | YES: the phoenix, phx-anim/phx-talk, hero chat | Keep; give it one signature line in both languages used everywhere ("I'll remember, so you don't have to repeat") | home hero, assistant welcome | S |
| 2 | "Never re-explain" memory (FF hero) | PARTLY: memory off by default, "Since last time" | "What I already know about you" card: the few facts saved on this device (area, usual times, family names you chose) with one-tap forget each; the chat uses them and shows "used: your usual Thursday" | assistant settings + chat note | M |
| 3 | Ask questions across past meetings, with sources (FF AskFred / notetaker) | NO (minutes exist, no search) | "Ask your minutes": "What did we decide about the hall?" / "شو اتفقنا عن القاعة؟" → the line, meeting name, date, owner, "open minutes"; says "not in your minutes" when nothing matches | assistant chat (meetings) | M |
| 4 | Daily brief with Action items / Blockers / Open questions (FF daily-brief) | PARTLY: phx-brief.js has today, tomorrow, renewals | Add "Waiting for you" (requests not confirmed yet, approvals pending) and "Stuck" (requests with no reply after N hours, set by you) rows; each row has one action button | assistant welcome brief | S |
| 5 | Role-tuned brief (FF "Built for however you work") | PARTLY: two doors exist | Brief order follows the door: family (renewals, occasions first) vs business (today's customers, unanswered requests first) | phx-brief.js | S |
| 6 | Key decisions + action items with owners, bullets jump to the transcript (FF) | PARTLY: room.html has decisions, actions, each person's part | Tap a decision to see the exact sentence it came from (highlighted in the transcript); "Send each person their part" via WhatsApp text they approve | room.html | M |
| 7 | Speaker labels, talk-time bar (FF) | NO | "Who spoke" ribbon in minutes: names the people typed in, coloured turns, a simple share bar (percent from the transcript, never invented); only when the recording has names | room.html | M |
| 8 | Soundbites / clips (FF) | NO | "Keep this moment": mark a line in the minutes as a highlight and share the text quote (not audio) with time | room.html | S |
| 9 | Voice Agents run a call from a shared link with guardrails + human hand-off (FF) | PARTLY: booking-page chat-to-book exists | "Your phoenix at the front desk": on the booking page the customer can talk (device voice) to the page's assistant; owner sets "things I never answer" and "hand to me when…" rules; hand-off sends a WhatsApp to the owner | builder.html settings + booking page | M |
| 10 | 4-step "How it works" stepper with live preview (FF voice agents) | YES: "One message in, one reminder out" scroll story | Keep; no duplicate section | home | - |
| 11 | Voice/accent/tone picker with live samples (FF) | NO | "Choose how your phoenix sounds": device voices filtered to EN/AR, speed, a "say hello" sample in Emirati Arabic; saved on the device | assistant settings | S |
| 12 | Live Assist: suggestions during a call (FF) | NO | "Whisper card" in room.html: while recording, a quiet card shows the meeting checklist items not yet covered ("guest count not discussed yet"), from the checklist you wrote | room.html | M |
| 13 | Scheduled recurring bots (FF FredBots) | PARTLY: hourly tasks are internal; reminders exist | "Every week" skills: "Every Sunday 8pm tell me the week's bookings" chosen in My skills; runs in the browser when open, says so honestly | phx-skills.js | S |
| 14 | Role tabs "One Fred. Many roles" (FF) | YES: "Your kind of place" strip + doors | Keep; no new section | home | - |
| 15 | Trust badges / security page (FF) | PARTLY: privacy.html, honest-AI line, activity log | Do NOT add certifications PHONIEX doesn't hold. Add a "What PHONIEX never does" card (never says booked before confirmed, never asks for ID numbers, never sends without your OK, at most 3 reminders), linking to privacy | home "Why different" (merge, not new section) | S |
| 16 | FAQ with an audio answer inside (FF) | NO on home (builder pages have FAQ) | Don't add a homepage FAQ section; instead the assistant answers "Is it a real person?" etc. and the phoenix can say it aloud | assistant chips | S |
| 17 | "One sentence in. A pipeline out." (MF) | PARTLY: builder "built by chatting" | "One sentence in. A booking page out.": a single input on home's business door; typing "Ladies salon in Al Ain, 10 to 10" draws a live mini page preview in place, then "Open in the builder" | home doors (business) → builder | M |
| 18 | Data wish form (MF) | YES: home wish box opens chat | Keep | home final | - |
| 19 | "Checks before every write: the write waits and tells you why" (MF) | NO | "Why is this closed?" in builder preview: tap a grey day/time, see the rule (hours, break, holiday, cutoff) and jump to edit it. Also "Before I send" check on requests: missing date/guest count is shown with the reason | builder.html, assistant | M |
| 20 | Full audit trail (MF) | YES: activity log view | Add "why" to each log line (which rule/skill did it) | assistant log | S |
| 21 | "Ask your AI. Or our UI." (MF) | PARTLY: llms.txt exists | "Use PHONIEX from your own AI": a copyable prompt block describing your booking page for any assistant, plus the page link | builder share card | S |
| 22 | "Missing yours? Tell us" (MF) | YES: several pages | Keep | - | - |
| 23 | Honeypot field on forms, "email used only to reply" (MF) | NO honeypot; reply note PARTLY | Hidden "leave empty" field on booking-page and forms requests; line "We use your details only for this booking" | phx-book-client.js, form.html | S |
| 24 | Real founder + "Meet <name>" booking link + registration line (MF) | PARTLY: "Book a meeting with us" | Needs the user's real details; leave blank until given. Never invent | home contact | BLOCKED |
| 25 | "The plain truth. No hype, no made-up numbers." belief (MF) | PARTLY: honest-status card | One short "Our promises" line inside the merged card (#15) | home | S |
| 26 | Orbit / breathe / float / dashed-flow motion (MF CSS) | PARTLY: phx-motion.js, fly video | Skills orbit the phoenix; a dashed "golden thread" draws from your message to the reminder in the scroll story | home | M |
| 27 | Sticky scroll "ask → core → says" scene (MF) | PARTLY: scroll phone story | Merge into the existing story: a typed question at the top flies into the phoenix and comes out as the answer card (no new section) | home h-story | M |
| 28 | Pulsing ring on the demo play (MF) | NO | Ember ring pulsing on "Play my film" and the hero "Listen" | home | S |
| 29 | Words arriving/turning in the hero (MF ha-arrive/turn) | NO | Hero rotating noun: "for your clinic visit / your salon / your wedding / your renewal", switching EN/AR | home hero | S |
| 30 | llms.txt that describes the product to AI tools (MF) | YES: public/llms.txt | Keep | - | - |
| 31 | Integrations grid with logos (FF/MF) | NO | Don't show logos of apps not connected. Show "Works today: WhatsApp text, your calendar file, your phone's reminders" honestly | assistant settings | S |
| 32 | Baqi ideas | NOT READ | - | - | - |

**Counts (31 rows of ideas, getbaqi excluded):** YES 7 (#1, 10, 14, 18, 20 is YES+, 22, 30) · PARTLY 13 (#2, 4, 5, 6, 9, 13, 15, 17, 21, 24, 25, 26, 27) · NO 11 (#3, 7, 8, 11, 12, 16, 19, 23, 28, 29, 31). #24 is blocked on the user's details.

---

## Make it exciting (8 "wow" ideas, PHONIEX's own)

1. **The phoenix answers out loud on the homepage, within 3 seconds.** Inspired by FF Voice Agents' "talk to a sample agent". The hero chat card gets a big ember mic: say "Book my car service Thursday after work" and the phoenix (phx-anim + phx-talk) listens (wings lift), thinks (eyes glow), and speaks back a "What I understood" card: service · Thursday · after 5pm, then "Continue in the assistant" with it all carried over. Device voice only, nothing sent. Where: home hero → assistant. Size M.

2. **"One sentence in, a booking page out", live on home.** Inspired by MF. In the business door, type or say one sentence; a mini booking page assembles in front of you (name, hours chips, services, a sandstone header in your colour) with a typing cursor and a golden thread drawing each part. "Make it real" opens builder.html pre-filled. Where: home business door. Size M.

3. **Ember thread through the story.** Inspired by MF's dashed flowing line and FF's flow diagrams. In "One message in, one reminder out", one glowing ember travels down the page from your message bubble, through "Request sent", "Confirmed", to the single reminder, then fades out ("then quiet"). Reduced motion: static line. Where: home h-story. Size S.

4. **The phoenix that remembers you.** Inspired by FF "Fred remembers". On a return visit (device storage), the phoenix lands and says "Welcome back. Your Mulkiya is in 28 days; want me to find a test slot?" using only what you saved, with a visible "forget me" link. Where: assistant welcome (phx-arrive + phx-brief). Size S.

5. **"Ask your minutes", with the sentence lighting up.** Inspired by AskFred. Ask "Who's bringing the sweets?" and the answer card flips open the minutes and highlights the exact line in gold, with the meeting name and date. Where: assistant + room.html. Size M.

6. **Whisper card during meetings.** Inspired by Live Assist. While recording, a small phoenix feather card quietly ticks off checklist items as they're said and nudges "Date not agreed yet" before the end. Where: room.html. Size M.

7. **Rehearse your front desk.** Inspired by FF voice-agent guardrails + MF "checks before write". In the builder, "Test my phoenix" plays 6 labelled sample customers (Emirati Arabic, Arabizi, English: urgent, "after work", "ladies only?", parking, a question your page can't answer). Each reply shows green (answered from your page) or amber (gap → "add this to your page" opens the section). Where: builder. Size M.

8. **Hear your phoenix in your accent.** Inspired by FF's voice/accent control. A playful "Pick my voice" strip: tap through device voices; the phoenix says "Hala! Shu nirattib lik el-yom?" / "Hello! What shall we arrange today?" and its beak syncs. Saved on the device. Where: assistant settings (+ "Listen" on home uses it). Size S.

---

## Build next (ranked; static HTML/JS, no server)
Rules kept: homepage stays a short briefing leading into the one assistant; nothing duplicates an existing section; no "Made in the UAE for the world", "from the UAE" or "data never sold" lines; no invented prices, testimonials, logos, numbers, certifications or contacts; no ID/passport numbers.

1. **Talk to the phoenix in the hero (wow #1).** The single biggest "wow" and it answers the user's repeated "I can use my voice" and "how it talks" asks. Reuse phx-talk.js states and the booking chat's understanding; show "What I understood" chips; hand everything to assistant.html via the URL/hash. It replaces nothing and adds no section: it upgrades the hero card that is already there. Size M.

2. **Ask your minutes (gap #3, wow #5).** Search the minutes room.html saves on the device, answer with the exact line, meeting, date and owner, highlight it in gold, and say "not in your minutes" when there's no match. Brings Fireflies' strongest idea in PHONIEX's honest, on-device way. Size M.

3. **One sentence in, a booking page out (gap #17, wow #2).** A one-line input inside the existing business door builds a live mini page preview with a golden thread animation and opens builder.html pre-filled. Turns the builder promise into a ten-second demo without a new section. Size M.

4. **Rehearse your front desk (wow #7).** "Test my phoenix" in builder.html: 6 labelled test customers in three language styles, green/amber results, each gap jumps to the section to fix. Professional and unique; answers "make the assistant more advanced". Size M.

5. **"Why is this closed?" + "Before I send" checks (gap #19).** In the builder preview, tap a grey slot to see the rule and edit it; in the assistant, a request missing a date or guest count waits and says why. Metafor's "the write waits and tells you why", applied to bookings. Size M.

6. **Brief that shows what's waiting (gaps #4, #5; wow #4).** Add "Waiting for you" and "Stuck" rows to phx-brief.js, order them by the door chosen (family/business), and greet return visitors with one remembered fact and a "forget me" link. Small change, high daily value. Size S.

7. **Ember thread + hero motion (gaps #26-29; wow #3).** One glowing ember travels the existing scroll story, a rotating "for your…" noun in the hero (EN/AR), and an ember pulse ring on "Play my film" and "Listen". All CSS/JS in phx-motion.js, reduced-motion safe, no new sections. Size S.

8. **Whisper card in meetings + "Each person's part" send (gaps #6, #12; wow #6).** During a recording, a quiet card ticks off the meeting checklist and flags what's not agreed yet; after it, tap a decision to see its source sentence and send each person their part as WhatsApp text they approve. Size M.

Next after these: voice picker (wow #8, S), honeypot field + "details used only for this booking" line (gap #23, S), "What PHONIEX never does" merged into "Why different" (gap #15, S).

Blocked: getbaqi.co (network), founder/"Meet" details (needs the user's own real details).
