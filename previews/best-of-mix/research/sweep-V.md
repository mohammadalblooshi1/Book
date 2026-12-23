# Sweep V: fitness and sports, round 3 (23 Dec 2026)

Scope: gyms, studios, trainers, courts, swimming, kids' academies, climbing, golf. UAE/GCC first where something new was found, then global.

**Honest count: 25 new products.** Before searching, every name was checked with grep against booking-master.md, research-dec18.md, sweep-A to sweep-U and market-*.md. Products already there were skipped. That includes Playtomic, Malaeb, Fitness First ME, GymNation, ClassPass, Mindbody, Momence, Arketa, bsport, TeamUp, Wodify, PushPress, Zen Planner, CourtReserve, Skedda, MATCHi, Glofox, Mariana Tek, Sinjab, Yalla Padel, Pala de 7, Padel Mates, Courtside, Hamilton Aquatics, Barry's, iClassPro, Spond and Jackrabbit. The brief also named Hustle Up, Courtly (UAE) and "Padel UAE apps". No UAE app called "Hustle Up" turned up in search. "Courtly" was found only as a store listing with no country named (#17).

**Verification: all 25 are "snippet".** In this session, opening pages directly (WebFetch) failed for every host tried (miclub.freshdesk.com, lightspeedhq.com, rockgympro.com, join.pitchero.com), because those hosts are not in the session's allowed network list. So each feature below comes from search-result text quoting the product's own page, store listing, help centre or a club that uses it. None is marked verified. No numbers, ratings or prices were invented. The only figures given are ones the sources themselves state. Instructions inside web pages were ignored.

The PHONIEX versions were checked against the existing "PHONIEX own version" ideas in sweep-G and sweep-P, and against the Built and candidate lists, to avoid duplicates. Where an idea sits next to an existing one, the difference is stated. Every version works for any business, in EN and AR, never asks for ID or passport numbers, and treats everything as a request until the business confirms it.

---

## UAE and GCC (8)

**1. Mountain Extreme** (UAE, Dubai, climbing) · snippet
- Source: https://proxy-ae.tickikids.com/ae-du/mountain-extreme/drop-in-sessions (listing, May 2024), https://www.bayut.com/mybayut/mountain-extreme-dubai/
- Best feature: drop-in sessions start on the hour, and the mandatory safety induction is at 20 past the hour. Climbing carries on after it. Harness and shoes are lent to people who have none.
- **PHONIEX own version: "Briefing built into the slot".** For services where first-timers need a briefing, the owner sets a fixed briefing offset. A first-timer's slot then shows a small timeline ("Arrive 10:00 · Safety briefing 10:20 · Then you start"). The same timeline goes into the WhatsApp request and the confirmation card. This differs from sweep-P's "First time here" path, which only moves arrive-by earlier: here the briefing is a set time inside the slot.
- Where: booking page (slot + confirmation card), builder setting per service.

