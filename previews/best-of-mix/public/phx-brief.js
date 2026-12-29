/* PHONIEX one-minute briefing: today, tomorrow and renewals that need you soon.
   Shown as a short card on the chat's welcome screen; "Play" reads it out with the device's own voice
   while the phoenix talks and each line lights up as it is spoken. Uses only what is saved on this device. */
(function () {
  var A = window.PHX_A; if (!A) return;
  var AR = function () { return document.documentElement.lang === 'ar'; };
  var L = function (en, ar) { return AR() ? ar : en; };
  var esc = A.esc || function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var TZ = 'Asia/Dubai';
  var ymdOf = function (d) { return new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' }).format(d); };
  var timeOf = function (d) { return d.toLocaleTimeString(AR() ? 'ar-AE' : 'en-GB', { timeZone: TZ, hour: 'numeric', minute: '2-digit' }); };
  var canSpeak = 'speechSynthesis' in window && typeof window.SpeechSynthesisUtterance === 'function';

  var st = document.createElement('style');
  st.textContent =
    '.brf{max-width:560px;margin:18px auto 0;text-align:start;background:#fff;border:1px solid var(--line,#E8DCCB);border-radius:18px;padding:14px 16px;box-shadow:0 8px 24px rgba(60,40,20,.06)}' +
    '.brf .bh{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}.brf .bh b{font-size:15px}.brf .bh small{display:block;color:var(--dim,#6B5A4B);font-size:13px;font-weight:400}' +
    '.brf .bp{display:inline-flex;align-items:center;gap:8px;border:0;border-radius:999px;padding:8px 14px;font-weight:600;font-size:14px;font-family:inherit;cursor:pointer;background:var(--or2,#B54708);color:#fff}' +
    '.brf .bp svg{width:14px!important;height:14px!important;flex:none}.brf ol{list-style:none;margin:10px 0 0;padding:0;display:grid;gap:4px}.brf li{padding:6px 10px;border-radius:10px;font-size:14.5px;line-height:1.5;color:var(--ink,#16120F);transition:background .25s}' +
    '.brf li.on{background:#FFF1DE;box-shadow:inset 3px 0 0 var(--or2,#B54708)}html[dir=rtl] .brf li.on{box-shadow:inset -3px 0 0 var(--or2,#B54708)}' +
    '.brf .bn{margin:8px 0 0;font-size:12.5px;color:var(--dim,#6B5A4B)}';
  document.head.appendChild(st);

  function lines() {
    var now = new Date(), td = ymdOf(now), tm = ymdOf(new Date(now.getTime() + 864e5));
    var up = (A.upcoming ? A.upcoming() : []).filter(function (x) { return x.s.getTime() >= now.getTime() - 15 * 6e4; });
    var title = function (x) { return (x.it.data && x.it.data.title) || x.it.title || L('a plan', 'موعد'); };
    var sent = function (x) { return x.it.type === 'appointment' && x.it.data && x.it.data.status === 'sent' ? L(' (request sent, not yet confirmed)', ' (طلب مرسل، للحين ما تأكد)') : ''; };
    var today = up.filter(function (x) { return ymdOf(x.s) === td; }), tmr = up.filter(function (x) { return ymdOf(x.s) === tm; });
    var out = [];
    var h = +new Intl.DateTimeFormat('en-GB', { timeZone: TZ, hour: 'numeric', hourCycle: 'h23' }).format(now);
    out.push(h < 12 ? L('Good morning. Here is your day.', 'صباح الخير. هذا يومك.') : h < 18 ? L('Good afternoon. Here is the rest of your day.', 'مساء الخير. هذا باقي يومك.') : L('Good evening. Here is what is next.', 'مساء الخير. هذا اللي جاي.'));
    if (today.length) {
      out.push(L('Today you have ' + today.length + (today.length === 1 ? ' plan.' : ' plans.'), 'اليوم عندك ' + (today.length === 1 ? 'موعد واحد.' : today.length === 2 ? 'موعدين.' : today.length + ' مواعيد.')));
      today.slice(0, 4).forEach(function (x) { out.push(timeOf(x.s) + ' · ' + title(x) + sent(x)); });
    } else out.push(L('Nothing planned for the rest of today.', 'ما عندك شي باقي اليوم.'));
    if (tmr.length) out.push(L('Tomorrow: ', 'باچر: ') + tmr.slice(0, 3).map(function (x) { return timeOf(x.s) + ' ' + title(x); }).join(L(', ', '، ')) + (tmr.length > 3 ? L(' and more.', ' وغيرها.') : '.'));
    var ren = (A.items || []).filter(function (it) { return it.type === 'renewal' && it.data && /^\d{4}-\d{2}-\d{2}$/.test(it.data.expiry || ''); })
      .map(function (it) { return { it: it, left: Math.round((new Date(it.data.expiry + 'T00:00:00+04:00') - new Date(td + 'T00:00:00+04:00')) / 864e5) }; })
      .filter(function (r) { return r.left <= 30; }).sort(function (a, b) { return a.left - b.left; });
    ren.slice(0, 2).forEach(function (r) {
      out.push(r.left < 0 ? L(r.it.title + ' has expired. Let us renew it.', r.it.title + ' منتهي. خلنا نجدده.') : L(r.it.title + ' runs out in ' + r.left + (r.left === 1 ? ' day.' : ' days.'), r.it.title + ' ينتهي بعد ' + r.left + ' يوم.'));
    });
    /* waiting for you: open booking requests not yet confirmed, and actions from recent meetings */
    var wait = [];
    try {
      for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k.indexOf('phxb_req:') !== 0) continue;
        var r = JSON.parse(localStorage.getItem(k) || 'null'); if (!r || r.k >= 2 || !r.d || new Date(r.d + 'T23:59:00+04:00') < now) continue;
        var place = k.split(':').slice(2).join(':') || L('the place', 'المكان'), dn = new Date(r.d + 'T12:00:00+04:00').toLocaleDateString(AR() ? 'ar-AE-u-nu-latn' : 'en-GB', { timeZone: TZ, weekday: 'short', day: 'numeric', month: 'short' });
        wait.push(L('Still waiting for ' + place + ' to confirm ' + (r.s || 'your booking') + ' on ' + dn + ' at ' + r.t + '.', 'للحين ننتظر ' + place + ' يأكدون ' + (r.s || 'حجزك') + ' يوم ' + dn + ' الساعة ' + r.t + '.')); }
    } catch (e) {}
    try {
      JSON.parse(localStorage.getItem('phx_minutes') || '[]').filter(function (m) { return m && m.at && now - m.at < 7 * 864e5; }).slice(0, 3).forEach(function (m) {
        ((m.m && m.m.actions) || []).slice(0, 2).forEach(function (x) { var t = String(x.task || x).trim(); if (!t) return;
          wait.push(L('From ' + (m.title || 'your meeting') + ': ', 'من ' + (m.title || 'اجتماعك') + ': ') + t + (x.owner ? ' (' + x.owner + ')' : '')); });
      });
    } catch (e) {}
    if (wait.length) { out.push(L('Waiting for you:', 'ينتظرك:')); wait.slice(0, 3).forEach(function (w) { out.push(w); }); }
    out.empty = !today.length && !tmr.length && !ren.length && !wait.length;
    return out;
  }

  var playing = false;
  function stop(box) {
    playing = false; try { speechSynthesis.cancel(); } catch (e) {}
    var av = document.querySelector('.hello .pav'); if (av) av.dataset.st = 'idle';
    if (box) { box.querySelectorAll('li').forEach(function (li) { li.classList.remove('on'); }); var b = box.querySelector('.bp'); if (b) b.innerHTML = playIcon + L('Play briefing', 'شغّل الموجز'); }
  }
  var playIcon = '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4v16l13-8z"/></svg>';
  var stopIcon = '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>';
  function play(box) {
    if (playing) { stop(box); return; }
    var lis = [].slice.call(box.querySelectorAll('li')); if (!lis.length) return;
    playing = true; box.querySelector('.bp').innerHTML = stopIcon + L('Stop', 'وقّف');
    var av = document.querySelector('.hello .pav');
    var vs = speechSynthesis.getVoices() || [], ar = AR(), v = (window.PHX_voiceFor && PHX_voiceFor(ar)) || vs.find(function (x) { return ar ? /^ar/i.test(x.lang) : /^en/i.test(x.lang); });
    var i = 0;
    (function next() {
      if (!playing) return;
      lis.forEach(function (li) { li.classList.remove('on'); });
      if (i >= lis.length) { stop(box); return; }
      var li = lis[i++]; li.classList.add('on'); if (av) av.dataset.st = 'speak';
      var u = new SpeechSynthesisUtterance(li.textContent); u.lang = ar ? 'ar-AE' : 'en-GB'; if (v) u.voice = v; u.rate = window.PHX_rate ? PHX_rate(0.97) : 0.97;
      u.onend = function () { setTimeout(next, 180); }; u.onerror = function () { stop(box); };
      speechSynthesis.speak(u);
    })();
  }

  function mount() {
    var hello = document.querySelector('.hello'); if (!hello || hello.querySelector('.brf')) return;
    var ls = lines(); if (ls.empty) return; // first visit or nothing saved: keep the welcome screen clean
    var box = document.createElement('section'); box.className = 'brf'; box.setAttribute('aria-label', L('Your briefing', 'موجزك'));
    box.innerHTML = '<div class="bh"><div><b>' + L('Your one-minute briefing', 'موجزك في دقيقة') + '</b><small>' + L('From what you saved on this device', 'من اللي حفظته في جهازك') + '</small></div>' +
      (canSpeak ? '<button type="button" class="bp">' + playIcon + L('Play briefing', 'شغّل الموجز') + '</button>' : '') + '</div>' +
      '<ol>' + ls.map(function (t) { return '<li dir="' + (AR() ? 'rtl' : 'ltr') + '">' + esc(t) + '</li>'; }).join('') + '</ol>' +
      (canSpeak ? '<p class="bn">' + L('The voice is your device’s.', 'الصوت من جهازك.') + '</p>' : '');
    var h1 = hello.querySelector('p') || hello.querySelector('h1');
    h1.parentNode.insertBefore(box, h1.nextSibling);
    var b = box.querySelector('.bp'); if (b) b.onclick = function () { play(box); };
  }
  if (document.body.classList.contains('inpanel')) return;
  new MutationObserver(function () { if (!document.querySelector('.hello .brf')) { if (playing) stop(); mount(); } }).observe(document.body, { childList: true, subtree: true });
  mount();
})();
