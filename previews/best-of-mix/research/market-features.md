# Market survey: booking features and page sections (23 Dec 2026)

**What this covers:** what booking platforms, link-in-bio builders and AI booking or assistant agents offered worldwide in 2025-2026. Each item is checked against what PHONIEX already has: the Built lists in booking-master.md, the `SECS` array in builder.html (20 sections), and a grep of phx-book-client.js.

**Products covered (37):** Fresha, Booksy (and Booksy in ChatGPT), Vagaro, Square Appointments, Wix Bookings, Acuity / Squarespace Scheduling, Calendly, Cal.com (and Cal.ai), SimplyBook.me, Setmore, Zenoti (AI Receptionist and Zeenie), Mindbody (Messenger[ai] and AI Concierge), Glofox, Playtomic, OpenTable, SevenRooms, Resy, Tock, Peek Pro, FareHarbor, Eventbrite, Linktree, Beacons, Carrd, Google Business Profile (Reserve with Google and Posts), WhatsApp Business Flows, Instagram / Meta "Book now", Treatwell, Planity, Intercom Fin, Sierra, Lindy, Retell AI, Synthflow, Bland AI, Goodcall, Smith.ai.

**How it was checked:** every row is **snippet**-level. All page fetches were blocked by the session network, including fresha.com, booksy.com, vagaro.com and squareup.com. Nothing is **verified**, meaning no page was opened. The sources are mostly the vendors' own pages, so features are as the vendors describe them.

**What was left out:**
- No prices, counts or performance claims are copied into the tables.
- Instructions found inside web pages were ignored.
- Nothing here asks for ID or passport numbers or invents reviews.

**Fit column:**
- **Already has:** built.
- **Add:** fits PHONIEX and should be built.
- **Skip:** does not fit now. The reason is given.

---

## A. Features

