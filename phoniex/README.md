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
