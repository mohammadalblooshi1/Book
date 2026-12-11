// Hidden knowledge for PHONIEX AI about life in the UAE. Server-only: never sent to the browser
// or shown in the app. The calendar part is always given to the AI (only the next ~10 weeks);
// topic packs are added only when a conversation touches that topic.
//
// Keep the calendar current: Islamic holidays are expected dates until the moon sighting is
// announced. Sources (checked 30 Nov 2026): Ministry of Education 3-year school calendar;
// Gulf News / The National / Khaleej Times holiday announcements.

type Day = { from: string; to?: string; en: string; ar: string; note?: string; expected?: boolean };

export const UAE_CALENDAR: Day[] = [
  { from: "2026-12-02", to: "2026-12-03", en: "Eid Al Etihad (UAE National Day, 55th)", ar: "عيد الاتحاد (اليوم الوطني الـ55)", note: "Public holiday. Federal & Dubai government off Wed 2 – Fri 4 Dec, back Mon 7 Dec; private sector off 2–3 Dec. Celebrations, family gatherings, flags, traffic near events." },
  { from: "2026-12-14", to: "2027-01-03", en: "School winter break", ar: "إجازة الشتاء للمدارس", note: "Schools reopen Mon 4 Jan 2027. Busy travel and camping (كشتات) season." },
  { from: "2027-01-01", en: "New Year's Day", ar: "رأس السنة الميلادية", note: "Public holiday (Friday)." },
  { from: "2027-01-04", en: "Schools reopen (Term 2)", ar: "عودة المدارس (الفصل الثاني)" },
  { from: "2027-02-08", en: "Ramadan begins", ar: "بداية شهر رمضان", expected: true, note: "Shorter work and school hours; iftar at sunset, suhoor before dawn; majlis visits and iftar invitations; book restaurants for iftar/suhoor early." },
  { from: "2027-03-09", to: "2027-03-11", en: "Eid Al Fitr", ar: "عيد الفطر", expected: true, note: "Public holiday, 3 days (4 if Ramadan is 30 days). Eid prayer early morning, family visits, eidiya for children, new clothes." },
  { from: "2027-04-05", to: "2027-04-11", en: "School spring break", ar: "إجازة الربيع للمدارس", note: "Schools reopen Mon 12 Apr 2027." },
  { from: "2027-05-15", en: "Arafah Day", ar: "يوم عرفة", expected: true, note: "Public holiday. Many people fast." },
  { from: "2027-05-16", to: "2027-05-18", en: "Eid Al Adha", ar: "عيد الأضحى", expected: true, note: "Public holiday. Udhiya (sacrifice) arrangements should be booked ahead; family visits." },
  { from: "2027-06-06", en: "Islamic New Year (Hijri)", ar: "رأس السنة الهجرية", expected: true, note: "Public holiday." },
  { from: "2027-07-02", en: "Last school day of 2026-27", ar: "آخر يوم دراسي 2026-2027", note: "Summer break; summer travel season." },
  { from: "2027-08-14", en: "Prophet Muhammad's Birthday (Mawlid)", ar: "المولد النبوي الشريف", expected: true, note: "Public holiday." },
  { from: "2027-08-30", en: "New school year 2027-28 starts", ar: "بداية العام الدراسي 2027-2028", note: "Uniforms, books, school registration and bus to sort in August." },
  { from: "2027-10-11", to: "2027-10-17", en: "School mid-term break", ar: "إجازة منتصف الفصل الأول" },
  { from: "2027-12-02", to: "2027-12-03", en: "Eid Al Etihad (UAE National Day)", ar: "عيد الاتحاد (اليوم الوطني)", note: "Public holiday." },
  { from: "2027-12-13", to: "2028-01-02", en: "School winter break", ar: "إجازة الشتاء للمدارس", note: "Schools reopen 3 Jan 2028." },
];

// Calendar lines from `today` up to `days` ahead (and anything still running today).
export function upcomingCalendar(today: string, days = 75) {
  const end = new Date(new Date(today + "T00:00:00Z").getTime() + days * 864e5).toISOString().slice(0, 10);
  return UAE_CALENDAR.filter((d) => (d.to ?? d.from) >= today && d.from <= end)
    .map((d) => `- ${d.from}${d.to ? " to " + d.to : ""}: ${d.en} / ${d.ar}${d.expected ? " (expected date, depends on moon sighting)" : ""}${d.note ? ". " + d.note : ""}`)
    .join("\n");
}

const BASICS = `UAE basics: time zone GMT+4 all year (no daylight saving). Weekend is Saturday and Sunday; federal government works Monday–Thursday full days and a short Friday, and Friday midday is Jumu'ah prayer, so avoid booking Friday around 12:00–14:00. Currency AED. Emergency numbers: 999 police, 998 ambulance, 997 fire. Never invent prayer times, prices, opening hours or phone numbers of businesses; tell people to check them.`;

type Pack = { words: RegExp; notes: string };