| # | Feature | Who has it | Source URL | Status | Fit for PHONIEX |
|---|---|---|---|---|---|
| 1 | Waitlist that automatically offers a freed slot to waiting clients (by day, service or staff) | Fresha (Intelligent Waitlist), Booksy (SMS invite, waitlist to booking), Glofox, Vagaro | https://www.fresha.com/for-business/features · https://biz.booksy.com/whats-new · https://www.glofox.com/features/scheduling/ | snippet | **Add.** "Tell me if one opens" exists. The next step is the owner offering the freed slot to the first person waiting, with a claim timer over WhatsApp (queue #1). |
| 2 | "Notify me" alerts for sold-out times | OpenTable (Notify), Resy (Notify), Tock (Notify) | https://www.opentable.com/restaurant-solutions/our-solutions/ · https://resy.com/resyos/features/on-premise | snippet | **Already has.** "No time that suits you? Tell me if one opens". |
| 3 | Deposit, card hold, prepay or cancellation fee choice | Square (card on file, flat, per-service or % fee), Booksy, Fresha, Tock (free / deposit / prepaid / card hold), Planity | https://squareup.com/us/en/appointments/features/cancellation-policy · https://exploretock.com/join/reservations/ | snippet | **Add later.** Fits queue #3 and the "Nothing to pay until they say yes" idea. Keep it optional: an owner payment link after they accept, never at request time. |
| 4 | Cancellation policy shown during booking and in the confirmation | Square, Wix, Booksy | https://squareup.com/help/us/en/article/5493-set-a-custom-cancellation-policy-for-square-appointments | snippet | **Already has.** Policies section, "Before you book" ticks. |
| 5 | Offer a reschedule before a cancel | Zenoti AI Receptionist | https://zenoti.com/platform/ai-receptionist | snippet | **Add.** Queue #2. Small change: a "Change time instead?" step before "Cancel". |
| 6 | Contact unconfirmed guests before the day (confirm or release) | Zenoti AI Receptionist, Retell (reminder calls that confirm or reschedule) | https://zenoti.com/platform/ai-receptionist · https://www.retellai.com/use-cases/appointment-reminder-calls | snippet | **Add.** A "Still coming?" WhatsApp ping with Yes / Change / Release. |
| 7 | Add-ons and upsells while booking (extras) | Peek Pro, Zenoti (suggests add-on services), Vagaro memberships with perks | https://www.peekpro.com/lp/tours · https://zenoti.com/platform/ai-receptionist | snippet | **Add.** Owner lists optional extras per service. The customer ticks them and they go in the WhatsApp request. No payment needed. |
| 8 | Screening or routing questions that send people to the right service | Calendly Routing Forms, Cal.com Routing | https://calendly.com/features/routing · https://calendly.com/help/routing-forms | snippet | **Add.** A "Not sure what to book? Answer 2-3 questions" helper. It goes with consult-first (D5). |
| 9 | Intake forms per service, kept with the client | Acuity (per appointment type), Vagaro (forms builder), SimplyBook (Intake Forms), Smith.ai (intake) | https://help.acuityscheduling.com/hc/articles/16676947677325 · https://simplybook.me/en/booking-system-features-and-integrations | snippet | **Add.** Queue #6: up to 3 plain-language questions per service, asked in the chat. Never ID or passport numbers. |
| 10 | Packages, gift certificates and subscriptions sold as redeemable codes | Acuity / Squarespace Scheduling, Wix Pricing Plans | https://help.acuityscheduling.com/hc/articles/16676923706253 | snippet | **Skip for now.** Needs payments and codes. The Packages and Gift sections already describe them in words. |
| 11 | Memberships with automatic billing | Vagaro, Glofox, Mindbody | https://vagaro.com/pro · https://www.glofox.com/features/ | snippet | **Skip** billing. A text-only memberships section is in table B. |
| 12 | Price that varies by staff member, time of day or customer type | Wix Bookings | https://dev.wix.com/docs/api-reference/business-solutions/bookings/introduction | snippet | **Add (staff price only).** "Senior stylist from AED …" is common in UAE salons. Skip time-of-day pricing. |
| 13 | Dynamic or peak pricing (season, lead time, availability) | FareHarbor, Peek Pro | https://fareharbor.com/blog/what-you-didnt-know-you-could-do-with-fareharbor | snippet | **Skip.** Prices are set by the owner and stay plain; surge pricing hurts trust. |
| 14 | Booking lead-time rules (how far ahead or how soon someone can book) | Vagaro | https://vagaro.com/pro | snippet | **Add** a builder setting if it is missing (for example "at least 2 hours ahead"). Small. |
| 15 | Group or class seats (several people in one slot) | Cal.com (Seats), Wix (classes), Glofox | https://cal.com/scheduling | snippet | **Already has (partly).** Class timetable section and guest counts on event pages. Real seat counting can come later. |
| 16 | Split payment and "open match" (strangers join a booking at their level) | Playtomic | https://playerhelp.playtomic.com/hc/en-gb/articles/19832089052561 · https://help.playtomic.com/en/articles/5713889-a-general-overview-the-match-model | snippet | **Add (without payment).** "Need players? share card" (P-round candidate). Skip split pay for now. |
| 17 | Round robin or "any available staff" | Cal.com, Calendly | https://cal.com/teams | snippet | **Already has (partly).** "Who serves you: no preference". Add auto-assign later. |
| 18 | Ticketed experiences or special nights above normal reservations | OpenTable Experiences, Tock, Resy | https://opentable.ca/restaurant-solutions/en/products/features/experiences · https://exploretock.com/join/experiences/ | snippet | **Add.** N2 "Special nights": owner adds a dated event with limited places, requested over WhatsApp. |
| 19 | Digital waivers or consent | FareHarbor, Peek Pro, Glofox | https://fareharbor.com/blog/what-you-didnt-know-you-could-do-with-fareharbor | snippet | **Skip** e-signing. "Before you book" ticks already cover the agreement in plain words. |
| 20 | Abandoned booking recovery (follow up people who did not finish) | Peek Pro | https://www.peekpro.com/lp/tours | snippet | **Skip** outreach, because the person never agreed to be contacted. **Add** only the local "Pick up where you left off" on the same device (T3). |
| 21 | Reviews requested after the visit, moderated by the owner, linked to Google | Setmore (email request, approve or hide), Fresha (verified, sent to Google profile), SimplyBook (feedback requests) | https://www.setmore.com/features/reviews · https://www.fresha.com/for-business/features | snippet | **Add.** An after-visit WhatsApp "Leave a review on Google". The owner pastes only real words into "What clients say". Never invented. |
| 22 | "Book now" on Instagram, Facebook and Google profiles | Booksy, Square, Fresha, Setmore (Meta partners); Google Reserve with Google | https://squareup.com/help/us/en/article/7389-receive-appointment-bookings-through-instagram-and-facebook · https://support.google.com/business/answer/7475773 | snippet | **Add (link kit).** Official partner buttons need Meta or Google partnership, so skip those. A step-by-step "put your PHONIEX link in your Instagram bio, Google Business Profile website or booking link, and WhatsApp catalogue" helper fits now. |
| 23 | Booking QR code and short link | Setmore, Linktree, Booksy | https://setmore.com/guides/instagram-appointment-hacks · https://linktr.ee/features.md | snippet | **Already has.** Share link and QR. |
| 24 | Embeddable booking widget for the business's own website | SimplyBook.me, Calendly, Vagaro, Carrd (embeds) | https://simplybook.me/en/booking-system-features-and-integrations · https://carrd.co/docs/pro/features | snippet | **Add.** A copy-paste iframe or button snippet in the builder. |
| 25 | Booking from inside an AI assistant (ChatGPT app, Google AI Mode) | Booksy in ChatGPT; Cal.com (agents book via API) | https://biz.booksy.com/en-us/features/ai-search · https://cal.com/blog/ai-scheduling-with-ai-agents | snippet | **Add.** F6 "Agent-ready booking page": schema.org LocalBusiness / Service / openingHours plus a plain text summary so assistants can read the page. Clear future fit. |
| 26 | AI assistant that asks for your "yes" before changing anything | Cal.ai, Zenoti Zeenie | https://cal.com/ · https://www.zenoti.com/platform/zeenie-ai-powered-assistant | snippet | **Already has.** "Check before it goes" approval card. |
| 27 | Supervisor guardrails that watch and stop risky replies | Sierra (Supervisors), Bland (Guardrails, Pathways) | https://sierra.ai/blog/enterprise-grade-agents · https://www.bland.ai/product/conversational-pathways | snippet | **Already has (partly).** ID and passport masking and the AI rules. Add a small "sensitive topic → hand to the owner" rule list in the builder. |
| 28 | Warm handoff to a human with a summary | Retell (warm transfer), Bland, Intercom Fin, Smith.ai | https://www.retellai.com/sv/blog/effortless-handoffs-with-retell-ais-warm-transfer-feature · https://www.intercom.com/help/en/articles/7120684 | snippet | **Already has.** The WhatsApp request carries the summary; "Ask them to call you" exists. |
| 29 | Multilingual replies in the customer's language | Intercom Fin, Zenoti (EN, ES, FR), Synthflow, Smith.ai (bilingual) | https://www.intercom.com/help/en/articles/7120684 | snippet | **Already has.** EN plus Emirati Arabic, replies in the customer's language. |
| 30 | AI phone receptionist (answers calls, books by voice) | Zenoti, SevenRooms Voice AI, Retell, Synthflow, Bland, Goodcall, Smith.ai, Mindbody | https://sevenrooms.com/platform/voiceai/ · https://www.goodcall.com/answering-service/small-business-owners | snippet | **Skip for now.** Needs telephony. Voice booking on the page already exists. Revisit with WhatsApp calling. |
| 31 | Conversational booking over text or chat around the clock | Mindbody Messenger[ai] and AI Concierge, Lindy (text or CC to schedule) | https://www.mindbodyonline.com/business/fitness-software/messenger-ai · https://www.lindy.ai/docs/features/meeting-assistant/scheduling | snippet | **Already has.** Chat to book on every page. |
| 32 | Native in-chat booking form inside WhatsApp | WhatsApp Business Flows (calendar-linked; vendors report no payment, recurring or guest support) | https://developers.facebook.com/blog/post/2024/02/27/appointments-with-whatsapp-flows/ · https://help.gohighlevel.com/support/solutions/articles/155000003720 | snippet | **Skip now, plan later.** Needs a WhatsApp Business API account ("PHONIEX on WhatsApp" is marked coming soon). |
| 33 | Check-in by text on arrival | Mindbody (contactless check-in by text), Glofox | https://mindbodyonline.com/business/education/guide/streamline-your-beauty-or-wellness-business-messengerai | snippet | **Already has.** "I'm here", "I'm waiting in my car", "On my way". |
| 34 | Recurring bookings (same time every week) | Wix (recurring classes); WhatsApp Flows lacks it | https://dev.wix.com/docs/build-apps/develop-your-app/wix-business-solutions/wix-bookings/about-wix-bookings | snippet | **Add.** P2: the owner approves the series once. |
| 35 | Booking link with custom hours per link | Lindy, Calendly, Cal.com | https://www.lindy.ai/docs/features/meeting-assistant/scheduling | snippet | **Already has (partly).** Labelled hours. A per-link "VIP hours" option is a later idea. |
| 36 | Sync with Google or Outlook calendar | Wix, Setmore, Linktree, Lindy, Cal.com | https://linktr.ee/features/bookings.md | snippet | **Already has (customer side).** Add-to-calendar. Owner two-way sync is **Skip** for now (needs OAuth). |
| 37 | Website builder that syncs services, staff and prices, with SEO and custom domain | Vagaro MySite, Wix, Squarespace | https://www.vagaro.com/pro/booking-website-builder | snippet | **Add (SEO only).** Page title, description and OG image per booking page. Skip custom domains for now. |
| 38 | Marketplace discovery (search listing among other businesses) | Fresha, Booksy, Treatwell, Planity | https://www.fresha.com/for-business/features/marketplace | snippet | **Skip.** PHONIEX gives each business its own page, not a marketplace. |
| 39 | Spam call blocking | Goodcall, Smith.ai | https://www.capterra.com/p/10031138/Goodcall/ | snippet | **Skip.** There are no calls. Basic form spam protection is enough. |
| 40 | Owner sees who viewed the page or kit | Beacons (media kit views) | https://home.beacons.ai | snippet | **Skip** per-person tracking for privacy. A simple total-only "page opened N times" could come later. |

