# Sweep FR: clinics and health booking (dental, physio, derm, IVF, vets, pharmacy, labs, mental health, home care)

Date: 2027-01-01. Scope: lesser-known patient-booking products, global and UAE/GCC.

## How this was checked (read first)

- Before including a product, I grepped its name across `/home/user/Book/previews/best-of-mix/research/`. Anything already mentioned was skipped. Skipped this way: Jane App, Cliniko, Zocdoc, Doctolib, Nookal, HotDoc, Practo, Vetstoria, PetDesk, NexHealth, Okadoc, Vezeeta, DarDoc, Justlife, Call Doctor, ServiceMarket, Kindbody, Hey Pharmacist and others.
- **Every page fetch was blocked.** This session's network did not resolve the vendor hosts (dengro.com, sprinterhealth.com, dispatchhealth.com, intakeq.com, dentistry.co.uk and others). So every item below comes from **web search results only**: titles, URLs and the snippets the search returned. I did not open any source page, so **every item is marked (unverified)**. The URL given is the search result that the snippet came from. Re-check each one by opening it before relying on it.
- I included no numbers, prices, ratings or outcome percentages from vendors. None of the PHONIEX ideas collects Emirates ID or passport numbers.
- Searched but **not counted**: "Medino" (no result found), and "Health at Home" UAE (no product by that name found).

---

## Products checked

### 1. DenGro (UK dental enquiry/lead platform) (unverified)
- **Best booking feature:** It tracks each patient enquiry from the first contact to the booking, with follow-up messages, so new-patient enquiries are not lost.
- **Source:** https://www.dentally.com/en-gb/partners/dengro (search result)
- **PHONIEX own version, "Not booked yet":** a soft list on the owner's side of people who asked in chat about a treatment (for example whitening or implants) but did not pick a time. The agent sends one polite follow-up after a delay the owner picks, in the same language the person used, and then stops. The list shows why they stopped, for example "asked price" or "wanted a later date". No chasing sequences.
- **Where:** chat agent, plus a builder toggle in the enquiries/inbox section.

### 2. Sprinter Health (US in-home lab draws) (unverified)
- **Best booking feature:** It checks whether they serve your address during booking, then confirms which tests were ordered before you choose a time window.
- **Source:** https://sprinterhealth.com/booking/oscar (search result)
- **PHONIEX own version, "What you are coming in for":** for labs, the booking page first shows the tests or items the clinic already has on file for this booking, in plain words ("2 blood tests, fasting needed"). The patient taps "That's right" or "Something's missing", and the clinic sees that before the visit. The patient types no medical record numbers.
- **Where:** booking page (lab/home-visit template).

### 3. DispatchHealth (US acute care at home) (unverified)
- **Best booking feature:** When you request a visit they ask about symptoms and give you an arrival timeframe, and they say clearly that the service is not for life-threatening emergencies.
- **Source:** https://dispatchhealth.com/how-it-works (search result)
- **PHONIEX own version, "Is this urgent?" guard line:** one owner-written red-flag line (for example "chest pain or trouble breathing: call 998 now") that the chat agent shows before it offers any home-visit slot, if the patient's words match the owner's red-flag list. The agent then still books if it is not urgent. It gives no diagnosis.
- **Where:** chat agent, with a builder field under home visits.

### 4. IntakeQ (practitioner intake + booking widget) (unverified)
- **Best booking feature:** A service can be set to confirm only when the intake form is submitted, so the booking stays unconfirmed until the client finishes the form.
- **Source:** https://support.intakeq.com/article/445-add-a-form-to-the-booking-process (search result)
- **PHONIEX own version, "Ready first":** the owner marks a service as "hold until questions are done". The slot is held for a time the owner picks. The patient sees a countdown ("finish 3 short questions by 6 pm to keep this time"). If the questions are not done, the slot goes back on sale and the agent offers the next free time. This builds on the existing "A few questions from us" with a hold-and-release rule.
- **Where:** builder (services), booking page, chat agent.

