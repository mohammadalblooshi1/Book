# PHONIEX Intelligence: audit of every user request and idea (28 Dec 2026)

## Sources
- Main transcript `/root/.claude/projects/-home-user/a9972ffe-6d2f-54fc-9f3b-9f1b02151dde.jsonl`. This is the only session file in `/root/.claude/projects/`. It contains:
  - 3 genuine typed user messages (28 Dec, 07:13, 07:18 and 08:37).
  - 2 user messages sent mid-turn (28 Dec, 07:23 and 07:24).
  - 6 compaction summaries. Their "All user messages" lists hold the user's earlier words, from the first sessions to 23 Dec, quoted exactly.
- Between 23 Dec and 28 Dec 07:13 there were no genuine user messages. The ~420 hourly "Booking research and improvement round" prompts were skipped, along with gh notices, task notifications and subagent hand-backs.
- Code checked: everything in `/home/user/phoniexintelligence/public` (12 HTML pages and the phx-*.js scripts).
- Research checked: `/home/user/Book/previews/best-of-mix/research/booking-master.md` ("Built" lines, running total about 3,470) and market-*.md.
- Links the user shared:
  - Fireflies website and its Instagram https://www.instagram.com/share/GHY_cDi3S
  - Booking idea https://www.instagram.com/share/EAn76McRe
  - https://metafor.io/
  - Buffer, as a description
  - OpenAI "AI for real-estate agents" idea, as a description
  - Muse/Fireflies "Meeting checklist" screenshot
  - Phoenix image, phoenix GIF and a design screenshot
  - Safari "can't connect" screenshot

Status key:
- **BUILT**: found in code.
- **PARTLY**: built, but something named below is missing.
- **NOT BUILT**
- **BLOCKED**: needs something from the user.
- **DROPPED/REVERSED**: the user took it back.

## Requests, ideas and preferences

