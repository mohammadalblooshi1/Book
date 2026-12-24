/* PHONIEX live tasks: while people talk (or type notes), lines that sound like a task appear as cards
   with a "Save that" button. Runs in the browser only; nothing is sent anywhere. Saved tasks are kept on this device. */
(function () {
  var box = document.getElementById('trans');
  if (!box) return;
  var AR = function () { return document.documentElement.lang === 'ar' || document.documentElement.dir === 'rtl'; };
  var X = function (en, ar) { return AR() ? ar : en; };
  var KEY = 'phxLiveTasks:' + (location.search || 'room');
  var saved = []; try { saved = JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) {}
  var seen = {}, found = [];

  var TASK_EN = /\b(i'll|i will|we'll|we will|you'll|will (send|share|call|book|prepare|check|update|finish|email|confirm)|need(s)? to|ha(ve|s) to|let's|please|can you|could you|make sure|follow up|remind|action item|to do|deadline|due)\b/i;
  var TASK_AR = /(لازم|ضروري|برسل|بنرسل|بيرسل|بترسل|بسوي|بنسوي|بيسوي|بتصل|بنحجز|بحجز|خلنا|خل ن|يرجى|من فضلك|لو سمحت|تابع|نتابع|ذكرني|ذكّرني|المطلوب|الموعد النهائي)/;
  var DUE = /\b(today|tonight|tomorrow|this week|next week|end of (the )?(day|week|month)|by (monday|tuesday|wednesday|thursday|friday|saturday|sunday|\d{1,2}(st|nd|rd|th)?)|on (monday|tuesday|wednesday|thursday|friday|saturday|sunday))\b|(اليوم|الليلة|باجر|بكرة|بكره|هالأسبوع|الأسبوع الياي|الأسبوع الجاي|آخر الشهر|قبل (الأحد|الاثنين|الإثنين|الثلاثاء|الأربعاء|الخميس|الجمعة|السبت)|يوم (الأحد|الاثنين|الإثنين|الثلاثاء|الأربعاء|الخميس|الجمعة|السبت))/i;
  var OWNER = /^\s*([A-Z][a-z]{1,20}|[\u0600-\u06FF]{2,15})\s*(,|:|\swill\b|'ll\b|\sneeds? to\b|\sبي|\sبت|\sلازم)/;

  var css = document.createElement('style');
  css.textContent =
    '.ltask{margin:10px 0 0;border:1px solid var(--line,#EADBC6);border-radius:16px;background:var(--card,#fff);padding:12px 14px}' +
    '.ltask h3{margin:0 0 4px;font:600 15px var(--fh,inherit);display:flex;align-items:center;gap:8px}' +
    '.ltask .live{width:8px;height:8px;border-radius:50%;background:var(--ok,#23784A);box-shadow:0 0 0 0 rgba(35,120,74,.5);animation:ltPulse 1.6s infinite}' +
    '@keyframes ltPulse{70%{box-shadow:0 0 0 8px rgba(35,120,74,0)}100%{box-shadow:0 0 0 0 rgba(35,120,74,0)}}' +
    '.ltask p.h{margin:0 0 8px;color:var(--mut,#6B5545);font-size:14px}' +
    '.ltc{display:flex;gap:10px;align-items:flex-start;border:1px solid var(--line,#EADBC6);border-radius:12px;padding:9px 10px;margin:6px 0;background:var(--card2,#F8F0E4);animation:ltIn .45s cubic-bezier(.2,.8,.2,1)}' +
    '@keyframes ltIn{from{opacity:0;transform:translateY(8px) scale(.98)}to{opacity:1;transform:none}}' +
    '.ltc .t{flex:1;min-width:0;font-size:15px;color:var(--ink,#2B1A0E)}' +
    '.ltc small{display:block;color:var(--mut,#6B5545);font-size:13px;margin-top:2px}' +
    '.ltc button{flex:none;border:1px solid var(--or,#B4500A);background:var(--or,#B4500A);color:#fff;border-radius:999px;padding:6px 12px;font-weight:600;font-size:13px;font-family:inherit;cursor:pointer}' +
    '.ltc button.no{background:transparent;color:var(--mut,#6B5545);border-color:var(--line2,#D8C3A5)}' +
    '.ltc.ok{background:#EEF6F0;border-color:#BFDCC9}.ltc.ok button{background:var(--ok,#23784A);border-color:var(--ok,#23784A)}' +
    '.ltask .acts{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px}' +
    '.ltask .acts a,.ltask .acts button{border:1px solid var(--line2,#D8C3A5);background:#fff;color:var(--or2,#9D420E);border-radius:999px;padding:6px 12px;font-weight:600;font-size:13px;font-family:inherit;text-decoration:none;cursor:pointer}';
  document.head.appendChild(css);

  var wrap = document.createElement('div');
  wrap.className = 'ltask'; wrap.setAttribute('aria-live', 'polite');
  box.insertAdjacentElement('afterend', wrap);

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function looksLikeTask(l) { return l.length > 8 && l.length < 260 && (TASK_EN.test(l) || TASK_AR.test(l)); }
  function info(l) { var o = l.match(OWNER), d = l.match(DUE); return { owner: o && !/^(I|We|You|Please|Let|Can|Could|Make|Also|And|So|Then|Okay|Ok)$/i.test(o[1]) && !TASK_AR.test(o[1]) && !DUE.test(o[1]) ? o[1] : '', due: d ? d[0] : '' }; }
  function isSaved(t) { return saved.some(function (s) { return s.t === t; }); }
  function store() { try { localStorage.setItem(KEY, JSON.stringify(saved.slice(-50))); } catch (e) {} }

  function render() {
    var list = found.slice(-6);
    var h = '<h3><span class="live" aria-hidden="true"></span>' + X('Tasks, as people talk', 'المهام أول بأول') + '</h3>';
    if (!list.length && !saved.length) {
      h += '<p class="h">' + X('When someone says what they will do, it shows up here. Tap “Save that” to keep it.', 'لين حد قال شو بيسوي، بيطلع هني. دوس «احفظها» عشان تنحفظ.') + '</p>';
    }
    list.forEach(function (f) {
      var ok = isSaved(f.t);
      h += '<div class="ltc' + (ok ? ' ok' : '') + '"><div class="t" dir="auto">' + esc(f.t) +
        ((f.owner || f.due) ? '<small>' + (f.owner ? X('Who: ', 'منو: ') + esc(f.owner) : '') + (f.owner && f.due ? ' · ' : '') + (f.due ? X('When: ', 'متى: ') + esc(f.due) : '') + '</small>' : '') +
        '</div><button type="button" data-save="' + esc(f.t) + '">' + (ok ? X('Saved ✓', 'انحفظت ✓') : X('Save that', 'احفظها')) + '</button></div>';
    });
    if (saved.length) {
      h += '<p class="h" style="margin-top:10px">' + X('Saved: ', 'المحفوظ: ') + saved.length + '</p><div class="acts">' +
        '<button type="button" data-copy>' + X('Copy the list', 'انسخ القائمة') + '</button>' +
        '<a href="/assistant.html?q=' + encodeURIComponent(X('Remind me about: ', 'ذكرني بـ: ') + saved.map(function (s) { return s.t; }).join(' / ')) + '">' + X('Turn into reminders', 'حوّلها تذكيرات') + '</a>' +
        '<button type="button" data-clear>' + X('Clear', 'امسح') + '</button></div>';
    }
    wrap.innerHTML = h;
  }

  wrap.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.hasAttribute('data-save')) {
      var t = b.getAttribute('data-save');
      if (isSaved(t)) saved = saved.filter(function (s) { return s.t !== t; });
      else { var f = found.filter(function (x) { return x.t === t; })[0] || { t: t }; saved.push({ t: t, owner: f.owner || '', due: f.due || '' }); }
      store(); render();
    } else if (b.hasAttribute('data-copy')) {
      var txt = saved.map(function (s) { return '- ' + s.t + (s.owner ? ' (' + s.owner + ')' : '') + (s.due ? ' · ' + s.due : ''); }).join('\n');
      (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(function () { b.textContent = X('Copied ✓', 'انسخت ✓'); }, function () {});
    } else if (b.hasAttribute('data-clear')) { saved = []; store(); render(); }
  });

  // A line counts once it is finished: followed by a new line or a full stop, or left alone for ~2 seconds.
  var last = '', still = 0;
  function scan() {
    var v = box.value;
    if (v === last) { if (++still !== 2) return; } else { last = v; still = 0; }
    var parts = v.split(/\n|(?<=[.!?؟])\s+/);
    if (still < 2) parts.pop();
    var before = found.length;
    parts.forEach(function (l) {
      l = l.trim(); if (!l || seen[l] || !looksLikeTask(l)) return;
      seen[l] = 1; var i = info(l); found.push({ t: l, owner: i.owner, due: i.due });
    });
    if (found.length !== before) render();
  }
  setInterval(scan, 900); // speech fills the box without an input event, so check it on a timer

  // Preview: room.html?demo=1 opens the recording tab and "speaks" a short sample meeting, line by line.
  if (/[?&]demo=1/.test(location.search)) addEventListener('load', function () {
    setTimeout(function () {
      ['soon', 'bad'].forEach(function (id) { var e = document.getElementById(id); if (e) e.hidden = true; });
      var ok = document.getElementById('ok'); if (ok) ok.hidden = false;
      document.querySelectorAll('#ok .pane').forEach(function (e) { e.hidden = e.id !== 'p-minutes'; });
      document.querySelectorAll('.tabs button').forEach(function (b) { b.classList.toggle('on', b.dataset.p === 'minutes'); });
      var cn = document.getElementById('cname'); if (cn) cn.textContent = X('Sample meeting', 'اجتماع تجريبي');
      var lines = AR() ? ['هلا والله بالجميع، مشكورين على الحضور.', 'سارة بترسل قائمة القاعات قبل الخميس.', 'الميزانية زينة لين الحين.', 'لازم نحجز المصور الأسبوع الياي.', 'عمر بيأكد عدد الضيوف باجر.']
        : ['Welcome everyone, thanks for joining.', 'Sara will send the venue list by Thursday.', 'The budget looks fine so far.', 'Can you book the photographer for next week?', 'Omar needs to confirm the guest count tomorrow.'];
      var i = 0, c = 0;
      (function type() {
        if (i >= lines.length) return;
        box.value += lines[i][c++] || ''; box.scrollTop = box.scrollHeight;
        if (c >= lines[i].length) { box.value += '\n'; i++; c = 0; setTimeout(type, 700); } else setTimeout(type, 28);
      })();
    }, 400);
  });
  new MutationObserver(render).observe(document.documentElement, { attributes: true, attributeFilter: ['lang', 'dir'] });
  render();
})();
