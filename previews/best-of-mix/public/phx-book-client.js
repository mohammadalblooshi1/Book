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
    '.pk{margin:0 0 14px}.pkv{display:inline-flex;gap:4px;background:var(--bg);border:1px solid var(--line);border-radius:999px;padding:4px;margin-bottom:12px}' +
    '.pkv button{border:0;background:none;border-radius:999px;padding:7px 14px;font:600 14px inherit;color:var(--mut);cursor:pointer}.pkv button[aria-selected=true]{background:var(--c);color:#fff}' +
    '.pkd{display:flex;gap:6px;overflow-x:auto;padding-bottom:4px;margin-bottom:10px;scrollbar-width:thin}' +
    '.pkd button{flex:none;min-width:64px;border:1px solid var(--line);background:#fff;border-radius:14px;padding:8px 10px;font:inherit;cursor:pointer;text-align:center;line-height:1.25;color:var(--ink)}' +
    '.pkd button small{display:block;color:var(--mut);font-size:12px}.pkd button b{font-size:17px}' +
    '.pkd button.on{border-color:var(--c);box-shadow:inset 0 0 0 1px var(--c)}.pkd button:disabled{opacity:.45;cursor:not-allowed}' +
    '.pkm{border:1px solid var(--line);border-radius:16px;padding:10px;margin-bottom:10px}.pkm .hd{display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;font-weight:600}' +
    '.pkm .hd button{border:1px solid var(--line);background:#fff;border-radius:10px;width:34px;height:34px;cursor:pointer;font:inherit;color:var(--ink)}' +
    '.pkm .gr{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;text-align:center}.pkm .gr span{font-size:12px;color:var(--mut)}' +
    '.pkm .gr button{border:0;background:none;border-radius:10px;padding:8px 0;font:inherit;cursor:pointer;color:var(--ink)}.pkm .gr button:hover{background:var(--bg)}' +
    '.pkm .gr button.on{background:var(--c);color:#fff}.pkm .gr button:disabled{color:#B9AEA4;cursor:not-allowed;background:none;text-decoration:line-through}' +
    '.pkt{display:grid;grid-template-columns:repeat(auto-fill,minmax(78px,1fr));gap:6px}' +
    '.pkt button{border:1px solid var(--line);background:#fff;border-radius:12px;padding:9px 0;font:600 15px inherit;cursor:pointer;color:var(--ink)}.pkt button:hover{border-color:var(--c)}' +
    '.pkt button.on{background:var(--c);border-color:var(--c);color:#fff}' +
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

  /* ---------- picker ---------- */
  var pk = document.createElement('div'); pk.className = 'pk';
  pk.innerHTML = '<div class="pkv" role="tablist" aria-label="' + X('How to see free times', 'طريقة عرض الأوقات') + '">' +
    '<button type="button" role="tab" data-v="today">' + X('Today', 'اليوم') + '</button>' +
    '<button type="button" role="tab" data-v="week">' + X('This week', 'هالأسبوع') + '</button>' +
    '<button type="button" role="tab" data-v="cal">' + X('Calendar', 'التقويم') + '</button></div>' +
    '<div class="pkd" hidden></div><div class="pkm" hidden></div>' +
    '<p class="pkn" id="pkHead" aria-live="polite"></p><div class="pkt" role="group" aria-label="' + X('Free times', 'الأوقات الفاضية') + '"></div>' +
    (C.phone ? '<button type="button" class="pkw" id="pkWait">' + X('No time that suits you? Tell me if one opens', 'ما لقيت وقت يناسبك؟ خبرني لين ينفتح وقت') + '</button>' : '');
  s2.insertBefore(pk, s2.firstChild);
  var old = s2.querySelector('.tqs'); if (old) old.hidden = true;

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
    if (r.h.closed) { H.innerHTML = esc(label) + ' · ' + X('Closed', 'مسكّر') + note; T.innerHTML = ''; return; }
    if (!r.list.length) { H.innerHTML = esc(label) + ' · ' + X('No free times left', 'ما في أوقات فاضية') + note; T.innerHTML = ''; return; }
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

  /* ---------- book by voice ---------- */
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (SR) {
    var vb = document.createElement('div'); vb.className = 'vbx';
    var vlang = AR ? 'ar-AE' : 'en-US';
    vb.innerHTML = '<button type="button" id="vbGo"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>' + X('Book by voice', 'احجز بصوتك') + '</button>' +
      '<button type="button" class="l" id="vbLang" aria-label="' + X('Language you speak', 'اللغة اللي بتتكلم فيها') + '">' + (AR ? 'عربي' : 'English') + '</button>' +
      '<span class="h" id="vbH" aria-live="polite">' + X('Say it like: “Haircut tomorrow at 5 pm”', 'قول مثلاً: «قص شعر باجر الساعة ٥ المسا»') + '</span>';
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
  function understand(raw) {
    var t = raw.replace(/[٠-٩]/g, function (c) { return AD.indexOf(c); }).toLowerCase();
    var got = [];
    // service: the option sharing the most words with what was said
    var sv = $('sv');
    if (sv) {
      var best = null, score = 0;
      [].forEach.call(sv.options, function (o) {
        var w = o.text.toLowerCase().split(/[\s()\-–,]+/).filter(function (x) { return x.length > 2; });
        var s = w.filter(function (x) { return t.indexOf(x) >= 0; }).length / (w.length || 1);
        if (s > score) { score = s; best = o; }
      });
      if (best && score > 0) { sv.value = best.value; got.push(best.text); }
    }
    // day
    var d = null, now = new Date(); now.setHours(0, 0, 0, 0);
    var EN = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
    var ARD = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
    if (/today|اليوم/.test(t)) d = new Date(now);
    else if (/tomorrow|باجر|بكرة|بكره|غدا|غداً/.test(t)) { d = new Date(now); d.setDate(d.getDate() + 1); }
    else for (var i = 0; i < 7; i++) if (t.indexOf(EN[i]) >= 0 || t.indexOf(ARD[i]) >= 0 || t.indexOf(ARD[i].replace('ال', '')) >= 0) { d = new Date(now); d.setDate(d.getDate() + ((i - d.getDay() + 7) % 7 || 7)); break; }
    if (d) { setDay(d); got.push(d.toLocaleDateString(LOC, { weekday: 'long', day: 'numeric', month: 'long' })); }
    // time
    var m = /(\d{1,2})(?:[:.](\d{2}))?\s*(a\.?m\.?|p\.?m\.?|الصبح|صباحا|صباحاً|العصر|المسا|مساء|مساءً|الليل|بالليل)?/.exec(t.replace(/(at|الساعة|الساعه)\s*/g, ''));
    if (m) {
      var hh = +m[1], mm = m[2] ? +m[2] : 0, ap = m[3] || '';
      if (/p|العصر|المسا|مساء|الليل/.test(ap) && hh < 12) hh += 12;
      else if (/a|الصبح|صباح/.test(ap) && hh === 12) hh = 0;
      else if (!ap && hh < 8) hh += 12;
      if (hh < 24 && mm < 60) { var tt = pad(hh) + ':' + pad(Math.round(mm / 5) * 5 % 60); $('tm').value = tt; $('tm').dispatchEvent(new Event('change')); drawTimes(); got.push(tt); }
    }
    $('vbH').innerHTML = X('I heard: ', 'سمعت: ') + '“' + esc(raw) + '”' + (got.length ? ' → <b>' + esc(got.join(' · ')) + '</b>' : X(' Please choose below.', ' اختار من تحت.'));
    if (d && m && typeof step === 'function') { try { if ($('dt').checkValidity() && (typeof dayCheck !== 'function' || dayCheck())) step(3); else step(2); } catch (e) {} }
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
})();
