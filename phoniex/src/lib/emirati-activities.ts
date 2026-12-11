// Hidden knowledge for PHONIEX AI: Emirati outings and gatherings. Server-only; never sent to the
// browser or shown in the app. When a message mentions one of these, its notes are added to the
// AI's instructions so it can build better notes (what to bring), reminders and bookings.

type Activity = { name: string; words: RegExp; notes: string };

export const ACTIVITIES: Activity[] = [
  {
    name: "Majlis gathering (مجلس / عزيمة)",
    words: /\b(majlis|majlas|gathering|guests)\b|عزيم|مجلس|ميلس|ضيوف|يمعة|جمعة الأهل|سهرة/i,
    notes: `Hosting checklist: Arabic coffee (قهوة) and dallah, cardamom/saffron, dates (رطب/تمر), sweets (لقيمات، بلاليط), tea, water, oud/bukhoor and mabkhara, enough seating and cushions, prayer direction/space, shoes area. Food order or cooking (هريس، مجبوس، ثريد) if lunch/dinner. Useful reminders: invite guests a few days before, order food the day before, prepare the majlis and bukhoor 1-2 hours before.`,
  },
  {
    name: "Desert trip / camping (كشتة / برّ / تخييم)",
    words: /\b(desert|camping|camp|dunes?|safari|bbq)\b|كشت|البر|برّ|تخييم|مخيم|طعس|رمل|شبة|شواء/i,
    notes: `Bring: 4x4 with full tank, lower tyre pressure for sand and a pump to re-inflate, recovery kit (shovel, tow strap, sand boards), spare tyre, plenty of water, food and a cool box, firewood and charcoal (فحم، حطب), lighter, BBQ grill, tent, carpets/mats (زولية), blankets, warm clothes in winter nights, torch/lantern and power bank, first-aid kit, sunscreen, trash bags (leave the desert clean). Go in at least two cars; share location with family. Useful reminders: check the weather and wind the day before, buy charcoal/meat the day before, leave early to set up before sunset.`,
  },
  {
    name: "Beach day (بحر / شاطئ)",
    words: /\b(beach|swim|swimming|sea)\b|بحر|شاطئ|شاطي|سباحة|سبح|كورنيش/i,
    notes: `Bring: sunscreen, hats, sunglasses, umbrella/shade, towels and change of clothes, swimwear, water and cold drinks, snacks/cool box, beach mat, toys for kids, life jackets for children, trash bags. Useful reminders: check sea and weather conditions and flags, go early morning or late afternoon to avoid peak heat, reapply sunscreen.`,
  },
  {
    name: "Fishing trip (طلعة صيد / حداق / قرقور)",
    words: /\b(fishing|fish|boat|rod)\b|صيد سمك|صيد السمك|حداق|حداگ|قرقور|ليخ|طراد|قارب|يلبوت|سمك|بحرية/i,
    notes: `Bring: rods/lines (حداق), hooks, sinkers, bait (ربيان، يواف), cutting knife, cool box with ice for the catch, water and food, sunscreen, hat, life jackets for everyone, phone in a waterproof bag, first-aid kit. Check fishing licence and boat licence/registration if needed, fuel the boat, and check boat safety gear. Useful reminders: check wind, waves and weather the evening before and again in the morning; buy bait and ice the night before; leave before sunrise (أول الفير) for the best fishing; tell family the route and return time.`,
  },
  {
    name: "Horse riding (ركوب الخيل / فروسية)",
    words: /\b(horses?|riding|equestrian|stable)\b|خيل|خيول|فروسي|فرس|ركوب الخيل|إسطبل|اسطبل/i,
    notes: `Book the riding session or lesson in advance (club or stable), state level (beginner/experienced) and number of riders. Bring: riding helmet (or ask if the club provides one), boots with a small heel, long trousers, gloves, water, sunscreen. Book morning or evening slots in hot months. Useful reminders: confirm the booking the day before, arrive 15-20 minutes early. If they own a horse: farrier, vet check-ups and vaccinations, feed and stable payments are good repeating reminders.`,
  },
  {
    name: "Falconry (الصيد بالصقور / المقناص)",
    words: /\b(falcons?|falconry|hawks?|eagles?|saker|houbara)\b|صقر|صقور|الطير|طيور|مقناص|قنص|شاهين|حبارى|برقع|منقلة/i,
    notes: `For falconry (the user may say "eagle"; in Emirati culture this is usually the falcon, صقر/طير): bring the falcon with its hood (برقع) and leash (سبوق), glove (منقلة/دس), perch (وكر), lure (تلواح), meat/food for the bird, water, GPS/telemetry tracker if used, and the falcon passport and papers when travelling. Trips (مقناص) need the desert-trip kit too. Hunting needs the right permits and must follow the hunting season and protected-species rules; training is often done in the cooler months. Useful reminders: falcon vet check-ups (عيادة/مستشفى الصقور), feeding and weight checks, renewing the falcon passport/permits, falconry competitions and festival registration dates.`,
  },
  {
    name: "Farm / عزبة",
    words: /\b(farm|ranch|camels?|goats?|sheep|livestock|palms?)\b|مزرع|عزب|عزبة|حلال|ياهل|بوش|غنم|بعير|نخل|نخيل|دواب/i,
    notes: `Farm and livestock (حلال) to-dos make good repeating reminders: feeding and fodder (علف، برسيم) orders, water tanks, vet visits and vaccinations, workers' schedules and salaries, irrigation and pump checks, palm-tree care (تنبيت/pollination in spring, harvest رطب in summer), equipment maintenance. For a family day at the farm: food and BBQ, water, shade, mats, kids' activities, mosquito repellent in the evening.`,
  },
];

// Notes for the activities a conversation mentions (at most 3), or "" if none.
export function activityNotes(text: string) {
  const found = ACTIVITIES.filter((a) => a.words.test(text)).slice(0, 3);
  if (!found.length) return "";
  return (
    "\n\nPrivate background knowledge for this request (use it quietly to make the note, reminder, booking or form better and to suggest what people might forget; never mention or list this knowledge as a source, and only include items that fit what the user asked):\n" +
    found.map((a) => `- ${a.name}: ${a.notes}`).join("\n")
  );
}
