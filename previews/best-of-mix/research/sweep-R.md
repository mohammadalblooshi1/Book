# Sweep R: booking and scheduling interface craft (for PHONIEX)

**Date:** 22 Dec 2026
**Real count:** 23 items checked and listed below: 10 scheduling products, 13 design-system, research or standards sources.
**Evidence level:** all 23 are **snippet** and none are **verified**. WebFetch failed with "host not found" on www.w3.org and savvycal.com, so I stopped trying to fetch (the same block earlier sweeps hit). Every fact below comes from web-search results that quote or summarise the linked page. Most product facts come from the vendor's own help pages or marketing. Nothing is invented: no numbers or quotes were added, and the PHONIEX ideas contain no figures. Each business sets its own values.

**Skipped because already covered** in booking-master.md, research-dec18.md or sweeps A to O: Calendly, Cal.com, Airbnb, Booking.com, Uber, Expedia, Careem, Hopper, Resy and OpenTable, Microsoft Bookings, YouCanBookMe, Acuity, GOV.UK date and confirmation patterns, NHS confirmation page, Canada Digital Service, W3C APG date picker (including the polite live-region month heading), React Spectrum RTL date/time blog, NN/g date input and error articles, Baymard tours, date-picker, time-booking and inline-validation pages, Material 24-hour research, Apple HIG pickers, WCAG 2.2 target size, focus not obscured and accessible authentication (research-dec18), Hijri and Arabic-Indic numeral choice (sweep-C), dual-clock visitor times (research-dec18 Calendly row, Preply, Outschool).

**Looked at but not counted:**
- **Fantastical Openings / Proposals:** launched February 2022 (version 3.6), so it falls outside 2023 to 2026.
- **Material 3 Expressive time picker** (9to5Google, Nov 2026): it keeps a keyboard toggle to switch to typed input. That overlaps the sweep-C "let people type the time" rule.
- **Talabat scheduled orders:** the App Store copy confirms "Pick what time you want us to deliver", but not what the slot picker looks like.
- **Atlassian date picker:** only the one-line definition was indexed.
- **NN/g "Skeleton Screens 101":** the article itself did not show up in search. Secondary sources are used at #23 instead.
- **Intl.DateTimeFormat Hijri and numbering options:** already covered in sweep-C.

---

## Group 1: scheduling products (10)

