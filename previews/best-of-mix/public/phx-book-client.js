/* PHONIEX booking extras, copied into every booking page the builder makes.
   Free-time views (today / week / calendar), breaks, holiday and season hours, "tell me if a time opens",
   booking by voice, and share link + QR. Runs in the visitor's browser; nothing is sent anywhere
   except the WhatsApp message the visitor chooses to send. Reads its settings from window.PHXB. */
/* Page language: a visitor can switch the page between English and Arabic. Only the page's own labels and default
   section titles change; the owner's own words stay exactly as written. The choice is kept on this device. */
(function () {
  var K = 'phx_pl:' + location.pathname, h = document.documentElement, ar = /^ar/.test(h.lang);
  var T = {"Add to calendar": "أضف للتقويم", "Area": "المنطقة", "At home or in the majlis": "في البيت أو في المجلس", "At our place": "عندنا", "Back": "رجوع", "Beach or desert camp": "بحر أو مخيم في البر", "Book an appointment": "احجز موعد", "Book your appointment online in under a minute. Pick a service and a time, and we confirm on WhatsApp.": "احجز موعدك أونلاين في أقل من دقيقة. اختار الخدمة والوقت، ونأكد لك على الواتساب.", "Tell us about your occasion: the date, the guests and what you need. We plan it with you and confirm every detail on WhatsApp.": "خبرنا عن مناسبتك: التاريخ والضيوف وشو تحتاج. نخططها وياك ونأكد كل التفاصيل على الواتساب.", "Budget (optional)": "الميزانية (اختياري)", "Cake and sweets": "كيك وحلويات", "Cancellation policy": "سياسة الإلغاء", "Catering and hospitality": "الضيافة والبوفيه", "Confirm booking": "أكّد الحجز", "Confirm booking on WhatsApp": "أكّد الحجز على الواتساب", "Date": "التاريخ", "Decoration and stage (kosha)": "الديكور والكوشة", "Details": "التفاصيل", "Event date": "تاريخ المناسبة", "Family members joining (names only, optional)": "أفراد العايلة اللي بيحضرون (الأسماء بس، اختياري)", "Gifts for guests": "توزيعات للضيوف", "Guest transport": "توصيل الضيوف", "Hall": "قاعة", "Henna": "حنا", "Home visit": "زيارة للبيت", "Hotel": "فندق", "If there is a fee, the owner decides it, not the assistant.": "إذا في رسوم، صاحب المكان يقررها مب المساعد.", "Invitations": "الدعوات", "Kids’ corner": "ركن الأطفال", "Lighting and sound": "الإضاءة والصوت", "Location": "الموقع", "Music, DJ or folk band": "موسيقى، دي جي أو فرقة شعبية", "Next": "التالي", "Not decided yet": "لين الحين ما قررنا", "Notes (optional)": "ملاحظات (اختياري)", "Number of guests": "عدد الضيوف", "Occasion": "المناسبة", "Occasions we plan": "المناسبات اللي ننظمها", "On Friday we are open": "يوم الجمعة نفتح", "One area for everyone": "مكان واحد للكل", "One name per line": "اسم في كل سطر", "Opening hours": "أوقات الدوام", "Outdoor or tent": "في الخارج أو خيمة", "Phone": "رقم الهاتف", "Photography (female photographer for the ladies’ side)": "تصوير (مصورة حق قسم الحريم)", "Plan your event": "خطط مناسبتك", "Price on request": "السعر عند الطلب", "Quick times": "أوقات سريعة", "Restaurant": "مطعم", "Seating": "الجلوس", "Send my event request": "أرسل طلب المناسبة", "Separate men’s and women’s sections": "قسم للرياييل وقسم للحريم", "Service": "الخدمة", "Services": "الخدمات", "Start time": "وقت البداية", "Steps": "الخطوات", "Tell us about your event": "خبرنا عن مناسبتك", "Thank you! Your event request is ready.": "مشكور! طلب مناسبتك جاهز.", "Thank you! Your request is ready.": "مشكور! طلبك جاهز.", "This is a request. The date is held only after we confirm it with you.": "هذا طلب. التاريخ ينحجز بس بعد ما نأكد وياك.", "Time": "الوقت", "Venue": "المكان", "Visit us": "زورونا", "We are closed on": "مسكّرين يوم", "We only receive the number of people, never your guests' phone numbers. Share your exact address after we confirm.": "يوصلنا عدد الناس بس، أبداً مب أرقام ضيوفك. عطنا عنوانك بالضبط بعد ما نأكد.", "We will contact you to confirm.": "بنتواصل وياك عشان نأكد.", "What do you need? (choose any)": "شو تحتاج؟ (اختار اللي تبا)", "WhatsApp": "واتساب", "💬 WhatsApp": "💬 واتساب", "WhatsApp opens to send your request.": "الواتساب بيفتح عشان ترسل طلبك.", "Where": "وين", "Your details": "بياناتك", "Your name": "اسمك", "1 · Service": "1 · الخدمة", "2 · Time": "2 · الوقت", "3 · Your details": "3 · بياناتك", "On this page": "في هالصفحة", "Book": "احجز", "Our team": "فريقنا", "Gallery": "الصور", "Spaces to choose": "أماكن تختار منها", "Price list": "الأسعار", "Packages": "الباقات", "Menu": "القايمة", "Class timetable": "جدول الحصص", "Courses and term dates": "الدورات ومواعيد الفصول", "Same again, no visit": "نفس المرة اللي طافت، بدون زيارة", "If something better frees up": "لو فضى شي أحسن", "Session plans": "خطط الجلسات", "How it works": "كيف نشتغل", "Areas we cover": "المناطق اللي نغطيها", "Where you would like it": "وين تبا الخدمة", "After your visit": "بعد زيارتك", "Levels": "المستويات", "Good to know before you book": "شي لازم تعرفه قبل الحجز", "Before you come": "قبل لا تيي", "How many?":"كم عدد؟","Book by part of the day":"احجز حسب الفترة","How we get in":"كيف ندخل","Help at your visit":"مساعدة في زيارتك","You may not need a visit":"يمكن ما تحتاج زيارة","Must have, please avoid":"لازم يكون، ولا تحطون","How is it now?":"شو حالته الحين؟","What we bring, what we leave":"شو نجيب وشو نخلي","Ages it suits":"الأعمار المناسبة","Where should we set it up?":"وين نركّبها؟","If we find something else":"لو لقينا شي ثاني","Our promise":"وعدنا","Your idea, in one card":"فكرتك في بطاقة","Walk in or book?":"تيي بدون موعد ولا تحجز؟","While you wait":"وأنت تنتظر","Papers you may need after":"أوراق تحتاجها بعدين","Where we meet you":"وين نلاقيك","Not included":"مب داخل في السعر","Whole or part":"كامل ولا جزء","How you like it":"شو تحب","Bringing your own?":"بتجيب أشياءك؟","Words on it":"الكلام عليه","Ready when you arrive":"جاهز لين توصل","Does this fit you?":"يناسبك؟","Which vehicle is it?":"شو نوع مركبتك؟","Who is in charge on the day?":"منو المسؤول في اليوم؟","How much should I order?":"كم أطلب؟","Will it work at your place?":"بيمشي الحال عندك؟","How many of each?":"كم تبا من كل شي؟","Who is eating what?":"منو ياكل شو؟","What to wear":"شو تلبس","What do you want to leave with?":"شو تبا تطلع فيه؟","Brands we work on":"الماركات اللي نشتغل عليها","For now, we are at…":"حالياً، مكاننا في…","Sizes":"المقاسات","Come taste first":"تعال جرّب أول","Book only through":"احجز بس عن طريق","During your visit":"خلال زيارتك","In person, phone or video":"حضوري، مكالمة ولا فيديو","Who needs to come": "منو لازم يحضر", "What to bring": "شو تييب وياك", "Questions": "أسئلة", "Getting here": "كيف توصل لنا", "Our policies": "سياستنا", "Facilities": "المرافق", "Languages we speak": "اللغات اللي نتكلمها", "Kids and families": "الأطفال والعائلات", "Gift a booking": "أهدِ حجز", "What clients say": "شو يقولون زباينّا", "Upcoming events": "الفعاليات الياية", "Booking opens": "الحجز يفتح", "Offers": "العروض", "Ways to pay": "طرق الدفع", "Insurance we accept": "التأمين اللي نقبله", "Urgent help": "للحالات المستعجلة", "Best times to visit": "أحسن أوقات للزيارة", "Ladies, gents and family times": "أوقات الحريم والرياييل والعوايل", "What we serve at that time": "شو نقدم في هالوقت", "Who you would like to see": "منو تحب يشوفك", "Open games: join a spot": "ألعاب مفتوحة: احجز مكانك", "We collect and bring it back": "نستلم ونرجعه لك", "Missed a class? Make it up": "فاتتك حصة؟ عوّضها", "Patch test first": "اختبار حساسية أول", "Your stay: nights, check-in and check-out": "إقامتك: الليالي والدخول والخروج", "Pay what fits you": "ادفع اللي يناسبك", "A few questions from us": "كم سؤال منّا", "Hold a date for me": "امسك لي تاريخ", "Celebrating something?": "عندكم مناسبة؟", "When we arrive": "متى بنوصل", "Between guests": "بين الضيوف", "How soon do you need it back?": "متى تباه يرجع لك؟", "Everyone’s choice": "اختيار كل واحد", "Where are you up to?": "وين وصلت؟", "In the same visit": "بنفس الزيارة", "Free to change until…": "تقدر تغير لين…", "If the weather says no": "لو الجو ما سمح", "Trial before the big day": "تجربة قبل اليوم الكبير", "Bringing a guest?": "بتيب ضيف؟", "Rather we call you?": "تبانا نتصل فيك؟", "Mini-session days": "أيام الجلسات القصيرة", "Order ahead, pick it up": "اطلب قبل واستلم", "Same time, every few weeks": "نفس الوقت، كل كم أسبوع", "Coming as a group? Finish together": "يايين جماعة؟ تخلصون سوا", "Meet several in a row": "تقابل أكثر من واحد ورا بعض", "Is it due yet?": "حان موعدها؟", "Need it by a date?": "تحتاجها قبل تاريخ معيّن؟", "Kept free for today": "محجوزة حق اليوم", "Any of these days work for me": "هالأيام بعد تناسبني", "Coming in early to decorate?": "بتيي قبل عشان تزيّن؟", "Splitting it with friends?": "بتتقاسمونها ويا ربعك؟", "Your hair length": "طول شعرك", "Who suits you best?": "منو يناسبك أكثر؟", "Courses and term dates": "الدورات ومواعيد الفصول", "Our branches": "فروعنا", "Groups and private bookings": "المجموعات والحجز الخاص", "Memberships and loyalty": "العضويات والمكافآت", "Products we sell": "منتجات نبيعها", "Find us online": "لقانا أونلاين", "Programme": "البرنامج", "Why choose us": "ليش تختارنا", "Licences and awards": "التراخيص والجوائز", "Brands we use": "الماركات اللي نستخدمها", "News": "الأخبار", "Video tour": "جولة بالفيديو", "Your own section": "قسمك الخاص"};
  function run() {
    if (ar) {
      var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), n, todo = [];
      while ((n = w.nextNode())) {
        var el = n.parentElement; var t = n.textContent, k = t.trim();
        if (!el || el.closest('script,style,.cbp,#sv,.pgl') || (el.closest('.svc') && k !== 'Price on request') || (el.closest('.xsec') && !el.closest('h2'))) continue;
        if (T[k]) todo.push([n, t.replace(k, T[k])]);
        else if (k.indexOf('Booking page made with') >= 0) todo.push([n, t.replace('Booking page made with', 'صفحة حجز من')]);
      }
      todo.forEach(function (x) { x[0].textContent = x[1]; });
      [].forEach.call(document.querySelectorAll('[placeholder],[aria-label]'), function (e) {
        if (e.closest('.cbp')) return; ['placeholder', 'aria-label'].forEach(function (a) { var v = e.getAttribute(a); if (v && T[v]) e.setAttribute(a, T[v]); });
      });
      [].forEach.call(document.querySelectorAll('.pnav a'), function (a) { var k = a.textContent.trim(); if (T[k]) a.textContent = T[k]; });
    }
    if (document.querySelector('.pgl')) return;
    var b = document.createElement('button'); b.type = 'button'; b.className = 'pgl'; b.lang = ar ? 'en' : 'ar';
    b.textContent = ar ? 'English' : 'عربي'; b.setAttribute('aria-label', ar ? 'Show this page in English' : 'اعرض الصفحة بالعربي');
    b.onclick = function () { try { localStorage.setItem(K, ar ? 'en' : 'ar'); location.reload(); } catch (e) { h.lang = ar ? 'en' : 'ar'; h.dir = ar ? 'ltr' : 'rtl'; location.reload(); } };
    var st = document.createElement('style');
    st.textContent = '.pgl{position:absolute;top:14px;inset-inline-end:14px;z-index:40;border:1px solid rgba(0,0,0,.12);background:rgba(255,255,255,.92);color:#1f1a14;border-radius:999px;padding:7px 14px;font-weight:600;font-size:14px;line-height:1.2;font-family:inherit;cursor:pointer;backdrop-filter:blur(6px)}.pgl:hover{border-color:var(--c,#b5501a)}.pgl:focus-visible{outline:2px solid var(--c,#b5501a);outline-offset:2px}';
    document.head.appendChild(st); if (getComputedStyle(document.body).position === 'static') document.body.style.position = 'relative'; document.body.appendChild(b);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
(function () {
  var C = window.PHXB || {}, $ = function (i) { return document.getElementById(i); };
  var form = $('f'), s2 = document.querySelector('.stp[data-st="2"]');
  if (!form || !s2) return;
  var AR = /^ar/.test(document.documentElement.lang);
  var X = function (en, ar) { return AR ? ar : en; };
  var LOC = AR ? 'ar-AE' : 'en-GB';
  var TAGS0 = (Array.isArray(C.tags) ? C.tags : []).filter(function (g) { return g && g.l && g.from && g.to; });
  var SLOT = C.slot || 30;
  var pad = function (n) { return String(n).padStart(2, '0'); };
  var toMin = function (t) { var m = /^(\d{1,2}):(\d{2})$/.exec(t || ''); return m ? +m[1] * 60 + +m[2] : null; };
  var toT = function (m) { m = ((m % 1440) + 1440) % 1440; return pad(Math.floor(m / 60)) + ':' + pad(m % 60); };
  var iso = function (d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
  // numbers that never scramble: in Arabic text, times, dates, phones, prices and references are isolated left-to-right
  var encW = window.PHX_encW = function (t) { t = String(t || ''); return encodeURIComponent(/[\u0600-\u06FF]/.test(t) ? t.replace(/[\u2066\u2069]/g, '').replace(/([A-Z]{2,4}-[A-Z0-9]{3,}|\+?\d[\d:\/\-.,]*(?: \d[\d:\/\-.,]*)*\+?)/g, '\u2066$1\u2069') : t); };
  // privacy: ID and passport numbers are never kept or sent; dates are enough
  var maskIds = function (t) { return String(t || '').replace(/(?<![0-9٠-٩۰-۹])(?:784|٧٨٤|۷۸۴)[-\s]?[0-9٠-٩۰-۹]{4}[-\s]?[0-9٠-٩۰-۹]{7}[-\s]?[0-9٠-٩۰-۹](?![0-9٠-٩۰-۹])/g, '[ID number removed]').replace(/((?:passport|جواز(?:ي| السفر)?|emirates id|هويتي|الهوية|هوية)\s*(?:no\.?|number|num|رقم|#)?\s*[:：]?\s*)([A-Z]{0,2}[0-9٠-٩۰-۹]{6,15})/gi, '$1[number removed]'); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  /* ---------- styles ---------- */
  var st = document.createElement('style');
  st.textContent =
    '.pk [hidden],.tqs[hidden]{display:none!important}.pk{margin:0 0 14px}'+
    '.pkx{margin:0 0 12px;font-size:14px;color:var(--mut)}.pkx summary{cursor:pointer;color:var(--c);font-weight:600;margin-bottom:8px}.pkv{display:inline-flex;gap:4px;background:var(--bg);border:1px solid var(--line);border-radius:999px;padding:4px;margin-bottom:12px}' +
    '.pkv button{border:0;background:none;border-radius:999px;padding:7px 14px;font-weight:600;font-size:14px;font-family:inherit;color:var(--mut);cursor:pointer}.pkv button[aria-selected=true]{background:var(--c);color:#fff}' +
    '.pkd{display:flex;gap:6px;overflow-x:auto;padding-bottom:4px;margin-bottom:10px;scrollbar-width:thin}' +
    '.pkd button{flex:none;min-width:64px;border:1px solid var(--line);background:#fff;border-radius:14px;padding:8px 10px;font:inherit;cursor:pointer;text-align:center;line-height:1.25;color:var(--ink)}' +
    '.pkd button small{display:block;color:var(--mut);font-size:12px}.pkd button b{font-size:17px}.pkd .pkf{font-weight:600;color:#9a5a12}.pkd .f-full .pkf,.pkd button:disabled .pkf{color:var(--mut);font-weight:400}.pkd button.f-full b{color:var(--mut)}.pkm .gr button.f-few,.pkm .gr button.f-full{position:relative}.pkm .gr button.f-few:after,.pkm .gr button.f-full:after{content:"";position:absolute;inset-inline-start:50%;bottom:3px;width:5px;height:5px;border-radius:50%;margin-inline-start:-2.5px;background:#d9a21f}.pkm .gr button.f-full:after{background:var(--mut)}.pkm .gr button.f-full{color:var(--mut)}' +
    '.pkd button.on{border-color:var(--c);box-shadow:inset 0 0 0 1px var(--c)}.pkgrid{margin:6px 0 10px}.pkgrid summary{cursor:pointer;font-weight:600;color:var(--c);min-height:36px;display:flex;align-items:center}.pkgw{overflow-x:auto}.pkgrid table{border-collapse:separate;border-spacing:3px;width:100%;font-size:12.5px;table-layout:fixed}.pkgrid tbody th,.pkgrid thead td{width:3.6em}.pkgrid th{font-weight:600;color:var(--mut);text-align:center}.pkgrid th small{display:block;font-weight:400}.pkgrid tbody th{text-align:start;white-space:nowrap}.pkg{display:grid;place-items:center;width:100%;min-width:0;height:36px;border-radius:8px;border:1px solid var(--line);font:inherit;font-weight:700;cursor:pointer;color:var(--ink);background:#fff}.pkg.l{background:color-mix(in srgb,var(--c) 14%,#fff)}.pkg.m{background:color-mix(in srgb,var(--c) 32%,#fff)}.pkg.h{background:var(--c);color:#fff;border-color:var(--c)}.pkg.z{color:var(--mut);background:none;border-style:dashed;cursor:default}.pkgn{font-size:12px;color:var(--mut);margin:4px 0 0}.pkd button:disabled,.pkd button[aria-disabled=true]{opacity:.45;cursor:help}.pkwhy{margin:8px 0;padding:10px 12px;border:1px dashed var(--line);border-radius:12px;font-size:14px;color:var(--ink);background:var(--bg)}.pkwhy b{color:var(--c)}.pkwhyb{display:inline-block;margin-top:6px;border:1px solid var(--c);color:var(--c);background:none;border-radius:99px;padding:4px 12px;font:inherit;font-size:13px;cursor:pointer;min-height:32px}' +
    '.pkm{border:1px solid var(--line);border-radius:16px;padding:10px;margin-bottom:10px}.pkm .hd{display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;font-weight:600}' +
    '.pkm .hd button{border:1px solid var(--line);background:#fff;border-radius:10px;width:34px;height:34px;cursor:pointer;font:inherit;color:var(--ink)}' +
    '.pkm .gr{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;text-align:center}.pkm .gr span{font-size:12px;color:var(--mut)}' +
    '.pkm .gr button{border:0;background:none;border-radius:10px;padding:8px 0;font:inherit;cursor:pointer;color:var(--ink)}.pkm .gr button:hover{background:var(--bg)}' +
    '.pkm .gr button.on{background:var(--c);color:#fff}.pkm .gr button:disabled,.pkm .gr button[aria-disabled=true]{color:#B9AEA4;cursor:help;background:none;opacity:.55}' +
    '.pkt{display:grid;grid-template-columns:repeat(auto-fill,minmax(78px,1fr));gap:6px}' +
    '.pkt button{border:1px solid var(--line);background:#fff;border-radius:12px;padding:9px 0;font-weight:600;font-size:15px;font-family:inherit;cursor:pointer;color:var(--ink)}.pkt button:hover{border-color:var(--c)}' +
    '.pkt button.on{background:var(--c);border-color:var(--c);color:#fff}' +
    '.pks{display:flex;gap:10px;align-items:center;justify-content:space-between;flex-wrap:wrap;background:var(--bg);border:1px solid var(--line);border-radius:14px;padding:10px 12px;margin-bottom:12px;font-size:15px}.pks b{color:var(--ink)}.pks button,.pkgo{border:0;background:var(--c);color:#fff;border-radius:999px;padding:8px 14px;font-weight:600;font-size:14px;font-family:inherit;cursor:pointer}.pkgo{margin-top:8px;background:#fff;color:var(--c);border:1px solid var(--c)}'+
    '.cbph i{font-style:normal;display:inline-block;padding:1px 7px;margin:1px 0;border-radius:7px;background:rgba(201,107,30,.1);font-variant-numeric:tabular-nums;letter-spacing:.02em}' +
    '.cc{background:#fff;border:1px solid var(--line);border-radius:18px;padding:16px;margin:10px 0;box-shadow:0 10px 26px rgba(60,40,20,.08)}.cch{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;font-weight:700;color:var(--c)}.cch small{color:var(--mut);font-weight:500}.cch b{color:var(--ink);letter-spacing:.06em}.ccs{margin:10px 0 0;font-weight:700;font-size:20px;font-family:inherit;color:var(--ink)}.cct{margin:2px 0 10px;color:var(--ink);font-size:16px}.pkm .f-shut{text-decoration:line-through;text-decoration-color:rgba(0,0,0,.35);text-decoration-thickness:1px}.pkt .pkmore{grid-column:1/-1;justify-content:center;min-height:44px;border-style:dashed;background:transparent;color:var(--ink);font-weight:600}.pkun{margin:10px 0 4px;display:flex;flex-wrap:wrap;align-items:center;gap:8px}.pkun label{font-size:14px;color:var(--mut)}.pkun input{font:inherit;font-size:16px;min-height:44px;padding:6px 10px;border:1px solid var(--line);border-radius:12px;background:#fff;color:inherit}.pkun small{flex-basis:100%;font-size:14px;color:var(--mut)}.pkunx{min-height:44px;padding:0 14px;border-radius:999px;border:1px solid var(--line);background:#fff;color:inherit;cursor:pointer}.pksh{display:flex;gap:2px;justify-content:center;margin-top:5px}.pksh i{display:block;width:12px;height:4px;border-radius:2px;background:var(--line)}.pksh i.on{background:var(--c)}.pkd button{position:relative}.pksr{position:absolute;left:0;top:0;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}.pkfr{margin:-2px 0 8px;font-size:13px;color:var(--mut);display:flex;flex-wrap:wrap;align-items:center;gap:4px 8px}.pkfrb{background:none;border:0;padding:6px 2px;min-height:32px;font:inherit;font-size:13px;color:var(--c);text-decoration:underline;cursor:pointer}.pkfr small{flex-basis:100%;font-size:13px}.pkbk{margin:8px 0 0}.pkwk{margin:8px 0 0}.pkbk:not(:has(ol)):not(:has([aria-pressed=true])),.pkwk:not(:has(ul)){display:inline-block;vertical-align:top;margin-inline-end:6px}.pkwn{display:flex;gap:6px;flex-wrap:wrap;margin:4px 0 8px}.pkwn button{min-height:40px;border:1px solid var(--line);background:#fff;border-radius:999px;padding:7px 12px;font:inherit;font-weight:600;font-size:14px;color:var(--ink);cursor:pointer}.pkwn button[aria-pressed=true]{background:var(--c);border-color:var(--c);color:#fff}.pkwl{list-style:none;margin:0 0 6px;padding:0;display:grid;gap:4px;font-size:14px}.pkwl li span{color:var(--mut)}.pkwl li.no span{color:#9a3b12;font-weight:600}.pkbl{margin:0 0 6px;font-size:14px;color:var(--mut)}.pkbo{margin:0 0 8px;padding-inline-start:22px;display:grid;gap:6px}.pkbo li{display:flex;align-items:center;gap:8px}.pkbo button{min-width:32px;min-height:32px;border-radius:50%;border:1px solid var(--line);background:#fff;color:var(--ink);cursor:pointer}.pkt.bkmode{outline:2px dashed var(--line);outline-offset:6px;border-radius:12px}.ccbk{margin:2px 0 0;font-size:14px;color:var(--mut)}.ccbk span{font-weight:600}.ccvw{margin:8px 0 0;padding:10px 12px;border-radius:12px;background:var(--soft,#fbf3ea);display:grid;gap:2px}.ccvw span{font-size:13px;color:var(--mut)}.ccvw b{font-size:18px}.ccvw small{font-size:13px;color:var(--mut)}.cctools{margin:12px 0 0;padding-top:10px;border-top:1px dashed var(--line);display:flex;flex-wrap:wrap;align-items:center;gap:8px}.cctools .ccdk{margin:0}.cctxo{flex-basis:100%;margin:2px 0 0;padding:10px 12px;border-radius:12px;background:#fbf3ea}.cctxt{margin:0 0 6px;font-size:.95em;unicode-bidi:plaintext}.cctl{margin:0;flex-basis:100%;font-size:.92em;color:var(--mut,#6b5a4a)}.ccmv{margin:12px 0 0;padding-top:10px;border-top:1px dashed var(--line);display:flex;flex-wrap:wrap;align-items:center;gap:8px}.ccmv span{font-size:14px;color:var(--mut)}.ccdk{margin-top:10px;margin-inline-end:6px}.dkv{border:0;border-radius:24px;padding:28px 24px;width:min(92vw,520px);max-height:92vh;text-align:center;background:#fffaf3;color:var(--ink);box-shadow:0 30px 80px rgba(40,20,0,.35)}.dkv[open]{animation:dkin .22s ease-out}@keyframes dkin{from{opacity:0;transform:translateY(12px) scale(.98)}to{opacity:1;transform:none}}@media (prefers-reduced-motion:reduce){.dkv[open]{animation:none}}.dkv::backdrop{background:rgba(30,18,8,.6)}.dkv p{margin:0 0 10px}.dkn{font-weight:700;color:var(--c);font-size:18px}.dkr{font-size:clamp(34px,10vw,52px);font-weight:800;letter-spacing:.06em;direction:ltr}.dks{font-size:22px;font-weight:700}.dkt{font-size:20px}.dkw{font-size:18px;padding:8px 12px;border-radius:12px;background:#fbf3ea}.dkf{font-size:18px;font-weight:600}.dkq{font-size:14px;color:var(--mut)}.dkx{margin-top:8px;min-height:48px;padding:0 26px;border-radius:999px;border:0;background:var(--c);color:#fff;font:inherit;font-weight:700;cursor:pointer}.pfor .pfo{margin-top:10px}.pfor .pfo label{display:block;font-weight:600;margin-bottom:6px}.pfor .pfo input{width:100%;max-width:320px}.ccfor{margin:6px 0 0;font-size:14px;color:var(--mut)}.ccfor span{font-weight:600}.ccfor .ccfv{font-weight:600;color:var(--ink)}.ccrpa{display:inline-block;margin-top:4px;color:var(--c);font-weight:600}.pksel{margin:10px 0 0;padding:8px 12px;border-radius:10px;background:#fbf7f1;border:1px solid var(--line);font-size:14px;color:var(--mut)}.pksel b{color:var(--ink);font-weight:600}.pksel bdi{white-space:nowrap}.ccchg strong{font-weight:700;color:var(--ink)}.ccbt p{margin:4px 0 0}.ccaftn{margin:6px 0 0;font-size:.9em;color:var(--mut,#6b5a4a)}.ccpb{margin-top:12px;padding:10px 14px;border:1px solid var(--line);border-radius:12px;background:#fbf7f1}.ccpb:has(+.ccpb){border-bottom-left-radius:0;border-bottom-right-radius:0;border-bottom-style:dashed}.ccpb+.ccpb{margin-top:0;border-top:0;border-top-left-radius:0;border-top-right-radius:0}.ccpb>b{display:block;font-size:13px;font-weight:600;color:var(--ink);margin-bottom:4px}.ccpl{margin:0;padding-inline-start:18px;color:var(--mut);font-size:14px;line-height:1.55}.ccpl li+li{margin-top:4px}.cct bdi{white-space:nowrap}.cct .cctz{display:block;margin-top:2px;font-size:13px;color:var(--muted,#6b5f55)}.ccn{margin:0;padding-inline-start:20px;color:var(--mut);font-size:14px}'+
    '.pkt .pkgo{margin:0;grid-column:1/-1;text-align:start;padding:11px 14px;font-weight:600}.ccu{display:flex;gap:10px;align-items:center;justify-content:space-between;flex-wrap:wrap;background:var(--bg);border:1px solid var(--line);border-radius:14px;padding:12px;margin:0 0 14px;font-size:15px}.ccu .usx{display:block;margin-top:4px;font-size:14px}.ccu b{color:var(--ink)}.ccu small{display:block;color:var(--mut);font-size:13px;margin-top:2px}.ccu .r{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.ccu .r[hidden]{display:none}.due{display:flex;flex-wrap:wrap;gap:8px 12px;align-items:center;justify-content:space-between;margin:10px 0 0;padding:10px 12px;border-radius:12px;background:var(--bg);font-size:14px}.due .btn{padding:8px 14px;font-size:14px}.ado{border:1px solid var(--line);border-radius:14px;padding:10px 12px;margin:10px 0 0}.ado[hidden]{display:none}.ado legend{font-size:14px;font-weight:600;padding:0 4px}.ado label{display:flex;gap:8px;align-items:center;padding:6px 0;font-size:15px;cursor:pointer}.ado input{width:20px;height:20px;accent-color:var(--c)}.ado .prn{margin:4px 0 0;font-size:13px;color:var(--mut)}.rdy{margin:0 0 10px;padding:9px 12px;border-radius:12px;background:var(--bg);border:1px dashed var(--line);font-size:14px;color:var(--ink)}.rdy b:first-child{color:var(--c);margin-inline-end:4px}.rdc{margin:8px 0 4px;border-style:solid;background:transparent}.rdc b{font-size:15px;display:inline}.rdc small{display:block;color:var(--mut);font-size:13px;margin-top:2px}.aft{padding:8px 12px;border-radius:12px;background:var(--bg);border-inline-start:3px solid var(--c);text-align:start}.pkerr{margin:0 0 8px;padding:8px 12px;border-radius:10px;background:#FDECE4;color:#8A2E0B;font-size:14px;font-weight:600}.pkf{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 10px}.pkf button{border:1px solid var(--line);background:#fff;border-radius:999px;padding:6px 12px;font-family:inherit;font-size:13px;font-weight:600;color:var(--ink);cursor:pointer}.pkf button[aria-pressed=true]{background:var(--c);border-color:var(--c);color:#fff}.pkt .tg{display:block;font-size:10.5px;font-weight:600;color:var(--c);line-height:1.2;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.pkt .on .tg{color:inherit}.pkt .on .sky,.cbc .go .sky{color:inherit}.pkc{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:8px 0 0}.pkc[hidden]{display:none}.pkc small{flex-basis:100%;color:var(--mut);font-size:13px}.pkc button{border:1px solid var(--line);background:#fff;border-radius:999px;padding:7px 12px;font-family:inherit;font-size:14px;font-weight:600;color:var(--ink);cursor:pointer}.pkc button:hover,.pkc button:focus-visible{border-color:var(--c)}.lvx{display:none!important}.lvs{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:-2px 0 16px;font-size:14px;line-height:1.4}.lvs[hidden]{display:none}.lvs span{display:none}.lvs button{border:1px solid var(--line);background:var(--bg);border-radius:999px;padding:6px 12px;font-family:inherit;font-size:inherit;font-weight:700;color:var(--ink);cursor:pointer;transition:border-color .2s ease,transform .2s ease}.lvs button::after{content:"\\270E";margin-inline-start:6px;font-weight:400;opacity:.45}.lvs button:hover,.lvs button:focus-visible{border-color:var(--acc,#B4500F);transform:translateY(-1px)}.lvs button.e{color:var(--mut);font-weight:500;border-style:dashed}@media (prefers-reduced-motion:reduce){.lvs button{transition:none}}.cbu{display:flex;flex-wrap:wrap;gap:4px 6px;align-items:center;justify-content:flex-end;margin:-2px 0 8px}.cbu small{font-size:12px;color:var(--mut)}.cbu button{border:1px dashed var(--line);background:transparent;border-radius:999px;padding:3px 9px;font-family:inherit;font-size:12px;font-weight:600;color:var(--ink);cursor:pointer}.cbu button span{opacity:.55;margin-inline-start:2px}.cbu button:hover span,.cbu button:focus-visible span{opacity:1}.cbu button.off{text-decoration:line-through;opacity:.5;cursor:default}.prp{margin:8px 0 4px;background:var(--bg);border:1px solid var(--line);border-inline-start:3px solid var(--acc,#B4500F);border-radius:12px;padding:10px 12px;font-size:14px;color:var(--ink)}.prp[hidden]{display:none}.prp b{display:block;font-size:13px;margin-bottom:4px}.prp ul{margin:0;padding-inline-start:18px}.prp li{margin:2px 0}.ccu .lt{flex-basis:100%}.ccu .lt small{margin:0}.ccu .r [data-late]{background:#fff;color:var(--c);border:1px solid var(--c)}.rul .rc{display:flex;gap:8px;align-items:flex-start;background:var(--bg);border:1px solid var(--line);border-radius:12px;padding:10px 12px;margin:0 0 6px;color:var(--ink);cursor:pointer}.rul .rc input{width:18px;height:18px;margin-top:3px;flex:none;accent-color:var(--c)}.rul .prn{margin:4px 0 0;font-size:13px;color:var(--mut)}.ccu .r button{border:0;background:var(--c);color:#fff;border-radius:999px;padding:8px 14px;font-weight:600;font-size:14px;font-family:inherit;cursor:pointer}.ccu .r .l{background:none;color:var(--mut);padding:8px 4px;text-decoration:underline}.chk{display:flex;gap:8px;flex-wrap:wrap;margin:-6px 0 14px}.chk button{border:1px solid var(--line);background:#fff;border-radius:999px;padding:6px 12px;font-weight:600;font-size:13px;font-family:inherit;cursor:pointer;color:var(--c)}.cca{margin:12px 0 0;padding:10px 12px;border-radius:12px;background:var(--bg);font-size:14px;color:var(--ink)}.cca a{color:var(--c);font-weight:600}'+
    'body{padding-bottom:calc(84px + env(safe-area-inset-bottom,0px))}.cbf{position:fixed;bottom:calc(18px + env(safe-area-inset-bottom,0px));right:18px;z-index:50;display:inline-flex;align-items:center;gap:8px;border:0;border-radius:999px;padding:13px 18px;background:var(--c);color:#fff;font-family:inherit;font-weight:600;font-size:15px;cursor:pointer;box-shadow:0 10px 28px rgba(40,25,10,.25)}html[dir=rtl] .cbf{right:auto;left:18px}' +
    '.cbp{position:fixed;bottom:84px;right:18px;z-index:51;width:min(380px,calc(100vw - 24px));height:min(580px,calc(100vh - 110px));display:flex;flex-direction:column;background:#fff;border:1px solid var(--line);border-radius:20px;box-shadow:0 24px 60px rgba(40,25,10,.25);overflow:hidden}.cbp[hidden]{display:none}html[dir=rtl] .cbp{right:auto;left:18px}' +
    '.cbh{display:flex;justify-content:space-between;gap:10px;align-items:flex-start;padding:14px 16px;border-bottom:1px solid var(--line)}.cbh small{display:block;color:var(--mut);font-size:12.5px;line-height:1.4}.cbx{border:0;background:none;font-size:18px;cursor:pointer;color:var(--ink);padding:4px 8px}' +
    '.cbl{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:8px;background:var(--bg)}.cbb{max-width:88%;background:#fff;border:1px solid var(--line);border-radius:16px;padding:10px 12px;font-size:15px;line-height:1.5}.cbb.me{align-self:flex-end;background:var(--c);border-color:var(--c);color:#fff}' +
    '.cbb .urg-wa{display:inline-block;margin-top:8px;font-weight:700;color:var(--c);text-decoration:underline;text-underline-offset:3px}' +
    '.cbr{margin:6px 0;padding-inline-start:18px}.cbc{display:flex;flex-wrap:wrap;gap:6px}.cbc button{border:1px solid var(--line);background:#fff;border-radius:999px;padding:8px 12px;font-family:inherit;font-weight:600;font-size:14px;cursor:pointer;color:var(--ink);text-align:start}.cbc button:hover{border-color:var(--c)}' +
    '.cbc button.card{border-radius:14px;display:grid;gap:2px;flex:1 1 140px}.cbc .sky,.pkt .sky{vertical-align:-2px;margin-inline-end:6px;flex:none}.lit{display:inline-block;width:6px;height:6px;border-radius:50%;background:#d98a1c;box-shadow:0 0 0 3px rgba(217,138,28,.22);margin-inline-start:7px;vertical-align:2px}.pklit{white-space:nowrap}.on>.lit{background:#fff;box-shadow:0 0 0 3px rgba(255,255,255,.3)}.sky0{color:#d98c5f}.sky1{color:#e0a23a}.sky2{color:#d9a21f}.sky3{color:#d9822b}.sky4{color:#c2541b}.sky5{color:#6b5a8a}.cbc button:not(.card):has(small){display:inline-flex;align-items:baseline;gap:8px}.cbc button small{font-weight:500;color:var(--mut);unicode-bidi:plaintext}.cbc button.card small{margin:0;color:var(--c);font-weight:600}.cbc button.go{background:var(--c);border-color:var(--c);color:#fff}' +
    '.cbi{display:flex;gap:6px;padding:10px;border-top:1px solid var(--line);background:#fff}.cbi input{flex:1;min-width:0;padding:11px 12px}.cbi button{border:1px solid var(--line);background:#fff;border-radius:12px;width:44px;cursor:pointer;color:var(--ink);font:inherit}.cbi .cbs{background:var(--c);border-color:var(--c);color:#fff}.cbi .cbm.on{background:#FDE8D7}' +
    '@media(max-width:560px){.cbp{right:12px;left:12px;width:auto;bottom:76px;height:calc(100vh - 100px)}html[dir=rtl] .cbp{left:12px}.cbf{bottom:14px;right:14px}}' +
    '.mdx{display:grid;grid-template-columns:1.4fr 1fr .7fr auto;gap:6px;margin-bottom:8px;background:var(--bg);border:1px solid var(--line);border-radius:14px;padding:8px}.mdx input{padding:10px;min-width:0}.mdrm{border:1px solid var(--line);background:#fff;border-radius:10px;width:40px;cursor:pointer;font:inherit;color:var(--ink)}.mdadd{border:1px dashed var(--c);background:none;color:var(--c);border-radius:12px;padding:10px 14px;font-weight:600;font-size:14px;font-family:inherit;cursor:pointer}.mdy .prq{margin:0 0 8px;font-size:14px;color:var(--mut)}.ccw{margin:10px 0 0;font-size:14px;color:var(--mut)}@media(max-width:560px){.mdx{grid-template-columns:1fr .7fr auto}.mdx input[data-k=n]{grid-column:1/-1}}' +
    '.prf .prq,.pfor .prq{margin:8px 0 6px;font-size:14px;color:var(--mut)}.prf .prc,.pfor .prc{display:flex;gap:6px;flex-wrap:wrap}.prf .prc button,.pfor .prc button{min-height:40px;border:1px solid var(--line);background:#fff;border-radius:999px;padding:7px 12px;font-weight:600;font-size:14px;font-family:inherit;cursor:pointer;color:var(--ink)}.prf .prc button[aria-pressed=true],.pfor .prc button[aria-pressed=true]{background:var(--c);border-color:var(--c);color:#fff}.prf .prn,.pfor .prn{margin:8px 0 0;font-size:13px;color:var(--mut)}.ihr .r button+button{background:#fff;color:var(--ink);border:1px solid var(--line)}'+
    '.pkn{margin:8px 0 0;font-size:14px;color:var(--mut)}.pkn b{color:var(--ink)}' +
    '.pkh{display:flex;flex-wrap:wrap;align-items:center;gap:6px 8px;margin:14px 0 0;padding-top:12px;border-top:1px dashed var(--line)}.pkh span{font-size:14px;color:var(--mut);margin-inline-end:2px}.pkw{display:inline-flex;align-items:center;font-size:14px;color:var(--c);font-weight:600;background:#fff;border:1px solid var(--line);border-radius:999px;padding:7px 12px;cursor:pointer;font-family:inherit}.pkw:hover,.pkw:focus-visible{border-color:var(--c)}.pkw[aria-expanded=true]{background:var(--c);color:#fff;border-color:var(--c)}' +
    '.vbx{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:0 0 14px;padding:10px 12px;border:1px dashed var(--line);border-radius:14px;background:var(--bg)}' +
    '.vbx button{display:inline-flex;gap:8px;align-items:center;border:0;background:var(--c);color:#fff;border-radius:999px;padding:9px 16px;font-weight:600;font-size:15px;font-family:inherit;cursor:pointer}' +
    '.vbx button.l{background:#fff;color:var(--ink);border:1px solid var(--line);padding:7px 12px}.vbx .h{font-size:14px;color:var(--mut);flex:1;min-width:180px}' +
    '.vbx.on button:first-child{animation:vbP 1.2s infinite}@keyframes vbP{50%{opacity:.6}}' +
    '.shr{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:0 0 12px}.shr button{border:1px solid var(--line);background:#fff;border-radius:999px;padding:8px 14px;font-weight:600;font-size:14px;font-family:inherit;cursor:pointer;color:var(--ink)}' +
    '.qrd{position:fixed;inset:0;background:rgba(20,14,10,.55);display:flex;align-items:center;justify-content:center;z-index:50;padding:16px}' +
    '.qrd>div{background:#fff;border-radius:20px;padding:22px;text-align:center;max-width:320px;width:100%}.qrd #qrc{display:flex;justify-content:center;margin:12px 0}.qrd p{margin:0;color:var(--mut);font-size:14px}';
  document.head.appendChild(st);

  /* ---------- hours for a given day ---------- */
  function special(dIso) {
    return (C.special || []).filter(function (s) { return s.from && s.to && dIso >= s.from && dIso <= s.to; })[0] || null;
  }
  function hoursFor(d) {
    var g = d.getDay(), sp = special(iso(d));
    if (sp) return sp.closed ? { closed: true, note: sp.name } : { o: toMin(sp.open), c: toMin(sp.close), note: sp.name };
    if (g === C.closed) return { closed: true };
    if (g === 5 && C.fri) return { o: toMin(C.fri[0]), c: toMin(C.fri[1]) };
    if (Array.isArray(C.open) && C.open.length === 7 && !C.open[g]) return { closed: true };
    return { o: toMin((C.hours || [])[0]), c: toMin((C.hours || [])[1]) };
  }
  /* same-day cutoff only from the owner's own policy words, e.g. "same-day bookings before 12:00", "حجز نفس اليوم قبل الساعة 12" */
  var CUT;
  function sameDayCut() {
    if (CUT !== undefined) return CUT; CUT = null;
    var pe = document.querySelector('.pol p'), t = String(pe ? pe.textContent : '').replace(/[٠-٩]/g, function (c) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(c); }), m;
    var hm = function (H, M, ap) { H = +H; M = +(M || 0); if (/pm|م|مساء/i.test(ap || '') && H < 12) H += 12; if (/am/i.test(ap || '') && H === 12) H = 0; return H < 24 && M < 60 ? H * 60 + M : null; };
    if ((m = /same[\s-]*day[^.!?\n]{0,40}?\b(?:before|by|until|till)\s*(\d{1,2})(?:[:.](\d{2}))?\s*(am|pm)?/i.exec(t)) ||
        (m = /\b(?:before|by)\s*(\d{1,2})(?:[:.](\d{2}))?\s*(am|pm)?\s*(?:to|for)\s*(?:come\s*|book\s*)?(?:the\s*)?(?:same[\s-]*day|today)/i.exec(t)) ||
        (m = /نفس\s*اليوم[^.!؟\n]{0,30}?(?:قبل|لين|حتى)\s*(?:الساعة\s*)?(\d{1,2})(?:[:.](\d{2}))?\s*(مساء|صباحا|صباحاً|م|ص)?/.exec(t))) CUT = hm(m[1], m[2], m[3]);
    return CUT;
  }
  /* "lights on" only from the owner's policy words, e.g. "Lights from 18:30, extra fee", "الأنوار من 6:30 المسا" */
  var LIT;
  function lightsAt() {
    if (LIT !== undefined) return LIT; LIT = null;
    var pe = document.querySelector('.pol p'), t = String(pe ? pe.textContent : '').replace(/[٠-٩]/g, function (c) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(c); }), m;
    if ((m = /\b(?:flood)?lights?\b(?:\s+(?:are|go|come|turn(?:ed)?))?(?:\s+on)?\s+(?:from|after|at)\s*(\d{1,2})(?:[:.](\d{2}))?\s*(am|pm)?/i.exec(t)) ||
        (m = /(?:الأنوار|الانوار|أنوار|انوار|الإضاءة|الاضاءة|إضاءة|اضاءة)\s*(?:تشتغل\s*|تولع\s*)?(?:من|بعد)\s*(?:الساعة\s*)?(\d{1,2})(?:[:.](\d{2}))?\s*(مساء|المسا|المساء|م|ص)?/.exec(t))) {
      var H = +m[1], M = +(m[2] || 0); if ((/pm|م|مسا/i.test(m[3] || '') || (!m[3] && H < 12 && H >= 1 && H <= 9)) && H < 12) H += 12;
      if (H < 24 && M < 60) { var sn = t.split(/(?<=[.!؟?\n])\s*/).filter(function (x) { return x.indexOf(m[0].trim().split(/\s+/)[0]) >= 0; })[0] || m[0]; LIT = { at: H * 60 + M, said: sn.trim() }; }
    }
    return LIT;
  }
  function litT(t) { var l = lightsAt(), m = toMin(t); return !!(l && m != null && m >= l.at); }
  function lightLine(d, tm) { return litT(tm) ? '<li>' + X('Lights on for your time. In their words: ', 'الأنوار شغّالة في وقتك. بكلامهم: ') + '<span dir="auto">“' + esc(lightsAt().said) + '”</span></li>' : ''; }
  function cutPassed(d) { var c = sameDayCut(), n = new Date(); return c != null && iso(d) === iso(n) && n.getHours() * 60 + n.getMinutes() >= c; }
  function times(d) {
    var h = hoursFor(d);
    if (!h.closed && cutPassed(d)) return { list: [], h: h, cut: true };
    if (h.closed || h.o == null || h.c == null) return { list: [], h: h };
    var c = h.c <= h.o ? h.c + 1440 : h.c, out = [];
    var now = new Date(), today = iso(d) === iso(now), nowM = now.getHours() * 60 + now.getMinutes() + 30;
    var len = C.ev ? 60 : SLOT;
    for (var m = h.o; m + len <= c; m += SLOT) {
      if (today && m < nowM) continue;
      var clash = (C.breaks || []).some(function (b) {
        var bf = toMin(b.from), bt = toMin(b.to); if (bf == null || bt == null) return false;
        var mm = m % 1440; return mm < bt && mm + len > bf;
      });
      if (!clash) out.push(toT(m));
    }
    return { list: out, h: h };
  }
  /* a visitor can say the last day they are in town: later days are not offered */
  var UNTIL = null;
  function openDay(d) { if (UNTIL && d > UNTIL) return false; var t = times(d); return t.list.length > 0; }
  /* "Why is this closed?": a grey day says why, in the owner's own terms, and when they are next open */
  function whyShut(d) {
    var why, NAME = esc(C.name || X('They', 'هم'));
    if (UNTIL && d > UNTIL) why = X('This is after the day you said you leave.', 'هذا بعد اليوم اللي قلت إنك تمشي فيه.');
    else { var t = times(d), h = t.h || {};
      if (h.closed && h.note) why = X('Closed for ', 'مسكّرين بمناسبة ') + esc(h.note) + X('.', '.');
      else if (h.closed) why = X(NAME + ' is closed on ', NAME + ' مسكّرين يوم ') + d.toLocaleDateString(LOC, { weekday: 'long' }) + X('s.', '.');
      else if (t.cut) why = X('Same-day booking closed at ' + toT(sameDayCut()) + ', as ' + NAME + ' asks.', 'حجز نفس اليوم سكّر الساعة ' + toT(sameDayCut()) + '، مثل ما طلب ' + NAME + '.');
      else if (h.o == null) why = X(NAME + ' has not added hours for this day yet.', NAME + ' للحين ما حطوا ساعات لهاليوم.');
      else why = iso(d) === iso(new Date()) ? X('The last times for today have passed.', 'آخر الأوقات اليوم راحت.') : X('Every time on this day is taken.', 'كل الأوقات في هاليوم محجوزة.');
    }
    var nx = nextOpening(new Date(d.getTime() + 864e5)); if (UNTIL && nx && nx.d > UNTIL) nx = null;
    return '<b>' + X('Why is this closed?', 'ليش مسكّر؟') + '</b> ' + why + (nx ? ' <button type="button" class="pkwhyb" data-d="' + iso(nx.d) + '">' + X('Next open: ', 'أقرب يوم فاضي: ') + esc(nx.d.toLocaleDateString(LOC, { weekday: 'long', day: 'numeric', month: 'short' })) + '</button>' : '');
  }
  // labelled hours (e.g. "Ladies only", "Families", "Kids"): which labels a slot falls in
  var TAGS = (Array.isArray(C.tags) ? C.tags : []).filter(function (g) { return g && g.l && toMin(g.from) != null && toMin(g.to) != null; });
  var TAG = '';
  function tagsAt(d, t) {
    var m = toMin(t), w = d.getDay();
    return TAGS.filter(function (g) { var f = toMin(g.from), e = toMin(g.to); if (e <= f) e += 1440; return (!g.days || g.days[w]) && m >= f && m < e; }).map(function (g) { return g.l; });
  }
  function nextOpening(from) {
    var d = new Date(from.getFullYear(), from.getMonth(), from.getDate());
    for (var i = 0; i < 60; i++) { var t = times(d).list; if (t.length) return { d: new Date(d), t: t[0] }; d.setDate(d.getDate() + 1); }
    return null;
  }
  // up to n choices on different days: the first free time of each of the next open days
  function nextOpenings(from, n) {
    var out = [], d = new Date(from.getFullYear(), from.getMonth(), from.getDate());
    for (var i = 0; i < 60 && out.length < n; i++) { var t = times(d).list; if (t.length) out.push({ d: new Date(d), t: t[0] }); d.setDate(d.getDate() + 1); }
    return out;
  }
  function dayName(d) { return d.toLocaleDateString(LOC, { weekday: 'long', day: 'numeric', month: 'long' }); }

  /* ---------- picker ---------- */
  var pk = document.createElement('div'); pk.className = 'pk';
  pk.innerHTML = '<div class="pks" id="pkSoon"></div><div class="pkv" role="tablist" aria-label="' + X('How to see free times', 'طريقة عرض الأوقات') + '">' +
    '<button type="button" role="tab" data-v="today">' + X('Today', 'اليوم') + '</button>' +
    '<button type="button" role="tab" data-v="week">' + X('This week', 'هالأسبوع') + '</button>' +
    '<button type="button" role="tab" data-v="cal">' + X('Calendar', 'التقويم') + '</button></div>' +
    '<div class="pkd" hidden></div><div class="pkm" hidden></div>' +
    '<div class="pkun" id="pkUn"><button type="button" class="pkw" data-unt aria-expanded="false" aria-controls="pkUnBox">' + X('Only in town for a few days?', 'زاير ومب مطوّل؟') + '</button><span id="pkUnBox" hidden><label for="pkUnD">' + X('I am here until', 'أنا موجود لين') + '</label> <input type="date" id="pkUnD"> <button type="button" class="pkunx" data-untx hidden>' + X('Clear', 'شيل') + '</button></span><small id="pkUnS" role="status"></small></div>' +
    (TAGS0.length ? '<div class="pkf" role="group" aria-label="' + X('Show times for', 'اعرض أوقات') + '"><button type="button" data-tag="" aria-pressed="true">' + X('All times', 'كل الأوقات') + '</button>' + TAGS0.map(function (g) { return '<button type="button" data-tag="' + esc(g.l) + '" aria-pressed="false" dir="auto">' + esc(g.l) + '</button>'; }).join('') + '</div>' : '') +
    '<p class="pkn" id="pkHead" aria-live="polite"></p><p class="pkfr" id="pkFr"><span></span> <button type="button" class="pkfrb" data-fresh>' + X('Check again', 'شيّك مرة ثانية') + '</button></p><div class="pkt" role="group" aria-label="' + X('Free times', 'الأوقات الفاضية') + '"></div><p class="pksel" id="pkSel" role="status" hidden></p><div class="pkbk" id="pkBk" hidden></div><div class="pkwk" id="pkWk" hidden></div>' +
    (C.phone ? '<div class="pkh"><span>' + X('Can’t find a time?', 'ما لقيت وقت؟') + '</span><button type="button" class="pkw" id="pkWait">' + X('Tell me when one opens', 'خبروني لين ينفتح وقت') + '</button>' +
      '<button type="button" class="pkw" id="pkCall" aria-expanded="false">' + X('Ask them to call me', 'خلهم يتصلون فيني') + '</button></div>' +
      '<div class="pkc" hidden><small>' + X('When is a good time for a call?', 'متى يناسبك الاتصال؟') + '</small>' + [['soon', X('As soon as they can', 'أول ما يقدرون')], ['am', X('Morning', 'الصبح')], ['pm', X('Afternoon', 'العصر')], ['eve', X('Evening', 'المسا')]].map(function (c) { return '<button type="button" data-cb="' + c[0] + '">' + c[1] + '</button>'; }).join('') + '</div>' : '');
  s2.insertBefore(pk, s2.firstChild);
  var old = s2.querySelector('.tqs'); if (old) old.hidden = true;
  // the plain date and time boxes stay, folded under "type it instead", for anyone who prefers typing
  var g2 = $('dt') && $('dt').closest('.g2');
  if (g2) { var dx = document.createElement('details'); dx.className = 'pkx'; dx.innerHTML = '<summary>' + X('Type a date and time instead', 'اكتب التاريخ والوقت بنفسك') + '</summary>'; g2.parentNode.insertBefore(dx, g2); dx.appendChild(g2); }

  var view = 'week', sel = new Date(), month = new Date(); month.setDate(1);
  var D = pk.querySelector('.pkd'), M = pk.querySelector('.pkm'), T = pk.querySelector('.pkt'), H = $('pkHead');

  function setDay(d) {
    sel = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    $('dt').value = iso(sel); $('dt').dispatchEvent(new Event('change'));
    draw();
  }
  var moreDay = '';
  /* fresh times: say when they were worked out, recheck on demand or when the visitor comes back after a while */
  var frAt = 0;
  function frStamp() { frAt = Date.now(); var f = $('pkFr'); if (!f) return; var n = new Date(); f.querySelector('span').textContent = X('Times as of ', 'الأوقات محدّثة الساعة ') + ('0' + n.getHours()).slice(-2) + ':' + ('0' + n.getMinutes()).slice(-2); }
  function recheck() {
    var was = $('tm').value, before = times(sel).list.join(); draw(); soonDraw(); var changed = times(sel).list.join() !== before;
    var st = $('pkSel'), gone = was && $('dt').value === iso(sel) && times(sel).list.indexOf(was) < 0;
    if (gone) { $('tm').value = ''; showSel(); if (typeof drawBk === 'function') drawBk(); if (typeof drawWk === 'function') drawWk(); }
    var f = $('pkFr'); if (f) { var m = f.querySelector('small') || f.appendChild(document.createElement('small')); m.setAttribute('role', 'status'); m.textContent = gone ? X(was + ' is no longer free. Please pick another time.', 'الساعة ' + was + ' ما صارت فاضية. اختار وقت ثاني.') : changed ? X('Times updated.', 'تحدّثت الأوقات.') : X('No change.', 'ما في تغيير.'); }
  }
  pk.addEventListener('click', function (e) { if (e.target.closest('[data-fresh]')) { e.stopPropagation(); recheck(); } }, true);
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible' && frAt && Date.now() - frAt > 6e5) recheck(); });
  (function () {
    var w = $('pkUn'); if (!w) return; var bx = $('pkUnBox'), inp = $('pkUnD'), x = w.querySelector('[data-untx]'), st = $('pkUnS');
    var t0 = new Date(); t0.setHours(0, 0, 0, 0); inp.min = iso(t0);
    function note() {
      var n = $('nt'); if (!n) return; var A = 'زاير، موجود لين ', E = 'Visiting, here until ';
      var ls = n.value.split('\n').filter(function (y) { return y.indexOf(A) !== 0 && y.indexOf(E) !== 0; });
      if (UNTIL) ls.push(X(E, A) + dayName(UNTIL)); n.value = ls.filter(Boolean).join('\n');
    }
    function apply() {
      var v = inp.value; UNTIL = v ? new Date(v + 'T00:00') : null; x.hidden = !UNTIL;
      st.textContent = UNTIL ? X('Showing days up to ' + dayName(UNTIL) + ' only.', 'نعرض الأيام لين ' + dayName(UNTIL) + ' بس.') : '';
      note();
      if (UNTIL && sel > UNTIL) { var d = new Date(t0), k = 0; while (k++ < 400 && d <= UNTIL && !openDay(d)) d.setDate(d.getDate() + 1); if (d <= UNTIL && openDay(d)) { setDay(d); return; } st.textContent = X('No free times before you leave. Message them, they may fit you in.', 'ما في أوقات قبل لا تمشي. راسلهم، يمكن يدبرون لك وقت.'); }
      draw();
    }
    w.addEventListener('click', function (e) {
      if (e.target.closest('[data-unt]')) { var o = bx.hidden; bx.hidden = !o; e.target.closest('[data-unt]').setAttribute('aria-expanded', o); if (o) inp.focus(); }
      if (e.target.closest('[data-untx]')) { inp.value = ''; apply(); inp.focus(); }
    });
    inp.addEventListener('change', apply);
  })();
  function drawTimes() {
    frStamp();
    var r = times(sel), label = sel.toLocaleDateString(LOC, { weekday: 'long', day: 'numeric', month: 'long' });
    var note = r.h.note ? ' · <b>' + esc(r.h.note) + (r.h.closed ? '' : X(' hours', ' (مواعيد خاصة)')) + '</b>' : '';
    if (r.h.closed || !r.list.length) {
      var nx = new Date(sel); nx.setDate(nx.getDate() + 1); var no = nextOpening(nx);
      H.innerHTML = esc(label) + ' · ' + (r.h.closed ? X('Closed', 'مسكّر') : r.cut ? X('Same-day booking closed at ' + toT(sameDayCut()) + ' by their policy', 'حجز نفس اليوم سكّر الساعة ' + toT(sameDayCut()) + ' حسب سياستهم') : X('No free times left', 'ما في أوقات فاضية')) + note;
      var alts = nextOpenings(nx, 3);
      T.innerHTML = alts.length ? '<p class="pkn" style="grid-column:1/-1;margin:0">' + X('These are free instead:', 'هذي الأوقات فاضية بدالها:') + '</p>' + alts.map(function (a) { return '<button type="button" class="pkgo" data-jump="' + iso(a.d) + '|' + a.t + '">' + esc(dayName(a.d)) + ' · ' + a.t + '</button>'; }).join('') : '';
      return;
    }
    if (TAG) {
      var all = r.list; r = { list: all.filter(function (t) { return tagsAt(sel, t).indexOf(TAG) >= 0; }), h: r.h };
      if (!r.list.length) {
        var nd = null, x = new Date(sel);
        for (var k = 1; k < 21 && !nd; k++) { x.setDate(x.getDate() + 1); var xl = times(x).list.filter(function (t) { return tagsAt(x, t).indexOf(TAG) >= 0; }); if (xl.length) nd = { d: new Date(x), t: xl[0] }; }
        H.innerHTML = esc(label) + ' · ' + X('no “' + esc(TAG) + '” times', 'ما في أوقات «' + esc(TAG) + '»');
        T.innerHTML = nd ? '<button type="button" class="pkgo" data-jump="' + iso(nd.d) + '|' + nd.t + '">' + X('Next “' + esc(TAG) + '” time: ', 'أقرب وقت «' + esc(TAG) + '»: ') + esc(dayName(nd.d)) + ' · ' + nd.t + '</button>' : '';
        return;
      }
    }
    var cutN = sameDayCut() != null && iso(sel) === iso(new Date()) ? ' · ' + X('book before ' + toT(sameDayCut()) + ' for today', 'احجز قبل ' + toT(sameDayCut()) + ' عشان اليوم') : '';
    var litN = r.list.some(litT) ? ' · <span class="pklit"><i class="lit" aria-hidden="true"></i>' + X('lights from ' + toT(lightsAt().at), 'الأنوار من ' + toT(lightsAt().at)) + '</span>' : '';
    H.innerHTML = esc(label) + ' · ' + r.list.length + (r.list.length === 1 ? X(' free time', ' وقت فاضي') : X(' free times', ' وقت فاضي')) + cutN + litN + note;
    /* a long day shows its first 12 times, with one calm button for the rest */
    var lim = r.list.length > 14 && moreDay !== iso(sel) && r.list.indexOf($('tm').value) < 12 ? 12 : r.list.length, rest = r.list.length - lim;
    T.innerHTML = r.list.slice(0, lim).map(function (t) { var tg = TAG ? [] : tagsAt(sel, t); return '<button type="button" data-t="' + t + '" aria-label="' + skyName(t) + X(', ', '، ') + t + (litT(t) ? X(', lights on', '، الأنوار شغّالة') : '') + (tg.length ? X(', ', '، ') + esc(tg.join(' · ')) : '') + '"' + ($('tm').value === t ? ' class="on" aria-pressed="true"' : ' aria-pressed="false"') + '>' + skySvg(t) + t + (litT(t) ? '<i class="lit" aria-hidden="true" title="' + X('Lights on', 'الأنوار شغّالة') + '"></i>' : '') + (tg.length ? '<small class="tg">' + esc(tg.join(' · ')) + '</small>' : '') + '</button>'; }).join('') + (rest ? '<button type="button" class="pkmore" data-more>' + X('Show ' + rest + ' more times, until ' + r.list[r.list.length - 1], 'شوف ' + rest + (rest > 2 && rest < 11 ? ' أوقات' : ' وقت') + ' زيادة، لين ' + r.list[r.list.length - 1]) + '</button>' : '');
  }
  // sky glyphs: a small sun (or moon) shows the time of day on each free time; the button keeps a spoken label
  function skyOf(t) { var h = +String(t).split(':')[0]; return h < 5 || h >= 20 ? 5 : h < 7 ? 0 : h < 11 ? 1 : h < 14 ? 2 : h < 17 ? 3 : 4; }
  function skySvg(t) {
    var k = skyOf(t), P = [[3, 11], [5, 7], [8, 4], [11, 7], [13, 11]];
    var g = k === 5 ? '<path d="M10.5 3.2a5 5 0 1 0 2.3 8.6A4.2 4.2 0 0 1 10.5 3.2z" fill="currentColor"/>' : '<path d="M1 12.5h14" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" opacity=".6"/><circle cx="' + P[k][0] + '" cy="' + P[k][1] + '" r="2.6" fill="currentColor"/>';
    return '<svg class="sky sky' + k + '" viewBox="0 0 16 16" width="17" height="17" aria-hidden="true" focusable="false">' + g + '</svg>';
  }
  function skyName(t) { var k = skyOf(t); return [X('dawn', 'الفجر'), X('morning', 'الصبح'), X('midday', 'الظهر'), X('afternoon', 'العصر'), X('sunset', 'المغرب'), X('night', 'الليل')][k]; }
  /* how open a day is, from the real free times only: '' | 'few' | 'full' */
  function fill(d) { try { var r = times(d); if (r.h.closed) return ''; var n = r.list.length; return n === 0 ? 'full' : n <= 2 ? 'few' : ''; } catch (e) { return ''; } }
  function fillTxt(f) { return f === 'full' ? X('None left', 'ما في أوقات') : f === 'few' ? X('Few times', 'أوقات قليلة') : ''; }
  /* shape of the day: which parts (morning / afternoon / evening) still have real free times */
  function shape(d) {
    try { var L = times(d).list, p = [0, 0, 0]; L.forEach(function (t) { var m = toMin(t); if (m == null) return; p[m < 720 ? 0 : m < 1020 ? 1 : 2] = 1; }); return p; } catch (e) { return [0, 0, 0]; }
  }
  function shapeTxt(p) {
    var n = [X('morning', 'الصبح'), X('afternoon', 'العصر'), X('evening', 'المسا')].filter(function (x, i) { return p[i]; });
    return n.length ? X('free in the ', 'فاضي ') + n.join(X(', ', '، ')) : '';
  }
  function drawWeek() {
    var out = '', d0 = new Date(); d0.setHours(0, 0, 0, 0);
    for (var i = 0; i < 14; i++) {
      var d = new Date(d0); d.setDate(d0.getDate() + i);
      var ok = openDay(d), on = iso(d) === iso(sel), f = ok ? fill(d) : '', cx = !ok && i === 0 && times(d).cut;
      out += '<button type="button" data-d="' + iso(d) + '"' + (on || f ? ' class="' + (on ? 'on ' : '') + (f ? 'f-' + f : '') + '"' : '') + (ok ? '' : ' aria-disabled="true"') + (cx ? ' aria-label="' + X('Today, same-day booking closed at ' + toT(sameDayCut()), 'اليوم، حجز نفس اليوم سكّر الساعة ' + toT(sameDayCut())) + '"' : '') + '><small>' +
        (i === 0 ? X('Today', 'اليوم') : i === 1 ? X('Tomorrow', 'باجر') : d.toLocaleDateString(LOC, { weekday: 'short' })) +
        '</small><b>' + d.getDate() + '</b><small>' + (f ? '<span class="pkf">' + fillTxt(f) + '</span>' : cx ? '<span class="pkf">' + X('Closed ' + toT(sameDayCut()), 'سكّر ' + toT(sameDayCut())) + '</span>' : d.toLocaleDateString(LOC, { month: 'short' })) + '</small>' +
        (ok ? (function (p) { return '<span class="pksh" aria-hidden="true">' + p.map(function (v) { return '<i' + (v ? ' class="on"' : '') + '></i>'; }).join('') + '</span><span class="pksr">' + shapeTxt(p) + '</span>'; })(shape(d)) : '') + '</button>';
    }
    D.innerHTML = out; wkGrid();
  }
  /* the week at a glance: real free times only, by part of the day; tap a square to go there */
  function wkGrid() {
    var g = pk.querySelector('.pkgrid');
    if (!g) { g = document.createElement('details'); g.className = 'pkgrid'; g.innerHTML = '<summary>' + X('See the week at a glance', 'شوف الأسبوع كله') + '</summary><div class="pkgw"></div>'; D.insertAdjacentElement('afterend', g); }
    var d0 = new Date(), parts, days, h, any; d0.setHours(0, 0, 0, 0); parts = [X('Morning', 'الصبح'), X('Afternoon', 'العصر'), X('Evening', 'المسا')], days = [], h, any = 0;
    for (var i = 0; i < 7; i++) { var d = new Date(d0); d.setDate(d0.getDate() + i); var c = [0, 0, 0]; if (!(UNTIL && d > UNTIL)) { try { times(d).list.forEach(function (t) { var m = toMin(t); if (m != null) c[m < 720 ? 0 : m < 1020 ? 1 : 2]++; }); } catch (e) {} } days.push({ d: d, c: c }); any += c[0] + c[1] + c[2]; }
    if (!any) { g.hidden = true; return; } g.hidden = false; var mx = Math.max.apply(null, days.map(function (x) { return Math.max(x.c[0], x.c[1], x.c[2]); }));
    h = '<table><caption class="pksr">' + X('Free times this week, by part of the day', 'الأوقات الفاضية هالأسبوع حسب وقت اليوم') + '</caption><thead><tr><td></td>' + days.map(function (x, i) { return '<th scope="col">' + (i === 0 ? X('Today', 'اليوم') : x.d.toLocaleDateString(LOC, { weekday: 'short' })) + '<small>' + x.d.getDate() + '</small></th>'; }).join('') + '</tr></thead><tbody>';
    parts.forEach(function (pn, k) {
      h += '<tr><th scope="row">' + pn + '</th>' + days.map(function (x) { var n = x.c[k], r = n / mx, lv = n === 0 ? 'z' : r <= .34 ? 'l' : r <= .67 ? 'm' : 'h';
        var lab = x.d.toLocaleDateString(LOC, { weekday: 'long', day: 'numeric', month: 'short' }) + X(', ', '، ') + pn + ': ' + (n ? n + ' ' + X(n === 1 ? 'free time' : 'free times', n === 1 ? 'وقت فاضي' : n === 2 ? 'وقتين فاضيين' : n <= 10 ? 'أوقات فاضية' : 'وقت فاضي') : X('nothing free', 'ما في شي فاضي'));
        return '<td>' + (n ? '<button type="button" class="pkg ' + lv + '" data-gd="' + iso(x.d) + '" data-gp="' + k + '" aria-label="' + esc(lab) + '" title="' + esc(lab) + '">' + n + '</button>' : '<span class="pkg z" role="img" aria-label="' + esc(lab) + '">·</span>') + '</td>'; }).join('') + '</tr>';
    });
    g.querySelector('.pkgw').innerHTML = h + '</tbody></table><p class="pkgn">' + X('Numbers are real free times right now. Darker means more choice.', 'الأرقام هي الأوقات الفاضية الحين. الأغمق يعني خيارات أكثر.') + '</p>';
  }
  pk.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-gd]'); if (!b) return; e.stopPropagation();
    var pd = b.dataset.gd.split('-'), part = +b.dataset.gp; setDay(new Date(+pd[0], +pd[1] - 1, +pd[2]));
    setTimeout(function () { var bt = [].slice.call(pk.querySelectorAll('.pkt [data-t]')).filter(function (x) { var m = toMin(x.dataset.t); return m != null && (m < 720 ? 0 : m < 1020 ? 1 : 2) === part; });
      if (!bt.length) { var mo = pk.querySelector('.pkt [data-more]'); if (mo) { mo.click(); bt = [].slice.call(pk.querySelectorAll('.pkt [data-t]')).filter(function (x) { var m = toMin(x.dataset.t); return m != null && (m < 720 ? 0 : m < 1020 ? 1 : 2) === part; }); } }
      (bt[0] || pk.querySelector('.pkt [data-t]') || pk).focus && (bt[0] || pk.querySelector('.pkt [data-t]')).focus(); }, 30);
  }, true);

  function drawMonth() {
    var y = month.getFullYear(), m = month.getMonth(), first = new Date(y, m, 1).getDay(), n = new Date(y, m + 1, 0).getDate();
    var today = new Date(); today.setHours(0, 0, 0, 0);
    var wd = []; for (var k = 0; k < 7; k++) wd.push(new Date(2023, 0, 1 + k).toLocaleDateString(LOC, { weekday: 'narrow' }));
    var h = '<div class="hd"><button type="button" data-mv="-1" aria-label="' + X('Previous month', 'الشهر اللي قبل') + '">‹</button><span>' +
      month.toLocaleDateString(LOC, { month: 'long', year: 'numeric' }) + '</span><button type="button" data-mv="1" aria-label="' + X('Next month', 'الشهر الياي') + '">›</button></div><div class="gr">' +
      wd.map(function (w) { return '<span>' + w + '</span>'; }).join('');
    for (var b = 0; b < first; b++) h += '<i></i>';
    for (var day = 1; day <= n; day++) {
      var d = new Date(y, m, day), ok = d >= today && openDay(d), f = ok && d - today < 62 * 864e5 ? fill(d) : '', on = iso(d) === iso(sel);
      /* a future day they don't open says so, in words and by ear, not only by grey */
      if (!ok && d >= today) { h += '<button type="button" data-d="' + iso(d) + '" class="f-shut" aria-label="' + day + ' ' + esc(month.toLocaleDateString(LOC, { month: 'long' })) + (UNTIL && d > UNTIL ? X(', after you leave', '، بعد ما تمشي') : X(', closed', '، مسكّر')) + '" aria-disabled="true">' + day + '</button>'; continue; }
      h += '<button type="button" data-d="' + iso(d) + '"' + (on || f ? ' class="' + (on ? 'on ' : '') + (f ? 'f-' + f : '') + '"' : '') + (f ? ' aria-label="' + day + ' ' + esc(month.toLocaleDateString(LOC, { month: 'long' })) + X(', ', '، ') + fillTxt(f) + '"' : '') + (ok ? '' : ' disabled') + '>' + day + '</button>';
    }
    M.innerHTML = h + '</div>';
  }
  function draw() {
    pk.querySelectorAll('.pkv button').forEach(function (b) { b.setAttribute('aria-selected', b.dataset.v === view); });
    D.hidden = view !== 'week'; M.hidden = view !== 'cal';
    if (view === 'week') drawWeek(); else if (view === 'cal') drawMonth();
    drawTimes();
  }
  pk.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b || b.disabled) return;
    if (b.getAttribute('aria-disabled') === 'true' && b.dataset.d) { var wy = pk.querySelector('.pkwhy'); if (!wy) { wy = document.createElement('p'); wy.className = 'pkwhy'; wy.setAttribute('role', 'status'); var tt = pk.querySelector('.pkt'); tt.parentNode.insertBefore(wy, tt); } var pd = b.dataset.d.split('-'); wy.innerHTML = whyShut(new Date(+pd[0], +pd[1] - 1, +pd[2])); wy.hidden = false; return; }
    if (b.dataset.d) { var wq = pk.querySelector('.pkwhy'); if (wq) wq.hidden = true; }
    if (b.dataset.v) { view = b.dataset.v; if (view === 'today') { setDay(new Date()); return; } draw(); }
    else if (b.dataset.d) setDay(new Date(b.dataset.d + 'T00:00'));
    else if (b.dataset.mv) { month.setMonth(month.getMonth() + +b.dataset.mv); var now = new Date(); if (month < new Date(now.getFullYear(), now.getMonth(), 1)) month = new Date(now.getFullYear(), now.getMonth(), 1); drawMonth(); }
    else if (b.dataset.jump || b.id === 'pkSoonGo') {
      var jv = (b.dataset.jump || b.dataset.v2).split('|'); setDay(new Date(jv[0] + 'T00:00'));
      $('tm').value = jv[1]; $('tm').dispatchEvent(new Event('change')); drawTimes();
      if (b.id === 'pkSoonGo' && typeof step === 'function') { try { if (typeof dayCheck !== 'function' || dayCheck()) step(3); } catch (e) {} }
    }
    else if (b.dataset.t) { $('tm').value = b.dataset.t; $('tm').dispatchEvent(new Event('change')); drawTimes(); }
    else if (b.dataset.tag != null && b.closest('.pkf')) { TAG = b.dataset.tag; [].forEach.call(pk.querySelectorAll('.pkf button'), function (x) { x.setAttribute('aria-pressed', String(x === b)); }); drawTimes(); }
    else if (b.id === 'pkCall') { var pc = pk.querySelector('.pkc'); pc.hidden = !pc.hidden; b.setAttribute('aria-expanded', String(!pc.hidden)); if (!pc.hidden) pc.querySelector('button').focus(); }
    else if (b.dataset.cb) {
      // "call me first": some people decide on the phone; the business calls back at a time that suits them
      var when = { soon: X('as soon as you can', 'أول ما تقدرون'), am: X('in the morning', 'الصبح'), pm: X('in the afternoon', 'العصر'), eve: X('in the evening', 'المسا') }[b.dataset.cb];
      var cmsg = X('Hello ' + (C.name || '') + ', could you call me about ' + ($('sv') ? $('sv').value : 'a booking') + '? The best time is ' + when + '. Thank you.',
        'هلا ' + (C.name || '') + '، ممكن تتصلون فيني بخصوص ' + ($('sv') ? $('sv').value : 'حجز') + '؟ أحسن وقت ' + when + '. مشكورين.');
      window.open('https://wa.me/' + C.phone + '?text=' + encW(cmsg), '_blank');
      b.textContent = X('Sent ✓', 'انرسل ✓');
    }
    else if (b.id === 'pkWait') {
      var msg = X('Hello ' + (C.name || '') + ', please tell me if a time opens on ', 'هلا ' + (C.name || '') + '، خبروني لو انفتح وقت يوم ') +
        sel.toLocaleDateString(LOC, { weekday: 'long', day: 'numeric', month: 'long' }) + X(' for ', ' لـ ') + ($('sv') ? $('sv').value : '') + '.';
      window.open('https://wa.me/' + C.phone + '?text=' + encW(msg), '_blank');
    }
  });
  // a clear "choose a time" instead of the browser's bubble on a folded field
  var nx2 = s2.querySelector('[data-next]');
  if (nx2) nx2.addEventListener('click', function (e) {
    if ($('tm').value) return;
    e.preventDefault(); e.stopImmediatePropagation();
    var w = pk.querySelector('.pkerr'); if (!w) { w = document.createElement('p'); w.className = 'pkerr'; w.setAttribute('role', 'alert'); T.parentNode.insertBefore(w, T); }
    w.textContent = X('Please choose a time first.', 'اختر وقت أول لو سمحت.');
    T.scrollIntoView({ behavior: 'smooth', block: 'center' }); var f = T.querySelector('button'); if (f) f.focus({ preventScroll: true });
  }, true);
  T.addEventListener('click', function () { var w = pk.querySelector('.pkerr'); if (w) w.remove(); });
  T.addEventListener('click', function (e) { var m = e.target.closest('[data-more]'); if (!m) return; e.stopPropagation(); moreDay = iso(sel); drawTimes(); var nb = T.querySelectorAll('[data-t]')[12]; if (nb) nb.focus(); });
  /* one calm line, always in the same order: day, time to end time; read out on every change */
  function showSel() {
    var el = $('pkSel'), t = $('tm').value; if (!el) return;
    if (!t || !$('dt').value || $('dt').value !== iso(sel)) { el.hidden = true; el.textContent = ''; return; }
    var e = typeof endOf === 'function' ? endOf($('sv') ? $('sv').value : '', t) : '';
    var t0 = new Date(); t0.setHours(0, 0, 0, 0); var dd = Math.round((new Date(sel.getFullYear(), sel.getMonth(), sel.getDate()) - t0) / 864e5), rel = dd === 0 ? X('Today, ', 'اليوم ') : dd === 1 ? X('Tomorrow, ', 'باجر ') : '';
    el.innerHTML = '<span>' + X('Chosen: ', 'اخترت: ') + '</span><b>' + rel + esc(dayName(sel)) + ' · <bdi dir="ltr">' + t + (e ? '–' + e : '') + '</bdi></b>';
    el.hidden = false;
  }
  /* up to two ranked backup times, kept with the request; the chosen time stays the first choice */
  var BKT = [], bkOn = false;
  function bkNote() {
    var n = $('nt'); if (!n) return; var A = 'أوقات بديلة: ', E = 'Backup times: ';
    var ls = n.value.split('\n').filter(function (x) { return x.indexOf(A) !== 0 && x.indexOf(E) !== 0; });
    if (BKT.length && $('tm').value) ls.push(X(E, A) + BKT.map(function (b, i) { return (i + 1) + ') ' + dayName(b.d) + ' ' + b.t; }).join(X('; ', '؛ ')));
    n.value = ls.filter(Boolean).join('\n');
  }
  function drawBk() {
    var w = $('pkBk'); if (!w) return;
    if (!$('tm').value) { w.hidden = true; w.innerHTML = ''; bkOn = false; T.classList.remove('bkmode'); return; }
    w.hidden = false; T.classList.toggle('bkmode', bkOn);
    w.innerHTML = (BKT.length ? '<p class="pkbl">' + X('Backup times, if the first is taken:', 'أوقات بديلة، لو الأول مب فاضي:') + '</p><ol class="pkbo">' + BKT.map(function (b, i) { return '<li><bdi>' + esc(dayName(b.d)) + ' · ' + b.t + '</bdi><button type="button" data-bkx="' + i + '" aria-label="' + X('Remove backup ', 'شيل البديل ') + (i + 1) + '">×</button></li>'; }).join('') + '</ol>' : '') +
      (BKT.length < 2 ? '<button type="button" class="pkw" data-bkadd aria-pressed="' + bkOn + '">' + (bkOn ? X('Now tap a backup time above (or tap here to stop)', 'الحين اختار وقت بديل فوق (أو اضغط هني توقف)') : X(BKT.length ? 'Add another backup time' : 'Add a backup time', BKT.length ? 'ضيف وقت بديل ثاني' : 'ضيف وقت بديل')) + '</button>' : '');
    bkNote();
  }
  pk.addEventListener('click', function (e) {
    var a = e.target.closest('[data-bkadd],[data-bkx]');
    if (a) { e.stopPropagation(); if (a.hasAttribute('data-bkadd')) bkOn = !bkOn; else { BKT.splice(+a.getAttribute('data-bkx'), 1); } drawBk(); var f = pk.querySelector('[data-bkadd]'); if (f && a.hasAttribute('data-bkadd')) f.focus(); return; }
    var t = bkOn && e.target.closest('.pkt [data-t]');
    if (t) {
      e.stopPropagation(); e.preventDefault();
      var v = t.getAttribute('data-t'), same = $('dt').value === iso(sel) && $('tm').value === v, dup = BKT.some(function (b) { return iso(b.d) === iso(sel) && b.t === v; });
      if (!same && !dup && BKT.length < 2) BKT.push({ d: new Date(sel), t: v });
      bkOn = false; drawBk(); var f2 = pk.querySelector('[data-bkadd]') || pk.querySelector('[data-bkx]'); if (f2) f2.focus();
    }
  }, true);
  /* same time every week: the customer picks how many weeks; each week is checked against free times and closed days */
  var WK = 0;
  function wkDays() {
    var t = $('tm').value, out = []; if (!t || !$('dt').value) return out;
    var d0 = new Date($('dt').value + 'T00:00');
    for (var i = 0; i < WK; i++) { var d = new Date(d0.getFullYear(), d0.getMonth(), d0.getDate() + 7 * i); out.push({ d: d, ok: i === 0 || (openDay(d) && times(d).list.indexOf(t) > -1) }); }
    return out;
  }
  function wkDay(d) { return d.toLocaleDateString(X('en-GB', 'ar-AE'), { weekday: 'long' }); }
  function drawWk() {
    var w = $('pkWk'); if (!w) return;
    if (!$('tm').value || !$('dt').value) { w.hidden = true; w.innerHTML = ''; return; }
    w.hidden = false;
    if (!WK) { w.innerHTML = '<button type="button" class="pkw" data-wkon>' + X('Same time every week?', 'نفس الوقت كل أسبوع؟') + '</button>'; return; }
    var L = wkDays(), d0 = L[0].d, t = $('tm').value;
    w.innerHTML = '<p class="pkbl">' + X('Every ' + wkDay(d0) + ' at ', 'كل ' + wkDay(d0).replace(/^ال/, '') + ' الساعة ') + '<bdi dir="ltr">' + t + '</bdi>' + X(', for:', '، لمدة:') + '</p><div class="pkwn" role="group">' +
      [2, 4, 6, 8].map(function (n) { return '<button type="button" data-wkn="' + n + '" aria-pressed="' + (n === WK) + '">' + X(n + ' weeks', n === 2 ? 'أسبوعين' : n + ' أسابيع') + '</button>'; }).join('') + '</div>' +
      '<ul class="pkwl">' + L.map(function (x) { return '<li class="' + (x.ok ? 'ok' : 'no') + '"><bdi>' + esc(dayName(x.d)) + '</bdi> <span>' + (x.ok ? X('free', 'فاضي') : X('not free, they will suggest', 'مب فاضي، بيقترحون وقت')) + '</span></li>'; }).join('') + '</ul>' +
      '<button type="button" class="pkfrb" data-wkoff>' + X('Just this once', 'بس هالمرة') + '</button>';
  }
  pk.addEventListener('click', function (e) {
    var a = e.target.closest('[data-wkon],[data-wkn],[data-wkoff]'); if (!a) return; e.stopPropagation();
    WK = a.hasAttribute('data-wkoff') ? 0 : a.hasAttribute('data-wkn') ? +a.getAttribute('data-wkn') : 4;
    drawWk(); var f = $('pkWk').querySelector(WK ? '[data-wkn="' + WK + '"]' : '[data-wkon]'); if (f) f.focus();
  }, true);
  if (form) form.addEventListener('submit', function () {
    var n = $('nt'), L = wkDays(); if (!n || !WK || !L.length) return;
    var no = L.filter(function (x) { return !x.ok; }).map(function (x) { return dayName(x.d); });
    var line = X('Every ' + wkDay(L[0].d) + ' ' + $('tm').value + ', ' + WK + ' weeks from ' + dayName(L[0].d), 'كل ' + wkDay(L[0].d).replace(/^ال/, '') + ' ' + $('tm').value + '، ' + (WK === 2 ? 'أسبوعين' : WK + ' أسابيع') + ' من ' + dayName(L[0].d)) + (no.length ? X('. Not free: ', '. مب فاضي: ') + no.join(X('; ', '؛ ')) : '');
    var orig = n.value; n.value = (orig ? orig + '\n' : '') + line; setTimeout(function () { n.value = orig; }, 0);
  }, true);
  pk.addEventListener('click', function () { setTimeout(function () { showSel(); drawBk(); drawWk(); }, 0); });
  pk.addEventListener('change', function () { setTimeout(drawWk, 0); });
  // start on the first day that is open
  (function () { var d = new Date(); for (var i = 0; i < 14 && !openDay(d); i++) d.setDate(d.getDate() + 1); sel = d; $('dt').value = iso(d); })();
  draw();
  soonDraw();
  function soonDraw() {
    var so = nextOpening(new Date()), el = $('pkSoon');
    if (!so) { el.hidden = true; return; } el.hidden = false;
    el.innerHTML = '<span>' + X('Soonest free time: ', 'أقرب وقت فاضي: ') + '<b>' + esc(dayName(so.d)) + ' · ' + so.t + '</b></span><button type="button" id="pkSoonGo" data-v2="' + iso(so.d) + '|' + so.t + '">' + X('Book this', 'احجز هذا') + '</button>';
  }

  /* ---------- summary line: months spelled out, never 2026-12-18 ---------- */
  var sum = $('sum');
  if (sum) new MutationObserver(function () {
    var m = /(\d{4})-(\d{2})-(\d{2})/.exec(sum.textContent); if (!m) return;
    sum.textContent = sum.textContent.replace(m[0], dayName(new Date(+m[1], +m[2] - 1, +m[3])));
  }).observe(sum, { childList: true, characterData: true, subtree: true });

  /* ---------- confirmation card people can screenshot ---------- */
  var ok = $('ok');
  /* notice period read only from the owner's own policy words, e.g. "24 hours before", "a day before", "قبل 48 ساعة", "قبل بيوم" */
  function noticeH(t) {
    t = String(t || '').replace(/[٠-٩]/g, function (c) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(c); });
    var W = { a: 1, an: 1, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, twelve: 12, twenty: 20 }, m;
    if ((m = /\b(\d{1,3}|an?|one|two|three|four|five|six|twelve|twenty)[\s-]*(hours?|hrs?|h)\b[^.]{0,25}?\b(before|ahead|in advance|notice)/i.exec(t))) return +(W[m[1].toLowerCase()] || m[1]);
    if ((m = /\b(\d{1,2}|an?|one|two|three|four|five|six|seven)[\s-]*(days?)\b[^.]{0,25}?\b(before|ahead|in advance|notice)/i.exec(t))) return 24 * +(W[m[1].toLowerCase()] || m[1]);
    if (/\b(the )?day before\b/i.test(t)) return 24;
    if ((m = /قبل\s*(\d{1,3})\s*ساع/.exec(t)) || (m = /(\d{1,3})\s*ساع[^.]{0,12}قبل/.exec(t))) return +m[1];
    if (/قبل\s*(ب?ساعة|ساعه)/.test(t)) return 1;
    if (/قبل\s*(ب?يومين)/.test(t)) return 48;
    if ((m = /قبل\s*(\d{1,2})\s*(يوم|ايام|أيام)/.exec(t))) return 24 * +m[1];
    if (/قبل\s*(ب?يوم|اليوم)/.test(t)) return 24;
    return 0;
  }
  /* length only from the owner's own service text: "45 min", "1 hour", "1.5 hrs", "90 دقيقة", "ساعة", "ساعتين" */
  function minsOf(t) {
    t = String(t || '').replace(/[٠-٩]/g, function (c) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(c); }); var m, h = 0, n = 0;
    if ((m = /(\d+(?:[.,]\d+)?)\s*(h|hr|hrs|hour|hours)\b/i.exec(t))) h = parseFloat(m[1].replace(',', '.'));
    else if (/\b(an?|one) hour\b/i.test(t)) h = 1;
    if ((m = /(\d{1,3})\s*(m|min|mins|minutes?)\b/i.exec(t))) n = +m[1];
    if (!h && !n) { if ((m = /(\d{1,3})\s*دقي?قة|(\d{1,3})\s*دقايق/.exec(t))) n = +(m[1] || m[2]); if ((m = /(\d+(?:[.,]\d+)?)\s*ساع/.exec(t))) h = parseFloat(m[1].replace(',', '.')); else if (/ساعتين/.test(t)) h = 2; else if (/(^|\s)ساعة(\s|$|و)/.test(t)) h = 1; if (/ونص/.test(t) && h) h += .5; }
    var v = Math.round(h * 60 + n); return v >= 5 && v <= 720 ? v : 0;
  }
  function endOf(svName, tm) {
    if (!/^\d{1,2}:\d{2}/.test(tm || '')) return ''; var c = [].filter.call(document.querySelectorAll('.svc'), function (e) { return e.dataset.s === svName; })[0];
    var mm = minsOf(svName) || (c ? minsOf((c.querySelector('span') || {}).textContent) : 0); if (!mm) return '';
    var t = +tm.split(':')[0] * 60 + +tm.split(':')[1] + mm; t = t % 1440; return ('0' + Math.floor(t / 60)).slice(-2) + ':' + ('0' + t % 60).slice(-2);
  }
  window.PHX_mins = function (svName) { var c = [].filter.call(document.querySelectorAll('.svc'), function (e) { return e.dataset.s === svName; })[0]; return minsOf(svName) || (c ? minsOf((c.querySelector('span') || {}).textContent) : 0); };
  /* booking pages run on UAE time (+04:00); show the visitor's own clock only when it differs */
  function yourTime(d, tm) {
    if (!d || !/^\d{1,2}:\d{2}/.test(tm || '')) return '';
    var y = d.getFullYear(), mo = ('0' + (d.getMonth() + 1)).slice(-2), da = ('0' + d.getDate()).slice(-2);
    var at = new Date(y + '-' + mo + '-' + da + 'T' + ('0' + tm).slice(-5) + ':00+04:00'); if (isNaN(at)) return '';
    if (-at.getTimezoneOffset() === 240) return '';
    var hm = ('0' + at.getHours()).slice(-2) + ':' + ('0' + at.getMinutes()).slice(-2), sameDay = at.getDate() === d.getDate();
    return '<small class="cctz">' + X('That is ', 'يعني ') + '<bdi dir="ltr">' + hm + '</bdi>' + (sameDay ? '' : ' ' + esc(dayName(at))) + X(' on your clock', ' بتوقيت جهازك') + '</small>';
  }
  /* deposit deadline only from the owner's own words, e.g. "deposit within 24 hours", "العربون خلال يوم" */
  function depositH(t) {
    t = String(t || '').replace(/[٠-٩]/g, function (c) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(c); });
    if (!/deposit|advance payment|pay in advance|عربون|دفعة مقدمة/i.test(t)) return 0;
    var W = { a: 1, an: 1, one: 1, two: 2, three: 3, twelve: 12, twenty: 20 }, m;
    if ((m = /within\s+(\d{1,3}|an?|one|two|three|twelve|twenty)[\s-]*(hours?|hrs?|h)\b/i.exec(t))) return +(W[m[1].toLowerCase()] || m[1]);
    if ((m = /within\s+(\d{1,2}|an?|one|two|three)[\s-]*days?\b/i.exec(t))) return 24 * +(W[m[1].toLowerCase()] || m[1]);
    if ((m = /خلال\s*(\d{1,3})\s*ساع/.exec(t))) return +m[1];
    if (/خلال\s*(ساعة|ساعه)/.test(t)) return 1;
    if (/خلال\s*يومين/.test(t)) return 48;
    if ((m = /خلال\s*(\d{1,2})\s*(يوم|ايام|أيام)/.exec(t))) return 24 * +m[1];
    if (/خلال\s*(يوم|اليوم)/.test(t)) return 24;
    return 0;
  }
  /* when you will hear back: only from the owner's own reply-time words ("we reply within 2 hours", "نرد خلال يومين") */
  function replyH(t) {
    t = String(t || '').replace(/[٠-٩]/g, function (x) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(x); });
    var W = { a: 1, an: 1, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, twelve: 12, 'twenty-four': 24 }, m;
    if ((m = /\b(?:reply|replies|respond|responds|answer|answers|get back|confirm|confirms|hear from us)\b[^.]{0,30}?\bwithin\s+(\d{1,3}|an?|one|two|three|four|five|six|twelve|twenty-four)\s*(?:working\s+|business\s+)?(hours?|hrs?|days?)\b/i.exec(t))) { var n = +(W[m[1].toLowerCase()] || m[1]); return { h: /^d/i.test(m[2]) ? n * 24 : n, day: /^d/i.test(m[2]) }; }
    if ((m = /(?:نرد|نرد عليك|نرجع لك|نأكد|نتواصل)[^.،]{0,20}?خلال\s*(\d{1,3})?\s*(ساعتين|ساعة|ساعات|يومين|يوم|أيام|ايام)/.exec(t))) {
      var u = m[2], k = m[1] ? +m[1] : (u === 'ساعتين' || u === 'يومين' ? 2 : 1), dd = /يوم|أيام|ايام/.test(u);
      return { h: dd ? k * 24 : k, day: dd };
    }
    return null;
  }
  function replyLine() {
    var pe = document.querySelector('.pol p'), r = replyH(pe ? pe.textContent : ''); if (!r || r.h > 24 * 14) return '';
    var u = new Date(Date.now() + r.h * 3600e3), hm = ('0' + u.getHours()).slice(-2) + ':' + ('0' + u.getMinutes()).slice(-2);
    var when = r.day ? esc(dayName(u)) : esc(dayName(u)) + X(', ', '، ') + '<bdi dir="ltr">' + hm + '</bdi>';
    return '<li class="ccchg ccrp">' + X('Expect their answer by <strong>' + when + '</strong>.', 'توقع ردهم قبل <strong>' + when + '</strong>.') + (C.phone ? ' <a class="ccrpa" data-nudge href="#">' + X('Not heard by then? Message them', 'ما ردّوا لين هالوقت؟ راسلهم') + '</a>' : '') + '</li>';
  }
  /* if the weather says no: lift the owner's own weather sentence out of the policy so it is not missed */
  function weatherLine() {
    var pe = document.querySelector('.pol p'); if (!pe) return '';
    var ss = pe.textContent.split(/(?<=[.!؟?。])\s+|\n+/), re = /\b(weather|wind|windy|winds|rain|rains|rainy|storms?|sandstorms?|dust|dusty|fog|foggy|extreme heat|sea state|rough sea|waves?)\b|(^|[\s،.(])(ال)?(طقس|جو|رياح|الريح|ريح قوية|مطر|أمطار|امطار|عاصفة|غبار|ضباب|موج|حر شديد)(?=$|[\s،.؟!)])/i;
    var hit = ss.filter(function (x) { return re.test(x); }).slice(0, 2).map(function (x) { return x.trim(); }).filter(Boolean);
    if (!hit.length) return '';
    var arP = X(0, 1), same = hit.filter(function (x) { return /[\u0600-\u06ff]/.test(x) === !!arP; }); if (same.length) hit = same.slice(0, 1); else hit = hit.slice(0, 1);
    return '<li class="ccchg ccwx"><strong>' + X('If the weather says no:', 'لو الجو ما يسمح:') + '</strong> <span dir="auto">' + esc(maskIds(hit.join(' '))) + '</span></li>';
  }
  /* before you come, with a real deadline: the owner's own "– 1 day before" lines become "by Saturday 26 December, 11:30" */
  function prepLead(t) {
    var W = { a: 1, an: 1, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, twelve: 12, 'twenty four': 24 };
    var m = t.match(/\b(\d{1,3}|a|an|one|two|three|four|five|six|twelve|twenty four)\s*(hours?|hrs?|days?|nights?)\s*(before|ahead|earlier)\b/i);
    if (m) { var n = /^\d/.test(m[1]) ? +m[1] : W[m[1].toLowerCase()]; return /^h/i.test(m[2]) ? n : n * 24; }
    if (/\b(the )?(night|day|evening) before\b/i.test(t)) return /night|evening/i.test(t) ? -1 : 24;
    var t2 = t.replace(/[٠-٩]/g, function (c) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(c); });
    if (/قبل\s*يومين/.test(t2)) return 48; if (/قبل\s*بيوم|قبل\s*يوم|اليوم\s*اللي\s*قبل/.test(t2)) return 24; if (/قبل\s*ساعتين/.test(t2)) return 2; if (/قبل\s*ساع[ةه](?!\S)/.test(t2)) return 1;
    if (/(الليلة|ليلة)\s*(اللي\s*)?قبل/.test(t2)) return -1;
    var a = t2.match(/قبل\s*(\d{1,3})\s*(ساعات|ساعة|ساعه|أيام|ايام|يوم)/); if (a) return /ساع/.test(a[2]) ? +a[1] : +a[1] * 24;
    return 0;
  }
  /* dates after your visit: the owner's own "– after 2 weeks" / "بعد 3 أيام" steps become real dates from the booked day */
  function afterDays(t) {
    var W = { a: 1, an: 1, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, ten: 10 };
    var m = t.match(/\b(?:after|in|from)\s+(\d{1,3}|a|an|one|two|three|four|five|six|seven|ten)\s*(days?|weeks?|months?)\b|\b(\d{1,3}|one|two|three|four|five|six|seven|ten)\s*(days?|weeks?|months?)\s+(?:later|after)\b/i);
    if (m) { var n = m[1] || m[3], u = m[2] || m[4]; n = /^\d/.test(n) ? +n : W[n.toLowerCase()]; return /^w/i.test(u) ? n * 7 : /^m/i.test(u) ? n * 30 : n; }
    var t2 = t.replace(/[٠-٩]/g, function (c) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(c); });
    if (/بعد\s*أسبوعين|بعد\s*اسبوعين/.test(t2)) return 14; if (/بعد\s*(أسبوع|اسبوع)(?!\S)/.test(t2)) return 7; if (/بعد\s*يومين/.test(t2)) return 2; if (/بعد\s*شهرين/.test(t2)) return 60; if (/بعد\s*شهر(?!\S)/.test(t2)) return 30; if (/بعد\s*يوم(?!\S)/.test(t2)) return 1;
    var a = t2.match(/بعد\s*(\d{1,3})\s*(أيام|ايام|يوم|أسابيع|اسابيع|أسبوع|اسبوع|شهور|أشهر|شهر)/); if (a) return /سب|سابيع/.test(a[2]) ? +a[1] * 7 : /شه/.test(a[2]) ? +a[1] * 30 : +a[1];
    return 0;
  }
  /* best times to visit: the owner's own line for the chosen time ("Weekday mornings – quieter") shows on the request card */
  /* for now, we are at…: a temporary place until the owner's date; the request card says where to go on the booked day */
  /* "we never…" promises from the owner's "Book only through" section, kept on the request card against fake messages */
  function neverBlock() {
    var ls = [].map.call(document.querySelectorAll('.xs-only .ponp'), function (x) { var t = x.textContent.trim().replace(/^(we\s+(will\s+)?never|we\s+(do\s+not|don.?t)|never)\s+/i, ''); return t.charAt(0).toUpperCase() + t.slice(1); }).filter(Boolean).slice(0, 4);
    if (!ls.length) return '';
    return '<div class="ccpb ccnv"><b>' + X('They will never', 'ما بيطلبون منك أبداً') + '</b><ul class="ccpl">' + ls.map(function (t) { return '<li dir="auto">' + esc(maskIds(t)) + '</li>'; }).join('') + '</ul><p class="ccaftn">' + X('Not sure a message is from them? Check with them first, on the number on this page.', 'مب متأكد إن المسج منهم؟ تأكد وياهم أول، على الرقم اللي في هالصفحة.') + '</p></div>';
  }
  function tempInfo() {
    var el = document.querySelector('.ptmp[data-until]'); if (!el) return null; var sec = el.closest('section'); if (sec && sec.hidden) return null;
    return { until: new Date(el.getAttribute('data-until') + 'T23:59:59'), first: (el.querySelector('.ptmpu') || {}).textContent || '', place: [].map.call(el.querySelectorAll('.ptmpl'), function (x) { return x.textContent.trim(); }).filter(Boolean) };
  }
  function tempLine(d) {
    var t = tempInfo(); if (!t || !d || !t.place.length) return '';
    var on = d <= t.until;
    return '<div class="ccpb ccbt"><b>' + X('Where for your visit', 'وين موعدك') + '</b><p dir="auto">' + (on ? esc(maskIds(t.place.join(' · '))) : X('By your day they are back at their usual place.', 'يوم موعدك بيكونون رجعوا لمكانهم المعتاد.')) + '</p><p class="ccaftn" dir="auto">' + X('For now, they are at a temporary place (' , 'حالياً هم في مكان مؤقت (') + esc(t.first.trim()) + ').</p></div>';
  }
  function btMatch(lab, d, mins) {
    var t = ' ' + String(lab || '').toLowerCase().replace(/[٠-٩]/g, function (c) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(c); }) + ' ', cue = 0, ok = true, m;
    var hm = function (h, mi, ap) { h = +h; mi = +(mi || 0); if (ap === 'pm' && h < 12) h += 12; if (ap === 'am' && h === 12) h = 0; return h * 60 + mi; };
    if ((m = /(\d{1,2})(?::(\d{2}))?\s*(am|pm)?\s*[–—\-]\s*(\d{1,2})(?::(\d{2}))?\s*(am|pm)?/.exec(t))) { cue++; var a = hm(m[1], m[2], m[3] || m[6]), b = hm(m[4], m[5], m[6]); if (b <= a) b += 720; if (b <= a) b += 720; ok = ok && mins >= a && mins < b; }
    else {
      var P = [[/morning|الصبح|الصباح|صباحا/, 360, 720], [/lunch|الغدا/, 720, 900], [/afternoon|بعد الظهر|الظهر|العصر/, 720, 1080], [/evening|المسا|المساء|مساء|المغرب/, 1020, 1260], [/night|الليل|بالليل/, 1140, 1440]];
      var hitP = P.filter(function (x) { return x[0].test(t); });
      if (hitP.length) { cue++; ok = ok && hitP.some(function (x) { return mins >= x[1] && mins < x[2]; }); }
    }
    var wd = d.getDay(), D = [[/sunday|الاحد|الأحد/, 0], [/monday|الاثنين|الإثنين/, 1], [/tuesday|الثلاثاء/, 2], [/wednesday|الاربعاء|الأربعاء/, 3], [/thursday|الخميس/, 4], [/friday|الجمعة|الجمعه/, 5], [/saturday|السبت/, 6]];
    var hitD = D.filter(function (x) { return x[0].test(t); });
    if (hitD.length) { cue++; ok = ok && hitD.some(function (x) { return x[1] === wd; }); }
    else if (/weekend|الويكند|نهاية الاسبوع|نهاية الأسبوع|العطلة/.test(t)) { cue++; ok = ok && (wd === 6 || wd === 0); }
    else if (/weekday|أيام الأسبوع|ايام الاسبوع|وسط الاسبوع|وسط الأسبوع|أيام الدوام/.test(t)) { cue++; ok = ok && wd >= 1 && wd <= 5; }
    return cue > 0 && ok;
  }
  function busyLine(d, tm) {
    if (!d || !/^\d{1,2}:\d{2}/.test(tm || '')) return '';
    var mins = +tm.split(':')[0] * 60 + +tm.split(':')[1];
    var r = [].slice.call(document.querySelectorAll('.xs-besttimes .prow')).filter(function (e) { var s = e.querySelector('span'); return s && btMatch(s.textContent, d, mins); })[0];
    if (!r) return '';
    var lab = r.querySelector('span').textContent.trim(), det = r.querySelector('b') ? r.querySelector('b').textContent.trim() : '';
    return '<div class="ccpb ccbt"><b>' + X('Around your time', 'وقت موعدك') + '</b><p dir="auto">' + esc(maskIds(det || lab)) + '</p><p class="ccaftn">' + X('In their own words (' + lab + ').', 'بكلامهم (' + lab + ').') + '</p></div>';
  }
  function whoLine(d, tm) {
    if (!d || !/^\d{1,2}:\d{2}/.test(tm || '')) return '';
    var mins = +tm.split(':')[0] * 60 + +tm.split(':')[1];
    var r = [].slice.call(document.querySelectorAll('.xs-whohours .prow')).filter(function (e) { var s = e.querySelector('span'); return s && btMatch(s.textContent, d, mins); })[0];
    if (!r) return '';
    var lab = r.querySelector('span').textContent.trim(), det = r.querySelector('b') ? r.querySelector('b').textContent.trim() : '';
    return '<div class="ccpb ccbt ccwho"><b>' + X('Who this time is for', 'هالوقت لمين') + '</b><p dir="auto"><strong>' + esc(maskIds(det || lab)) + '</strong></p><p class="ccaftn">' + X('In their own words (' + lab + '). Pick another time if this is not for you.', 'بكلامهم (' + lab + '). اختار وقت ثاني لو ما يناسبك.') + '</p></div>';
  }
  function menuLine(d, tm) {
    if (!d || !/^\d{1,2}:\d{2}/.test(tm || '')) return '';
    var mins = +tm.split(':')[0] * 60 + +tm.split(':')[1];
    var r = [].slice.call(document.querySelectorAll('.xs-menuhours .prow')).filter(function (e) { var s = e.querySelector('span'); return s && btMatch(s.textContent, d, mins); })[0];
    if (!r) return '';
    var lab = r.querySelector('span').textContent.trim(), det = r.querySelector('b') ? r.querySelector('b').textContent.trim() : '';
    return '<div class="ccpb ccbt ccmenu"><b>' + X('Served at this time', 'اللي ينقدم في هالوقت') + '</b><p dir="auto"><strong>' + esc(maskIds(det || lab)) + '</strong></p><p class="ccaftn">' + X('In their own words (' + lab + ').', 'بكلامهم (' + lab + ').') + '</p></div>';
  }
  function afterBlock(d) {
    if (!d) return '';
    var out = [].slice.call(document.querySelectorAll('.xs-after li')).map(function (e) {
      var t = e.textContent.trim(), n = afterDays(t); if (!n || n > 400) return '';
      var on = new Date(d.getTime()); on.setDate(on.getDate() + n);
      var what = t.replace(/\s*[–—-]?\s*\(?\b(?:after|in|from)\s+(\d{1,3}|a|an|one|two|three|four|five|six|seven|ten)\s*(days?|weeks?|months?)\b\)?\.?/i, '').replace(/\s*[–—-]?\s*\b(\d{1,3}|one|two|three|four|five|six|seven|ten)\s*(days?|weeks?|months?)\s+(later|after)\b\.?/i, '').replace(/\s*[–—-]?\s*بعد\s*([٠-٩\d]{1,3}\s*)?(أسبوعين|اسبوعين|أسبوع|اسبوع|يومين|شهرين|شهر|يوم|أيام|ايام|أسابيع|اسابيع|شهور|أشهر)/, '').trim() || t;
      return '<li><strong>' + X('From ', 'من ') + esc(dayName(on)) + ':</strong> <span dir="auto">' + esc(maskIds(what)) + '</span></li>';
    }).filter(Boolean).slice(0, 4);
    return out.length ? '<div class="ccpb ccaft"><b>' + X('After your visit', 'بعد موعدك') + '</b><ul class="ccpl">' + out.join('') + '</ul><p class="ccaftn">' + X('Dates come from their own words. They confirm with you.', 'التواريخ من كلامهم. هم يأكدونها وياك.') + '</p></div>' : '';
  }
  function prepBlock(d, tm) {
    if (!d || !/^\d{1,2}:\d{2}/.test(tm || '')) return '';
    var li = [].slice.call(document.querySelectorAll('.xs-before li, .xs-before p')); if (!li.length) return '';
    var at = new Date(d.getTime()); at.setHours(+tm.split(':')[0], +tm.split(':')[1], 0, 0);
    var out = li.map(function (e) {
      var t = e.textContent.trim(), h = prepLead(t); if (!h) return '';
      var by = new Date(at.getTime()); if (h === -1) { by.setDate(by.getDate() - 1); by.setHours(21, 0, 0, 0); } else by = new Date(at.getTime() - h * 3600e3);
      var what = t.replace(/\s*[–—-]?\s*\(?\b(\d{1,3}|a|an|one|two|three|four|five|six|twelve|twenty four)\s*(hours?|hrs?|days?|nights?)\s*(before|ahead|earlier)\b\)?\.?/i, '').replace(/\s*[–—-]?\s*\(?\b(the )?(night|day|evening) before\b\)?\.?/i, '').replace(/\s*[–—-]?\s*(قبل\s*(بيوم|يوم|يومين|ساعتين|ساع[ةه]|[٠-٩\d]{1,3}\s*(ساعات|ساعة|ساعه|أيام|ايام|يوم))|(الليلة|ليلة)\s*(اللي\s*)?قبل|اليوم\s*اللي\s*قبل)/, '').trim() || t;
      var hm = ('0' + by.getHours()).slice(-2) + ':' + ('0' + by.getMinutes()).slice(-2);
      var when = by.getTime() <= Date.now() ? X('As soon as you can', 'بأسرع وقت') : X('By ', 'قبل ') + esc(dayName(by)) + X(', ', '، ') + '<bdi dir="ltr">' + hm + '</bdi>';
      return '<li><strong>' + when + ':</strong> <span dir="auto">' + esc(maskIds(what)) + '</span></li>';
    }).filter(Boolean).slice(0, 4);
    return out.length ? '<div class="ccpb ccprep"><b>' + X('Before you come', 'جهّز هالأشياء') + '</b><ul class="ccpl">' + out.join('') + '</ul></div>' : '';
  }
  function depositLine(d, tm) {
    var pe = document.querySelector('.pol p'), h = depositH(pe ? pe.textContent : ''); if (!h) return '';
    var u = new Date(Date.now() + h * 3600e3);
    if (d && /^\d{1,2}:\d{2}/.test(tm || '')) { var at = new Date(d.getTime()); at.setHours(+tm.split(':')[0], +tm.split(':')[1], 0, 0); if (at < u) u = at; }
    var hm = ('0' + u.getHours()).slice(-2) + ':' + ('0' + u.getMinutes()).slice(-2);
    return '<li class="ccchg">' + X('Deposit: send it by <strong>' + esc(dayName(u)) + ', ' + hm + '</strong>, or the time may go back to others.', 'العربون: أرسله قبل <strong>' + esc(dayName(u)) + '، ' + hm + '</strong>، ولا ممكن يرجع الوقت لغيرك.') + (C.phone ? ' <a class="ccrpa" data-depsent href="#">' + X('Sent it? Tell them, with your screenshot', 'أرسلته؟ خبّرهم مع صورة التحويل') + '</a>' : '') + '</li>';
  }
  /* minimum group, only from the owner's own words: "runs with at least 4 people, we confirm 2 days before", "يمشي بحد أدنى 4 أشخاص، نأكد قبل يومين" */
  function minGroup(t) {
    t = String(t || '').replace(/[٠-٩]/g, function (c) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(c); });
    var m = /(?:runs|goes ahead|go ahead|guaranteed|happens)\s+(?:only\s+)?with\s+(?:at\s+least|a\s+minimum\s+of|min(?:imum)?\.?)\s*(\d{1,3})/i.exec(t) ||
      (/go(?:es)?\s+ahead|\bruns?\b|confirm|cancel/i.test(t) && /minimum\s+(?:of\s+)?(\d{1,3})\s+(?:people|persons|guests|travell?ers|participants|players|students|kids|children)/i.exec(t)) ||
      /(?:بحد\s*أدنى|حد\s*أدنى|بحد\s*ادنى|على\s*الأقل|عالأقل)\s*(\d{1,3})\s*(?:أشخاص|اشخاص|شخص|نفر|ضيوف|ضيف|لاعب|طلاب|طالب)/.exec(t);
    if (!m || +m[1] < 2) return null;
    var h = 0, c;
    if ((c = /confirm\w*\s+(?:it\s+|this\s+)?(\d{1,2})\s*(days?|hours?|hrs?)\s+before/i.exec(t))) h = +c[1] * (/^d/i.test(c[2]) ? 24 : 1);
    else if (/confirm\w*[^.]{0,20}the\s+day\s+before/i.test(t)) h = 24;
    else if ((c = /نأكد\S*\s*(?:لك\s*)?قبل\s*(\d{1,2})\s*(يوم|أيام|ايام|ساع)/.exec(t))) h = +c[1] * (/^ساع/.test(c[2]) ? 1 : 24);
    else if (/نأكد\S*\s*(?:لك\s*)?قبل\s*يومين/.test(t)) h = 48;
    else if (/نأكد\S*\s*(?:لك\s*)?قبل\s*(بيوم|يوم)/.test(t)) h = 24;
    return { n: +m[1], h: h };
  }
  function minLine(d, tm) {
    var pe = document.querySelector('.pol p'), g = minGroup(pe ? pe.textContent : ''); if (!g) return '';
    var when = '';
    if (g.h && d && /^\d{1,2}:\d{2}/.test(tm || '')) {
      var u = new Date(d.getTime()); u.setHours(+tm.split(':')[0], +tm.split(':')[1], 0, 0); u = new Date(u.getTime() - g.h * 3600e3);
      if (u > new Date()) when = ('0' + u.getHours()).slice(-2) + ':' + ('0' + u.getMinutes()).slice(-2), when = { d: u, t: when };
    }
    return '<li class="ccchg">' + X('It runs with at least ' + g.n + ' people' + (when ? '; they tell you by <strong>' + esc(dayName(when.d)) + ', ' + when.t + '</strong> if it goes ahead.' : '; they tell you if it goes ahead.'),
      'يمشي بحد أدنى ' + g.n + ' أشخاص' + (when ? '، ويبلغونك قبل <strong>' + esc(dayName(when.d)) + '، ' + when.t + '</strong> إذا بيمشي.' : '، ويبلغونك إذا بيمشي.')) + '</li>';
  }
  /* how long they wait for late arrivals, only from the owner's words: "we wait 10 minutes", "more than 15 minutes late", "ننتظر 10 دقايق" */
  function graceM(t) {
    t = String(t || '').replace(/[٠-٩]/g, function (c) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(c); });
    var m = /(?:we\s+(?:can\s+)?(?:wait|hold\s+(?:your|the)\s+(?:time|slot|table|booking))(?:\s+for)?(?:\s+up\s+to)?)\s*(\d{1,2})\s*(?:min|minutes|mins)\b/i.exec(t) ||
      /(?:more\s+than|over)\s*(\d{1,2})\s*(?:min|minutes|mins)\s+late/i.exec(t) ||
      /late\s+by\s+(?:more\s+than\s+)?(\d{1,2})\s*(?:min|minutes|mins)/i.exec(t) ||
      /(\d{1,2})\s*(?:min|minutes|mins)\s+(?:grace|late)/i.exec(t) ||
      /ننتظر\S*\s*(?:لين\s*|حتى\s*)?(\d{1,2})\s*(?:دقيقة|دقايق|دقائق|دقيقه)/.exec(t) ||
      /(?:تأخير|تأخرت|التأخير|تأخر)\s*(?:أكثر\s*من|اكثر\s*من|فوق)\s*(\d{1,2})\s*(?:دقيقة|دقايق|دقائق|دقيقه)/.exec(t);
    var n = m ? +m[1] : 0; return n >= 3 && n <= 60 ? n : 0;
  }
  function holdLine(d, tm) {
    var pe = document.querySelector('.pol p'), g = graceM(pe ? pe.textContent : ''); if (!g || !/^\d{1,2}:\d{2}/.test(tm || '')) return '';
    var m = (+tm.split(':')[0]) * 60 + (+tm.split(':')[1]) + g, hm = ('0' + (Math.floor(m / 60) % 24)).slice(-2) + ':' + ('0' + (m % 60)).slice(-2);
    return '<li class="ccchg">' + X('They hold your time until <strong>' + hm + '</strong>. Running late? Message them.', 'يمسكون موعدك لين <strong>' + hm + '</strong>. بتتأخر؟ راسلهم.') + '</li>';
  }
  function untilLine(d, tm) {
    /* sentences about the business confirming, a deposit or same-day booking are not the change rule */
    var pe = document.querySelector('.pol p'), pt = String(pe ? pe.textContent : '').split(/(?<=[.!?؟\n])\s*/).filter(function (x) { return !/confirm|نأكد|نبلغ|deposit|عربون|same[\s-]*day|نفس اليوم/i.test(x); }).join(' '), h = noticeH(pt); if (!h || !d || !/^\d{1,2}:\d{2}/.test(tm || '')) return '';
    var at = new Date(d.getTime()); at.setHours(+tm.split(':')[0], +tm.split(':')[1], 0, 0); var u = new Date(at.getTime() - h * 3600e3);
    var hm = ('0' + u.getHours()).slice(-2) + ':' + ('0' + u.getMinutes()).slice(-2);
    if (u <= new Date()) return '<li class="ccchg">' + X('Their change window has already passed, so message them about any change.', 'وقت التغيير عندهم راح، فراسلهم لو تبا تغيّر شي.') + '</li>';
    return '<li class="ccchg">' + X('Free to change until <strong>' + esc(dayName(u)) + ', ' + hm + '</strong>.', 'تقدر تغيّر لين <strong>' + esc(dayName(u)) + '، ' + hm + '</strong>.') + '</li>';
  }
  if (ok) new MutationObserver(function () {
    if (!ok.classList.contains('show') || ok.querySelector('.cc')) return;
    var otx = $('okText'), om = otx && /(\d{4})-(\d{2})-(\d{2})/.exec(otx.textContent);
    if (om) otx.textContent = otx.textContent.replace(om[0], dayName(new Date(+om[1], +om[2] - 1, +om[3])));
    /* the card below already shows service, day and time: keep only the next step, in the page language */
    if (otx) otx.textContent = C.phone ? X('WhatsApp opens so you can send it.', 'الواتساب بيفتح عشان ترسله.') : X((C.name || 'They') + ' will contact you to confirm.', (C.name || 'المكان') + ' بيتواصلون وياك عشان يأكدون.');
    var ref = 'PX-' + Math.random().toString(36).slice(2, 7).toUpperCase();
    var d = $('dt').value ? new Date($('dt').value + 'T00:00') : null;
    var cc = document.createElement('div'); cc.className = 'cc';
    var vw = typeof VW !== 'undefined' && VW ? VW : '';
    cc.innerHTML = '<div class="cch"><span>' + esc(C.name || '') + '</span><small>' + X('Reference', 'رقم المرجع') + ' <b>' + ref + '</b></small></div>' +
      '<p class="ccs">' + esc($('sv') ? $('sv').value : '') + '</p><p class="cct">' + (d ? esc(dayName(d)) : '') + ' · <bdi dir="ltr">' + esc($('tm').value) + (function (e) { return e ? '–' + e : ''; })(endOf($('sv') ? $('sv').value : '', $('tm').value)) + '</bdi>' + yourTime(d, $('tm').value) + '</p>' +
      (typeof FORL !== 'undefined' && FORL ? '<p class="ccfor"><span>' + X('For: ', 'الموعد حق: ') + '</span><span class="ccfv">' + esc(FORL.replace(/^(For: |الموعد حق: )/, '')) + '</span></p>' : '') +
      (typeof BKT !== 'undefined' && BKT.length ? '<p class="ccbk"><span>' + X('If that is taken: ', 'لو مب فاضي: ') + '</span>' + BKT.map(function (b, i) { return '<bdi>' + (i + 1) + ') ' + esc(dayName(b.d)) + ' · <bdi dir="ltr">' + b.t + '</bdi></bdi>'; }).join(X(', ', '، ')) + '</p>' : '') +
      (vw ? '<p class="ccvw"><span>' + X('Visit words: ', 'كلمتين الزيارة: ') + '</span><b>' + esc(vw) + '</b><small>' + X('The person who comes to you will say these two words at the door.', 'اللي بيوصلك بيقول هالكلمتين عند الباب.') + '</small></p>' : '') +
      '<ol class="ccn"><li>' + X('Your request goes to ' + (C.name || 'the business') + '.', 'طلبك يوصل لـ ' + (C.name || 'المكان') + '.') + '</li><li>' + X('They confirm it with you. Until then it is a request, not a booking.', 'يأكدونه وياك. لين ذاك الوقت هو طلب، مب حجز.') + '</li>' + '<li>' + X('Add it to your calendar so you get a reminder.', 'ضيفه لتقويمك عشان يوصلك تذكير.') + '</li></ol>' +
      (function (pl) { return pl ? '<div class="ccpb"><b>' + X('By their policy', 'حسب سياستهم') + '</b><ul class="ccpl">' + pl + '</ul></div>' : ''; })(replyLine() + weatherLine() + minLine(d, $('tm').value) + holdLine(d, $('tm').value) + depositLine(d, $('tm').value) + untilLine(d, $('tm').value) + lightLine(d, $('tm').value)) + tempLine(d) + whoLine(d, $('tm').value) + menuLine(d, $('tm').value) + busyLine(d, $('tm').value) + prepBlock(d, $('tm').value) + afterBlock(d) + neverBlock();
    /* change, not cancel: one calm way to ask to move this request, with the reference and the time it is for */
    if (C.phone) {
      var mv = document.createElement('div'); mv.className = 'ccmv';
      var was = (d ? dayName(d) : '') + ' ' + $('tm').value;
      mv.innerHTML = '<span>' + X('Need another time?', 'تبا وقت ثاني؟') + '</span><button type="button" class="pkw" data-move>' + X('Ask to move it', 'اطلب تغيير الموعد') + '</button>';
      mv.querySelector('[data-move]').addEventListener('click', function () {
        var t = X('Hello, please move my request ' + ref + ' (' + was + ') to another time. Which times are free?', 'السلام عليكم، ممكن تغيرون طلبي ' + ref + ' (' + was + ') لوقت ثاني؟ شو الأوقات الفاضية؟');
        window.open('https://wa.me/' + C.phone + '?text=' + encW(t), '_blank');
      });
      cc.appendChild(mv);
    }
    /* show at the desk: the same request, big and calm, for the front desk or the door */
    (function () {
      var bt = document.createElement('button'); bt.type = 'button'; bt.className = 'pkw ccdk'; bt.textContent = X('Show at the desk', 'اعرضه عند الكاونتر');
      var dg = document.createElement('dialog'); dg.className = 'dkv'; dg.setAttribute('aria-label', X('Request to show at the desk', 'الطلب للعرض عند الكاونتر'));
      dg.innerHTML = '<p class="dkn">' + esc(C.name || '') + '</p><p class="dkr">' + ref + '</p><p class="dks">' + esc($('sv') ? $('sv').value : '') + '</p><p class="dkt">' + (d ? esc(dayName(d)) : '') + ' · <bdi dir="ltr">' + esc($('tm').value) + '</bdi></p>' + (FORL ? '<p class="dkf">' + esc(FORL) + '</p>' : '') + (VW ? '<p class="dkw">' + X('Visit words: ', 'كلمتين الزيارة: ') + esc(VW) + '</p>' : '') + '<p class="dkq">' + X('A request, waiting for their confirmation.', 'طلب، ينتظر تأكيدهم.') + '</p><button type="button" class="dkx">' + X('Close', 'سكّر') + '</button>';
      var wl = null; dg.addEventListener('close', function () { if (wl) { wl.release().catch(function () {}); wl = null; } bt.focus(); });
      dg.querySelector('.dkx').addEventListener('click', function () { dg.close(); });
      bt.addEventListener('click', function () { if (dg.showModal) dg.showModal(); else dg.setAttribute('open', ''); dg.querySelector('.dkx').focus(); try { if (navigator.wakeLock) navigator.wakeLock.request('screen').then(function (l) { wl = l; }).catch(function () {}); } catch (e) {} });
      var tl = document.createElement('div'); tl.className = 'cctools'; tl.setAttribute('role', 'group'); tl.innerHTML = '<p class="cctl" id="cctl">' + X('Keep it handy', 'خلّه قريب منك') + '</p>'; tl.setAttribute('aria-labelledby', 'cctl'); cc.appendChild(tl);
      tl.appendChild(bt); cc.appendChild(dg);
      /* let someone know: a ready message to a person you trust, with the day, time and place name only */
      var ls = document.createElement('button'); ls.type = 'button'; ls.className = 'pkw ccdk ccls'; ls.textContent = X('Let someone know', 'خبّر حد تثق فيه');
      ls.addEventListener('click', function () {
        var sv = $('sv') ? $('sv').value : '', tm = $('tm').value, en = endOf(sv, tm), home = typeof VW !== 'undefined' && VW;
        var when = (d ? dayName(d) : '') + ' ' + tm + (en ? '–' + en : '');
        var m = X('I have ' + (sv ? sv + ' ' : 'a visit ') + 'with ' + (C.name || 'a business') + (home ? ' at my place' : C.city ? ' in ' + C.city : '') + ', ' + when + '. I will message you when it is done.',
          'عندي ' + (sv ? sv + ' ' : 'موعد ') + 'مع ' + (C.name || 'مكان') + (home ? ' في البيت' : C.city ? ' في ' + C.city : '') + '، ' + when + '، وبطرشلك مسج لين أخلص.');
        if (navigator.share) { navigator.share({ text: m }).catch(function () {}); return; }
        window.open('https://wa.me/?text=' + encW(m), '_blank');
      });
      tl.appendChild(ls);
      /* read it to me: the device's own voice reads the visit aloud, for older, low-vision and low-literacy users */
      if ('speechSynthesis' in window && window.SpeechSynthesisUtterance) {
        var rd = document.createElement('button'); rd.type = 'button'; rd.className = 'pkw ccdk ccrd'; rd.setAttribute('aria-pressed', 'false'); rd.textContent = X('Read it to me', 'اقرا لي الموعد');
        rd.addEventListener('click', function () {
          var ss = window.speechSynthesis;
          if (rd.getAttribute('aria-pressed') === 'true') { ss.cancel(); rd.setAttribute('aria-pressed', 'false'); rd.textContent = X('Read it to me', 'اقرا لي الموعد'); return; }
          var sv = $('sv') ? $('sv').value : '', tm = $('tm').value, en = endOf(sv, tm);
          var parts = [X('Your request with ' + (C.name || 'the business') + '.', 'طلبك عند ' + (C.name || 'المكان') + '.'), (sv ? sv + '. ' : '') + (d ? dayName(d) : '') + X(', at ', '، الساعة ') + tm + (en ? X(' to ', ' لين ') + en : '') + '.'];
          var ap = cc.querySelector('.cca'); if (ap) parts.push(ap.textContent.replace(/(Open the map|افتح الخريطة)\.?/g, '').trim());
          [].forEach.call(cc.querySelectorAll('.ccprep li'), function (x) { parts.push(x.textContent.trim().replace(/([^.!?؟])$/, '$1.')); });
          parts.push(X('This is a request until they confirm it.', 'هذا طلب لين يأكدونه.'));
          var u = new SpeechSynthesisUtterance(maskIds(parts.join(' ')).replace(/\bPX-/g, 'P X ')); u.lang = X('en-GB', 'ar-AE'); u.rate = 0.95;
          var vs = ss.getVoices ? ss.getVoices() : []; var v = vs.filter(function (x) { return x.lang && x.lang.toLowerCase().indexOf(X('en', 'ar')) === 0; })[0]; if (v) u.voice = v;
          u.onend = u.onerror = function () { rd.setAttribute('aria-pressed', 'false'); rd.textContent = X('Read it to me', 'اقرا لي الموعد'); };
          ss.cancel(); ss.speak(u); rd.setAttribute('aria-pressed', 'true'); rd.textContent = X('Stop reading', 'وقّف القراءة');
        });
        tl.appendChild(rd);
      }
      /* text-only copy: a short plain summary that fits one SMS, for phones with no data or for pasting anywhere */
      var tx = document.createElement('button'); tx.type = 'button'; tx.className = 'pkw ccdk cctx'; tx.textContent = X('Copy as text', 'انسخه كنص');
      var to = document.createElement('div'); to.className = 'cctxo'; to.hidden = true;
      tx.addEventListener('click', function () {
        var sv = $('sv') ? $('sv').value : '', tm = $('tm').value;
        var t = maskIds((C.name || '') + ' · ' + (sv ? sv + ' · ' : '') + (d ? dayName(d) : '') + ' ' + tm + ' · ' + ref + ' · ' + X('request, not confirmed yet', 'طلب، للحين مب مأكد'));
        if (t.length > 160) t = t.slice(0, 159) + '…';
        to.innerHTML = '<p class="cctxt" dir="auto"></p><a class="ccrpa" href="sms:?&body=' + encodeURIComponent(t) + '">' + X('Send by SMS', 'أرسله SMS') + '</a>';
        to.firstChild.textContent = t; to.hidden = false;
        var ok2 = function () { tx.textContent = X('Copied ✓', 'انتسخ ✓'); setTimeout(function () { tx.textContent = X('Copy as text', 'انسخه كنص'); }, 2500); };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(ok2, function () {}); 
      });
      tl.appendChild(tx); tl.appendChild(to);
      /* invite your guests (events only): a ready invitation from the request; never the host's phone or address */
      if (C.ev) {
        var iv = document.createElement('button'); iv.type = 'button'; iv.className = 'pkw ccdk cciv'; iv.textContent = X('Invite your guests', 'اعزم ضيوفك');
        iv.addEventListener('click', function () {
          var sv = $('sv') ? $('sv').value : '', tm = $('tm').value, en = endOf(sv, tm), q = [C.name, C.city].filter(Boolean).join(' ');
          var m = X('You are invited! ', 'أنت معزوم! ') + (sv ? sv + ' · ' : '') + (d ? dayName(d) : '') + ' ' + tm + (en ? '–' + en : '') + ' · ' + (C.name || '') +
            (q ? '\n' + X('Map: ', 'الخريطة: ') + 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q) : '') +
            '\n(' + X('Booking requested; the time is final once ' + (C.name || 'they') + ' confirm.', 'الحجز طلب؛ الوقت يثبت لين يأكد ' + (C.name || 'المكان') + '.') + ')';
          m = maskIds(m);
          if (navigator.share) { navigator.share({ text: m }).catch(function () {}); return; }
          window.open('https://wa.me/?text=' + encW(m), '_blank');
        });
        tl.appendChild(iv);
      }
    })();
    cc.addEventListener('click', function (e) {
      var dp = e.target.closest('[data-depsent]');
      if (dp) { e.preventDefault(); var sv0 = $('sv') ? $('sv').value : '', dd = $('dt') && $('dt').value ? new Date($('dt').value + 'T12:00') : null;
        var md = X('Hello, I sent the deposit for request ' + ref + (sv0 ? ' (' + sv0 + ', ' : ' (') + (dd ? dayName(dd) + ' ' : '') + $('tm').value + '). My screenshot is attached.', 'السلام عليكم، أرسلت العربون حق طلب ' + ref + (sv0 ? ' (' + sv0 + '، ' : ' (') + (dd ? dayName(dd) + ' ' : '') + $('tm').value + '). صورة التحويل مرفقة.');
        window.open('https://wa.me/' + String(C.phone).replace(/[^0-9]/g, '') + '?text=' + encW(md), '_blank'); return; }
      var a = e.target.closest('[data-nudge]'); if (!a) return; e.preventDefault();
      var m = X('Hello, I sent request ' + ref + ' and have not heard back yet. Could you let me know?', 'السلام عليكم، أرسلت طلب ' + ref + ' وللحين ما وصلني رد. ممكن تخبروني؟');
      window.open('https://wa.me/' + String(C.phone).replace(/[^0-9]/g, '') + '?text=' + encW(m), '_blank');
    });
    ok.insertBefore(cc, ok.querySelector('p') || null);
  }).observe(ok, { attributes: true, attributeFilter: ['class'] });

  /* ---------- visit words: two plain words for a home visit, said at the door (no codes, no numbers) ---------- */
  var VW = '';
  document.addEventListener('submit', function (e) {
    if (!e.target || e.target.id !== 'f') return;
    var n = $('nt'); if (!n) return;
    var wl = n.value.split('\n').filter(function (y) { return /^(Where: |المكان: )/.test(y); })[0] || '';
    var home = /home|house|villa|flat|apartment|your place|بيت|بيتك|منزل|فيلا|شقة|عندك/i.test(wl) || !!document.querySelector('[data-access]') || !!($('wh') && $('wh').value === 'home');
    var A = 'كلمتين الزيارة: ', E = 'Visit words: ';
    var ls = n.value.split('\n').filter(function (y) { return y.indexOf(A) !== 0 && y.indexOf(E) !== 0; });
    if (home) {
      var c = [['Blue', 'زرقا', 'أزرق'], ['Green', 'خضرا', 'أخضر'], ['Gold', 'ذهبية', 'ذهبي'], ['White', 'بيضا', 'أبيض'], ['Red', 'حمرا', 'أحمر'], ['Silver', 'فضية', 'فضي']], o = [['palm', 'نخلة', 1], ['falcon', 'صقر', 0], ['pearl', 'لولوة', 1], ['dune', 'كثيب', 0], ['lantern', 'فنر', 0], ['dhow', 'محمل', 0], ['moon', 'قمرة', 1], ['rose', 'وردة', 1]];
      var r = new Uint8Array(2); if (window.crypto && crypto.getRandomValues) crypto.getRandomValues(r); else { r[0] = Math.random() * 255; r[1] = Math.random() * 255; }
      var ci = c[r[0] % c.length], oi = o[r[1] % o.length];
      VW = X(ci[0] + ' ' + oi[0], oi[1] + ' ' + (oi[2] ? ci[1] : ci[2]));
      ls.push(X(E, A) + VW);
    } else VW = '';
    n.value = ls.filter(Boolean).join('\n');
  }, true);

  /* ---------- book by voice ---------- */
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (SR) {
    var vb = document.createElement('div'); vb.className = 'vbx';
    var vlang = AR ? 'ar-AE' : 'en-US';
    var first = ($('sv') && $('sv').options[0] ? $('sv').options[0].text : X('An appointment', 'موعد')).slice(0, 40);
    vb.innerHTML = '<button type="button" id="vbGo"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>' + X('Book by voice', 'احجز بصوتك') + '</button>' +
      '<button type="button" class="l" id="vbLang" aria-label="' + X('Language you speak', 'اللغة اللي بتتكلم فيها') + '">' + (AR ? 'عربي' : 'English') + '</button>' +
      '<span class="h" id="vbH" aria-live="polite">' + X('Say it like: “' + first + ' tomorrow at 5 pm”', 'قول مثلاً: «' + first + ' باجر الساعة ٥ المسا»') + '</span>';
    form.insertBefore(vb, form.firstChild);
    $('vbLang').onclick = function () { vlang = vlang === 'en-US' ? 'ar-AE' : 'en-US'; this.textContent = vlang === 'en-US' ? 'English' : 'عربي'; };
    $('vbGo').onclick = function () {
      var r; try { r = new SR(); } catch (e) { return; }
      r.lang = vlang; r.interimResults = false; vb.classList.add('on'); $('vbH').textContent = X('Listening…', 'أسمعك…');
      r.onresult = function (e) { understand(e.results[0][0].transcript); };
      r.onerror = function () { $('vbH').textContent = X('I couldn’t hear that. Allow the microphone and try again.', 'ما سمعتك زين. اسمح للمايك وجرّب مرة ثانية.'); };
      r.onend = function () { vb.classList.remove('on'); };
      r.start();
    };
  }
  var AD = '٠١٢٣٤٥٦٧٨٩';
  // What a message asks for. No side effects; used by voice booking and by the chat.
  // Returns { o: service option, d: day, tt: 'HH:MM', part: [from,to] minutes, soon, name, phone, ask: question kind, intent }
  var AMON = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  var EMON = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
  var SYN = [[/تنظيف/, 'clean'], [/فحص|كشف/, 'check'], [/قص|قصة|حلاق/, 'cut'], [/صبغ/, 'colo'], [/مساج|تدليك/, 'massage'], [/تبييض/, 'whiten'], [/استشار/, 'consult'], [/أظافر|اظافر|مناكير|بديكير/, 'nail'], [/حنا|حناء/, 'henna'], [/زيارة|زياره/, 'visit'], [/تكييف|مكيف/, 'ac'], [/عرس|زواج/, 'wedding'], [/ميلاد/, 'birthday'], [/رموش/, 'lash'], [/حواجب/, 'brow'], [/علاج طبيعي/, 'physio'], [/درس|دروس|حصة/, 'lesson'], [/فيشل|فيشيال|تنظيف بشرة|بشرة/, 'facial'], [/تحليل|فحص دم|سحب دم/, 'blood'], [/أسنان|اسنان|ضرس/, 'dent'], [/سشوار|استشوار|بلوشوار/, 'blow'], [/غسيل سيارة|غسيل/, 'wash'], [/تكييف|مكيف/, 'ac'], [/مكياج|ميك اب/, 'makeup'], [/ليزر/, 'laser'], [/تصوير/, 'photo'], [/مدرب|تمرين/, 'train']];
  var stem = function (w) { return w.replace(/(ing|ings|es|s)$/, '').replace(/[^a-z0-9\u0600-\u06FF]/g, ''); };
  var near = function (a, b) { // one letter wrong, missing or extra
    if (Math.abs(a.length - b.length) > 1 || a.length < 5) return false;
    var i = 0, j = 0, e = 0;
    while (i < a.length && j < b.length) { if (a[i] === b[j]) { i++; j++; continue; } if (++e > 1) return false; if (a.length > b.length) i++; else if (b.length > a.length) j++; else { i++; j++; } }
    return e + (a.length - i) + (b.length - j) <= 1;
  };
  var at0 = function (d) { return new Date(d.getFullYear(), d.getMonth(), d.getDate()); };
  /* Arabizi (Arabic typed in Latin letters with 3/7/5/9 for ع/ح/خ/ص): common booking words become Arabic so the chat understands them; the customer's own words stay in the chat */
  var AZ = { abi: 'ابا', aby: 'ابا', abgha: 'ابغي', abga: 'ابغي', ab8a: 'ابغي', abghi: 'ابغي', ba3ad: 'بعد', ba3d: 'بعد', maw3ed: 'موعد', maw3id: 'موعد', mo3ad: 'موعد', mow3ed: 'موعد', '7ajz': 'حجز', '7jz': 'حجز', a7jiz: 'احجز', a7jez: 'احجز', a7joz: 'احجز', '7ajiz': 'احجز',
    bukra: 'باجر', bokra: 'باجر', bokrah: 'باجر', bukrah: 'باجر', bacher: 'باجر', bachir: 'باجر', baachir: 'باجر', baker: 'باجر', elyom: 'اليوم', alyom: 'اليوم', elyoum: 'اليوم', alyoum: 'اليوم', lyom: 'اليوم', ilyom: 'اليوم',
    '3al': 'الساعة', '3la': 'الساعة', '3ala': 'الساعة', sa3a: 'الساعة', sa3ah: 'الساعة', elsa3a: 'الساعة', alsa3a: 'الساعة', '9ba7': 'الصبح', sob7: 'الصبح', '9bh': 'الصبح', subh: 'الصبح', elsob7: 'الصبح', masa: 'المسا', msa: 'المسا', elmasa: 'المسا', '3asr': 'العصر', el3asr: 'العصر', '9o8r': 'الظهر', dhuhr: 'الظهر', '6ahr': 'الظهر', lail: 'الليل', ellail: 'الليل',
    sabt: 'السبت', elsabt: 'السبت', a7ad: 'الأحد', ela7ad: 'الأحد', ethnain: 'الاثنين', ithnain: 'الاثنين', elethnain: 'الاثنين', thalatha: 'الثلاثاء', ethelatha: 'الثلاثاء', arba3a: 'الأربعاء', larba3: 'الأربعاء', '5amees': 'الخميس', el5amees: 'الخميس', '5ames': 'الخميس', jum3a: 'الجمعة', ejum3a: 'الجمعة', eljum3a: 'الجمعة',
    wain: 'وين', wein: 'وين', wen: 'وين', cham: 'كم', chm: 'كم', kam: 'كم', s3r: 'سعر', si3r: 'سعر', elsi3r: 'السعر', shukran: 'شكرا', mashkoor: 'مشكور', mshkor: 'مشكور', na3am: 'نعم', eeh: 'ايوه', aiwa: 'ايوه', ee: 'ايوه', hee: 'هيه', la2: 'لا', tamam: 'تمام', zain: 'زين', '7elaga': 'حلاقة', '9bgh': 'صبغ', tanzeef: 'تنظيف', ana: 'انا', '3indi': 'عندي', '3endi': 'عندي', wa9t: 'وقت', wagt: 'وقت', fa9i: 'فاضي', fadi: 'فاضي', fadhi: 'فاضي', aqrab: 'اقرب', agrab: 'اقرب', '9a7': 'صح' };
  function arabizi(t) {
    t = String(t || ''); if (/[\u0600-\u06FF]/.test(t) || !/[a-z]/i.test(t)) return null;
    var hit = 0, mix = 0, out = t.split(/(\s+)/).map(function (w) { var k = w.toLowerCase().replace(/^[^a-z0-9]+|[^a-z0-9]+$/g, ''); if (AZ.hasOwnProperty(k)) { hit++; if (/[a-z]/.test(k) && /[2-9]/.test(k)) mix++; return AZ[k]; } return w; }).join('');
    return (mix >= 1 && hit >= 2) || hit >= 3 ? out.replace(/(^|\s)(el|il|al)(?=\s)/gi, '$1').replace(/\s{2,}/g, ' ') : null;
  }
  function parseSay(raw) {
    var t = ' ' + String(raw || '').replace(/[٠-٩]/g, function (c) { return AD.indexOf(c); }).replace(/[أإآ]/g, 'ا').toLowerCase().replace(/\s+/g, ' ') + ' ';
    var r = { o: null, d: null, tt: null, part: null, soon: false, name: '', phone: '', ask: '', intent: '' };
    var now = at0(new Date());
    // phone first, so its digits are not read as a time
    var pm = /(\+?\d[\d\s-]{7,16}\d)/.exec(t);
    if (pm && pm[1].replace(/\D/g, '').length >= 9) { r.phone = pm[1].replace(/[\s-]/g, '').slice(0, 16); t = t.replace(pm[1], ' '); }
    // name
    var nm = /(?:my name is|name is|name:|this is|i am|i'm|im|اسمي|انا اسمي|معك|معاك)\s+([a-z\u0600-\u06FF][a-z\u0600-\u06FF'’-]{1,20}(?:\s+[a-z\u0600-\u06FF][a-z\u0600-\u06FF'’-]{1,20}){0,2})/i.exec(String(raw || ''));
    if (nm && !/^(free|available|looking|interested|here|not|so|very|fine|good|ok|okay|busy|coming|late|sorry|asking|trying|new|a|an|the|in|at|on|going|wondering|after|from|calling|ready)\b/i.test(nm[1])) r.name = nm[1].replace(/\s+(and|و|,).*$/i, '').trim().slice(0, 40);
    // service: words shared with a service name (also near-misses and a few Arabic words)
    var sv = $('sv');
    if (sv) {
      var tw = t.split(/[\s,.!?،؟]+/).map(stem).filter(Boolean);
      SYN.forEach(function (s) { if (s[0].test(t)) tw.push(s[1]); });
      var best = null, score = 0;
      [].forEach.call(sv.options, function (o) {
        var w = o.text.toLowerCase().split(/[\s()\-–,/&]+/).map(stem).filter(function (x) { return x.length > 2 || /^ac$/.test(x); });
        var hit = w.filter(function (x) { return tw.some(function (y) { return y === x || (y.length > 3 && x.indexOf(y) === 0) || (x.length > 3 && y.indexOf(x) === 0) || near(x, y); }) || t.indexOf(x) >= 0 && x.length > 3; }).length;
        var s = hit / (w.length || 1);
        if (s > score) { score = s; best = o; }
      });
      if (best && score > 0) r.o = best;
    }
    // day
    var setD = function (d) { r.d = at0(d); };
    var plus = function (n) { var d = new Date(now); d.setDate(d.getDate() + n); return d; };
    var m;
    if ((m = /(\d{4})-(\d{1,2})-(\d{1,2})/.exec(t))) { setD(new Date(+m[1], +m[2] - 1, +m[3])); t = t.replace(m[0], ' '); }
    else if ((m = /\b(\d{1,2})[\/.](\d{1,2})(?:[\/.](\d{2,4}))?\b/.exec(t)) && +m[2] <= 12 && +m[1] <= 31 && !/[:]/.test(t.slice(m.index - 1, m.index))) {
      var y = m[3] ? (+m[3] < 100 ? 2000 + +m[3] : +m[3]) : now.getFullYear(), dd = new Date(y, +m[2] - 1, +m[1]);
      if (!m[3] && dd < now) dd.setFullYear(y + 1); setD(dd); t = t.replace(m[0], ' ');
    } else {
      var mon = -1, day = 0;
      for (var k = 0; k < 12 && mon < 0; k++) {
        var re1 = new RegExp('(\\d{1,2})(?:st|nd|rd|th)?\\s*(?:of\\s*)?(' + EMON[k] + '[a-z]*|' + AMON[k].replace(/[أإآ]/g, 'ا') + ')'), re2 = new RegExp('(' + EMON[k] + '[a-z]*)\\s*(\\d{1,2})(?:st|nd|rd|th)?\\b');
        var a1 = re1.exec(t), a2 = re2.exec(t);
        if (a1 && +a1[1] <= 31) { mon = k; day = +a1[1]; t = t.replace(a1[0], ' '); }
        else if (a2 && +a2[2] <= 31) { mon = k; day = +a2[2]; t = t.replace(a2[0], ' '); }
      }
      if (mon >= 0) { var md = new Date(now.getFullYear(), mon, day); if (md < now) md.setFullYear(md.getFullYear() + 1); setD(md); }
    }
    if (!r.d) {
      var EN = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'], EN3 = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
      var ARD = ['الاحد', 'الاثنين', 'الثلاثاء', 'الاربعاء', 'الخميس', 'الجمعة', 'السبت'];
      if (/day after tomorrow|بعد باجر|بعد باچر|بعد بكرة|بعد بكره|بعد بچر/.test(t)) setD(plus(2));
      else if (/\btoday\b|tonight|this evening|اليوم|الليلة|الليله/.test(t)) setD(now);
      else if (/tomorrow|tmrw|tmr|باجر|باچر|بكرة|بكره|غدا|بچر/.test(t)) setD(plus(1));
      else if ((m = /\bin (\d{1,2}) days?\b|بعد (\d{1,2}) (?:ايام|يوم)/.exec(t))) setD(plus(+(m[1] || m[2])));
      else if (/next week|الاسبوع الياي|الاسبوع الجاي|الأسبوع الياي|الاسبوع القادم/.test(t)) { var nw = plus(1); while (nw.getDay() !== 1) nw.setDate(nw.getDate() + 1); setD(nw); }
      else if (/weekend|الويكند|نهاية الاسبوع|آخر الاسبوع/.test(t)) { var we = new Date(now); while (we.getDay() !== 6) we.setDate(we.getDate() + 1); setD(we); }
      else for (var i = 0; i < 7; i++) if (new RegExp('\\b(' + EN[i] + '|' + EN3[i] + ')\\b').test(t) || t.indexOf(ARD[i]) >= 0 || t.indexOf(' ' + ARD[i].replace('ال', '') + ' ') >= 0) {
        var wd = new Date(now); wd.setDate(wd.getDate() + ((i - wd.getDay() + 7) % 7 || 7));
        setD(wd); break;
      }
    }
    // soonest
    if (/soonest|earliest|asap|as soon as|first (free|available)|any ?time|whenever|اقرب|أقرب|اسرع|أسرع|اي وقت|أي وقت|على طول|الحين|هالحين|(free|open|available) now|right now/.test(t)) r.soon = true;
    // part of the day, "after 5", "before 12"
    if (/morning|الصبح|الصباح|صباحا|الضحى/.test(t)) r.part = [360, 720];
    else if (/afternoon|بعد الظهر/.test(t)) r.part = [720, 1020];
    else if (/العصر|عصرا/.test(t)) r.part = [900, 1080];
    else if (/evening|after work|after office|المسا|المساء|مساء|المغرب|بعد الدوام/.test(t)) r.part = [1020, 1260];
    else if (/night|tonight|الليل|بالليل/.test(t)) r.part = [1140, 1440];
    if (/\bnoon\b|midday|الظهر/.test(t) && !/بعد الظهر|afternoon/.test(t)) r.tt = '12:00';
    var hm = function (h, mi, ap) { h = +h; mi = mi ? +mi : 0; if (/p|العصر|المسا|مساء|الليل|بالليل|المغرب/.test(ap || '') && h < 12) h += 12; else if (/a|الصبح|صباح/.test(ap || '') && h === 12) h = 0; else if (!ap && h < 8) h += 12; return h < 24 && mi < 60 ? h * 60 + mi : null; };
    if ((m = /(?:after|from|بعد|من) (?:the )?(?:الساعة |الساعه )?(\d{1,2})(?::(\d{2}))?\s*(am|pm|a\.m\.|p\.m\.)?/.exec(t)) && !/بعد (\d{1,2}) (ايام|يوم)/.test(t)) { var af = hm(m[1], m[2], m[3]); if (af != null) { r.part = [af, 1440]; t = t.replace(m[0], ' '); } }
    else if ((m = /(?:before|by|until|قبل) (?:الساعة |الساعه )?(\d{1,2})(?::(\d{2}))?\s*(am|pm|a\.m\.|p\.m\.)?/.exec(t))) { var bf = hm(m[1], m[2], m[3]); if (bf != null) { r.part = [0, bf]; t = t.replace(m[0], ' '); } }
    // a clock time: needs a cue (":", am/pm, "at", الساعة, a part of the day) so "2 people" is not read as 2 pm
    var half = /half past (\d{1,2})|(\d{1,2}) (?:and a half|و ?نص)/.exec(t), qtr = /quarter past (\d{1,2})|(\d{1,2}) (?:و ?ربع)/.exec(t);
    var TRX = /(?:\bat |@|الساعة |الساعه |ساعة )?(\d{1,2})(?:[:.](\d{2}))?\s*(a\.?m\.?|p\.?m\.?|o'?clock|الصبح|صباحا|العصر|المسا|مساء|الليل|بالليل|المغرب)?/g, cue = false;
    while ((m = TRX.exec(t))) {
      cue = !!(m[2] || m[3] || /(\bat |@|الساعة |الساعه |ساعة )\d/.test(m[0]) || /^\s*\d{1,2}([:.]\d{2})?\s*$/.test(t) || (r.part && !/^\s*(people|persons|guests|kids|children|adults|rooms|bedrooms|اشخاص|نفر|ضيوف|غرف)/.test(t.slice(m.index + m[0].trimEnd().length))));
      if (cue) break;
    }
    if (half || qtr) { var hh = +(half ? (half[1] || half[2]) : (qtr[1] || qtr[2])), base = hm(hh, half ? 30 : 15, (m && m[3]) || (r.part && r.part[0] >= 720 ? 'pm' : '')); if (base != null) r.tt = toT(base); }
    else if (m && cue && !r.tt) {
      var ap = m[3] || '';
      if (!ap && r.part && r.part[0] >= 720 && +m[1] < 12) ap = 'pm';
      var v = hm(m[1], m[2], ap);
      if (v != null) { r.tt = toT(Math.round(v / 5) * 5); if (r.part && r.part[1] < 1440 && r.part[0] === 0) r.part = null; }
    }
    if (r.tt && r.part && r.part[0] !== 0 && r.part[1] !== 1440) r.part = null;
    // questions and other wishes
    if (/how much|price|prices|cost|fee|charges?|rate|كم سعر|كم السعر|بكم|السعر|الاسعار|كم يكلف|كم الحساب|التكلفة/.test(t)) r.ask = 'price';
    else if (/what time do you|when do you (open|close)|opening|working hours|\bhours\b|are you open|open on|closed on|دوام|تفتحون|تسكرون|مفتوحين|مسكرين|متى تفتح|اوقات العمل/.test(t.replace(/بعد (ال)?دوام/g, ''))) r.ask = 'hours';
    else if (/where are you|where is|location|address|\bmap\b|directions|parking|وين|الموقع|موقعكم|العنوان|لوكيشن|مواقف/.test(t)) r.ask = 'where';
    else if (/get ready|prepare|preparation|before (my|the) (visit|appointment|test|session)|what (should|do) i (bring|do before)|fast(ing)?\b|اجهز|أجهز|استعد|أستعد|التجهيز|شو اسوي قبل|شو أسوي قبل|شو اييب|شو أييب|صيام|صايم/.test(t)) r.ask = 'prep';
    else if (/policy|refund|deposit|سياسة|استرجاع|عربون/.test(t)) r.ask = 'policy';
    if (!r.ask && TAGS0.some(function (g) { var w = g.l.toLowerCase().split(/\s+/)[0]; return w.length > 2 && t.indexOf(w) >= 0; }) || /ladies|women|female|family|families|kids|نسائي|نساء|حريم|عائلات|عائلي|اطفال|أطفال|يهال/.test(t) && TAGS0.length) r.ask = r.ask || 'tags';
    else if (!r.ask && /what (times|slots)|available|free times|what do you have|شو الاوقات|الاوقات الفاضية|متى فاضين|عندكم وقت|في وقت/.test(t) && !r.tt) r.ask = 'free';
    else if (!r.ask && /what (services|do you offer)|services|menu|list|how long|duration|شو عندكم|الخدمات|شو تقدمون|كم ياخذ|كم تاخذ|كم مدة|كم المدة|كم وقت ياخذ/.test(t) && !r.o) r.ask = 'services';
    if (/\bcancel|الغي|الغاء|كنسل|بلغي|بالغي|ببطل الموعد|مابا الموعد|ما ابا الموعد/.test(t) && r.ask !== 'policy') r.intent = 'cancel';
    else if (/\b(not now|not ready|maybe later|remind me( later)?|i'?ll book later|book (it )?later)\b|مب الحين|مو الحين|موب الحين|ذكرني|فكرني|بعدين احجز|احجز بعدين/.test(t)) r.intent = 'later';
    else if (/reschedule|change my (booking|appointment)|move my|اغير موعدي|اأجل|تأجيل|تاجيل|(^|\s)ا?ا?[أا]جل(\s|$)|اغير الموعد|ابدل الموعد|ابدل موعدي/.test(t)) r.intent = 'move';
    else if (/(talk|speak) to (a |someone|somebody|person|human|staff)|real person|call me|موظف|اكلم احد|اتصلوا/.test(t)) r.intent = 'human';
    else if (/^\s*(hi|hello|hey|hiya|good (morning|afternoon|evening)|salam|salaam|السلام|سلام|مرحبا|مرحبتين|هلا|هلا والله|اهلين|اهلا|صباح الخير|مساء الخير|شحالك|شحالكم)( عليكم| عليكم ورحمة الله| there| all| team| everyone)?[\s!.,؟?]*$/.test(t)) r.intent = 'hi';
    else if (/thank|thanks|thx|شكرا|مشكور|يعطيك العافيه|يعطيك العافية|تسلم/.test(t) && !/^\s*(no|nope|لا)\b|^\s*لا[ ،,]/.test(t)) r.intent = 'thanks';
    if (/\b(maybe|perhaps|probably|possibly|not sure|not certain|i think|or so|ish)\b|يمكن|ممكن يكون|مب متاكد|مو متاكد|ما ادري|مادري|مب اكيد|تقريبا|على ما اظن|اظن/.test(t)) r.unsure = true;
    return r;
  }
  function understand(raw) {
    var p = parseSay(raw), got = [], sv = $('sv'), svOk = !sv || sv.options.length < 2;
    if (p.o) { sv.value = p.o.value; got.push(p.o.text); svOk = true; }
    var d = p.d, m = p.tt;
    if (d) { setDay(d); got.push(d.toLocaleDateString(LOC, { weekday: 'long', day: 'numeric', month: 'long' })); }
    if (m) { $('tm').value = m; $('tm').dispatchEvent(new Event('change')); drawTimes(); got.push(m); }
    $('vbH').innerHTML = X('I heard: ', 'سمعت: ') + '“' + esc(raw) + '”' + (got.length ? ' → <b>' + esc(got.join(' · ')) + '</b>' : X(' Please choose below.', ' اختار من تحت.'));
    if (d && m && !svOk && typeof step === 'function') {
      // day and time understood, service not: ask for it rather than guess
      try { step(1); } catch (e) {}
      $('vbH').innerHTML += ' ' + X('Which service would you like?', 'أي خدمة تبا؟');
    } else if (d && m && typeof step === 'function') { try { if ($('dt').checkValidity() && (typeof dayCheck !== 'function' || dayCheck())) step(3); else step(2); } catch (e) {} }
  }

  /* ---------- share link + QR ---------- */
  var ft = document.querySelector('footer');
  if (ft) {
    var sh = document.createElement('div'); sh.className = 'shr';
    sh.innerHTML = '<button type="button" id="shLink">' + X('Share this page', 'شارك الصفحة') + '</button><button type="button" id="shQr">' + X('QR code', 'رمز QR') + '</button>';
    ft.parentNode.insertBefore(sh, ft);
    var online = /^https?:/.test(location.protocol);
    $('shLink').onclick = function () {
      if (!online) { alert(X('Your link appears once your page is online.', 'الرابط يطلع لين تصير صفحتك أونلاين.')); return; }
      var u = location.href.split('#')[0], b = this;
      if (navigator.share) navigator.share({ title: document.title, url: u }).catch(function () {});
      else if (navigator.clipboard) navigator.clipboard.writeText(u).then(function () { b.textContent = X('Link copied ✓', 'انتسخ الرابط ✓'); });
    };
    $('shQr').onclick = function () {
      var dlg = document.createElement('div'); dlg.className = 'qrd'; dlg.setAttribute('role', 'dialog'); dlg.setAttribute('aria-modal', 'true');
      dlg.innerHTML = '<div><b>' + X('Scan to book', 'امسح واحجز') + '</b><div id="qrc"></div><p>' +
        (online ? X('Print it, put it on your counter, or post it on Instagram and WhatsApp Status.', 'اطبعه، حطه عند الكاونتر، أو نزله في انستقرام وحالة الواتساب.') : X('The QR code appears once your page is online.', 'رمز QR يطلع لين تصير صفحتك أونلاين.')) +
        '</p><p style="margin-top:14px"><button type="button" class="btn" id="qrX">' + X('Close', 'سكّر') + '</button></p></div>';
      document.body.appendChild(dlg);
      var close = function () { dlg.remove(); };
      $('qrX').onclick = close; dlg.onclick = function (e) { if (e.target === dlg) close(); };
      $('qrX').focus();
      if (!online) return;
      var make = function () { try { new window.QRCode($('qrc'), { text: location.href.split('#')[0], width: 200, height: 200, colorDark: '#16120F', colorLight: '#ffffff' }); } catch (e) {} };
      if (window.QRCode) make();
      else { var sc = document.createElement('script'); sc.src = 'https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js'; sc.onload = make; document.head.appendChild(sc); }
    };
  }

  /* ---------- check your answers: change any part without starting again ---------- */
  var sumEl = $('sum');
  if (sumEl && typeof window.step === 'function') {
    var chk = document.createElement('div'); chk.className = 'chk';
    chk.innerHTML = '<button type="button" data-go="1">' + X('Change service', 'غيّر الخدمة') + '</button><button type="button" data-go="2">' + X('Change day or time', 'غيّر اليوم أو الوقت') + '</button>';
    sumEl.parentNode.insertBefore(chk, sumEl.nextSibling);
    chk.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) window.step(+b.dataset.go); });
  }

  /* ---------- living sentence: the booking so far, one tappable line under the steps ---------- */
  var prog = document.querySelector('.prog');
  if (prog && typeof window.step === 'function' && $('sv') && $('dt') && $('tm')) (function () {
    var lv = document.createElement('p'); lv.className = 'lvs'; lv.setAttribute('aria-live', 'polite');
    prog.parentNode.insertBefore(lv, prog.nextSibling);
    // it replaces the older summary line and its two change buttons (no duplicates)
    if ($('sum')) $('sum').classList.add('lvx'); var ck = document.querySelector('.chk'); if (ck) ck.classList.add('lvx');
    var part = function (go, val, ph) { return '<button type="button" data-go="' + go + '" class="' + (val ? 'v' : 'e') + '" dir="auto" title="' + esc(X('Tap to change', 'اضغط للتغيير')) + '">' + esc(val || ph) + '</button>'; };
    var draw = function () {
      var s1 = document.querySelector('.stp[data-st="1"]'); lv.hidden = !!(s1 && !s1.hidden); if (lv.hidden) return;
      var d = $('dt').value ? new Date($('dt').value + 'T00:00') : null, nm = $('nm') ? $('nm').value.trim() : '';
      var dl = d ? d.toLocaleDateString(LOC, { weekday: 'short', day: 'numeric', month: 'short' }) : '';
      var h = part(1, $('sv').value, X('service', 'الخدمة')) + '<span aria-hidden="true">·</span>' + part(2, dl, X('day', 'اليوم')) + '<span aria-hidden="true">·</span>' + part(2, (document.querySelector('.pkt [aria-pressed="true"]') || !s2 || s2.hidden) ? $('tm').value : '', X('time', 'الوقت')) +
        (nm ? '<span aria-hidden="true">·</span>' + part(3, X('for ', 'باسم ') + nm.slice(0, 24), '') : '');
      if (h !== lv.innerHTML) lv.innerHTML = h;
    };
    lv.addEventListener('click', function (e) { var b = e.target.closest('[data-go]'); if (b) window.step(+b.dataset.go); });
    form.addEventListener('input', draw); form.addEventListener('change', draw); form.addEventListener('click', function () { setTimeout(draw, 0); });
    var st0 = window.step; window.step = function () { var r = st0.apply(this, arguments); draw(); return r; };
    draw();
  })();

  /* ---------- arrival kit on the confirmation card ---------- */
  if (ok && !C.ev) new MutationObserver(function () {
    var cc = ok.querySelector('.cc'); if (!cc || cc.querySelector('.cca')) return;
    var tm = toMin($('tm').value); if (tm == null) return;
    var q = [C.name, C.city].filter(Boolean).join(' ');
    var tpq = tempInfo(), dq = $('dt') && $('dt').value ? new Date($('dt').value + 'T12:00') : null; if (tpq && tpq.place.length && dq && dq <= tpq.until) q = tpq.place[0] + (C.city ? ' ' + C.city : '');
    var a = document.createElement('p'); a.className = 'cca';
    a.innerHTML = (+C.ready ? X('Drop it off at ', 'سلّمه الساعة ') + '<b>' + toT(tm) + '</b>' : X('Arrive by ', 'تعال قبل ') + '<b>' + toT(tm - 10) + '</b>' + X(' (10 minutes early).', ' (بعشر دقايق).')) +
      (q ? ' <a href="https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q) + '" target="_blank" rel="noopener">' + X('Open the map', 'افتح الخريطة') + '</a>' : '');
    var an = cc.querySelector('.cct'); if (an && an.parentNode === cc) cc.insertBefore(a, an.nextSibling); else cc.appendChild(a);
  }).observe(ok, { childList: true, subtree: true });

  /* ---------- "my usual": a returning visitor books the same thing in one tap ---------- */
  // kept only in this visitor's own browser, for this page; "Not me" forgets it
  var UK = 'phxb_usual:' + location.pathname + ':' + (C.name || '');
  var getU = function () { try { return JSON.parse(localStorage.getItem(UK) || 'null'); } catch (e) { return null; } };
  if (ok) new MutationObserver(function () {
    if (!ok.classList.contains('show')) return;
    var UX = ['team', 'seen', 'feel', 'level', 'langs', 'wear', 'bands', 'way', 'where'], ux = []; UX.forEach(function (k) { var b = document.querySelector('[data-' + k + '][aria-pressed=true]'); if (b && b.getAttribute('data-' + k)) ux.push([k, b.getAttribute('data-' + k)]); });
    try { localStorage.setItem(UK, JSON.stringify({ s: $('sv') ? $('sv').value : '', t: $('tm').value, n: ($('nm') || {}).value || '', p: ($('ph') || {}).value || '', x: ux.slice(0, 6) })); } catch (e) {}
  }).observe(ok, { attributes: true, attributeFilter: ['class'] });
  var U = getU();
  if (U && U.s && typeof window.step === 'function' && [].some.call(($('sv') || { options: [] }).options, function (o) { return o.value === U.s || o.text === U.s; })) {
    var ut = toMin(U.t), pick = null, d0 = new Date();
    for (var k = 0; k < 21 && !pick && ut != null; k++) { var dd = new Date(d0.getFullYear(), d0.getMonth(), d0.getDate() + k); if (times(dd).list.indexOf(U.t) >= 0) pick = { d: dd, t: U.t }; }
    if (!pick) pick = nextOpening(new Date());
    if (pick) {
      var fn1 = (U.n || '').trim().split(/\s+/)[0];
      var bar = document.createElement('div'); bar.className = 'ccu'; bar.setAttribute('role', 'region'); bar.setAttribute('aria-label', X('Book your usual', 'احجز المعتاد'));
      bar.innerHTML = '<div>' + (fn1 ? X('Welcome back, ', 'هلا والله ') + esc(fn1) + '. ' : X('Welcome back. ', 'هلا والله. ')) + X('Same as last time? ', 'نفس المرة اللي طافت؟ ') +
        '<b>' + esc(U.s) + ' · ' + esc(dayName(pick.d)) + ' · ' + pick.t + '</b>' + (function () { var x = (U.x || []).filter(function (p) { return document.querySelector('[data-' + p[0] + '="' + String(p[1]).replace(/"/g, '') + '"]'); }); U.xs = x; return x.length ? '<span class="usx" dir="auto">' + esc(X('With your picks: ', 'ويا اختياراتك: ') + x.map(function (p) { return p[1]; }).join(' · ')) + '</span>' : ''; })() + '<small>' + X('Saved on this device only.', 'محفوظ في جهازك بس.') + '</small></div>' +
        '<div class="r"><button type="button" id="usGo">' + X('Book my usual', 'احجز المعتاد') + '</button><button type="button" class="l" id="usNo">' + X('Not me', 'مب أنا') + '</button></div>';
      form.insertBefore(bar, form.firstChild);
      $('usGo').onclick = function () {
        $('sv').value = U.s; setDay(pick.d); $('tm').value = pick.t; $('tm').dispatchEvent(new Event('change')); drawTimes();
        if ($('nm') && !$('nm').value) $('nm').value = U.n || ''; if ($('ph') && !$('ph').value) $('ph').value = U.p || '';
        (U.xs || []).forEach(function (p) { var b = document.querySelector('[data-' + p[0] + '="' + String(p[1]).replace(/"/g, '') + '"]'); if (b && b.getAttribute('aria-pressed') !== 'true') b.click(); }); window.PHX_usual = { s: U.s, x: (U.xs || []).map(function (p) { return p.join(':'); }) };
        bar.remove(); window.step(3);
      };
      $('usNo').onclick = function () { try { localStorage.removeItem(UK); } catch (e) {} bar.remove(); };
    }
  }

  /* ---------- preferences: who serves you and in which language (salons, clinics, spas) ---------- */
  // A request, never a promise: it goes into the WhatsApp message for the business to confirm.
  var nt = $('nt');
  if (C.prefs && nt) {
    var pf = document.createElement('div'); pf.className = 'f prf';
    var GEN = [['', X('No preference', 'ما يفرق')], ['f', X('A woman', 'حرمة')], ['m', X('A man', 'رجّال')]];
    var LNG = [['', X('Any', 'أي لغة')], ['Arabic', 'العربي'], ['English', 'English'], ['Hindi', 'हिन्दी'], ['Urdu', 'اردو'], ['Tagalog', 'Tagalog'], ['Russian', 'Русский'], ['French', 'Français']];
    var chip = function (g, v, t, on) { return '<button type="button" data-' + g + '="' + v + '" aria-pressed="' + on + '">' + esc(t) + '</button>'; };
    pf.innerHTML = '<label>' + X('Your preferences (optional)', 'تفضيلاتك (اختياري)') + '</label>' +
      '<p class="prq">' + X('Who would you like to see?', 'منو تبا يخدمك؟') + '</p><div class="prc" role="group">' + GEN.map(function (x, i) { return chip('g', x[0], x[1], i === 0); }).join('') + '</div>' +
      (document.querySelector('[data-langs]') ? '' : '<p class="prq">' + X('Language you would like to speak', 'اللغة اللي تبا تتكلم فيها') + '</p><div class="prc" role="group">' + LNG.map(function (x, i) { return chip('l', x[0], x[1], i === 0); }).join('') + '</div>') +
      '<p class="prn">' + X('We pass this on. The business confirms if it is possible.', 'نوصلها للمكان، وهم يأكدون إذا ممكن.') + '</p>';
    nt.closest('.f').parentNode.insertBefore(pf, nt.closest('.f'));
    var PG = '', PL = '';
    pf.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      var g = b.dataset.g !== undefined ? 'g' : 'l';
      pf.querySelectorAll('[data-' + g + ']').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
      if (g === 'g') PG = b.dataset.g; else PL = b.dataset.l;
    });
    // add the choice to the notes just before the request is sent, then put the notes back
    form.addEventListener('submit', function () {
      var bits = [];
      if (PG) bits.push(PG === 'f' ? 'Prefers a woman to serve them' : 'Prefers a man to serve them');
      if (PL) bits.push('Language: ' + PL);
      if (!bits.length) return;
      var orig = nt.value; nt.value = (orig ? orig + '\n' : '') + bits.join(' · ');
      setTimeout(function () { nt.value = orig; }, 0);
    }, true);
  }

  /* ---------- who is it for: me, my child, my parent, someone else (first name and age group only) ---------- */
  var FORL = '';
  if (nt && form) (function () {
    var fw = document.createElement('div'); fw.className = 'f pfor';
    var WHO = [['me', X('Me', 'أنا')], ['child', X('My child', 'ولدي أو بنتي')], ['parent', X('My mother or father', 'أمي أو أبوي')], ['other', X('Someone else', 'حد ثاني')]];
    var AGE = [['child', X('Child', 'طفل')], ['teen', X('Teen', 'مراهق')], ['adult', X('Adult', 'بالغ')], ['60', X('60+', 'فوق 60')]];
    var ch = function (g, v, t, on) { return '<button type="button" data-' + g + '="' + v + '" aria-pressed="' + on + '">' + esc(t) + '</button>'; };
    fw.innerHTML = '<p class="prq" id="pforq">' + X('Who is it for?', 'الموعد حق منو؟') + '</p><div class="prc" role="group" aria-labelledby="pforq">' + WHO.map(function (x, i) { return ch('fw', x[0], x[1], i === 0); }).join('') + '</div>' +
      '<div class="pfo" hidden><label for="pforn">' + X('Their first name', 'اسمه الأول') + '</label><input id="pforn" maxlength="30" autocomplete="off" dir="auto">' +
      '<p class="prq" id="pfora">' + X('Age group', 'العمر تقريبًا') + '</p><div class="prc" role="group" aria-labelledby="pfora">' + AGE.map(function (x) { return ch('fa', x[0], x[1], false); }).join('') + '</div>' +
      '<p class="prn">' + X('You stay the contact. First name only, no ID or date of birth.', 'إنت تبقى اللي يتواصل. الاسم الأول بس، بدون هوية أو تاريخ ميلاد.') + '</p></div>';
    nt.closest('.f').parentNode.insertBefore(fw, document.querySelector('.prf') || nt.closest('.f'));
    var FW = 'me', FA = '', box = fw.querySelector('.pfo'), nm = $('pforn');
    nm.addEventListener('input', function () { var v = nm.value.replace(/[0-9٠-٩]/g, ''); if (v !== nm.value) nm.value = v; });
    fw.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      var g = b.dataset.fw !== undefined ? 'fw' : 'fa';
      fw.querySelectorAll('[data-' + g + ']').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
      if (g === 'fw') { FW = b.dataset.fw; box.hidden = FW === 'me'; if (FW === 'child' && !FA) FA = ''; } else FA = b.dataset.fa;
    });
    form.addEventListener('submit', function () {
      FORL = '';
      if (FW === 'me') return;
      var w = WHO.filter(function (x) { return x[0] === FW; })[0][1], a = AGE.filter(function (x) { return x[0] === FA; })[0], n = nm.value.trim();
      if (a && FW === 'child' && a[0] === 'child') a = null; /* "My child, child" says it twice */
      FORL = X('For: ', 'الموعد حق: ') + w + (n ? ' (' + n + ')' : '') + (a ? X(', ' + (a[0] === '60' ? a[1] : a[1].toLowerCase()), '، ' + a[1]) : '');
      var line = FORL + X(' · I am the contact', ' · أنا اللي أتواصل');
      var orig = nt.value; nt.value = (orig ? orig + '\n' : '') + line;
      setTimeout(function () { nt.value = orig; }, 0);
    }, true);
  })();

  /* ---------- "I'm here": check in on the day, from the reception or from the car ---------- */
  var BK = 'phxb_last:' + location.pathname + ':' + (C.name || '');
  if (ok) new MutationObserver(function () {
    var cc = ok.querySelector('.cc'); if (!cc || cc.dataset.saved) return; cc.dataset.saved = '1';
    var ref = (cc.querySelector('.cch b') || {}).textContent || '';
    try { localStorage.setItem(BK, JSON.stringify({ d: $('dt').value, t: $('tm').value, s: $('sv') ? $('sv').value : '', ref: ref })); } catch (e) {}
  }).observe(ok, { childList: true, subtree: true });
  (function () {
    var b; try { b = JSON.parse(localStorage.getItem(BK) || 'null'); } catch (e) {}
    if (!b || !C.phone || b.d !== iso(new Date())) return;
    // "missed my time": only once the time is more than 10 minutes gone, one message to ask for a later time
    var bm = toMin(b.t), nw = new Date(), MISS = bm != null && nw.getHours() * 60 + nw.getMinutes() > bm + 10;
    var hb = document.createElement('div'); hb.className = 'ccu ihr'; hb.setAttribute('role', 'region'); hb.setAttribute('aria-label', X('Check in', 'سجّل وصولك'));
    hb.innerHTML = '<div>' + X('Your booking today: ', 'موعدك اليوم: ') + '<b>' + esc(b.s) + ' · ' + esc(b.t) + '</b><small>' + X('Tell them you have arrived.', 'خبرهم إنك وصلت.') + '</small></div>' +
      '<div class="r"><button type="button" data-here="in">' + X('I’m here', 'وصلت') + '</button><button type="button" data-here="car">' + X('I’m waiting in my car', 'أنا أنتظر في السيارة') + '</button><button type="button" data-way>' + X('On my way, have it ready', 'في الطريق، جهزوه لي') + '</button><button type="button" data-late>' + X('I’m running late', 'بتأخر شوي') + '</button>' + (MISS ? '<button type="button" data-miss>' + X('I’m sorry, I missed my time', 'السموحة، فاتني موعدي') + '</button>' : '') + '</div>' +
      '<div class="r wy" hidden><small>' + X('How far are you?', 'كم باقي توصل؟') + '</small><button type="button" data-wm="5">' + X('5 min', '٥ دقايق') + '</button><button type="button" data-wm="10">' + X('10 min', '١٠ دقايق') + '</button><button type="button" data-wm="15">' + X('15 min', 'رُبع ساعة') + '</button></div>' +
      '<div class="r lt" hidden><small>' + X('About how late?', 'كم بتتأخر تقريباً؟') + '</small><button type="button" data-lm="10">' + X('10 min', '١٠ دقايق') + '</button><button type="button" data-lm="20">' + X('20 min', '٢٠ دقيقة') + '</button><button type="button" data-lm="30">' + X('30 min or more', 'نص ساعة أو أكثر') + '</button></div>';
    form.insertBefore(hb, form.firstChild);
    hb.addEventListener('click', function (e) {
      // "late, not lost": say so early, so the place can keep the booking or offer another time
      if (e.target.closest('[data-late]')) { hb.querySelector('.wy').hidden = true; hb.querySelector('.lt').hidden = false; hb.querySelector('[data-lm]').focus(); return; }
      // "ready when I walk in": a heads-up so the car, order, room or person is ready on arrival
      if (e.target.closest('[data-way]')) { hb.querySelector('.lt').hidden = true; hb.querySelector('.wy').hidden = false; hb.querySelector('[data-wm]').focus(); return; }
      var wm = e.target.closest('[data-wm]');
      if (wm) {
        var w = wm.dataset.wm, wmsg = X('Hello ' + (C.name || '') + ', I’m on my way for my ' + b.t + ' ' + b.s + (b.ref ? ' (' + b.ref + ')' : '') + '. I’ll be there in about ' + w + ' minutes. If anything needs to be ready for me, please have it ready. Thank you.',
          'هلا ' + (C.name || '') + '، أنا في الطريق لموعدي الساعة ' + b.t + ' ' + b.s + (b.ref ? ' (' + b.ref + ')' : '') + '. بوصل بعد حوالي ' + w + ' دقايق. لو في شي لازم يتجهز لي، جهزوه الله يعافيكم. مشكورين.');
        window.open('https://wa.me/' + C.phone + '?text=' + encW(wmsg), '_blank');
        wm.textContent = X('Sent ✓', 'انرسل ✓'); return;
      }
      var ms = e.target.closest('[data-miss]');
      if (ms) {
        var mmsg = X('Hello ' + (C.name || '') + ', I missed my ' + b.t + ' ' + b.s + (b.ref ? ' (' + b.ref + ')' : '') + ' today, sorry. Is there a later time today I could take, or should I choose another day?',
          'هلا ' + (C.name || '') + '، فاتني موعدي اليوم الساعة ' + b.t + ' ' + b.s + (b.ref ? ' (' + b.ref + ')' : '') + '، السموحة. في وقت ثاني اليوم أقدر آخذه، ولا أختار يوم ثاني؟');
        window.open('https://wa.me/' + C.phone + '?text=' + encW(mmsg), '_blank');
        ms.textContent = X('Sent ✓', 'انرسل ✓'); return;
      }
      var lm = e.target.closest('[data-lm]');
      if (lm) {
        var n = lm.dataset.lm, lmsg = X('Hello ' + (C.name || '') + ', I’m running about ' + n + (n === '30' ? '+' : '') + ' minutes late for my ' + b.t + ' ' + b.s + (b.ref ? ' (' + b.ref + ')' : '') + '. Is that still OK, or should I take another time? Sorry about this.',
          'هلا ' + (C.name || '') + '، بتأخر حوالي ' + n + (n === '30' ? '+' : '') + ' دقيقة عن موعدي الساعة ' + b.t + ' ' + b.s + (b.ref ? ' (' + b.ref + ')' : '') + '. عادي ولا آخذ وقت ثاني؟ السموحة.');
        window.open('https://wa.me/' + C.phone + '?text=' + encW(lmsg), '_blank');
        lm.textContent = X('Sent ✓', 'انرسل ✓'); return;
      }
      var k = e.target.closest('[data-here]'); if (!k) return;
      var msg = X('Hello ' + (C.name || '') + ', I have arrived for my ' + b.t + ' ' + b.s + (b.ref ? ' (' + b.ref + ')' : '') + '. ', 'هلا ' + (C.name || '') + '، وصلت لموعدي الساعة ' + b.t + ' ' + b.s + (b.ref ? ' (' + b.ref + ')' : '') + '. ') +
        (k.dataset.here === 'car' ? X('I am waiting in my car. Please message me when it is my turn.', 'أنا أنتظر في السيارة، طرشولي لين ييي دوري.') : X('I am at the reception.', 'أنا عند الاستقبال.'));
      window.open('https://wa.me/' + C.phone + '?text=' + encW(msg), '_blank');
      k.textContent = X('Sent ✓', 'انرسل ✓');
    });
  })();
  /* ---------- occasions over several days (henna night + wedding, mehndi + sangeet, nikah + walima, puja + dinner…) ---------- */
  // One request, one reference; each extra day has its own name, date and guests. It goes into the WhatsApp message.
  if (C.ev && nt) (function () {
    var md = document.createElement('div'); md.className = 'f mdy';
    var SUG = ['Henna night', 'Mehndi', 'Sangeet', 'Nikah', 'Walima', 'Rehearsal dinner', 'Reception', 'Day after brunch', 'Prayer or blessing', 'Family dinner', 'Second day'];
    md.innerHTML = '<label>' + X('More than one day? (optional)', 'المناسبة أكثر من يوم؟ (اختياري)') + '</label>' +
      '<p class="prq">' + X('Add each day of the occasion, all under one request.', 'زيد كل يوم من أيام المناسبة، وكلها في طلب واحد.') + '</p>' +
      '<datalist id="mdyL">' + SUG.map(function (s) { return '<option value="' + esc(s) + '">'; }).join('') + '</datalist><div class="mdr"></div>' +
      '<button type="button" class="mdadd">+ ' + X('Add another day', 'زيد يوم ثاني') + '</button>';
    nt.closest('.f').parentNode.insertBefore(md, nt.closest('.f'));
    var rows = md.querySelector('.mdr'), add = md.querySelector('.mdadd'), n = 0;
    add.addEventListener('click', function () {
      if (rows.children.length >= 6) return; n++;
      var r = document.createElement('div'); r.className = 'mdx';
      r.innerHTML = '<input list="mdyL" maxlength="40" dir="auto" data-k="n" aria-label="' + X('Name of this day', 'اسم هاليوم') + '" placeholder="' + X('e.g. Henna night', 'مثلاً: ليلة الحنا') + '">' +
        '<input type="date" data-k="d" aria-label="' + X('Date', 'التاريخ') + '">' +
        '<input type="number" min="1" max="5000" inputmode="numeric" data-k="g" aria-label="' + X('Guests', 'عدد الضيوف') + '" placeholder="' + X('Guests', 'الضيوف') + '">' +
        '<button type="button" class="mdrm" aria-label="' + X('Remove this day', 'شيل هاليوم') + '">✕</button>';
      var d = r.querySelector('[data-k=d]'); d.min = iso(new Date());
      rows.appendChild(r); r.querySelector('input').focus();
      add.hidden = rows.children.length >= 6;
    });
    rows.addEventListener('click', function (e) { var b = e.target.closest('.mdrm'); if (!b) return; b.parentNode.remove(); add.hidden = false; add.focus(); });
    form.addEventListener('submit', function () {
      var lines = [].map.call(rows.children, function (r) {
        var v = function (k) { return r.querySelector('[data-k=' + k + ']').value.trim(); };
        if (!v('n') && !v('d')) return '';
        return '- ' + (v('n') || 'Another day') + (v('d') ? ' · ' + v('d') : ' · date to agree') + (v('g') ? ' · ' + v('g') + ' guests' : '');
      }).filter(Boolean);
      if (!lines.length) return;
      var orig = nt.value; nt.value = (orig ? orig + '\n' : '') + 'More days of this occasion:\n' + lines.join('\n');
      setTimeout(function () { nt.value = orig; }, 0);
    }, true);
  })();

  /* ---------- "covered" card: the business's free return visit, counted down after the job ---------- */
  var WD = Math.max(0, Math.min(365, parseInt(C.warranty, 10) || 0));
  if (WD && C.phone && !C.ev) (function () {
    var b; try { b = JSON.parse(localStorage.getItem(BK) || 'null'); } catch (e) {}
    if (!b || !/^\d{4}-\d{2}-\d{2}$/.test(b.d)) return;
    var done = new Date(b.d + 'T00:00'), until = new Date(done.getTime() + WD * 864e5), today = new Date(iso(new Date()) + 'T00:00');
    if (today <= done || today > until) return;
    var left = Math.round((until - today) / 864e5);
    var ud = until.toLocaleDateString(LOC, { day: 'numeric', month: 'long' });
    var wb = document.createElement('div'); wb.className = 'ccu wty'; wb.setAttribute('role', 'region'); wb.setAttribute('aria-label', X('Free return visit', 'زيارة مجانية ثانية'));
    wb.innerHTML = '<div>' + X('Your ', 'شغلك ') + '<b>' + esc(b.s) + '</b>' + X(' is covered until ', ' مضمون لين ') + '<b>' + esc(ud) + '</b>' +
      '<small>' + (left === 0 ? X('Last day today.', 'اليوم آخر يوم.') : X(left + (left === 1 ? ' day' : ' days') + ' left.', 'باقي ' + left + ' يوم.')) + ' ' +
      X('Same problem back? ' + (C.name || 'The business') + ' offers a free return visit.', 'رجعت نفس المشكلة؟ ' + (C.name || 'المكان') + ' يعطيك زيارة ثانية مجاناً.') + '</small></div>' +
      '<div class="r"><button type="button" data-wty>' + X('Book a free return visit', 'احجز زيارة مجانية') + '</button></div>';
    form.insertBefore(wb, form.firstChild);
    wb.querySelector('[data-wty]').addEventListener('click', function (e) {
      var msg = X('Hello ' + (C.name || '') + ', the same problem is back after my ' + b.s + ' on ' + b.d + (b.ref ? ' (' + b.ref + ')' : '') + '. Can I book the free return visit?',
        'هلا ' + (C.name || '') + '، رجعت نفس المشكلة بعد ' + b.s + ' يوم ' + b.d + (b.ref ? ' (' + b.ref + ')' : '') + '. أقدر أحجز الزيارة المجانية؟');
      window.open('https://wa.me/' + C.phone + '?text=' + encW(msg), '_blank');
      e.target.textContent = X('Sent ✓', 'انرسل ✓');
    });
  })();
  if (WD && ok && !C.ev) new MutationObserver(function () {
    var cc = ok.querySelector('.cc'); if (!cc || cc.querySelector('.ccw')) return;
    var p = document.createElement('p'); p.className = 'ccw';
    p.textContent = X('Covered: if the same problem comes back within ' + WD + ' days, you can book a free return visit from this page.', 'مضمون: لو رجعت نفس المشكلة خلال ' + WD + ' يوم، تقدر تحجز زيارة مجانية من هالصفحة.');
    cc.appendChild(p);
  }).observe(ok, { childList: true, subtree: true });
  /* ---------- "before you book": the business's own rules, confirmed by the customer ---------- */
  // e.g. age limits, ID to bring, arrive early, health notes. Unticked rules are passed on, never hidden.
  var RULES = Array.isArray(C.rules) ? C.rules.filter(Boolean).slice(0, 6) : [];
  /* ---------- sent after hours: say honestly when they will see it ---------- */
  if (ok) new MutationObserver(function () {
    var cc = ok.querySelector('.cc'); if (!cc || cc.querySelector('.aft')) return;
    var now = new Date(), nm = now.getHours() * 60 + now.getMinutes(), h = hoursFor(now);
    var c = h.c != null && h.o != null && h.c <= h.o ? h.c + 1440 : h.c;
    if (!h.closed && h.o != null && nm >= h.o && nm < c) return; // open now
    var d = new Date(now.getFullYear(), now.getMonth(), now.getDate()), when = null;
    for (var i = 0; i < 14 && !when; i++) { var hh = hoursFor(d); if (!hh.closed && hh.o != null && (i > 0 || nm < hh.o)) when = { d: new Date(d), t: toT(hh.o) }; d.setDate(d.getDate() + 1); }
    if (!when) return;
    var p = document.createElement('p'); p.className = 'ccw aft';
    p.textContent = X((C.name || 'They') + ' are closed now. They will see your request when they open: ', (C.name || 'المكان') + ' مسكرين الحين. بيشوفون طلبك لين يفتحون: ') + (iso(when.d) === iso(now) ? X('today', 'اليوم') : dayName(when.d)) + X(' at ', ' الساعة ') + when.t + '.';
    cc.appendChild(p);
  }).observe(ok, { childList: true, subtree: true });

  /* ---------- "leave it with us": drop-off work with a ready-by day ---------- */
  var RDY = +C.ready || 0;
  var readyBy = function () {
    if (!RDY || !$('dt').value) return null; var d = new Date($('dt').value + 'T00:00'), n = 0, g = 0;
    while (n < RDY && g < 120) { d.setDate(d.getDate() + 1); g++; if (openDay(d)) n++; }
    return d;
  };
  if (RDY && !C.ev && s2) (function () {
    var bx = document.createElement('div'); bx.className = 'rdy'; bx.setAttribute('aria-live', 'polite');
    var put = function () { var r = readyBy(); bx.innerHTML = '<b>' + X('Drop-off', 'تسليم') + '</b> ' + X('Bring it in at the time you choose. ', 'ييبه في الوقت اللي تختاره. ') + (r ? X('Ready by about ', 'يكون جاهز تقريباً ') + '<b>' + esc(dayName(r)) + '</b>' + X('. They will confirm the exact day.', '. وبيأكدون لك اليوم بالضبط.') : ''); };
    var T0 = s2.querySelector('.pkt'); if (T0) T0.parentNode.insertBefore(bx, T0); else s2.insertBefore(bx, s2.firstChild);
    $('dt').addEventListener('change', put); s2.addEventListener('click', function () { setTimeout(put, 0); }); put();
    form.addEventListener('submit', function () {
      var nt = $('nt'), r = readyBy(); if (!nt || !r) return; var orig = nt.value;
      nt.value = (orig ? orig + '\n' : '') + X('Drop-off · ready by about ', 'تسليم · جاهز تقريباً ') + iso(r);
      setTimeout(function () { nt.value = orig; }, 0);
    }, true);
    if (ok) new MutationObserver(function () {
      var cc = ok.querySelector('.cc'); if (!cc || cc.querySelector('.rdy')) return; var r = readyBy(); if (!r) return;
      var p = document.createElement('p'); p.className = 'rdy rdc'; p.innerHTML = '<b>' + X('Ready by about', 'جاهز تقريباً') + '</b> ' + esc(dayName(r)) + '<small>' + X('They confirm the exact day.', 'وبيأكدون لك اليوم بالضبط.') + '</small>'; var ct = cc.querySelector('.cct'); if (ct) ct.after(p); else cc.appendChild(p);
    }).observe(ok, { childList: true, subtree: true });
  })();

  /* ---------- "how to get ready": the owner's prep notes, per service or for all ---------- */
  var PREP = (Array.isArray(C.prep) ? C.prep : []).map(function (l) {
    var m = /^([^:：]{2,40})[:：]\s*(.+)$/.exec(String(l)), sv0 = $('sv'), hit = null;
    if (m && sv0) [].some.call(sv0.options, function (o) { var a = o.text.toLowerCase(), b2 = m[1].trim().toLowerCase(); if (a.indexOf(b2) === 0 || b2.indexOf(a.split(/\s+[·(–-]/)[0]) === 0) { hit = o.value || o.text; return true; } });
    return hit ? { s: hit, t: m[2].trim() } : { s: '', t: String(l).trim() };
  }).filter(function (x) { return x.t; });
  var prepFor = function (sv) { return PREP.filter(function (x) { return !x.s || x.s === sv; }).map(function (x) { return x.t; }); };
  var prepHtml = function (sv) { var l = prepFor(sv); return l.length ? '<b>' + X('How to get ready', 'كيف تتجهز') + '</b><ul>' + l.map(function (t) { return '<li dir="auto">' + esc(t) + '</li>'; }).join('') + '</ul>' : ''; };
  if (PREP.length && $('sv')) (function () {
    var bx = document.createElement('div'); bx.className = 'prp'; bx.setAttribute('aria-live', 'polite');
    var sv1 = $('sv'), put = function () { var h = prepHtml(sv1.value); bx.innerHTML = h; bx.hidden = !h; };
    sv1.parentNode.insertBefore(bx, sv1.nextSibling); sv1.addEventListener('change', put); put();
  })();
  if (PREP.length && ok) new MutationObserver(function () {
    var cc = ok.querySelector('.cc'); if (!cc || cc.querySelector('.prp')) return;
    var h = prepHtml($('sv') ? $('sv').value : ''); if (!h) return;
    var bx = document.createElement('div'); bx.className = 'prp'; bx.innerHTML = h; cc.appendChild(bx);
  }).observe(ok, { childList: true, subtree: true });
  /* ---------- "due again": a calendar reminder the customer keeps on their own phone ---------- */
  var DUE = (Array.isArray(C.due) ? C.due : []).map(function (l) {
    var m = /^(?:([^:：]{2,40})[:：])?\s*(\d{1,3})\s*(?:days?|يوم|أيام|ايام)?$/i.exec(String(l).trim()); if (!m || +m[2] < 1 || +m[2] > 730) return null;
    var hit = '', sv0 = $('sv'); if (m[1] && sv0) [].some.call(sv0.options, function (o) { var a = o.text.toLowerCase(), b2 = m[1].trim().toLowerCase(); if (a.indexOf(b2) === 0 || b2.indexOf(a.split(/\s+[·(–-]/)[0]) === 0) { hit = o.value || o.text; return true; } });
    return m[1] && !hit ? null : { s: hit, n: +m[2] };
  }).filter(Boolean);
  var dueFor = function (sv) { var x = DUE.filter(function (z) { return z.s === sv; })[0] || DUE.filter(function (z) { return !z.s; })[0]; return x ? x.n : 0; };
  if (DUE.length && ok && !C.ev) new MutationObserver(function () {
    var cc = ok.querySelector('.cc'); if (!cc || cc.querySelector('.due')) return;
    var sv = $('sv') ? $('sv').value : '', n = dueFor(sv); if (!n || !$('dt').value) return;
    var d = new Date($('dt').value + 'T00:00'); d.setDate(d.getDate() + n);
    var p = document.createElement('div'); p.className = 'due';
    p.innerHTML = '<span>' + X('Next ' + esc(sv) + ' due around ', esc(sv) + ' الياي تقريباً ') + '<b>' + esc(dayName(d)) + '</b></span><button type="button" class="btn ghost">' + X('Remind me then', 'ذكّرني وقتها') + '</button>';
    p.querySelector('button').onclick = function () {
      var ds = iso(d).replace(/-/g, ''), nx = new Date(d); nx.setDate(nx.getDate() + 1); var de = iso(nx).replace(/-/g, '');
      var u = location.href.split('#')[0], ttl = X('Time to book again: ', 'وقت تحجز مرة ثانية: ') + sv + ' · ' + (C.name || '');
      var ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//PHONIEX//Due again//EN', 'BEGIN:VEVENT', 'UID:due-' + Date.now() + '@phoniex', 'DTSTAMP:' + new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z', 'DTSTART;VALUE=DATE:' + ds, 'DTEND;VALUE=DATE:' + de, 'SUMMARY:' + ttl.replace(/[,;\\]/g, ' '), 'DESCRIPTION:' + X('Book again here: ', 'احجز من هني: ') + u, 'BEGIN:VALARM', 'TRIGGER:PT9H', 'ACTION:DISPLAY', 'DESCRIPTION:' + ttl.replace(/[,;\\]/g, ' '), 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
      var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' })); a.download = 'book-again.ics'; document.body.appendChild(a); a.click(); a.remove();
      this.textContent = X('Added. It stays on your phone.', 'انضاف. يبقى في تلفونك.'); this.disabled = true;
    };
    cc.appendChild(p);
  }).observe(ok, { childList: true, subtree: true });

  /* ---------- add-ons the customer can tick (owner's list, per service) ---------- */
  // "Not sure what to book?": the owner's own questions; each answer may lead to one of the services
  var GUIDE = (Array.isArray(C.guide) ? C.guide : []).map(function (l) {
    var m = String(l).match(/^([^?؟]+[?؟])([\s\S]*)$/), qs = m ? m[1] : '', rest = m ? m[2] : String(l);
    var ans = rest.split('|').map(function (x) { var y = x.split(/→|->/); return { a: (y[0] || '').trim().slice(0, 40), s: (y[1] || '').trim() }; }).filter(function (o) { return o.a; }).slice(0, 4);
    return { q: qs.trim(), ans: ans };
  }).filter(function (g) { return g.q && g.ans.length >= 2; });
  var ADD = (Array.isArray(C.addons) ? C.addons : []).map(function (l) {
    var m = /^([^:：]{2,40})[:：]\s*(.+)$/.exec(String(l)), sv0 = $('sv'), hit = null;
    if (m && sv0) [].some.call(sv0.options, function (o) { var a = o.text.toLowerCase(), b2 = m[1].trim().toLowerCase(); if (a.indexOf(b2) === 0 || b2.indexOf(a.split(/\s+[·(–-]/)[0]) === 0) { hit = o.value || o.text; return true; } });
    return hit ? { s: hit, t: m[2].trim() } : { s: '', t: String(l).trim() };
  }).filter(function (x) { return x.t; });
  if (ADD.length && $('sv')) (function () {
    var sv1 = $('sv'), bx = document.createElement('fieldset'); bx.className = 'ado';
    var put = function () { var l = ADD.filter(function (x) { return !x.s || x.s === sv1.value; });
      bx.innerHTML = l.length ? '<legend>' + X('Add-ons (optional)', 'إضافات (اختياري)') + '</legend>' + l.map(function (x) { return '<label><input type="checkbox" name="ado" value="' + esc(x.t) + '"> <span dir="auto">' + esc(x.t) + '</span></label>'; }).join('') + '<p class="prn">' + X('The business confirms add-ons and any price with you.', 'المكان يأكد وياك الإضافات وأي سعر.') + '</p>' : ''; bx.hidden = !l.length; };
    var ref = sv1.parentNode.querySelector('.prp'); (ref || sv1).after(bx); sv1.addEventListener('change', put); put();
    form.addEventListener('submit', function () {
      var nt = $('nt'), ch = [].map.call(bx.querySelectorAll('input:checked'), function (i) { return i.value; }); if (!nt || !ch.length) return; var orig = nt.value;
      nt.value = (orig ? orig + '\n' : '') + X('Add-ons: ', 'إضافات: ') + ch.join(', '); setTimeout(function () { nt.value = orig; }, 0);
    }, true);
  })();

  if (RULES.length && $('nt')) (function () {
    var rb = document.createElement('div'); rb.className = 'f rul';
    rb.innerHTML = '<label>' + X('Before you book, please check', 'قبل لا تحجز، تأكد من هذي') + '</label>' +
      RULES.map(function (r, i) { return '<label class="rc"><input type="checkbox" name="rul" value="' + i + '"> <span dir="auto">' + esc(r) + '</span></label>'; }).join('') +
      '<p class="prn">' + X('Not sure about one? Leave it unticked and they will talk to you about it.', 'مب متأكد من شي؟ خله بدون علامة وبيكلمونك عنه.') + '</p>';
    var ntf = $('nt').closest('.f'); ntf.parentNode.insertBefore(rb, ntf);
    form.addEventListener('submit', function () {
      var miss = RULES.filter(function (r, i) { var c = rb.querySelector('[name=rul][value="' + i + '"]'); return c && !c.checked; });
      var nt = $('nt'), orig = nt.value;
      nt.value = (orig ? orig + '\n' : '') + (miss.length ? 'Not confirmed yet: ' + miss.join(' · ') : 'Confirmed all the “before you book” points');
      setTimeout(function () { nt.value = orig; }, 0);
    }, true);
  })();

  form.addEventListener('submit', function () { var nt = $('nt'); if (nt) nt.value = maskIds(nt.value); }, true);

  /* ---------- chat to book: an assistant that talks the visitor through the booking ---------- */
  // For any business: it talks the visitor through the booking, one question at a time:
  // it asks one thing at a time, shows choices and free times inside the chat, and fills the same form.
  // It runs on this page only and sends nothing: the visitor taps Send, and WhatsApp opens as usual.
  (function () {
    var sv = $('sv'); if (!sv || typeof window.step !== 'function') return;
    // the chat answers in the language the customer writes in, whatever the page language
    var CAR = AR, XC = function (en, ar) { return CAR ? ar : en; };
    var dayNameC = function (d) { return d.toLocaleDateString(CAR ? 'ar-AE' : 'en-GB', { weekday: 'long', day: 'numeric', month: 'long' }); };
    var NAME = C.name || XC('us', 'عندنا');
    var svcs = [].map.call(document.querySelectorAll('.svc'), function (c) { return { n: c.dataset.s, p: ((c.querySelector('span') || {}).textContent || '').trim() }; });
    if (!svcs.length) svcs = [].map.call(sv.options, function (o) { return { n: o.text, p: '' }; });
    var Q = { s: '', d: null, t: '', n: '', p: '', x: null, stage: 'what', want: '' };

    var fab = document.createElement('button'); fab.type = 'button'; fab.className = 'cbf';
    /* room at the end of the page so the floating button never covers the last buttons */
    var gap = document.createElement('div'); gap.setAttribute('aria-hidden', 'true'); gap.style.height = '84px'; document.body.appendChild(gap);
    fab.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1.1-4.6A8 8 0 1 1 21 12z"/></svg><span>' + XC('Chat to book', 'احجز بالدردشة') + '</span>';
    var pn = document.createElement('div'); pn.className = 'cbp'; pn.hidden = true;
    pn.setAttribute('role', 'dialog'); pn.setAttribute('aria-label', XC('Chat to book', 'احجز بالدردشة'));
    pn.innerHTML = '<div class="cbh"><div><b>' + esc(C.name || XC('Booking', 'الحجز')) + '</b><small>' + XC('Booking assistant · nothing is sent until you tap Send', 'مساعد الحجز · ما ينرسل شي إلا لين تضغط إرسال') + '</small></div><button type="button" class="cbx" aria-label="' + XC('Close', 'سكّر') + '">✕</button></div>' +
      '<div class="cbl" aria-live="polite" tabindex="0"></div>' +
      '<form class="cbi"><input type="text" maxlength="200" dir="auto" aria-label="' + XC('Your message', 'رسالتك') + '" placeholder="' + XC('Type or tap a choice…', 'اكتب أو اختار…') + '">' +
      (SR ? '<button type="button" class="cbm" aria-label="' + XC('Speak', 'تكلم') + '"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg></button>' : '') +
      '<button type="submit" class="cbs" aria-label="' + XC('Send message', 'أرسل') + '">➤</button></form>';
    document.body.appendChild(fab); document.body.appendChild(pn);
    var log = pn.querySelector('.cbl'), inp = pn.querySelector('.cbi input');

    var say = function (html, chips) {
      log.querySelectorAll('.cbc').forEach(function (c) { c.remove(); });
      var m = document.createElement('div'); m.className = 'cbb'; m.setAttribute('dir', CAR ? 'rtl' : 'ltr'); m.innerHTML = html; log.appendChild(m); H.push({ role: 'assistant', content: m.textContent.slice(0, 400) }); if (H.length > 20) H.splice(0, H.length - 20);
      if (chips && chips.length) {
        var c = document.createElement('div'); c.className = 'cbc';
        c.innerHTML = chips.map(function (x) { return '<button type="button" data-a="' + esc(x[0]) + '"' + (x[2] ? ' class="' + x[2] + '"' : '') + '>' + x[1] + '</button>'; }).join('');
        log.appendChild(c);
      }
      log.scrollTop = log.scrollHeight;
    };
    var me = function (txt) { var m = document.createElement('div'); m.className = 'cbb me'; m.setAttribute('dir', 'auto'); m.textContent = txt; log.appendChild(m); log.scrollTop = log.scrollHeight; };
    var dayKey = function (d) { return 'd:' + iso(d); };
    var inPart = function (t) { if (!Q.part) return true; var v = toMin(t); return v >= Q.part[0] && v < Q.part[1]; };
    var svcChips0 = function () { return svcs.slice(0, 8).map(function (v) { return ['s:' + v.n, '<b>' + esc(v.n) + '</b>' + (v.p ? '<small>' + esc(/on request/i.test(v.p) ? XC(v.p, 'السعر عند الطلب') : v.p) + '</small>' : ''), 'card']; }); };
    var svcChips = function () { var c = svcChips0(); if (GUIDE.length) c.push(['gd:0', XC('Not sure? Help me choose', 'مب متأكد؟ ساعدني أختار')]); return c; };
    var svcByName = function (n) { n = String(n || '').toLowerCase().trim(); if (!n) return null; return svcs.filter(function (v) { return v.n.toLowerCase() === n; })[0] || svcs.filter(function (v) { var m = v.n.toLowerCase(); return m.indexOf(n) >= 0 || n.indexOf(m) >= 0; })[0] || null; };
    function guideAsk(i) {
      var g = GUIDE[i];
      if (!g) return say(XC('Thanks. Pick the closest one below, and ' + NAME + ' will make sure it fits when they confirm.', 'مشكور. اختار الأقرب من تحت، و' + NAME + ' بيتأكدون إنه يناسبك لين يأكدون.'), svcChips0());
      Q.stage = 'what';
      say((i ? '' : XC('Happy to help. ', 'من عيوني. ')) + '<span dir="auto">' + esc(g.q) + '</span>', g.ans.map(function (o, k) { return ['ga:' + i + ':' + k, '<span dir="auto">' + esc(o.a) + '</span>']; }));
    }

    function offer3(lm) { var om = toMin(lm.t), three = []; for (var mi = 0, md = at0(new Date()); mi < 45 && three.length < 3; mi++, md.setDate(md.getDate() + 1)) { if (iso(md) === lm.d) continue; var ml = times(md).list; if (!ml.length) continue; var best = ml.slice().sort(function (x, y) { return Math.abs(toMin(x) - (om == null ? 600 : om)) - Math.abs(toMin(y) - (om == null ? 600 : om)); })[0]; three.push([new Date(md), best]); }
        if (three.length) { window.PHX_move3 = three.map(function (x) { return iso(x[0]) + ' ' + x[1]; }); return say(XC('No problem. The next free times for your ', 'مب مشكلة. أقرب أوقات فاضية لـ ') + '<b>' + esc(lm.s) + '</b>' + XC(', close to the same time:', '، قريبة من نفس الوقت:'), three.map(function (x) { return ['j:' + iso(x[0]) + '|' + x[1], '<b>' + esc(dayNameC(x[0])) + '</b><small>' + x[1] + '</small>', 'card']; }).concat([['day', XC('Another day', 'يوم ثاني')]])), true; } return false; }
    function next() {
      if (!Q.s) {
        Q.stage = 'what';
        if (Q.soon && !Q.d) { // soonest free time (in the asked time of day) before the service is chosen
          Q.soon = false;
          for (var si0 = 0, sd0 = at0(new Date()); si0 < 60; si0++, sd0.setDate(sd0.getDate() + 1)) {
            var sl0 = times(sd0).list.filter(inPart);
            if (sl0.length) { Q.d = new Date(sd0); if (!Q.t) Q.t = sl0[0]; Q.told = iso(Q.d) + '|' + Q.t; say(XC('The soonest free time', 'أقرب وقت فاضي') + (Q.part ? XC(' at that time of day', ' في هالوقت من اليوم') : '') + ': <b>' + esc(dayNameC(Q.d)) + ' · ' + Q.t + '</b>.'); break; }
          }
        }
        // a day or time asked about before the service: say straight away if it is free
        var tk = (Q.d ? iso(Q.d) : '') + '|' + Q.t;
        if (Q.d && Q.told !== tk) {
          Q.told = tk; var fl = times(Q.d).list, msg;
          if (!fl.length) { msg = esc(dayNameC(Q.d)) + XC(' has no free times (closed or fully booked).', ' ما فيه أوقات فاضية (مسكّر أو محجوز بالكامل).'); Q.d = null; Q.t = ''; }
          else if (Q.t) msg = fl.indexOf(Q.t) >= 0 ? XC('Good news: ', 'بشارة: ') + '<b>' + esc(dayNameC(Q.d)) + ' · ' + Q.t + '</b>' + XC(' is free.', ' فاضي.') : '<b>' + Q.t + '</b>' + XC(' is taken that day, but there are other free times.', ' محجوز هاليوم، بس في أوقات ثانية فاضية.');
          else msg = '<b>' + esc(dayNameC(Q.d)) + '</b>' + XC(' has free times', ' فيه أوقات فاضية') + (Q.part ? XC(' at that time of day.', ' في هالفترة.') : '.');
          if (Q.part && fl.length && !Q.t && !fl.filter(inPart).length) msg = '<b>' + esc(dayNameC(Q.d)) + '</b>' + XC(' has no free times at that time of day, but other times are free.', ' ما فيه أوقات فاضية في هالفترة، بس في أوقات ثانية.');
          say(msg);
        }
        if (Q.greeted) return say(XC('What would you like to book?', 'شو تبا تحجز؟'), svcChips());
        Q.greeted = true;
        return say(XC('Hello, I’m the booking assistant for ', 'هلا، أنا مساعد الحجز لـ ') + '<b>' + esc(NAME) + '</b>. ' + XC('What would you like to book, and when? Choose one, or tell me in your own words.', 'شو تبا تحجز، ومتى؟ اختار، أو قول لي بكلامك.'),
          svcChips());
      }
      if (Q.soon && !Q.d) {
        Q.soon = false;
        for (var si = 0, sd = at0(new Date()); si < 60; si++, sd.setDate(sd.getDate() + 1)) {
          var sl = times(sd).list.filter(inPart);
          if (sl.length) { Q.d = new Date(sd); if (!Q.t) Q.t = sl[0]; say(XC('The soonest free time', 'أقرب وقت فاضي') + (Q.part ? XC(' at that time of day', ' في هالوقت من اليوم') : '') + ': <b>' + esc(dayNameC(Q.d)) + ' · ' + Q.t + '</b>.'); break; }
        }
      }
      // occasion brief: one quick tap for looks (makeup, hair, henna, bridal); goes to the team with the request
      if (!Q.occ && /make ?up|hair ?(do|style|up)|blow ?dry|styling|updo|henna|lash|glam|مكياج|ميك اب|تسريحة|سشوار|حنا|حناء|رموش/i.test(Q.s) && !/package|planning|planner|night|party|venue|decor|hall|catering|باقة|تنظيم|حفلة|ليلة|قاعة|ديكور|ضيافة/i.test(Q.s)) {
        Q.occ = true; Q.stage = 'occ';
        return say(XC('What is the occasion? It helps the team plan your look.', 'شو المناسبة؟ تساعد الفريق يجهزون اللوك.'),
          [['oc:Wedding', XC('Wedding', 'عرس')], ['oc:Henna night', XC('Henna night', 'ليلة الحنا')], ['oc:Eid', XC('Eid', 'العيد')], ['oc:Graduation', XC('Graduation', 'تخرج')], ['oc:Party', XC('Party', 'حفلة')], ['oc:Photo shoot', XC('Photo shoot', 'تصوير')], ['oc:', XC('Skip', 'تخطي')]]);
      }
      if (!Q.d) {
        Q.stage = 'day';
        var o = nextOpenings(new Date(), 5);
        return say(XC('Which day suits you? These days have free times:', 'أي يوم يناسبك؟ هذي الأيام فيها أوقات فاضية:'),
          o.map(function (a) { return [dayKey(a.d), esc(dayNameC(a.d))]; }).concat([['soon', XC('The soonest free time', 'أقرب وقت فاضي')]]));
      }
      var r = times(Q.d).list;
      if (!r.length) {
        Q.d = null; Q.stage = 'day';
        var alt = nextOpenings(new Date(), 3);
        return say(XC('That day has no free times. These are free instead:', 'هاليوم ما فيه أوقات فاضية. هذي فاضية بدالها:'), alt.map(function (a) { return ['j:' + iso(a.d) + '|' + a.t, esc(dayNameC(a.d)) + ' · ' + a.t]; }));
      }
      if (!Q.t || r.indexOf(Q.t) < 0) {
        Q.stage = 'time';
        var head = XC('Free times on ', 'الأوقات الفاضية يوم ') + '<b>' + esc(dayNameC(Q.d)) + '</b>:';
        var list = r;
        if (Q.part && !Q.t) {
          var pl = r.filter(inPart);
          if (pl.length) { list = pl; head = XC('Free times that suit you on ', 'الأوقات اللي تناسبك يوم ') + '<b>' + esc(dayNameC(Q.d)) + '</b>:'; }
          else head = XC('Nothing free at that time of day on ', 'ما في وقت فاضي في هالفترة يوم ') + '<b>' + esc(dayNameC(Q.d)) + '</b>. ' + XC('All free times that day:', 'كل الأوقات الفاضية هاليوم:');
        }
        if (Q.t) {
          var w = toMin(Q.t);
          head = '<b>' + esc(Q.t) + '</b>' + XC(' is not free that day. The closest free times:', ' مب فاضي هاليوم. أقرب الأوقات الفاضية:');
          list = r.slice().sort(function (a, b) { return Math.abs(toMin(a) - w) - Math.abs(toMin(b) - w); }).slice(0, 6).sort();
          Q.t = '';
        }
        return say(head, list.slice(0, 10).map(function (t) { return ['t:' + t, skySvg(t) + t]; }).concat([['day', XC('Another day', 'يوم ثاني')]]));
      }
      if (!Q.n) { Q.stage = 'name'; return say(XC('Great: ', 'تمام: ') + '<b>' + esc(Q.s) + ' · ' + esc(dayNameC(Q.d)) + ' · ' + Q.t + '</b>. ' + XC('What name should I put it under?', 'باسم منو أحجز؟')); }
      if (!Q.p) { Q.stage = 'phone'; return say(XC('And your phone number, so ' + NAME + ' can confirm with you?', 'وشو رقمك، عشان ' + NAME + ' يأكدون وياك؟')); }
      if (RULES.length && Q.rules == null) {
        Q.stage = 'rules';
        return say(XC('Before you book, ' + NAME + ' asks you to check:', 'قبل الحجز، ' + NAME + ' يطلبون تتأكد من:') + '<ul class="cbr">' + RULES.map(function (r) { return '<li dir="auto">' + esc(r) + '</li>'; }).join('') + '</ul>' + XC('Is all of that fine for you?', 'كل هذا تمام عندك؟'),
          [['ru:1', XC('Yes, all fine', 'هيه، كله تمام'), 'go'], ['ru:0', XC('Not sure, they can ask me', 'مب متأكد، يسألوني')]]);
      }
      if (Q.x === null) {
        Q.stage = 'extra';
        return say(XC('Anything they should know? For example what you need, the area, or your budget. You can skip this.', 'في شي لازم يعرفونه؟ مثلاً شو تحتاج، المنطقة، أو الميزانية. تقدر تتخطاه.'), [['x:', XC('No, that’s all', 'لا، بس')]]);
      }
      Q.stage = 'review';
      say('<b>' + XC('Please check:', 'تأكد لو سمحت:') + '</b><ul class="cbr"><li>' + esc(Q.s) + '</li><li>' + esc(dayNameC(Q.d)) + ' · ' + Q.t + '</li><li dir="auto">' + '<b dir="auto">' + esc(Q.n) + '</b> · <span dir="ltr" class="cbph">' + chunkPh(Q.p) + '</span></li>' + (Q.x ? '<li dir="auto">' + esc(Q.x) + '</li>' : '') + (Q.note ? '<li dir="auto">' + esc(Q.note) + '</li>' : '') + (RULES.length ? '<li>' + (Q.rules ? XC('“Before you book” points: all fine', 'شروط الحجز: كلها تمام') : XC('“Before you book” points: they will check with you', 'شروط الحجز: بيتأكدون وياك')) + '</li>' : '') + '</ul>' +
        XC('This is a request. ' + NAME + ' confirms it with you.', 'هذا طلب، و' + NAME + ' يأكدونه وياك.'),
        [['send', C.phone ? XC('Send my request on WhatsApp', 'أرسل طلبي في الواتساب') : XC('Send my request', 'أرسل طلبي'), 'go'], ['chg:s', XC('Change service', 'غيّر الخدمة')], ['chg:n', XC('Fix name', 'صحح الاسم')], ['chg:p', XC('Fix number', 'صحح الرقم')], ['chg:d', XC('Change day or time', 'غيّر اليوم أو الوقت')]]);
    }

    // read-back in chunks, so a wrong digit is easy to spot (e.g. +971 · 50 · 123 · 4567)
    function chunkPh(p) {
      var d = String(p || '').replace(/[^\d+]/g, ''), g = [];
      if (/^\+?971\d{8,9}$/.test(d)) { var r = d.replace(/^\+?971/, ''); g = ['+971', r.slice(0, r.length - 7), r.slice(-7, -4), r.slice(-4)]; }
      else if (/^0\d{9}$/.test(d)) g = [d.slice(0, 3), d.slice(3, 6), d.slice(6)];
      else if (String(p).trim().split(/[\s\-.]+/).length >= 2) g = String(p).trim().split(/[\s\-.]+/).map(function (y) { return y.replace(/[^\d+]/g, ''); });
      else { var x = d.replace(/^\+/, ''), e = x.length; if (e > 4) { g.unshift(x.slice(e - 4)); e -= 4; } while (e > 0) { g.unshift(x.slice(Math.max(0, e - 3), e)); e -= 3; } if (g.length > 1 && g[0].length === 1) { g[1] = g[0] + g[1]; g.shift(); } if (d[0] === '+') g[0] = '+' + g[0]; }
      return g.filter(Boolean).map(function (x) { return '<i>' + esc(x) + '</i>'; }).join(' ');
    }
    function fillAndSend() {
      sv.value = Q.s; sv.dispatchEvent(new Event('change'));
      setDay(Q.d); $('tm').value = Q.t; $('tm').dispatchEvent(new Event('change'));
      var nm = $('nm'), ph = $('ph'), nt = $('nt');
      if (nm) nm.value = Q.n; if (ph) ph.value = Q.p;
      if (nt && Q.x) nt.value = (nt.value ? nt.value + '\n' : '') + Q.x;
      if (Q.rules) [].forEach.call(document.querySelectorAll('[name=rul]'), function (c) { c.checked = true; });
      window.step(3);
      var miss = [].filter.call(form.querySelectorAll('.stp[data-st="3"] input,.stp[data-st="3"] select,.stp[data-st="3"] textarea'), function (e) { return !e.checkValidity(); });
      if (miss.length) {
        say(XC('Almost done. I filled in the form for you; please add the last details there and tap the button.', 'باقي شوي. عبّيت لك النموذج، كمّل آخر التفاصيل هناك واضغط الزر.'), [['close', XC('Go to the form', 'روح للنموذج'), 'go']]);
        return;
      }
      if (form.requestSubmit) form.requestSubmit(); else form.dispatchEvent(new Event('submit', { cancelable: true }));
      setTimeout(function () {
        var ref = ((ok && ok.querySelector('.cch b')) || {}).textContent || '';
        say('✓ ' + XC('Your request is ready', 'طلبك جاهز') + (ref ? ' (' + esc(ref) + ')' : '') + '. ' + (C.phone ? XC('WhatsApp opens so you can send it to ' + NAME + '.', 'الواتساب بيفتح عشان ترسله لـ ' + NAME + '.') : XC(NAME + ' will contact you to confirm.', NAME + ' بيتواصلون وياك عشان يأكدون.')), [['close', XC('See it on the page', 'شوفه في الصفحة')]]);
      }, 150);
    }

    function act(a) {
      if (a.indexOf('oc:') === 0) { var ov = a.slice(3); if (ov) Q.note = ((Q.note ? Q.note + ' · ' : '') + XC('Occasion: ', 'المناسبة: ') + XC(ov, ({ 'Wedding': 'عرس', 'Henna night': 'ليلة الحنا', 'Eid': 'العيد', 'Graduation': 'تخرج', 'Party': 'حفلة', 'Photo shoot': 'تصوير' })[ov] || ov)).slice(0, 300); }
      else if (a.indexOf('s:') === 0) { Q.s = a.slice(2); }
      else if (a.indexOf('d:') === 0) { var p = a.slice(2).split('-'); Q.d = new Date(+p[0], +p[1] - 1, +p[2]); Q.t = ''; }
      else if (a.indexOf('j:') === 0) { var b = a.slice(2).split('|'), q = b[0].split('-'); Q.d = new Date(+q[0], +q[1] - 1, +q[2]); Q.t = b[1]; }
      else if (a === 'soon') { var o = nextOpening(new Date()); if (o) { Q.d = o.d; Q.t = o.t; } }
      else if (a.indexOf('t:') === 0) { Q.t = a.slice(2); }
      else if (a === 'day') { Q.d = null; Q.t = ''; }
      else if (a === 'x:') { Q.x = ''; }
      else if (a.indexOf('ru:') === 0) { Q.rules = a === 'ru:1'; }
      else if (a === 'chg:s') { Q.s = ''; }
      else if (a === 'chg:d') { Q.d = null; Q.t = ''; }
      else if (a === 'chg:n') { Q.n = ''; }
      else if (a === 'chg:p') { Q.p = ''; }
      else if (a === 'send') { return fillAndSend(); }
      else if (a === 'cx') { return say(XC('Of course. Can I add why, in one tap? It helps them, and you can skip it.', 'أكيد. أضيف السبب بضغطة؟ يساعدهم، وتقدر تتخطاه.'), [['cxr:ill', XC('Not feeling well', 'تعبان')], ['cxr:up', XC('Something came up', 'طرا لي شي')], ['cxr:far', XC('Travelling or too far', 'مسافر أو المكان بعيد')], ['cxr:cost', XC('It is over my budget', 'فوق ميزانيتي')]].concat(lastBk() && lastBk().d ? [['cxp', XC('Pass my place to a friend', 'أعطي موعدي حق ربيعي')]] : []).concat([['cxr:', XC('Skip', 'تخطّى')]])); }
      else if (a === 'cxp') { var lp = lastBk(); if (!lp || !lp.d) return say(XC('I could not find your booking on this phone.', 'ما لقيت موعدك على هالتلفون.')); var tk = location.href.split('#')[0] + '#take=' + encodeURIComponent([lp.d, lp.t || '', lp.s || ''].join('|')); window.open('https://wa.me/?text=' + encW(XC('I booked ' + (lp.s || 'a visit') + ' at ' + (C.name || '') + ' on ' + lp.d + (lp.t ? ' at ' + lp.t : '') + ' but I cannot go. Would you like my place? Open this and send your request:', 'حجزت ' + (lp.s || 'موعد') + ' عند ' + (C.name || '') + ' يوم ' + lp.d + (lp.t ? ' الساعة ' + lp.t : '') + ' بس ما بقدر أروح. تبا مكاني؟ افتح الرابط وأرسل طلبك:')) + encodeURIComponent(' ' + tk), '_blank'); return say(XC('WhatsApp opens so you can pick a friend. Their request will say they are taking your place, and ' + esc(C.name || 'the place') + ' still has to confirm. Shall I tell them too?', 'الواتساب بيفتح عشان تختار ربيعك. طلبه بيقول إنه ماخذ مكانك، و' + esc(C.name || 'المكان') + ' لازم يأكدون. أخبرهم بعد؟'), [['cxpb', XC('Tell ' + esc(C.name || 'them'), 'خبّر ' + esc(C.name || 'هم'))], ['cxr:', XC('Just cancel', 'ألغي وبس')]]); }
      else if (a === 'cxpb') { var lq = lastBk() || {}; window.open('https://wa.me/' + C.phone + '?text=' + encW(XC('Hello ' + (C.name || '') + ', I cannot come to my booking' + (lq.d ? ': ' + (lq.s || '') + ' on ' + lq.d + (lq.t ? ' at ' + lq.t : '') + (lq.ref ? ' (' + lq.ref + ')' : '') : '') + '. A friend may send a request for the same time to take my place. Thank you.', 'هلا ' + (C.name || '') + '، ما بقدر أيي موعدي' + (lq.d ? ': ' + (lq.s || '') + ' يوم ' + lq.d + (lq.t ? ' الساعة ' + lq.t : '') + (lq.ref ? ' (' + lq.ref + ')' : '') : '') + '. ممكن ربيعي يرسل طلب لنفس الوقت ياخذ مكاني. مشكورين.')), '_blank'); return say(XC('WhatsApp opens with the message. You send it yourself.', 'الواتساب بيفتح والرسالة جاهزة، وأنت ترسلها.')); }
      else if (a.indexOf('cxr:') === 0) { var RS = { ill: ['I am not feeling well', 'تعبان شوي'], up: ['something came up', 'طرا لي شي'], far: ['I am travelling or it is too far for me', 'مسافر أو المكان بعيد علي'], cost: ['it is over my budget for now', 'فوق ميزانيتي الحين'] }, rk = RS[a.slice(4)], lb = lastBk(); window.PHX_cxReason = a.slice(4); window.open('https://wa.me/' + C.phone + '?text=' + encW(XC('Hello ' + (C.name || '') + ', I need to cancel my booking' + (lb ? ': ' + lb.s + ' on ' + lb.d + ' at ' + lb.t + (lb.ref ? ' (' + lb.ref + ')' : '') : '') + (rk ? ', because ' + rk[0] : '') + '. Sorry, and thank you.', 'هلا ' + (C.name || '') + '، أبا ألغي موعدي' + (lb ? ': ' + lb.s + ' يوم ' + lb.d + ' الساعة ' + lb.t + (lb.ref ? ' (' + lb.ref + ')' : '') : '') + (rk ? '، السبب: ' + rk[1] : '') + '. آسف، ومشكورين.')), '_blank'); return say(XC('WhatsApp opens with the message. You send it yourself.', 'الواتساب بيفتح والرسالة جاهزة، وأنت ترسلها.')); }
      else if (a === 'mv') { var lm = lastBk(); if (lm && lm.s) { Q.s = lm.s; Q.d = null; Q.t = ''; Q.note = XC('Please move my booking', 'أبا أغير موعدي') + (lm.ref ? ' ' + lm.ref : '') + ' (' + lm.d + ' ' + lm.t + ')'; if (offer3(lm)) return; say(XC('Good choice. Let’s find a new time for your ', 'زين. خلنا نلقى وقت يديد لـ ') + '<b>' + esc(lm.s) + '</b>.'); return next(); } }
      else if (a.indexOf('rl:') === 0) {
        var rw = new Date(), rk2 = a.slice(3); rw.setSeconds(0, 0);
        if (rk2 === 't') { rw.setHours(20, 0); if (rw <= new Date()) rw.setDate(rw.getDate() + 1); }
        else if (rk2 === 'm') { rw.setDate(rw.getDate() + 1); rw.setHours(10, 0); }
        else { var dd = (6 - rw.getDay() + 7) % 7 || 7; rw.setDate(rw.getDate() + dd); rw.setHours(10, 0); }
        var f2 = function (d) { return d.toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z'; }, re = new Date(rw.getTime() + 15 * 60e3), nm = (C.name || 'PHONIEX').replace(/[\r\n,;]/g, ' ');
        var ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//PHONIEX//Remind me//EN', 'BEGIN:VEVENT', 'UID:rl' + Date.now() + '@phoniex', 'DTSTAMP:' + f2(new Date()), 'DTSTART:' + f2(rw), 'DTEND:' + f2(re), 'SUMMARY:' + XC('Book at ', 'احجز عند ') + nm, 'DESCRIPTION:' + location.href.split('#')[0].split('?')[0], 'URL:' + location.href.split('#')[0].split('?')[0], 'BEGIN:VALARM', 'TRIGGER:PT0M', 'ACTION:DISPLAY', 'DESCRIPTION:' + XC('Book at ', 'احجز عند ') + nm, 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
        try { var bl = new Blob([ics], { type: 'text/calendar' }), ua = document.createElement('a'); ua.href = URL.createObjectURL(bl); ua.download = 'remind-me.ics'; ua.hidden = true; ua.textContent = 'remind-me.ics'; document.body.appendChild(ua); ua.click(); setTimeout(function () { URL.revokeObjectURL(ua.href); ua.remove(); }, 1000); } catch (e) {}
        window.PHX_remind = rw.toISOString();
        return say(XC('Done. Open the file to add the reminder for ', 'تمام. افتح الملف عشان تضيف التذكير يوم ') + '<b>' + esc(dayNameC(rw)) + ' · ' + ('0' + rw.getHours()).slice(-2) + ':00</b>' + XC('. It brings you back to this page.', '. بيرجعك لهالصفحة.'), [['go', XC('Book now instead', 'احجز الحين أحسن')]]);
      }
      else if (a.indexOf('gd:') === 0) { return guideAsk(+a.slice(3) || 0); }
      else if (a.indexOf('ga:') === 0) {
        var gp = a.slice(3).split(':'), gq = GUIDE[+gp[0]], go = gq && gq.ans[+gp[1]];
        if (!go) return guideAsk(0);
        Q.note = ((Q.note ? Q.note + ' · ' : '') + gq.q + ' ' + go.a).slice(0, 300);
        var gs = svcByName(go.s);
        if (!gs) return guideAsk(+gp[0] + 1);
        Q.s = gs.n; say(XC('Then ', 'إذن ') + '<b>' + esc(gs.n) + '</b>' + XC(' is the best fit.', ' هو الأنسب لك.'));
      }
      else if (a === 'keep') { say(XC('No problem, your booking stays as it is.', 'ولا يهمك، موعدك مثل ما هو.')); return; }
      else if (a === 'wa') { window.open('https://wa.me/' + C.phone, '_blank'); return; }
      else if (a === 'allsv') { return say(XC('Everything ' + NAME + ' offers:', 'كل خدمات ' + NAME + ':'), svcChips0()); }
      else if (a === 'go') { }
      else if (a === 'close') { close(); var tgt = (ok && ok.classList.contains('show')) ? ok : $('book'); if (tgt) tgt.scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
      next();
    }

    // ---- answers from what the page itself says (never invented) ----
    var hoursText = function () { var c = [].filter.call(document.querySelectorAll('.info .card'), function (x) { return /Opening hours|أوقات الدوام/.test(x.textContent); })[0]; return c ? c.innerText.replace(/Opening hours|أوقات الدوام/, '').replace(/\s*\n\s*/g, ' · ').replace(/^ · /, '').trim() : ''; };
    var policyText = function () { var p = document.querySelector('.pol p'); return p ? p.textContent.trim() : ''; };
    var hasPrice = function (p) { var r = String(p || '').replace(/\d+(?:[.,]\d+)?\s*(?:min(?:ute)?s?|h(?:ou)?rs?|h|hours?|days?|nights?|دقيقة|دقايق|دقائق|ساعة|ساعات|ساعتين|يوم|ليلة)(?![\p{L}])/giu, ''); return !!p && !/on request|عند الطلب/i.test(p) && (/\d/.test(r) || /free|مجان|AED|درهم|\$|€|£|SAR|ريال/i.test(r)); };
    var priceOf = function (n) { var v = svcs.filter(function (x) { return x.n === n; })[0]; return v && hasPrice(v.p) ? v.p : ''; };
    function answer(r) {
      if (r.ask === 'price') {
        var one = (r.o && r.o.text) || Q.s;
        if (one) { var p = priceOf(one); return '<b>' + esc(one) + '</b>: ' + (p ? esc(p) : XC('the price is given on request. ' + NAME + ' will tell you when they confirm.', 'السعر عند الطلب، و' + NAME + ' بيخبرونك لين يأكدون.')); }
        return XC('Here are the prices:', 'هذي الأسعار:') + '<ul class="cbr">' + svcs.map(function (v) { return '<li>' + esc(v.n) + ': ' + esc(priceOf(v.n) || XC('on request', 'عند الطلب')) + '</li>'; }).join('') + '</ul>';
      }
      if (r.ask === 'tags') {
        return XC('Special hours at ' + NAME + ':', 'أوقات خاصة عند ' + NAME + ':') + '<ul class="cbr">' + TAGS0.map(function (g) { return '<li dir="auto"><b>' + esc(g.l) + '</b>: ' + (g.days ? g.days.map(function (o, i) { return o ? new Date(2024, 0, 7 + i).toLocaleDateString(CAR ? 'ar-AE' : 'en-GB', { weekday: 'short' }) : ''; }).filter(Boolean).join(CAR ? '، ' : ', ') : XC('every day', 'كل يوم')) + ' · ' + esc(g.from) + '–' + esc(g.to) + '</li>'; }).join('') + '</ul>' + XC('Tell me a day and I’ll find a time in those hours.', 'قول لي أي يوم، وبدور لك وقت في هالساعات.');
      }
      if (r.ask === 'prep') {
        var ps = (r.o && (r.o.value || r.o.text)) || Q.s, pl = prepFor(ps || '');
        if (!PREP.length) return XC(NAME + ' has not added any special steps. Just come on time; if you are unsure, ask them on WhatsApp.', NAME + ' ما حطوا خطوات خاصة. تعال على الموعد، ولو عندك سؤال اسألهم على الواتساب.');
        if (!ps && PREP.some(function (x) { return x.s; })) return XC('How to get ready depends on the service:', 'التجهيز يختلف حسب الخدمة:') + '<ul class="cbr">' + PREP.map(function (x) { return '<li dir="auto">' + (x.s ? esc(x.s) + ': ' : '') + esc(x.t) + '</li>'; }).join('') + '</ul>';
        return pl.length ? XC('How to get ready' + (ps ? ' for ' + esc(ps) : '') + ':', 'كيف تتجهز' + (ps ? ' لـ' + esc(ps) : '') + ':') + '<ul class="cbr">' + pl.map(function (t) { return '<li dir="auto">' + esc(t) + '</li>'; }).join('') + '</ul>' : XC('Nothing special for ' + esc(ps) + '. Just come on time.', 'ما في شي خاص لـ' + esc(ps) + '. بس تعال على الموعد.');
      }
      if (r.ask === 'hours') {
        var h = hoursText(), out = h ? XC('Opening hours: ', 'أوقات الدوام: ') + esc(h) + '.' : '';
        if (r.d) { var l = times(r.d).list; out += ' ' + esc(dayNameC(r.d)) + ': ' + (l.length ? XC('the booking calendar has free times from ', 'في التقويم أوقات فاضية من ') + l[0] + '.' : XC('no free times in the booking calendar.', 'ما في أوقات فاضية في التقويم.')); }
        return out || XC('I don’t have their hours here, but I can show you the free times.', 'ما عندي أوقات الدوام، بس أقدر أوريك الأوقات الفاضية.');
      }
      if (r.ask === 'where') {
        var tpi = tempInfo(); if (tpi && tpi.place.length) return XC('For now they are at: ', 'حالياً موقعهم: ') + '<b dir="auto">' + esc(tpi.place.join(' · ')) + '</b> (' + esc(tpi.first.trim()) + ').';
        var q = encodeURIComponent((C.name || '') + ' ' + (C.city || ''));
        return XC('They are in ', 'موقعهم في ') + '<b>' + esc(C.city || XC('the UAE', 'الإمارات')) + '</b>. ' + XC('The exact address is shared when they confirm. ', 'العنوان بالضبط يوصلك لين يأكدون. ') + '<a href="https://www.google.com/maps/search/?api=1&query=' + q + '" target="_blank" rel="noopener">' + XC('Open the map', 'افتح الخريطة') + '</a>';
      }
      if (r.ask === 'policy') { var pt = policyText(); return pt ? XC('Their policy: ', 'سياستهم: ') + esc(pt) : XC(NAME + ' will tell you their policy when they confirm.', NAME + ' بيخبرونك بسياستهم لين يأكدون.'); }
      if (r.ask === 'services') return XC('This is what you can book:', 'هذا اللي تقدر تحجزه:') + '<ul class="cbr">' + svcs.map(function (v) { return '<li>' + esc(v.n) + (priceOf(v.n) ? ' · ' + esc(priceOf(v.n)) : '') + '</li>'; }).join('') + '</ul>';
      return '';
    }
    var lastBk = function () { try { return JSON.parse(localStorage.getItem('phxb_last:' + location.pathname + ':' + (C.name || '')) || 'null'); } catch (e) { return null; } };
    var CHANGE = /\b(change|instead|actually|rather|make it|switch|no,? )|بدال|غير|خله|خليه|لا،? /i;

    // ---- the real AI, when this page can reach PHONIEX (only suggests; the page checks every time is really free) ----
    var H = [];
    function freeMap() { var o = {}, d = at0(new Date()); for (var i = 0; i < 21; i++) { var l = times(d).list; if (l.length) o[iso(d)] = l.slice(0, 24); d.setDate(d.getDate() + 1); } return o; }
    function askAI(text) {
      if (!C.api || !window.fetch) return Promise.resolve(null);
      var ctl = window.AbortController ? new AbortController() : null; var to = setTimeout(function () { if (ctl) ctl.abort(); }, 9000);
      return fetch(C.api, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, signal: ctl ? ctl.signal : undefined,
        body: JSON.stringify({ mode: 'book', message: text, history: H.slice(-8), biz: { name: C.name || '', city: C.city || '', hours: hoursText(), policy: policyText(), services: svcs.map(function (v) { return { name: v.n, price: priceOf(v.n) }; }), free: freeMap() }, state: { service: Q.s, date: Q.d ? iso(Q.d) : '', time: Q.t, name: Q.n, phone: Q.p } }) })
        .then(function (r) { clearTimeout(to); return r.ok ? r.json() : null; }).catch(function () { clearTimeout(to); return null; });
    }
    function useAI(o) {
      if (!o || typeof o.reply !== 'string') return false;
      if (typeof o.service === 'string' && svcs.some(function (v) { return v.n === o.service; })) Q.s = o.service;
      if (typeof o.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(o.date)) { var p = o.date.split('-'), d = new Date(+p[0], +p[1] - 1, +p[2]); if (d >= at0(new Date())) { Q.d = d; } }
      if (typeof o.time === 'string' && /^\d{2}:\d{2}$/.test(o.time)) Q.t = o.time; // next() checks it is free and offers the closest if not
      if (typeof o.name === 'string' && o.name.trim() && !Q.n) Q.n = o.name.trim().slice(0, 40);
      if (typeof o.phone === 'string' && o.phone.replace(/\D/g, '').length >= 9 && !Q.p) Q.p = o.phone.replace(/[^\d+]/g, '').slice(0, 16);
      if (typeof o.note === 'string' && o.note.trim()) Q.note = ((Q.note ? Q.note + ' · ' : '') + o.note.trim()).slice(0, 300);
      var b = document.createElement('div'); b.className = 'cbb'; b.setAttribute('dir', 'auto'); b.textContent = o.reply.slice(0, 600); log.appendChild(b); H.push({ role: 'assistant', content: o.reply.slice(0, 600) });
      return true;
    }

    function hear(text) {
      text = String(text || '').trim(); if (!text) return;
      var mk = maskIds(text); if (mk !== text) { text = mk; me(text); say(XC('For your privacy I removed the ID or passport number. It isn’t needed to book.', 'للخصوصية شلت رقم الهوية أو الجواز. ما نحتاجه للحجز.'));  if (text.replace(/\[(ID )?number removed\]|my|is|it|emirates id|passport|number|no\.?|رقم|هويتي|الهوية|هوية|جوازي|جواز السفر|جواز|[\s:#.,،]/gi, '').length < 3) return; } else me(text);
      var az = arabizi(text); if (az) text = az;
      if (/[\u0600-\u06FF]/.test(text)) CAR = true; else if (/[a-z]{2}/i.test(text)) CAR = false; H.push({ role: 'user', content: text.slice(0, 400) });
      if (Q.stage === 'review' && /^(yes|yeah|yep|yup|ok|okay|confirm|send|send it|book it|go ahead|sure|perfect|correct|هيه|ايوه|إيوه|اي|تمام|اوكي|اكد|أكد|ارسل|أرسل|احجز|صح)(?![a-z\u0600-\u06FF])/i.test(text)) return fillAndSend();
      if (Q.stage === 'rules') { if (/^(yes|yeah|yep|ok|okay|fine|sure|all (good|fine)|هيه|ايوه|اي|تمام|اوكي|زين|كله تمام)/i.test(text)) { Q.rules = true; return next(); } if (/^(no|not sure|maybe|لا|مب متأكد|يمكن)/i.test(text)) { Q.rules = false; return next(); } }
      if (Q.stage === 'occ' && text.length <= 60 && !/\d{1,2}[:.]\d{2}|tomorrow|today|بكرة|باجر|اليوم/i.test(text)) { Q.stage = ''; if (!/^(skip|no|none|لا|تخطي|ما في)$/i.test(text)) Q.note = ((Q.note ? Q.note + ' · ' : '') + XC('Occasion: ', 'المناسبة: ') + text).slice(0, 300); return next(); }
      if (Q.stage === 'extra' && /^(no|nope|nothing|none|no,? thanks?( you)?|nothing else|that'?s all|that is all|all good|yes|ok|okay|لا|لا شكرا|لا مشكور|ما في|ماشي|بس|خلاص|ما في شي|هيه|تمام|اوكي)[.!]?$/i.test(text)) { Q.x = ''; return next(); }
      // emergencies stop the booking; urgent needs get the owner's own urgent words and the soonest time
      var EMG = /(can'?t|cannot|not able to) breathe|not breathing|chest pain|heart attack|stroke|unconscious|passed out|fainted|seizure|heavy bleeding|bleeding (a lot|heavily|badly)|overdose|poison(ed|ing)|suicid|kill myself|gas leak|smell(s|ing)? gas|(there'?s a|on) fire|car (crash|accident)|(had|in) an accident|emergency|طوارئ|ما (اقدر|أقدر|قادر) (اتنفس|أتنفس)|ما يتنفس|الم في الصدر|ألم في الصدر|نوبة قلبية|جلطة|مغمى عليه|اغمى عليه|أغمى عليه|نزيف|تسمم|انتحار|تسرب غاز|ريحة غاز|حريق|حادث/i;
      var URG = /\burgent(ly)?\b|\basap\b|as soon as possible|right now|in (a lot of )?pain|it hurts|toothache|tooth ache|swollen|leak(ing)?|flood(ed|ing)|no water|no power|(ac|a\/c|aircon|air con) (is )?(not working|stopped|broken)|broke down|broken down|locked out|مستعجل|ضروري|بسرعة|الحين الحين|يعورني|توجعني|(?:^|[\s،.])(?:الم|ألم)(?=$|[\s،.؟!])|منتفخ|تسريب|تسرب|غرقان|ما فيه ماي|ما فيه كهربا|المكيف (خربان|عطلان|واقف)|السيارة (خربت|عطلت|واقفة)|مقفل علي/i;
      if (EMG.test(text) && !Q.emg) {
        Q.emg = true;
        return say('<b>' + XC('If this is an emergency, call your local emergency number now.', 'إذا الحالة طارئة، اتصل برقم الطوارئ المحلي الحين.') + '</b> ' + XC('In the UAE: 999 police, 998 ambulance, 997 fire. This booking chat cannot help in an emergency.', 'في الإمارات: ٩٩٩ الشرطة، ٩٩٨ الإسعاف، ٩٩٧ الدفاع المدني. محادثة الحجز ما تقدر تساعد في الطوارئ.'),
          (C.phone ? [['wa', XC('Message ' + NAME + ' now', 'راسل ' + NAME + ' الحين'), 'go']] : []).concat([['go', XC('It is not an emergency, continue', 'مب طارئة، كمّل')]]));
      }
      if (URG.test(text) && !Q.urg) {
        Q.urg = true; Q.soon = !Q.d;
        var ul = [].map.call(document.querySelectorAll('.xs-urgent li'), function (x) { return x.textContent.trim(); }).filter(Boolean).slice(0, 4);
        Q.note = ((Q.note ? Q.note + ' · ' : '') + XC('Urgent', 'مستعجل')).slice(0, 300);
        say(XC('I understand it is urgent. ', 'فاهم إنه مستعجل. ') + (ul.length ? XC('From ' + NAME + ':', 'من ' + NAME + ':') + '<ul class="cbr">' + ul.map(function (t) { return '<li dir="auto">' + esc(t) + '</li>'; }).join('') + '</ul>' : '') +
          XC('I will look for the soonest free time.', 'بدوّر لك أقرب وقت فاضي.') + (C.phone ? ' <a class="urg-wa" href="https://wa.me/' + esc(C.phone) + '?text=' + encW(XC('Hello ' + (C.name || '') + ', it is urgent: ', 'هلا ' + (C.name || '') + '، الموضوع مستعجل: ') + text.slice(0, 200)) + '" target="_blank" rel="noopener">' + XC('Or message ' + NAME + ' now', 'أو راسل ' + NAME + ' الحين') + '</a>' : ''));
      }
      // "start from your budget": the owner's own prices only; nothing is invented
      var BG = /(?:budget|under|below|less than|up to|max(?:imum)?|within|no more than|ميزانيت?ي|الميزانية|ميزانية|حدود|في حدود|أقل من|اقل من|تحت|ما يزيد عن)\s*(?:of|is|:|around|about|تقريبا|تقريباً)?\s*(?:aed|dhs?|dirhams?|درهم)?\s*([\d٠-٩][\d٠-٩,]*)/i;
      var bm = !Q.s && Q.stage !== 'phone' && Q.stage !== 'name' && BG.exec(text.replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }));
      if (bm) {
        var bud = +bm[1].replace(/,/g, ''), num = function (v) { var m = String(v.p || '').replace(/,/g, '').match(/(\d+(?:\.\d+)?)/); return m ? +m[1] : null; };
        var fit = svcs.filter(function (v) { var n = num(v); return n !== null && n <= bud; }).sort(function (a, b) { return num(b) - num(a); }).slice(0, 4);
        var ask = svcs.filter(function (v) { return num(v) === null; }).slice(0, 2), ppl = (text.match(/(\d{1,3})\s*(people|persons?|guests?|pax|kids|نفر|أشخاص|اشخاص|شخص|ضيف|ضيوف)/i) || [])[1];
        if (bud > 0 && (fit.length || ask.length)) {
          Q.note = ((Q.note ? Q.note + ' · ' : '') + XC('Budget about ', 'الميزانية حوالي ') + bud + (ppl ? XC(' for ' + ppl + ' people', ' حق ' + ppl + ' أشخاص') : '')).slice(0, 300);
          return say((fit.length ? XC('Within about ' + bud + ', from ' + NAME + '’s own prices:', 'في حدود ' + bud + '، من أسعار ' + NAME + ':') : XC('Nothing has a listed price within ' + bud + '. These are priced on request:', 'ما في سعر مكتوب في حدود ' + bud + '. هذي سعرها عند الطلب:')) + (ppl ? ' <small>' + XC('Prices may be per person or per booking; ' + NAME + ' confirms the total for ' + ppl + '.', 'السعر ممكن يكون للشخص أو للحجز؛ ' + NAME + ' يأكدون المجموع حق ' + ppl + '.') + '</small>' : ''),
            fit.concat(ask).map(function (v) { return ['s:' + v.n, '<b>' + esc(v.n) + '</b>' + (v.p ? '<small>' + esc(/on request/i.test(v.p) ? XC(v.p, 'السعر عند الطلب') : v.p) + '</small>' : '')]; }).concat([['allsv', XC('See everything', 'شوف كل شي')]]));
        }
      }
      var r = parseSay(text), used = false, said = false;
      var myB = log.lastElementChild, bef = { s: Q.s, d: Q.d, t: Q.t, n: Q.n, p: Q.p };
      if (r.intent === 'later') return say(XC('No rush. When should I remind you? It goes in your own calendar, nothing is booked.', 'على راحتك. متى أذكرك؟ بيكون في تقويمك أنت، وما بنحجز شي.'), [['rl:t', XC('Tonight, 8pm', 'الليلة، الساعة 8')], ['rl:m', XC('Tomorrow, 10am', 'باكر، الساعة 10 الصبح')], ['rl:w', XC('At the weekend', 'في الويكند')]]);
      // cancel / move / a person
      if (r.intent === 'cancel' || r.intent === 'move') {
        var lb = lastBk();
        if (r.intent === 'move' && lb && lb.s) { Q.s = lb.s; Q.d = null; Q.t = ''; Q.note = XC('Please move my booking', 'أبا أغير موعدي') + (lb.ref ? ' ' + lb.ref : '') + ' (' + lb.d + ' ' + lb.t + ')'; if (!r.d && !r.tt && offer3(lb)) return; say(XC('Sure. Let’s find a new time for your ', 'أكيد. خلنا نلقى وقت يديد لـ ') + '<b>' + esc(lb.s) + '</b>.'); r.d && (Q.d = r.d); r.tt && (Q.t = r.tt); return next(); }
        if (!C.phone) return say(XC('Please contact ' + NAME + ' directly to ' + (r.intent === 'cancel' ? 'cancel.' : 'change your booking.'), 'تواصل ويا ' + NAME + ' مباشرة عشان ' + (r.intent === 'cancel' ? 'تلغي.' : 'تغير موعدك.')));
        return say(r.intent === 'cancel' ? XC('I can prepare a message to ' + NAME + ' to cancel' + (lb ? ' your ' + esc(lb.s) + ' on ' + esc(lb.d) : '') + '. You send it yourself.', 'أقدر أجهز رسالة لـ ' + NAME + ' عشان تلغي' + (lb ? ' ' + esc(lb.s) + ' يوم ' + esc(lb.d) : '') + '، وأنت اللي ترسلها.') : XC('Which booking? Tell me the new day and time, or message them.', 'أي موعد؟ قول لي اليوم والوقت اليديد، أو راسلهم.'),
          (lb && lb.s ? [['mv', XC('Change the time instead', 'غيّر الوقت بدال'), 'go']] : []).concat([['cx', XC('Prepare the cancel message', 'جهّز رسالة الإلغاء')], ['keep', XC('Keep my booking', 'خلّ الموعد')]]));
      }
      if (r.intent === 'human') return say(C.phone ? XC('Of course. You can message ' + NAME + ' directly on WhatsApp.', 'أكيد. تقدر تراسل ' + NAME + ' على الواتساب مباشرة.') : XC('Please contact ' + NAME + ' directly.', 'تواصل ويا ' + NAME + ' مباشرة.'), C.phone ? [['wa', XC('Open WhatsApp', 'افتح الواتساب'), 'go'], ['go', XC('Keep booking here', 'كمّل الحجز هني')]] : null);
      if (r.intent === 'hi') { if (!Q.s) return say(XC('Hello! What would you like to book, and when?', 'هلا والله! شو تبا تحجز، ومتى؟'), svcChips()); say(XC('Hello!', 'هلا والله!')); return next(); }
      if (r.intent === 'thanks' && !r.d && !r.tt && !r.o) { say(XC('You’re welcome!', 'العفو، حياك!')); return Q.stage === 'review' || Q.stage === 'done' ? null : next(); }
      // facts said at any point, including corrections like "actually make it 6 pm"
      var canSvc = Q.stage === 'what' || Q.stage === 'day' || Q.stage === 'time' || CHANGE.test(text);
      if (r.o && canSvc && r.ask !== 'price' || (r.o && !Q.s)) { if (Q.s !== r.o.text) { Q.s = r.o.text; } used = true; }
      if (r.d) { if (!Q.d || iso(Q.d) !== iso(r.d)) { Q.d = r.d; if (!r.tt) Q.t = ''; } used = true; }
      if (r.tt && (r.d || Q.d || Q.stage === 'time' || CHANGE.test(text))) { Q.t = r.tt; used = true; }
      else if (r.tt && !r.d && !Q.d) { // a time with no day: the first day that time is free
        for (var ti = 0, td = at0(new Date()); ti < 14; ti++, td.setDate(td.getDate() + 1)) { if (times(td).list.indexOf(r.tt) >= 0) { Q.d = new Date(td); Q.t = r.tt; used = true; break; } }
      }
      if (r.part) { Q.part = r.part; used = true; if (!r.tt && Q.t && (toMin(Q.t) < r.part[0] || toMin(Q.t) >= r.part[1])) Q.t = ''; }
      if (r.soon) { Q.soon = true; used = true; }
      if (r.part && !r.d && !Q.d && !r.tt && !Q.t) Q.soon = true; // a time of day on its own: offer the soonest free time in it
      if (r.name && !Q.n) { Q.n = r.name; used = true; }
      if (r.phone) { Q.p = r.phone; used = true; }
      if (r.unsure && used && (r.d || r.tt || r.part)) {
        Q.unsure = true;
        var UN = XC('Not sure of the time yet: please confirm with me first', 'مب متأكد من الوقت للحين: أكدوا وياي أول');
        if (!Q.note || Q.note.indexOf(UN) < 0) Q.note = ((Q.note ? Q.note + ' · ' : '') + UN).slice(0, 300);
        say(XC('You don’t sound sure, so I won’t treat this as fixed. I noted it as a suggestion: ', 'حسيت إنك مب متأكد، فما بعتبره ثابت. سجلته كاقتراح: ') + '<b>' + esc([Q.d ? dayNameC(Q.d) : '', Q.t || ''].filter(Boolean).join(XC(' at ', ' الساعة ')) || XC('the time you said', 'الوقت اللي قلته')) + '</b>. ' + XC(NAME + ' will see “not sure yet” and check with you before holding it. Tell me if it changes.', NAME + ' بيشوفون «مب متأكد للحين» وبيتأكدون وياك قبل لا يثبتونه. خبرني لو تغيّر.'));
        window.PHX_unsure = { d: Q.d ? iso(Q.d) : '', t: Q.t || '', note: Q.note };
      } else if (used && (r.d || r.tt) && Q.unsure && !r.unsure && Q.note) {
        Q.unsure = false; Q.note = Q.note.split(' · ').filter(function (x) { return !/^Not sure of the time yet|^مب متأكد من الوقت/.test(x); }).join(' · ');
        window.PHX_unsure = null;
      }
      // "what I understood": show the facts taken from this message, each one tap to undo
      (function () {
        var u = [];
        if (Q.s && Q.s !== bef.s) u.push(['s', Q.s]);
        if (Q.d && (!bef.d || iso(Q.d) !== iso(bef.d))) u.push(['d', dayNameC(Q.d)]);
        if (Q.t && Q.t !== bef.t) u.push(['t', Q.t]);
        if (Q.n && Q.n !== bef.n) u.push(['n', Q.n]);
        if (Q.p && Q.p !== bef.p) u.push(['p', '•••' + String(Q.p).slice(-3)]);
        if (u.length < 2 || !myB || !myB.classList.contains('me')) return;
        var row = document.createElement('div'); row.className = 'cbu'; row.setAttribute('role', 'group'); row.setAttribute('aria-label', XC('What I understood', 'اللي فهمته'));
        row.innerHTML = '<small>' + XC('I understood:', 'فهمت:') + '</small>' + u.map(function (x) { return '<button type="button" data-u="' + x[0] + '" aria-label="' + esc(XC('Remove ', 'شيل ') + x[1]) + '" dir="auto">' + esc(x[1]) + ' <span aria-hidden="true">✕</span></button>'; }).join('');
        myB.insertAdjacentElement('afterend', row);
      })();
      if (r.ask) { var a = answer(r); if (a) { say(a); said = true; } if (r.ask === 'free' && !Q.s && svcs.length === 1) Q.s = svcs[0].n; used = true; }
      // what the current question was waiting for
      if (!used) {
        if (Q.stage === 'name') { Q.n = text.replace(/^(it'?s|i'?m|this is|انا|اسمي)\s+/i, '').slice(0, 40); used = true; }
        else if (Q.stage === 'phone') return say(XC('That doesn’t look like a phone number. Please type it again, e.g. 050 123 4567.', 'هذا مب رقم تلفون. اكتبه مرة ثانية، مثلاً 050 123 4567.'));
        else if (Q.stage === 'extra') { Q.x = /^(no|nope|nothing|none|no,? thanks?( you)?|nothing else|that'?s all|that is all|all good|لا|لا شكرا|لا مشكور|ما في|ماشي|بس|خلاص|ما في شي)[.!]?$/i.test(text) ? '' : text.slice(0, 300); used = true; }
      }
      // a name typed while another question was open, or a worry or need: keep it rather than say "sorry"
      if (!used && !Q.n && Q.stage !== 'what' && /^[a-z\u0600-\u06FF][a-z\u0600-\u06FF'’ -]{1,30}$/i.test(text) && text.split(/\s+/).length <= 3 && !/^(ok|okay|yes|no|sure|fine|hmm|زين|اوكي|تمام|هيه|لا)$/i.test(text)) { Q.n = text.slice(0, 40); used = true; say(XC('Thanks, ', 'مشكور يا ') + esc(Q.n) + '.'); }
      if (!used && Q.stage !== 'what' && text.split(/\s+/).length >= 4) { Q.note = ((Q.note ? Q.note + ' · ' : '') + text).slice(0, 300); say(XC('Thank you for telling me. I’ll pass that on to ' + NAME + '.', 'مشكور إنك خبرتني. بوصلها لـ ' + NAME + '.')); used = true; }
      if (used) return next();
      // nothing understood: ask the real AI if this page can reach it, otherwise explain what works
      var wait = document.createElement('div'); wait.className = 'cbb cbw'; wait.textContent = '…'; wait.setAttribute('aria-label', XC('Thinking', 'أفكر')); log.appendChild(wait); log.scrollTop = log.scrollHeight;
      askAI(text).then(function (o) {
        wait.remove();
        if (useAI(o)) return next();
        if (Q.stage === 'what') { Q.note = text.slice(0, 200); return say(XC('Thanks, I’ll pass that on to ' + NAME + '. Which of these is closest?', 'شكراً، بوصلها لـ ' + NAME + '. أي وحدة من هذي أقرب لطلبك؟'), svcChips()); }
        say(XC('Sorry, I didn’t catch that. You can say things like “tomorrow morning”, “Thursday at 4:30”, “the soonest time”, “how much is it?” or “where are you?”', 'آسف، ما فهمت عليك. تقدر تقول مثلاً «باجر الصبح»، «الخميس الساعة ٤ ونص»، «أقرب وقت»، «بكم؟» أو «وينكم؟»'));
        next();
      });
    }

    function open() {
      pn.hidden = false; fab.setAttribute('aria-expanded', 'true');
      if (!log.children.length) next();
      setTimeout(function () { inp.focus(); }, 50);
    }
    function close() { pn.hidden = true; fab.setAttribute('aria-expanded', 'false'); fab.focus(); }
    fab.addEventListener('click', function () { pn.hidden ? open() : close(); });
    pn.querySelector('.cbx').addEventListener('click', close);
    pn.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    log.addEventListener('click', function (e) {
      var u = e.target.closest('[data-u]'); if (!u) return;
      var k = u.dataset.u; if (k === 's') { Q.s = ''; Q.t = ''; } if (k === 'd') { Q.d = null; Q.t = ''; } if (k === 't') Q.t = ''; if (k === 'n') Q.n = ''; if (k === 'p') Q.p = '';
      u.disabled = true; u.classList.add('off'); if (Q.stage === 'review' || Q.stage === 'done') Q.stage = '';
      say(XC('OK, I removed that. ', 'تمام، شلته. ')); next();
    });
    log.addEventListener('click', function (e) { var b = e.target.closest('[data-a]'); if (!b) return; me(((b.querySelector('b') || b).textContent).replace(/\s+/g, ' ').trim()); act(b.dataset.a); });
    pn.querySelector('.cbi').addEventListener('submit', function (e) { e.preventDefault(); var v = inp.value; inp.value = ''; hear(v); });
    var mic = pn.querySelector('.cbm');
    if (mic) mic.addEventListener('click', function () {
      var r; try { r = new SR(); } catch (e) { return; }
      r.lang = AR ? 'ar-AE' : 'en-US'; r.interimResults = false;
      mic.classList.add('on'); r.onresult = function (e) { hear(e.results[0][0].transcript); };
      r.onend = function () { mic.classList.remove('on'); }; r.onerror = r.onend; r.start();
    });
    // anything written when no service matched is kept for the business
    form.addEventListener('submit', function () {
      if (!Q.note) return; var nt = $('nt'); if (!nt) return;
      var orig = nt.value; nt.value = (orig ? orig + '\n' : '') + XC('From the chat: ', 'من الدردشة: ') + Q.note;
      setTimeout(function () { nt.value = orig; }, 0);
    }, true);
  })();
})();


/* ---------- Keep it private (discreet booking): neutral calendar entry, and the place is asked to message only ---------- */
(function () {
  var f = document.getElementById('f'), nt = document.getElementById('nt'); if (!f || !nt) return;
  var AR = function () { return document.documentElement.lang === 'ar'; }, X = function (e, a) { return AR() ? a : e; };
  var box = document.createElement('div'); box.className = 'pvt';
  box.innerHTML = '<label><input type="checkbox" id="pvt"> <b>' + X('Keep it private', 'خلّه خاص') + '</b></label><small id="pvtH">' +
    X('Your calendar shows only “Appointment”. The place is asked to message you only, no calls, and to keep reminders plain.', 'التقويم يكتب «موعد» بس. ونطلب من المكان يراسلك بس، بدون اتصال، وتذكيراتهم تكون عامة.') + '</small>';
  var anchor = nt.closest('label') && nt.closest('label').nextSibling ? nt : nt; anchor.insertAdjacentElement('afterend', box);
  document.getElementById('pvt').setAttribute('aria-describedby', 'pvtH');
  var st = document.createElement('style');
  st.textContent = '.pvt{margin:10px 0 4px;padding:10px 12px;border:1px dashed var(--line);border-radius:12px;display:grid;gap:4px}.pvt label{display:flex;align-items:center;gap:8px;cursor:pointer;margin:0;min-height:32px}.pvt input{width:20px;height:20px;accent-color:var(--c)}.pvt small{color:var(--mut);font-size:13px}';
  document.head.appendChild(st);
  var on = function () { var c = document.getElementById('pvt'); return c && c.checked; };
  f.addEventListener('submit', function () {
    if (!on()) return; var orig = nt.value;
    nt.value = (orig ? orig + '\n' : '') + X('Private booking: please message me only (no calls) and keep any reminders plain, without the service name.', 'حجز خاص: لو سمحتوا راسلوني بس (بدون اتصال)، وخلوا التذكيرات عامة بدون اسم الخدمة.');
    setTimeout(function () { nt.value = orig; }, 0);
  }, true);
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('#ics'); if (!b || !on()) return;
    var d = (document.getElementById('dt') || {}).value, t = (document.getElementById('tm') || {}).value; if (!d || !t) return;
    e.stopPropagation(); e.preventDefault();
    var s = new Date(d + 'T' + t + ':00+04:00'), en = new Date(s.getTime() + 3600e3), fm = function (x) { return x.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, ''); };
    var ttl = X('Appointment', 'موعد');
    var ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//PHONIEX//Private//EN', 'BEGIN:VEVENT', 'UID:p' + Date.now() + '@phoniex', 'DTSTAMP:' + fm(new Date()), 'DTSTART:' + fm(s), 'DTEND:' + fm(en), 'SUMMARY:' + ttl, 'CLASS:PRIVATE', 'BEGIN:VALARM', 'TRIGGER:-PT2H', 'ACTION:DISPLAY', 'DESCRIPTION:' + ttl, 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' })); a.download = 'appointment.ics'; document.body.appendChild(a); a.click(); a.remove();
  }, true);
})();

/* ---------- Request tracker: Sent → Seen → Confirmed, kept only in this visitor's browser; the visitor moves it on when the place replies ---------- */
(function () {
  var C = window.PHXB || {}, ok = document.getElementById('ok'), f = document.getElementById('f'); if (!ok || !f) return;
  var AR = function () { return document.documentElement.lang === 'ar'; }, X = function (e, a) { return AR() ? a : e; };
  var esc = function (x) { return String(x == null ? '' : x).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var K = 'phxb_req:' + location.pathname + ':' + (C.name || ''), g = function (i) { return (document.getElementById(i) || {}).value || ''; };
  var get = function () { try { return JSON.parse(localStorage.getItem(K) || 'null'); } catch (e) { return null; } }, put = function (r) { try { r ? localStorage.setItem(K, JSON.stringify(r)) : localStorage.removeItem(K); } catch (e) {} };
  var st = document.createElement('style');
  st.textContent = '.rqt{margin:12px 0 0;padding:12px;border:1px solid var(--line);border-radius:14px;background:#fff;text-align:start}.rqt ol{list-style:none;display:flex;gap:0;margin:0 0 8px;padding:0;counter-reset:q}.rqt li{flex:1;position:relative;text-align:center;font-size:13px;font-weight:600;color:var(--mut);padding-top:28px}.rqt li::before{content:"";position:absolute;top:4px;inset-inline-start:calc(50% - 10px);width:20px;height:20px;border-radius:50%;border:2px solid var(--line);background:#fff;box-sizing:border-box}.rqt li::after{content:"";position:absolute;top:13px;inset-inline-start:calc(50% + 12px);width:calc(100% - 24px);height:2px;background:var(--line)}.rqt li:last-child::after{display:none}.rqt li.on{color:var(--ink)}.rqt li.on::before{background:var(--c);border-color:var(--c)}.rqt li.on::after{background:var(--c)}.rqt small{display:block;color:var(--mut);font-size:13px;margin:2px 0 8px}.rqt .r{display:flex;flex-wrap:wrap;gap:6px}.rqt button{min-height:40px;border:1px solid var(--line);background:#fff;border-radius:999px;padding:7px 14px;font:inherit;font-weight:600;font-size:14px;color:var(--ink);cursor:pointer}.rqt button.pr{background:var(--c);border-color:var(--c);color:#fff}.rqb{max-width:var(--w,760px);margin:10px auto;padding:0 16px}';
  document.head.appendChild(st);
  var NAME = function () { return C.name || X('the place', 'المكان'); };
  var ago = function (ts) { var m = Math.max(1, Math.round((Date.now() - ts) / 60000)); return m < 60 ? X(m + ' min ago', m === 1 ? 'قبل دقيقة' : m === 2 ? 'قبل دقيقتين' : 'قبل ' + m + (m <= 10 ? ' دقايق' : ' دقيقة')) : m < 1440 ? X(Math.round(m / 60) + ' h ago', 'قبل ' + Math.round(m / 60) + ' ساعة') : X(Math.round(m / 1440) + ' d ago', 'قبل ' + Math.round(m / 1440) + ' يوم'); };
  function html(r) {
    var steps = [X('Sent', 'انرسل'), X('Seen', 'شافوه'), X('Confirmed', 'تأكد')];
    var msg = r.k >= 2 ? X('Confirmed by ' + NAME() + '. See you then.', NAME() + ' أكدوا موعدك. نشوفك.') : r.k === 1 ? X(NAME() + ' has seen it. Waiting for them to confirm the time.', NAME() + ' شافوا طلبك. ننتظرهم يأكدون الوقت.') : X('Waiting for ' + NAME() + ' to reply · sent ' + ago(r.at), 'ننتظر رد ' + NAME() + ' · انرسل ' + ago(r.at));
    return '<ol aria-label="' + X('Request status', 'حالة الطلب') + '">' + steps.map(function (s, i) { return '<li class="' + (i <= r.k ? 'on' : '') + '"' + (i === r.k ? ' aria-current="step"' : '') + '>' + s + '</li>'; }).join('') + '</ol>' +
      '<b>' + esc(r.s) + ' · <bdi dir="ltr">' + esc(r.d) + ' ' + esc(r.t) + '</bdi></b><small role="status">' + msg + '</small><div class="r">' +
      (r.k < 1 ? '<button type="button" data-rq="1">' + X('They replied', 'ردوا علي') + '</button>' : '') +
      (r.k < 2 ? '<button type="button" class="pr" data-rq="2">' + X('They confirmed', 'أكدوا') + '</button>' : '') +
      (r.k < 2 && C.phone ? '<button type="button" data-rq="n">' + X('Send a gentle reminder', 'ذكّرهم بلطف') + '</button>' : '') +
      '<button type="button" data-rq="x">' + (r.k >= 2 ? X('Hide', 'خفّه') : X('Forget this request', 'انسى هالطلب')) + '</button></div>';
  }
  function act(box, e) {
    var b = e.target.closest && e.target.closest('[data-rq]'); if (!b) return; var r = get(); if (!r) return; var a = b.dataset.rq;
    if (a === 'n') { var m = X('Hello ' + (C.name || '') + ', just checking on my request: ' + r.s + ' on ' + r.d + ' at ' + r.t + ' (name: ' + r.n + '). Is the time OK? Thank you.', 'هلا ' + (C.name || '') + '، بس أتأكد من طلبي: ' + r.s + ' يوم ' + r.d + ' الساعة ' + r.t + ' (الاسم: ' + r.n + '). الوقت تمام؟ مشكورين.');
      window.open('https://wa.me/' + C.phone + '?text=' + (window.PHX_encW || encodeURIComponent)(m), '_blank'); b.textContent = X('Reminder ready ✓', 'التذكير جاهز ✓'); return; }
    if (a === 'x') { put(null); box.remove(); return; }
    r.k = +a; put(r); box.innerHTML = html(r); var nb = box.querySelector('button'); if (nb) nb.focus();
  }
  f.addEventListener('submit', function () { setTimeout(function () {
    if (!ok.classList.contains('show') || !g('tm')) return;
    var r = { s: g('sv'), d: g('dt'), t: g('tm'), n: g('nm'), at: Date.now(), k: 0 }; put(r);
    var box = ok.querySelector('.rqt'); if (!box) { box = document.createElement('div'); box.className = 'rqt'; box.onclick = function (e) { act(box, e); }; ok.appendChild(box); }
    box.innerHTML = html(r);
  }, 60); });
  /* coming back later: show the open request at the top until it is confirmed and the day has passed */
  var r = get(); if (!r) return;
  if (new Date(r.d + 'T23:59') < new Date()) { put(null); return; }
  var wrap = document.createElement('div'); wrap.className = 'rqb'; wrap.setAttribute('role', 'region'); wrap.setAttribute('aria-label', X('Your request', 'طلبك'));
  var box = document.createElement('div'); box.className = 'rqt'; box.innerHTML = html(r); box.onclick = function (e) { act(box, e); if (!get()) wrap.remove(); }; wrap.appendChild(box);
  var main = document.querySelector('main') || document.body; main.insertBefore(wrap, main.firstChild);
})();

/* ---------- Spaces: the owner can mark one unavailable in their own words; a returning visitor sees "your spot last time" ---------- */
(function go() {
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', go); return; }
  var bs = [].slice.call(document.querySelectorAll('[data-space]')); if (!bs.length) return;
  var X = function (e, a) { return document.documentElement.lang === 'ar' ? a : e; };
  var K = 'phxb_spot:' + location.pathname + ':' + ((window.PHXB || {}).name || ''), last = ''; try { last = localStorage.getItem(K) || ''; } catch (e) {}
  var OFF = /\b(not available|unavailable|closed( today| for now)?|full today|fully booked|booked out|under maintenance)\b|مو متوفر|غير متاح|غير متوفر|مسكر|مليان|تحت الصيانة/i;
  var st = document.createElement('style');
  st.textContent = '.pspace.off{border-style:dashed;background:color-mix(in srgb,var(--line) 35%,#fff)}.pspace.off img{filter:grayscale(1)}.pspace [data-space][aria-disabled=true]{cursor:not-allowed;border-style:dashed;background:none}.pspace .plast{display:inline-block;margin:4px 0 0;font-size:12.5px;font-weight:700;color:var(--c)}';
  document.head.appendChild(st);
  /* "Not available" can carry the owner's dates: "until 2027-01-05", "2027-01-02 to 2027-01-04" or one day. Then it greys out only for those days. */
  var today = function () { var n = new Date(); return n.getFullYear() + '-' + ('0' + (n.getMonth() + 1)).slice(-2) + '-' + ('0' + n.getDate()).slice(-2); };
  var offOn = function (txt, d) {
    if (!OFF.test(txt)) return 0;
    var ds = txt.match(/\d{4}-\d{2}-\d{2}/g) || [];
    if (!ds.length) return 1;
    if (ds.length === 1) return /\b(until|till|through)\b|حتى|لين|إلى/i.test(txt) ? (d <= ds[0] ? 2 : 0) : (d === ds[0] ? 2 : 0);
    return d >= ds[0] && d <= ds[1] ? 2 : 0;
  };
  var label = function (k) { return k === 2 ? X('Not available that day', 'مو متوفر هاليوم') : X('Not available now', 'مو متوفر الحين'); };
  function paint() {
    var dv = (document.getElementById('dt') || {}).value || today();
    bs.forEach(function (b) {
      var card = b.closest('.pspace'); if (!card) return;
      if (b.dataset.lbl === undefined) b.dataset.lbl = b.textContent;
      var txt = [].map.call((card.querySelector('.psb') || card).querySelectorAll('b,i,p'), function (x) { return x.textContent; }).join(' · ');
      var k = offOn(txt, dv);
      card.classList.toggle('off', !!k);
      if (k) { b.setAttribute('aria-disabled', 'true'); b.dataset.off = String(k); b.textContent = label(k); }
      else { b.removeAttribute('aria-disabled'); delete b.dataset.off; b.textContent = b.dataset.lbl; }
      var tag = b.parentNode.querySelector('.plast');
      if (!k && last && b.dataset.space === last && !tag) { var t = document.createElement('span'); t.className = 'plast'; t.textContent = X('★ Your spot last time', '★ مكانك المرة اللي طافت'); b.parentNode.insertBefore(t, b); }
      else if (k && tag) tag.remove();
    });
  }
  paint();
  var dtEl = document.getElementById('dt'); if (dtEl) dtEl.addEventListener('change', paint);
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-space]'); if (!b) return;
    if (b.dataset.off) { e.stopImmediatePropagation(); e.preventDefault(); return; }
    try { localStorage.setItem(K, b.dataset.space); } catch (er) {}
  }, true);
  new MutationObserver(function () { bs.forEach(function (b) { if (b.dataset.off && b.textContent !== label(+b.dataset.off)) b.textContent = label(+b.dataset.off); }); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();

/* ---------- Quiet spam guard + "used only for this booking" line under the contact fields ---------- */
(function () {
  var f = document.getElementById('f'), ph = document.getElementById('ph'); if (!f || !ph) return;
  var C = window.PHXB || {}, X = function (e, a) { return document.documentElement.lang === 'ar' ? a : e; };
  // a field people never see; simple bots fill every box
  var hp = document.createElement('div'); hp.setAttribute('aria-hidden', 'true'); hp.style.cssText = 'position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);clip-path:inset(50%);white-space:nowrap;opacity:0;pointer-events:none';
  hp.innerHTML = '<label>Leave this empty <input type="text" name="company_site" id="phxHp" tabindex="-1" autocomplete="off"></label>'; f.appendChild(hp);
  f.addEventListener('submit', function (e) { var v = document.getElementById('phxHp'); if (v && v.value) { e.preventDefault(); e.stopImmediatePropagation(); } }, true);
  var box = ph.closest('.g2') || ph.closest('.f'); if (!box) return;
  var p = document.createElement('p'); p.className = 'pvuse'; p.id = 'pvUse';
  var paint = function () { var n = C.name || X('this place', 'هالمكان'); p.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" width="16" height="16"><path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6z" fill="none" stroke="currentColor" stroke-width="2"/></svg><span>' + X('Your name and number go only to ' , 'اسمك ورقمك يوصلون ') + '<b dir="auto"></b>' + X(', for this booking. Never type ID or passport numbers.', ' بس، عشان هالحجز. لا تكتب رقم الهوية أو الجواز.') + '</span>'; p.querySelector('b').textContent = n; };
  paint(); box.insertAdjacentElement('afterend', p);
  ['nm', 'ph'].forEach(function (id) { var el = document.getElementById(id); if (el) el.setAttribute('aria-describedby', ((el.getAttribute('aria-describedby') || '') + ' pvUse').trim()); });
  var st = document.createElement('style'); st.textContent = '.pvuse{display:flex;gap:8px;align-items:flex-start;margin:2px 0 12px;font-size:13px;color:var(--mut);line-height:1.45}.pvuse svg{flex:none;margin-top:2px;color:var(--c)}'; document.head.appendChild(st);
  new MutationObserver(paint).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();

/* ---------- Building needs (with "How we get in"): service lift, workers' pass, van parking, plus a ready message for building management ---------- */
(function go() {
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', go); return; }
  var acc = document.querySelector('[data-access]'), f = document.getElementById('f'), ok = document.getElementById('ok'); if (!acc || !f) return;
  var C = window.PHXB || {}, X = function (e, a) { return document.documentElement.lang === 'ar' ? a : e; };
  var g = function (i) { return (document.getElementById(i) || {}).value || ''; };
  var NEEDS = [['lift', 'Service lift booking', 'حجز مصعد الخدمة'], ['pass', 'Workers’ or movers’ pass', 'تصريح دخول للعمال أو النقل'], ['park', 'Parking for their vehicle', 'باركن حق سيارتهم']];
  var on = {};
  var st = document.createElement('style');
  st.textContent = '.bneed{margin:10px 0 0}.bneed>b{display:block;font-size:14px;margin:0 0 6px}.bneed .r{display:flex;flex-wrap:wrap;gap:6px}.bneed button{min-height:40px;border:1px solid var(--line);background:#fff;border-radius:999px;padding:7px 14px;font:inherit;font-size:14px;color:var(--ink);cursor:pointer}.bneed button[aria-pressed=true]{border-color:var(--c);background:color-mix(in srgb,var(--c) 10%,#fff);font-weight:600}.bneed button[aria-pressed=true]::before{content:"✓ "}.bneed small{display:block;color:var(--mut);font-size:13px;margin-top:6px}' +
    '.bmsg{margin:12px 0 0;padding:12px;border:1px solid var(--line);border-radius:14px;background:#fff;text-align:start}.bmsg p{margin:6px 0 8px;white-space:pre-wrap;font-size:14px;background:color-mix(in srgb,var(--line) 25%,#fff);border-radius:10px;padding:10px}.bmsg .r{display:flex;flex-wrap:wrap;gap:6px}.bmsg button{min-height:40px;border:1px solid var(--line);background:#fff;border-radius:999px;padding:7px 14px;font:inherit;font-weight:600;font-size:14px;color:var(--ink);cursor:pointer}.bmsg button.pr{background:var(--c);border-color:var(--c);color:#fff}';
  document.head.appendChild(st);
  var box = document.createElement('div'); box.className = 'bneed'; box.setAttribute('role', 'group');
  var grp = acc.closest('.pwhere'), anchor = (grp && grp.parentNode.querySelector('.pacc')) || grp || acc; anchor.insertAdjacentElement('afterend', box);
  function paint() {
    box.setAttribute('aria-label', X('If your building needs it', 'لو مبناكم يطلبها'));
    box.innerHTML = '<b>' + X('If your building needs it', 'لو مبناكم يطلبها') + '</b><div class="r">' + NEEDS.map(function (n) { return '<button type="button" data-bn="' + n[0] + '" aria-pressed="' + !!on[n[0]] + '">' + X(n[1], n[2]) + '</button>'; }).join('') + '</div><small>' + X('After you send, you get a ready message for your building’s management.', 'بعد ما ترسل، بتلقى رسالة جاهزة حق إدارة مبناكم.') + '</small>';
  }
  var picked = function () { return NEEDS.filter(function (n) { return on[n[0]]; }); };
  function noteLine() {
    var n = document.getElementById('nt'); if (!n) return;
    var ls = n.value.split('\n').filter(function (y) { return !/^(Building: |المبنى: )/.test(y); });
    var p = picked(); if (p.length) ls.push(X('Building: ', 'المبنى: ') + p.map(function (x) { return X(x[1], x[2]); }).join(' · '));
    n.value = ls.filter(Boolean).join('\n');
  }
  box.addEventListener('click', function (e) { var b = e.target.closest('[data-bn]'); if (!b) return; on[b.dataset.bn] = !on[b.dataset.bn]; noteLine(); paint(); var nb = box.querySelector('[data-bn="' + b.dataset.bn + '"]'); if (nb) nb.focus(); });
  f.addEventListener('submit', function () { setTimeout(function () {
    var p = picked(); if (!ok || !ok.classList.contains('show') || !p.length) return;
    var who = C.name || X('the team', 'الفريق'), sv = g('sv'), d = g('dt'), t = g('tm');
    var list = p.map(function (x) { return '- ' + X(x[1], x[2]); }).join('\n');
    var m = X('Hello, ' + who + ' is coming to my unit' + (sv ? ' for ' + sv : '') + (d ? ' on ' + d : '') + (t ? ' at ' + t : '') + '. Please arrange:\n' + list + '\nI will confirm my unit number with you. Thank you.',
      'هلا، ' + who + ' بييون عندي' + (sv ? ' عشان ' + sv : '') + (d ? ' يوم ' + d : '') + (t ? ' الساعة ' + t : '') + '. لو سمحتوا رتبوا:\n' + list + '\nبأكد لكم رقم الوحدة. مشكورين.');
    var c = ok.querySelector('.bmsg'); if (!c) { c = document.createElement('div'); c.className = 'bmsg'; ok.appendChild(c); }
    c.innerHTML = '<b>' + X('Message for your building', 'رسالة حق إدارة المبنى') + '</b><p dir="auto"></p><div class="r"><button type="button" class="pr" data-bm="c">' + X('Copy', 'انسخ') + '</button><button type="button" data-bm="w">' + X('Send on WhatsApp', 'أرسلها واتساب') + '</button></div>';
    c.querySelector('p').textContent = m;
    c.onclick = function (e) { var b = e.target.closest('[data-bm]'); if (!b) return;
      if (b.dataset.bm === 'w') { window.open('https://wa.me/?text=' + (window.PHX_encW || encodeURIComponent)(m), '_blank'); return; }
      (navigator.clipboard ? navigator.clipboard.writeText(m) : Promise.reject()).then(function () { b.textContent = X('Copied ✓', 'انسخت ✓'); }, function () {}); };
  }, 80); });
  paint();
  new MutationObserver(paint).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  window.PHX_bneed = function () { return picked().map(function (x) { return x[0]; }); };
})();

/* ---------- Price on request: ask first (with a photo if it helps), without leaving the booking ---------- */
(function go() {
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', go); return; }
  var sv = document.getElementById('sv'), C = window.PHXB || {}; if (!sv) return;
  var X = function (e, a) { return document.documentElement.lang === 'ar' ? a : e; };
  var priceOf = function (n) { var c = [].filter.call(document.querySelectorAll('.svc'), function (x) { return x.dataset.s === n; })[0]; return c ? ((c.querySelector('span') || {}).textContent || '').trim() : null; };
  var st = document.createElement('style');
  st.textContent = '.pq{margin:10px 0 0;padding:10px 12px;border:1px dashed var(--line);border-radius:12px;background:color-mix(in srgb,var(--c) 5%,#fff);font-size:14px}.pq b{display:block;margin-bottom:2px}.pq p{margin:0 0 8px;color:var(--mut)}.pq button{min-height:40px;border:1px solid var(--c);background:#fff;color:var(--c);border-radius:999px;padding:7px 14px;font:inherit;font-weight:600;font-size:14px;cursor:pointer}';
  document.head.appendChild(st);
  var box = document.createElement('div'); box.className = 'pq'; box.hidden = true; box.setAttribute('aria-live', 'polite');
  (sv.closest('.f') || sv).insertAdjacentElement('afterend', box);
  function paint() {
    var n = sv.value, p = priceOf(n);
    if (p === null) { box.hidden = true; return; }
    var rest = String(p).replace(/\d+(?:[.,]\d+)?\s*(?:min(?:ute)?s?|h(?:ou)?rs?|h|hours?|days?|nights?|دقيقة|دقايق|دقائق|ساعة|ساعات|ساعتين|يوم|ليلة)(?![\p{L}])/giu, '');
    var priced = !/on request|عند الطلب/i.test(p) && (/\d/.test(rest) || /free|مجان|AED|درهم|\$|€|£|SAR|ريال/i.test(rest));
    if (priced) { box.hidden = true; return; }
    var who = C.name || X('them', 'المكان');
    box.hidden = false;
    box.innerHTML = '<b>' + X('Price on request', 'السعر عند الطلب') + '</b><p>' + (C.phone
      ? X('Want to know it before you book? Ask ' + who + ' on WhatsApp. A photo of what you would like helps them give a clear price.', 'تبا تعرفه قبل لا تحجز؟ اسأل ' + who + ' على الواتساب. صورة للي تباه تساعدهم يعطونك سعر واضح.')
      : X(who + ' will tell you the price when they confirm your request.', who + ' بيخبرونك بالسعر لين يأكدون طلبك.')) + '</p>' +
      (C.phone ? '<button type="button" data-pq>' + X('Ask for the price first', 'اسأل عن السعر أول') + '</button>' : '');
  }
  box.addEventListener('click', function (e) {
    if (!e.target.closest('[data-pq]')) return;
    var m = X('Hello ' + (C.name || '') + ', before I book: what is the price for ' + sv.value + '? I can send a photo of what I would like.', 'هلا ' + (C.name || '') + '، قبل لا أحجز: كم سعر ' + sv.value + '؟ أقدر أرسل لكم صورة للي أباه.');
    window.open('https://wa.me/' + C.phone + '?text=' + (window.PHX_encW || encodeURIComponent)(m), '_blank');
  });
  sv.addEventListener('change', paint);
  paint();
  new MutationObserver(paint).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();

/*@sec #paq*/
/* Areas by day: "JLT – Mondays and Thursdays" marks those days on the calendar once the customer types their area */
(function () {
  var q = document.getElementById('paq'); if (!q) return;
  var AR = function () { return document.documentElement.lang === 'ar'; };
  var DN = [[/\b(sun(day)?s?)\b|الأحد|الاحد|احد/i], [/\b(mon(day)?s?)\b|الاثنين|الإثنين|اثنين/i], [/\b(tue(s|sday)?s?)\b|الثلاثاء|ثلاثاء/i], [/\b(wed(nesday)?s?)\b|الأربعاء|الاربعاء|اربعاء/i], [/\b(thu(rs|rsday)?s?)\b|الخميس|خميس/i], [/\b(fri(day)?s?)\b|الجمعة|الجمعه|جمعة/i], [/\b(sat(urday)?s?)\b|السبت|سبت/i]];
  function daysOf(t) {
    t = String(t || ''); var out = [];
    if (/weekdays|أيام الأسبوع|ايام الاسبوع/i.test(t)) out = [1, 2, 3, 4, 5];
    if (/weekends?|الويكند|نهاية الأسبوع/i.test(t)) out = out.concat([6, 0]);
    DN.forEach(function (r, i) { if (r[0].test(t) && out.indexOf(i) < 0) out.push(i); });
    return out;
  }
  var names = function (ds) { var b = new Date(2027, 0, 3); return ds.map(function (i) { var d = new Date(b); d.setDate(3 + i); return d.toLocaleDateString(AR() ? 'ar-AE' : 'en-GB', { weekday: 'long' }); }).reduce(function (a, n, i, l) { return a + (i === 0 ? '' : i === l.length - 1 ? (AR() ? ' و' : ' and ') : (AR() ? ' و' : ', ')) + n; }, ''); };
  var on = [];
  function mark() {
    document.querySelectorAll('button[data-d]').forEach(function (b) {
      var p = b.getAttribute('data-d').split('-'), d = new Date(+p[0], p[1] - 1, +p[2]), hit = on.length && on.indexOf(d.getDay()) > -1 && b.getAttribute('aria-disabled') !== 'true';
      b.classList.toggle('z-area', !!hit);
      if (hit && !b.dataset.zl) { b.dataset.zl = '1'; b.setAttribute('title', AR() ? 'يكونون في منطقتك هاليوم' : 'They are in your area this day'); }
      if (!hit && b.dataset.zl) { delete b.dataset.zl; b.removeAttribute('title'); }
    });
  }
  function run() {
    var hit = document.querySelector('[data-area].hit'), ds = hit ? daysOf(hit.getAttribute('data-note')) : [];
    on = hit && hit.getAttribute('data-ar-rule') === 'yes' ? ds : [];
    var old = document.getElementById('pazd'); if (old) old.remove();
    if (on.length) {
      var p = document.createElement('p'); p.id = 'pazd'; p.className = 'pazd';
      p.textContent = (AR() ? 'يكونون في منطقتك يوم ' : 'They are in your area on ') + names(on) + (AR() ? '. هالأيام معلّمة في التقويم.' : '. Those days are marked on the calendar.');
      var r = document.getElementById('pares'); if (r) r.after(p);
    }
    mark(); window.PHX_areaDays = on.slice();
  }
  if (!document.getElementById('pazcss')) { var st = document.createElement('style'); st.id = 'pazcss'; st.textContent = 'button[data-d].z-area{box-shadow:inset 0 0 0 2px #2F7D4F;position:relative}button[data-d].z-area::after{content:"";position:absolute;inset-inline-end:4px;top:4px;width:6px;height:6px;border-radius:50%;background:#2F7D4F}.pazd{margin:6px 0 0;font-size:.92rem;color:#1F5E39}'; document.head.appendChild(st); }
  q.addEventListener('input', function () { setTimeout(run, 0); });
  var busy = false;
  new MutationObserver(function () { if (busy) return; busy = true; mark(); busy = false; }).observe(document.body, { childList: true, subtree: true });
})();
/*@/sec*/

/* Open games: Join picks the next matching day and time and adds the game to the request */
/*@sec .pgames*/
(function () {
  if (!document.querySelector('.pgames')) return;
  var AR = function () { return document.documentElement.lang === 'ar'; };
  function tr() { document.querySelectorAll('.pgames [data-ar], .xs-opengames .plvh[data-ar]').forEach(function (x) { if (!x.dataset.en) x.dataset.en = x.textContent; x.textContent = AR() ? x.dataset.ar : x.dataset.en; }); }
  var DAYS = [/\b(sun|sunday)\b|الأحد|الاحد/i, /\b(mon|monday)\b|الاثنين|الإثنين/i, /\b(tue|tues|tuesday)\b|الثلاثاء/i, /\b(wed|wednesday)\b|الأربعاء|الاربعاء/i, /\b(thu|thur|thurs|thursday)\b|الخميس/i, /\b(fri|friday)\b|الجمعة|الجمعه/i, /\b(sat|saturday)\b|السبت/i];
  function parse(w) {
    w = String(w || '').replace(/[٠-٩]/g, function (c) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(c); });
    var day = -1; DAYS.forEach(function (r, i) { if (day < 0 && r.test(w)) day = i; });
    if (/daily|every ?day|كل يوم/i.test(w)) day = 7;
    var m = /(\d{1,2})(?:[:.](\d{2}))?\s*(am|pm|ص|م|الصبح|المسا|العصر|الليل)?(?![A-Za-z\u0621-\u064a])/i.exec(w.replace(/^[^\d]*/, function (x) { return x; })), tm = '';
    if (m) { var h = +m[1], mi = m[2] || '00', ap = (m[3] || '').toLowerCase(); if (/pm|م|المسا|العصر|الليل/.test(ap) && h < 12) h += 12; if (/am|ص|الصبح/.test(ap) && h === 12) h = 0; if (h < 24) tm = (h < 10 ? '0' : '') + h + ':' + mi; }
    return { day: day, tm: tm };
  }
  function iso(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function note(t) {
    var n = document.getElementById('nt'); if (!n) return;
    var ls = n.value.split('\n').filter(function (x) { return x.indexOf('Joining: ') !== 0 && x.indexOf('بنضم: ') !== 0; });
    if (t) ls.push((AR() ? 'بنضم: ' : 'Joining: ') + t); n.value = ls.filter(Boolean).join('\n');
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.pgj'); if (!b || b.disabled) return;
    var was = b.getAttribute('aria-pressed') === 'true';
    document.querySelectorAll('.pgj').forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
    if (was) { note(''); window.PHX_game = null; return; }
    b.setAttribute('aria-pressed', 'true');
    var p = parse(b.dataset.when), dt = document.getElementById('dt'), tmI = document.getElementById('tm'), d = new Date(); d.setHours(0, 0, 0, 0);
    if (p.day >= 0 && p.day < 7) { var add = (p.day - d.getDay() + 7) % 7; var now = new Date(); if (add === 0 && p.tm && (+p.tm.slice(0, 2) * 60 + +p.tm.slice(3)) <= now.getHours() * 60 + now.getMinutes()) add = 7; d.setDate(d.getDate() + add); }
    if (dt && p.day >= 0) { dt.value = iso(d); dt.dispatchEvent(new Event('input', { bubbles: true })); dt.dispatchEvent(new Event('change', { bubbles: true })); }
    if (tmI && p.tm) { tmI.value = p.tm; tmI.dispatchEvent(new Event('input', { bubbles: true })); tmI.dispatchEvent(new Event('change', { bubbles: true })); }
    note(b.dataset.game + ' (' + b.dataset.when + ')' + (+b.dataset.need > 0 ? (AR() ? ' · مب مأكدة للحين: يبون ' + b.dataset.need + ' بعد' : ' · not confirmed yet: needs ' + b.dataset.need + ' more') : ''));
    window.PHX_game = { game: b.dataset.game, date: dt ? dt.value : '', tm: tmI ? tmI.value : '' };
    var k = document.getElementById('book'); if (k) k.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  });
  tr(); new MutationObserver(tr).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
/*@/sec*/

/*@sec [data-cola]*/
/* We collect and bring it back: one collection window + one return window, return day from "ready in about N days" */
(function () {
  var box = document.querySelector('[data-cola]'); if (!box) return;
  var C = window.PHXB || {}, RDY = +C.ready || 0, AR = function () { return document.documentElement.lang === 'ar'; };
  var dt = document.getElementById('dt'), rd = document.getElementById('pcrd'), out = document.getElementById('pcres');
  var A = null, B = null, touched = false;
  function tr() { document.querySelectorAll('.xs-collect [data-ar]').forEach(function (x) { if (!x.dataset.en) x.dataset.en = x.textContent; x.textContent = AR() ? x.dataset.ar : x.dataset.en; }); }
  function iso(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function nice(v) { if (!v) return ''; var d = new Date(v + 'T00:00'); return d.toLocaleDateString(AR() ? 'ar-AE' : 'en-GB', { weekday: 'short', day: 'numeric', month: 'short' }); }
  function suggest() {
    if (!dt || !dt.value || !rd) return; rd.min = dt.value;
    if (touched && rd.value >= dt.value) return;
    var d = new Date(dt.value + 'T00:00'); d.setDate(d.getDate() + (RDY || 0)); rd.value = iso(d); touched = false;
  }
  function paint() {
    suggest();
    var n = document.getElementById('nt'), P = ['Collect: ', 'الاستلام: ', 'Return: ', 'الرجعة: '];
    if (n) {
      var ls = n.value.split('\n').filter(function (x) { return !P.some(function (p) { return x.indexOf(p) === 0; }); });
      if (A) ls.push((AR() ? P[1] : P[0]) + (dt && dt.value ? nice(dt.value) + (AR() ? '، ' : ', ') : '') + A);
      if (B) ls.push((AR() ? P[3] : P[2]) + (rd && rd.value ? nice(rd.value) + (AR() ? '، ' : ', ') : '') + B);
      n.value = ls.filter(Boolean).join('\n');
    }
    var msg = '';
    if (A && B) msg = (AR() ? 'نستلم ' : 'We collect ') + (dt && dt.value ? nice(dt.value) + (AR() ? '، ' : ', ') : '') + A + (AR() ? ' ونرجعه ' : ' and bring it back ') + (rd && rd.value ? nice(rd.value) + (AR() ? '، ' : ', ') : '') + B + '.';
    else if (A) msg = AR() ? 'الحين اختار وقت الرجعة.' : 'Now pick when we bring it back.';
    if (A && B && dt && rd && dt.value && rd.value === dt.value && document.querySelectorAll('[data-cola]').length > 1) {
      var ia = [].indexOf.call(document.querySelectorAll('[data-cola]'), document.querySelector('[data-cola][aria-pressed=true]')), ib = [].indexOf.call(document.querySelectorAll('[data-colb]'), document.querySelector('[data-colb][aria-pressed=true]'));
      if (ib <= ia) msg = AR() ? 'الرجعة لازم تكون بعد الاستلام. اختار وقت أو يوم بعده.' : 'The return has to be after the collection. Pick a later window or day.';
    }
    if (out) out.textContent = msg;
    window.PHX_collect = { a: A, b: B, from: dt ? dt.value : '', back: rd ? rd.value : '', msg: msg };
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-cola],[data-colb]'); if (!b) return;
    var k = b.hasAttribute('data-cola') ? 'cola' : 'colb', v = b.getAttribute('data-' + k), was = b.getAttribute('aria-pressed') === 'true';
    document.querySelectorAll('[data-' + k + ']').forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
    if (!was) b.setAttribute('aria-pressed', 'true');
    if (k === 'cola') A = was ? null : v; else B = was ? null : v;
    paint();
  });
  if (rd) rd.addEventListener('change', function () { touched = true; paint(); });
  if (dt) { dt.addEventListener('change', paint); dt.addEventListener('input', paint); }
  tr(); new MutationObserver(function () { tr(); paint(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
/*@/sec*/

/* Missed a class? Make it up: own level first, a tapped time fills the day and time */
/*@sec .pmku*/
(function () {
  if (!document.querySelector('.pmku')) return;
  var AR = function () { return document.documentElement.lang === 'ar'; };
  var N = function (x) { return String(x || '').toLowerCase().replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/[^a-z0-9\u0600-\u06ff]+/g, ''); };
  function tr() { document.querySelectorAll('.xs-makeup [data-ar]').forEach(function (x) { if (!x.dataset.en) x.dataset.en = x.textContent; x.textContent = AR() ? x.dataset.ar : x.dataset.en; }); }
  var DAYS = [/\b(sun|sunday)\b|الأحد|الاحد/i, /\b(mon|monday)\b|الاثنين|الإثنين/i, /\b(tue|tues|tuesday)\b|الثلاثاء/i, /\b(wed|wednesday)\b|الأربعاء|الاربعاء/i, /\b(thu|thur|thurs|thursday)\b|الخميس/i, /\b(fri|friday)\b|الجمعة|الجمعه/i, /\b(sat|saturday)\b|السبت/i];
  function parse(w) {
    w = String(w || '').replace(/[٠-٩]/g, function (c) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(c); });
    var day = -1; DAYS.forEach(function (r, i) { if (day < 0 && r.test(w)) day = i; });
    var m = /(\d{1,2})(?:[:.](\d{2}))?\s*(am|pm|ص|م|الصبح|المسا|العصر|الليل)?(?![A-Za-z\u0621-\u064a])/i.exec(w), tm = '';
    if (m) { var h = +m[1], ap = (m[3] || '').toLowerCase(); if (/pm|م|المسا|العصر|الليل/.test(ap) && h < 12) h += 12; if (/am|ص|الصبح/.test(ap) && h === 12) h = 0; if (h < 24) tm = (h < 10 ? '0' : '') + h + ':' + (m[2] || '00'); }
    return { day: day, tm: tm };
  }
  function iso(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function mine() {
    var b = document.querySelector('[data-level][aria-pressed=true]'), lv = b ? N(b.getAttribute('data-level')) : '';
    var lis = [].slice.call(document.querySelectorAll('.pmku > li')), hit = lv ? lis.filter(function (li) { var k = N(li.getAttribute('data-mkl')); return k && (k.indexOf(lv) > -1 || lv.indexOf(k) > -1); })[0] : null;
    lis.forEach(function (li) { li.classList.toggle('me', li === hit); li.classList.toggle('dim', !!hit && li !== hit); });
    if (hit && hit.parentNode.firstElementChild !== hit) hit.parentNode.insertBefore(hit, hit.parentNode.firstElementChild);
    window.PHX_makeupLevel = hit ? hit.getAttribute('data-mkl') : null;
  }
  function note(t) {
    var n = document.getElementById('nt'); if (!n) return;
    var ls = n.value.split('\n').filter(function (x) { return x.indexOf('Make-up for a missed class: ') !== 0 && x.indexOf('تعويض حصة فاتتني: ') !== 0; });
    if (t) ls.push((AR() ? 'تعويض حصة فاتتني: ' : 'Make-up for a missed class: ') + t); n.value = ls.filter(Boolean).join('\n');
  }
  document.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest('[data-level]')) { setTimeout(mine, 0); return; }
    var b = e.target.closest && e.target.closest('.pmkb'); if (!b) return;
    var was = b.getAttribute('aria-pressed') === 'true';
    document.querySelectorAll('.pmkb').forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
    if (was) { note(''); window.PHX_makeup = null; return; }
    b.setAttribute('aria-pressed', 'true');
    var p = parse(b.dataset.mkt), dt = document.getElementById('dt'), tmI = document.getElementById('tm'), d = new Date(); d.setHours(0, 0, 0, 0);
    if (p.day >= 0) { var add = (p.day - d.getDay() + 7) % 7, now = new Date(); if (add === 0 && p.tm && (+p.tm.slice(0, 2) * 60 + +p.tm.slice(3)) <= now.getHours() * 60 + now.getMinutes()) add = 7; d.setDate(d.getDate() + add); if (dt) { dt.value = iso(d); dt.dispatchEvent(new Event('input', { bubbles: true })); dt.dispatchEvent(new Event('change', { bubbles: true })); } }
    if (tmI && p.tm) { tmI.value = p.tm; tmI.dispatchEvent(new Event('input', { bubbles: true })); tmI.dispatchEvent(new Event('change', { bubbles: true })); }
    note(b.dataset.mkl + (AR() ? '، ' : ', ') + b.dataset.mkt);
    window.PHX_makeup = { level: b.dataset.mkl, at: b.dataset.mkt, date: dt ? dt.value : '', tm: tmI ? tmI.value : '' };
  });
  tr(); mine(); new MutationObserver(tr).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
/*@/sec*/

/* Patch test first: a chosen service that needs a skin test shows the earliest day and lets them ask for the test */
(function () {
  var card = document.getElementById('ppcard'), sv = document.getElementById('sv'); if (!card || !sv) return;
  var AR = function () { return document.documentElement.lang === 'ar'; }, X = function (e, a) { return AR() ? a : e; };
  var N = function (x) { return String(x || '').toLowerCase().replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/[^a-z0-9\u0600-\u06ff]+/g, ' ').trim(); };
  var esc = function (x) { return String(x || '').replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var rows = [].slice.call(document.querySelectorAll('[data-patch]')).map(function (li) { return { name: li.getAttribute('data-patch'), h: +li.getAttribute('data-ph') || 48 }; });
  var mode = '';
  function match() {
    var v = N(sv.value); if (!v) return null;
    return rows.filter(function (r) { var n = N(r.name); if (!n) return false; if (v.indexOf(n) > -1 || n.indexOf(v) > -1) return true; var w = n.split(' ').filter(function (x) { return x.length > 3; }); return w.length && w.every(function (x) { return v.indexOf(x) > -1; }); })[0] || null;
  }
  function note() {
    var n = document.getElementById('nt'); if (!n) return; var P = ['Patch test: ', 'اختبار الحساسية: '];
    var ls = n.value.split('\n').filter(function (x) { return x.indexOf(P[0]) !== 0 && x.indexOf(P[1]) !== 0; });
    var m = match();
    if (m && mode === 'need') ls.push(X(P[0] + 'please book one for me first (' + m.h + ' hours before ' + m.name + ')', P[1] + 'احجزوا لي واحد أول (' + m.h + ' ساعة قبل ' + m.name + ')'));
    if (m && mode === 'had') ls.push(X(P[0] + 'I have had one here before for ' + m.name, P[1] + 'سويت واحد عندكم قبل حق ' + m.name));
    n.value = ls.filter(Boolean).join('\n');
  }
  function paint() {
    var m = match();
    if (!m) { card.hidden = true; card.innerHTML = ''; window.PHX_patch = null; if (mode) { mode = ''; note(); } return; }
    var e = new Date(Date.now() + m.h * 3600e3), eTxt = e.toLocaleDateString(AR() ? 'ar-AE' : 'en-GB', { weekday: 'long', day: 'numeric', month: 'short' });
    var dt = document.getElementById('dt'), early = false;
    if (dt && dt.value) { var tm = (document.getElementById('tm') || {}).value || '23:59'; early = new Date(dt.value + 'T' + tm + ':00') < e; }
    card.hidden = false;
    card.innerHTML = '<p><b>' + X('Patch test first', 'اختبار حساسية أول') + '</b> · ' + esc(X(m.name + ' needs a skin test at least ' + m.h + ' hours before.', m.name + ' يحتاج اختبار حساسية قبلها بـ ' + m.h + ' ساعة على الأقل.')) + '</p>' +
      '<p>' + esc(X('Earliest day for it, if you do the test today: ', 'أقرب يوم له، لو سويت الاختبار اليوم: ') + eTxt) + '.</p>' +
      (early && mode !== 'had' ? '<p role="alert"><b>' + X('The day you picked is too soon for a new test.', 'اليوم اللي اخترته قريب وايد حق اختبار يديد.') + '</b></p>' : '') +
      '<div class="row"><button type="button" class="ppb" data-pp="need" aria-pressed="' + (mode === 'need') + '">' + X('Book the patch test for me', 'احجزوا لي الاختبار') + '</button><button type="button" class="ppb" data-pp="had" aria-pressed="' + (mode === 'had') + '">' + X('I have had one here before', 'سويته عندكم قبل') + '</button></div>';
    window.PHX_patch = { svc: m.name, h: m.h, early: early, mode: mode };
  }
  document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('[data-pp]'); if (!b) return; mode = mode === b.dataset.pp ? '' : b.dataset.pp; note(); paint(); });
  ['change', 'input'].forEach(function (ev) { sv.addEventListener(ev, function () { mode = ''; note(); paint(); }); });
  ['dt', 'tm'].forEach(function (id) { var x = document.getElementById(id); if (x) { x.addEventListener('change', paint); x.addEventListener('input', paint); } });
  paint(); new MutationObserver(paint).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();

/* Order ahead: dishes marked "order 24 hours ahead" warn when the booking is too soon */
(function () {
  if (!document.querySelector('[data-serves][data-lead]:not([data-lead="0"])')) return;
  var AR = function () { return document.documentElement.lang === 'ar'; }, X = function (e, a) { return AR() ? a : e; };
  var box = document.createElement('p'); box.className = 'pares psvlead'; box.setAttribute('role', 'status');
  var g = document.querySelector('.psv'); if (g) g.after(box);
  function when() { var d = (document.getElementById('dt') || {}).value, t = (document.getElementById('tm') || {}).value; return d ? new Date(d + 'T' + (t || '23:59') + ':00') : null; }
  function paint() {
    var w = when(), late = [];
    document.querySelectorAll('[data-serves][aria-pressed=true]').forEach(function (b) { var h = +b.getAttribute('data-lead') || 0; if (!h) return; var e = new Date(Date.now() + h * 3600e3); if (!w || w < e) late.push({ n: b.getAttribute('data-serves'), h: h, e: e, nodate: !w }); });
    var nt = document.getElementById('nt'), P = ['Order ahead: ', 'طلب مسبق: '];
    if (nt) { var ls = nt.value.split('\n').filter(function (x) { return x.indexOf(P[0]) !== 0 && x.indexOf(P[1]) !== 0; }); late.filter(function (x) { return !x.nodate; }).forEach(function (x) { ls.push(X(P[0] + x.n + ' needs ' + x.h + ' hours; please tell me if you can still make it', P[1] + x.n + ' يحتاج ' + x.h + ' ساعة؛ خبروني لو تقدرون تلحقون')); }); nt.value = ls.filter(Boolean).join('\n'); }
    box.textContent = late.map(function (x) {
      var et = x.e.toLocaleString(AR() ? 'ar-AE' : 'en-GB', { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
      return x.nodate ? X(x.n + ' needs ordering ' + x.h + ' hours ahead (earliest ' + et + ').', x.n + ' ينطلب قبل ' + x.h + ' ساعة (أقرب وقت ' + et + ').') : X(x.n + ' needs ' + x.h + ' hours’ notice and your booking is sooner. Earliest: ' + et + '. Pick a later time, or send it and they will say if they can.', x.n + ' يحتاج ' + x.h + ' ساعة وحجزك أقرب. أقرب وقت: ' + et + '. اختار وقت بعده، أو أرسل وهم بيقولون لك لو يقدرون.');
    }).join(' ');
    window.PHX_lead = late.map(function (x) { return [x.n, x.h, !x.nodate]; });
  }
  document.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('[data-serves]')) setTimeout(paint, 0); });
  ['dt', 'tm'].forEach(function (id) { var x = document.getElementById(id); if (x) { x.addEventListener('change', paint); x.addEventListener('input', paint); } });
  new MutationObserver(paint).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();

/*@sec .pstay*/
/* Your stay: nights stepper, check-out day, weekend minimum, late arrival */
(function () {
  var box = document.querySelector('.pstay'); if (!box) return;
  var AR = function () { return document.documentElement.lang === 'ar'; }, X = function (e, a) { return AR() ? a : e; };
  var MIN = +box.dataset.min || 1, WK = box.dataset.wk === '1', n = WK ? 1 : MIN, late = false;
  var out = document.getElementById('pstres'), v = document.getElementById('pstv'), dt = document.getElementById('dt');
  function tr() { box.querySelectorAll('[data-ar]').forEach(function (x) { if (!x.dataset.en) x.dataset.en = x.textContent; x.textContent = AR() ? x.dataset.ar : x.dataset.en; }); box.querySelectorAll('[data-arl]').forEach(function (x) { if (!x.dataset.enl) x.dataset.enl = x.getAttribute('aria-label'); x.setAttribute('aria-label', AR() ? x.dataset.arl : x.dataset.enl); }); }
  function nice(d) { return d.toLocaleDateString(AR() ? 'ar-AE' : 'en-GB', { weekday: 'long', day: 'numeric', month: 'short' }); }
  function an(k) { return k === 1 ? 'ليلة وحدة' : k === 2 ? 'ليلتين' : k <= 10 ? k + ' ليالي' : k + ' ليلة'; }
  function needMin(d) { if (!WK) return MIN; if (!d) return 1; var w = d.getDay(); return (w === 4 || w === 5 || w === 6) ? MIN : 1; }
  function paint() {
    var d = dt && dt.value ? new Date(dt.value + 'T12:00') : null, need = needMin(d);
    if (n < need) n = need; v.textContent = n;
    var msg = '', line = '';
    if (d) {
      var o = new Date(d); o.setDate(o.getDate() + n);
      msg = X(n + (n === 1 ? ' night' : ' nights') + ': in ' + nice(d) + (box.dataset.in ? ' ' + box.dataset.in : '') + ', out ' + nice(o) + (box.dataset.out ? ' ' + box.dataset.out : '') + '.', an(n) + ': الدخول ' + nice(d) + (box.dataset.in ? ' ' + box.dataset.in : '') + '، والخروج ' + nice(o) + (box.dataset.out ? ' ' + box.dataset.out : '') + '.');
      if (need > 1) msg += ' ' + X('At weekends the minimum is ' + need + ' nights.', 'في الويكند أقل شي ' + an(need) + '.');
      line = X('Stay: ' + n + (n === 1 ? ' night' : ' nights') + ', ' + nice(d) + ' to ' + nice(o), 'الإقامة: ' + an(n) + '، من ' + nice(d) + ' لين ' + nice(o)) + (late ? X(' (arriving late)', ' (بوصل متأخر)') : '');
    } else msg = X('Pick your arrival day to see your check-out day.', 'اختار يوم وصولك عشان تشوف يوم الخروج.');
    out.textContent = msg;
    var nt = document.getElementById('nt');
    if (nt) { var ls = nt.value.split('\n').filter(function (x) { return x.indexOf('Stay: ') !== 0 && x.indexOf('الإقامة: ') !== 0; }); if (line) ls.push(line); nt.value = ls.filter(Boolean).join('\n'); }
    box.querySelector('[data-stn="-1"]').disabled = n <= need;
    window.PHX_stay = { nights: n, need: need, late: late, msg: msg };
  }
  box.addEventListener('click', function (e) {
    var b = e.target.closest('[data-stn]'); if (b) { n = Math.max(1, Math.min(30, n + +b.dataset.stn)); paint(); return; }
    var l = e.target.closest('[data-stlate]'); if (l) { late = !late; l.setAttribute('aria-pressed', late); paint(); }
  });
  if (dt) { dt.addEventListener('change', paint); dt.addEventListener('input', paint); }
  tr(); paint(); new MutationObserver(function () { tr(); paint(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
/*@/sec*/

/* A few questions from us: up to 3 owner questions, answers go with the request as one short card */
/*@sec .paskl*/
(function () {
  if (!document.querySelector('.paskl')) return;
  var AR = function () { return document.documentElement.lang === 'ar'; };
  var clean = function (x) { return String(x || '').replace(/(?<![0-9٠-٩۰-۹])(?:784|٧٨٤|۷۸۴)[-\s]?[0-9٠-٩۰-۹]{4}[-\s]?[0-9٠-٩۰-۹]{7}[-\s]?[0-9٠-٩۰-۹](?![0-9٠-٩۰-۹])/g, '').replace(/\b[A-Z]{1,2}\d{6,8}\b/g, '').replace(/\d[\d\s-]{11,}\d/g, '').trim(); };
  function tr() { document.querySelectorAll('.xs-askus .plvh[data-ar]').forEach(function (x) { if (!x.dataset.en) x.dataset.en = x.textContent; x.textContent = AR() ? x.dataset.ar : x.dataset.en; }); }
  function paint() {
    var qa = [].slice.call(document.querySelectorAll('[data-askq]')).map(function (li) {
      var b = li.querySelector('[data-aska][aria-pressed=true]'), t = li.querySelector('[data-askt]');
      var a = b ? b.getAttribute('data-aska') : t ? clean(t.value) : ''; return a ? [li.getAttribute('data-askq'), a] : null;
    }).filter(Boolean);
    var n = document.getElementById('nt'), P = ['Answers: ', 'الأجوبة: '];
    if (n) { var ls = n.value.split('\n').filter(function (x) { return x.indexOf(P[0]) !== 0 && x.indexOf(P[1]) !== 0; }); if (qa.length) ls.push((AR() ? P[1] : P[0]) + qa.map(function (p) { return p[0].replace(/[?؟]\s*$/, '') + ': ' + p[1]; }).join(' · ')); n.value = ls.filter(Boolean).join('\n'); }
    window.PHX_askus = qa;
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-aska]'); if (!b) return;
    var li = b.closest('[data-askq]'), was = b.getAttribute('aria-pressed') === 'true';
    li.querySelectorAll('[data-aska]').forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
    if (!was) b.setAttribute('aria-pressed', 'true'); paint();
  });
  document.addEventListener('input', function (e) { if (e.target.matches && e.target.matches('[data-askt]')) paint(); });
  tr(); new MutationObserver(function () { tr(); paint(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
/*@/sec*/

/*@sec .pholdb*/
/* Hold a date for me: a timed hold request, or next in line if the date is taken */
(function () {
  var box = document.querySelector('.pholdb'); if (!box) return;
  var AR = function () { return document.documentElement.lang === 'ar'; };
  var hh = +box.getAttribute('data-hh') || 0, st = { hold: false, next: false };
  var fmt = function (d) { try { return d.toLocaleString(AR() ? 'ar-AE' : 'en-GB', { weekday: 'short', day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit', hour12: true, numberingSystem: 'latn' }); } catch (e) { return d.toDateString(); } };
  var day = function (v) { var d = new Date(v + 'T12:00'); try { return d.toLocaleDateString(AR() ? 'ar-AE' : 'en-GB', { weekday: 'short', day: 'numeric', month: 'short', numberingSystem: 'latn' }); } catch (e) { return v; } };
  function tr() { box.querySelectorAll('[data-ar]').forEach(function (x) { if (!x.dataset.en) x.dataset.en = x.textContent; x.textContent = AR() ? x.dataset.ar : x.dataset.en; }); }
  function paint() {
    var dt = document.getElementById('dt'), v = dt && dt.value, r = document.getElementById('pholdr'), n = document.getElementById('nt');
    var until = hh ? new Date(Math.ceil((Date.now() + hh * 3600e3) / 3600e3) * 3600e3) : null, msg = '', line = '';
    box.querySelectorAll('[data-hold]').forEach(function (b) { b.setAttribute('aria-pressed', st[b.getAttribute('data-hold')] ? 'true' : 'false'); });
    if ((st.hold || st.next) && !v) msg = AR() ? 'اختار التاريخ فوق أول.' : 'Pick the date above first.';
    else if (st.hold || st.next) {
      var parts = [];
      if (st.hold) { parts.push(AR() ? day(v) + (until ? '، تنمسك لين ' + fmt(until) : '') : day(v) + (until ? ', held until ' + fmt(until) : '')); }
      if (st.next) parts.push(AR() ? 'لو محجوز: خلني التالي' : 'If taken: next in line');
      line = (AR() ? 'طلب مسك التاريخ: ' : 'Date hold: ') + parts.join(' · ');
      msg = (st.hold ? (AR() ? 'بنطلب منهم يمسكون ' + day(v) + (until ? ' لين ' + fmt(until) : '') + '. هذا طلب، والمكان يأكد لك.' : 'We will ask them to hold ' + day(v) + (until ? ' until ' + fmt(until) : '') + '. It is a request; the place confirms it.') : '') +
        (st.next ? (st.hold ? ' ' : '') + (AR() ? 'ولو التاريخ محجوز، بتكون التالي.' : 'If the date is taken, you will be next in line.') : '');
    }
    if (r) r.textContent = msg;
    if (n) { var P = ['Date hold: ', 'طلب مسك التاريخ: ']; var ls = n.value.split('\n').filter(function (x) { return x && x.indexOf(P[0]) !== 0 && x.indexOf(P[1]) !== 0; }); if (line && v) ls.push(line); n.value = ls.join('\n'); }
    window.PHX_hold = { hold: st.hold, next: st.next, date: v || '', hours: hh, line: line };
  }
  box.addEventListener('click', function (e) { var b = e.target.closest('[data-hold]'); if (!b) return; var k = b.getAttribute('data-hold'); st[k] = !st[k]; paint(); });
  document.addEventListener('change', function (e) { if (e.target && e.target.id === 'dt') paint(); });
  document.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('[data-d]')) setTimeout(paint, 0); });
  tr(); new MutationObserver(function () { tr(); paint(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
/*@/sec*/

/*@sec .pcele*/
/* Celebrating something? occasion + for whom + keep it a surprise */
(function () {
  var g = document.querySelector('.pcele'); if (!g) return;
  var AR = function () { return document.documentElement.lang === 'ar'; };
  var ex = document.querySelector('.pcelex'), nm = document.getElementById('pcelen'), sp = document.getElementById('pceles');
  var clean = function (x) { return String(x || '').replace(/[\d@]+/g, '').trim().split(/\s+/)[0] || ''; };
  function tr() { document.querySelectorAll('.xs-celebrate [data-ar]').forEach(function (x) { if (!x.dataset.en) x.dataset.en = x.textContent; x.textContent = AR() ? x.dataset.ar : x.dataset.en; }); }
  function paint() {
    var b = g.querySelector('[aria-pressed=true]'), o = b ? b.getAttribute('data-cele') : '', who = clean(nm && nm.value), s = sp && sp.checked;
    if (ex) ex.hidden = !o;
    var n = document.getElementById('nt'), P = ['Celebrating: ', 'المناسبة: '];
    if (n) { var ls = n.value.split('\n').filter(function (x) { return x && x.indexOf(P[0]) !== 0 && x.indexOf(P[1]) !== 0; });
      if (o) ls.push(AR() ? P[1] + o + (who ? ' (حق ' + who + ')' : '') + (s ? ' · مفاجأة: لا تذكرونها لين تتصلون' : '') : P[0] + o + (who ? ' (for ' + who + ')' : '') + (s ? ' · a surprise: please do not mention it when you call' : ''));
      n.value = ls.join('\n'); }
    window.PHX_cele = { occasion: o, who: who, surprise: !!s };
  }
  g.addEventListener('click', function (e) { var b = e.target.closest('[data-cele]'); if (!b) return; var was = b.getAttribute('aria-pressed') === 'true'; g.querySelectorAll('[data-cele]').forEach(function (x) { x.setAttribute('aria-pressed', 'false'); }); if (!was) b.setAttribute('aria-pressed', 'true'); paint(); });
  if (nm) nm.addEventListener('input', paint); if (sp) sp.addEventListener('change', paint);
  tr(); new MutationObserver(function () { tr(); paint(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
/*@/sec*/

/*@sec .parrw*/
/* When we arrive: an arrival window from the picked time */
(function () {
  var w = document.querySelector('.parrw'); if (!w) return;
  var AR = function () { return document.documentElement.lang === 'ar'; };
  var win = +w.getAttribute('data-win') || 0, m = document.getElementById('parrm');
  var hm = function (x) { x = ((x % 1440) + 1440) % 1440; return ('0' + Math.floor(x / 60)).slice(-2) + ':' + ('0' + x % 60).slice(-2); };
  function paint() {
    var t = (document.getElementById('tm') || {}).value || '', n = document.getElementById('nt'), P = ['Arrival window: ', 'وقت الوصول: '], line = '';
    if (!m.dataset.en) m.dataset.en = m.textContent;
    var p = t.match(/^(\d{1,2}):(\d{2})/);
    if (p && win) { var a = +p[1] * 60 + +p[2], b = a + win;
      m.textContent = AR() ? 'بنوصل بين ' + hm(a) + ' و ' + hm(b) + '. نبدا الشغل أول ما نوصل.' : 'We arrive between ' + hm(a) + ' and ' + hm(b) + '. The work starts when we arrive.';
      line = (AR() ? P[1] : P[0]) + hm(a) + '–' + hm(b);
    } else m.textContent = AR() ? m.getAttribute('data-ar') : m.dataset.en;
    if (n) { var ls = n.value.split('\n').filter(function (x) { return x && x.indexOf(P[0]) !== 0 && x.indexOf(P[1]) !== 0; }); if (line) ls.push(line); n.value = ls.join('\n'); }
    window.PHX_arrive = { win: win, line: line };
  }
  document.addEventListener('change', function (e) { if (e.target && (e.target.id === 'tm' || e.target.id === 'dt')) paint(); });
  document.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('[data-t],[data-d],.tsl button,.slots button')) setTimeout(paint, 0); });
  paint(); new MutationObserver(paint).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
/*@/sec*/

/*@sec .pturn*/
/* Between guests: clean after check-out, check it fits before the next check-in */
(function () {
  var box = document.querySelector('.pturn'); if (!box) return;
  var AR = function () { return document.documentElement.lang === 'ar'; };
  var $ = function (i) { return document.getElementById(i); };
  var fmt = function (v, t) { var d = new Date(v + 'T' + (t || '12:00')); try { return d.toLocaleDateString(AR() ? 'ar-AE' : 'en-GB', { weekday: 'short', day: 'numeric', month: 'short', numberingSystem: 'latn' }) + ' ' + (t || ''); } catch (e) { return v + ' ' + t; } };
  var hrs = function (m) { var h = Math.floor(m / 60), r = m % 60; return AR() ? (h ? (h === 1 ? 'ساعة' : h === 2 ? 'ساعتين' : h + ' ساعات') : '') + (h && r ? ' و ' : '') + (r ? r + ' دقيقة' : '') : (h ? h + (h === 1 ? ' hour' : ' hours') : '') + (h && r ? ' ' : '') + (r ? r + ' min' : ''); };
  function tr() { box.querySelectorAll('legend[data-ar]').forEach(function (x) { if (!x.dataset.en) x.dataset.en = x.textContent; x.textContent = AR() ? x.dataset.ar : x.dataset.en; }); box.querySelectorAll('[data-arl]').forEach(function (x) { if (!x.dataset.enl) x.dataset.enl = x.getAttribute('aria-label'); x.setAttribute('aria-label', AR() ? x.dataset.arl : x.dataset.enl); }); }
  function paint(push) {
    var od = $('ptod').value, ot = $('ptot').value, id = $('ptid').value, it = $('ptit').value, r = $('pturnr'), n = $('nt'), msg = '', line = '';
    if (od && ot) {
      if (push) { var dt = $('dt'), tm = $('tm'); if (dt) { dt.value = od; dt.dispatchEvent(new Event('input', { bubbles: true })); dt.dispatchEvent(new Event('change', { bubbles: true })); } if (tm) { tm.value = ot; tm.dispatchEvent(new Event('input', { bubbles: true })); tm.dispatchEvent(new Event('change', { bubbles: true })); } }
      line = (AR() ? 'بين الضيوف: يطلع ' : 'Between guests: out ') + fmt(od, ot);
      if (id && it) {
        var gap = Math.round((new Date(id + 'T' + it) - new Date(od + 'T' + ot)) / 6e4), sv = ($('sv') || {}).value || '', need = window.PHX_mins ? window.PHX_mins(sv) : 0;
        if (gap <= 0) msg = AR() ? 'وقت وصول الضيف اللي بعده لازم يكون بعد ما يطلع الأول.' : 'The next guest must arrive after the first one leaves.';
        else {
          line += (AR() ? ' · اللي بعده يوصل ' : ' · next in ') + fmt(id, it) + ' (' + hrs(gap) + ')';
          msg = (AR() ? 'عندك ' + hrs(gap) + ' بين الضيوف.' : 'You have ' + hrs(gap) + ' between guests.') + (need ? (need <= gap ? (AR() ? ' ' + sv + ' ياخذ ' + hrs(need) + ': يلحق.' : ' ' + sv + ' takes ' + hrs(need) + ': it fits.') : (AR() ? ' ' + sv + ' ياخذ ' + hrs(need) + ': ما يلحق. اسألهم عن فريق أكبر أو وقت ثاني.' : ' ' + sv + ' takes ' + hrs(need) + ': it does not fit. Ask them about a bigger team or another time.')) : '');
        }
      } else msg = AR() ? 'بنحجز التنظيف وقت ما يطلع الضيف: ' + fmt(od, ot) + '.' : 'We will book the clean for when the guest leaves: ' + fmt(od, ot) + '.';
    }
    r.textContent = msg;
    if (n) { var P = ['Between guests: ', 'بين الضيوف: ']; var ls = n.value.split('\n').filter(function (x) { return x && x.indexOf(P[0]) !== 0 && x.indexOf(P[1]) !== 0; }); if (line) ls.push(line); n.value = ls.join('\n'); }
    window.PHX_turn = { line: line, msg: msg };
  }
  box.addEventListener('change', function (e) { paint(e.target.id === 'ptod' || e.target.id === 'ptot'); });
  document.addEventListener('change', function (e) { if (e.target && e.target.id === 'sv') paint(false); });
  tr(); new MutationObserver(function () { tr(); paint(false); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
/*@/sec*/

/*@sec .pspeed*/
/* How soon do you need it back? speed choices with a return day and an order-by time */
(function () {
  var g = document.querySelector('.pspeed'); if (!g) return;
  var AR = function () { return document.documentElement.lang === 'ar'; };
  var $ = function (i) { return document.getElementById(i); };
  var iso = function (d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); };
  var day = function (d) { try { return d.toLocaleDateString(AR() ? 'ar-AE' : 'en-GB', { weekday: 'short', day: 'numeric', month: 'short', numberingSystem: 'latn' }); } catch (e) { return iso(d); } };
  function paint() {
    var b = g.querySelector('[aria-pressed=true]'), r = $('pspr'), n = $('nt'), line = '', html = '';
    if (b) {
      var nm = b.getAttribute('data-speed'), dd = +b.getAttribute('data-dd'), cut = b.getAttribute('data-cut'), v = ($('dt') || {}).value, tv = ($('tm') || {}).value || '';
      var base = v ? new Date(v + 'T12:00') : new Date(), late = false;
      if (cut) { var isToday = iso(base) === iso(new Date()), now = new Date(), nowT = ('0' + now.getHours()).slice(-2) + ':' + ('0' + now.getMinutes()).slice(-2); var at = v ? (tv || (isToday ? nowT : '')) : nowT; if (at && at > cut) late = true; }
      if (dd >= 0) {
        var back = new Date(base); back.setDate(back.getDate() + dd + (late ? 1 : 0));
        html = AR() ? 'يرجع لك ' + day(back) + '.' : 'Back to you ' + day(back) + '.';
        line = (AR() ? 'السرعة: ' : 'Speed: ') + nm + (AR() ? ' (يرجع ' : ' (back ') + day(back) + ')';
        var rd = $('pcrd'); if (rd && rd.value !== iso(back)) { rd.value = iso(back); rd.dispatchEvent(new Event('change', { bubbles: true })); }
      } else line = (AR() ? 'السرعة: ' : 'Speed: ') + nm;
      if (late) html += '<span class="w">' + (AR() ? 'اطلب قبل ' + cut + ' عشان هالسرعة. بعدها يتأخر يوم.' : 'Order by ' + cut + ' for this speed. After that it takes one more day.') + '</span>';
      else if (cut) html += '<span class="w">' + (AR() ? 'اطلب قبل ' + cut + '.' : 'Order by ' + cut + '.') + '</span>';
    }
    r.innerHTML = html;
    if (n) { var P = ['Speed: ', 'السرعة: ']; var ls = n.value.split('\n').filter(function (x) { return x && x.indexOf(P[0]) !== 0 && x.indexOf(P[1]) !== 0; }); if (line) ls.push(line); n.value = ls.join('\n'); }
    window.PHX_speed = { line: line };
  }
  g.addEventListener('click', function (e) { var b = e.target.closest('[data-speed]'); if (!b) return; var was = b.getAttribute('aria-pressed') === 'true'; g.querySelectorAll('[data-speed]').forEach(function (x) { x.setAttribute('aria-pressed', 'false'); }); if (!was) b.setAttribute('aria-pressed', 'true'); paint(); });
  document.addEventListener('change', function (e) { if (e.target && (e.target.id === 'dt' || e.target.id === 'tm')) paint(); });
  new MutationObserver(paint).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
/*@/sec*/

/*@sec .ppick*/
/* Everyone's choice: the organiser lists each guest's pick; the kitchen gets one list with totals */
(function () {
  var box = document.querySelector('.ppick'); if (!box) return;
  var AR = function () { return document.documentElement.lang === 'ar'; };
  var C; try { C = JSON.parse(box.getAttribute('data-c')) || []; } catch (e) { C = []; } if (!C.length) return;
  var ul = document.getElementById('ppl'), tot = document.getElementById('pptot'), k = 0;
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var first = function (x) { return String(x || '').replace(/[\d@+]+/g, '').trim().split(/\s+/)[0] || ''; };
  function add() {
    k++; var li = document.createElement('li'), id = 'pp' + k;
    li.innerHTML = '<input class="ppn" id="' + id + 'n" maxlength="24" dir="auto" autocomplete="off" aria-label="' + (AR() ? 'اسم الضيف ' : 'Guest name ') + k + '" placeholder="' + (AR() ? 'الاسم الأول' : 'First name') + '">' +
      C.map(function (c, i) { return '<select class="pps" data-i="' + i + '" aria-label="' + esc(c.n) + ', ' + (AR() ? 'الضيف ' : 'guest ') + k + '"><option value="">' + esc(c.n) + '…</option>' + c.o.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('') + '</select>'; }).join('') +
      '<button type="button" class="ppx" aria-label="' + (AR() ? 'شيل الضيف ' : 'Remove guest ') + k + '">×</button>';
    ul.appendChild(li); li.querySelector('input').focus(); paint();
  }
  function rows() { return [].map.call(ul.children, function (li) { return { n: first(li.querySelector('.ppn').value), p: [].map.call(li.querySelectorAll('.pps'), function (s) { return s.value; }) }; }).filter(function (r) { return r.p.some(Boolean); }); }
  function paint() {
    var R = rows(), n = document.getElementById('nt'), P = ['Everyone’s choice: ', 'اختيار كل واحد: '], line = '', T = '';
    if (R.length) {
      var counts = C.map(function (c, i) { var m = {}; R.forEach(function (r) { if (r.p[i]) m[r.p[i]] = (m[r.p[i]] || 0) + 1; }); return Object.keys(m).map(function (o) { return m[o] + ' × ' + o; }).join(AR() ? '، ' : ', '); }).filter(Boolean);
      T = counts.join(' · ');
      line = (AR() ? P[1] : P[0]) + R.map(function (r, j) { return (r.n || (AR() ? 'ضيف ' : 'Guest ') + (j + 1)) + ' – ' + r.p.filter(Boolean).join(' + '); }).join(AR() ? '؛ ' : '; ') + (R.length > 1 ? ' (' + (AR() ? 'المجموع: ' : 'totals: ') + T + ')' : '');
    }
    tot.textContent = R.length ? (AR() ? 'للمطبخ: ' : 'For the kitchen: ') + T : '';
    if (n) { var ls = n.value.split('\n').filter(function (x) { return x && x.indexOf(P[0]) !== 0 && x.indexOf(P[1]) !== 0; }); if (line) ls.push(line.slice(0, 600)); n.value = ls.join('\n'); }
    window.PHX_picks = { rows: R, totals: T };
  }
  function tr() { box.querySelectorAll('.ppn').forEach(function (x) { x.placeholder = AR() ? 'الاسم الأول' : 'First name'; }); box.querySelectorAll('.ppr [data-ar]').forEach(function (x) { if (!x.dataset.en) x.dataset.en = x.textContent; x.textContent = AR() ? x.dataset.ar : x.dataset.en; }); }
  document.getElementById('ppadd').addEventListener('click', add);
  document.getElementById('ppshare').addEventListener('click', function () {
    var dv = (document.getElementById('dt') || {}).value || '', dt = ''; if (dv) { try { dt = new Date(dv + 'T12:00').toLocaleDateString(AR() ? 'ar-AE' : 'en-GB', { weekday: 'short', day: 'numeric', month: 'short', numberingSystem: 'latn' }); } catch (e) { dt = dv; } } var t = (AR() ? 'هلا! نحجز' : 'Hi! We are booking') + (dt ? (AR() ? ' يوم ' : ' for ') + dt : '') + (AR() ? '. اختار وقول لي:\n' : '. Please pick and reply to me:\n') + C.map(function (c) { return c.n + ': ' + c.o.join(' / '); }).join('\n');
    window.PHX_picksShare = t; window.open('https://wa.me/?text=' + encodeURIComponent(t), '_blank');
  });
  ul.addEventListener('input', paint); ul.addEventListener('change', paint);
  ul.addEventListener('click', function (e) { var x = e.target.closest('.ppx'); if (!x) return; x.closest('li').remove(); paint(); });
  add(); tr(); new MutationObserver(function () { tr(); paint(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
/*@/sec*/

/*@sec .pjour*/
/* Where are you up to? tap the last finished step, see (and pick) the next one */
(function () {
  var ol = document.querySelector('.pjour'); if (!ol) return;
  var AR = function () { return document.documentElement.lang === 'ar'; };
  var sec = ol.parentNode, cur = null;
  function tr() { sec.querySelectorAll('.plvh[data-ar], .pgj[data-ar]').forEach(function (x) { if (!x.dataset.en) x.dataset.en = x.textContent; x.textContent = AR() ? x.dataset.ar : x.dataset.en; }); }
  function paint() {
    var B = [].slice.call(ol.querySelectorAll('.pjb')), r = document.getElementById('pjres'), n = document.getElementById('nt'), line = '', msg = '';
    B.forEach(function (b, i) { b.classList.toggle('done', cur !== null && i <= cur); b.classList.toggle('next', cur !== null && i === cur + 1); b.setAttribute('aria-pressed', cur === i ? 'true' : 'false'); });
    var st = sec.querySelector('.pgj[data-jstep="-1"]'); if (st) st.setAttribute('aria-pressed', cur === -1 ? 'true' : 'false');
    if (cur !== null) {
      var nx = B[cur + 1], done = cur >= 0 ? B[cur].getAttribute('data-jname') : '';
      if (nx) {
        var nn = nx.getAttribute('data-jname'), sv = document.getElementById('sv'), hit = sv && [].filter.call(sv.options, function (o) { return o.value.toLowerCase() === nn.toLowerCase() || o.text.toLowerCase().indexOf(nn.toLowerCase()) === 0; })[0];
        if (hit && sv.value !== hit.value) { sv.value = hit.value; sv.dispatchEvent(new Event('change', { bubbles: true })); }
        msg = (AR() ? 'الخطوة الياية: ' : 'Your next step: ') + nn + (hit ? (AR() ? '. اخترناها لك تحت.' : '. We picked it for you below.') : '.');
        line = (AR() ? 'وين وصلت: ' : 'Up to: ') + (done ? done + (AR() ? ' (خلصت)' : ' (done)') : (AR() ? 'بعدني ما بديت' : 'not started yet')) + (AR() ? ' · الياية: ' : ' · next: ') + nn;
      } else { msg = AR() ? 'خلصت كل الخطوات. مبروك!' : 'You have finished every step. Well done!'; line = (AR() ? 'وين وصلت: خلصت كل الخطوات' : 'Up to: all steps done'); }
    }
    r.textContent = msg;
    if (n) { var P = ['Up to: ', 'وين وصلت: ']; var ls = n.value.split('\n').filter(function (x) { return x && x.indexOf(P[0]) !== 0 && x.indexOf(P[1]) !== 0; }); if (line) ls.push(line); n.value = ls.join('\n'); }
    window.PHX_journey = { at: cur, line: line };
  }
  sec.addEventListener('click', function (e) { var b = e.target.closest('[data-jstep]'); if (!b) return; var i = +b.getAttribute('data-jstep'); cur = cur === i ? null : i; paint(); });
  tr(); new MutationObserver(function () { tr(); paint(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
/*@/sec*/

/*@sec .ptog*/
/* In the same visit: add more services to one booking; total length and end time */
(function () {
  var box = document.querySelector('.ptog'); if (!box) return;
  var AR = function () { return document.documentElement.lang === 'ar'; };
  var sv = document.getElementById('sv'), tm = document.getElementById('tm'), sel = document.getElementById('ptogs'), ul = document.getElementById('ptogc'), res = document.getElementById('ptogr'), pp = document.getElementById('ptogp');
  if (!sv) return;
  var P; try { P = JSON.parse(box.getAttribute('data-pairs')) || []; } catch (e) { P = []; }
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var names = function () { return [].map.call(sv.options, function (o) { return o.value; }).filter(Boolean); };
  var find = function (n) { n = String(n).toLowerCase(); return names().filter(function (x) { return x.toLowerCase() === n; })[0] || names().filter(function (x) { return x.toLowerCase().indexOf(n) === 0; })[0]; };
  var extra = [];
  var mins = function (n) { return (window.PHX_mins && window.PHX_mins(n)) || 0; };
  var fmt = function (m) { var h = Math.floor(m / 60), r = m % 60; return AR() ? (h ? (h === 1 ? 'ساعة' : h === 2 ? 'ساعتين' : h + ' ساعات') : '') + (h && r ? ' و' : '') + (r ? r + ' دقيقة' : '') : (h ? h + ' h' : '') + (h && r ? ' ' : '') + (r ? r + ' min' : ''); };
  function paint() {
    extra = extra.filter(function (x) { return x !== sv.value; });
    sel.innerHTML = '<option value="">' + (AR() ? 'اختار…' : 'Choose…') + '</option>' + names().filter(function (n) { return n !== sv.value && extra.indexOf(n) < 0; }).map(function (n) { return '<option>' + esc(n) + '</option>'; }).join('');
    ul.innerHTML = extra.map(function (n) { return '<li><span dir="auto">+ ' + esc(n) + '</span><button type="button" data-tgx="' + esc(n) + '" aria-label="' + (AR() ? 'شيل ' : 'Remove ') + esc(n) + '">×</button></li>'; }).join('');
    pp.innerHTML = P.map(function (pr, i) { var ok = pr.map(find).filter(Boolean); return ok.length > 1 ? '<button type="button" class="pgj" data-tgp="' + i + '" dir="auto">' + esc(ok.join(' + ')) + '</button>' : ''; }).join('');
    var all = (sv.value ? [sv.value] : []).concat(extra), n = document.getElementById('nt'), line = '', msg = '';
    if (extra.length && sv.value) {
      var known = all.every(function (x) { return mins(x); }), tot = all.reduce(function (a, x) { return a + mins(x); }, 0), end = '';
      if (known && tm && /^\d{1,2}:\d{2}/.test(tm.value)) { var e = (+tm.value.split(':')[0] * 60 + +tm.value.split(':')[1] + tot) % 1440; end = ('0' + Math.floor(e / 60)).slice(-2) + ':' + ('0' + e % 60).slice(-2); }
      msg = (AR() ? 'بنفس الزيارة: ' : 'In one visit: ') + all.join(' + ') + (known ? ' · ' + (AR() ? 'حوالي ' : 'about ') + fmt(tot) : '') + (end ? (AR() ? '، تخلص حوالي ' : ', ends about ') + end : '');
      line = (AR() ? 'بنفس الزيارة: ' : 'Same visit: ') + all.join(' + ') + (known ? ' (' + (AR() ? 'حوالي ' : 'about ') + fmt(tot) + (end ? (AR() ? '، تخلص ' : ', ends ') + end : '') + ')' : '');
    }
    res.textContent = msg;
    if (n) { var X = ['Same visit: ', 'بنفس الزيارة: ']; var ls = n.value.split('\n').filter(function (x) { return x && x.indexOf(X[0]) !== 0 && x.indexOf(X[1]) !== 0; }); if (line) ls.push(line); n.value = ls.join('\n'); }
    window.PHX_together = { all: all, line: line };
  }
  function tr() { box.querySelectorAll('[data-ar]').forEach(function (x) { if (!x.dataset.en) x.dataset.en = x.textContent; x.textContent = AR() ? x.dataset.ar : x.dataset.en; }); }
  sel.addEventListener('change', function () { if (sel.value) { extra.push(sel.value); paint(); } });
  box.addEventListener('click', function (e) {
    var x = e.target.closest('[data-tgx]'); if (x) { extra = extra.filter(function (n) { return n !== x.getAttribute('data-tgx'); }); paint(); return; }
    var p = e.target.closest('[data-tgp]'); if (p) { var ok = P[+p.getAttribute('data-tgp')].map(find).filter(Boolean); if (sv.value !== ok[0]) { sv.value = ok[0]; sv.dispatchEvent(new Event('change', { bubbles: true })); } extra = ok.slice(1); paint(); }
  });
  sv.addEventListener('change', paint); if (tm) { tm.addEventListener('change', paint); tm.addEventListener('input', paint); }
  document.addEventListener('click', function (e) { if (e.target.closest('[data-t]')) setTimeout(paint, 0); });
  tr(); paint(); new MutationObserver(function () { tr(); paint(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
/*@/sec*/

/*@sec .pchg*/
/* Free to change until…: the exact deadline from the owner's own rule, shown on the page and in the confirmation */
(function () {
  var box = document.querySelector('.pchg'); if (!box) return;
  var hh = +box.getAttribute('data-hh') || 0; if (!hh) return;
  var AR = function () { return document.documentElement.lang === 'ar'; };
  var dt = document.getElementById('dt'), tm = document.getElementById('tm'), r = document.getElementById('pchgr');
  function when() {
    if (!dt || !dt.value || !tm || !/^\d{1,2}:\d{2}/.test(tm.value)) return '';
    var q = dt.value.split('-'), t = tm.value.split(':'), at = new Date(+q[0], +q[1] - 1, +q[2], +t[0], +t[1]); at.setHours(at.getHours() - hh);
    if (at < new Date()) return 'past';
    var day = at.toLocaleDateString(AR() ? 'ar-AE' : 'en-GB', { weekday: 'short', day: 'numeric', month: 'short', numberingSystem: 'latn' });
    return day + (AR() ? '، الساعة ' : ', ') + ('0' + at.getHours()).slice(-2) + ':' + ('0' + at.getMinutes()).slice(-2);
  }
  function paint() {
    var w = when(), n = document.getElementById('nt'), line = '';
    if (w === 'past') { r.textContent = AR() ? 'هالموعد قريب، فوقت التغيير المجاني خلص.' : 'This time is soon, so the free change time has already passed.'; line = AR() ? 'تغيير مجاني: الوقت خلص' : 'Free to change: time already passed'; }
    else if (w) { r.textContent = (AR() ? 'تقدر تغير أو تلغي مجاناً لين ' : 'You can change or cancel free until ') + w + '.'; line = (AR() ? 'تغيير مجاني لين: ' : 'Free to change until: ') + w; }
    else r.textContent = '';
    if (n) { var P = ['Free to change', 'تغيير مجاني']; var ls = n.value.split('\n').filter(function (x) { return x && x.indexOf(P[0]) !== 0 && x.indexOf(P[1]) !== 0; }); if (line) ls.push(line); n.value = ls.join('\n'); }
    window.PHX_changeby = line;
    var ok = document.getElementById('okText'); if (ok && line && w !== 'past') { var e = document.getElementById('okChg'); if (!e) { e = document.createElement('span'); e.id = 'okChg'; e.style.display = 'block'; e.style.marginTop = '8px'; ok.parentNode.insertBefore(e, ok.nextSibling); } if (e.textContent !== r.textContent) e.textContent = r.textContent; }
  }
  [dt, tm].forEach(function (x) { if (x) { x.addEventListener('change', paint); x.addEventListener('input', paint); } });
  document.addEventListener('click', function (e) { if (e.target.closest('[data-t],[data-d]')) setTimeout(paint, 0); });
  var okb = document.getElementById('ok'); if (okb) new MutationObserver(function () { setTimeout(paint, 0); }).observe(okb, { attributes: true, childList: true, subtree: true, characterData: false });
  paint(); new MutationObserver(paint).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
/*@/sec*/

/*@sec .pwx*/
/* If the weather says no: the customer's choice in case the owner calls it off */
(function () {
  var g = document.querySelector('.pwx'); if (!g) return;
  var AR = function () { return document.documentElement.lang === 'ar'; }, sec = g.parentNode;
  function tr() { sec.querySelectorAll('.plvh[data-ar]').forEach(function (x) { if (!x.dataset.en) x.dataset.en = x.textContent; x.textContent = AR() ? x.dataset.ar : x.dataset.en; }); }
  function paint() {
    var on = g.querySelector('[aria-pressed="true"]'), n = document.getElementById('nt'), P = ['If called off for the weather: ', 'لو انلغى بسبب الجو: '];
    if (n) { var ls = n.value.split('\n').filter(function (x) { return x && x.indexOf(P[0]) !== 0 && x.indexOf(P[1]) !== 0; }); if (on) ls.push((AR() ? P[1] : P[0]) + on.getAttribute('data-wx')); n.value = ls.join('\n'); }
    window.PHX_weather = on ? on.getAttribute('data-wx') : '';
  }
  g.addEventListener('click', function (e) { var b = e.target.closest('[data-wx]'); if (!b) return; var was = b.getAttribute('aria-pressed') === 'true'; g.querySelectorAll('[data-wx]').forEach(function (x) { x.setAttribute('aria-pressed', 'false'); }); if (!was) b.setAttribute('aria-pressed', 'true'); paint(); });
  tr(); new MutationObserver(function () { tr(); paint(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
/*@/sec*/

/*@sec .ptri*/
/* Trial before the big day: the picked date is the trial; check the gap to the big day against the owner's window */
(function () {
  var box = document.querySelector('.ptri'); if (!box) return;
  var AR = function () { return document.documentElement.lang === 'ar'; };
  var lo = +box.getAttribute('data-lo') || 0, hi = +box.getAttribute('data-hi') || 0;
  var dt = document.getElementById('dt'), bd = document.getElementById('ptribd'), r = document.getElementById('ptrir');
  var pd = function (v) { var q = v.split('-'); return new Date(+q[0], +q[1] - 1, +q[2]); };
  var nice = function (d) { return d.toLocaleDateString(AR() ? 'ar-AE' : 'en-GB', { weekday: 'short', day: 'numeric', month: 'short', numberingSystem: 'latn' }); };
  var gapTxt = function (n) { if (n % 7 === 0 && n >= 7) { var w = n / 7; return AR() ? (w === 1 ? 'أسبوع' : w === 2 ? 'أسبوعين' : w + ' أسابيع') : w + (w === 1 ? ' week' : ' weeks'); } return AR() ? (n === 1 ? 'يوم' : n === 2 ? 'يومين' : n + ' أيام') : n + (n === 1 ? ' day' : ' days'); };
  function tr() { box.querySelectorAll('[data-ar]').forEach(function (x) { if (!x.dataset.en) x.dataset.en = x.textContent; x.textContent = AR() ? x.dataset.ar : x.dataset.en; }); }
  function paint() {
    var n = document.getElementById('nt'), msg = '', line = '', warn = false;
    if (bd.value) {
      var big = pd(bd.value);
      if (big < new Date(new Date().toDateString())) { msg = AR() ? 'هالتاريخ راح. اختار يوم العرس أو المناسبة الياية.' : 'That date has passed. Please pick your coming big day.'; warn = true; }
      else {
        line = (AR() ? 'اليوم الكبير: ' : 'Big day: ') + nice(big);
        if (dt && dt.value) {
          var t = pd(dt.value), g = Math.round((big - t) / 864e5);
          if (g <= 0) { msg = AR() ? 'التجربة لازم تكون قبل اليوم الكبير. اختار تاريخ أبكر فوق.' : 'The trial needs to be before your big day. Please pick an earlier date above.'; warn = true; line += AR() ? ' (التجربة مب قبله)' : ' (trial is not before it)'; }
          else {
            var gt = gapTxt(g), bgt = /^\d/.test(gt) ? 'بـ ' + gt : 'ب' + gt, fits = !hi || (g >= lo && g <= hi);
            msg = (AR() ? 'تجربتك يوم ' : 'Your trial is on ') + nice(t) + (AR() ? '، قبل اليوم الكبير ' + bgt : ', ' + gt) + (AR() ? '.' : ' before your big day.') + (fits ? '' : (AR() ? ' هذا برّا الوقت اللي ننصح فيه، بنتواصل وياك.' : ' That is outside the time we suggest; we will be in touch.'));
            warn = !fits; line += (AR() ? ' · التجربة قبلها ' + bgt : ' · trial ' + gt + ' before') + (fits ? '' : (AR() ? ' (برّا الوقت المقترح)' : ' (outside the suggested time)'));
          }
        } else if (hi) {
          var a = new Date(big), b = new Date(big); a.setDate(a.getDate() - hi); b.setDate(b.getDate() - lo);
          msg = (AR() ? 'أحسن وقت للتجربة: بين ' : 'Best time for your trial: between ') + nice(a) + (AR() ? ' و' : ' and ') + nice(b) + '.';
        }
      }
    }
    r.textContent = msg; r.classList.toggle('w', warn);
    if (n) { var P = ['Big day: ', 'اليوم الكبير: ']; var ls = n.value.split('\n').filter(function (x) { return x && x.indexOf(P[0]) !== 0 && x.indexOf(P[1]) !== 0; }); if (line) ls.push(line); n.value = ls.join('\n'); }
    window.PHX_trial = line;
  }
  var td = new Date(); bd.min = td.getFullYear() + '-' + ('0' + (td.getMonth() + 1)).slice(-2) + '-' + ('0' + td.getDate()).slice(-2);
  bd.addEventListener('change', paint); bd.addEventListener('input', paint);
  if (dt) { dt.addEventListener('change', paint); dt.addEventListener('input', paint); }
  document.addEventListener('click', function (e) { if (e.target.closest('[data-d]')) setTimeout(paint, 0); });
  tr(); new MutationObserver(function () { tr(); paint(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
/*@/sec*/

/*@sec .pwalk*/
/* Walk in or book?: live "walk-in open now" from the owner's own walk-in times (UAE time) */
(function () {
  var ul = document.querySelector('.pwalk'); if (!ul) return;
  var AR = function () { return document.documentElement.lang === 'ar'; };
  var DN = [['sun', 'الأحد', 'الاحد'], ['mon', 'الاثنين', 'الإثنين'], ['tue', 'الثلاثاء'], ['wed', 'الأربعاء', 'الاربعاء'], ['thu', 'الخميس'], ['fri', 'الجمعة'], ['sat', 'السبت']];
  var WALK = /walk|drop|no appointment|just come|without (an )?appointment|بدون موعد|بدون حجز|بلا موعد|تعال|حضور مباشر|ادخل/i;
  function dayIdx(w) { w = w.toLowerCase(); for (var i = 0; i < 7; i++) for (var j = 0; j < DN[i].length; j++) if (w.indexOf(DN[i][j]) === 0 || (j === 0 && w.slice(0, 3) === DN[i][0])) return i; return -1; }
  function days(t) {
    var s = t.toLowerCase();
    if (/daily|every day|يومي|كل يوم/.test(s)) return [0, 1, 2, 3, 4, 5, 6];
    if (/weekdays?|أيام الدوام|ايام الدوام|أيام الأسبوع|ايام الاسبوع/.test(s)) return [1, 2, 3, 4, 5];
    if (/weekends?|ويكند|الويكند|نهاية الأسبوع/.test(s)) return [6, 0];
    var r = /([a-z\u0600-\u06ff]{3,9})\s*(?:–|-|to|الى|إلى|لين|ل)\s*([a-z\u0600-\u06ff]{3,9})/i.exec(s);
    if (r) { var a = dayIdx(r[1]), b = dayIdx(r[2]); if (a >= 0 && b >= 0) { var o = []; for (var k = a; ; k = (k + 1) % 7) { o.push(k); if (k === b || o.length > 7) break; } return o; } }
    var f = []; s.split(/[\s,،/&]+|and|و/).forEach(function (w) { var i = dayIdx(w); if (i >= 0 && f.indexOf(i) < 0) f.push(i); });
    return f.length ? f : [0, 1, 2, 3, 4, 5, 6];
  }
  function span(t) { var m = /(\d{1,2})(?::(\d{2}))?\s*(am|pm|ص|م)?(?![A-Za-z\u0621-\u064a])\s*(?:–|-|to|الى|إلى|لين|until)\s*(\d{1,2})(?::(\d{2}))?\s*(am|pm|ص|م)?(?![A-Za-z\u0621-\u064a])/i.exec(t); if (!m) return null; var c = function (h, mi, ap) { h = +h; if (/pm|م/i.test(ap || '') && h < 12) h += 12; if (/am|ص/i.test(ap || '') && h === 12) h = 0; return h * 60 + (+mi || 0); }; return [c(m[1], m[2], m[3] || m[6]), c(m[4], m[5], m[6])]; }
  var hm = function (v) { return ('0' + Math.floor(v / 60)).slice(-2) + ':' + ('0' + v % 60).slice(-2); };
  var items = [].map.call(ul.children, function (li) { var w = (li.querySelector('b') || {}).textContent || '', h = (li.querySelector('span') || {}).textContent || ''; var sp = span(w + ' - ' + h); return (sp && WALK.test(w + ' ' + h)) ? { li: li, d: days(w + ' ' + h), s: sp } : null; }).filter(Boolean);
  if (!items.length) return;
  function paint() {
    var u = new Date(Date.now() + 4 * 3600e3), wd = u.getUTCDay(), now = u.getUTCHours() * 60 + u.getUTCMinutes();
    items.forEach(function (it) {
      var p = it.li.querySelector('.pwlive'); if (!p) { p = document.createElement('small'); p.className = 'pwlive'; p.setAttribute('aria-live', 'polite'); it.li.appendChild(p); }
      var open = it.d.indexOf(wd) >= 0 && now >= it.s[0] && now < it.s[1], txt;
      if (open) txt = (AR() ? 'مفتوح الحين للحضور بدون موعد، لين ' : 'Walk-in open now, until ') + hm(it.s[1]);
      else { var k = 0, nd; for (; k < 8; k++) { nd = (wd + k) % 7; if (it.d.indexOf(nd) >= 0 && (k > 0 || now < it.s[0])) break; } var nm = new Date(Date.UTC(2023, 0, 1 + nd)).toLocaleDateString(AR() ? 'ar-AE' : 'en-GB', { weekday: 'long', timeZone: 'UTC' }); txt = (AR() ? 'الحضور بدون موعد يفتح ' : 'Walk-in opens ') + (k === 0 ? (AR() ? 'اليوم' : 'today') : k === 1 ? (AR() ? 'باكر' : 'tomorrow') : nm) + (AR() ? ' الساعة ' : ' at ') + hm(it.s[0]); }
      p.textContent = txt; p.classList.toggle('on', open);
    });
  }
  var st = document.createElement('style'); st.textContent = '.pwlive{display:inline-block;margin-top:6px;padding:4px 10px;border-radius:999px;font-size:14px;font-weight:600;background:#F3ECE2;color:#5A4A3A}.pwlive.on{background:#E3F1E7;color:#1F6B3A}'; document.head.appendChild(st);
  paint(); setInterval(paint, 60e3); new MutationObserver(paint).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
/*@/sec*/

/*@sec .pgst2*/
/* Bringing a guest?: first names only; the owner's own guest fee is added up, the owner confirms the total */
(function () {
  var box = document.querySelector('.pgst2'); if (!box) return;
  var AR = function () { return document.documentElement.lang === 'ar'; };
  var fee = parseFloat(box.getAttribute('data-fee')) || 0, cur = box.getAttribute('data-cur') || '', ph = box.getAttribute('data-ph') === '1', mx = +box.getAttribute('data-max') || 6;
  var ul = document.getElementById('pgstl'), add = document.getElementById('pgsta'), r = document.getElementById('pgstr'), k = 0;
  var first = function (x) { return String(x || '').replace(/[\d@+]+/g, '').trim().split(/\s+/)[0] || ''; };
  var money = function (v) { v = Math.round(v * 100) / 100; var t = (v % 1 ? v.toFixed(2) : String(v)); return cur ? (/^[$€£]$/.test(cur) ? cur + t : cur + ' ' + t) : t; };
  function hrs() { var sv = document.getElementById('sv'), m = (sv && window.PHX_mins && window.PHX_mins(sv.value)) || 0; return m ? m / 60 : 1; }
  function paint() {
    var G = [].map.call(ul.querySelectorAll('input'), function (i) { return first(i.value); }), n = G.length, line = '', msg = '';
    add.disabled = n >= mx; add.setAttribute('aria-disabled', n >= mx ? 'true' : 'false');
    if (n) {
      var names = G.map(function (g, i) { return g || (AR() ? 'ضيف ' : 'Guest ') + (i + 1); }).join(AR() ? '، ' : ', ');
      var h = ph ? hrs() : 1, tot = fee * n * h, ht = Math.round(h * 100) / 100;
      var calc = fee ? ((n === 1 && (!ph || ht === 1)) ? money(tot) : (n + ' × ' + money(fee) + (ph ? ' × ' + ht + (AR() ? ' ساعة' : ' h') : '') + ' = ' + money(tot))) : '';
      msg = (AR() ? (n === 1 ? 'ضيف واحد' : n === 2 ? 'ضيفين' : n + ' ضيوف') : n + (n === 1 ? ' guest' : ' guests')) + (calc ? (AR() ? '، رسوم الضيوف: ' : ', guest fee: ') + calc : '') + (AR() ? '. المكان يأكد المجموع.' : '. The place confirms the total.') + (n >= mx ? (AR() ? ' (وصلت الحد)' : ' (that is the most allowed)') : '');
      line = (AR() ? 'الضيوف: ' : 'Guests: ') + names + (calc ? ' (' + (AR() ? 'رسوم: ' : 'fee: ') + calc + ')' : '');
    }
    r.textContent = msg;
    var nt = document.getElementById('nt'); if (nt) { var P = ['Guests: ', 'الضيوف: ']; var ls = nt.value.split('\n').filter(function (x) { return x && x.indexOf(P[0]) !== 0 && x.indexOf(P[1]) !== 0; }); if (line) ls.push(line); nt.value = ls.join('\n'); }
    window.PHX_guests = line;
  }
  add.addEventListener('click', function () {
    if (ul.children.length >= mx) return; k++;
    var li = document.createElement('li'); li.innerHTML = '<input maxlength="24" dir="auto" autocomplete="off" aria-label="' + (AR() ? 'اسم الضيف الأول ' : 'Guest first name ') + k + '" placeholder="' + (AR() ? 'الاسم الأول' : 'First name') + '"><button type="button" aria-label="' + (AR() ? 'شيل الضيف ' : 'Remove guest ') + k + '">×</button>';
    ul.appendChild(li); li.querySelector('input').focus(); paint();
  });
  ul.addEventListener('input', paint);
  ul.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; b.closest('li').remove(); paint(); });
  var sv = document.getElementById('sv'); if (sv) sv.addEventListener('change', paint);
  function tr() { box.querySelectorAll('[data-ar]').forEach(function (x) { if (!x.dataset.en) x.dataset.en = x.textContent; x.textContent = AR() ? x.dataset.ar : x.dataset.en; }); ul.querySelectorAll('input').forEach(function (i) { i.placeholder = AR() ? 'الاسم الأول' : 'First name'; }); }
  tr(); paint(); new MutationObserver(function () { tr(); paint(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
/*@/sec*/

/*@sec .pcb*/
/* Rather we call you?: up to 3 times that suit the customer for a call back */
(function () {
  var box = document.querySelector('.pcb'); if (!box) return;
  var AR = function () { return document.documentElement.lang === 'ar'; };
  var g = document.getElementById('pcbg'), r = document.getElementById('pcbr'), MAX = 3, pick = [], about = '';
  var PARTS = [['m', 'Morning', 'الصبح'], ['a', 'Afternoon', 'العصر'], ['e', 'Evening', 'المسا']];
  var days = []; for (var i = 0; i < 6; i++) { var d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + i); days.push(d); }
  var iso = function (d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); };
  var nice = function (d, i) { return i === 0 ? (AR() ? 'اليوم' : 'Today') : i === 1 ? (AR() ? 'باكر' : 'Tomorrow') : d.toLocaleDateString(AR() ? 'ar-AE' : 'en-GB', { weekday: 'short', day: 'numeric', month: 'short', numberingSystem: 'latn' }); };
  function draw() {
    g.innerHTML = days.map(function (d, i) { var lab = nice(d, i); return '<div class="pcbd" role="group" aria-label="' + lab + '"><b dir="auto">' + lab + '</b>' + PARTS.map(function (p) { var k = iso(d) + '|' + p[0], on = pick.indexOf(k) >= 0, gone = i === 0 && new Date().getHours() >= { m: 12, a: 17, e: 21 }[p[0]]; return '<button type="button" data-cbk="' + k + '" aria-pressed="' + on + '"' + ((!on && pick.length >= MAX) || gone ? ' disabled' : '') + '>' + (AR() ? p[2] : p[1]) + '</button>'; }).join('') + '</div>'; }).join('');
  }
  function label(k) { var a = k.split('|'), i = days.map(iso).indexOf(a[0]), p = PARTS.filter(function (x) { return x[0] === a[1]; })[0]; return nice(days[i], i) + ' ' + (AR() ? p[2] : p[1].toLowerCase()); }
  function paint() {
    var n = document.getElementById('nt'), line = '', msg = '';
    pick.sort();
    if (pick.length) { var t = pick.map(label).join(AR() ? '؛ ' : '; '); msg = (AR() ? 'أوقات المكالمة: ' : 'Your call times: ') + t + (pick.length < MAX ? (AR() ? ' (تقدر تختار لين ' + MAX + ')' : ' (you can pick up to ' + MAX + ')') : ''); line = (AR() ? 'اتصلوا فيني: ' : 'Please call me: ') + t + (about ? (AR() ? ' · عن: ' : ' · about: ') + about : ''); }
    else if (about) line = (AR() ? 'اتصلوا فيني: ' : 'Please call me: ') + (AR() ? 'عن: ' : 'about: ') + about;
    r.textContent = msg;
    if (n) { var P = ['Please call me: ', 'اتصلوا فيني: ']; var ls = n.value.split('\n').filter(function (x) { return x && x.indexOf(P[0]) !== 0 && x.indexOf(P[1]) !== 0; }); if (line) ls.push(line); n.value = ls.join('\n'); }
    window.PHX_callback = line;
  }
  box.addEventListener('click', function (e) {
    var b = e.target.closest('[data-cbk]');
    if (b) { var k = b.getAttribute('data-cbk'), i = pick.indexOf(k); if (i >= 0) pick.splice(i, 1); else if (pick.length < MAX) pick.push(k); draw(); var f = g.querySelector('[data-cbk="' + k + '"]'); if (f) f.focus(); paint(); return; }
    var w = e.target.closest('[data-cbw]'); if (w) { var was = w.getAttribute('aria-pressed') === 'true'; box.querySelectorAll('[data-cbw]').forEach(function (x) { x.setAttribute('aria-pressed', 'false'); }); if (!was) w.setAttribute('aria-pressed', 'true'); about = was ? '' : w.getAttribute('data-cbw'); paint(); }
  });
  function tr() { box.querySelectorAll('.plvh[data-ar]').forEach(function (x) { if (!x.dataset.en) x.dataset.en = x.textContent; x.textContent = AR() ? x.dataset.ar : x.dataset.en; }); }
  tr(); draw(); paint(); new MutationObserver(function () { tr(); draw(); paint(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
/*@/sec*/

/*@sec .pmini*/
/* Mini-session days: a special day of short slots; one tap sets the request's day and time */
(function () {
  var box = document.querySelector('.pmini'); if (!box) return;
  var AR = function () { return document.documentElement.lang === 'ar'; };
  var L; try { L = JSON.parse(box.getAttribute('data-l')) || []; } catch (e) { L = []; }
  var r = document.getElementById('pminir'), cur = '';
  var tm = function (x) { var m = /(\d{1,2})[:.](\d{2})/.exec(x); return m ? +m[1] * 60 + +m[2] : null; };
  var hm = function (v) { return ('0' + Math.floor(v / 60)).slice(-2) + ':' + ('0' + v % 60).slice(-2); };
  var D = L.map(function (l) {
    var d = /(\d{4})-(\d{2})-(\d{2})/.exec(l); if (!d) return null;
    var parts = l.replace(d[0], '').split(/\s+[–—-]\s+/).map(function (x) { return x.trim(); }).filter(Boolean);
    var span = (/(\d{1,2}[:.]\d{2})\s*(?:to|–|-|الى|إلى|لين)\s*(\d{1,2}[:.]\d{2})/i.exec(l) || []), a = tm(span[1] || ''), b = tm(span[2] || ''), mm = +((/(\d{1,3})\s*(?:mins?|minutes|دقيقة|دقايق|د)(?![A-Za-z\u0621-\u064a])/i.exec(l) || [])[1] || 0);
    if (a == null || b == null || !mm || mm < 5 || b <= a) return null;
    var name = parts.filter(function (x) { return !/\d{1,2}[:.]\d{2}/.test(x) && !/^\d{1,3}\s*(mins?|minutes|دقيقة|دقايق|د)(?![A-Za-z\u0621-\u064a])/i.test(x); })[0] || '';
    var day = new Date(+d[1], +d[2] - 1, +d[3]), sl = []; for (var t = a; t + mm <= b && sl.length < 40; t += mm) sl.push(t);
    return { iso: d[0], day: day, name: name, a: a, b: b, mm: mm, sl: sl };
  }).filter(function (x) { if (!x) return false; var e = new Date(x.day); e.setHours(23, 59); return e >= new Date(); });
  var sec = box.closest('section'); if (!D.length) { if (sec) sec.hidden = true; return; }
  function draw() {
    var now = new Date();
    box.innerHTML = D.map(function (x, i) {
      var nice = x.day.toLocaleDateString(AR() ? 'ar-AE' : 'en-GB', { weekday: 'long', day: 'numeric', month: 'long', numberingSystem: 'latn' });
      var btns = x.sl.map(function (t) { var at = new Date(x.day); at.setHours(Math.floor(t / 60), t % 60); var k = x.iso + '|' + hm(t); return '<button type="button" data-mk="' + k + '" data-mi="' + i + '" aria-pressed="' + (cur === k) + '"' + (at <= now ? ' disabled' : '') + '>' + hm(t) + '</button>'; }).join('');
      return '<div class="pminid"><h3 dir="auto">' + (x.name ? x.name.replace(/[<>&]/g, '') + ' · ' : '') + nice + '</h3><p>' + (AR() ? 'جلسات ' + x.mm + ' دقيقة، من ' + hm(x.a) + ' لين ' + hm(x.b) : x.mm + '-minute sessions, ' + hm(x.a) + ' to ' + hm(x.b)) + '</p><div class="pminis" role="group" aria-label="' + (x.name || nice).replace(/"/g, '') + '">' + btns + '</div></div>';
    }).join('');
  }
  function paint() {
    var n = document.getElementById('nt'), line = '';
    if (cur) { var k = cur.split('|'), x = D.filter(function (y) { return y.iso === k[0]; })[0]; line = (AR() ? 'جلسة قصيرة: ' : 'Mini-session: ') + (x && x.name ? x.name + (AR() ? '، ' : ', ') : '') + k[0] + ' ' + k[1] + ' (' + (x ? x.mm : '') + (AR() ? ' دقيقة)' : ' min)'); r.textContent = (AR() ? 'اخترت ' : 'You picked ') + k[1] + (AR() ? '. حطينا اليوم والوقت تحت.' : '. We set the day and time below.'); } else r.textContent = '';
    if (n) { var P = ['Mini-session: ', 'جلسة قصيرة: ']; var ls = n.value.split('\n').filter(function (z) { return z && z.indexOf(P[0]) !== 0 && z.indexOf(P[1]) !== 0; }); if (line) ls.push(line); n.value = ls.join('\n'); }
    window.PHX_mini = line;
  }
  box.addEventListener('click', function (e) {
    var b = e.target.closest('[data-mk]'); if (!b || b.disabled) return; var k = b.getAttribute('data-mk');
    cur = cur === k ? '' : k;
    if (cur) { box.dataset.busy = '1'; var p = k.split('|'), dt = document.getElementById('dt'), t = document.getElementById('tm'); if (dt) { dt.value = p[0]; dt.dispatchEvent(new Event('change', { bubbles: true })); } if (t) { t.value = p[1]; t.dispatchEvent(new Event('change', { bubbles: true })); } delete box.dataset.busy; }
    draw(); var f = box.querySelector('[data-mk="' + k + '"]'); if (f) f.focus(); paint();
  });
  ['dt', 'tm'].forEach(function (id) { var el = document.getElementById(id); if (el) el.addEventListener('change', function () { if (!cur || box.dataset.busy) return; var k = cur.split('|'), d0 = document.getElementById('dt'), t0 = document.getElementById('tm'); if ((d0 && d0.value !== k[0]) || (t0 && t0.value !== k[1])) { cur = ''; draw(); paint(); } }); });
  draw(); paint(); new MutationObserver(function () { draw(); paint(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
/*@/sec*/

/*@sec .ppku*/
/* Order ahead, pick it up: pickup times from the owner's window, and how to collect */
(function () {
  var box = document.querySelector('.ppku'); if (!box) return;
  var AR = function () { return document.documentElement.lang === 'ar'; };
  var L = (box.getAttribute('data-l') || '').replace(/[٠-٩]/g, function (c) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(c); });
  var g = document.getElementById('ppkt'), r = document.getElementById('ppkr'), dt = document.getElementById('dt'), tm = document.getElementById('tm'), car = document.getElementById('ppkcar'), cw = box.querySelector('.ppkc');
  var step = +((/(\d{1,3})\s*(?:mins?|minutes|دقيقة|دقايق|د)(?![A-Za-z\u0621-\u064a])/i.exec(L) || [])[1] || 15);
  var sp = /(\d{1,2})(?:[:.](\d{2}))?\s*(am|pm|ص|م)?(?![A-Za-z\u0621-\u064a])\s*(?:to|–|-|الى|إلى|لين|حتى)\s*(\d{1,2})(?:[:.](\d{2}))?\s*(am|pm|ص|م)?(?![A-Za-z\u0621-\u064a])/i.exec(L);
  var mn = function (h, m, ap) { h = +h; if (ap && /pm|م/i.test(ap) && h < 12) h += 12; if (ap && /am|ص/i.test(ap) && h === 12) h = 0; return h * 60 + +(m || 0); };
  if (!sp || step < 5 || step > 120) { var s0 = box.closest('section'); if (s0) s0.hidden = true; return; }
  var A = mn(sp[1], sp[2], sp[3]), B = mn(sp[4], sp[5], sp[6]); if (B <= A) B += 720 * (B + 720 > A ? 1 : 0);
  var hm = function (v) { return ('0' + Math.floor(v / 60) % 24).slice(-2) + ':' + ('0' + v % 60).slice(-2); };
  var cur = null, way = '';
  var day = function () { var v = dt && dt.value; var d = v ? new Date(v + 'T00:00:00') : new Date(); d.setHours(0, 0, 0, 0); return d; };
  function draw() {
    var d = day(), now = new Date(), out = [];
    for (var t = A; t + step <= B && out.length < 48; t += step) { var at = new Date(d); at.setMinutes(t); out.push('<button type="button" data-pkt="' + t + '" aria-pressed="' + (cur === t) + '"' + (at <= now ? ' disabled' : '') + '>' + hm(t) + '</button>'); }
    g.innerHTML = out.join('');
    if (cur != null) { var b = g.querySelector('[data-pkt="' + cur + '"]'); if (!b || b.disabled) cur = null; }
    if (!g.querySelector('button:not(:disabled)')) g.innerHTML = '<p class="pnote">' + (AR() ? 'خلصت أوقات الاستلام لهاليوم. اختار يوم ثاني فوق.' : 'No pickup times left for this day. Choose another day above.') + '</p>';
  }
  function paint() {
    var n = document.getElementById('nt'), c = car ? car.value.replace(/[0-9٠-٩]/g, '').replace(/\s+/g, ' ').trim() : '', line = '', msg = '';
    if (car && car.value !== car.value.replace(/[0-9٠-٩]/g, '')) car.value = car.value.replace(/[0-9٠-٩]/g, '');
    var isCar = /car|سيار|curb|kerb/i.test(way);
    if (cw) cw.hidden = !isCar;
    if (cur != null || way) {
      var t = cur != null ? hm(cur) + '–' + hm(cur + step) : '';
      line = (AR() ? 'الاستلام: ' : 'Pickup: ') + [t, way ? way + (isCar && c ? ' (' + c + ')' : '') : ''].filter(Boolean).join(' · ');
      if (cur != null) msg = (AR() ? 'طلبك يكون جاهز بين ' : 'Your order will be ready between ') + hm(cur) + (AR() ? ' و ' : ' and ') + hm(cur + step) + (AR() ? '. المكان يأكد.' : '. The place confirms.');
    }
    r.textContent = msg;
    if (n) { var P = ['Pickup: ', 'الاستلام: ']; var ls = n.value.split('\n').filter(function (x) { return x && x.indexOf(P[0]) !== 0 && x.indexOf(P[1]) !== 0; }); if (line) ls.push(line); n.value = ls.join('\n'); }
    window.PHX_pickup = line;
  }
  box.addEventListener('click', function (e) {
    var b = e.target.closest('[data-pkt]');
    if (b && !b.disabled) { var t = +b.getAttribute('data-pkt'); cur = cur === t ? null : t; if (cur != null && tm) { tm.value = hm(cur); tm.dispatchEvent(new Event('change', { bubbles: true })); } draw(); var f = g.querySelector('[data-pkt="' + t + '"]'); if (f) f.focus(); paint(); return; }
    var w = e.target.closest('[data-pkw]'); if (w) { var was = w.getAttribute('aria-pressed') === 'true'; box.querySelectorAll('[data-pkw]').forEach(function (x) { x.setAttribute('aria-pressed', 'false'); }); if (!was) w.setAttribute('aria-pressed', 'true'); way = was ? '' : w.getAttribute('data-pkw'); paint(); }
  });
  if (car) car.addEventListener('input', paint);
  if (dt) dt.addEventListener('change', function () { draw(); paint(); });
  if (tm) tm.addEventListener('change', function () { if (cur != null && tm.value !== hm(cur)) { cur = null; draw(); paint(); } });
  function tr() { box.querySelectorAll('[data-ar]').forEach(function (x) { if (!x.dataset.en) x.dataset.en = x.textContent; x.textContent = AR() ? x.dataset.ar : x.dataset.en; }); }
  tr(); draw(); paint(); new MutationObserver(function () { tr(); draw(); paint(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  setInterval(function () { draw(); }, 60000);
})();
/*@/sec*/

/*@sec .preg*/
/* Same time, every few weeks: a regular slot request with the next dates */
(function () {
  var box = document.querySelector('.preg'); if (!box) return;
  var AR = function () { return document.documentElement.lang === 'ar'; };
  var W = (box.getAttribute('data-wk') || '2,4,6').split(',').map(Number).filter(Boolean);
  var aw = document.getElementById('pregaw'), ia = document.getElementById('prega'), iz = document.getElementById('pregz'), bb = document.getElementById('pregb'), ol = document.getElementById('pregd'), r = document.getElementById('pregr'), dt = document.getElementById('dt'), tm = document.getElementById('tm'), cur = 0;
  var lab = function (n) { return AR() ? (n === 1 ? 'كل أسبوع' : n === 2 ? 'كل أسبوعين' : 'كل ' + n + ' أسابيع') : (n === 1 ? 'Every week' : 'Every ' + n + ' weeks'); };
  var fmt = function (d) { return d.toLocaleDateString(AR() ? 'ar-AE' : 'en-GB', { weekday: 'short', day: 'numeric', month: 'short', numberingSystem: 'latn' }); };
  function draw() { bb.innerHTML = W.map(function (n) { return '<button type="button" class="pgj" data-rgw="' + n + '" aria-pressed="' + (cur === n) + '">' + lab(n) + '</button>'; }).join(''); }
  function paint() {
    var n = document.getElementById('nt'), line = '', ds = [];
    if (cur) {
      var base = dt && dt.value ? new Date(dt.value + 'T12:00:00') : null, t = tm && tm.value ? tm.value : '';
      var A = ia && ia.value ? new Date(ia.value + 'T00:00:00') : null, Z = iz && iz.value ? new Date(iz.value + 'T23:59:59') : null, sk = 0; if (A && Z && Z < A) { var q = A; A = new Date(Z.getTime() - 86399000); Z = new Date(q.getTime() + 86399000); }
      if (base) for (var i = 1; ds.length < 3 && i <= 40; i++) { var d = new Date(base); d.setDate(d.getDate() + i * 7 * cur); if (A && Z && d >= A && d <= Z) { sk++; continue; } ds.push(fmt(d)); }
      if (aw) aw.hidden = false; var away = A && Z ? (AR() ? 'مب موجود ' : 'away ') + fmt(A) + '–' + fmt(Z) + (sk ? (AR() ? '، نتخطى ' + sk : ', skipping ' + sk) : '') : '';
      ol.innerHTML = ds.map(function (x) { return '<li>' + x + (t ? ' · ' + t : '') + '</li>'; }).join(''); ol.hidden = !ds.length;
      r.textContent = base ? (AR() ? 'نفس اليوم والوقت، ' + lab(cur) + '. المكان يأكد كل موعد.' : 'Same day and time, ' + lab(cur).toLowerCase() + '. The place confirms each one.') : (AR() ? 'اختار اليوم والوقت تحت عشان نطلع لك المواعيد الياية.' : 'Choose a day and time below to see your next dates.');
      line = (AR() ? 'موعد ثابت: ' : 'Regular slot: ') + lab(cur) + (AR() ? '، نفس اليوم والوقت' : ', same day and time') + (ds.length ? (AR() ? ' (الياية: ' : ' (next: ') + ds.join(AR() ? '؛ ' : '; ') + ')' : '') + (away ? ' [' + away + ']' : '');
      if (away) r.textContent += ' ' + (AR() ? 'وقت غيابك ما نحجز لك.' : 'Nothing is booked while you are away.');
    } else { ol.hidden = true; r.textContent = ''; if (aw) aw.hidden = true; }
    if (n) { var P = ['Regular slot: ', 'موعد ثابت: ']; var ls = n.value.split('\n').filter(function (x) { return x && x.indexOf(P[0]) !== 0 && x.indexOf(P[1]) !== 0; }); if (line) ls.push(line); n.value = ls.join('\n'); }
    window.PHX_regular = line;
  }
  bb.addEventListener('click', function (e) { var b = e.target.closest('[data-rgw]'); if (!b) return; var k = +b.getAttribute('data-rgw'); cur = cur === k ? 0 : k; draw(); var f = bb.querySelector('[data-rgw="' + k + '"]'); if (f) f.focus(); paint(); });
  [dt, tm, ia, iz].forEach(function (x) { if (x) x.addEventListener('change', paint); });
  function tr() { box.querySelectorAll('[data-ar]').forEach(function (x) { if (!x.dataset.en) x.dataset.en = x.textContent; x.textContent = AR() ? x.dataset.ar : x.dataset.en; }); }
  tr(); draw(); paint(); new MutationObserver(function () { tr(); draw(); paint(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
/*@/sec*/

/*@sec .pfin*/
/* Coming as a group? Finish together: staggered starts so everyone ends at the same time */
(function () {
  var box = document.querySelector('.pfin'); if (!box) return;
  var AR = function () { return document.documentElement.lang === 'ar'; };
  var ul = document.getElementById('pfinl'), add = document.getElementById('pfina'), ol = document.getElementById('pfint'), r = document.getElementById('pfinr'), tm = document.getElementById('tm'), MAX = 6;
  var SV = [].map.call(document.querySelectorAll('.svc'), function (e) { return e.dataset.s; }).filter(Boolean).filter(function (v, i, a) { return a.indexOf(v) === i; });
  var mins = function (s) { return (window.PHX_mins && +window.PHX_mins(s)) || 0; };
  var hm = function (v) { v = (v + 1440) % 1440; return ('0' + Math.floor(v / 60)).slice(-2) + ':' + ('0' + v % 60).slice(-2); };
  var toM = function (t) { var m = /(\d{1,2}):(\d{2})/.exec(t || ''); return m ? +m[1] * 60 + +m[2] : null; };
  var clean = function (x) { return x.replace(/[0-9٠-٩@+]/g, '').replace(/\s+/g, ' ').trim().slice(0, 24); };
  function row() {
    if (ul.children.length >= MAX) return;
    var li = document.createElement('li'), k = ul.children.length + 1;
    li.innerHTML = '<input type="text" maxlength="24" autocomplete="off" aria-label="' + (AR() ? 'الاسم الأول ' : 'First name ') + k + '" placeholder="' + (AR() ? 'الاسم الأول' : 'First name') + '"><select aria-label="' + (AR() ? 'الخدمة ' : 'Treatment ') + k + '"><option value="">' + (AR() ? 'اختار الخدمة' : 'Choose a treatment') + '</option>' + SV.map(function (s) { return '<option>' + s.replace(/[<>&"]/g, '') + '</option>'; }).join('') + '</select><button type="button" data-fx aria-label="' + (AR() ? 'شيل ' : 'Remove ') + k + '">×</button>';
    ul.appendChild(li); add.disabled = ul.children.length >= MAX; return li;
  }
  function paint() {
    var P = [].map.call(ul.children, function (li) { var i = li.querySelector('input'), s = li.querySelector('select'); var c = clean(i.value); if (c !== i.value.trim()) i.value = c; return { n: c, s: s.value, m: mins(s.value) }; }).filter(function (p) { return p.s && p.m; });
    var t0 = toM(tm && tm.value), n = document.getElementById('nt'), line = '';
    P.forEach(function (p, i) { p.i = i; }); P.sort(function (a, b) { return b.m - a.m || a.i - b.i; });
    if (P.length >= 2) {
      var long = Math.max.apply(null, P.map(function (p) { return p.m; })), st = t0 == null ? null : t0, end = st == null ? null : st + long;
      ol.innerHTML = P.map(function (p, i) { var who = p.n || (AR() ? 'شخص ' : 'Person ') + (p.i + 1); return '<li dir="auto">' + who + ' · ' + p.s + ' (' + p.m + (AR() ? ' دقيقة' : ' min') + ')' + (end != null ? ' · ' + hm(end - p.m) + '–' + hm(end) : (AR() ? ' · تبدأ بعد ' + (long - p.m) + ' دقيقة' : ' · starts ' + (long - p.m) + ' min after the first')) + '</li>'; }).join('');
      ol.hidden = false;
      r.textContent = end != null ? (AR() ? 'كلكم تخلصون الساعة ' + hm(end) + '. المكان يأكد.' : 'You all finish at ' + hm(end) + '. The place confirms.') : (AR() ? 'اختار الوقت تحت عشان نطلع لكم وقت كل واحد.' : 'Choose a time below to see when each of you starts.');
      line = (AR() ? 'نخلص سوا' : 'Finish together') + (end != null ? ' (' + hm(end) + ')' : '') + ': ' + P.map(function (p, i) { return (p.n || (AR() ? 'شخص ' : 'Person ') + (p.i + 1)) + ' – ' + p.s + (end != null ? ' ' + hm(end - p.m) : ''); }).join(AR() ? '؛ ' : '; ');
    } else { ol.hidden = true; r.textContent = P.length === 1 ? (AR() ? 'زيد شخص ثاني على الأقل.' : 'Add at least one more person.') : ''; }
    if (n) { var ls = n.value.split('\n').filter(function (x) { return x && x.indexOf('Finish together') !== 0 && x.indexOf('نخلص سوا') !== 0; }); if (line) ls.push(line); n.value = ls.join('\n'); }
    window.PHX_finish = line;
  }
  add.addEventListener('click', function () { var li = row(); if (li) li.querySelector('input').focus(); paint(); });
  ul.addEventListener('click', function (e) { var b = e.target.closest('[data-fx]'); if (!b) return; b.closest('li').remove(); add.disabled = false; add.focus(); paint(); });
  ul.addEventListener('input', paint); ul.addEventListener('change', paint); if (tm) tm.addEventListener('change', paint);
  function tr() { box.querySelectorAll('[data-ar]').forEach(function (x) { if (!x.dataset.en) x.dataset.en = x.textContent; x.textContent = AR() ? x.dataset.ar : x.dataset.en; }); }
  row(); row(); tr(); paint(); new MutationObserver(function () { tr(); paint(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
/*@/sec*/

/*@sec .prte*/
/* Meet several in a row: back-to-back meetings from the chosen time */
(function () {
  var box = document.querySelector('.prte'); if (!box) return;
  var AR = function () { return document.documentElement.lang === 'ar'; };
  var MM = +box.getAttribute('data-mm') || 10, GAP = +box.getAttribute('data-gap') || 0, ol = document.getElementById('prtel'), r = document.getElementById('prter'), tm = document.getElementById('tm'), pick = [];
  var hm = function (v) { v = (v + 1440) % 1440; return ('0' + Math.floor(v / 60)).slice(-2) + ':' + ('0' + v % 60).slice(-2); };
  var toM = function (t) { var m = /(\d{1,2}):(\d{2})/.exec(t || ''); return m ? +m[1] * 60 + +m[2] : null; };
  function paint() {
    var t0 = toM(tm && tm.value), n = document.getElementById('nt'), line = '', rows = [];
    pick.forEach(function (b, i) { var nm = b.getAttribute('data-rtp'), c = b.getAttribute('data-rtc'), s = t0 == null ? null : t0 + i * (MM + GAP); rows.push({ nm: nm, c: c, s: s }); });
    ol.innerHTML = rows.map(function (x) { return '<li dir="auto">' + (x.s != null ? hm(x.s) + '–' + hm(x.s + MM) + ' · ' : '') + x.nm.replace(/[<>&]/g, '') + (x.c ? ' (' + x.c.replace(/[<>&]/g, '') + ')' : '') + '</li>'; }).join('');
    ol.hidden = !rows.length;
    if (rows.length) {
      var tot = rows.length * MM + (rows.length - 1) * GAP;
      r.textContent = t0 != null ? (AR() ? 'تخلص الساعة ' + hm(t0 + tot) + ' (' + tot + ' دقيقة). المكان يأكد كل موعد.' : 'You finish at ' + hm(t0 + tot) + ' (' + tot + ' min in all). The place confirms each meeting.') : (AR() ? 'اختار الوقت تحت عشان نرتب لك المواعيد ورا بعض.' : 'Choose a time below to line the meetings up back to back.');
      line = (AR() ? 'المقابلات: ' : 'Meetings: ') + rows.map(function (x) { return (x.s != null ? hm(x.s) + ' ' : '') + x.nm; }).join(AR() ? '؛ ' : '; ');
    } else r.textContent = '';
    if (n) { var P = ['Meetings: ', 'المقابلات: ']; var ls = n.value.split('\n').filter(function (x) { return x && x.indexOf(P[0]) !== 0 && x.indexOf(P[1]) !== 0; }); if (line) ls.push(line); n.value = ls.join('\n'); }
    window.PHX_route = line;
  }
  box.addEventListener('click', function (e) {
    var b = e.target.closest('[data-rtp]'); if (!b) return;
    var i = pick.indexOf(b); if (i >= 0) { pick.splice(i, 1); b.setAttribute('aria-pressed', 'false'); } else { pick.push(b); b.setAttribute('aria-pressed', 'true'); }
    paint();
  });
  if (tm) tm.addEventListener('change', paint);
  function tr() { box.querySelectorAll('[data-ar]').forEach(function (x) { if (!x.dataset.en) x.dataset.en = x.textContent; x.textContent = AR() ? x.dataset.ar : x.dataset.en; }); }
  tr(); paint(); new MutationObserver(function () { tr(); paint(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
/*@/sec*/


/* Taking a friend's place: a #take= link fills the day, time and service, and says so in the request */
(function () {
  var m = /#take=([^&]+)/.exec(location.hash); if (!m) return;
  var p; try { p = decodeURIComponent(m[1]).split('|'); } catch (e) { return; }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(p[0] || '')) return;
  var AR = document.documentElement.lang === 'ar', dt = document.getElementById('dt'), tm = document.getElementById('tm'), sv = document.getElementById('sv'), nt = document.getElementById('nt');
  setTimeout(function () {
    if (sv && p[2]) { [].some.call(sv.options, function (o) { if ((o.value || o.text) === p[2]) { sv.value = o.value; return true; } }); sv.dispatchEvent(new Event('change', { bubbles: true })); }
    if (dt) { dt.value = p[0]; dt.dispatchEvent(new Event('change', { bubbles: true })); }
    if (tm && /^\d{1,2}:\d{2}$/.test(p[1] || '')) { tm.value = p[1]; tm.dispatchEvent(new Event('change', { bubbles: true })); }
    var line = (AR ? 'آخذ مكان ربيعي: ' : 'Taking a friend’s place: ') + [p[2], p[0], p[1]].filter(Boolean).join(' ').replace(/[<>]/g, '');
    if (nt) { var ls = nt.value.split('\n').filter(function (x) { return x && x.indexOf('Taking a friend’s place: ') !== 0 && x.indexOf('آخذ مكان ربيعي: ') !== 0; }); ls.push(line); nt.value = ls.join('\n'); }
    var bk = document.getElementById('book'); if (bk) bk.scrollIntoView({ block: 'start' });
  }, 400);
})();

/*@sec .pdue*/
/* Is it due yet?: the owner's km / months rule against the customer's last service */
(function () {
  var box = document.querySelector('.pdue'); if (!box) return;
  var AR = function () { return document.documentElement.lang === 'ar'; };
  var KM = +box.getAttribute('data-km') || 0, MO = +box.getAttribute('data-mo') || 0, m = document.getElementById('pduem'), k0 = document.getElementById('pduek0'), k1 = document.getElementById('pduek1'), r = document.getElementById('pduer');
  var now = new Date(); if (m) m.max = now.getFullYear() + '-' + ('0' + (now.getMonth() + 1)).slice(-2);
  var fmtK = function (v) { return Math.round(v).toLocaleString('en-US') + (AR() ? ' كم' : ' km'); };
  var mon = function (d) { return d.toLocaleDateString(AR() ? 'ar-AE' : 'en-GB', { month: 'short', year: 'numeric', numberingSystem: 'latn' }); };
  function paint() {
    var n = document.getElementById('nt'), out = [], level = 0, line = '', parts = [];
    var lm = m && /^\d{4}-\d{2}$/.test(m.value) ? new Date(+m.value.slice(0, 4), +m.value.slice(5) - 1, 1) : null;
    if (MO && lm) {
      var due = new Date(lm); due.setMonth(due.getMonth() + MO);
      var left = (due.getFullYear() - now.getFullYear()) * 12 + due.getMonth() - now.getMonth();
      if (left <= 0) { level = Math.max(level, 2); out.push(AR() ? 'بالوقت: مستحقة من ' + mon(due) : 'By time: due since ' + mon(due)); }
      else { if (left <= 1) level = Math.max(level, 1); out.push(AR() ? 'بالوقت: باقي ' + (left === 1 ? 'شهر' : left === 2 ? 'شهرين' : left + ' شهور') + ' (' + mon(due) + ')' : 'By time: ' + left + ' month' + (left > 1 ? 's' : '') + ' left (' + mon(due) + ')'); }
      parts.push((AR() ? 'آخر خدمة ' : 'last service ') + mon(lm));
    }
    var a = k0 && k0.value !== '' ? +k0.value : null, b = k1 && k1.value !== '' ? +k1.value : null;
    if (KM && a != null && b != null && b >= a) {
      var kl = KM - (b - a);
      if (kl <= 0) { level = Math.max(level, 2); out.push(AR() ? 'بالعداد: تعديت بـ ' + fmtK(-kl) : 'By km: ' + fmtK(-kl) + ' over'); }
      else { if (kl <= KM * 0.1) level = Math.max(level, 1); out.push(AR() ? 'بالعداد: باقي ' + fmtK(kl) : 'By km: ' + fmtK(kl) + ' left'); }
      parts.push((AR() ? 'العداد ' : 'at ') + fmtK(a) + (AR() ? '، الحين ' : ', now ') + fmtK(b));
    } else if (KM && a != null && b != null && b < a) out.push(AR() ? 'العداد الحين أقل من وقت الخدمة، تأكد من الأرقام.' : 'Km now is lower than at the service. Please check the numbers.');
    if (out.length) {
      var head = level === 2 ? (AR() ? 'مستحقة الحين. ' : 'Due now. ') : level === 1 ? (AR() ? 'قريب. ' : 'Due soon. ') : (AR() ? 'مب مستحقة بعد. ' : 'Not due yet. ');
      r.textContent = head + out.join(' · ') + (AR() ? '. المكان يأكد.' : '. The place confirms.');
      r.classList.toggle('w', level > 0);
      if (parts.length) line = (AR() ? 'موعد الخدمة: ' : 'Service check: ') + head.trim().replace(/\.$/, '') + ' (' + parts.join(AR() ? '؛ ' : '; ') + ')';
    } else { r.textContent = ''; r.classList.remove('w'); }
    if (n) { var P = ['Service check: ', 'موعد الخدمة: ']; var ls = n.value.split('\n').filter(function (x) { return x && x.indexOf(P[0]) !== 0 && x.indexOf(P[1]) !== 0; }); if (line) ls.push(line); n.value = ls.join('\n'); }
    window.PHX_due = line;
  }
  box.addEventListener('input', paint); box.addEventListener('change', paint);
  function tr() { box.querySelectorAll('[data-ar]').forEach(function (x) { if (!x.dataset.en) x.dataset.en = x.textContent; x.textContent = AR() ? x.dataset.ar : x.dataset.en; }); }
  tr(); paint(); new MutationObserver(function () { tr(); paint(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
/*@/sec*/

/* Partner link: a request that came through a partner's link says who sent it */
(function () {
  var m = /[#~]via=([^~&]+)/.exec(location.hash || ''); if (!m) return;
  var who = ''; try { who = decodeURIComponent(m[1]); } catch (e) { return; }
  who = who.replace(/[0-9٠-٩@+#~&<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, 40); if (!who) return;
  var AR = function () { return document.documentElement.lang === 'ar'; };
  var n = document.getElementById('nt'), f = n && n.closest('form');
  var tag = document.createElement('p'); tag.className = 'pvia'; tag.setAttribute('dir', 'auto');
  tag.style.cssText = 'margin:0 0 10px;padding:8px 12px;border-radius:10px;background:#FFF4E5;color:#7A3E00;font-size:15px';
  if (f) f.insertBefore(tag, f.firstChild);
  function paint() {
    tag.textContent = (AR() ? 'وصلت عن طريق: ' : 'You came through: ') + who;
    if (!n) return; var P = ['Sent by partner: ', 'من طرف الشريك: '];
    var ls = n.value.split('\n').filter(function (x) { return x && x.indexOf(P[0]) !== 0 && x.indexOf(P[1]) !== 0; });
    ls.push((AR() ? P[1] : P[0]) + who); n.value = ls.join('\n');
  }
  paint(); new MutationObserver(paint).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();

/*@sec .prdy*/
/* Need it by a date?: last day to book from the owner's lead time */
(function () {
  var box = document.querySelector('.prdy'); if (!box) return;
  var AR = function () { return document.documentElement.lang === 'ar'; };
  var D = +box.getAttribute('data-days') || 0, inp = document.getElementById('prdyd'), r = document.getElementById('prdyr'), dt = document.getElementById('dt');
  var iso = function (d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); };
  var today = new Date(); today.setHours(0, 0, 0, 0); if (inp) inp.min = iso(today);
  var fmt = function (d) { return d.toLocaleDateString(AR() ? 'ar-AE' : 'en-GB', { weekday: 'short', day: 'numeric', month: 'short', numberingSystem: 'latn' }); };
  function paint() {
    var n = document.getElementById('nt'), line = '';
    if (inp && /^\d{4}-\d{2}-\d{2}$/.test(inp.value)) {
      var need = new Date(inp.value + 'T00:00:00'), last = new Date(need); last.setDate(last.getDate() - D);
      var msg, warn = false;
      if (last < today) { warn = true; msg = AR() ? 'الوقت ضيق: آخر يوم كان ' + fmt(last) + '. احجز أقرب موعد واكتب لهم، يمكن يقدرون.' : 'Time is short: the last day was ' + fmt(last) + '. Book the earliest time and tell them; they may still manage.'; }
      else { msg = AR() ? 'احجز قبل أو يوم ' + fmt(last) + '.' : 'Book on or before ' + fmt(last) + '.'; }
      if (dt && dt.value && !warn) { var pk = new Date(dt.value + 'T00:00:00'); if (pk > last) { warn = true; msg += AR() ? ' اليوم اللي اخترته بعده، اختار يوم أبكر.' : ' The day you picked is after that; please pick an earlier day.'; } else msg += AR() ? ' اليوم اللي اخترته يمشي.' : ' The day you picked works.'; }
      r.textContent = msg; r.classList.toggle('w', warn);
      line = (AR() ? 'أحتاجها قبل: ' : 'Needed by: ') + fmt(need) + (AR() ? ' (آخر يوم للحجز ' : ' (last day to book ') + fmt(last) + ')';
    } else { r.textContent = ''; r.classList.remove('w'); }
    if (n) { var P = ['Needed by: ', 'أحتاجها قبل: ']; var ls = n.value.split('\n').filter(function (x) { return x && x.indexOf(P[0]) !== 0 && x.indexOf(P[1]) !== 0; }); if (line) ls.push(line); n.value = ls.join('\n'); }
  }
  if (inp) { inp.addEventListener('input', paint); inp.addEventListener('change', paint); }
  if (dt) dt.addEventListener('change', paint);
  function tr() { box.querySelectorAll('[data-ar]').forEach(function (x) { if (!x.dataset.en) x.dataset.en = x.textContent; x.textContent = AR() ? x.dataset.ar : x.dataset.en; }); }
  tr(); paint(); new MutationObserver(function () { tr(); paint(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
/*@/sec*/

/*@sec .psdy*/
/* Kept free for today: same-day times the owner holds back, opening at their time */
(function () {
  var box = document.querySelector('.psdy'); if (!box) return;
  var AR = function () { return document.documentElement.lang === 'ar'; };
  var O = +box.getAttribute('data-open'), C = box.getAttribute('data-close') === '' ? null : +box.getAttribute('data-close');
  var btn = document.getElementById('psdyb'), r = document.getElementById('psdyr'), asked = '';
  var hm = function (m) { return ('0' + Math.floor(m / 60)).slice(-2) + ':' + ('0' + m % 60).slice(-2); };
  var iso = function (d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); };
  function paint() {
    var now = new Date(), m = now.getHours() * 60 + now.getMinutes(), n = document.getElementById('nt');
    var before = m < O, after = C != null && m >= C;
    btn.disabled = before || after;
    if (asked) r.textContent = AR() ? 'طلبت وحدة من مواعيد اليوم. بيردون عليك بأقرب وقت فاضي.' : 'You asked for one of today’s kept times. They will reply with the nearest free one.';
    else if (before) r.textContent = AR() ? 'مواعيد اليوم تفتح الساعة ' + hm(O) + '.' : 'Today’s kept times open at ' + hm(O) + '.';
    else if (after) r.textContent = AR() ? 'مواعيد اليوم خلصت الساعة ' + hm(C) + '. جرب باجر من الساعة ' + hm(O) + '.' : 'Today’s kept times ended at ' + hm(C) + '. Try tomorrow from ' + hm(O) + '.';
    else r.textContent = AR() ? 'مفتوحة الحين' + (C != null ? ' لين ' + hm(C) : '') + '.' : 'Open now' + (C != null ? ' until ' + hm(C) : '') + '.';
    if (n) { var P = ['Same-day kept time: ', 'موعد اليوم المحجوز: ']; var ls = n.value.split('\n').filter(function (x) { return x && x.indexOf(P[0]) !== 0 && x.indexOf(P[1]) !== 0; }); if (asked) ls.push((AR() ? P[1] + 'اليوم (طلبته الساعة ' : P[0] + 'today (asked at ') + asked + ')'); n.value = ls.join('\n'); }
  }
  btn.addEventListener('click', function () {
    if (btn.disabled) return; var now = new Date(); asked = hm(now.getHours() * 60 + now.getMinutes());
    var dt = document.getElementById('dt'); if (dt) { dt.value = iso(now); dt.dispatchEvent(new Event('change', { bubbles: true })); }
    btn.setAttribute('aria-pressed', 'true'); paint();
  });
  function tr() { box.querySelectorAll('[data-ar]').forEach(function (x) { if (!x.dataset.en) x.dataset.en = x.textContent; x.textContent = AR() ? x.dataset.ar : x.dataset.en; }); }
  tr(); paint(); setInterval(paint, 60000); new MutationObserver(function () { tr(); paint(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
/*@/sec*/

/*@sec .pflx*/
/* Any of these days work for me: up to 5 other days in the next 2 weeks, plus part of the day */
(function () {
  var box = document.querySelector('.pflx'); if (!box) return;
  var AR = function () { return document.documentElement.lang === 'ar'; };
  var g = document.getElementById('pflxd'), r = document.getElementById('pflxr'), dt = document.getElementById('dt'), picks = [], part = 'any', MAX = 5;
  var iso = function (d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); };
  var fmt = function (s) { var d = new Date(s + 'T00:00:00'); return d.toLocaleDateString(AR() ? 'ar-AE' : 'en-GB', { weekday: 'short', day: 'numeric', month: 'short', numberingSystem: 'latn' }); };
  var PN = { any: ['any time', 'أي وقت'], m: ['mornings', 'الصبح'], a: ['afternoons', 'العصر'], e: ['evenings', 'المسا'] };
  function draw() {
    var t = new Date(); t.setHours(0, 0, 0, 0); var main = dt && dt.value, h = '';
    picks = picks.filter(function (p) { return p !== main; });
    for (var i = 0; i < 14; i++) { var d = new Date(t); d.setDate(t.getDate() + i); var k = iso(d), on = picks.indexOf(k) > -1, dis = k === main || (!on && picks.length >= MAX);
      h += '<button type="button" data-fld="' + k + '" aria-pressed="' + on + '"' + (dis ? ' disabled' : '') + '>' + fmt(k) + '</button>'; }
    g.innerHTML = h; g.setAttribute('aria-label', AR() ? 'أيام ثانية' : 'Other days');
  }
  function paint() {
    var n = document.getElementById('nt'), line = '';
    if (picks.length) {
      var ds = picks.slice().sort().map(fmt).join(AR() ? '؛ ' : '; ');
      line = (AR() ? 'بعد يناسبني: ' : 'Also fine for me: ') + ds + ' (' + PN[part][AR() ? 1 : 0] + ')';
      r.textContent = (AR() ? 'اخترت ' + picks.length + ' من ' + MAX + '. ' : 'You picked ' + picks.length + ' of ' + MAX + '. ') + (AR() ? 'المكان يختار الأنسب.' : 'The place picks what fits best.');
    } else r.textContent = '';
    if (n) { var P = ['Also fine for me: ', 'بعد يناسبني: ']; var ls = n.value.split('\n').filter(function (x) { return x && x.indexOf(P[0]) !== 0 && x.indexOf(P[1]) !== 0; }); if (line) ls.push(line); n.value = ls.join('\n'); }
  }
  box.addEventListener('click', function (e) {
    var b = e.target.closest('[data-fld]');
    if (b && !b.disabled) { var k = b.getAttribute('data-fld'), i = picks.indexOf(k); if (i > -1) picks.splice(i, 1); else if (picks.length < MAX) picks.push(k); draw(); paint(); var f = g.querySelector('[data-fld="' + k + '"]'); if (f) f.focus(); return; }
    var p = e.target.closest('[data-flp]');
    if (p) { part = p.getAttribute('data-flp'); box.querySelectorAll('[data-flp]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === p)); }); paint(); }
  });
  if (dt) dt.addEventListener('change', function () { draw(); paint(); });
  function tr() { box.querySelectorAll('[data-ar]').forEach(function (x) { if (!x.dataset.en) x.dataset.en = x.textContent; x.textContent = AR() ? x.dataset.ar : x.dataset.en; }); var q = box.querySelector('.pflxp'); if (q) q.setAttribute('aria-label', AR() ? 'وقت اليوم' : 'Part of the day'); }
  tr(); draw(); paint(); new MutationObserver(function () { tr(); draw(); paint(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
/*@/sec*/

/*@sec .pdec*/
/* Coming in early to decorate?: set-up time before, clear-out after, around the booked time */
(function () {
  var box = document.querySelector('.pdec'); if (!box) return;
  var AR = function () { return document.documentElement.lang === 'ar'; };
  var POST = +box.getAttribute('data-post') || 0, pick = 0, r = document.getElementById('pdecr');
  var hm = function (m) { m = ((m % 1440) + 1440) % 1440; return ('0' + Math.floor(m / 60)).slice(-2) + ':' + ('0' + m % 60).slice(-2); };
  var dur = function (v) { return v % 60 ? (AR() ? v + ' دقيقة' : v + ' min') : (AR() ? (v === 60 ? 'ساعة' : v === 120 ? 'ساعتين' : v / 60 + ' ساعات') : v / 60 + (v === 60 ? ' hour' : ' hours')); };
  function paint() {
    var n = document.getElementById('nt'), tm = document.getElementById('tm'), sv = document.getElementById('sv'), line = '';
    box.querySelectorAll('[data-dcm]').forEach(function (b) { var v = +b.getAttribute('data-dcm'); if (v) b.textContent = dur(v); });
    var t = tm && /^\d{1,2}:\d{2}$/.test(tm.value) ? tm.value.split(':') : null;
    if (pick) {
      if (t) {
        var st = +t[0] * 60 + +t[1], mins = (window.PHX_mins && sv ? +window.PHX_mins(sv.value) : 0) || 0, end = mins ? st + mins : null;
        r.textContent = (AR() ? 'تدخل من الساعة ' : 'You can come in from ') + hm(st - pick) + (AR() ? '، والموعد يبدا ' : ', your booking starts at ') + hm(st) + (end != null ? (AR() ? ' ويخلص ' : ' and ends at ') + hm(end) : '') + (POST && end != null ? (AR() ? '، وتطلع قبل ' : ', clear out by ') + hm(end + POST) : '') + '.';
        line = (AR() ? 'دخول مبكر للتجهيز: ' : 'Early set-up: ') + dur(pick) + (AR() ? ' قبل (من ' : ' before (from ') + hm(st - pick) + ')';
      } else {
        r.textContent = AR() ? 'اختار الوقت تحت عشان نبين لك متى تدخل.' : 'Choose a time below to see when you can come in.';
        line = (AR() ? 'دخول مبكر للتجهيز: ' : 'Early set-up: ') + dur(pick) + (AR() ? ' قبل' : ' before');
      }
    } else r.textContent = '';
    if (n) { var P = ['Early set-up: ', 'دخول مبكر للتجهيز: ']; var ls = n.value.split('\n').filter(function (x) { return x && x.indexOf(P[0]) !== 0 && x.indexOf(P[1]) !== 0; }); if (line) ls.push(line); n.value = ls.join('\n'); }
  }
  box.addEventListener('click', function (e) { var b = e.target.closest('[data-dcm]'); if (!b) return; pick = +b.getAttribute('data-dcm'); box.querySelectorAll('[data-dcm]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); paint(); });
  ['tm', 'sv', 'dt'].forEach(function (id) { var el = document.getElementById(id); if (el) el.addEventListener('change', paint); });
  function tr() { box.querySelectorAll('[data-ar]').forEach(function (x) { if (!x.dataset.en) x.dataset.en = x.textContent; x.textContent = AR() ? x.dataset.ar : x.dataset.en; }); var g = box.querySelector('.pflxp'); if (g) g.setAttribute('aria-label', AR() ? 'كم قبل' : 'How early'); }
  tr(); paint(); new MutationObserver(function () { tr(); paint(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
/*@/sec*/

/*@sec .pspl*/
/* Splitting it with friends?: the owner's own price shared by the group (nothing is paid here) */
(function () {
  var box = document.querySelector('.pspl'); if (!box) return;
  var AR = function () { return document.documentElement.lang === 'ar'; };
  var AMT = +box.getAttribute('data-amt'), CUR = box.getAttribute('data-cur'), MX = +box.getAttribute('data-max') || 12, sel = document.getElementById('psplc'), r = document.getElementById('psplr');
  var money = function (v) { var s = (Math.ceil(v * 100) / 100).toLocaleString('en-US', { maximumFractionDigits: 2 }); return /^[$€£]$/.test(CUR) ? CUR + s : /[\u0621-\u064a]/.test(CUR) ? s + ' ' + CUR : CUR + ' ' + s; };
  function opts() { var v = sel.value || '1', h = '<option value="1">' + (AR() ? 'ما بنتقاسم' : 'Not splitting') + '</option>'; for (var i = 2; i <= MX; i++) h += '<option value="' + i + '">' + i + (AR() ? ' أشخاص' : ' people') + '</option>'; sel.innerHTML = h; sel.value = v; }
  function paint() {
    var k = +sel.value || 1, n = document.getElementById('nt'), line = '';
    if (k > 1) {
      r.textContent = (AR() ? 'كل واحد تقريباً ' : 'About ') + money(AMT / k) + (AR() ? ' من ' : ' each, of ') + money(AMT) + (AR() ? '. الدفع مع المكان.' : '. You pay the place as they ask.');
      line = (AR() ? 'بنتقاسمها: ' : 'Splitting: ') + k + (AR() ? ' أشخاص، تقريباً ' : ' people, about ') + money(AMT / k) + (AR() ? ' للواحد' : ' each');
    } else r.textContent = '';
    if (n) { var P = ['Splitting: ', 'بنتقاسمها: ']; var ls = n.value.split('\n').filter(function (x) { return x && x.indexOf(P[0]) !== 0 && x.indexOf(P[1]) !== 0; }); if (line) ls.push(line); n.value = ls.join('\n'); }
  }
  sel.addEventListener('change', paint);
  function tr() { box.querySelectorAll('[data-ar]').forEach(function (x) { if (!x.dataset.en) x.dataset.en = x.textContent; x.textContent = AR() ? x.dataset.ar : x.dataset.en; }); }
  tr(); opts(); paint(); new MutationObserver(function () { tr(); opts(); paint(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
/*@/sec*/

/*@sec .phln*/
/* Your hair length: the owner's extra time per length, added to the chosen service */
(function () {
  var box = document.querySelector('.phln'); if (!box) return;
  var AR = function () { return document.documentElement.lang === 'ar'; };
  var r = document.getElementById('phlnr'), cur = null;
  var dur = function (m) { var h = Math.floor(m / 60), mi = m % 60; return AR() ? (h ? (h === 1 ? 'ساعة' : h === 2 ? 'ساعتين' : h + ' ساعات') : '') + (h && mi ? ' و' : '') + (mi ? mi + ' دقيقة' : '') : (h ? h + ' h' : '') + (h && mi ? ' ' : '') + (mi ? mi + ' min' : ''); };
  function paint() {
    var n = document.getElementById('nt'), sv = document.getElementById('sv'), line = '';
    if (cur) {
      var add = +cur.getAttribute('data-add') || 0, base = (window.PHX_mins && sv ? +window.PHX_mins(sv.value) : 0) || 0, nm = cur.querySelector('b').textContent, w = (cur.querySelector('small') || {}).textContent || '';
      r.textContent = base ? (AR() ? 'موعدك تقريباً ' : 'Your visit takes about ') + dur(base + add) + (add ? (AR() ? ' (مع ' + dur(add) + ' زيادة).' : ' (with ' + dur(add) + ' extra).') : '.') + (AR() ? ' المكان يأكد.' : ' The place confirms.') : (AR() ? 'اختار الخدمة تحت عشان نبين لك كم تاخذ.' : 'Choose a service below to see about how long it takes.');
      line = (AR() ? 'طول الشعر: ' : 'Hair length: ') + nm + (w ? ' (' + w + ')' : '') + (base ? (AR() ? ' — تقريباً ' : ' — about ') + dur(base + add) + (AR() ? ' بالكامل' : ' in total') : '');
    } else r.textContent = '';
    if (n) { var P = ['Hair length: ', 'طول الشعر: ']; var ls = n.value.split('\n').filter(function (x) { return x && x.indexOf(P[0]) !== 0 && x.indexOf(P[1]) !== 0; }); if (line) ls.push(line); n.value = ls.join('\n'); }
  }
  box.addEventListener('click', function (e) { var b = e.target.closest('[data-hl]'); if (!b) return; cur = b; box.querySelectorAll('[data-hl]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); paint(); });
  var sv = document.getElementById('sv'); if (sv) sv.addEventListener('change', paint);
  var g = box.querySelector('.pflxp');
  function tr() { if (g) g.setAttribute('aria-label', AR() ? 'طول الشعر' : 'Hair length'); }
  tr(); paint(); new MutationObserver(function () { tr(); paint(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
/*@/sec*/

/*@sec .pprom*/
/* Our promise: "within 7 days" becomes a real date from the customer's chosen day */
(function () {
  var ul = document.querySelector('.pprom'); if (!ul) return;
  var AR = function () { return document.documentElement.lang === 'ar'; };
  var RX = /(?:within|up to|for|خلال|لين|لمدة)\s*(\d{1,3}|يومين|أسبوعين|اسبوعين)\s*(days?|weeks?|أيام|ايام|يوم|أسابيع|اسابيع|أسبوع|اسبوع)?/i;
  var items = [].map.call(ul.children, function (li) {
    var t = li.textContent.replace(/[٠-٩]/g, function (c) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(c); }), m = RX.exec(t); if (!m) return null;
    var n = /يومين/.test(m[1]) ? 2 : /سبوعين/.test(m[1]) ? 14 : +m[1]; if (!n) return null;
    if (m[2] && /week|سبوع|سابيع/i.test(m[2])) n *= 7; else if (!m[2] && !/يومين|سبوعين/.test(m[1])) return null;
    return { li: li, days: n, name: (li.querySelector('b') || li).textContent };
  }).filter(Boolean);
  if (!items.length) return;
  var fmt = function (d) { return d.toLocaleDateString(AR() ? 'ar-AE' : 'en-GB', { weekday: 'short', day: 'numeric', month: 'short', numberingSystem: 'latn' }); };
  function paint() {
    var dt = document.getElementById('dt'), v = dt && /^\d{4}-\d{2}-\d{2}$/.test(dt.value) ? new Date(dt.value + 'T00:00:00') : null;
    items.forEach(function (it) {
      var s = it.li.querySelector('.pprd'); if (!s) { s = document.createElement('small'); s.className = 'pprd'; s.style.cssText = 'display:block;margin-top:4px;font-weight:600'; it.li.appendChild(s); }
      if (v) { var e = new Date(v); e.setDate(e.getDate() + it.days); s.textContent = (AR() ? 'حق موعدك: لين ' : 'For your booking: until ') + fmt(e); } else s.textContent = '';
    });
  }
  var dt = document.getElementById('dt'); if (dt) dt.addEventListener('change', paint);
  paint(); new MutationObserver(paint).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
/*@/sec*/

/*@sec .pmat*/
/* Who suits you best?: the owner's own need → team members, picked by the customer */
(function () {
  var box = document.querySelector('.pmat'); if (!box) return;
  var AR = function () { return document.documentElement.lang === 'ar'; };
  var r = document.getElementById('pmatr'), cur = null;
  function paint() {
    var n = document.getElementById('nt'), line = '';
    if (cur) {
      var need = cur.textContent, who = cur.getAttribute('data-who');
      var offs = [].map.call(document.querySelectorAll('.pteam .poff b'), function (b) { return b.textContent.trim(); }).filter(function (nm) { return nm && who.indexOf(nm) >= 0; });
      var dn = offs.length ? new Date(document.getElementById('dt').value + 'T12:00:00').toLocaleDateString(AR() ? 'ar-AE' : 'en-GB', { weekday: 'long' }) : '';
      r.textContent = (AR() ? 'الأنسب لك: ' : 'Best for you: ') + who + (AR() ? '. المكان يأكد منو يكون موجود.' : '. The place confirms who is free.') + (offs.length ? (AR() ? ' ' + offs.join('، ') + ' مب موجود يوم ' + dn + '.' : ' ' + offs.join(', ') + (offs.length > 1 ? ' are' : ' is') + ' off on ' + dn + '.') : '');
      line = (AR() ? 'أحتاج: ' : 'I need: ') + need + (AR() ? ' (الأنسب: ' : ' (best matched: ') + who + ')';
    } else r.textContent = '';
    if (n) { var P = ['I need: ', 'أحتاج: ']; var ls = n.value.split('\n').filter(function (x) { return x && x.indexOf(P[0]) !== 0 && x.indexOf(P[1]) !== 0; }); if (line) ls.push(line); n.value = ls.join('\n'); }
  }
  box.addEventListener('click', function (e) { var b = e.target.closest('[data-mt]'); if (!b) return; cur = cur === b ? null : b; box.querySelectorAll('[data-mt]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === cur)); }); paint(); });
  var g = box.querySelector('.pflxp'), dtm = document.getElementById('dt'); if (dtm) dtm.addEventListener('change', function () { setTimeout(paint, 0); });
  function tr() { if (g) g.setAttribute('aria-label', AR() ? 'شو تحتاج' : 'What you need'); }
  tr(); paint(); new MutationObserver(function () { tr(); paint(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
/*@/sec*/

/*@sec .pdiet*/
/* Ask the kitchen first: the guest's needs and their own allergy question go to the place on WhatsApp before they book */
(function () {
  var box = document.querySelector('.pdiet'), C = window.PHXB || {}; if (!box || !C.phone) return;
  var AR = function () { return document.documentElement.lang === 'ar'; }, X = function (e, a) { return AR() ? a : e; };
  var w = document.createElement('details'); w.className = 'pdask';
  w.innerHTML = '<summary></summary><label><span></span><textarea id="pdaskq" rows="2" maxlength="300"></textarea></label><button type="button" class="poc" id="pdaskb"></button><p class="pcbr" id="pdaskr" aria-live="polite"></p>';
  var own = box.parentNode.querySelector('.pownh'); (own || box).insertAdjacentElement('afterend', w);
  var st = document.createElement('style'); st.textContent = '.pdask{margin:10px 0 0}.pdask summary{min-height:44px;display:flex;align-items:center;cursor:pointer;font-weight:600}.pdask label{display:grid;gap:6px;margin:6px 0 8px;font-size:15px}.pdask textarea{border:1px solid var(--line,#E6D9C6);border-radius:10px;padding:8px 10px;font:inherit;min-height:60px;resize:vertical}.pdask #pdaskb{min-height:44px}'; document.head.appendChild(st);
  var q = w.querySelector('#pdaskq'), b = w.querySelector('#pdaskb'), r = w.querySelector('#pdaskr');
  function tr() { w.querySelector('summary').textContent = X('Ask the kitchen first', 'اسأل المطبخ قبل'); w.querySelector('label span').textContent = X('Your allergy or question', 'الحساسية أو سؤالك'); b.textContent = X('Send my question on WhatsApp', 'أرسل سؤالي على واتساب'); }
  b.addEventListener('click', function () {
    var need = [].map.call(document.querySelectorAll('[data-diet]'), function (i) { var v = parseInt(i.value, 10) || 0; return v ? v + ' ' + i.getAttribute('data-diet') : ''; }).filter(Boolean);
    var t = q.value.trim().replace(/[٠-٩۰-۹]/g, function (c) { var k = '٠١٢٣٤٥٦٧٨٩'.indexOf(c); return k >= 0 ? k : '۰۱۲۳۴۵۶۷۸۹'.indexOf(c); }).replace(/(?:\d[\s\-.]?){6,}/g, '…');
    if (!need.length && !t) { r.className = 'pcbr w'; r.textContent = X('Pick a need above or write your question first.', 'اختار حاجة فوق أو اكتب سؤالك أول.'); q.focus(); return; }
    var dt = document.getElementById('dt'), d = dt && dt.value ? new Date(dt.value + 'T12:00:00').toLocaleDateString(AR() ? 'ar-AE' : 'en-GB', { weekday: 'short', day: 'numeric', month: 'short', numberingSystem: 'latn' }) : '';
    var m = X('Hello ' + (C.name || '') + ', before I book' + (d ? ' for ' + d : '') + ', a question for the kitchen.' + (need.length ? ' We are: ' + need.join(', ') + '.' : '') + (t ? ' ' + t : '') + ' Can you look after this? Thank you.',
      'هلا ' + (C.name || '') + '، قبل لا أحجز' + (d ? ' يوم ' + d : '') + '، عندي سؤال حق المطبخ.' + (need.length ? ' عندنا: ' + need.join('، ') + '.' : '') + (t ? ' ' + t : '') + ' تقدرون تتكفلون فيها؟ مشكورين.');
    window.open('https://wa.me/' + C.phone + '?text=' + (window.PHX_encW || encodeURIComponent)(m), '_blank');
    r.className = 'pcbr'; r.textContent = X('WhatsApp opened with your question. Their answer comes from them, not from this page.', 'انفتح واتساب ويا سؤالك. الرد منهم هم، مب من هالصفحة.');
  });
  tr(); new MutationObserver(tr).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
/*@/sec*/

/*@sec .pteam*/
/* Someone is off that day: "off Fridays" in the owner's own team line marks that person on the chosen day */
(function () {
  var g = document.querySelector('.pteam'); if (!g) return;
  var AR = function () { return document.documentElement.lang === 'ar'; };
  var DAYS = [['sun', 'الأحد|الاحد'], ['mon', 'الاثنين|الإثنين|الأثنين'], ['tue', 'الثلاثاء'], ['wed', 'الأربعاء|الاربعاء'], ['thu', 'الخميس'], ['fri', 'الجمعة|الجمعه'], ['sat', 'السبت']];
  var people = [].filter.call(g.querySelectorAll('[data-team]'), function (b) { return !b.classList.contains('ptany'); }).map(function (b) {
    var t = (b.querySelector('span') || {}).textContent || '', m = /(?:\boff\b|\bnot in\b|\baway\b|إجازة|اجازة|مب موجود|ما يداوم|ما تداوم)([^.;،؛]*)/i.exec(t), off = [];
    if (m) DAYS.forEach(function (d, i) { if (new RegExp('\\b' + d[0] + '[a-z]*', 'i').test(m[1]) || new RegExp(d[1]).test(m[1])) off.push(i); });
    return { b: b, off: off, name: (b.querySelector('b') || b).textContent };
  }).filter(function (p) { return p.off.length; });
  if (!people.length) return;
  var r = document.createElement('p'); r.className = 'pcbr w'; r.setAttribute('aria-live', 'polite'); g.insertAdjacentElement('afterend', r);
  var st = document.createElement('style'); st.textContent = '.pteam .pwh.poff{border-style:dashed}.pteam .pwh .poffb{font-weight:600;font-size:13px;color:#8a4a12}'; document.head.appendChild(st);
  function paint() {
    var dt = document.getElementById('dt'), d = dt && /^\d{4}-\d{2}-\d{2}$/.test(dt.value) ? new Date(dt.value + 'T12:00:00') : null, wd = d ? d.getDay() : -1, warn = [];
    var dn = d ? d.toLocaleDateString(AR() ? 'ar-AE' : 'en-GB', { weekday: 'long' }) : '';
    people.forEach(function (p) {
      var on = wd >= 0 && p.off.indexOf(wd) >= 0, s = p.b.querySelector('.poffb');
      p.b.classList.toggle('poff', on);
      if (on) { if (!s) { s = document.createElement('small'); s.className = 'poffb'; p.b.insertBefore(s, p.b.querySelector('i')); } s.textContent = AR() ? 'مب موجود يوم ' + dn : 'Off on ' + dn; if (p.b.getAttribute('aria-pressed') === 'true') warn.push(p.name); }
      else if (s) s.remove();
    });
    r.textContent = warn.length ? (AR() ? warn.join('، ') + ' مب موجود يوم ' + dn + '. اختار يوم ثاني أو حد ثاني.' : warn.join(', ') + ' is off on ' + dn + '. Pick another day or someone else.') : '';
  }
  var dt = document.getElementById('dt'); if (dt) dt.addEventListener('change', paint);
  g.addEventListener('click', function () { setTimeout(paint, 0); });
  paint(); new MutationObserver(paint).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
/*@/sec*/

/*@sec .pcrs*/
/* Courses: ask for a place, or join the waiting list when the owner wrote "full" */
(function () {
  var box = document.querySelector('.pcrs'); if (!box) return;
  var AR = function () { return document.documentElement.lang === 'ar'; }, r = document.getElementById('pcrsr');
  var bs = [].slice.call(box.querySelectorAll('[data-crs]')), P = ['Course: ', 'الدورة: ', 'Waiting list for: ', 'قائمة الانتظار حق: '];
  function paint() {
    var on = bs.filter(function (b) { return b.getAttribute('aria-pressed') === 'true'; }), ask = [], wl = [];
    bs.forEach(function (b) { var p = b.getAttribute('aria-pressed') === 'true', f = b.getAttribute('data-full') === '1';
      b.textContent = f ? (p ? (AR() ? '✓ في قائمة الانتظار' : '✓ On the waiting list') : (AR() ? 'مليانة – انضم لقائمة الانتظار' : 'Full – join the waiting list')) : (p ? (AR() ? '✓ طلبت مكان' : '✓ Place asked for') : (AR() ? 'اطلب مكان' : 'Ask for a place'));
      if (p) (f ? wl : ask).push(b.getAttribute('data-crs')); });
    r.textContent = on.length ? (wl.length ? (AR() ? 'لو فضى مكان، يخبرونك. ' : 'If a place frees up, they tell you. ') : '') + (AR() ? 'المكان يأكد المقاعد والمواعيد.' : 'The place confirms seats and dates.') : '';
    var n = document.getElementById('nt'); if (!n) return;
    var ls = n.value.split('\n').filter(function (x) { return x && !P.some(function (q) { return x.indexOf(q) === 0; }); });
    if (ask.length) ls.push((AR() ? P[1] : P[0]) + ask.join(AR() ? '، ' : ', '));
    if (wl.length) ls.push((AR() ? P[3] : P[2]) + wl.join(AR() ? '، ' : ', ') + (AR() ? ' (مليانة)' : ' (full)'));
    n.value = ls.join('\n');
  }
  /* "starts 10 Jan" in the owner's line: how many days until it starts, or that it has started */
  var MO = { jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11, 'يناير': 0, 'فبراير': 1, 'مارس': 2, 'أبريل': 3, 'ابريل': 3, 'مايو': 4, 'يونيو': 5, 'يوليو': 6, 'أغسطس': 7, 'اغسطس': 7, 'سبتمبر': 8, 'أكتوبر': 9, 'اكتوبر': 9, 'نوفمبر': 10, 'ديسمبر': 11 };
  function startOf(t) {
    t = t.replace(/[٠-٩]/g, function (c) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(c); });
    var m = /(?:starts?|from|begins?|يبدأ|تبدأ|يبدا|تبدا|من)\s*(?:on\s*)?(\d{1,2})\s*([A-Za-z]{3,}|[\u0621-\u064a]{3,})/i.exec(t), k, d;
    if (m) { k = MO[m[2].slice(0, 3).toLowerCase()]; if (k == null) k = MO[m[2]]; if (k == null) return null; d = new Date(new Date().getFullYear(), k, +m[1]); }
    else { m = /(?:starts?|from|begins?|يبدأ|تبدأ|يبدا|تبدا|من)\s*(\d{4})-(\d{2})-(\d{2})/i.exec(t); if (!m) return null; d = new Date(+m[1], +m[2] - 1, +m[3]); }
    var now = new Date(); now.setHours(0, 0, 0, 0); if (!m[1] || isNaN(d)) return null;
    if (m.length === 3 && d < now && now - d > 180 * 864e5) d.setFullYear(d.getFullYear() + 1);
    return Math.round((d - now) / 864e5);
  }
  bs.forEach(function (b) { var c = b.closest('.card'), n = startOf(c ? c.textContent : ''); if (n == null) return; var s = document.createElement('small'); s.className = 'pcrsd'; s.style.cssText = 'display:block;margin-top:6px;font-weight:600'; s.setAttribute('data-n', n); b.parentNode.insertBefore(s, b); });
  function days() { box.querySelectorAll('.pcrsd').forEach(function (s) { var n = +s.getAttribute('data-n'); s.textContent = n > 1 ? (AR() ? 'يبدأ بعد ' + (n === 2 ? 'يومين' : n + (n <= 10 ? ' أيام' : ' يوم')) : 'Starts in ' + n + ' days') : n === 1 ? (AR() ? 'يبدأ باكر' : 'Starts tomorrow') : n === 0 ? (AR() ? 'يبدأ اليوم' : 'Starts today') : (AR() ? 'بدأ – اسأل لو تقدر تلحق' : 'Already started – ask if you can still join'); }); }
  days(); new MutationObserver(days).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  box.addEventListener('click', function (e) { var b = e.target.closest('[data-crs]'); if (!b) return; b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true')); paint(); });
  paint(); new MutationObserver(paint).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
/*@/sec*/

/*@sec .pgbench*/
/* The reserves: a full game can still be joined as a reserve, first in line if a spot frees up */
(function () {
  if (!document.querySelector('.pgbench')) return;
  var AR = function () { return document.documentElement.lang === 'ar'; }, P = ['Reserve for: ', 'احتياط حق: '];
  function paint() {
    var all = [].filter.call(document.querySelectorAll('.pgbench'), function (b) { return b.getAttribute('aria-pressed') === 'true'; }), on = all.filter(function (b) { return !b.hasAttribute('data-vs'); }), vs = all.filter(function (b) { return b.hasAttribute('data-vs'); });
    document.querySelectorAll('.pgbench').forEach(function (b) { var p = b.getAttribute('aria-pressed') === 'true'; if (b.hasAttribute('data-vs')) { b.textContent = p ? (AR() ? '✓ فريقنا بيلعب ضدكم' : '✓ Our team will play you') : (AR() ? 'فريقنا بيلعب ضدكم' : 'Our team will play you'); return; } b.textContent = p ? (AR() ? '✓ أنت في الاحتياط' : '✓ On the reserves list') : (AR() ? 'مكتمل – انضم للاحتياط' : 'Full – join the reserves'); });
    var n = document.getElementById('nt'); if (!n) return;
    var V = ['Opponents for: ', 'فريق منافس حق: '];
    var ls = n.value.split('\n').filter(function (x) { return x && [P[0], P[1], V[0], V[1]].every(function (q) { return x.indexOf(q) !== 0; }); });
    if (vs.length) ls.push((AR() ? V[1] : V[0]) + vs.map(function (b) { return b.getAttribute('data-bench') + ' (' + b.getAttribute('data-when') + ')'; }).join(AR() ? '؛ ' : '; ') + (AR() ? ' – عندنا فريق كامل بيلعب ضدكم' : ' – we have a full team to play you'));
    if (on.length) ls.push((AR() ? P[1] : P[0]) + on.map(function (b) { return b.getAttribute('data-bench') + ' (' + b.getAttribute('data-when') + ')'; }).join(AR() ? '؛ ' : '; ') + (AR() ? ' – مكتمل، آخذ المكان لو فضى' : ' – full, I take a spot if one frees up'));
    n.value = ls.join('\n');
  }
  document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('.pgbench'); if (!b) return; b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true')); paint(); });
  paint(); new MutationObserver(paint).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
/*@/sec*/

/*@sec .prfl*/
/* Same again, no visit: repeat items and how to get them, in the owner's own words */
(function () {
  var box = document.querySelector('.prfl'); if (!box) return;
  var AR = function () { return document.documentElement.lang === 'ar'; }, r = document.getElementById('prflr'), P = ['Same again (no visit): ', 'نفس المرة اللي طافت (بدون زيارة): '];
  function paint() {
    var it = [].filter.call(box.querySelectorAll('[data-rf]'), function (b) { return b.getAttribute('aria-pressed') === 'true'; }).map(function (b) { return b.getAttribute('data-rf'); });
    var w = box.querySelector('[data-rfw][aria-pressed=true]'), wy = w ? w.getAttribute('data-rfw') : '';
    r.textContent = it.length ? (AR() ? 'طلبت: ' : 'Asked for: ') + it.join(AR() ? '، ' : ', ') + (wy ? ' · ' + wy : '') : '';
    var n = document.getElementById('nt'); if (!n) return;
    var ls = n.value.split('\n').filter(function (x) { return x && x.indexOf(P[0]) !== 0 && x.indexOf(P[1]) !== 0; });
    if (it.length) ls.push((AR() ? P[1] : P[0]) + it.join(AR() ? '، ' : ', ') + (wy ? ' – ' + wy : ''));
    n.value = ls.join('\n');
    try { if (it.length) localStorage.setItem(KEY, JSON.stringify({ it: it, w: wy })); } catch (_) {}
  }
  var KEY = 'phxb_rf:' + location.pathname, last = null;
  try { last = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (_) {}
  if (last && last.it && last.it.length) {
    var hit = [].filter.call(box.querySelectorAll('[data-rf]'), function (b) { return last.it.indexOf(b.getAttribute('data-rf')) >= 0; });
    if (hit.length) {
      hit.forEach(function (b) { var t = document.createElement('small'); t.className = 'prflt'; t.setAttribute('data-ar', 'طلبته المرة اللي طافت'); t.textContent = 'You asked last time'; b.appendChild(t); });
      var g = document.createElement('button'); g.type = 'button'; g.className = 'prflg'; g.setAttribute('data-ar', 'نفس طلبي اللي طاف'); g.textContent = 'Same as my last request';
      g.addEventListener('click', function () { box.querySelectorAll('[data-rf]').forEach(function (b) { b.setAttribute('aria-pressed', String(hit.indexOf(b) >= 0)); }); box.querySelectorAll('[data-rfw]').forEach(function (x) { x.setAttribute('aria-pressed', String(!!last.w && x.getAttribute('data-rfw') === last.w)); }); paint(); });
      box.insertBefore(g, box.firstChild);
    }
  }
  box.addEventListener('click', function (e) {
    var b = e.target.closest('[data-rf]'); if (b) { b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true')); paint(); return; }
    var w = e.target.closest('[data-rfw]'); if (!w) return; var on = w.getAttribute('aria-pressed') === 'true';
    box.querySelectorAll('[data-rfw]').forEach(function (x) { x.setAttribute('aria-pressed', 'false'); }); w.setAttribute('aria-pressed', String(!on)); paint();
  });
  function tr() { box.querySelectorAll('.prflt[data-ar],.prflg[data-ar]').forEach(function (x) { if (!x.dataset.en) x.dataset.en = x.textContent; x.textContent = AR() ? x.dataset.ar : x.dataset.en; }); box.querySelectorAll('.pownh[data-ar]').forEach(function (x) { if (!x.dataset.en) x.dataset.en = x.textContent; x.textContent = AR() ? x.dataset.ar : x.dataset.en; }); var g = box.querySelectorAll('[role=group]'); if (g[0]) g[0].setAttribute('aria-label', AR() ? 'شو تبا مرة ثانية' : 'What you need again'); if (g[1]) g[1].setAttribute('aria-label', AR() ? 'كيف توصلك' : 'How you get it'); }
  tr(); paint(); new MutationObserver(function () { tr(); paint(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
/*@/sec*/

/*@sec .pupg*/
/* If something better frees up: upgrades the customer would gladly take, offered only if free */
(function () {
  var box = document.querySelector('.pupg'); if (!box) return;
  var AR = function () { return document.documentElement.lang === 'ar'; }, r = document.getElementById('pupgr'), P = ['If it frees up, I would take: ', 'لو فضى، أقبل: '];
  function paint() {
    var it = [].filter.call(box.querySelectorAll('[data-stb]'), function (b) { return b.getAttribute('aria-pressed') === 'true'; }).map(function (b) { return b.getAttribute('data-stb'); });
    r.textContent = it.length ? (AR() ? 'بنخبرك لو فضى: ' : 'We will tell you if it frees up: ') + it.join(AR() ? '، ' : ', ') : '';
    var n = document.getElementById('nt'); if (!n) return;
    var ls = n.value.split('\n').filter(function (x) { return x && x.indexOf(P[0]) !== 0 && x.indexOf(P[1]) !== 0; });
    if (it.length) ls.push((AR() ? P[1] : P[0]) + it.join(AR() ? '، ' : ', ') + (AR() ? ' (بس لو فضى، وإلا نفس حجزي)' : ' (only if free, otherwise my booking stays as it is)'));
    n.value = ls.join('\n');
  }
  box.addEventListener('click', function (e) { var b = e.target.closest('[data-stb]'); if (!b) return; b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true')); paint(); });
  function tr() { box.querySelectorAll('.pownh[data-ar]').forEach(function (x) { if (!x.dataset.en) x.dataset.en = x.textContent; x.textContent = AR() ? x.dataset.ar : x.dataset.en; }); var g = box.querySelector('[role=group]'); if (g) g.setAttribute('aria-label', AR() ? 'ترقيات أقبلها' : 'Upgrades I would take'); }
  tr(); paint(); new MutationObserver(function () { tr(); paint(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
/*@/sec*/

/*@sec .pfly*/
/* Travelling after your visit? The owner's after-care steps are checked against the travel date */
(function () {
  var box = document.querySelector('.pfly'); if (!box) return;
  var fd = document.getElementById('pflyd'), r = document.getElementById('pflyr'), dt = document.getElementById('dt');
  var AR = function () { return document.documentElement.lang === 'ar'; }, P = ['Travelling on: ', 'مسافر يوم: '];
  var W = { a: 1, an: 1, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, ten: 10 };
  function num(n) { return /^\d/.test(n) ? +n : W[String(n).toLowerCase()] || 0; }
  function unit(u, n) { return /^w|سب|سابيع/i.test(u) ? n * 7 : /^m|شه/i.test(u) ? n * 30 : n; }
  /* returns {at: day a step happens} or {upto: last day a care rule lasts} */
  function span(t) {
    t = String(t).replace(/[٠-٩]/g, function (c) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(c); });
    var m = t.match(/\b(?:after|in)\s+(\d{1,3}|a|an|one|two|three|four|five|six|seven|ten)\s*(days?|weeks?|months?)\b/i); if (m) return { at: unit(m[2], num(m[1])) };
    if (/بعد\s*(أسبوعين|اسبوعين)/.test(t)) return { at: 14 }; if (/بعد\s*(أسبوع|اسبوع)(?!\S)/.test(t)) return { at: 7 }; if (/بعد\s*شهر(?!\S)/.test(t)) return { at: 30 };
    var a = t.match(/بعد\s*(\d{1,3})\s*(أيام|ايام|يوم|أسابيع|اسابيع|أسبوع|اسبوع|شهور|أشهر|شهر)/); if (a) return { at: unit(a[2], +a[1]) };
    if ((m = t.match(/\b(?:first|for)\s+(\d{1,3}|two|three|four|five|six|seven|ten)?\s*(days?|weeks?|months?)\b/i))) return { upto: unit(m[2], m[1] ? num(m[1]) : 1) };
    if (/أول\s*(أسبوع|اسبوع)/.test(t)) return { upto: 7 }; if (/أول\s*يوم/.test(t)) return { upto: 1 }; if (/أول\s*شهر/.test(t)) return { upto: 30 };
    if ((a = t.match(/(?:أول|لمدة)\s*(\d{1,3})\s*(أيام|ايام|يوم|أسابيع|اسابيع|شهور|أشهر)/))) return { upto: unit(a[2], +a[1]) };
    return null;
  }
  function day(d) { return d.toLocaleDateString(AR() ? 'ar-AE' : 'en-GB', { weekday: 'short', day: 'numeric', month: 'short' }); }
  function paint() {
    var n = document.getElementById('nt'), ls = n ? n.value.split('\n').filter(function (x) { return x && x.indexOf(P[0]) !== 0 && x.indexOf(P[1]) !== 0; }) : [];
    r.textContent = ''; r.classList.remove('w');
    if (!fd.value) { if (n) n.value = ls.join('\n'); return; }
    var fly = new Date(fd.value + 'T00:00'), vis = dt && dt.value ? new Date(dt.value + 'T00:00') : null, after = [], during = [];
    if (vis) {
      var gap = Math.round((fly - vis) / 864e5);
      document.querySelectorAll('.xs-after .psteps li').forEach(function (li) {
        var t = li.textContent.trim(), s = span(t); if (!s) return;
        if (s.at && s.at > gap) { var d = new Date(vis); d.setDate(d.getDate() + s.at); after.push(t.split(/\s+[–—-]\s+/)[0] + ' (' + day(d) + ')'); }
        else if (s.upto && gap >= 0 && gap < s.upto) during.push(t);
      });
      if (gap < 0) r.textContent = AR() ? 'تاريخ السفر قبل موعدك. تأكد من التاريخين.' : 'Your travel date is before your visit. Please check both dates.';
      else if (after.length || during.length) {
        r.classList.add('w');
        r.textContent = (after.length ? (AR() ? 'بعد سفرك: ' : 'After you travel: ') + after.join(AR() ? '، ' : ', ') + '. ' : '') + (during.length ? (AR() ? 'وقت سفرك لا تنسى: ' : 'While you travel, remember: ') + during.join(' · ') + '. ' : '') + (AR() ? 'بنسأل المكان عنها ويا طلبك.' : 'We will ask the place about this with your request.');
      } else r.textContent = AR() ? 'كل خطوات ما بعد الموعد قبل سفرك.' : 'All the after-visit steps come before you travel.';
    } else r.textContent = AR() ? 'اختار يوم موعدك وبنشيّك الخطوات على تاريخ سفرك.' : 'Pick your visit day and we check the steps against your travel date.';
    ls.push((AR() ? P[1] : P[0]) + day(fly) + (after.length ? (AR() ? ' – شو أسوي في: ' : ' – what should I do about: ') + after.join(AR() ? '، ' : ', ') : ''));
    if (n) n.value = ls.join('\n');
  }
  fd.addEventListener('change', paint); if (dt) dt.addEventListener('change', paint);
  function tr() { var l = box.querySelector('label[data-ar]'); if (l) { if (!l.dataset.en) l.dataset.en = l.textContent; l.textContent = AR() ? l.dataset.ar : l.dataset.en; } }
  tr(); new MutationObserver(function () { tr(); paint(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
/*@/sec*/
