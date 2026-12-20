/* PHONIEX booking extras, copied into every booking page the builder makes.
   Free-time views (today / week / calendar), breaks, holiday and season hours, "tell me if a time opens",
   booking by voice, and share link + QR. Runs in the visitor's browser; nothing is sent anywhere
   except the WhatsApp message the visitor chooses to send. Reads its settings from window.PHXB. */
(function () {
  var C = window.PHXB || {}, $ = function (i) { return document.getElementById(i); };
  var form = $('f'), s2 = document.querySelector('.stp[data-st="2"]');
  if (!form || !s2) return;
  var AR = /^ar/.test(document.documentElement.lang);
  var X = function (en, ar) { return AR ? ar : en; };
  var LOC = AR ? 'ar-AE' : 'en-GB';
  var SLOT = C.slot || 30;
  var pad = function (n) { return String(n).padStart(2, '0'); };
  var toMin = function (t) { var m = /^(\d{1,2}):(\d{2})$/.exec(t || ''); return m ? +m[1] * 60 + +m[2] : null; };
  var toT = function (m) { m = ((m % 1440) + 1440) % 1440; return pad(Math.floor(m / 60)) + ':' + pad(m % 60); };
  var iso = function (d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  /* ---------- styles ---------- */
  var st = document.createElement('style');
  st.textContent =
    '.pk [hidden],.tqs[hidden]{display:none!important}.pk{margin:0 0 14px}'+
    '.pkx{margin:0 0 12px;font-size:14px;color:var(--mut)}.pkx summary{cursor:pointer;color:var(--c);font-weight:600;margin-bottom:8px}.pkv{display:inline-flex;gap:4px;background:var(--bg);border:1px solid var(--line);border-radius:999px;padding:4px;margin-bottom:12px}' +
    '.pkv button{border:0;background:none;border-radius:999px;padding:7px 14px;font:600 14px inherit;color:var(--mut);cursor:pointer}.pkv button[aria-selected=true]{background:var(--c);color:#fff}' +
    '.pkd{display:flex;gap:6px;overflow-x:auto;padding-bottom:4px;margin-bottom:10px;scrollbar-width:thin}' +
    '.pkd button{flex:none;min-width:64px;border:1px solid var(--line);background:#fff;border-radius:14px;padding:8px 10px;font:inherit;cursor:pointer;text-align:center;line-height:1.25;color:var(--ink)}' +
    '.pkd button small{display:block;color:var(--mut);font-size:12px}.pkd button b{font-size:17px}' +
    '.pkd button.on{border-color:var(--c);box-shadow:inset 0 0 0 1px var(--c)}.pkd button:disabled{opacity:.45;cursor:not-allowed}' +
    '.pkm{border:1px solid var(--line);border-radius:16px;padding:10px;margin-bottom:10px}.pkm .hd{display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;font-weight:600}' +
    '.pkm .hd button{border:1px solid var(--line);background:#fff;border-radius:10px;width:34px;height:34px;cursor:pointer;font:inherit;color:var(--ink)}' +
    '.pkm .gr{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;text-align:center}.pkm .gr span{font-size:12px;color:var(--mut)}' +
    '.pkm .gr button{border:0;background:none;border-radius:10px;padding:8px 0;font:inherit;cursor:pointer;color:var(--ink)}.pkm .gr button:hover{background:var(--bg)}' +
    '.pkm .gr button.on{background:var(--c);color:#fff}.pkm .gr button:disabled{color:#B9AEA4;cursor:not-allowed;background:none;opacity:.55}' +
    '.pkt{display:grid;grid-template-columns:repeat(auto-fill,minmax(78px,1fr));gap:6px}' +
    '.pkt button{border:1px solid var(--line);background:#fff;border-radius:12px;padding:9px 0;font:600 15px inherit;cursor:pointer;color:var(--ink)}.pkt button:hover{border-color:var(--c)}' +
    '.pkt button.on{background:var(--c);border-color:var(--c);color:#fff}' +
    '.pks{display:flex;gap:10px;align-items:center;justify-content:space-between;flex-wrap:wrap;background:var(--bg);border:1px solid var(--line);border-radius:14px;padding:10px 12px;margin-bottom:12px;font-size:15px}.pks b{color:var(--ink)}.pks button,.pkgo{border:0;background:var(--c);color:#fff;border-radius:999px;padding:8px 14px;font:600 14px inherit;cursor:pointer}.pkgo{margin-top:8px;background:#fff;color:var(--c);border:1px solid var(--c)}'+
    '.cc{background:#fff;border:1px solid var(--line);border-radius:18px;padding:16px;margin:10px 0;box-shadow:0 10px 26px rgba(60,40,20,.08)}.cch{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;font-weight:700;color:var(--c)}.cch small{color:var(--mut);font-weight:500}.cch b{color:var(--ink);letter-spacing:.06em}.ccs{margin:10px 0 0;font:700 20px inherit;color:var(--ink)}.cct{margin:2px 0 10px;color:var(--ink);font-size:16px}.ccn{margin:0;padding-inline-start:20px;color:var(--mut);font-size:14px}'+
    '.pkt .pkgo{margin:0;grid-column:1/-1;text-align:start;padding:11px 14px;font-weight:600}.ccu{display:flex;gap:10px;align-items:center;justify-content:space-between;flex-wrap:wrap;background:var(--bg);border:1px solid var(--line);border-radius:14px;padding:12px;margin:0 0 14px;font-size:15px}.ccu b{color:var(--ink)}.ccu small{display:block;color:var(--mut);font-size:13px;margin-top:2px}.ccu .r{display:flex;gap:8px;align-items:center}.ccu .r button{border:0;background:var(--c);color:#fff;border-radius:999px;padding:8px 14px;font:600 14px inherit;cursor:pointer}.ccu .r .l{background:none;color:var(--mut);padding:8px 4px;text-decoration:underline}.chk{display:flex;gap:8px;flex-wrap:wrap;margin:-6px 0 14px}.chk button{border:1px solid var(--line);background:#fff;border-radius:999px;padding:6px 12px;font:600 13px inherit;cursor:pointer;color:var(--c)}.cca{margin:12px 0 0;padding:10px 12px;border-radius:12px;background:var(--bg);font-size:14px;color:var(--ink)}.cca a{color:var(--c);font-weight:600}'+
    '.cbf{position:fixed;bottom:18px;right:18px;z-index:50;display:inline-flex;align-items:center;gap:8px;border:0;border-radius:999px;padding:13px 18px;background:var(--c);color:#fff;font-family:inherit;font-weight:600;font-size:15px;cursor:pointer;box-shadow:0 10px 28px rgba(40,25,10,.25)}html[dir=rtl] .cbf{right:auto;left:18px}' +
    '.cbp{position:fixed;bottom:84px;right:18px;z-index:51;width:min(380px,calc(100vw - 24px));height:min(580px,calc(100vh - 110px));display:flex;flex-direction:column;background:#fff;border:1px solid var(--line);border-radius:20px;box-shadow:0 24px 60px rgba(40,25,10,.25);overflow:hidden}.cbp[hidden]{display:none}html[dir=rtl] .cbp{right:auto;left:18px}' +
    '.cbh{display:flex;justify-content:space-between;gap:10px;align-items:flex-start;padding:14px 16px;border-bottom:1px solid var(--line)}.cbh small{display:block;color:var(--mut);font-size:12.5px;line-height:1.4}.cbx{border:0;background:none;font-size:18px;cursor:pointer;color:var(--ink);padding:4px 8px}' +
    '.cbl{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:8px;background:var(--bg)}.cbb{max-width:88%;background:#fff;border:1px solid var(--line);border-radius:16px;padding:10px 12px;font-size:15px;line-height:1.5}.cbb.me{align-self:flex-end;background:var(--c);border-color:var(--c);color:#fff}' +
    '.cbr{margin:6px 0;padding-inline-start:18px}.cbc{display:flex;flex-wrap:wrap;gap:6px}.cbc button{border:1px solid var(--line);background:#fff;border-radius:999px;padding:8px 12px;font-family:inherit;font-weight:600;font-size:14px;cursor:pointer;color:var(--ink);text-align:start}.cbc button:hover{border-color:var(--c)}' +
    '.cbc button.card{border-radius:14px;display:grid;gap:2px;flex:1 1 140px}.cbc button.card small{color:var(--c);font-weight:600}.cbc button.go{background:var(--c);border-color:var(--c);color:#fff}' +
    '.cbi{display:flex;gap:6px;padding:10px;border-top:1px solid var(--line);background:#fff}.cbi input{flex:1;min-width:0;padding:11px 12px}.cbi button{border:1px solid var(--line);background:#fff;border-radius:12px;width:44px;cursor:pointer;color:var(--ink);font:inherit}.cbi .cbs{background:var(--c);border-color:var(--c);color:#fff}.cbi .cbm.on{background:#FDE8D7}' +
    '@media(max-width:560px){.cbp{right:12px;left:12px;width:auto;bottom:76px;height:calc(100vh - 100px)}html[dir=rtl] .cbp{left:12px}.cbf{bottom:14px;right:14px}}' +
    '.mdx{display:grid;grid-template-columns:1.4fr 1fr .7fr auto;gap:6px;margin-bottom:8px;background:var(--bg);border:1px solid var(--line);border-radius:14px;padding:8px}.mdx input{padding:10px;min-width:0}.mdrm{border:1px solid var(--line);background:#fff;border-radius:10px;width:40px;cursor:pointer;font:inherit;color:var(--ink)}.mdadd{border:1px dashed var(--c);background:none;color:var(--c);border-radius:12px;padding:10px 14px;font:600 14px inherit;cursor:pointer}.mdy .prq{margin:0 0 8px;font-size:14px;color:var(--mut)}.ccw{margin:10px 0 0;font-size:14px;color:var(--mut)}@media(max-width:560px){.mdx{grid-template-columns:1fr .7fr auto}.mdx input[data-k=n]{grid-column:1/-1}}' +
    '.prf .prq{margin:8px 0 6px;font-size:14px;color:var(--mut)}.prf .prc{display:flex;gap:6px;flex-wrap:wrap}.prf .prc button{border:1px solid var(--line);background:#fff;border-radius:999px;padding:7px 12px;font:600 14px inherit;cursor:pointer;color:var(--ink)}.prf .prc button[aria-pressed=true]{background:var(--c);border-color:var(--c);color:#fff}.prf .prn{margin:8px 0 0;font-size:13px;color:var(--mut)}.ihr .r button+button{background:#fff;color:var(--ink);border:1px solid var(--line)}'+
    '.pkn{margin:8px 0 0;font-size:14px;color:var(--mut)}.pkn b{color:var(--ink)}' +
    '.pkw{display:inline-block;margin-top:8px;font-size:14px;color:var(--c);font-weight:600;background:none;border:0;padding:0;cursor:pointer;text-decoration:underline}' +
    '.vbx{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:0 0 14px;padding:10px 12px;border:1px dashed var(--line);border-radius:14px;background:var(--bg)}' +
    '.vbx button{display:inline-flex;gap:8px;align-items:center;border:0;background:var(--c);color:#fff;border-radius:999px;padding:9px 16px;font:600 15px inherit;cursor:pointer}' +
    '.vbx button.l{background:#fff;color:var(--ink);border:1px solid var(--line);padding:7px 12px}.vbx .h{font-size:14px;color:var(--mut);flex:1;min-width:180px}' +
    '.vbx.on button:first-child{animation:vbP 1.2s infinite}@keyframes vbP{50%{opacity:.6}}' +
    '.shr{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:0 0 12px}.shr button{border:1px solid var(--line);background:#fff;border-radius:999px;padding:8px 14px;font:600 14px inherit;cursor:pointer;color:var(--ink)}' +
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
    return { o: toMin((C.hours || [])[0]), c: toMin((C.hours || [])[1]) };
  }
  function times(d) {
    var h = hoursFor(d);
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
  function openDay(d) { var t = times(d); return t.list.length > 0; }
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
    '<p class="pkn" id="pkHead" aria-live="polite"></p><div class="pkt" role="group" aria-label="' + X('Free times', 'الأوقات الفاضية') + '"></div>' +
    (C.phone ? '<button type="button" class="pkw" id="pkWait">' + X('No time that suits you? Tell me if one opens', 'ما لقيت وقت يناسبك؟ خبرني لين ينفتح وقت') + '</button>' : '');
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
  function drawTimes() {
    var r = times(sel), label = sel.toLocaleDateString(LOC, { weekday: 'long', day: 'numeric', month: 'long' });
    var note = r.h.note ? ' · <b>' + esc(r.h.note) + (r.h.closed ? '' : X(' hours', ' (مواعيد خاصة)')) + '</b>' : '';
    if (r.h.closed || !r.list.length) {
      var nx = new Date(sel); nx.setDate(nx.getDate() + 1); var no = nextOpening(nx);
      H.innerHTML = esc(label) + ' · ' + (r.h.closed ? X('Closed', 'مسكّر') : X('No free times left', 'ما في أوقات فاضية')) + note;
      var alts = nextOpenings(nx, 3);
      T.innerHTML = alts.length ? '<p class="pkn" style="grid-column:1/-1;margin:0">' + X('These are free instead:', 'هذي الأوقات فاضية بدالها:') + '</p>' + alts.map(function (a) { return '<button type="button" class="pkgo" data-jump="' + iso(a.d) + '|' + a.t + '">' + esc(dayName(a.d)) + ' · ' + a.t + '</button>'; }).join('') : '';
      return;
    }
    H.innerHTML = esc(label) + ' · ' + r.list.length + X(' free times', ' وقت فاضي') + note;
    T.innerHTML = r.list.map(function (t) { return '<button type="button" data-t="' + t + '"' + ($('tm').value === t ? ' class="on" aria-pressed="true"' : ' aria-pressed="false"') + '>' + t + '</button>'; }).join('');
  }
  function drawWeek() {
    var out = '', d0 = new Date(); d0.setHours(0, 0, 0, 0);
    for (var i = 0; i < 14; i++) {
      var d = new Date(d0); d.setDate(d0.getDate() + i);
      var ok = openDay(d), on = iso(d) === iso(sel);
      out += '<button type="button" data-d="' + iso(d) + '"' + (on ? ' class="on"' : '') + (ok ? '' : ' disabled') + '><small>' +
        (i === 0 ? X('Today', 'اليوم') : i === 1 ? X('Tomorrow', 'باجر') : d.toLocaleDateString(LOC, { weekday: 'short' })) +
        '</small><b>' + d.getDate() + '</b><small>' + d.toLocaleDateString(LOC, { month: 'short' }) + '</small></button>';
    }
    D.innerHTML = out;
  }
  function drawMonth() {
    var y = month.getFullYear(), m = month.getMonth(), first = new Date(y, m, 1).getDay(), n = new Date(y, m + 1, 0).getDate();
    var today = new Date(); today.setHours(0, 0, 0, 0);
    var wd = []; for (var k = 0; k < 7; k++) wd.push(new Date(2023, 0, 1 + k).toLocaleDateString(LOC, { weekday: 'narrow' }));
    var h = '<div class="hd"><button type="button" data-mv="-1" aria-label="' + X('Previous month', 'الشهر اللي قبل') + '">‹</button><span>' +
      month.toLocaleDateString(LOC, { month: 'long', year: 'numeric' }) + '</span><button type="button" data-mv="1" aria-label="' + X('Next month', 'الشهر الياي') + '">›</button></div><div class="gr">' +
      wd.map(function (w) { return '<span>' + w + '</span>'; }).join('');
    for (var b = 0; b < first; b++) h += '<i></i>';
    for (var day = 1; day <= n; day++) {
      var d = new Date(y, m, day), ok = d >= today && openDay(d);
      h += '<button type="button" data-d="' + iso(d) + '"' + (iso(d) === iso(sel) ? ' class="on"' : '') + (ok ? '' : ' disabled') + '>' + day + '</button>';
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
    if (b.dataset.v) { view = b.dataset.v; if (view === 'today') { setDay(new Date()); return; } draw(); }
    else if (b.dataset.d) setDay(new Date(b.dataset.d + 'T00:00'));
    else if (b.dataset.mv) { month.setMonth(month.getMonth() + +b.dataset.mv); var now = new Date(); if (month < new Date(now.getFullYear(), now.getMonth(), 1)) month = new Date(now.getFullYear(), now.getMonth(), 1); drawMonth(); }
    else if (b.dataset.jump || b.id === 'pkSoonGo') {
      var jv = (b.dataset.jump || b.dataset.v2).split('|'); setDay(new Date(jv[0] + 'T00:00'));
      $('tm').value = jv[1]; $('tm').dispatchEvent(new Event('change')); drawTimes();
      if (b.id === 'pkSoonGo' && typeof step === 'function') { try { if (typeof dayCheck !== 'function' || dayCheck()) step(3); } catch (e) {} }
    }
    else if (b.dataset.t) { $('tm').value = b.dataset.t; $('tm').dispatchEvent(new Event('change')); drawTimes(); }
    else if (b.id === 'pkWait') {
      var msg = X('Hello ' + (C.name || '') + ', please tell me if a time opens on ', 'هلا ' + (C.name || '') + '، خبروني لو انفتح وقت يوم ') +
        sel.toLocaleDateString(LOC, { weekday: 'long', day: 'numeric', month: 'long' }) + X(' for ', ' لـ ') + ($('sv') ? $('sv').value : '') + '.';
      window.open('https://wa.me/' + C.phone + '?text=' + encodeURIComponent(msg), '_blank');
    }
  });
  // start on the first day that is open
  (function () { var d = new Date(); for (var i = 0; i < 14 && !openDay(d); i++) d.setDate(d.getDate() + 1); sel = d; $('dt').value = iso(d); })();
  draw();
  (function () {
    var so = nextOpening(new Date()), el = $('pkSoon');
    if (!so) { el.hidden = true; return; }
    el.innerHTML = '<span>' + X('Soonest free time: ', 'أقرب وقت فاضي: ') + '<b>' + esc(dayName(so.d)) + ' · ' + so.t + '</b></span><button type="button" id="pkSoonGo" data-v2="' + iso(so.d) + '|' + so.t + '">' + X('Book this', 'احجز هذا') + '</button>';
  })();

  /* ---------- summary line: months spelled out, never 2026-12-18 ---------- */
  var sum = $('sum');
  if (sum) new MutationObserver(function () {
    var m = /(\d{4})-(\d{2})-(\d{2})/.exec(sum.textContent); if (!m) return;
    sum.textContent = sum.textContent.replace(m[0], dayName(new Date(+m[1], +m[2] - 1, +m[3])));
  }).observe(sum, { childList: true, characterData: true, subtree: true });

  /* ---------- confirmation card people can screenshot ---------- */
  var ok = $('ok');
  if (ok) new MutationObserver(function () {
    if (!ok.classList.contains('show') || ok.querySelector('.cc')) return;
    var otx = $('okText'), om = otx && /(\d{4})-(\d{2})-(\d{2})/.exec(otx.textContent);
    if (om) otx.textContent = otx.textContent.replace(om[0], dayName(new Date(+om[1], +om[2] - 1, +om[3])));
    var ref = 'PX-' + Math.random().toString(36).slice(2, 7).toUpperCase();
    var d = $('dt').value ? new Date($('dt').value + 'T00:00') : null;
    var cc = document.createElement('div'); cc.className = 'cc';
    cc.innerHTML = '<div class="cch"><span>' + esc(C.name || '') + '</span><small>' + X('Reference', 'رقم المرجع') + ' <b>' + ref + '</b></small></div>' +
      '<p class="ccs">' + esc($('sv') ? $('sv').value : '') + '</p><p class="cct">' + (d ? esc(dayName(d)) : '') + ' · ' + esc($('tm').value) + '</p>' +
      '<ol class="ccn"><li>' + X('Your request goes to ' + (C.name || 'the business') + '.', 'طلبك يوصل لـ ' + (C.name || 'المكان') + '.') + '</li><li>' + X('They confirm it with you. Until then it is a request, not a booking.', 'يأكدونه وياك. لين ذاك الوقت هو طلب، مب حجز.') + '</li><li>' + X('Add it to your calendar so you get a reminder.', 'ضيفه لتقويمك عشان يوصلك تذكير.') + '</li></ol>';
    ok.insertBefore(cc, ok.querySelector('p') || null);
  }).observe(ok, { attributes: true, attributeFilter: ['class'] });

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
  // what a sentence asks for: service option, day, time (no side effects; used by voice and by the chat)
  function parseSay(raw) {
    var t = String(raw || '').replace(/[٠-٩]/g, function (c) { return AD.indexOf(c); }).toLowerCase();
    var r = { o: null, d: null, tt: null };
    var sv = $('sv');
    if (sv) {
      var best = null, score = 0;
      [].forEach.call(sv.options, function (o) {
        var w = o.text.toLowerCase().split(/[\s()\-–,]+/).filter(function (x) { return x.length > 2; });
        var s = w.filter(function (x) { return t.indexOf(x) >= 0; }).length / (w.length || 1);
        if (s > score) { score = s; best = o; }
      });
      if (best && score > 0) r.o = best;
    }
    var now = new Date(); now.setHours(0, 0, 0, 0);
    var EN = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
    var ARD = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
    if (/today|اليوم/.test(t)) r.d = new Date(now);
    else if (/tomorrow|باجر|بكرة|بكره|غدا|غداً/.test(t)) { r.d = new Date(now); r.d.setDate(r.d.getDate() + 1); }
    else for (var i = 0; i < 7; i++) if (t.indexOf(EN[i]) >= 0 || t.indexOf(EN[i].slice(0, 3) + ' ') >= 0 || t.indexOf(ARD[i]) >= 0 || t.indexOf(ARD[i].replace('ال', '')) >= 0) { r.d = new Date(now); r.d.setDate(r.d.getDate() + ((i - r.d.getDay() + 7) % 7 || 7)); break; }
    var m = /(\d{1,2})(?:[:.](\d{2}))?\s*(a\.?m\.?|p\.?m\.?|الصبح|صباحا|صباحاً|العصر|المسا|مساء|مساءً|الليل|بالليل)?/.exec(t.replace(/(at|الساعة|الساعه)\s*/g, ''));
    if (m) {
      var hh = +m[1], mm = m[2] ? +m[2] : 0, ap = m[3] || '';
      if (/p|العصر|المسا|مساء|الليل/.test(ap) && hh < 12) hh += 12;
      else if (/a|الصبح|صباح/.test(ap) && hh === 12) hh = 0;
      else if (!ap && hh < 8) hh += 12;
      if (hh < 24 && mm < 60) r.tt = pad(hh) + ':' + pad(Math.round(mm / 5) * 5 % 60);
    }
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
      else if (navigator.clipboard) navigator.clipboard.writeText(u).then(function () { b.textContent = X('Link copied ✓', 'انسخ الرابط ✓'); });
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

  /* ---------- arrival kit on the confirmation card ---------- */
  if (ok && !C.ev) new MutationObserver(function () {
    var cc = ok.querySelector('.cc'); if (!cc || cc.querySelector('.cca')) return;
    var tm = toMin($('tm').value); if (tm == null) return;
    var q = [C.name, C.city].filter(Boolean).join(' ');
    var a = document.createElement('p'); a.className = 'cca';
    a.innerHTML = X('Arrive by ', 'تعال قبل ') + '<b>' + toT(tm - 10) + '</b>' + X(' (10 minutes early).', ' (بعشر دقايق).') +
      (q ? ' <a href="https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q) + '" target="_blank" rel="noopener">' + X('Open the map', 'افتح الخريطة') + '</a>' : '');
    cc.appendChild(a);
  }).observe(ok, { childList: true, subtree: true });

  /* ---------- "my usual": a returning visitor books the same thing in one tap ---------- */
  // kept only in this visitor's own browser, for this page; "Not me" forgets it
  var UK = 'phxb_usual:' + location.pathname + ':' + (C.name || '');
  var getU = function () { try { return JSON.parse(localStorage.getItem(UK) || 'null'); } catch (e) { return null; } };
  if (ok) new MutationObserver(function () {
    if (!ok.classList.contains('show')) return;
    try { localStorage.setItem(UK, JSON.stringify({ s: $('sv') ? $('sv').value : '', t: $('tm').value, n: ($('nm') || {}).value || '', p: ($('ph') || {}).value || '' })); } catch (e) {}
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
        '<b>' + esc(U.s) + ' · ' + esc(dayName(pick.d)) + ' · ' + pick.t + '</b><small>' + X('Saved on this device only.', 'محفوظ في جهازك بس.') + '</small></div>' +
        '<div class="r"><button type="button" id="usGo">' + X('Book my usual', 'احجز المعتاد') + '</button><button type="button" class="l" id="usNo">' + X('Not me', 'مب أنا') + '</button></div>';
      form.insertBefore(bar, form.firstChild);
      $('usGo').onclick = function () {
        $('sv').value = U.s; setDay(pick.d); $('tm').value = pick.t; $('tm').dispatchEvent(new Event('change')); drawTimes();
        if ($('nm') && !$('nm').value) $('nm').value = U.n || ''; if ($('ph') && !$('ph').value) $('ph').value = U.p || '';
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
      '<p class="prq">' + X('Language you would like to speak', 'اللغة اللي تبا تتكلم فيها') + '</p><div class="prc" role="group">' + LNG.map(function (x, i) { return chip('l', x[0], x[1], i === 0); }).join('') + '</div>' +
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
    var hb = document.createElement('div'); hb.className = 'ccu ihr'; hb.setAttribute('role', 'region'); hb.setAttribute('aria-label', X('Check in', 'سجّل وصولك'));
    hb.innerHTML = '<div>' + X('Your booking today: ', 'موعدك اليوم: ') + '<b>' + esc(b.s) + ' · ' + esc(b.t) + '</b><small>' + X('Tell them you have arrived.', 'خبرهم إنك وصلت.') + '</small></div>' +
      '<div class="r"><button type="button" data-here="in">' + X('I’m here', 'وصلت') + '</button><button type="button" data-here="car">' + X('I’m waiting in my car', 'أنا أنتظر في السيارة') + '</button></div>';
    form.insertBefore(hb, form.firstChild);
    hb.addEventListener('click', function (e) {
      var k = e.target.closest('[data-here]'); if (!k) return;
      var msg = X('Hello ' + (C.name || '') + ', I have arrived for my ' + b.t + ' ' + b.s + (b.ref ? ' (' + b.ref + ')' : '') + '. ', 'هلا ' + (C.name || '') + '، وصلت لموعدي الساعة ' + b.t + ' ' + b.s + (b.ref ? ' (' + b.ref + ')' : '') + '. ') +
        (k.dataset.here === 'car' ? X('I am waiting in my car. Please message me when it is my turn.', 'أنا أنتظر في السيارة، طرشولي لين ييي دوري.') : X('I am at the reception.', 'أنا عند الاستقبال.'));
      window.open('https://wa.me/' + C.phone + '?text=' + encodeURIComponent(msg), '_blank');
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
      window.open('https://wa.me/' + C.phone + '?text=' + encodeURIComponent(msg), '_blank');
      e.target.textContent = X('Sent ✓', 'انرسل ✓');
    });
  })();
  if (WD && ok && !C.ev) new MutationObserver(function () {
    var cc = ok.querySelector('.cc'); if (!cc || cc.querySelector('.ccw')) return;
    var p = document.createElement('p'); p.className = 'ccw';
    p.textContent = X('Covered: if the same problem comes back within ' + WD + ' days, you can book a free return visit from this page.', 'مضمون: لو رجعت نفس المشكلة خلال ' + WD + ' يوم، تقدر تحجز زيارة مجانية من هالصفحة.');
    cc.appendChild(p);
  }).observe(ok, { childList: true, subtree: true });
  /* ---------- chat to book: an assistant that talks the visitor through the booking ---------- */
  // Like an AI agent for estate agents that finds the right home and books the viewing, but for any business:
  // it asks one thing at a time, shows choices and free times inside the chat, and fills the same form.
  // It runs on this page only and sends nothing: the visitor taps Send, and WhatsApp opens as usual.
  (function () {
    var sv = $('sv'); if (!sv || typeof window.step !== 'function') return;
    var NAME = C.name || X('us', 'عندنا');
    var svcs = [].map.call(document.querySelectorAll('.svc'), function (c) { return { n: c.dataset.s, p: ((c.querySelector('span') || {}).textContent || '').trim() }; });
    if (!svcs.length) svcs = [].map.call(sv.options, function (o) { return { n: o.text, p: '' }; });
    var Q = { s: '', d: null, t: '', n: '', p: '', x: null, stage: 'what', want: '' };

    var fab = document.createElement('button'); fab.type = 'button'; fab.className = 'cbf';
    fab.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1.1-4.6A8 8 0 1 1 21 12z"/></svg><span>' + X('Chat to book', 'احجز بالدردشة') + '</span>';
    var pn = document.createElement('div'); pn.className = 'cbp'; pn.hidden = true;
    pn.setAttribute('role', 'dialog'); pn.setAttribute('aria-label', X('Chat to book', 'احجز بالدردشة'));
    pn.innerHTML = '<div class="cbh"><div><b>' + esc(C.name || X('Booking', 'الحجز')) + '</b><small>' + X('Booking assistant · nothing is sent until you tap Send', 'مساعد الحجز · ما ينرسل شي إلا لين تضغط إرسال') + '</small></div><button type="button" class="cbx" aria-label="' + X('Close', 'سكّر') + '">✕</button></div>' +
      '<div class="cbl" aria-live="polite"></div>' +
      '<form class="cbi"><input type="text" maxlength="200" dir="auto" aria-label="' + X('Your message', 'رسالتك') + '" placeholder="' + X('Type or tap a choice…', 'اكتب أو اختار…') + '">' +
      (SR ? '<button type="button" class="cbm" aria-label="' + X('Speak', 'تكلم') + '"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg></button>' : '') +
      '<button type="submit" class="cbs" aria-label="' + X('Send message', 'أرسل') + '">➤</button></form>';
    document.body.appendChild(fab); document.body.appendChild(pn);
    var log = pn.querySelector('.cbl'), inp = pn.querySelector('.cbi input');

    var say = function (html, chips) {
      log.querySelectorAll('.cbc').forEach(function (c) { c.remove(); });
      var m = document.createElement('div'); m.className = 'cbb'; m.innerHTML = html; log.appendChild(m);
      if (chips && chips.length) {
        var c = document.createElement('div'); c.className = 'cbc';
        c.innerHTML = chips.map(function (x) { return '<button type="button" data-a="' + esc(x[0]) + '"' + (x[2] ? ' class="' + x[2] + '"' : '') + '>' + x[1] + '</button>'; }).join('');
        log.appendChild(c);
      }
      log.scrollTop = log.scrollHeight;
    };
    var me = function (txt) { var m = document.createElement('div'); m.className = 'cbb me'; m.setAttribute('dir', 'auto'); m.textContent = txt; log.appendChild(m); log.scrollTop = log.scrollHeight; };
    var dayKey = function (d) { return 'd:' + iso(d); };
    var svcChips = function () { return svcs.slice(0, 8).map(function (v) { return ['s:' + v.n, '<b>' + esc(v.n) + '</b>' + (v.p ? '<small>' + esc(v.p) + '</small>' : ''), 'card']; }); };

    function next() {
      if (!Q.s) {
        Q.stage = 'what';
        return say(X('Hello, I’m the booking assistant for ', 'هلا، أنا مساعد الحجز لـ ') + '<b>' + esc(NAME) + '</b>. ' + (C.re ? X('Are you looking to rent, buy, or see a place? Choose one, or just tell me what you need.', 'تدوّر إيجار، شراء، ولا تبا تشوف مكان؟ اختار، أو قول لي شو تبا.') : X('What would you like to book? Choose one, or tell me in your own words.', 'شو تبا تحجز؟ اختار، أو قول لي بكلامك.')),
          svcChips());
      }
      if (!Q.d) {
        Q.stage = 'day';
        var o = nextOpenings(new Date(), 5);
        return say(X('Which day suits you? These days have free times:', 'أي يوم يناسبك؟ هذي الأيام فيها أوقات فاضية:'),
          o.map(function (a) { return [dayKey(a.d), esc(dayName(a.d))]; }).concat([['soon', X('The soonest free time', 'أقرب وقت فاضي')]]));
      }
      var r = times(Q.d).list;
      if (!r.length) {
        Q.d = null; Q.stage = 'day';
        var alt = nextOpenings(new Date(), 3);
        return say(X('That day has no free times. These are free instead:', 'هاليوم ما فيه أوقات فاضية. هذي فاضية بدالها:'), alt.map(function (a) { return ['j:' + iso(a.d) + '|' + a.t, esc(dayName(a.d)) + ' · ' + a.t]; }));
      }
      if (!Q.t || r.indexOf(Q.t) < 0) {
        Q.stage = 'time';
        var head = X('Free times on ', 'الأوقات الفاضية يوم ') + '<b>' + esc(dayName(Q.d)) + '</b>:';
        var list = r;
        if (Q.t) {
          var w = toMin(Q.t);
          head = '<b>' + esc(Q.t) + '</b>' + X(' is not free that day. The closest free times:', ' مب فاضي هاليوم. أقرب الأوقات الفاضية:');
          list = r.slice().sort(function (a, b) { return Math.abs(toMin(a) - w) - Math.abs(toMin(b) - w); }).slice(0, 6).sort();
          Q.t = '';
        }
        return say(head, list.slice(0, 10).map(function (t) { return ['t:' + t, t]; }).concat([['day', X('Another day', 'يوم ثاني')]]));
      }
      if (!Q.n) { Q.stage = 'name'; return say(X('Great: ', 'تمام: ') + '<b>' + esc(Q.s) + ' · ' + esc(dayName(Q.d)) + ' · ' + Q.t + '</b>. ' + X('What name should I put it under?', 'باسم منو أحجز؟')); }
      if (!Q.p) { Q.stage = 'phone'; return say(X('And your phone number, so ' + NAME + ' can confirm with you?', 'وشو رقمك، عشان ' + NAME + ' يأكدون وياك؟')); }
      if (Q.x === null) {
        Q.stage = 'extra';
        return say(C.re ? X('Anything to add? For example the area, your budget, and how many bedrooms.', 'تبا تضيف شي؟ مثلاً المنطقة، الميزانية، وكم غرفة.') : X('Anything they should know? You can skip this.', 'في شي لازم يعرفونه؟ تقدر تتخطاه.'), [['x:', X('No, that’s all', 'لا، بس')]]);
      }
      Q.stage = 'review';
      say('<b>' + X('Please check:', 'تأكد لو سمحت:') + '</b><ul class="cbr"><li>' + esc(Q.s) + '</li><li>' + esc(dayName(Q.d)) + ' · ' + Q.t + '</li><li dir="auto">' + esc(Q.n) + ' · <span dir="ltr">' + esc(Q.p) + '</span></li>' + (Q.x ? '<li dir="auto">' + esc(Q.x) + '</li>' : '') + '</ul>' +
        X('This is a request. ' + NAME + ' confirms it with you.', 'هذا طلب، و' + NAME + ' يأكدونه وياك.'),
        [['send', C.phone ? X('Send my request on WhatsApp', 'أرسل طلبي في الواتساب') : X('Send my request', 'أرسل طلبي'), 'go'], ['chg:s', X('Change service', 'غيّر الخدمة')], ['chg:d', X('Change day or time', 'غيّر اليوم أو الوقت')]]);
    }

    function fillAndSend() {
      sv.value = Q.s; sv.dispatchEvent(new Event('change'));
      setDay(Q.d); $('tm').value = Q.t; $('tm').dispatchEvent(new Event('change'));
      var nm = $('nm'), ph = $('ph'), nt = $('nt');
      if (nm) nm.value = Q.n; if (ph) ph.value = Q.p;
      if (nt && Q.x) nt.value = (nt.value ? nt.value + '\n' : '') + Q.x;
      window.step(3);
      var miss = [].filter.call(form.querySelectorAll('.stp[data-st="3"] input,.stp[data-st="3"] select,.stp[data-st="3"] textarea'), function (e) { return !e.checkValidity(); });
      if (miss.length) {
        say(X('Almost done. I filled in the form for you; please add the last details there and tap the button.', 'باقي شوي. عبّيت لك النموذج، كمّل آخر التفاصيل هناك واضغط الزر.'), [['close', X('Go to the form', 'روح للنموذج'), 'go']]);
        return;
      }
      if (form.requestSubmit) form.requestSubmit(); else form.dispatchEvent(new Event('submit', { cancelable: true }));
      setTimeout(function () {
        var ref = ((ok && ok.querySelector('.cch b')) || {}).textContent || '';
        say('✓ ' + X('Your request is ready', 'طلبك جاهز') + (ref ? ' (' + esc(ref) + ')' : '') + '. ' + (C.phone ? X('WhatsApp opens so you can send it to ' + NAME + '.', 'الواتساب بيفتح عشان ترسله لـ ' + NAME + '.') : X(NAME + ' will contact you to confirm.', NAME + ' بيتواصلون وياك عشان يأكدون.')), [['close', X('See it on the page', 'شوفه في الصفحة')]]);
      }, 150);
    }

    function act(a) {
      if (a.indexOf('s:') === 0) { Q.s = a.slice(2); }
      else if (a.indexOf('d:') === 0) { var p = a.slice(2).split('-'); Q.d = new Date(+p[0], +p[1] - 1, +p[2]); Q.t = ''; }
      else if (a.indexOf('j:') === 0) { var b = a.slice(2).split('|'), q = b[0].split('-'); Q.d = new Date(+q[0], +q[1] - 1, +q[2]); Q.t = b[1]; }
      else if (a === 'soon') { var o = nextOpening(new Date()); if (o) { Q.d = o.d; Q.t = o.t; } }
      else if (a.indexOf('t:') === 0) { Q.t = a.slice(2); }
      else if (a === 'day') { Q.d = null; Q.t = ''; }
      else if (a === 'x:') { Q.x = ''; }
      else if (a === 'chg:s') { Q.s = ''; }
      else if (a === 'chg:d') { Q.d = null; Q.t = ''; }
      else if (a === 'send') { return fillAndSend(); }
      else if (a === 'close') { close(); var tgt = (ok && ok.classList.contains('show')) ? ok : $('book'); if (tgt) tgt.scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
      next();
    }

    function hear(text) {
      text = String(text || '').trim(); if (!text) return; me(text);
      if (Q.stage === 'name') { Q.n = text.slice(0, 60); return next(); }
      if (Q.stage === 'phone') {
        var digits = text.replace(/[٠-٩]/g, function (c) { return AD.indexOf(c); }).replace(/[^\d+]/g, '');
        if (digits.replace(/\D/g, '').length < 7) return say(X('That doesn’t look like a phone number. Please type it again, e.g. 050 123 4567.', 'هذا مب رقم تلفون. اكتبه مرة ثانية، مثلاً 050 123 4567.'));
        Q.p = digits.slice(0, 16); return next();
      }
      if (Q.stage === 'extra') { Q.x = /^(no|nope|nothing|that'?s all|لا|ما في|بس)$/i.test(text) ? '' : text.slice(0, 300); return next(); }
      var r = parseSay(text), got = false;
      if (r.o) { Q.s = r.o.text; got = true; }
      if (r.d) { Q.d = r.d; got = true; }
      if (r.tt && (r.d || Q.d || Q.stage === 'time')) { Q.t = r.tt; got = true; }
      if (!got && Q.stage === 'what') { Q.note = text.slice(0, 200); return say(X('Thanks, I’ll pass that on to ' + NAME + '. Which of these is closest?', 'شكراً، بوصلها لـ ' + NAME + '. أي وحدة من هذي أقرب لطلبك؟'), svcChips()); }
      if (!got) return say(X('Sorry, I didn’t catch that. You can tap a choice, or write something like “Thursday at 4 pm”.', 'آسف، ما فهمت عليك. اختار من الخيارات، أو اكتب مثلاً «الخميس الساعة ٤ العصر».'));
      next();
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
    log.addEventListener('click', function (e) { var b = e.target.closest('[data-a]'); if (!b) return; me(b.textContent.replace(/\s+/g, ' ').trim()); act(b.dataset.a); });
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
      var orig = nt.value; nt.value = (orig ? orig + '\n' : '') + X('They wrote: ', 'كتبوا: ') + Q.note;
      setTimeout(function () { nt.value = orig; }, 0);
    }, true);
  })();
})();