| # | Request (user's words, date) | Status | Where / what's missing |
|---|---|---|---|
| 1 | Research what is unique and not on the market: "What's the unique and not available that to make my website more cute and better?" (before 18 Dec) | BUILT | research/sweep-A…EJ, booking-master.md; dozens of "own version" features built |
| 2 | "remove that feature of the parent link from the website itself" (early Dec) | DROPPED/REVERSED | Removed; grep for parent link finds nothing in public/ |
| 3 | Event planner booking: "customize something related to event planner… salon or with religion [wedding] or… party" (early Dec) | BUILT | builder.html SEC_FIT event/wedding/party list; phx-book-client.js multi-day occasions (Henna night, Nikah, Walima…), "Invite your guests" (.cciv), "Bringing your own?", guests field; phx-biz.js Events |
| 4 | "share the website", "showme in aircraft", "Share full version updated in aircraft" (repeated) | BUILT | Artifact https://claude.ai/artifact/WCefHxd99MGjZf6JDVvrAC, plus HTML zip |
| 5 | "yes make it live", "Show the vercel", "The real website", "It's not showing anything" (early Dec, 22 Dec) | DROPPED/REVERSED | 28 Dec: "the live website canceled… keep it in artcraft and html" |
| 6 | "Where the reminders and appointments? Booking inside the website" | BUILT | assistant.html views reminder, appointment, upcoming and request; reminders scheduled in the browser (privacy.html) |
| 7 | "I can use my voice inside it" | PARTLY | Voice is in assistant.html ("Talk to PHONIEX", phx-talk.js), in the booking-page chat (phx-book-client.js SpeechRecognition) and in room.html. **Missing:** no voice in builder.html or social.html |
| 8 | "check… as audit what my website need… more awards", "Ok improve for awards" | BUILT | axe WCAG 0 violations, speed round, best.html; continuing rounds |
| 9 | "make it all of them inside the chat. Once there is a section there also to choose them" | BUILT | assistant.html sidebar views (10 data-view) plus chips |
| 10 | "share to me the websites to check which is the best layout or interface" | BUILT | best.html; home.html "Layout options for your review: A Cinema / B Side by side / C Phoenix stage" (user has not picked one yet) |
| 11 | Buffer: "Same as buffer but in phoniex", "Where to put the automatic posting" | PARTLY / BLOCKED | Built in social.html: write once for all channels, week plan, queue, Instagram grid preview, results typed in, UAE occasions calendar, AI helper (EN/Emirati), "Ask me before each automatic post", sample Connect. **Real automatic posting is BLOCKED:** it needs a Meta app and the user's accounts. |
| 12 | "did u do research for daily for interface and features… share to me… the links" | BUILT | booking-master.md and sweep files, each with source links |
| 13 | "I want mixed of interfaces and features from best apps… share the sample… approve… Sunday" | BUILT | best-of-mix preview; Sunday 3 Jan showing task trig_01KjPwKMSHaghn4JByzGEnvY |
| 14 | "Take some ideas from firefliesai… create the avatar attached… how it talk" | BUILT | phx-anim.js: wings flap, eyes blink, beak moves while talking. phx-talk.js: idle/listen/think/speak states with live captions |
| 15 | "mix… I don't want it to be copy pate… The avatar should be in video also to take about his benefits" | BUILT | home.html "Meet your PHONIEX" personal film (phx-video.js canvas, EN/AR, downloadable) |
| 16 | [GIF] "Add this video Phoneix in website" | BUILT | home.html #flyV phoenix-fly.mp4/webm/webp |
| 17 | "size of words and fonts and… background… aligned with the bird… professional" | BUILT | phx-dawn.css (Desert Dawn) loaded on all 12 pages; Aa text-size button on home |
| 18 | "I liked B" | BUILT | Desert Dawn (design B) |
| 19 | "It should be for whome this website", "Both, two clear doors" | BUILT | home.html "Who is PHONIEX for?" with two doors: "For me and my family" and "For my business" |
| 20 | "All + Uni + hospitals + companies" | PARTLY | Covered in builder.html SEC_FIT (school/university, clinic/hospital, government/company) and phx-biz.js. **Missing:** the homepage never names universities, hospitals or companies |
| 21 | "Everything this booking will be for any business"; "Dear why u put majlis call and iftar and golden hour only… don't make my app limited for any section" | BUILT | 84 builder sections, 10 business-fit families, phx-room-kind.js (any meeting kind), wide occasion list |
| 22 | "In video the phoniex should fly then come infront of camera taking and standing"; "U can promoted / U can created" | PARTLY / BLOCKED | phx-video.js canvas film: the phoenix lands on a sandstone ledge, stands and talks. **Missing:** a "flies toward the camera" close-up. A generated real video is BLOCKED (the Veo credential form was declined) |
| 23 | "Today also continues working no sleep", "Don't stop working till Sunday", "make it 24 hors without stoping" | BUILT | Hourly task trig_01W6wTkoRebnspwySvXm4ty9 (research → polish → sections). It ends after 2 Jan |
| 24 | "Make it for global international to win awards / But representing uae" | BUILT | EN + Emirati Arabic, Arabizi, Dubai time, UAE occasions; global business list |
| 25 | [screenshot] "Make the first background and others aligned with" | BUILT | Desert Dawn on every page. The screenshot itself could not be re-checked |
| 26 | "It's become all in one as proffeisnal ai agent" | BUILT | home hero "One AI agent for your bookings, reminders and meetings" |
| 27 | "where u will put settings and gif and video ?" | BUILT | assistant.html Settings view; video/GIF on home |
| 28 | "from firefiles and others combine it in one website" | BUILT | home + assistant + room + social + builder share one design |
| 29 | "remove duplicates… homepage and in try asistant"; "Home page to the point about the phoniex"; 19 Dec "homepage only for briefing… why it's unique" | BUILT | home: "Why PHONIEX is different… You use them all inside the assistant"; the wish box opens the chat |
| 30 | "Change the size of the Arabic and font" | BUILT | Aa control; IBM Plex Sans Arabic / Readex Pro |
| 31 | "take 1 million websites…", "Make it 30,000", "daily research till Sunday 3 Jan" | PARTLY | Honest count is about 3,470 products checked; 30,000 will not be reached by 3 Jan |
| 32 | "U should update them by yourself based on market in uae and prority" | BUILT | UAE priority queue in booking-master.md |
| 33 | "Add muse app benifit skills in my phoniex" | BUILT | phx-skills.js ("My skills" on/off, "Watching for you"), phx-approve.js approval card, "Skill used" note |
| 34 | "The result show me Sunday 3 Jan" | BUILT | trig_01KjPwKMSHaghn4JByzGEnvY (3 Jan 09:00 Dubai) |
| 35 | 19 Dec "create a flying bird… once I will open the chat AI" | BUILT | phx-arrive.js in assistant.html: the phoenix flies in once and lands as the chat picture |
| 36 | 19 Dec "you should put it even for the aircraft, for the bird that is flying" | BUILT | phx-arrive.js also runs inside the preview frame |
| 37 | 19 Dec "For the aircraft, it should show to me the live… No need for so many things." | BUILT | The artifact opens the site |
| 38 | 20 Dec "I want same this idea for booking https://www.instagram.com/share/EAn76McRe" | BLOCKED | The reel could not be opened, and no record says what it shows. It needs one line from the user saying what the idea was |
| 39 | 20–21 Dec "Same as open ai for real state agent idea… Don't make it as real estate make it for booking in general" | BUILT | Chat-to-book on every booking page (phx-book-client.js); "What I understood" chips |
| 40 | 21 Dec "can u make the ai asistant more advance in response and understand" | PARTLY | Built: Arabizi, many intents, soonest-free finder, urgent exit, time ranges. **Missing:** a real AI-model mode needs a backend and API key, which is BLOCKED now that the live site is cancelled. The preview uses the offline understanding |
| 41 | 22 Dec "no need emirates id putting digits… no need to type emirates id or passport only putting dates" | BUILT | maskIds in assistant.html and phx-book-client.js; unId and "[number removed]" in builder sections |
| 42 | 22 Dec "remove this from the UAE / Your data is never sold or used for ads… Made in the UAE for the world" | DROPPED/REVERSED (removed) | Not in the visible text. **Open question:** home.html meta descriptions still say "built in the UAE" (2 places). It was asked in round 71 and has no answer |
| 43 | 22 Dec "keep improving 24 hours searching the best of it globaly till 3/1… proffesnal… unique" | BUILT | Hourly rounds |
| 44 | 22 Dec "Share the phoniex video or gif alone" | BUILT | phoenix-fly.mp4/webm/webp files; the personal film is downloadable |
| 45 | 23 Dec "keep improving till 3 jan for sections options all sections" | BUILT | 84 sections (latest: Sizes, Lights on, For now we are at…) |
| 46 | 23 Dec "check globally whats their in market… design features sections and points and all in list" | BUILT | research/market-design.md, market-features.md, market-points.md |
| 47 | 23 Dec "adding by yourself what fits and making it unique nn need for duplicates ideas" | BUILT (ongoing) | Duplicate checks in each round |
| 48 | 23 Dec "take a ideas similar from this website also https://metafor.io/" | BUILT | home "What do you wish PHONIEX did for you?" wish box; llms.txt |
| 49 | 23 Dec [Muse/Fireflies Meeting checklist] "Add this one please" | BUILT | assistant-tools.js meeting checklist, ready invite, "After the meeting: notes → action checklist", "Since last time" |
| 50 | 28 Dec "the live website canceled… keep it in artcraft and html" | BUILT | Relative paths, phx-client-text.js, PHONIEX-website-html.zip |
| 51 | 28 Dec "for building website it should share the link so the clients or customers can preview it" | BUILT (BLOCKED for outside viewers) | builder.html #plink "Share link" (page packed into the link), Copy, Send on WhatsApp, Open it. Outside clients can open it only after the user shares the artifact as "anyone with the link" on claude.ai |
| 52 | 28 Dec "r u updating the booking 24 hours everyday ?" | BUILT | Hourly task. It stops after 2 Jan unless extended |
| 53 | 28 Dec "adding best options and it should be new and unique that alined with the idea"; "on all histories and all ideas… add… more attractive… unique… You have time until the day" | BUILT (ongoing) | Rounds 124–128; this audit feeds the next ones |
| 54 | Standing preferences: previews first and nothing live without approval; unique, never a copy; never invent prices, testimonials, numbers or contacts; one short message per round; "take your time don't share same moment" | BUILT (followed) | Honest-wording rules in the AI helper; preview-only notes |

