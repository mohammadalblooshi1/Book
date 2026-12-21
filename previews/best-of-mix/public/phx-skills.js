/* PHONIEX skills: the agent picks the right skill by itself, and you stay in charge.
   - "My skills": every skill PHONIEX has, what it does, an on/off switch, and how much it asks before acting.
   - "Watching for you": what PHONIEX is keeping an eye on (reminders, appointments, renewals, "tell me if a time opens").
   Inspired by personal AI agents such as Meta's Muse; PHONIEX's own twist: you can turn skills off and choose how much it asks.
   Settings stay on this device. */
(function () {
  var A = window.PHX_A; if (!A) return;
  var AR = function () { return document.documentElement.lang === 'ar'; };
  var L = function (en, ar) { return AR() ? ar : en; };
  var esc = A.esc || function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var KEY = 'phx_skills';
  var S = {}; try { S = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) {}
  var save = function () { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

  // [key, name EN, name AR, what it does EN, AR, acts outside? (sends or books something for you)]
  var SK = [
    ['book', 'Book anything', 'احجز أي شي', 'Prepares a booking request for any place, and tells you when it is confirmed.', 'يجهز طلب حجز لأي مكان، ويخبرك لين يتأكد.', 1],
    ['remind', 'Reminders', 'التذكيرات', 'Reminds you on time, three times at most.', 'يذكرك في وقتك، ثلاث مرات بالكثير.', 0],
    ['renew', 'Renewals', 'التجديدات', 'Watches expiry dates and tells you the next step before they run out.', 'يراقب تواريخ الانتهاء ويخبرك بالخطوة الياية قبل لا تخلص.', 0],
    ['notes', 'Notes and lists', 'الملاحظات والقوايم', 'Keeps notes and lists in your own words.', 'يحفظ ملاحظاتك وقوايمك بكلامك.', 0],
    ['snap', 'Read a card or slip', 'قراءة البطاقات', 'Reads the date, time and place from a photo. The photo is not stored.', 'يقرا التاريخ والوقت والمكان من الصورة. الصورة ما تنحفظ.', 0],
    ['minutes', 'Meeting minutes', 'محاضر الاجتماعات', 'Asks everyone first, writes the minutes, and gives each person their own tasks.', 'يستأذن الكل، يكتب المحضر، وكل واحد ياخذ مهامه.', 0],
    ['forms', 'Forms and registrations', 'النماذج والتسجيل', 'Builds sign-up forms and counts the answers.', 'يسوي نماذج تسجيل ويعد الردود.', 0],
    ['voice', 'Voice', 'الصوت', 'Listens and answers out loud, in English or Arabic.', 'يسمعك ويرد بصوت، بالعربي أو بالإنجليزي.', 0],
    ['page', 'Booking page', 'صفحة الحجز', 'Makes a booking page for your business, with your free times and holiday hours.', 'يسوي صفحة حجز لشغلك، بأوقاتك الفاضية ومواعيد الإجازات.', 0],
    ['posts', 'Social posts', 'البوستات', 'Writes posts from your real services, in two languages.', 'يكتب بوستات من خدماتك الحقيقية، بلغتين.', 1],
    ['follow', 'Customer follow-ups', 'متابعة الزباين', 'Prepares friendly reminders for your customers.', 'يجهز تذكيرات ودّية لزباينك.', 1],
    ['inbox', 'Inbox', 'الوارد', 'Sorts messages and drafts replies.', 'يرتب الرسايل ويجهز الردود.', 1]
  ];
  var ASK = [['always', 'Always ask me first', 'اسألني قبل كل شي'], ['big', 'Ask before sending or paying', 'اسألني قبل الإرسال أو الدفع']];
  var on = function (k) { return !(S.off && S.off[k]); };
  var askMode = function () { return S.ask || 'always'; };
  window.PHX_skillOn = on;

  function skillsView() {
    var inner = A.page(L('My skills', 'مهاراتي'), 'skills');
    function draw() {
      var acts = SK.filter(function (s) { return s[5]; }).length;
      inner.innerHTML =
        '<h2 class="h2t">' + L('My skills', 'مهاراتي') + '</h2>' +
        '<p class="lead2">' + L('Just say what you need. I pick the right skill by myself, and you can see each step in the activity log. Turn off any skill you don’t want.', 'قول شو تبا بس. أنا أختار المهارة المناسبة بروحي، وتقدر تشوف كل خطوة في السجل. طفّي أي مهارة ما تباها.') + '</p>' +
        '<div class="skask" role="radiogroup" aria-label="' + L('How much I ask', 'كم أسألك') + '"><b>' + L('How much I ask before acting', 'كم أسألك قبل لا أسوي شي') + '</b>' +
        ASK.map(function (a) { return '<label><input type="radio" name="skask" value="' + a[0] + '"' + (askMode() === a[0] ? ' checked' : '') + '> ' + L(a[1], a[2]) + '</label>'; }).join('') +
        '<small>' + L('Either way, I never send a message, book or pay without your OK. ' + acts + ' skills below can act outside PHONIEX; they are marked.', 'في الحالتين، ما أرسل ولا أحجز ولا أدفع بدون موافقتك. ' + acts + ' مهارات تحت تقدر تسوي شي برّا العنقاء، وعليها علامة.') + '</small></div>' +
        '<div class="skl">' + SK.map(function (s) {
          return '<div class="set"><div style="flex:1"><b>' + L(s[1], s[2]) + (s[5] ? ' <span class="skt">' + L('asks first', 'يسألك أول') + '</span>' : '') + '</b><small>' + L(s[3], s[4]) + '</small></div>' +
            '<button type="button" class="sw" role="switch" aria-checked="' + on(s[0]) + '" aria-label="' + L(s[1], s[2]) + '" data-sk="' + s[0] + '"></button></div>';
        }).join('') + '</div>' +
        '<h3 class="h4t" style="margin-top:22px">' + L('Watching for you', 'أراقب لك') + '</h3>' + watchHtml() +
        '<div class="skwa"><div><b>' + L('PHONIEX on WhatsApp', 'العنقاء على الواتساب') + ' <span class="skt">' + L('coming soon', 'قريباً') + '</span></b>' +
        '<small>' + L('Message PHONIEX on WhatsApp like a friend: “remind me Thursday at 4”, a voice note, or a photo of an appointment card, and it saves it here. It needs PHONIEX’s WhatsApp Business account, which is not set up yet, so nothing is sent today.', 'راسل العنقاء على الواتساب مثل ما تراسل ربيعك: «ذكرني الخميس الساعة ٤»، أو فويس، أو صورة كرت موعد، ويحفظها هني. يحتاج حساب واتساب بزنس للعنقاء، وللحين مب جاهز، فما ينرسل شي اليوم.') + '</small></div>' +
        '<button type="button" class="btn ghost sm" data-wa aria-pressed="' + !!S.waWant + '">' + (S.waWant ? L('✓ I’ll show it here when it’s ready', '✓ بوريك هني لين يجهز') : L('Tell me when it’s ready', 'خبرني لين يجهز')) + '</button></div>' +
        '<p class="xmut" style="margin-top:14px">' + L('In this preview I watch while PHONIEX is open. With accounts, I keep watching after you close it and message you only when something changes.', 'في هالنسخة التجريبية أراقب وPHONIEX مفتوح. ويّا الحسابات، أظل أراقب حتى لو سكّرته، وأرسلك بس لين يتغير شي.') + '</p>';
    }
    function watchHtml() {
      var up = [];
      try { up = (A.upcoming() || []).slice(0, 6); } catch (e) {}
      var ren = (A.items || []).filter(function (i) { return i.type === 'renewal'; }).slice(0, 4);
      var rows = up.map(function (x) { return '<div class="tl"><span dir="auto">' + esc(x.it.title || '') + '</span><small style="margin-inline-start:auto;color:var(--mut)">' + esc(x.s.toLocaleString(AR() ? 'ar-AE' : 'en-GB', { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })) + '</small></div>'; })
        .concat(ren.map(function (i) { return '<div class="tl"><span dir="auto">' + esc(i.title || '') + '</span><small style="margin-inline-start:auto;color:var(--mut)">' + L('renewal', 'تجديد') + '</small></div>'; }));
      return rows.length ? rows.join('') : '<p class="xmut">' + L('Nothing yet. Ask me to remind you, book something or watch a renewal, and it shows here.', 'ما في شي للحين. اطلب مني أذكرك أو أحجز شي أو أراقب تجديد، ويطلع هني.') + '</p>';
    }
    draw();
    inner.addEventListener('click', function (e) {
      if (e.target.closest('[data-wa]')) { S.waWant = !S.waWant; save(); draw(); return; }
      var b = e.target.closest('[data-sk]'); if (!b) return;
      S.off = S.off || {}; S.off[b.dataset.sk] = on(b.dataset.sk); save(); draw();
    });
    inner.addEventListener('change', function (e) { if (e.target.name === 'skask') { S.ask = e.target.value; save(); } });
  }

  var css = document.createElement('style');
  css.textContent = '.skwa{display:flex;gap:12px;align-items:center;justify-content:space-between;flex-wrap:wrap;border:1px dashed var(--line2,#D8C3A5);border-radius:16px;padding:14px;margin-top:18px;background:var(--card,#fff)}.skwa small{display:block;color:var(--mut);margin-top:4px;line-height:1.5}.skwa>div{flex:1 1 240px}' +
    '.skask{display:grid;gap:8px;border:1px solid var(--line);border-radius:16px;padding:14px;margin:6px 0 10px;background:var(--card,#fff)}' +
    '.skask label{display:flex;gap:8px;align-items:center;cursor:pointer;color:var(--ink)}.skask input{width:18px;height:18px;accent-color:var(--or)}' +
    '.skask small{color:var(--mut)}.skt{display:inline-block;margin-inline-start:6px;font-size:12px;font-weight:600;color:var(--or2,#9D420E);border:1px solid var(--line2,#D8C3A5);border-radius:999px;padding:1px 8px;vertical-align:2px}';
  document.head.appendChild(css);

  var prev = window.PHX_view;
  window.PHX_view = function (type) { if (type === 'skills') { skillsView(); return true; } return prev ? prev(type) : false; };

  // a small "skill used" note under each reply that did something, linking to the activity log
  var TYPE2SK = { reminder: 'remind', appointment: 'book', request: 'book', note: 'notes', form: 'forms', renewal: 'renew', readycheck: 'renew', parked: 'remind', hand: 'book' };
  var st2 = document.createElement('style');
  st2.textContent = '.sku{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin:8px 0 0;font-size:12.5px;color:var(--dim,#6B5A4B)}.sku i{font-style:normal;display:inline-flex;align-items:center;gap:5px;border:1px solid var(--line,#E8DCCB);background:#fff;border-radius:999px;padding:3px 9px}.sku button{border:0;background:none;padding:0;font:inherit;color:var(--or2,#B54708);text-decoration:underline;cursor:pointer}';
  document.head.appendChild(st2);
  var prevMsg = window.PHX_msg;
  window.PHX_msg = function (body, m) {
    if (prevMsg) prevMsg(body, m);
    var r = (m && m.data) || {}, k = TYPE2SK[r.type]; if (!k) return;
    var sk = SK.filter(function (x) { return x[0] === k; })[0]; if (!sk) return;
    var n = document.createElement('p'); n.className = 'sku';
    n.innerHTML = '<i><svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3l2.4 5 5.6.8-4 3.9.9 5.6L12 15.8 7.1 18.3l.9-5.6-4-3.9 5.6-.8z"/></svg>' + L('Skill used: ', 'المهارة: ') + esc(L(sk[1], sk[2])) + '</i>' +
      '<button type="button">' + L('See it in the activity log', 'شوفها في سجل العنقاء') + '</button>';
    n.querySelector('button').onclick = function () { if (A.showSaved) A.showSaved('log'); };
    body.append(n);
  };

  // sidebar: "My skills" sits in the "Me" group, right after the activity log
  var log = document.querySelector('.nav [data-view="log"]');
  if (log && !document.querySelector('.nav [data-view="skills"]')) {
    var b = document.createElement('button'); b.setAttribute('data-view', 'skills');
    b.innerHTML = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2.4 5 5.6.8-4 3.9.9 5.6L12 15.8 7.1 18.3l.9-5.6-4-3.9 5.6-.8z"/></svg>' + 'My skills';
    log.insertAdjacentElement('afterend', b);
    b.onclick = function () { if (A.showSaved) A.showSaved('skills'); else skillsView(); if (A.closeSide) A.closeSide(); };
  }
  if (location.hash === '#skills') skillsView();
})();
