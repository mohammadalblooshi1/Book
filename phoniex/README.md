# PHONIEX Intelligence website

The live website at https://phoniexintelligence.com (the **booking version**, built from the PHONIEX ERA files).

| Page | File |
|---|---|
| Homepage (`/`) | `public/home.html` |
| Book a meeting | `public/index.html` |
| Client meeting room | `public/room.html` |
| Owner inbox | `public/inbox.html` |
| Forms workspace / client form | `public/forms.html`, `public/form.html` |
| AI Workforce | `public/workforce.html` (n8n files in `public/workflows/`) |

The backend (Google Apps Script) and the AI agents are in `era-backend/`; see `era-backend/SETUP.md`.
Booking, rooms, inbox and forms work once `SCRIPT_URL` in the five pages holds the Apps Script Web app link (ending in `/exec`).

Run locally: `npm install`, then `npm run dev`. Old addresses (for example `/contact` from printed QR codes) redirect in `next.config.ts`.

See `VERSIONS.md`.

## PHONIEX AI engines (free Qwen first, Claude as backup)

PHONIEX AI (`/assistant`, code in `src/app/api/assistant/route.ts`) is the organising assistant: bookings, appointments, reminders, notes and registrations. It replies in English, Modern Standard Arabic or **Emirati dialect**, matching how the user writes.

- **Notifications:** saved reminders and appointments notify at the times picked under "Notify me" (at the time, 15 min, 1 hour, 2 hours or 1 day before), through browser notifications (`public/sw.js`) plus an in-page alert. They work while the page is open or installed to the home screen. "Add to calendar" downloads an `.ics` with the same alerts, so the phone reminds people even when the site is closed.
- **Snap it, book it:** the camera button in the chat box (also in the + menu and on the welcome screen) takes a photo of an invitation card, appointment slip, school notice or ticket. PHONIEX AI reads the date, time and place and returns an appointment or reminder card with at most 3 alerts, for the user to check and save. The browser shrinks the photo before sending it, and the server never stores it. Photos are read by Claude, or by a local vision model if you set `OLLAMA_VISION_MODEL` (for example `qwen2.5vl:7b` after `ollama pull qwen2.5vl:7b`). The text-only `qwen2.5:7b` can't read photos.
- **Upcoming** (`/assistant.html#upcoming`) lists everything coming up by day.
- **Record & minutes** (meeting room → "Record & minutes" tab) records the meeting, shows the words live, and has PHONIEX AI write the minutes (summary, decisions, action items, reminders) to download as Word or PDF, share in the room chat, or add to a calendar. Room members can save the audio to Files. After pulling this change, redeploy the Apps Script (`era-backend/Code.gs`) so members' recordings are labelled as meeting recordings.

It tries the engines in this order:

1. **Qwen on Ollama (free)**, which runs on your Windows PC:
   - Install Ollama, then run `ollama pull qwen2.5:7b` (if your PC has 16 GB+ of GPU memory, `qwen2.5:14b` gives better Arabic).
   - Expose it with a Cloudflare Tunnel:
     `cloudflared tunnel --url http://localhost:11434 --http-host-header="localhost:11434"`
   - In Vercel → Settings → Environment Variables, add `OLLAMA_URL` = the tunnel address. Optional: `OLLAMA_MODEL` (default `qwen2.5:7b`), and `OLLAMA_API_KEY` if your tunnel or proxy needs a Bearer token.
   - Ollama has no password of its own. Anyone who finds the tunnel address can use it, so protect it with Cloudflare Access or a proxy for real use.
2. **Claude (backup)**: set `ANTHROPIC_API_KEY` (or `AI_GATEWAY_API_KEY`). Claude is used whenever the PC is off, Ollama takes longer than 25 seconds, or Qwen's answer isn't usable.

With neither engine available, the page falls back to its built-in demo answers. Each reply includes `engine: "qwen"` or `"claude"`, so you can see which one answered.
