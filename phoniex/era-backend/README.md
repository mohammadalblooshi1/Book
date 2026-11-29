# PHONIEX ERA backend

- `Code.gs`: the Google Apps Script backend for the ERA pages in `public/` (booking, room, inbox, forms). Paste it into Apps Script; see `SETUP.md`.
- `n8n-workflows/`: the AI Workforce agents (Reply, Reminder, Head of Operations). Import into n8n.

The pages stay "not connected" until `SCRIPT_URL` in each `public/*.html` holds the Apps Script Web app URL (ending in `/exec`).
