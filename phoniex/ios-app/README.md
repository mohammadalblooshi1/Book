# PHONIEX AI for iPhone (مساعد العنقاء)

The iPhone app is the website's own pages (`public/`) bundled inside a Capacitor app, plus a small app layer (`app/phx-app.js`) that:

- sends the assistant's AI calls (`/api/assistant`) to the live server at `https://phoniexintelligence.com`;
- turns reminders and appointments into **real iPhone notifications scheduled on the phone**, so they arrive even when the app is closed (still at most 3 per item, as on the website).

It opens straight into PHONIEX AI (`assistant.html`), in Emirati Arabic first.

App ID (bundle ID): `com.phoniexintelligence.ai` · Name on the phone: **مساعد العنقاء** (Arabic iPhones) / **PHONIEX AI** (English iPhones).

## Before the first build

1. The live site must run this branch's server code: `src/app/api/assistant/route.ts` now allows calls from the app (`capacitor://localhost` only). Until this is deployed, the app opens but the AI won't answer.
2. `https://phoniexintelligence.com/privacy.html` must be live (Apple asks for the privacy policy link).

## Build it (needs a Mac with Xcode, or a cloud Mac service)

```bash
cd ios-app
npm install
npm run sync      # copies public/ into the app and adds the app layer
npm run open      # opens the project in Xcode
```

In Xcode: choose the **App** target → *Signing & Capabilities* → pick your Apple Developer team. Then *Product → Archive → Distribute App → App Store Connect*.

No Mac? A cloud build service such as Codemagic or Ionic Appflow can build and upload it from this folder using your Apple Developer account.

Every time the website pages change, run `npm run sync` again and upload a new build.

## Submit in App Store Connect

1. **My Apps → + → New App**: platform iOS, name `مساعد العنقاء – PHONIEX AI`, primary language Arabic, bundle ID `com.phoniexintelligence.ai`.
2. Paste the texts from **App Store texts** below (Arabic, then add English as a second localisation).
3. Upload screenshots: 6.9" iPhone (1320 × 2868) is required.
4. **App Privacy**: use the answers in *Privacy answers* below. Privacy policy URL: `https://phoniexintelligence.com/privacy.html`.
5. Age rating: 4+. Category: Productivity (secondary: Business).
6. Add the build, write the review notes below, and submit.

---

## App Store texts

### Arabic (primary)

**Name (30):** مساعد العنقاء – PHONIEX AI
**Subtitle (30):** مواعيدك وتذكيراتك بالإماراتي
**Keywords (100):** مواعيد,تذكير,حجز,ملاحظات,اجتماعات,محضر,تسجيل,عيادة,مساعد,ذكاء اصطناعي,إماراتي,booking,reminder

**Promotional text:**
صوّر بطاقة الدعوة أو ورقة الموعد، ومساعد العنقاء يسويلك الموعد ويذكرك في وقته. بدون إزعاج: ٣ تنبيهات بالكثير.

**Description:**
مساعد العنقاء مساعدك الشخصي بالذكاء الاصطناعي، يفهمك بالإماراتي ويرتب يومك.

• قول له "ذكرني باچر الساعة ١٠" أو "عندي موعد عيادة الخميس العصر"، ويسويه لك.
• صوّر بطاقة عرس أو ورقة موعد أو إعلان مدرسة، ويطلع التاريخ والوقت والمكان. الصورة ما تنحفظ.
• التذكيرات توصلك على تيليفونك حتى لو التطبيق مسكّر، وبحد أقصى ٣ تنبيهات لكل موعد. ما في إزعاج ولا رسايل تسويق.
• ملاحظات واستمارات وتسجيلات في مكان واحد.
• سجّل اجتماعك بعد ما يوافق الكل، وخذ محضر مرتب فيه القرارات والمهام.
• شارك الموعد على الواتساب بضغطة.

صريح وياك: هو مساعد ذكاء اصطناعي، مب إنسان.

### English (second localisation)

**Name (30):** PHONIEX AI – مساعد العنقاء
**Subtitle (30):** Bookings & reminders, Emirati
**Keywords (100):** booking,appointment,reminder,notes,meeting minutes,assistant,AI,UAE,Arabic,Emirati,clinic,planner

**Promotional text:**
Snap an invitation card or appointment slip and PHONIEX AI sets it up and reminds you on time. Never more than 3 alerts.

**Description:**
PHONIEX AI (مساعد العنقاء) is your personal AI assistant that understands Emirati Arabic and English and keeps your day in order.

• Say "Remind me tomorrow at 10" or "Clinic on Thursday afternoon" and it's done.
• Snap a wedding card, appointment slip or school notice: it reads the date, time and place. The photo isn't kept.
• Reminders arrive on your iPhone even when the app is closed, with at most 3 alerts per item. No spam, no marketing.
• Notes, forms and registrations in one place.
• Record a meeting once everyone agrees, and get tidy minutes with decisions and tasks.
• Share any appointment on WhatsApp in one tap.

Honest by design: it's an AI assistant, not a person.

### Review notes (for Apple)

No account or login is needed. Open the app and type, for example, "Remind me in 5 minutes to call Ahmed" and tap **Save & notify me**, then allow notifications; the reminder arrives as a native iPhone notification even with the app closed. The camera button reads a photo of a card or appointment slip and creates an appointment; the photo is not stored. The microphone is used for voice input and, only when the user taps record, for meeting minutes.

### Privacy answers (App Store Connect → App Privacy)

- **Data used to track you:** none.
- **Data linked to you:** none (no account).
- **Data not linked to you:**
  - *User content* (messages to the assistant, photos for reading, meeting text): used for **App functionality** only.
  - Nothing else is collected by the app. Appointments, reminders and notes stay on the phone.

Check these answers against how the live server is set up before submitting: if logging or analytics are added on the server, the answers must change.
