# Sweep EM: AI booking agents, scheduling, hotel/tour/edu/gov booking (20 products)

Method: each name was grepped (case-insensitive) against /home/user/Book/previews/best-of-mix/research/*.md and only zero-hit names were kept. WebFetch could not reach any vendor host from this session (DNS blocked: revenuehero.io, meetergo.com, likemagic.tech, gulfnews.com, awwwards.com), so every entry is from search results only and is marked unverified. No award-winning (Awwwards) booking site made the list: the candidates I found (Wittmore, Pulso, The Underwatch Hotel) could not be opened to check that they really have a booking flow, and MOOSER and Skull Hotel had no Awwwards record in search.

### 1. Aiello (AI hotel voice and phone agent, Taiwan)
- Best booking feature: The phone agent can confirm whether a booking made on a travel site has actually reached the hotel. After the call, an optional add-on sends a booking link or confirmation by SMS or WhatsApp. A separate TableCheck integration lets the AI check live table availability and book, change or cancel.
- Source: https://www.voiceaispace.com/tool/aiello (also https://www.taiwannews.com.tw/en/news/6406455)
- PHONIEX own version: "Did my booking arrive?" lookup. A guest who booked through any channel (Instagram DM, a partner site, a phone call) asks the assistant in English or Emirati Arabic, and it finds the booking by phone number or name. It replies with a status card ("received / confirmed / waiting on deposit"), then sends the same card to WhatsApp in one tap.
- Where it goes: assistant
- Verified: unverified (search snippet only)

### 2. Thoughtly (AI voice agent, USA)
- Best booking feature: The voice agent checks live availability and books the slot during the call, using a Calendly / Cal.com / Acuity integration. Thoughtly's own blog says it holds the calendar back until the caller has been qualified.
- Source: https://calendly.com/customers/thoughtly
- PHONIEX own version: "Earn the slot" gate. The owner picks two or three must-know questions per service (for example "Is this a first visit?" or "Which branch?"). The assistant asks them naturally in conversation and only shows the times that fit the answers, so a first-visit client never sees 15-minute follow-up slots.
- Where it goes: assistant
- Verified: unverified (search snippet only)

### 3. VOICEplug AI (ReserveVOICE) (restaurant voice AI, USA)
- Best booking feature: ReserveVOICE answers restaurant reservation calls (availability, confirmations, special requests). An OpenTable integration announced in November 2025 syncs live table availability.
- Source: https://www.barchart.com/story/news/36282121/voiceplug-ai-and-opentable-announce-global-integration-to-automate-table-reservations
- PHONIEX own version: "Special request ledger". Requests a caller mentions in passing (high chair, birthday cake, majlis seating, no shellfish) are pulled out as tags on the booking. The venue team sees them as icons on the day view, and the guest gets them read back in the confirmation, so nothing said on the phone is lost.
- Where it goes: assistant
- Verified: unverified (search snippet only)

### 4. Voiceflow "AI Booking Assistant for WhatsApp" (agent builder template, Canada/global)
- Best booking feature: A ready-made template that joins Voiceflow's conversational AI to n8n workflows, so a WhatsApp chat can book, confirm and reschedule against a live calendar.
- Source: https://www.voiceflow.com/templates/whatsapp-voiceflow-n8n-integration
- PHONIEX own version: "One assistant, every door". The same PHONIEX assistant, already trained on the business's booking page, is switched on for WhatsApp from the builder with one toggle and a QR code, with no workflow tool needed. A preview shows exactly how each service card will look as a WhatsApp list message before going live.
- Where it goes: builder
- Verified: unverified (search snippet only)

### 5. Seez / Seezar (automotive AI assistant, UAE)
- Best booking feature: The Seezar chatbot goes from a car recommendation straight to booking a test drive, 24/7. The dealer side (SeezPad) schedules test drives next to leads and inventory.
- Source: https://mena.entrepreneur.com/technology/creating-impact-how-uae-based-seez-aims-to-redefine/484943
- PHONIEX own version: "Book the thing, not just the time". For businesses where the item matters (a specific car, a specific yacht, a specific gown or room), the assistant books a slot tied to that exact item. If the item becomes unavailable before the visit, the customer is automatically offered the nearest alternative.
- Where it goes: assistant
- Verified: unverified (search snippet only)

### 6. RevenueHero (inbound scheduling and routing, USA/India)
- Best booking feature: When a form is submitted, the data is intercepted, enriched, run through routing rules, and the matching rep's scheduler opens immediately. It falls back to another rep when the first choice is out of office, and a routing log shows how each attempt ended.
- Source: https://revenuehero.io/features/instant-scheduling
- PHONIEX own version: "Why this person?" receipt. When a booking is routed to a stylist, doctor or guide, the owner's dashboard shows a one-line plain-language reason (for example "Arabic speaker, Marina branch, next free"). The customer sees a short line on the confirmation explaining who they will meet and why.
- Where it goes: booking page
- Verified: unverified (search snippet only)

### 7. Cronofy (scheduling API and UI Elements, UK)
- Best booking feature: Embeddable UI Elements (Slot Picker, Availability Viewer, Agenda View). Booking links re-check availability every time they are opened, so the slots shown are always current.
- Source: https://cronofy.com/ui-elements
- PHONIEX own version: "Living slot" embed. Any business can paste one PHONIEX slot strip into its own site, a Linktree or a Notion page. It refreshes live and shows a soft "just taken" animation when a slot goes, and the strip follows the business's brand theme from the builder.
- Where it goes: builder
- Verified: unverified (search snippet only)

### 8. meetergo (GDPR scheduling suite, Germany)
- Best booking feature: In group booking, only slots where every participant is truly free are ever shown. There is also "calgent", an assistant that schedules through email replies.
- Source: https://meetergo.com/en/features/group-booking
- PHONIEX own version: "Bring your people" booking. A customer booking for a family or group (four haircuts, three driving lessons, a group spa day) adds each person. PHONIEX only shows start times where enough staff and rooms are free at once, or back-to-back, and labels each option "together" or "one after another".
- Where it goes: booking page
- Verified: unverified (search snippet only)

### 9. GoodTime (interview scheduling, USA)
- Best booking feature: Candidates choose their own availability and can reschedule themselves, even for complex panels across multiple time zones.
- Source: https://www.greenhouse.com/integrations/good-time
- PHONIEX own version: "Multi-person appointment chain". For services that need several staff in sequence (a consultation, then a scan, then a review; or an assessment, then a trial class), the customer picks one start time. PHONIEX lines up the whole chain, and a single reschedule moves every step together.
- Where it goes: booking page
- Verified: unverified (search snippet only)

### 10. deskbird (desk and room booking, Switzerland)
- Best booking feature: You can book a desk next to a colleague straight from their profile, filter by needs (such as a dual monitor), and get AI desk suggestions based on past bookings and the people you follow.
- Source: https://deskbird.com/product
- PHONIEX own version: "Sit near" for customers. At a co-working space, a padel club or a restaurant, a returning customer can ask to be booked near or with a friend who also uses PHONIEX (with that friend's consent). They can also say "same as last time" to rebook their usual court, chair or table.
- Where it goes: room
- Verified: unverified (search snippet only)

### 11. The Hotels Network (hotel website personalization, Spain)
- Best booking feature: Price-disparity targeting. It detects in real time when an outside site's rate differs from the hotel's own and shows a personalised message inside the booking engine to steer the guest to book direct.
- Source: https://www.hospitalitynet.org/news/4122188/the-hotels-network-unveils-new-dynamic-targeting-rules-elevating-website-personalization-to-the-next-level
- PHONIEX own version: "Why book here" panel. The business lists its real direct-booking perks once (free reschedule, deposit-only, a welcome drink, priority slots). The booking page shows the perk that fits the moment, such as the reschedule perk to someone hesitating on a date, without any price scraping or comparison claims.
- Where it goes: booking page
- Verified: unverified (search snippet only)

### 12. Hoteza (hotel guest app, Latvia/Europe)
- Best booking feature: In-stay spa and restaurant booking with real-time availability, opened from a QR code in the welcome email, with nothing to install (a web app).
- Source: https://hoteza.com/news/7-smart-ways-generate-revenue-hoteza-guest-app
- PHONIEX own version: "Stay pass". Once a hotel or resort booking is confirmed, the guest gets a single PHONIEX link or QR. Through it they book every add-on during the stay (spa, dinner, desert safari, late check-out) against live slots, and everything appears on one bilingual itinerary.
- Where it goes: room
- Verified: unverified (search snippet only)

### 13. LIKE MAGIC (hotel digital guest journey, Germany)
- Best booking feature: A full app-free guest journey from booking to check-in, digital key and payment, with upsell offers placed inside the check-in flow.
- Source: https://likemagic.tech/guest-journey
- PHONIEX own version: "Before-you-arrive checklist". Any appointment (a clinic, a salon, a hotel) gets a short pre-visit flow the owner builds: form, ID or Emirates ID upload, deposit, and one optional add-on. The customer arrives "ready", and the owner's day view shows a green tick next to each ready booking.
- Where it goes: builder
- Verified: unverified (search snippet only)

### 14. Revinate (hotel CRM, reservation sales, USA)
- Best booking feature: Reservation call scoring. Calls handled by human reservation agents are scored automatically, with agent assist (full guest context) and conversion routing, plus Revinate Chat on SMS and WhatsApp.
- Source: https://www.hospitalitynet.org/news/4133042/revinate-brings-ivy-to-work-automated-call-scoring-and-revinate-chat-put-hospitality-ai-on-the-front-line
- PHONIEX own version: "Missed-booking replay". For every chat or call that ended without a booking, PHONIEX shows the owner a short summary of where the customer dropped off (price, no slot, wrong branch, language). It suggests one fix, such as opening a Friday slot or adding an Arabic FAQ answer.
- Where it goes: assistant
- Verified: unverified (search snippet only)

### 15. Turneo (B2B experiences platform for hotels and travel brands, founded 2022)
- Best booking feature: A single platform where a hotel chain manages its in-house experiences alongside third-party tours and activities, with real-time availability and payment.
- Source: https://www.capterra.ae/software/1074098/Turneo
- PHONIEX own version: "Partner shelf". A business can add trusted partners' bookable services (a café next to the spa, a tour operator next to the hotel) to its own booking page as a "nearby" shelf. Partners keep their own availability, and both see the shared booking.
- Where it goes: booking page
- Verified: unverified (search snippet only)

### 16. TourCMS by Palisis (tour operator booking and channel manager, UK/Switzerland)
- Best booking feature: Two inventory models side by side. Fixed "tour departures" support up to 10 rate types, while "freesale" tours let the customer pick any date within the loaded season. The booking engine embeds as a calendar, a book button or an inline widget.
- Source: https://www.tourcms.com/support/setup/tailor_made.php
- PHONIEX own version: "Fixed or flexible" switch in the builder. Each service is set either to set departures (Friday 4pm dhow cruise, limited seats) or to any-day within a season (a private desert tour). The booking page changes its picker automatically: a departure list for the first, a season calendar for the second.
- Where it goes: builder
- Verified: unverified (search snippet only)

### 17. StarRez (student housing and room selection, USA/global)
- Best booking feature: Time-slotted self-service room selection. Each student gets a selection time slot, browses the rooms they are eligible for, and picks one. Roommate groups are formed and verified first, and staff set the eligibility rules.
- Source: https://www.starrez.com/customers/bucknell-university
- PHONIEX own version: "Fair-turn release". For high-demand launches (Ramadan iftar tables, a school's parent meetings, a limited class), the owner can give each registered customer a personal booking window instead of a first-come rush. The assistant sends each person a WhatsApp reminder when their turn opens.
- Where it goes: booking page
- Verified: unverified (search snippet only)

### 18. Dubai Police app (government services, UAE)
- Best booking feature: Users book an appointment, or take a queue ticket, at the nearest police station from the app before they arrive, alongside the unstaffed Smart Police Stations. The app supports seven languages.
- Source: https://gulfnews.com/amp/story/uae%2Fgovernment%2Fe-queueing-ticket-for-dubai-police-stations-now-available-through-app-1.1616748
- PHONIEX own version: "Walk-in or book" in one place. A business with walk-ins (a typing centre, a barber, a car wash) shows both on the same page: "Book a time" or "Join today's queue from home". The queue shows a live place-in-line, and the assistant messages the customer when it is time to leave.
- Where it goes: booking page
- Verified: unverified (search snippet only)

### 19. Salla bookings (e-commerce platform, Saudi Arabia)
- Best booking feature: Merchants can sell bookable services up to 12 months ahead, and a seat is only reserved once direct payment completes.
- Source: https://salla.com/en/?p=35452
- PHONIEX own version: "Hold, then lock". The owner chooses per service whether a slot is held for a few minutes while the customer pays (shown with a gentle countdown), or locked only on payment. A clear "your seat is held" or "pay to secure" message stops double bookings without surprising the customer.
- Where it goes: booking page
- Verified: unverified (search snippet only)

### 20. Hudini (hotel guest web app, UK/global)
- Best booking feature: "Pre-arrival room selection" is listed among its contactless check-in capabilities. Its profiles learn from past stays so it can reserve the right room type.
- Source: https://hoteltechreport.com/compare/vikey-vs-hudini-check-in
- PHONIEX own version: "Pick your spot" map. Any business with distinct spaces (hotel rooms, treatment rooms, padel courts, majlis or terrace tables) uploads a simple floor sketch in the builder. Customers tap the exact spot they want on the booking page, and spots that are taken or held are greyed out live.
- Where it goes: room
- Verified: unverified (search snippet only)

## Top 3 to build

1. **"Pick your spot" map (from 20, with 10)**: a floor sketch drawn in the builder that becomes a live, tappable picker for rooms, courts and tables. It fits PHONIEX's builder plus booking page, works for many industries (hotel, spa, padel, restaurant majlis), and looks good enough to sell the product on its own. Returning customers can also say "same spot as last time".
2. **"Walk-in or book" live queue (from 18)**: one page offering both a booked time and joining today's queue from home, with WhatsApp "time to leave" messages from the assistant. This matches how UAE customers already use government apps, suits walk-in-heavy small businesses that Calendly-style tools ignore, and uses the bilingual assistant naturally.
3. **"Earn the slot" + special-request ledger (from 2 and 3)**: the assistant asks the owner's two or three key questions in natural English or Emirati Arabic, shows only the slots that fit, and turns side remarks into tags on the booking. This is where an AI assistant beats a plain booking form: fewer wrong bookings and nothing lost from a call.