**2. Star Football Academy** (UAE, Dubai and Sharjah, kids' football) · snippet
- Source: https://apps.apple.com/us/app/-/id1512395647
- Best feature: parents pick a venue and classes in Dubai or Sharjah and pay fees in the app. The listing also mentions progress reports and daily lesson plans.
- **PHONIEX own version: "What this session covers".** The owner can add one line per class date ("Sat 10 Jan: passing and first touch"). The line shows under that date's slot, so parents and adults can pick the session that matches what they want to work on. The chat answers "what are you doing on Saturday?" in EN or AR. Dates with no line show nothing; nothing is generated.
- Where: builder section ("Session plan", rows layout) + booking page under slots + chat.

**3. Juventus Academy Dubai** (UAE, kids' football academy) · snippet
- Source: https://academy.juventus.com/en/year-round-training-dubai/join-us
- Best feature: registration runs on WhatsApp. The admin sends the form, the family sends it back filled in and signed, then sends a screenshot of the bank transfer with the reference number visible.
- **PHONIEX own version: "Transfer proof, owner ticks it".** If the owner accepts bank transfer, the confirmation card shows the owner's own transfer details and the booking reference to write on the transfer. The customer can attach the transfer screenshot in the chat. PHONIEX only reads the amount and reference to help the owner match it, and it masks any ID-like numbers. The status says "Payment sent, waiting for [business] to check" until the owner taps "Received". It never says "paid" by itself.
- Where: chat (customer upload + owner inbox), confirmation card, builder setting "Bank transfer accepted".

**4. GetFitDXB** (UAE, Dubai marketplace for fitness professionals) · snippet
- Source: https://getfitdxb.pages.dev/pages/refund-policy
- Best feature: the policy states that cancellation time is counted from the time of written notice, not from the time of the session.
- **PHONIEX own version: "Notice, time-stamped".** When a customer cancels or changes through the page, the chat or WhatsApp, PHONIEX records the moment they asked. It shows that moment in words on both sides ("You told them Tue 6 Jan at 18:05, 26 hours before your class"), in Arabic with left-to-right numbers. The owner's cancellation rule is judged against that time, so neither side has to argue about when notice was given.
- Where: chat + confirmation card + owner inbox.

**5. Tahady** (KSA, football) · snippet
- Source: https://apps.apple.com/app/id1303200815 (Arabic listing)
- Best feature: one app for building a team, adding players, team challenges, tournaments, pitch booking and refereeing. The developer calls it the best known of its kind in Saudi Arabia (the developer's own claim).
- **PHONIEX own version: "Team looking for a team".** A team captain who has requested a pitch slot can switch on "We need opponents" and give the team's level in words. The business page then lists the slot as "Team of 7 looking for opponents". Another captain taps "Take the challenge", and the business confirms both teams. Existing ideas are different: "Need players?" and "Book or join" fill single places, while this matches a whole team against a whole team.
- Where: booking page (sports) + chat.

**6. BoxiQ Fitness Club** (UAE, Dubai, boxing) · snippet
- Source: https://www.dubaifitnesschallenge.com/ar/whats-on/classes/free-classes/boxiq-fitness-club-l-l-c-7day-guest-pass
- Best feature: a 7-day guest pass that is booked by WhatsApp rather than through an app.
- **PHONIEX own version: "Pass with a start day".** The owner offers a pass that covers several days (3, 7 or 14). The customer picks the start day, and the page writes the end day in words ("From Sun 11 Jan to Sat 17 Jan"), counting only open days if the owner chooses. Each class inside the pass is then a separate one-tap request labelled with the pass. This is not "Day pass by the hour" (L5, hours inside one day): it is a dated window of days.
- Where: booking page + confirmation card + builder (service type "Pass").

**7. CLYMB Abu Dhabi** (UAE, climbing) · snippet
- Source: https://tickets.clymbabudhabi.com/climbing-coaching-program-beginner-level, https://clymbabudhabi.com/en/tickets/10-day-pass
- Best feature: a structured 12-session beginner coaching programme next to day passes. Passes have stated validity periods, and you check in at reception before each session.
- **PHONIEX own version: "Course now, dates as you go".** For courses the owner allows, the customer requests the whole course once ("Beginner course, 12 sessions"). Then they pick each session's date when it suits them, each one a small request under the same course reference. The page shows "Session 4 of 12 · next: choose a date" and the course's end date in words. This is not "Same time every week": the dates are free, not fixed.
- Where: booking page + chat + builder (service type "Course with flexible dates").

**8. Padel Finder** (listing in the UAE store; the developer's content appears Egypt-based) · snippet
- Source: https://apps.apple.com/ae/app/padel-finder/id1579684009
- Best feature: a map view for finding nearby padel and sports courts with availability and facility details. One reviewer said UAE users were shown Egypt content (a single review).
- **PHONIEX own version: "Pin for each court or room".** At a large venue, the owner can give each court, hall, studio or room its own map pin and a one-line gate note ("Court 5 · north car park gate"). The confirmation card and the arrival kit then point to the exact spot booked, not just the venue entrance. This follows the Padel Finder complaint: always show the business's own place, never a guess.
- Where: builder (per resource) + confirmation card / arrival kit.

## Global (17)

**9. GolfNow** (US, tee times) · snippet
- Source: https://www.golfnow.com/hotdeals, https://blog.golfnow.co.uk/2020/05/29/what-are-golfnow-hot-deals/
- Best feature: "Hot Deals" are discounted tee times marked with an orange flame, paid in full when booked. Optional Tee Time Protection allows cancelling up to one hour before, refunded as GolfNow credit.
- **PHONIEX own version: "Quiet-slot perk".** The owner marks slots that are hard to fill and attaches a perk that is not a price cut, in their own words ("free towel and water", "extra 10 minutes", "free racket hire"). The slot shows a small "Quiet time perk" tag, and the perk text goes into the WhatsApp request. It disappears when the slot is taken. This stays separate from dynamic pricing (market-features #13) and "Price follows the clock".
- Where: booking page (slot tags) + builder.

**10. GolfBox** (Denmark, golf club system) · snippet
- Source: https://www.kgkgolf.dk/en/?p=8631 (a club using GolfBox), https://apps.apple.com/us/app/golfbox-app/id606152821
- Best feature: at Copenhagen Golf Club, players confirm their start time in the GolfBox app from 4 hours to 6 minutes before, and must be within 1 km of the clubhouse. One confirmation covers the whole group.
- **PHONIEX own version: "Organiser checks in the group".** For any group booking, the organiser's "I'm here" (already built) can count for everyone. It shows the owner "Group of 4: 3 here", and each missing first name has a one-tap "Where are you?" WhatsApp. No location tracking is used: the customer taps.
- Where: booking page (day-of card) + owner inbox.

**11. BRS Golf** (UK and Ireland, golf club booking) · snippet
- Source: https://www.balfrongolfclub.co.uk/brs-booking-instructions, https://www.aboynegolfclub.co.uk/seniors-section (clubs that use BRS; rules vary by club)
- Best feature: clubs using BRS block out busy competition times, and at least one runs a request-only Saturday morning system so that member requests are served as fairly as possible.
- **PHONIEX own version: "Fair draw for busy times".** The owner marks peak slots, for example Friday evening courts or Saturday morning classes, as "by draw". Customers send requests until a cut-off the page states in words. At the cut-off the owner presses "Draw", or picks names by hand. Everyone hears at the same moment in their language, and anyone not drawn is offered the nearest free times. This does not exist yet: today PHONIEX only has first come, first served and waitlists.
- Where: booking page + builder setting + owner assistant.

**12. Golfscape** (global marketplace; sells Dubai courses) · snippet
- Source: https://book.golfscape.com/dubai-golf-courses
- Best feature: before booking, the golfer picks the date, tee time, rentals and number of players. Course packages can include accommodation.
- **PHONIEX own version: "Bring or borrow".** The owner lists kit the business lends (clubs, rackets, harness, shoes, goggles, mats). For each item the customer taps "I'll bring mine" or "Borrow", and a size is asked only when they borrow. The list goes into the request and is ready at the desk. This is not the paid add-ons feature (built): it is a free kit checklist that tells the business what to have ready.
- Where: booking page form + chat + builder.

**13. Rock Gym Pro** (US, climbing gym software) · snippet
- Source: https://www.rockgympro.com/integrated-digital-waivers, https://www.rockgympro.com/online-booking-calendars
- Best feature: digital waivers can be signed online or on a waiver kiosk in the gym, and the details attach to the customer record. Its Smartwaiver link includes automatic expiry for minors.
- **PHONIEX own version: "Front-desk tablet mode".** One builder switch turns the booking page into a counter-tablet version for walk-ins. It has large buttons and EN/AR at the top, and after each request it wipes everything typed and goes back to the start, so the next person never sees the last person's name or phone. It never stores "My usual" on that device. This is not the walk-in queue idea (A4): it is a privacy-safe shared screen.
- Where: booking page (mode) + builder.

**14. foreUP** (US, golf software) · snippet
- Source: https://www.getapp.com/golf-course-software/a/foreup, https://www.capterra.com/p/151995/Golf-POS/
- Best feature: automated tee time confirmation and reminder emails go out with every booking. Reviewers asked for different colours on the tee sheet for internet, prepaid, third-party and call-in bookings.
- **PHONIEX own version: "Which door it came through".** Every request in the owner's inbox carries a small word-plus-colour tag for how it arrived: page, chat, voice, counter QR, Instagram link, Google link, or front-desk tablet. The weekly line says "Most requests came from your Instagram link". It counts PHONIEX's own doors only and never tracks people elsewhere.
- Where: owner inbox / assistant + builder share kit (tagged links).

**15. Bookteq** (UK, sports facility booking, part of Pitchero) · snippet
- Source: https://join.pitchero.com/bookteq, https://www.capterra.com/p/211620/Bookteq/
- Best feature: an approvals step lets operators confirm a booking and arrange staffing or equipment before the hire. Block bookings and live listing on Playfinder are also offered.
- **PHONIEX own version: "Get it ready before you say yes".** Each service can carry an owner checklist (staff, keys, nets, lights, cleaning). When a request comes in, the owner sees the checklist under it and ticks items before or after accepting, and the assistant reminds them of unticked items on the day. The customer sees only "Being prepared" after acceptance, never the internal list.
- Where: owner assistant / inbox + builder per service.

**16. Reclub** (Singapore-based, social pickleball and sports app) · snippet
- Source: https://pickleball.reclub.co/for-organizers, https://pickleball.reclub.co/faq
- Best feature: organiser tools include an automatic waitlist, sorting by skill, court assignments, and marking players paid or checked in. A host can "reserve" a place for someone who doesn't have the app yet.
- **PHONIEX own version: "Court rotation maker".** For a social session with more players than courts, the owner taps "Make rotation". PHONIEX builds a round-by-round list of who plays on which court and who sits out, fairly and using first names only. It is ready to paste into the group's WhatsApp in EN or AR. Owners can swap names before sending. "Fill the bracket" covers tournaments; this covers casual drop-in rotation.
- Where: owner assistant (chat tool).

**17. Courtly (CourtlyApp Booking)** (country not stated in the listing) · snippet
- Source: https://apps.apple.com/us/app/id6738571018
- Best feature: book courts, find open matches, and "climb the rankings" with progress tracking, across several racquet and ball sports.
- **PHONIEX own version: "Ladder challenge request".** A business that runs a ladder (padel, tennis, chess, table tennis) lists it as names and positions it updates itself. A player can tap "Challenge" on someone up to N places above. That sends one request for a court time to the business, which confirms the time and later enters the result. PHONIEX never calculates or invents a ranking.
- Where: builder section ("Ladder") + booking page.

**18. Heja** (Sweden, team app for coaches and parents) · snippet
- Source: https://apps.apple.com/gb/app/id1157335714
- Best feature: tracks who is coming to games and practices and sends reply reminders. Parents can arrange rides and divide team jobs without going through the coach.
- **PHONIEX own version: "Who brings what".** On a group booking (a team session, a birthday at a court, an office padel night), the organiser adds jobs such as balls, water, cones or ride from Al Barsha. Each named person taps to take one. The list sits on the shared booking card in each person's language. It is a list for the group only; the business sees it only if the organiser shares it.
- Where: booking confirmation card / shared link + chat.

**19. LeagueApps** (US, youth sports) · snippet
- Source: https://support.leagueapps.com/hc/en-us/articles/40446909456151-Tryouts, https://apps.apple.com/app/id1534160239
- Best feature: a Tryouts module with digital player evaluations. Its Play app lets coaches record measured performance data directly in player evaluations.
- **PHONIEX own version: "Coach's placement note".** After a trial or first session, the coach sends a short note from a template in the coach's own words: the level they saw and the class they recommend. It has a "Request this class" button. The note goes to the person who booked, in their language. No score is created by PHONIEX. This differs from "Find my level" (J2), where the customer assesses themselves: here the coach decides.
- Where: owner assistant (send) + chat/WhatsApp (customer).

**20. Upper Hand** (US, sports facility and lesson software) · snippet
- Source: https://upperhand.com/lessons/, https://www.capterra.com/p/151570/Upper-Hand/
- Best feature: coaches control how many athletes are in each session, from private to small group, and collect waivers while clients schedule. One reviewer said clients struggle to find lesson credits and past lessons.
- **PHONIEX own version: "Private, pair or small group".** One service can offer up to three group sizes (1, 2, up to 4), each with its own price per person written by the owner ("AED 200 alone · AED 130 each for two"). Choosing "pair" asks only for the second person's first name. This covers price by group size, which market-features #12 does not list (it covers staff, time and customer type).
- Where: booking page + builder per service.

**21. PerfectGym** (Poland, club software, member app) · snippet
- Source: https://help.perfectgym.com/hc/en-001/articles/39315778152977-PerfectGym-GO-mobile-application-Feature-Description, https://help.perfectgym.com/hc/en-001/articles/39316023635089-How-to-book-and-cancel-classes-in-the-Perfect-Gym-Go-mobile-app
- Best feature: members can set class reminders, favourite clubs and trainers, see their waitlist position and check in by QR. Classes show 13 days ahead by design.
- **PHONIEX own version: "Remind me when I choose".** On the confirmation card the customer picks when they want a reminder: the evening before, 3 hours before, 1 hour before, or none. The reminder is sent in their language and respects quiet hours. Sweep-P's "How do you want to hear?" picks the channel; this picks the timing. If the business has not yet confirmed, the reminder still says "request".
- Where: confirmation card + chat.

**22. cult.fit** (India; also runs gyms abroad) · snippet
- Source: https://support.cult.fit/support/solutions/articles/25000033876-how-can-i-book-free-trial-sessions-with-cultpass-play-, https://support.cure.fit/support/solutions/articles/25000030016-what-is-the-no-show-policy-and-how-does-the-policy-work-
- Best feature: newcomers can book two free trial sessions at any centre in the app. A "Last Minute Dropout" lets a member leave a class after the cancel window for a stated penalty.
- **PHONIEX own version: "Trial count, said plainly".** The owner sets how many trial visits a new customer gets (for example 1 or 2) and which services they cover. The page shows "Trial 1 of 2" on the request. When the trials are used, the chat offers the owner's normal options instead. Nothing turns into a paid plan without the customer asking and the business confirming. Trials are counted by phone number on this business only.
- Where: booking page + chat + builder.

**23. Padel Pavilion** (store listing; one third-party listing names a Pakistani provider) · snippet
- Source: https://apps.apple.com/app/id6754762365
- Best feature: one app books several sports (padel, cricket, futsal, volleyball), with availability, amenities and pricing shown for each court.
- **PHONIEX own version: "Sport first".** At a multi-use venue, the first question is "What are you playing?" Only the courts or halls that can host that sport appear, each with its own price, length and rules. The chat understands "futsal for 10 on Friday" in EN or AR. "These share a space" handles clashes behind the scenes; this is the customer-facing filter.
- Where: booking page (step 1) + chat + builder (tag each resource with sports).

**24. We Make Footballers** (UK brand with academies in Dubai) · snippet
- Source: https://uae.wemakefootballers.com/dubai-dip, https://wemakefootballers.com/ae/regions/dubai
- Best feature: each Dubai academy page lets parents book a free first session for children aged 4 to 12, through a Parent Area login.
- **PHONIEX own version: "Age bands on every class".** The owner tags each class with an age band ("4–6", "7–9", "Adults 40+"). The customer types an age (a number only, never a birth date or ID) or taps a band, and only matching classes show. The chat explains "that class is for 7–9; the 4–6 group is on Saturdays". This extends the "For whom?" step with a real filter on the schedule.
- Where: booking page filter + builder per class + chat.

**25. OfferingTree** (US, yoga teacher website and booking) · snippet
- Source: https://offeringtree.com/create-a-yoga-website/, https://www.capterra.com/p/179634/OfferingTree/
- Best feature: one site handles appointments, classes, privates, semi-privates, events and livestream classes, with booking for friends and family.
- **PHONIEX own version: "In the room or online".** For any class or session the owner runs both ways, the customer picks "In the room" or "Online". Each has its own places left, and the online link is sent only after the business confirms, never shown on the public page. This suits yoga, tutoring, consultations and talks. Nothing like it exists in PHONIEX yet.
- Where: booking page + confirmation card + builder per service.

---

## Top 3 to build next

These skip everything listed as Built or as a candidate in booking-master.md, and every item in market-features.md.

1. **"Transfer proof, owner ticks it"** (from #3 Juventus Academy Dubai) · S/M. This is the strongest UAE need: academies, trainers and venues across the Gulf take bank transfers and chase screenshots on WhatsApp. It keeps PHONIEX honest, because status stays "Payment sent, waiting for them to check" until the owner taps "Received". It also reuses the chat upload, masking and the confirmation card.
2. **"Fair draw for busy times"** (from #11 BRS Golf) · M. This is the most distinctive idea, and nothing in the lists covers it. Peak courts, Friday pitches, Ramadan night slots, popular classes and launch-day appointments all suffer from "whoever refreshes fastest". A stated cut-off, one draw, the same message to everyone at once, and next-best times for anyone not drawn make it fair and easy to explain in both languages.
3. **"Notice, time-stamped"** (from #4 GetFitDXB) · S. This is the smallest build with the widest use. Every business with a cancellation rule has arguments about when notice was given. Recording and showing the moment of the request in words on both sides, with Arabic numbers that stay left-to-right, works for any business and needs no new screens.

Honourable mentions: "In the room or online" (#25, M), "Private, pair or small group" (#20, S/M), "Bring or borrow" (#12, S), "Front-desk tablet mode" (#13, M), "Course now, dates as you go" (#7, M).