---

## B. Page sections

| # | Section | What it contains | Who offers it | Source URL | Status | Fit for PHONIEX |
|---|---|---|---|---|---|---|
| 1 | Team / Meet the team | Staff with role, photo and specialty | Treatwell, Fresha (enriched team profiles), Booksy | https://www.fresha.com/help-center/knowledge-base/team/611-put-your-team-in-the-spotlight-with-enriched-profiles | snippet | **Already has** (team). Maybe add an optional photo link. |
| 2 | Portfolio / gallery | Venue photos and per-service result photos | Booksy (portfolio by category), Fresha (venue images and service portfolio), Setmore (photo gallery site) | https://www.fresha.com/help-center/knowledge-base/online-presence/101688-create-your-service-portfolio | snippet | **Already has** (gallery). **Add** a photo-to-service link ("Book this look", D3). |
| 3 | Services and prices | Service list with price and duration | All booking platforms | https://biz.booksy.com/en-us/features/booksy-profile | snippet | **Already has** (prices, packages, menu). |
| 4 | About / description | Short welcome: specialties, experience, values | Booksy, Fresha (description step), Treatwell, Eventbrite (organizer bio) | https://www.fresha.com/help-center/knowledge-base/online-profile/594-writing-standards-for-your-marketplace-profile | snippet | **Already has** (About field in the builder). |
| 5 | Amenities / facilities | Tags such as parking, Wi-Fi, payment, products, transport | Fresha (Amenities), Treatwell | https://www.fresha.com/help-center/knowledge-base/online-profile/266-create-your-online-profile | snippet | **Already has** (facilities). |
| 6 | Highlights / values | Short badges of what the business stands for (women-owned, eco products, halal, cruelty-free…) | Fresha ("Amenities, Highlights, Values") | https://www.fresha.com/help-center/knowledge-base/online-profile/266-create-your-online-profile | snippet | **Add.** Short "What we stand for" pills, written by the owner. Works for any culture. |
| 7 | Opening hours | Weekly hours plus a "today" line | Treatwell, Fresha, Google Business Profile | https://www.fresha.com/help-center/knowledge-base/workspace-settings/588-update-your-business-opening-hours | snippet | **Already has (partly).** Hours drive the slots and the "closed now" note. Check that a full weekly table is visible. |
| 8 | Location / getting here | Address, map, transport, parking | OpenTable, Treatwell, Eventbrite ("Good to know": parking) | https://www.opentable.com/restaurant-solutions/our-solutions/ | snippet | **Already has** (getting, arrival kit, map). |
| 9 | Reviews | Rating, count, filter, "show more" | Treatwell, Booksy, Setmore (moderated; Google and Setmore reviews) | https://www.setmore.com/features/reviews | snippet | **Already has** ("What clients say", real words only). **Add** a "Read our reviews on Google" link. Never show a rating PHONIEX cannot verify. |
| 10 | Awards / badges / credentials | "Top rated" badges, education and experience | Treatwell (awards), Booksy (education and experience advice) | https://www.treatwell.co.uk/place/athenaeum-spa-at-the-athenaeum-hotel-residences/ | snippet | **Add** "Licences and awards": owner-written, real ones only (for example a clinic licence or a certificate). Never auto-generated. |
| 11 | FAQ | Questions and answers | Eventbrite, SimplyBook | https://support.eventbrite.com/hc/it/articles/34824366421522-Create-an-event | snippet | **Already has** (faq). |
| 12 | Good to know | Age limits, parking, dress code | Eventbrite | https://support.eventbrite.com/hc/it/articles/34824366421522-Create-an-event | snippet | **Already has** (before, policies, families). |
| 13 | Agenda / programme | Timed run-of-show with host per item | Eventbrite | https://www.eventbrite.com/blog/how-to-write-an-event-description-ds00/ | snippet | **Add** "Programme" (time – item – host). Fits events, courses, tours and day plans (D4). |
| 14 | Experiences / special events | Dated events: chef's table, live music, holiday dinners, workshops | OpenTable (Experiences, Entertainment section), Tock, Resy, Google Business Profile (Events posts) | https://opentable.ca/restaurant-solutions/en/products/features/experiences · https://support.google.com/business/answer/7342169 | snippet | **Add** "Upcoming events": date, time, places, "Request a place". Past dates hide themselves. |
| 15 | Offers | Title plus start and end date; shown near the top | Google Business Profile (Offers posts) | https://support.google.com/business/answer/7342169 | snippet | **Add** "Offers": owner text with an end date, auto-hidden after it. Covers Ramadan, Eid, National Day, Diwali or Christmas offers for any business. |
| 16 | Updates / news | Short dated announcement with photo and button | Google Business Profile (Updates) | https://support.google.com/business/answer/7342169 | snippet | **Add** "Latest news" (1-3 dated lines, for example "New branch open"). Low effort. |
| 17 | Products / shop | Product cards or catalogue | Google Business Profile (Products), Vagaro (online store), Beacons (store), WhatsApp catalogue | https://www.webfx.com/blog/marketing/google-my-business-posts · https://home.beacons.ai | snippet | **Add** "Products we sell": name, price, "ask on WhatsApp". No cart. |
| 18 | Memberships / plans | Plan name, what is included, perks | Vagaro, Glofox, Acuity, Wix Pricing Plans | https://vagaro.com/pro · https://www.glofox.com/features/ | snippet | **Add** "Memberships and loyalty": text only, "Ask to join" by WhatsApp. No billing. |
| 19 | Loyalty / rewards | Points or stamp rules | SimplyBook (Loyalty System) | https://simplybook.me/en/booking-system-features-and-integrations | snippet | **Add** (merged into #18). |
| 20 | Private parties / groups | Private dining or group booking info and request | OpenTable (private party booking via profile) | https://www.opentable.com/restaurant-solutions/our-solutions/ | snippet | **Add** "Groups and private bookings": capacity, minimums, "Request a group". Good for iftar tables and corporate groups (F1). |
| 21 | Social links / follow us | Instagram, TikTok, website, other channels | Linktree, Beacons, Eventbrite (organizer links) | https://linktr.ee/features/link-in-bio | snippet | **Add** "Find us online": plain links only. No embedded feed (privacy and speed). |
| 22 | Instagram feed | Selected posts by hashtag | Setmore | https://www.setmore.com/features/reviews | snippet | **Skip.** Needs the Instagram API; #21 covers it. |
| 23 | Video | Video in updates or embedded video | Google Business Profile Updates, Carrd embeds | https://support.google.com/business/answer/7342169 · https://carrd.co/docs/pro/features | snippet | **Add (low).** "Video tour": one YouTube or Instagram link shown as a button. |
| 24 | Ways to pay | Payment methods accepted | Treatwell (payment methods in amenities) | https://www.treatwell.co.uk/place/athenaeum-spa-at-the-athenaeum-hotel-residences/ | snippet | **Add** "Ways to pay" pills (cash, card, Apple Pay, Tabby, bank transfer). Tiny, and asked in the UAE. |
| 25 | Products / brands used | Brands the business uses | Treatwell ("products used") | https://www.treatwell.co.uk/place/athenaeum-spa-at-the-athenaeum-hotel-residences/ | snippet | **Add** "Brands we use" pills (salons, car detailing, clinics). |
| 26 | Locations / branches | Several sites under one business | Fresha (business locations), Glofox (one app, all locations) | https://www.fresha.com/help-center/knowledge-base/workspace-settings/244-create-and-manage-business-locations | snippet | **Add** "Our branches": name, area, map link. Leads to F5 "Other branch has space". |
| 27 | Policies | Cancellation and booking policies | Square, Booksy | https://squareup.com/help/us/en/article/5493-set-a-custom-cancellation-policy-for-square-appointments | snippet | **Already has** (policies). |
| 28 | Gift a booking | Gift certificates | Acuity, Square | https://help.acuityscheduling.com/hc/articles/16676947677325 | snippet | **Already has** (gift). |
| 29 | Media kit | Social stats for brands | Beacons | https://home.beacons.ai | snippet | **Skip.** Creator-only. |
| 30 | Contact / signup form | Contact form, newsletter signup | Carrd, SimplyBook (contact form) | https://carrd.co/docs/pro/features | snippet | **Skip.** WhatsApp is the contact channel; "Ask them to call you" exists. |

