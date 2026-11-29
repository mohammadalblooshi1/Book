# PHONIEX ERA · Public booking and client workspace

Anyone can open your booking page, without an account. They fill in your form, pick a date and time, and get their own PHONIEX ERA room straight away: video meeting (free, by Jitsi), chat with you and file sharing.

You run everything from your private **Inbox** page: every client and group in one list, chat like Teams, groups, notes and meeting minutes, meeting recordings and files, and follow-ups and reminders that email you when they're due. Data lives in your Google Sheet, files in your Google Drive, meetings in your Google Calendar.

Everything is free. Do the setup on a computer; it takes about 15 minutes.

## Part 1 · The Google side (your Sheet and Calendar)

1. Go to sheets.google.com and create a new sheet called **PHONIEX ERA Leads**.
2. In the sheet, open **Extensions → Apps Script**.
3. Delete the code you see, then paste everything from **Code.gs**. Click **Save**.
4. `SITE_URL` near the top is already set to `https://phoniexintelligence.com`, so links in emails point to your website.
5. At the top, choose the function **setup** and click **Run**. Google asks for permission (Sheets, Calendar, Drive, Gmail and timers): choose your account, then **Advanced → Go to project → Allow**. The tabs appear in your sheet, and you get an email with your **owner key**. Keep it private: it's the password for your Inbox.
6. Click **Deploy → New deployment**. Click the gear icon and choose **Web app**:
   - Execute as: **Me**
   - Who has access: **Anyone**
   Click **Deploy**, then copy the **Web app URL**. It ends in `/exec`.

## Part 2 · Your public page

Do this in all five pages: **site/index.html**, **site/room.html**, **site/inbox.html**, **site/forms.html** and **site/form.html**.

1. Open the file in a text editor (Notepad works).
2. Find this line: `const SCRIPT_URL = '';`
3. Paste your Web app URL between the quotes, for example:
   `const SCRIPT_URL = 'https://script.google.com/macros/s/AKfy.../exec';`
4. Save the file.

## Part 3 · Already online

The five pages are already on the PHONIEX ERA website, so you don't need Netlify:

- Booking page: **https://phoniexintelligence.com/index.html** (the website's **Book a meeting** button opens it)
- Your Inbox: **https://phoniexintelligence.com/inbox.html** (don't share it; it only opens with your owner key)
- Forms: **https://phoniexintelligence.com/forms.html**

`SITE_URL` in Code.gs is already set to `https://phoniexintelligence.com`.

After Part 1, send the Web app URL (ending in `/exec`) to Claude, or paste it into the five files in `public/` of the website code.

## Test it

Open your address on your phone, fill the form with a second email address of yours, and book a time. You should see:
- the "Open your PHONIEX ERA meeting room" link on screen,
- an invitation in that second inbox,
- the meeting in your Google Calendar,
- a new row in the **Leads** tab,
- an email to you: "PHONIEX ERA: meeting booked with …".

## Change your meeting hours

At the top of Code.gs, edit `CFG`:
- `OPEN` / `CLOSE`: meeting hours, UAE time (now 08:00 to 22:00)
- `DAYS`: open days, 0 = Sunday … 6 = Saturday (now every day)
- `MEETING_MIN`: meeting length (now 30 minutes)
- `DAYS_AHEAD`: how far ahead people can book (now 730 days = 2 years)

After any change to Code.gs: **Deploy → Manage deployments → pencil icon → Version: New version → Deploy**. The link stays the same.

## Good to know

- Times already busy in your Google Calendar are hidden from visitors, so you're never double-booked.
- Hidden spam trap and a 30-second limit per email reduce fake requests.
- Google limits how many emails a free account can send each day. That's fine for normal use.
- Visitors who choose **Just send my details** go to the Leads tab without a meeting.

## Your Inbox (owner only)

Open **/inbox.html** on your site and paste the owner key from your email. It stays signed in on that device until you tap **Sign out**.

- **Conversations:** every booking creates one automatically, named after the client. New messages move it to the top.
- **Chat:** reply as PHONIEX ERA and attach files with **+**. The client gets an email (at most one every 10 minutes per conversation) with their link.
- **New group:** give it a name and list members, one per line: `Name, email`. Each member gets a personal link by email to chat, share files and join the group's video room.
- **Notes & records:** private notes and meeting minutes (summary, decisions, action items). Only you see these.
- **Follow-ups:** add what to do and when. Every 15 minutes PHONIEX ERA checks and emails you anything due. Tick it when done.
- **Files:** upload files or **meeting recordings** (up to 10 MB each). They're saved in a Google Drive folder called **PHONIEX ERA Files** and shared with that conversation.
- **Members:** copy each person's personal link or add someone new.
- **Start video:** opens the conversation's Jitsi room.

To record a meeting: in the Jitsi call, use your phone or computer's screen recorder (Jitsi's built-in recording needs a paid add-on), then upload the file here as a **Meeting recording**. For files over 10 MB, put them in Google Drive and paste the link into the chat or a note.

## Forms (you and your team)

Open **/forms.html** on your site. You sign in with your owner key; team members sign in with their own account key.

- **New form:** start blank or from a template (Client intake, Service feedback, Event registration).
- **Sections:** use the **Sections − / +** control to choose how many sections the form has. Clients fill one section at a time.
- **Questions:** 13 types: short answer, paragraph, email, phone, number, date, time, dropdown, multiple choice, checkboxes, rating 1 to 5, yes/no and file upload. Mark any as required, reorder, duplicate or remove.
- **Share:** copy the link, send it on WhatsApp or by email, or let PHONIEX ERA email it to a list of clients. Clients don't need an account.
- **Responses:** see them in a table, open one to read it in full, or download a CSV (opens in Excel). The form's maker gets an email when new responses arrive (at most one every 10 minutes per form). Uploaded files go to a Google Drive folder called **PHONIEX ERA Forms**.
- **Close / Reopen / Archive:** stop or restart answers. Nothing is deleted.

**Team accounts:** in **Team accounts** (only you see this tab), add a name and email. They get an email with their account key. Each person sees only their own forms and responses; you see everything. Use **Turn off** to block someone's access.

## Personal links

Each person's link looks like `room.html?t=…` and works only for that one conversation. Anyone who has the link can read that conversation, so people should keep their link private. To remove someone, delete their row in the **Members** tab of your sheet.

## Meeting rooms

Each booking gets its own room, for example `PHONIEX-ERA-3f9a1c2b7d4e`. The visitor opens their personal room page and taps **Join video meeting**; the video call runs on free Jitsi in the browser or the Jitsi Meet app. You join from the same link in your Google Calendar event. Meetings can last up to about 95 minutes. When you start the room, Jitsi may ask you to sign in (for example with Google) before others can join.
