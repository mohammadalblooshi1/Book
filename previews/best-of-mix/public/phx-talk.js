/* PHONIEX talking phoenix: the avatar in the chat, and "Talk to PHONIEX", a hands-free voice conversation.
   States: idle (gentle float), listening (glow ring), thinking (embers circle), speaking (moves with each word, live captions).
   Voice uses the device's own speech services; PHONIEX receives only the text. */
(function () {
  var AR = window.PHX_LANG === 'ar';
  var L = function (en, ar) { return AR ? ar : en; };
  var IMG = (document.currentScript && document.currentScript.dataset.img) || 'phoenix-avatar.webp';
  var css = `
.pav{position:relative;width:var(--s,40px);height:var(--s,40px);flex:none;display:inline-block}
.pav img{width:100%;height:100%;border-radius:50%;object-fit:cover;display:block;position:relative;z-index:1;box-shadow:0 0 0 1.5px rgba(255,176,72,.55),0 6px 22px rgba(242,107,29,.28)}
.pav::before{content:"";position:absolute;inset:-5px;border-radius:50%;background:radial-gradient(circle,rgba(255,170,60,.38),transparent 68%);opacity:.55;transition:opacity .3s}
.pav::after{content:"";position:absolute;inset:-4px;border-radius:50%;border:2px solid transparent;opacity:0}
.pav[data-st=idle]{animation:pavFloat 4.5s ease-in-out infinite}
.pav[data-st=listen]::before{opacity:1;animation:pavPulse 1.3s ease-in-out infinite}
.pav[data-st=listen]::after{opacity:1;border-color:rgba(76,195,138,.85);animation:pavPulse 1.3s ease-in-out infinite}
.pav[data-st=think]::after{opacity:1;border-color:#FFB347 transparent #F26B1D transparent;animation:pavSpin 1.1s linear infinite}
.pav[data-st=speak]::before{opacity:1}
.pav[data-st=speak] img{animation:pavTalk .9s ease-in-out infinite}
.pav.beat img{transform:scale(1.045) translateY(-1px);transition:transform .09s}
@keyframes pavFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}
@keyframes pavPulse{0%,100%{transform:scale(1);opacity:.65}50%{transform:scale(1.09);opacity:1}}
@keyframes pavSpin{to{transform:rotate(360deg)}}
@keyframes pavTalk{0%,100%{filter:brightness(1)}50%{filter:brightness(1.12) saturate(1.1)}}
.msg.ai>.pav{margin-top:0}
.hello .pav{margin:0 auto 4px}
#talk{position:fixed;inset:0;z-index:90;display:flex;flex-direction:column;background:radial-gradient(120% 80% at 50% 30%,#3A1A08 0%,#160C07 45%,#0B0806 100%);color:#F6EFE8;padding:max(14px,env(safe-area-inset-top)) max(16px,env(safe-area-inset-right)) max(18px,env(safe-area-inset-bottom)) max(16px,env(safe-area-inset-left))}
#talk[hidden]{display:none}
#talk .tt{display:flex;align-items:center;gap:10px}
#talk .tt b{font:600 17px 'DM Sans','Noto Kufi Arabic',sans-serif;flex:1}
#talk .tb{border:1px solid #4A3326;background:rgba(26,20,17,.7);color:#F6EFE8;border-radius:99px;min-height:40px;padding:6px 14px;font:inherit;cursor:pointer}
#talk .stage{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;text-align:center;min-height:0}
#talk .pav{--s:min(46vw,200px)}
#talk .pav.cv{--s:min(78vw,340px)}#talk .pav.cv img{display:none}#talk .pav.cv::before,#talk .pav.cv::after{display:none}
#talk .pav.cv .tcv{width:100%;height:100%;display:block}
#talk .sl{font-size:14px;color:#E2A64B;letter-spacing:.04em;min-height:20px}
#talk .cap{max-width:640px;width:100%;min-height:96px;display:grid;gap:10px}
#talk .you{color:#BCA99B;font-size:16px;min-height:22px}
#talk .you.interim{opacity:.7}
#talk .ai{font:500 clamp(18px,3.6vw,24px)/1.45 'DM Sans','Noto Kufi Arabic',sans-serif;color:#8C7A6E}
#talk .ai span.on{color:#F6EFE8}
#talk .ai span.now{color:#FFB347}
#talk .saved{display:inline-flex;gap:6px;align-items:center;justify-content:center;background:#163A2A;color:#4CC38A;border-radius:99px;padding:4px 12px;font-size:13px;margin:0 auto}
#talk .ctl{display:flex;justify-content:center;align-items:center;gap:18px;padding-top:8px}
#talk .big{width:72px;height:72px;border-radius:50%;border:0;display:grid;place-items:center;cursor:pointer;background:linear-gradient(135deg,#F26B1D,#FF9F43);color:#fff;box-shadow:0 10px 30px rgba(242,107,29,.35)}
#talk .big.off{background:#2E241E;box-shadow:none}
#talk .big svg,#talk .end svg{width:28px;height:28px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
#talk .end{width:56px;height:56px;border-radius:50%;border:1px solid #5A2A22;background:#3A1410;color:#FF8A73;display:grid;place-items:center;cursor:pointer}
#talk .fine{color:#8C7A6E;font-size:12px;text-align:center;margin:10px 0 0}
@media (prefers-reduced-motion:reduce){.pav,.pav::before,.pav::after,.pav img{animation:none!important}}
`;
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  /* the avatar */
  window.PHX_avatar = function (size, state) { return '<span class="pav" data-st="' + (state || 'idle') + '" style="--s:' + size + 'px" aria-hidden="true"><img src="' + IMG + '" alt="" width="' + size + '" height="' + size + '" decoding="async"></span>'; };

  /* talk mode */
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  var canSpeak = 'speechSynthesis' in window && typeof window.SpeechSynthesisUtterance === 'function';
  var anim = null, CUT = IMG.replace(/phoenix-avatar\.webp$/, 'phoenix-cut.webp');
  var box, av, sl, you, ai, saved, micB, rec = null, open = false, paused = false, waiting = false, lang = AR ? 'ar-AE' : 'en-US';
  var MIC = '<svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';
  var MICOFF = '<svg viewBox="0 0 24 24"><path d="M3 3l18 18M9 9v2a3 3 0 0 0 5 2.2M15 10V6a3 3 0 0 0-5.7-1.3M5 11a7 7 0 0 0 11.5 5.3M19 11a7 7 0 0 1-.5 2.6M12 18v3"/></svg>';
  function build() {
    box = document.createElement('div'); box.id = 'talk'; box.hidden = true; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', L('Talk to PHONIEX', 'كلّم العنقاء'));
    box.innerHTML = '<div class="tt"><b>' + L('Talk to PHONIEX', 'كلّم العنقاء') + '</b><button class="tb" type="button" id="tLang" aria-label="' + L('Voice language', 'لغة الصوت') + '"></button><button class="tb" type="button" id="tType">' + L('Type instead', 'اكتب بدال') + '</button></div>'
      + '<div class="stage">' + window.PHX_avatar(200, 'idle') + '<div class="sl" id="tSl" aria-live="polite"></div><div class="cap"><div class="you" id="tYou" dir="auto"></div><div class="ai" id="tAi" dir="auto"></div><div id="tSaved"></div></div></div>'
      + '<div class="ctl"><button class="big" type="button" id="tMic"></button><button class="end" type="button" id="tEnd" aria-label="' + L('End', 'إنهاء') + '"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>'
      + '<p class="fine">' + L('Voice uses your device’s speech service. PHONIEX receives only the text.', 'الصوت يستخدم خدمة الكلام في جهازك. العنقاء يستلم النص بس.') + '</p>';
    document.body.appendChild(box);
    av = box.querySelector('.pav');
    if (window.PHX_anim) { var c = document.createElement('canvas'); c.className = 'tcv'; c.setAttribute('aria-hidden', 'true'); av.classList.add('cv'); av.appendChild(c); anim = window.PHX_anim(c, { src: (document.currentScript && document.currentScript.dataset.cut) || CUT, zoom: 0.86 }); } sl = box.querySelector('#tSl'); you = box.querySelector('#tYou'); ai = box.querySelector('#tAi'); saved = box.querySelector('#tSaved'); micB = box.querySelector('#tMic');
    box.querySelector('#tEnd').onclick = close; box.querySelector('#tType').onclick = function () { close(); var q = document.getElementById('q'); if (q) q.focus(); };
    micB.onclick = function () { if (paused || !rec) { paused = false; listen(); } else { paused = true; stopRec(); state('idle', L('Paused. Tap the mic to talk.', 'موقف. اضغط المايك عشان تتكلم.')); } drawMic(); };
    box.querySelector('#tLang').onclick = function () { lang = lang === 'ar-AE' ? 'en-US' : 'ar-AE'; drawLang(); if (rec) { stopRec(); listen(); } };
    box.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    drawLang();
  }
  function drawLang() { box.querySelector('#tLang').textContent = lang === 'ar-AE' ? 'عربي' : 'English'; }
  function drawMic() { var off = paused || !rec; micB.className = 'big' + (off ? ' off' : ''); micB.innerHTML = off ? MICOFF : MIC; micB.setAttribute('aria-label', off ? L('Start listening', 'ابدا الاستماع') : L('Pause listening', 'وقف الاستماع')); }
  function state(s, label) { av.setAttribute('data-st', s); if (anim) anim.set(s === 'idle' ? 'idle' : s); sl.textContent = label || ''; }
  function stopRec() { if (rec) { var r = rec; rec = null; try { r.onend = null; r.abort(); } catch (_) {} } drawMic(); }
  function listen() {
    if (!open || paused || waiting) return;
    if (!SR) { state('idle', L('Voice talk needs Chrome, Edge or Safari. You can type instead.', 'المحادثة بالصوت تحتاج كروم أو إيدج أو سفاري. تقدر تكتب بدال.')); drawMic(); return; }
    if (canSpeak) speechSynthesis.cancel();
    var r = new SR(); rec = r; r.lang = lang; r.interimResults = true; r.continuous = false; r.maxAlternatives = 1;
    var finalT = '';
    r.onresult = function (e) { var t = ''; for (var i = e.resultIndex; i < e.results.length; i++) { if (e.results[i].isFinal) finalT += e.results[i][0].transcript; else t += e.results[i][0].transcript; } you.textContent = (finalT + ' ' + t).trim(); you.className = 'you' + (t ? ' interim' : ''); };
    r.onerror = function (e) { if (e.error === 'not-allowed' || e.error === 'service-not-allowed') { paused = true; state('idle', L('Please allow the microphone, then tap the mic.', 'اسمح للمايك، وبعدين اضغط عليه.')); } };
    r.onend = function () { if (rec !== r) return; rec = null; drawMic(); var t = finalT.trim(); if (t) send(t); else if (open && !paused) setTimeout(listen, 250); };
    try { r.start(); state('listen', L('Listening…', 'أسمعك…')); ai.textContent = ''; saved.innerHTML = ''; } catch (_) { rec = null; }
    drawMic();
  }
  function send(t) {
    you.textContent = t; you.className = 'you'; waiting = true; state('think', L('Thinking…', 'لحظة…'));
    if (typeof window.PHX_ask === 'function') window.PHX_ask(t); else { waiting = false; listen(); }
  }
  window.addEventListener('phx:reply', function (e) {
    if (!open || !waiting) return; waiting = false;
    var d = e.detail || {}, text = String(d.reply || '').trim();
    var kinds = { reminder: L('Reminder saved', 'انحفظ التذكير'), appointment: L('Appointment saved', 'انحفظ الموعد'), note: L('Note saved', 'انحفظت الملاحظة'), form: L('Form ready in your chat', 'الفورم جاهز في المحادثة'), request: L('Request saved', 'انحفظ الطلب') };
    saved.innerHTML = kinds[d.type] ? '<span class="saved">✓ ' + kinds[d.type] + '</span>' : '';
    speak(text || L('Done.', 'تم.'));
  });
  function speak(text) {
    var words = text.split(/(\s+)/); ai.innerHTML = words.map(function (w, i) { return /\S/.test(w) ? '<span data-i="' + i + '">' + w.replace(/[&<>]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]; }) + '</span>' : w; }).join('');
    var spans = [].slice.call(ai.querySelectorAll('span')), starts = [], pos = 0;
    words.forEach(function (w) { if (/\S/.test(w)) starts.push(pos); pos += w.length; });
    var k = 0, timer = null;
    function mark(n) { for (; k < spans.length && k <= n; k++) { if (k) spans[k - 1].className = 'on'; spans[k].className = 'now'; } if (anim) anim.beat(); av.classList.add('beat'); setTimeout(function () { av.classList.remove('beat'); }, 120); }
    function done() { clearInterval(timer); spans.forEach(function (s) { s.className = 'on'; }); if (open) { state('idle', ''); setTimeout(listen, 350); } }
    state('speak', L('Speaking', 'أتكلم'));
    if (!canSpeak) { mark(spans.length - 1); return done(); }
    speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(text), ar = /[\u0600-\u06FF]/.test(text);
    u.lang = ar ? 'ar-AE' : 'en-US'; u.rate = window.PHX_rate ? PHX_rate(0.98) : 0.98;
    var vs = speechSynthesis.getVoices() || [], v = (window.PHX_voiceFor && PHX_voiceFor(ar)) || vs.find(function (x) { return ar ? /^ar/i.test(x.lang) : /^en/i.test(x.lang); }); if (v) u.voice = v;
    var got = false;
    u.onboundary = function (e) { if (e.name && e.name !== 'word') return; got = true; var n = 0; while (n + 1 < starts.length && starts[n + 1] <= e.charIndex) n++; mark(n); };
    u.onstart = function () { var i = 0; timer = setInterval(function () { if (got) return clearInterval(timer); if (i < spans.length) mark(i++); }, ar ? 420 : 330); };
    u.onend = done; u.onerror = done;
    speechSynthesis.speak(u);
  }
  function openTalk() {
    if (!box) build(); open = true; paused = false; waiting = false; box.hidden = false; you.textContent = ''; ai.textContent = ''; saved.innerHTML = '';
    state('idle', L('Hi! Tell me what to book, remind or note.', 'هلا! قول لي شو أحجز أو أذكرك أو أسجل.'));
    box.querySelector('#tEnd').focus(); setTimeout(listen, 500);
  }
  function close() { open = false; waiting = false; stopRec(); if (canSpeak) speechSynthesis.cancel(); if (box) box.hidden = true; var b = document.getElementById('talkBtn'); if (b) b.focus(); }
  window.PHX_talk = openTalk;
})();