### Counts (54 items)
- BUILT: 43 (#1, 3, 4, 6, 8, 9, 10, 12–19, 21, 23–30, 32–37, 39, 41, 43–50, 52, 53, 54). #51 is counted under BLOCKED, not here.
- PARTLY: 6 (#7, 11, 20, 22, 31, 40). Real auto-posting (#11), a generated video (#22) and a live AI model (#40) are each also blocked.
- NOT BUILT: 0 as whole requests. The gaps sit inside the PARTLY items and in research candidates that were never built.
- BLOCKED: 2 (#38 Instagram reel content; #51 sharing the artifact publicly)
- DROPPED/REVERSED: 3 (#2 parent link; #5 live site/Vercel; #42 UAE taglines removed, with the meta "built in the UAE" question still open)

## Top 12 gaps to build next
All of these can be built in the HTML preview with no outside services. They are ranked by how strongly the user stressed the underlying request. Rules for all 12: use only the owner's own words, never invent prices, reviews, numbers or contacts, and support EN and Emirati Arabic.

1. **Voice in the builder.** From #7, "I can use my voice inside it", the request repeated most often.
   - Where: builder section, plus the social composer.
   - Add a mic to the builder's "Ask for any change" chat, so an owner can say "I'm a ladies salon in Al Ain, open 10 to 10, closed Friday morning." PHONIEX fills the form from the speech.
   - Show "What I understood" chips before building (same pattern as the booking chat), so a wrong fact can be tapped away.
   - Add the same mic to social.html "Your post" for dictating posts.
   - Uses the device's own speech; nothing is sent.

2. **Name universities, hospitals and companies on the homepage.** From #20, "All + Uni + hospitals + companies".
   - Where: home briefing, leading into the builder.
   - Keep the two doors. Inside "For my business", add a short "Your kind of place" strip: University · Hospital · Company · Salon · Events · Clinic · Restaurant · Garage.
   - Each tap opens builder.html with that business type pre-filled and its fitting sections suggested. Examples: open days and "I am a… visitor groups" for universities; departments and "papers before you come" for hospitals; meeting rooms and staff booking for companies.
   - No duplicated feature lists; the strip only routes.

3. **"Put your link where people already are" kit.** From #51 (share link), #11 (Buffer) and market-features #22.
   - Where: builder section, plus social.
   - After "Share link", add a card with ready text for an Instagram bio, a WhatsApp Status, and the Google Business Profile "website / booking" field, in EN and Emirati Arabic.
   - Add a story-size image drawn in canvas: the business name, the QR code, and "Book with PHONIEX", in the owner's colour.
   - In social.html, one tap adds a "Book here" post to the queue.

4. **"Ask your meetings" (a Fireflies-style recall, PHONIEX's own version).** From #14, #28 and #49.
   - Where: assistant chat (meetings).
   - In the chat, "What did we decide about the venue?" or "شو اتفقنا عن القاعة؟" searches the minutes saved on this device.
   - It answers with the line, the meeting name and date, and who owns the action, plus "open those minutes".
   - If nothing matches it says so plainly, and never guesses.

5. **A fly-to-camera scene for the phoenix film.** From #22, "fly then come infront of camera taking and standing".
   - Where: home ("Meet your PHONIEX").
   - Add a scene to phx-video.js: the phoenix flies from the horizon straight toward the viewer, with depth scale-up, dust and a light flare. It brakes in front of the "camera", lands on the ledge, stands and speaks.
   - Make the benefit lines change with the door chosen (family or business).
   - All on canvas and still downloadable. Reduced-motion shows the still.

6. **"Same day, many people": a group date poll for event planners and families.** From #3 (event planner/wedding/party), research Q2.
   - Where: booking page, plus assistant.
   - The organiser picks 2–4 free times from the booking page and gets one link for the family or guests to answer Yes / If I must / No.
   - The answers are packed into a reply link sent back over WhatsApp, like the preview link, with no server.
   - The organiser sees the best time and books it in one tap. Names only, no phone numbers stored.

7. **Private booking with discreet reminders.** Follows the 22 Dec privacy stress (#41) and research M1.
   - Where: booking page, plus the assistant reminders.
   - A "Keep it private" switch on the request. The calendar file, reminders and lock-screen text say only "Appointment at 16:00 · [business initial]", with no service name.
   - The request card hides the service behind a tap, and the WhatsApp message to the business still carries the full details.
   - Owners can make it the default for clinics.

8. **"Why is this closed?" in the builder preview.** From #8 (awards and professional quality), research R3.
   - Where: builder section.
   - In the live preview, the owner taps a greyed day or time. A small note names the rule behind it: opening hours, break, holiday hours, same-day cutoff, "booking opens" date or a labelled-hours window.
   - The note links to the place in the builder where that rule is edited.
   - This stops owners guessing why customers can't book.

9. **Rehearsal mode for the booking chat.** From #40, "more advance in response and understand".
   - Where: builder section.
   - The owner presses "Test my assistant". PHONIEX plays 8 tricky sample customers on the owner's own page, in English, Emirati Arabic and Arabizi: an urgent case, "after work", a parking question, "is it women only?", a question the page doesn't answer.
   - The owner marks each reply as good or a gap. Each gap opens the right section to add the missing words.
   - The sample customers are clearly labelled as test lines.

10. **"When are you usually free?" week grid.** Research EJ, built on the "tell me if a time opens" flow.
    - Where: booking page chat.
    - The customer paints their usual free windows on a small 7-day grid (for example, weekday evenings after 18:00 and Saturday morning), saved on their device.
    - The booking page then opens on the next free time inside those windows. "Tell me if a time opens" watches only those windows.

11. **Honest request status: Sent → Seen → Accepted.** Research O3, built on the "request, not a booking" rule.
    - Where: booking page, plus inbox.html.
    - The request WhatsApp carries a short owner link. Opening it shows the request and three buttons: Seen / Accept / Offer another time.
    - Each button writes a ready WhatsApp reply to the customer. The customer's saved request card updates when they open the reply link.
    - No server; the state travels in the links.

12. **Social posts from quiet times.** From #11 (Buffer) and the user's call for unique ideas.
    - Where: social.
    - "Fill my quiet times" reads the owner's own booking page (hours, labelled hours, best-times section) and finds the next week's emptiest windows, from the page settings only, never invented demand.
    - It drafts a post per window in EN and Emirati, for example "Tuesday mornings are calm: book an unhurried visit". The posts go to the queue for approval.
    - It never adds a discount the owner didn't write.

## Notes for the coordinator
- Open question for the user: should the home.html meta and og descriptions that say "built in the UAE" be removed (#42)?
- The hourly task ends after 2 Jan. If the user wants updates every day after 3 Jan (#52), it needs to be extended with the user's OK.
- For #51, outside clients see the shared booking pages only after the user sets the artifact to "anyone with the link" on claude.ai. Claude cannot change this.
- For #38, ask the user in one line what the Instagram reel (EAn76McRe) showed.