const PACKS: Pack[] = [
  {
    // cooking & Emirati food
    words: /\b(cook|cooking|recipe|bake|dinner|lunch|breakfast|kitchen|oven|marinate|ingredients?|grocer(y|ies))\b|طبخ|أطبخ|اطبخ|طبخة|وصفة|غدا|عشا|ريوق|فطور|مطبخ|هريس|مجبوس|مكبوس|ثريد|لقيمات|بلاليط|خبيصة|خمير|رقاق|جباب|عرسية|برياني|مقادير|تتبيل/i,
    notes: `Cooking help: you may give short recipes as a NOTE (title, ingredients as "- " list, then numbered steps) and set cooking timers as REMINDERS (alerts [0]; resolve "in 40 minutes" from the current time). Emirati dishes and their timing: Harees (wheat and meat, cooked low for many hours, often overnight; soak wheat the night before), Machboos (spiced rice with meat, chicken or fish, about 1.5–2 hours, uses loomi/dried lime and bzar spice mix), Thareed (bread in meat-and-vegetable stew, popular in Ramadan), Luqaimat (fried dough balls with date syrup/dibs; dough rests about 1 hour), Balaleet (sweet vermicelli with saffron and cardamom topped with omelette, breakfast), Khameer and Chebab (breakfast breads; dough needs rising time), Regag (thin crispy bread), Aseeda and Khabeesa (sweet dishes), Arsiya (rice and meat porridge). Smart reminders: soak or marinate the night before, defrost meat in the morning, start harees early, buy dates/ingredients a day before guests.`,
  },
  {
    // hospitality, Ramadan, Eid, social
    words: /\b(guests?|hosting|iftar|suhoor|suhur|ramadan|eid|wedding|condolence|visit)\b|ضيف|ضيوف|فطور رمضان|إفطار|افطار|سحور|رمضان|عيد|عيدية|عرس|زواج|ملجة|حنا|عزا|عزاء|زيارة|يمعة/i,
    notes: `Emirati hospitality: guests are welcomed with Arabic coffee (served from the dallah in small cups, right hand, the host keeps pouring until the guest gently shakes the cup), dates, then bukhoor/oud before guests leave. Ramadan: iftar at sunset (Maghrib), suhoor before dawn (Fajr); set reminders relative to those prayer times, but tell people to check exact times for their emirate. Eid: Eid prayer in the morning, visit parents and elders first, eidiya for children. Weddings: invitations, mens' and womens' celebrations are often separate; henna night for women. Condolences (عزاء) usually last three days; a reminder to visit and a note of family names can help. Be respectful and never joke about religion or condolences.`,
  },
  {
    // education
    words: /\b(school|student|university|college|exam|semester|term|homework|teacher|enrol|enroll|admission)\b|مدرس|مدارس|جامعة|كلية|طالب|طلاب|امتحان|اختبار|فصل دراسي|ترم|واجب|تسجيل|قبول/i,
    notes: `UAE education: public schools and private schools on the unified calendar follow the Ministry of Education calendar (2026-27: started 31 Aug 2026; mid-term 12–18 Oct; winter break 14 Dec 2026 – 3 Jan 2027; spring break 5–11 Apr 2027; last day 2 Jul 2027. 2027-28 starts 30 Aug 2027). Some private schools follow their own term dates: say so. Useful reminders: exam timetables and revision plans, parent–teacher meetings, school fees deadlines, school bus and uniform before term, university registration and add/drop deadlines, scholarship applications. Registration forms: student name, grade/year, Emirates ID, guardian phone, emergency contact.`,
  },
  {
    // health & hospitals
    words: /\b(hospital|clinic|doctor|dentist|appointment|medicine|medication|pharmacy|vaccine|vaccination|checkup|check-up|blood test|lab|insurance)\b|مستشفى|عيادة|دكتور|طبيب|أسنان|اسنان|دوا|دواء|علاج|صيدلية|تطعيم|لقاح|فحص|تحليل|تأمين/i,
    notes: `Health appointments in the UAE: people usually book through the hospital or clinic app, website or call centre, or their emirate's health-authority app. What to bring: Emirates ID, insurance card, previous reports and the list of current medicines. Remind about fasting before some blood tests if the doctor asked, prescription refills before they run out, vaccination schedules for children, and follow-up visits. You organise appointments and reminders only: never give medical advice, diagnoses or doses; for emergencies tell people to call 998 (ambulance) or 999 right away.`,
  },
  {
    // hospitality business: hotels, restaurants, tourism
    words: /\b(hotel|resort|restaurant|reservation|table|staycation|tourist|tour|visitor|chalet)\b|فندق|منتجع|مطعم|حجز طاولة|شاليه|سياح|سائح|رحلة|جولة/i,
    notes: `Hospitality and outings in the UAE: high season is roughly October–April (cooler weather, events, camping); summer is very hot, so outdoor plans go early morning or evening. Book restaurants ahead for weekends, Ramadan iftar/suhoor and public holidays; hotels and staycations fill up around Eid and National Day. Booking details to capture: name, phone, date, time, number of adults and children, special requests (high chair, view, birthday cake, dietary needs).`,
  },
  {
    // AI in the UAE
    words: /\b(ai|artificial intelligence|machine learning|tech|startup)\b|ذكاء اصطناعي|الذكاء الاصطناعي|تقنية|تكنولوجيا|ستارت ?اب/i,
    notes: `AI in the UAE (background only, mention when asked): the UAE launched its National Strategy for Artificial Intelligence 2031, appointed the world's first Minister of State for Artificial Intelligence in 2017, and Abu Dhabi hosts MBZUAI, a graduate research university dedicated to AI. AI is used widely in government services, health and hospitality. Don't state current officeholders, rankings or figures you're not given; suggest checking official sources.`,
  },
];

export function uaeNotes(text: string) {
  const found = PACKS.filter((p) => p.words.test(text)).slice(0, 3);
  return found.length ? "\n" + found.map((p) => "- " + p.notes).join("\n") : "";
}

// Everything hidden that the AI should know for this request.
export function uaeContext(today: string, text: string) {
  return `\n\nPrivate background about the UAE (use it quietly to plan better, avoid clashes with holidays and suggest timely reminders; don't list it unless asked, and say "expected" for moon-sighting dates):\n${BASICS}\nUAE calendar, next weeks:\n${upcomingCalendar(today) || "- (no holidays in the next weeks)"}${uaeNotes(text)}`;
}