---

## Top 10 features to add (ranked)

1. **Fill a freed slot from the waitlist:** the owner offers it to the first person waiting, who has a claim timer on WhatsApp (Fresha, Booksy, Glofox).
2. **Reschedule-first, plus "Still coming?" confirm-or-release ping** (Zenoti, Retell).
3. **Add-ons per service:** optional extras the customer ticks, sent in the request (Peek, Zenoti).
4. **Agent-ready booking page:** schema.org structured data and a plain summary so ChatGPT or Google AI can read and book (Booksy in ChatGPT, Cal.com agents).
5. **After-visit review request to Google:** real words only, owner-moderated (Setmore, Fresha).
6. **"Not sure what to book?" routing questions** (Calendly, Cal.com Routing).
7. **Per-service intake questions asked in the chat:** plain language, never ID numbers (Acuity, Vagaro, SimplyBook).
8. **Special nights and ticketed experiences** with limited places (OpenTable, Tock, Resy).
9. **Embed snippet and "Book" link kit** for the business's website, Instagram bio, Google Business Profile and WhatsApp catalogue (SimplyBook, Calendly, Meta partners, Reserve with Google).
10. **Staff-specific price or duration** (Wix) and recurring weekly booking approved once (Wix; P2).

## Top 8 missing sections (ranked)

1. **Upcoming events / special nights:** dated, with places left, auto-hide when past (OpenTable, Tock, Google Business Profile Events).
2. **Offers with an end date:** auto-hide, any culture's seasons (Google Business Profile Offers).
3. **Ways to pay:** pills (Treatwell).
4. **Our branches:** area plus map link (Fresha, Glofox).
5. **Groups and private bookings:** capacity, minimums, request (OpenTable private parties).
6. **Memberships and loyalty:** text only, "Ask to join" (Vagaro, Glofox, Acuity, SimplyBook).
7. **Products we sell:** ask on WhatsApp, no cart (Google Business Profile Products, Vagaro store, Beacons, WhatsApp catalogue).
8. **Find us online / social links:** plus "Read our reviews on Google" (Linktree, Beacons, Eventbrite organizer).

Next in line: Programme / agenda (Eventbrite), Highlights / values (Fresha), Licences and awards (Treatwell, Booksy), Brands we use (Treatwell), Latest news (Google Business Profile), Video tour.

**Network note:** to upgrade these rows from snippet to verified, these hosts must be allowed in the session's network settings: www.fresha.com, booksy.com, www.vagaro.com, squareup.com and the other vendor domains.