### 5. Piction Health (US online dermatology) (unverified)
- **Best booking feature:** The patient uploads a few photos of the skin concern with a guided questionnaire before a dermatologist is assigned, and an in-person visit is arranged only if needed.
- **Source:** https://practicaldermatology.com/news/the-dermatology-practice-of-the-future-ai-powered-piction-health-dermatology-launches-in-mass/2461923/ (search result)
- **PHONIEX own version, "Show us first":** an optional photo step before booking, only for services the owner switches on (skin, a pet's wound, a broken tooth). The clinic replies with the right visit type and length, and the patient gets a one-tap booking link. Photos are of the concern only, never of documents. They are kept for this booking and deleted automatically after the visit.
- **Where:** chat agent (WhatsApp photo), booking page (optional upload), builder toggle per service.

### 6. Boom Health UAE (home-care coordination app) (unverified)
- **Best booking feature:** A family chat for managing a loved one's care together, plus a family payment option to split care costs.
- **Source:** https://apps.apple.com/ae/app/boom-health-uae/id6448251990?l=ar (search result)
- **PHONIEX own version, "Care circle note":** PHONIEX already has Family helper and split pay. The twist here is that after each home visit the nurse adds one short note ("next visit Thursday, buy more dressings"), and everyone in the circle gets it in their own language (English or Emirati Arabic). No medical chart, just the next step.
- **Where:** booking page (after-visit), chat agent.

### 7. Vet2Pet (Vetsource, vet client app) (unverified)
- **Best booking feature:** Clients request, confirm and cancel appointments in the app or by SMS. If a client texts back asking for an appointment, a conversation opens in the practice dashboard. It also has prescription refill requests.
- **Source:** https://apps.apple.com/us/app/vet2pet/id6473753859 (search result)
- **PHONIEX own version, "Refill without a visit":** a button on the booking page for repeat items (pet meds, repeat prescriptions at a pharmacy, contact lenses). The patient picks the item from their past list and gets a "ready to collect" time. If the clinic says a check is due first, the agent offers a review slot instead. No ID numbers, and no new prescribing by the agent.
- **Where:** booking page, chat agent.

### 8. Salve (fertility clinic patient app) (unverified)
- **Best booking feature:** The patient sees the full treatment plan with all medications and scheduled appointments in one place, with reminders for both.
- **Source:** https://apps.apple.com/us/app/salve/id1282638920 (search result)
- **PHONIEX own version, "Today's step":** on cycle-based services (IVF, orthodontics, laser courses), one card shows only what happens today and the next booked visit, with a quiet "question for the clinic" button. It shows nothing about success chances.
- **Where:** booking page (patient view). It sits next to the existing Journey steps.

### 9. Nurse Next Door (home care franchise) (unverified)
- **Best booking feature:** A free, no-obligation "Caring Consult" at home comes first. The care plan made there is used to choose a matched caregiver.
- **Source:** https://www.nursenextdoor.com/blog/8-questions-ask-caring-consult (search result)
- **PHONIEX own version, "First look visit":** a special free or low-cost first visit type for home nursing and physio. Its answers fill in the existing "Who suits you best" match automatically, so the patient never repeats themselves. The owner sets whether it is free.
- **Where:** builder (services: mark as first-look), chat agent.

### 10. Prompt Health (US physical therapy EMR) (unverified)
- **Best booking feature:** Existing patients can book follow-ups online, including more than one visit in a single flow, backed by an automated waitlist.
- **Source:** https://www.prompthealth.com/blog/physical-therapy-online-scheduling (search result)
- **PHONIEX own version:** mostly covered by the existing session plans ("sessions done so far"). The twist is "Fill my gap": when a patient cancels one session in a course, the agent offers that slot first to others on the same course who asked for an earlier date.
- **Where:** chat agent.

### 11. WebPT Online Scheduling (US rehab therapy) (unverified)
- **Best booking feature:** Patients see clinic bios and provider details with real-time availability, then submit a request that staff confirm. The clinic sets how far ahead people can book.
- **Source:** https://webpt.com/products/online-scheduling (search result)
- **PHONIEX own version:** a "how far ahead" limit per service (for example new patients up to 2 weeks ahead, returning patients up to 6). It is shown to the patient as a plain sentence, not as greyed-out dates.
- **Where:** builder (services).

### 12. Apricity (UK virtual fertility clinic) (unverified)
- **Best booking feature:** A free first phone call with an adviser, then a virtual model with at-home testing, so fewer clinic visits are needed.
- **Source:** https://hsfc.org.uk/hsfc-partners/apricity (search result)
- **PHONIEX own version, "Talk to a person first":** for sensitive services (IVF, mental health), the booking page leads with a free 10-minute call with a named coordinator before any paid slot. The patient picks who calls (a woman or a man) using the existing "Who you would like to see". This differs from Callback because it is a planned first step, not a fallback.
- **Where:** builder (service type), booking page.

### 13. Al-Dawaa Pharmacies (Saudi pharmacy app) (unverified)
- **Best booking feature:** One app to book a doctor consultation, get the prescription, have it dispensed and delivered, and book at the chain's clinics.
- **Source:** https://apps.apple.com/sa/app/id681487514 (search result)
- **PHONIEX own version, "Collect or deliver":** after a pharmacy or clinic service (for example a vaccine or a blood pressure check), the patient picks "I'll collect" or "bring it to me" for any linked items, with the area only. No national ID is asked for.
- **Where:** booking page (pharmacy template).

### 14. Osmind (US psychiatry EHR) (unverified)
- **Best booking feature:** Patient self-scheduling with a customisable patient-facing name and description per appointment type, and a QR code the patient can scan in clinic to do intake.
- **Source:** https://support.care.osmind.org/articles/1189889793-customize-your-patient-self-scheduling-experience (search result)
- **PHONIEX own version, "Gentle names":** the owner writes a patient-facing name that is different from the internal one ("First chat, 50 min" instead of "Psych eval new pt"). The builder suggests softer wording in English and Emirati Arabic.
- **Where:** builder (services).

### 15. Healthera (UK pharmacy app) (unverified)
- **Best booking feature:** A Pharmacy First booking starts with a short questionnaire, then the patient chooses an in-person or video consultation, with live availability.
- **Source:** https://healthera.co.uk/whats-new/new-services-platform-is-now-live (search result)
- **PHONIEX own version, "Which way suits this":** after the existing screening questions, the agent shows only the ways the owner allows for that answer (for example "video is fine for this" or "this one needs you in person"), with the owner's one-line reason.
- **Where:** chat agent, builder rule per service.

### 16. Patient Access (EMIS, UK) (unverified)
- **Best booking feature:** It extended GP-style booking to community pharmacy services (flu jabs, travel vaccines and others), bookable by any UK patient near a participating pharmacy.
- **Source:** https://digitalhealth.net/2019/07/patient-access-pharmacy-online-booking (search result; 2019 coverage)
- **PHONIEX own version, "Seasonal shelf":** the owner switches on seasonal services (flu jab, Hajj/Umrah travel vaccines, back-to-school checks) that appear at the top of the booking page only during set weeks.
- **Where:** builder (services: season dates), booking page.

### 17. iMineIVF (BabySentry clinic app) (unverified)
- **Best booking feature:** The clinic drafts the treatment plan. Patients choose which dated instructions or medications to sync to their phone calendar and get push alerts when the plan changes.
- **Source:** https://apps.apple.com/us/app/imineivf/id646927295 (search result)
- **PHONIEX own version, "Pick what goes in my calendar":** on multi-step journeys, the patient ticks which steps go into their calendar (visits only, or visits plus prep steps). When the clinic moves a step, only those entries update.
- **Where:** booking page.

### 18. Gaia (IVF financing, UK/US) (unverified)
- **Best booking feature:** It prices from the clinic's own treatment plan, and tells you to book the initial consultation with your chosen clinic first if you have not yet.
- **Source:** https://gaiafamily.com/en-gb/how-it-works (search result)
- **PHONIEX own version:** no financing. The idea is a "Before your first visit" checklist card on the booking page for high-cost services, listing what to sort out before booking (for example "ask your insurer whether this is covered"). It links to the existing Bands. It holds no financial data.
- **Where:** booking page.

### 19. Home Instead (home care franchise) (unverified)
- **Best booking feature:** A web request asks who the care is for and how to reach you, then the branch calls at your preferred time to set up a free in-home Care Consultation, which includes a home safety walk-through.
- **Source:** https://homeinstead.co.uk/canary-wharf/blog/what-happens-at-a-care-consultation (search result)
- **PHONIEX own version, "Home ready check":** for home visits, 3 optional taps before the visit: parking, stairs or lift, and pets at home. The nurse sees them on the job card.
- **Where:** booking page (home-visit template).

### 20. Numan (UK men's health, at-home blood tests) (unverified)
- **Best booking feature:** A questionnaire, then an at-home kit, then a clinician review, with an optional separately bookable doctor call to go through the results.
- **Source:** https://numan.com/consultations (search result)
- **PHONIEX own version, "Talk me through it":** when a lab marks results as ready, the agent offers a short results-explained call slot with the doctor. The patient chooses a phone or video call. The agent never reads out results itself.
- **Where:** chat agent, booking page.

---

Checked: 20 products (all via search results only; page fetches were blocked, so all are marked unverified)

## Top 3 to build (not already in PHONIEX)

I grepped the PHONIEX build (outside `research/`) before choosing. "Team on the way", Family helper, split pay, video call, weekly repeat and session plans already exist, so they are not here.

1. **Show us first** (from Piction Health and Vet2Pet): an optional photo of the concern (skin, tooth, pet wound) before booking. The clinic answers with the right visit type and length, and the patient gets a one-tap booking link. Photos are of the concern only, never documents, and are deleted after the visit. Where: chat agent, booking page, builder toggle per service.
2. **Refill without a visit** (from Vet2Pet, Al-Dawaa, Healthera and Patient Access): a repeat-item request with a "ready to collect" or "bring it to me" time. If a check is due first, the agent offers a review slot instead. No ID numbers, and the agent does no prescribing. Where: booking page, chat agent.
3. **Ready first** (from IntakeQ): the slot is held until the short questions are done by a deadline the owner sets. If they are not done, the time goes back on sale and the next free slot is offered. Where: builder (services), booking page, chat agent.