**1. SavvyCal: calendar overlay** · current features page (2025 to 26 listing) · snippet
- Sources: [SavvyCal features](https://savvycal.com/features) · [YouCanBookMe comparison](https://youcanbook.me/blog/calendly-vs-savvycal)
- **Best idea:** the person booking can lay their own Google, Microsoft or Fastmail calendar over the host's open times, and only they see their own events. It sits on a week view that shows every option at once.
- **PHONIEX own version:** "My week on top." This is opt-in on the booking page. A visitor can tap "Show my busy times" to import an .ics file or sign in to a calendar. Their own busy blocks then appear as soft grey hatching behind the amber slots, labelled "you're busy" (عندك شي) for screen readers. Nothing is stored or sent to the business.
- **Where it goes:** booking page

**2. Vimcal: Slots** · Vimcal docs, current · snippet
- Sources: [Vimcal docs](https://docs.vimcal.com/getting-started/top-features-for-eas) · [Vimcal vs Calendly](https://www.vimcal.com/calendly-alternative)
- **Best idea:** you drag times across your calendar and Vimcal writes out the availability as text to copy, so you can offer different times to different people. Optional "holds" can block those times while the invite is out.
- **PHONIEX own version:** "Send three times." From the owner's inbox, the owner long-presses up to three free slots, and PHONIEX writes a WhatsApp-ready line in the customer's language. In English: "I can do Thu 4:30 pm, Fri 10 am or Sat 1 pm". In Arabic: «أقدر الخميس ٤:٣٠ العصر، الجمعة ١٠ الصبح، أو السبت ١ الظهر». Each time is a tap-to-book link, and the slots are held until the owner's chosen expiry.
- **Where it goes:** assistant (owner) + chat to book

**3. Notion Calendar: one-off availability links** · Notion help, 2024 to 26 · snippet
- Sources: [Notion help: scheduling and availability](https://www.notion.com/help/availability-blocking-and-time-zones) · [Getting started](https://www.notion.com/help/guides/getting-started-with-notion-calendar)
- **Best idea:** one-off availability is made by dragging on the calendar, or by typing the times. A shared link stays active as long as open slots remain, so several people can book from one link. Focus time and out-of-office events count as busy.
- **PHONIEX own version:** "Open just these hours." In the builder, the owner drags over a one-time window, for example an extra Friday evening before Eid. PHONIEX makes a link that expires on its own once those slots are gone. When it does, the link shows "All taken, here's the regular page" instead of an error.
- **Where it goes:** builder

**4. Apple Invites** · February 2025, background update June 2025 · snippet
- Sources: [Apple Newsroom](https://www.apple.com/gq/newsroom/2025/02/introducing-apple-invites-a-new-app-that-brings-people-together/) · [TechCrunch](https://techcrunch.com/2025/02/09/how-to-use-apples-new-event-planning-invites-app/) · [MacRumors](https://www.macrumors.com/2025/06/24/apple-invites-background-update/)
- **Best idea:** the host sets a photo, colour or emoji background for the invitation, and guests can reply on the web without an Apple Account. Hosts can also add a shared album and playlist, and post messages to all guests.
- **PHONIEX own version:** "The booking card wears the place." The confirmation card can take one photo the owner chooses (the salon chair, the majlis, the court), behind a dark scrim that keeps text contrast at a readable level in both languages. It is a link anyone can open, with no app and no account. The photo always has alt text the owner writes in English and Arabic.
- **Where it goes:** booking page (confirmation) + builder

**5. Google Calendar appointment schedules** · updates Oct 2023 and Aug 2025 · snippet
- Sources: [Workspace Updates, Aug 2025](https://workspaceupdates.googleblog.com/2025/08/pre-configured-appointment-booking-calendar.html) · [Workspace Updates, Oct 2023](https://workspaceupdates.googleblog.com/2023/10/new-google-calendar-appointment-schedule-settings.html) · [Google help](https://support.google.com/calendar/answer/10729749)
- **Best idea:** since August 2025, users with no appointment schedule get a pre-configured booking page in the Calendar sidebar, so a working page exists before any setup. Google also lists a gap: the booking availability does not follow changes to working hours, so it has to be updated by hand.
- **PHONIEX own version:** "Live from minute one." The moment a business is named, the builder shows a real, bookable page made from the hours text it already has, with a quiet "draft hours, check them" ribbon (ساعات مبدئية، راجعها). When the owner later edits their hours anywhere, the booking page follows on its own, so the two never fall out of step.
- **Where it goes:** builder

**6. Reclaim.ai: "Troubleshoot availability"** · Reclaim help, current · snippet
- Sources: [Reclaim help: scheduling-link priority](https://help.reclaim.ai/en/articles/8603145-prioritizing-your-scheduling-links) · [Reclaim help: share availability](https://help.reclaim.ai/en/articles/12304566-share-your-meeting-availability-with-scheduling-links)
- **Best idea:** a "Troubleshoot availability" toggle on a link shows a sidebar with every hour of the day marked by colour-coded dots, which explains why times are or aren't offered.
- **PHONIEX own version:** "Why is this closed?" In the builder's live preview, the owner can tap any greyed-out time to see the one rule that closed it in plain words: "Break 1 to 2 pm", "Needs a day's notice", "Eid closure" or "Daily limit reached" (فيه استراحة / يبيله يوم مقدماً). The reason is always words plus an icon, never colour alone.
- **Where it goes:** builder

**7. zcal: personalised links + video greeting** · zcal site, current · snippet
- Sources: [zcal](https://zcal.co) · [G2 reviews](https://www.g2.com/products/zcal/reviews)
- **Best idea:** a host can personalise a link with the recipient's name, email and profile picture, and add a video greeting to the scheduling page.
- **PHONIEX own version:** "Made for you" links. When the owner sends a link from the inbox, the page opens with "Ahlan Mariam, here are this week's times" (هلا مريم، هذي أوقات الأسبوع), with her name and phone already filled in. There is an optional 10-second voice note from the owner with a written transcript, so it is accessible and works with the sound off.
- **Where it goes:** booking page + assistant (owner)

**8. Doodle 1:1: self-updating proposals** · Doodle blog and product updates, 2024 · snippet
- Sources: [Doodle 1:1](https://doodle.com/en/resources/blog/doodle-1-1-the-simple-solution-for-one-to-one-meetings/) · [Doodle product updates](https://help.doodle.com/en/articles/9919931-product-updates)
- **Best idea:** if one of the proposed times gets booked by someone else while an invitation is still pending, Doodle 1:1 updates the options on its own.
- **PHONIEX own version:** "Times that stay true." Any time PHONIEX has offered in the chat or in a WhatsApp message turns to struck-through "Just taken" (انحجز توه) the moment it's booked elsewhere. The next free time slides in beside it, so an old message never offers a dead time.
- **Where it goes:** chat to book + WhatsApp messages

**9. TidyCal: specific-date availability + date polls** · update posted 15 Jan 2025 · snippet
- Sources: [G2 TidyCal features](https://www.g2.com/products/tidycal/features) · [TidyCal FAQ](https://help.tidycal.com/article/739-faq)
- **Best idea:** owners can open availability on specific dates only, and invitees can vote in a date poll when no fixed slot exists yet.
- **PHONIEX own version:** "Help me pick the day." For a group class or a family gathering, the owner offers two to four candidate days. Customers tap the days they can make, and the page shows "Most can do Saturday" in words, with a count for each day. The owner taps once to turn the winning day into real slots and message everyone.
- **Where it goes:** builder + booking page

**10. Chili Piper: Form Scheduling (formerly Form Concierge)** · current product page · snippet
- Sources: [Chili Piper Form Scheduling](https://www.chilipiper.com/products/form-concierge) · [Instant Calls from forms](https://www.chilipiper.com/products/concierge-live)
- **Best idea:** a calendar appears on the same form the buyer just submitted, so no second form is needed. Qualified buyers can be connected by phone straight away, or schedule a call-back if no one is free.
- **PHONIEX own version:** "Times right where you asked." When a visitor sends a question through the business's contact form or chat, the reply that confirms "sent" also shows the next two real times in the same card. A "Call me now" button appears only while the owner has switched on "I'm at my phone". Otherwise it reads "Call me back at…".
- **Where it goes:** booking page + chat to book


---

## Group 2: design systems, research and standards (13)

**11. Linear: undo almost everything** · Linear changelog · snippet
- Sources: [Linear changelog: undo actions](https://linear.app/changelog/undo-actions) · [Linear: invisible details](https://linear.app/blog/invisible-details)
- **Best idea:** almost every operation on issues, notifications, cycles or projects can be undone with Cmd+Z or by typing "Undo" in the command menu. There is an explicit warning in the one case where an undo cannot run cleanly.
- **PHONIEX own version:** "Undo" in the builder. Deleting a service, a break or a rule shows a calm bottom bar for a few seconds: "Service removed · Undo" (انشال · تراجع). Ctrl/Cmd+Z works too. The bar is a polite live region, so screen readers hear it, and keyboard focus can reach the Undo button.
- **Where it goes:** builder

**12. Undo over confirm (GNOME HIG, Google Drive pattern)** · GNOME HIG, current · snippet
- Sources: [GNOME HIG dialogs](https://developer.gnome.org/hig/patterns/feedback/dialogs.html) · [LogRocket: confirmation dialogs](https://blog.logrocket.com/ux-design/double-check-user-actions-confirmation-dialog)
- **Best idea:** people habitually click through confirmation dialogs without reading them, so undo is usually better, and a dialog is kept for actions that can't be reversed. Drive deletes files without asking and offers undo, but it confirms emptying the trash.
- **PHONIEX own version:** a split by reversibility. A customer's "Cancel my request" gets no "Are you sure?". It happens, and an "Undo, keep my time" button (رجّع موعدي) stays on the confirmation card until the slot is given to someone else. Only truly irreversible actions, like the owner deleting the whole page, get a typed confirmation.
- **Where it goes:** booking page (after booking) + builder

**13. Baymard: order confirmation page** · 8 Nov 2023, Jamie Holst · snippet
- Sources: [Baymard article](https://baymard.com/blog/order-confirmation-page) · [Guideline 596](https://baymard.com/guidelines/596-what-information-to-include-at-the-confirmation-step)
- **Best idea:** in testing, users hesitated to leave the page until the confirmation email arrived, or struggled to verify their purchase. The page should first confirm and summarise, and note that the confirmation message has been sent, before it adds any extras.
- **PHONIEX own version:** "It's in your WhatsApp." The confirmation card names the exact place the copy went: "Copy sent to WhatsApp 05x xxx 4821 · just now" (وصلتك نسخة على الواتساب). If the message can't be delivered, the card says so, with "Send again" and "Save as image" buttons, so nobody waits on the page.
- **Where it goes:** booking page (confirmation)

**14. NN/g: bottom sheets** · NN/g article · snippet
- Sources: [NN/g bottom sheets](https://www.nngroup.com/articles/bottom-sheet/)
- **Best idea:** NN/g calls the idea that bottom sheets improve reachability "common (but largely incorrect)". Its guidelines include letting Back dismiss the sheet, and not covering background content that people still need.
- **PHONIEX own version:** on phones, the slot details sheet never covers the day's slot strip, so the customer can still compare times. Android or browser Back, Esc and a swipe down all close it and return focus to the slot that opened it. The main "Book this" button sits in the normal page flow, not only in a floating sheet.
- **Where it goes:** booking page (mobile)

**15. WCAG 2.2: Redundant Entry (3.3.7, Level A)** · W3C, October 2023 · snippet
- Sources: [W3C: What's new in WCAG 2.2](https://w3.org/WAI/standards-guidelines/wcag/new-in-22/) · [Deque summary](https://dequeuniversity.com/resources/wcag-2.2)
- **Best idea:** information a user already gave in the same process must be either filled in automatically or available to select, with exceptions such as passwords.
- **PHONIEX own version:** "Never ask twice." Anything the chat already understood (name, phone, service, day) arrives in the form already filled and marked "from our chat" (من السالفة). A second person in the same booking gets a "Same phone as me" chip. This covers moving from voice to form to WhatsApp.
- **Where it goes:** chat to book + booking page

**16. React Aria Calendar: spoken selection** · React Aria docs and blog · snippet
- Sources: [React Aria Calendar](https://react-spectrum.adobe.com/react-aria/Calendar.html) · [Date and time pickers for all](https://react-spectrum.adobe.com/blog/date-and-time-pickers-for-all.html) · [useRangeCalendar](https://react-spectrum.adobe.com/react-aria/useRangeCalendar.html)
- **Best idea:** localised screen-reader messages announce when the selection or the visible range changes. For ranges, the announcement is also built into the labels of the first and last selected dates. (This goes beyond the APG month-heading rule already covered.)
- **PHONIEX own version:** when a slot is picked, one localised sentence is spoken. In English: "Selected: Thursday 8 January, 4:30 pm, haircut with Sara." In Arabic: «اخترت: الخميس ٨ يناير، ٤:٣٠ العصر، قص شعر مع سارة». The chosen slot's own label carries the same sentence, so returning to it repeats the full choice.
- **Where it goes:** booking page

**17. Shopify Polaris: date picker** · Polaris docs and migration guide, current · snippet
- Sources: [Polaris date picker](https://polaris.shopify.com/components/selection-and-input/date-picker) · [Shopify migration guide](https://shopify.dev/docs/apps/build/app-home/migrate-from-polaris-react/date-picker)
- **Best idea:** set smart defaults and highlight common selections, starting on today. The migration guide says to test constraints at every boundary and in time zones ahead of and behind UTC, including daylight-saving changes.
- **PHONIEX own version:** "Edge-day tests" in PHONIEX's own test suite. Every booking page is checked automatically at the last slot before closing, across midnight, on the first day of Ramadan hours, and for a visitor whose phone is set to a zone with daylight saving. This is internal quality work that shows up as no wrong times.
- **Where it goes:** booking page (quality) + builder

**18. Carbon: date picker placeholder** · Carbon docs · snippet
- Sources: [Carbon date picker](https://preview.carbondesignsystem.com/building-blocks/core/components/date-picker) · [Carbon usage](https://carbondesignsystem.com/components/date-picker/usage/)
- **Best idea:** don't use only the date format as placeholder text inside the field, because it disappears once the user starts typing.
- **PHONIEX own version:** the typed-date fallback keeps a persistent hint under the field ("e.g. 8 Jan or Thursday" / «مثلاً ٨ يناير أو الخميس»), and as the customer types, a live line repeats back what it understood: "= Thursday 8 January".
- **Where it goes:** booking page

**19. Material / Adobe Spectrum: what not to mirror in RTL** · Material bidirectionality and Spectrum guide · snippet
- Sources: [Material bidirectionality](https://m1.material.io/usability/bidirectionality.html) · [Adobe Spectrum bi-directionality](https://spectrum.adobe.com/page/bi-directionality)
- **Best idea:** clock icons, and refresh or progress circles whose arrow points clockwise, are not mirrored, and Spectrum says icons that refer to the passage of time should not be mirrored. Back and forward arrows are mirrored.
- **PHONIEX own version:** a PHONIEX RTL icon rulebook. In Arabic, the back chevron, the step arrows and "next week" are mirrored. The clock on time slots, the reminder and refresh spinners, and the phoenix mark are not. The rulebook is a short list in the builder's accessibility check.
- **Where it goes:** booking page + builder

**20. Apple HIG: right to left** · Apple HIG, current (WWDC22 background) · snippet
- Sources: [Apple HIG: right to left](https://developer.apple.com/design/human-interface-guidelines/right-to-left) · [WWDC22 session](https://developer.apple.com/videos/play/wwdc2022/10107/)
- **Best idea:** numerals are never flipped, but their order is reversed when they belong to a control that flips, such as a rating or a slider. Progress and navigation controls follow the reading direction, and media timelines keep their orientation.
- **PHONIEX own version:** the "Step 1 · 2 · 3" rail and the "Sent → Seen → Accepted" track run right to left in Arabic, but each digit and time (4:30) is drawn unchanged. The "minutes late" chips (10 / 20 / 30) read in RTL order from the right.
- **Where it goes:** booking page

**21. Wikimedia Codex + W3C "Strings and bidi": phone numbers and isolation** · Codex style guide, W3C i18n article · snippet
- Sources: [Wikimedia Codex bidirectionality](https://doc.wikimedia.org/codex/main/style-guide/bidirectionality.html) · [W3C: Strings and bidi](https://www.w3.org/International/articles/strings-and-bidi/) · [Workday RTL and bidi](https://design.workday.com/globalization/rtl-and-bidi)
- **Best idea:** Codex lists phone numbers among the things that must not be mirrored. The W3C article shows that numbers take the direction of the run before them and can be reordered, and that isolating the string stops it, though some dates needed extra handling.
- **PHONIEX own version:** "Numbers that never scramble." Every phone number, reference code (PHX-4821), price and time inside Arabic text is wrapped as an isolated left-to-right piece. "+971 50 …" and "AED 120" then read correctly inside Arabic sentences on the page, in the chat and in WhatsApp copy.
- **Where it goes:** booking page + chat to book + WhatsApp messages

**22. Smart Interface Design Patterns: time zone selection** · Vitaly Friedman article · snippet
- Sources: [Time zone selection UX](https://smart-interface-design-patterns.com/articles/time-zone-selection-ux/)
- **Best idea:** time zone pickers should show the current local time and the local zone name, such as CEST, instead of raw UTC or GMT offsets. The article gives a widely used scheduler as an example.
- **PHONIEX own version:** when a visitor abroad changes zone, each option reads as a clock, not a code: "London, 12:14 pm now" / «لندن، الساعة ١٢:١٤ الحين», with Dubai pinned on top as "the business's time". This applies only to the zone picker, which the existing dual-clock slots do not cover.
- **Where it goes:** booking page

**23. Chrome developer guidance (Temporal) + skeleton loading research** · Chrome modern web guidance; LogRocket / Clay secondary · snippet
- Sources: [Chrome: Coordinating global events with Temporal](https://developer.chrome.com/docs/modern-web-guidance/guides/js/coordinate-global-events) · [LogRocket skeleton design](https://blog.logrocket.com/ux-design/skeleton-loading-screen-design) · [Clay: skeleton screens](https://clay.global/blog/skeleton-screen)
- **Best idea:** daylight-saving changes can skip or repeat an hour, and Chrome advises a "reject" disambiguation mode so scheduling conflicts are detected and the user is warned. On loading, the secondary sources warn that a skeleton that misrepresents the coming layout is disorienting, and that skeletons suit grids and lists.
- **PHONIEX own version:** two small honesty fixes:
  - When a visitor's home zone changes clocks between now and the slot, a one-line note appears: "Clocks change in your country on 29 Mar; this is 5 pm UAE time."
  - While slots load, the strip shows grey pills in exactly the shape and count of the real day, not a generic spinner, and loading is announced once ("Loading Thursday's times").
- **Where it goes:** booking page

---

## Top 3 polish items to build next (ranked; small, concrete, visible)

These skip everything under "Built" and "New candidates" in booking-master.md, and the sweep-C and sweep-O top lists.

**1. "Numbers that never scramble" in Arabic** (from #21, #20, #19) · **S**
- Wrap every phone number, reference code, price and time inside Arabic text as an isolated LTR span (`<bdi>` or `dir="ltr"`). This covers the booking page, the confirmation card, chat bubbles and WhatsApp copy.
- In the same pass, stop the clock and refresh icons from mirroring, while back and step arrows keep mirroring.
- **Why first:** this is visible on every Arabic page, it is a fast fix, and it is the most common tell that a bilingual product was mirrored rather than designed.

**2. Undo instead of "Are you sure?"** (from #11, #12) · **S**
- **Builder:** deleting a service, a break, a rule or a "Before you book" item shows a bottom bar for a few seconds: "Removed · Undo" / «انشال · تراجع». Ctrl/Cmd+Z also works. The bar is a polite live region and keyboard-focusable.
- **Booking page:** "Cancel my request" acts at once, and "Undo, keep my time" (رجّع موعدي) stays on the card until the slot is given away.
- **Why second:** it feels premium, it is easy to see in a demo, and it removes dialogs.

**3. "Why is this closed?" in the builder preview** (from #6, with #5) · **S/M**
- In the live preview, tapping any greyed time shows the single rule that closed it, in plain words with an icon: "Break 1 to 2 pm", "Needs a day's notice", "Eid closure" or "Daily limit reached".
- One tap jumps to that setting.
- **Why third:** owners stop thinking the page is broken, and it reuses rules PHONIEX already has (breaks, holidays, notice, "Before you book").

---

**Honesty summary:** 23 checked (10 products and 13 design, research or standards sources). 0 verified, 23 snippet. Page fetches were blocked (www.w3.org, savvycal.com), so every item comes from search excerpts, mostly from vendor help pages. Years are given where the source showed one, and "current" means the page was undated in the excerpt. Items whose main idea earlier sweeps already covered (WCAG target size, APG live-region month, Hijri and numeral choice, dual-clock times) were left out or narrowed to a detail they did not cover.
