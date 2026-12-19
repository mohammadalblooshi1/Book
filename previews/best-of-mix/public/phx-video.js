/* PHONIEX personal video: a short film starring the phoenix, made live for each viewer
   (their name or business, their time of day in the UAE, English or Emirati Arabic).
   Everything is drawn on one canvas, so it can be downloaded as a video file.
   Needs phx-anim.js. Usage: const v = PHX_video(canvas, {lang:'en'|'ar', name:'', onstate(fn)}); v.play(); */
(function () {
  var FONT_H = "'Readex Pro','IBM Plex Sans Arabic',sans-serif", FONT_B = "Inter,'IBM Plex Sans Arabic',sans-serif";
  function greet(ar) { var h = +new Date().toLocaleString('en-GB', { timeZone: 'Asia/Dubai', hour: '2-digit', hour12: false }); return ar ? (h < 12 ? 'صباح الخير' : 'مساء الخير') : (h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening'); }
  function script(ar, name) {
    var n = (name || '').trim().slice(0, 32);
    var g = greet(ar);
    return ar ? [
      { ch: 'هلا', st: 'hello', say: g + (n ? ' يا ' + n : '') + '! أنا العنقاء، مساعدك الذكي من الإمارات.', card: 'hello' },
      { ch: 'الحجوزات', st: 'speak', say: 'قول لي شو تبا بكلامك، وأنا أجهز لك الحجز وأرسل الطلب. وما أقول مؤكد إلا إذا المكان أكّد.', card: 'book' },
      { ch: 'التذكير', st: 'speak', say: 'أذكرك في الوقت الصح، ثلاث مرات بالكثير. الهوية، الملكية، وكل موعد مهم.', card: 'remind' },
      { ch: 'للأعمال', st: 'speak', say: (n ? 'وحق ' + n + '، ' : 'وللمحلات، ') + 'أسوي لك صفحة حجز بثلاث خطوات، وأخطط بوستات الأسبوع من خدماتك الحقيقية.', card: 'biz' },
      { ch: 'كلّمني', st: 'speak', say: 'تقدر تكلمني بصوتك، بالإماراتي أو الإنجليزي، وأرد عليك.', card: 'talk' },
      { ch: 'انت المتحكم', st: 'speak', say: 'وانت دايماً المتحكم: أسألك قبل أي رسالة، والذاكرة مسكّرة إلا إذا شغلتها.', card: 'trust' },
      { ch: 'يلا', st: 'hello', say: 'يلا، كلّمني الحين من موقعنا.', card: 'end' }
    ] : [
      { ch: 'Hello', st: 'hello', say: g + (n ? ', ' + n : '') + '! I’m PHONIEX, your AI assistant from the UAE.', card: 'hello' },
      { ch: 'Bookings', st: 'speak', say: 'Tell me what you need in your own words. I prepare the booking and send the request, and I never call it confirmed until the place confirms.', card: 'book' },
      { ch: 'Reminders', st: 'speak', say: 'I remind you at the right time, three times at most. Emirates ID, car registration, every appointment that matters.', card: 'remind' },
      { ch: 'Business', st: 'speak', say: (n ? 'For ' + n + ', ' : 'For businesses, ') + 'I build a three-step booking page and plan your week of posts from your real services.', card: 'biz' },
      { ch: 'Talk', st: 'speak', say: 'You can talk to me out loud, in English or Emirati Arabic, and I answer you.', card: 'talk' },
      { ch: 'Your control', st: 'speak', say: 'And you stay in control. I ask before anything is sent, and memory stays off unless you turn it on.', card: 'trust' },
      { ch: 'Start', st: 'hello', say: 'Ready? Talk to me at phoniexintelligence.com.', card: 'end' }
    ];
  }
  function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function ease(t) { t = Math.max(0, Math.min(1, t)); return 1 - Math.pow(1 - t, 3); }
  function wrap(c, text, maxW) { var out = [], line = ''; text.split(/\s+/).forEach(function (w) { var t = line ? line + ' ' + w : w; if (c.measureText(t).width > maxW && line) { out.push(line); line = w; } else line = t; }); if (line) out.push(line); return out; }

  window.PHX_video = function (cv, o) {
    o = o || {};
    var ctx = cv.getContext('2d'), ar = o.lang === 'ar', S = script(ar, o.name), idx = 0, sceneT = 0, playing = false, last = 0, raf = 0;
    var intro = 0, INTRO = 3.4, pendingSpeak = null, sparks = [];
    var speaking = false, voiceOn = o.voice !== false, minDur = 0, words = [], wordAt = 0, boundary = false, ended = false;
    var stars = []; for (var i = 0; i < 70; i++) stars.push([Math.random(), Math.random() * 0.62, Math.random() * 1.4 + 0.3, Math.random() * 6]);
    var pc = document.createElement('canvas'), A = PHX_anim(pc, { src: o.src, w: 600, h: 600, dpr: 1, zoom: 0.95 });
    var canSpeak = 'speechSynthesis' in window && typeof window.SpeechSynthesisUtterance === 'function';
    function dur(s) { return Math.max(4.2, s.say.split(/\s+/).length * (ar ? 0.5 : 0.4) + 1.2); }
    function startScene(i) {
      idx = i; sceneT = 0; var s = S[i]; minDur = dur(s); words = s.say.split(/\s+/); wordAt = 0; boundary = false; A.set(s.st === 'hello' ? 'hello' : 'speak');
      if (o.onstate) o.onstate({ idx: idx, ch: s.ch, playing: playing, n: S.length });
      speaking = false; intro = 0; pendingSpeak = null;
      var doSpeak = function () { if (voiceOn && canSpeak && playing) {
        speechSynthesis.cancel();
        var u = new SpeechSynthesisUtterance(s.say); u.lang = ar ? 'ar-AE' : 'en-US'; u.rate = ar ? 0.95 : 1;
        var vs = speechSynthesis.getVoices() || [], v = vs.find(function (x) { return ar ? /^ar/i.test(x.lang) : /^en(-|_)(GB|US)/i.test(x.lang); }); if (v) u.voice = v;
        var starts = [], p = 0; s.say.split(/(\s+)/).forEach(function (w) { if (/\S/.test(w)) starts.push(p); p += w.length; });
        u.onboundary = function (e) { if (e.name && e.name !== 'word') return; boundary = true; var n = 0; while (n + 1 < starts.length && starts[n + 1] <= e.charIndex) n++; wordAt = n + 1; A.beat(); };
        u.onend = u.onerror = function () { speaking = false; };
        speaking = true; speechSynthesis.speak(u);
      } };
      // the opening: the phoenix flies in, comes to the camera and lands on the ledge before it talks
      if (i === 0 && playing) { intro = INTRO; pendingSpeak = doSpeak; A.set('idle'); } else doSpeak();
    }
    function tick(now) {
      raf = requestAnimationFrame(tick);
      var dt = last ? Math.min(0.1, (now - last) / 1000) : 0; last = now;
      if (playing && intro > 0) {
        intro -= dt;
        if (intro <= 0) { intro = 0; A.set(S[idx].st === 'hello' ? 'hello' : 'speak'); var f = pendingSpeak; pendingSpeak = null; if (f) f(); }
      } else if (playing) {
        sceneT += dt;
        if (!boundary) { var est = Math.floor(sceneT / ((minDur - 1) / words.length)); if (est > wordAt && est <= words.length) { wordAt = est; A.beat(); } }
        if (sceneT > minDur && !speaking) {
          if (idx < S.length - 1) startScene(idx + 1);
          else { playing = false; ended = true; A.set('idle'); if (o.onstate) o.onstate({ idx: idx, ch: S[idx].ch, playing: false, ended: true, n: S.length }); if (o.onend) o.onend(); }
        }
      }
      draw(now / 1000);
    }
    function draw(t) {
      var W = cv.width, H = cv.height, port = H > W, u = Math.min(W, H) / 100;
      // sky: dusk over Dubai
      var g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0E0A1F'); g.addColorStop(0.5, '#2A1428'); g.addColorStop(0.78, '#6B2A1C'); g.addColorStop(1, '#1A0C08');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      stars.forEach(function (s) { ctx.globalAlpha = 0.35 + 0.35 * Math.sin(t * 1.5 + s[3]); ctx.fillStyle = '#FFF1D6'; ctx.beginPath(); ctx.arc(s[0] * W, s[1] * H, s[2] * u * 0.18, 0, 7); ctx.fill(); });
      ctx.globalAlpha = 1;
      skyline(W, H, u);
      // phoenix
      var s = S[idx], p = playing || ended ? ease(sceneT / 0.9) : 1;
      var ps = port ? W * 0.62 : H * 0.78, px = port ? (W - ps) / 2 : W * 0.06, py = port ? H * 0.06 : (H - ps) / 2;
      ledge(px, py, ps, u, t);
      var inFlight = idx === 0 && playing && intro > 0;
      if (inFlight) { ledgeFront(px, py, ps, u); flight(1 - intro / INTRO, px, py, ps, W, H, u, t); }
      else {
        // just landed: a small settle, then it stands and talks
        var land = idx === 0 && (playing || ended) ? Math.max(0, 1 - sceneT / 0.45) : 0;
        var sq = 1 - 0.06 * Math.sin(land * Math.PI);
        ctx.drawImage(pc, px + ps * (1 - 1 / sq) / 2, py + ps * (1 - sq), ps / sq, ps * sq);
      }
      if (!inFlight) ledgeFront(px, py, ps, u);
      drawSparks(u);
      // card area
      var cx = port ? W * 0.07 : W * 0.5, cy = port ? H * 0.5 : H * 0.14, cw = port ? W * 0.86 : W * 0.44, ch = port ? H * 0.27 : H * 0.56;
      ctx.save(); ctx.globalAlpha = playing || ended ? ease((sceneT - 0.3) / 0.6) : 1; ctx.translate(0, (1 - ctx.globalAlpha) * 3 * u);
      card(s.card, cx, cy, cw, ch, u, t); ctx.restore();
      // captions
      if (!(idx === 0 && intro > 0)) captions(s, W, H, u, port);
      // watermark
      ctx.font = '600 ' + (2.2 * u) + 'px ' + FONT_H; ctx.fillStyle = 'rgba(255,214,150,.75)'; ctx.textAlign = ar ? 'left' : 'right'; ctx.direction = 'ltr';
      ctx.fillText('PHONIEX', ar ? 3 * u : W - 3 * u, 4.5 * u);
    }
    var easeIO = function (x) { x = Math.max(0, Math.min(1, x)); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
    var FEET = 0.83; // where the phoenix's feet are in its own picture
    function ledge(px, py, ps, u, t) {
      // a sandstone ledge with a woven band, where the phoenix lands and stands
      var lw = ps * 0.78, lx = px + (ps - lw) / 2, ly = py + ps * FEET;
      var gl = ctx.createRadialGradient(px + ps / 2, ly, 0, px + ps / 2, ly, lw * 0.7);
      gl.addColorStop(0, 'rgba(255,170,70,' + (0.18 + 0.05 * Math.sin(t * 2)) + ')'); gl.addColorStop(1, 'rgba(255,170,70,0)');
      ctx.fillStyle = gl; ctx.fillRect(lx - lw * 0.3, ly - lw * 0.5, lw * 1.6, lw);
    }
    function ledgeFront(px, py, ps, u) {
      var lw = ps * 0.78, lx = px + (ps - lw) / 2, ly = py + ps * FEET, lh = ps * 0.07;
      var g2 = ctx.createLinearGradient(0, ly, 0, ly + lh); g2.addColorStop(0, '#D9A066'); g2.addColorStop(1, '#8A5530');
      ctx.fillStyle = g2; rr(ctx, lx, ly, lw, lh, lh * 0.35); ctx.fill();
      ctx.fillStyle = 'rgba(255,230,190,.55)'; ctx.fillRect(lx + lh * 0.3, ly, lw - lh * 0.6, Math.max(1, lh * 0.08));
      // woven band (Sadu-style triangles)
      var n = 14, bw = lw / n, by = ly + lh * 0.45, bh = lh * 0.35;
      for (var i = 0; i < n; i++) { ctx.fillStyle = i % 2 ? '#7A1F14' : '#F2E2C4'; ctx.beginPath(); ctx.moveTo(lx + i * bw, by + bh); ctx.lineTo(lx + i * bw + bw / 2, by); ctx.lineTo(lx + (i + 1) * bw, by + bh); ctx.fill(); }
    }
    function flight(q, px, py, ps, W, H, u, t) {
      // three moves: across the sky, close to the camera, down onto the ledge
      var fx = px + ps / 2, fy = py + ps / 2, x, y, sz, flip;
      var rtl = ar, sx = rtl ? -W * 0.15 : W * 1.15;
      if (q < 0.42) { var a = easeIO(q / 0.42); x = sx + (W * (rtl ? 0.72 : 0.28) - sx) * a; y = H * 0.14 + (H * 0.26 - H * 0.14) * a - Math.sin(a * Math.PI) * H * 0.06; sz = ps * (0.2 + 0.25 * a); flip = !rtl; }
      else if (q < 0.7) { var b = easeIO((q - 0.42) / 0.28); x = W * (rtl ? 0.72 : 0.28) + (W / 2 - W * (rtl ? 0.72 : 0.28)) * b; y = H * 0.26 + (H * 0.38 - H * 0.26) * b; sz = ps * (0.45 + 1.05 * b); flip = b < 0.55 ? !rtl : false; }
      else { var c = easeIO((q - 0.7) / 0.3); x = W / 2 + (fx - W / 2) * c; y = H * 0.38 + (fy - H * 0.38) * c; sz = ps * (1.5 - 0.5 * c); flip = false; }
      var flap = q < 0.93 ? 1 - 0.13 * Math.abs(Math.sin(t * 13)) : 1, tilt = q < 0.7 ? Math.sin(t * 6.5) * 0.06 : 0;
      ctx.save(); ctx.translate(x, y); ctx.rotate(tilt); ctx.scale(flip ? -1 : 1, flap);
      ctx.drawImage(pc, -sz / 2, -sz / 2, sz, sz); ctx.restore();
      if (q < 0.95 && Math.random() < 0.8) sparks.push({ x: x + (flip ? 1 : -1) * sz * 0.25, y: y + sz * 0.1, vx: (Math.random() - 0.5) * u * 0.6 + (flip ? 1 : -1) * u * 0.4, vy: u * (0.3 + Math.random() * 0.5), life: 1 });
      if (q > 0.93 && q < 0.99) for (var k = 0; k < 3; k++) sparks.push({ x: fx + (Math.random() - 0.5) * ps * 0.5, y: py + ps * FEET, vx: (Math.random() - 0.5) * u * 1.4, vy: -u * Math.random() * 0.8, life: 0.8 });
    }
    function drawSparks(u) {
      for (var i = sparks.length - 1; i >= 0; i--) {
        var p = sparks[i]; p.x += p.vx; p.y += p.vy; p.life -= 0.03; if (p.life <= 0) { sparks.splice(i, 1); continue; }
        ctx.globalAlpha = p.life; ctx.fillStyle = p.life > 0.5 ? '#FFD58A' : '#E4680B'; ctx.beginPath(); ctx.arc(p.x, p.y, u * 0.45 * p.life + 0.5, 0, 7); ctx.fill();
      }
      ctx.globalAlpha = 1;
    }
    function skyline(W, H, u) {
      var base = H * 0.86; ctx.fillStyle = '#120A08';
      ctx.beginPath(); ctx.moveTo(0, H);
      var b = [[0, .06], [.05, .1], [.09, .07], [.14, .16], [.18, .09], [.23, .12], [.3, .08], [.36, .13], [.42, .1], [.47, .3], [.475, .36], [.48, .3], [.53, .11], [.6, .15], [.66, .09], [.72, .12], [.79, .08], [.85, .14], [.9, .1], [.96, .07], [1, .09]];
      b.forEach(function (q) { ctx.lineTo(q[0] * W, base - q[1] * H * 0.5); });
      ctx.lineTo(W, H); ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(255,190,110,.5)'; for (var i = 0; i < 26; i++) { var x = ((i * 97) % 100) / 100 * W, y = base - ((i * 37) % 9) / 100 * H * 0.5 + 6; ctx.fillRect(x, y, u * 0.4, u * 0.4); }
    }
    function T(sz, wt, fam) { ctx.font = (wt || 500) + ' ' + sz + 'px ' + (fam || FONT_B); ctx.direction = ar ? 'rtl' : 'ltr'; }
    function txt(s, x, y, w, sz, col, wt, fam) { T(sz, wt, fam); ctx.fillStyle = col; ctx.textAlign = ar ? 'right' : 'left'; ctx.fillText(s, ar ? x + w : x, y); }
    function panel(x, y, w, h, u) { ctx.fillStyle = 'rgba(26,20,17,.86)'; rr(ctx, x, y, w, h, 2.6 * u); ctx.fill(); ctx.strokeStyle = 'rgba(226,166,75,.35)'; ctx.lineWidth = 0.25 * u; ctx.stroke(); }
    function card(k, x, y, w, h, u, t) {
      var pd = 3 * u, L = function (en, a) { return ar ? a : en; };
      if (k === 'hello' || k === 'end') {
        T(7 * u, 600, FONT_H); var lines = wrap(ctx, k === 'hello' ? L('Meet your PHONIEX', 'تعرّف على العنقاء') : L('Talk to PHONIEX', 'كلّم العنقاء'), w);
        lines.forEach(function (l, i) { txt(l, x, y + h * 0.35 + i * 8 * u, w, 7 * u, '#FFF3E3', 600, FONT_H); });
        txt(k === 'hello' ? L('Bookings · Reminders · Business · Voice', 'حجوزات · تذكير · أعمال · صوت') : 'phoniexintelligence.com', x, y + h * 0.35 + lines.length * 8 * u + 2 * u, w, 2.8 * u, '#E2A64B', 600);
        return;
      }
      panel(x, y, w, h, u);
      var ix = x + pd, iw = w - pd * 2, iy = y + pd;
      if (k === 'book') {
        bubble(L('Book afternoon fuala on Thursday for 6', 'احجز فوالة العصر يوم الخميس لـ 6'), ix, iy, iw, u, true);
        var y2 = iy + 9 * u; ctx.fillStyle = 'rgba(255,255,255,.04)'; rr(ctx, ix, y2, iw, h - (y2 - y) - pd, 2 * u); ctx.fill();
        txt(L('Thursday · 4:30 pm · 6 people', 'الخميس · 4:30 العصر · 6 أشخاص'), ix + 2 * u, y2 + 5 * u, iw - 4 * u, 2.8 * u, '#FFF3E3', 600);
        txt(L('Request sent · waiting for the place', 'انرسل الطلب · ننطر المكان'), ix + 2 * u, y2 + 9.5 * u, iw - 4 * u, 2.4 * u, '#FFC979', 500);
        var on = sceneT > 3.2; ctx.fillStyle = on ? '#163A2A' : 'rgba(255,255,255,.06)'; rr(ctx, ix + 2 * u, y2 + 12.5 * u, iw * 0.5, 4.6 * u, 2.3 * u); ctx.fill();
        txt(on ? L('✓ Confirmed by the place', '✓ أكّد المكان') : L('Not confirmed yet', 'مب مؤكد للحين'), ix + 3.5 * u, y2 + 15.6 * u, iw * 0.5 - 3 * u, 2.3 * u, on ? '#4CC38A' : '#BCA99B', 600);
      } else if (k === 'remind') {
        [[L('Emirates ID', 'الهوية الإماراتية'), L('28 days left', 'باقي 28 يوم'), 2], [L('Car registration', 'ملكية السيارة'), L('64 days left', 'باقي 64 يوم'), 1], [L('Dentist · Sunday 10:00', 'الأسنان · الأحد 10:00'), L('Tomorrow', 'باچر'), 0]].forEach(function (r, i) {
          var ry = iy + i * (h - pd * 2) / 3; ctx.fillStyle = 'rgba(255,255,255,.04)'; rr(ctx, ix, ry, iw, (h - pd * 2) / 3 - u, 2 * u); ctx.fill();
          txt(r[0], ix + 2 * u, ry + 4.6 * u, iw * 0.6, 2.7 * u, '#FFF3E3', 600); txt(r[1], ix + 2 * u, ry + 8.4 * u, iw * 0.6, 2.2 * u, '#BCA99B');
          for (var d = 0; d < 3; d++) { ctx.fillStyle = d < r[2] ? '#F26B1D' : 'rgba(255,255,255,.18)'; ctx.beginPath(); ctx.arc(ar ? ix + 3 * u + d * 3 * u : ix + iw - 9 * u + d * 3 * u, ry + 5.5 * u, u, 0, 7); ctx.fill(); }
        });
      } else if (k === 'biz') {
        var hw = iw * 0.48;
        txt(L('Booking page', 'صفحة الحجز'), ar ? ix + iw - hw : ix, iy + 3 * u, hw, 2.5 * u, '#E2A64B', 600);
        [L('1 · Service', '1 · الخدمة'), L('2 · Time', '2 · الوقت'), L('3 · Details', '3 · بياناتك')].forEach(function (s, i) { var on = sceneT > 1 + i * 1.2; ctx.fillStyle = on ? '#F26B1D' : 'rgba(255,255,255,.12)'; ctx.fillRect(ar ? ix + iw - hw : ix, iy + 6 * u + i * 6 * u, hw * (on ? 1 : 0.3), 0.6 * u); txt(s, ar ? ix + iw - hw : ix, iy + 10 * u + i * 6 * u, hw, 2.3 * u, on ? '#FFF3E3' : '#8C7A6E', 600); });
        var gx = ar ? ix : ix + iw - hw; txt(L('Week of posts', 'بوستات الأسبوع'), gx, iy + 3 * u, hw, 2.5 * u, '#E2A64B', 600);
        var cs = (hw - 2 * u) / 3; for (var i = 0; i < 6; i++) { var on2 = sceneT > 1.5 + i * 0.45; ctx.fillStyle = on2 ? ['#F26B1D', '#E2A64B', '#9B3A1F', '#FF9F43', '#C2410C', '#E2A64B'][i] : 'rgba(255,255,255,.07)'; rr(ctx, gx + (i % 3) * (cs + u), iy + 5.5 * u + Math.floor(i / 3) * (cs + u), cs, cs, u); ctx.fill(); }
      } else if (k === 'talk') {
        var n = 28, bw = iw / n; for (var i = 0; i < n; i++) { var a = (Math.sin(t * 7 + i * 0.7) * 0.5 + 0.5) * (Math.sin(i / n * Math.PI)) * (h * 0.45) + u; ctx.fillStyle = i % 2 ? '#FF9F43' : '#F26B1D'; rr(ctx, ix + i * bw + bw * 0.2, y + h / 2 - a / 2, bw * 0.6, a, bw * 0.3); ctx.fill(); }
        txt(L('English · عربي · Emirati', 'إماراتي · عربي · English'), ix, y + h - pd, iw, 2.5 * u, '#E2A64B', 600);
      } else if (k === 'trust') {
        [L('✓ You approve every message', '✓ توافق على كل رسالة'), L('✓ Memory off unless you turn it on', '✓ الذاكرة مسكّرة إلا إذا شغلتها'), L('✓ At most three reminders', '✓ ثلاث تذكيرات بالكثير'), L('✓ It always says it is an AI', '✓ دايماً يقول إنه ذكاء اصطناعي')].forEach(function (s, i) { var on = sceneT > 0.6 + i * 0.9; txt(s, ix, iy + 4 * u + i * (h - pd * 2) / 4, iw, 2.8 * u, on ? '#FFF3E3' : 'rgba(255,243,227,.25)', 600); });
      }
    }
    function bubble(s, x, y, w, u, me) { T(2.5 * u, 500); var tw = Math.min(w, ctx.measureText(s).width + 4 * u); var bx = me !== ar ? x + w - tw : x; ctx.fillStyle = '#F26B1D'; rr(ctx, bx, y, tw, 6.5 * u, 3 * u); ctx.fill(); ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.fillText(s, bx + tw / 2, y + 4.3 * u); }
    function captions(s, W, H, u, port) {
      var sz = (port ? 3.6 : 3.2) * u, maxW = W * 0.84; T(sz, 600);
      var ws = s.say.split(/\s+/), lines = [], line = [];
      ws.forEach(function (w, i) { var t2 = line.map(function (j) { return ws[j]; }).concat(w).join(' '); if (ctx.measureText(t2).width > maxW && line.length) { lines.push(line); line = [i]; } else line.push(i); });
      if (line.length) lines.push(line);
      var cur = 0; lines.forEach(function (l, i) { if (l.indexOf(Math.max(0, wordAt - 1)) >= 0) cur = i; });
      var show = lines.slice(Math.max(0, cur - 1), cur + 1), lh = sz * 1.4, by = H - 3.5 * u - show.length * lh;
      ctx.fillStyle = 'rgba(11,8,6,.62)'; rr(ctx, (W - maxW) / 2 - 2 * u, by - 1 * u, maxW + 4 * u, show.length * lh + 2 * u, 2 * u); ctx.fill();
      show.forEach(function (l, li) {
        var full = l.map(function (j) { return ws[j]; }).join(' '), lw = ctx.measureText(full).width, x = (W - lw) / 2, y = by + li * lh + sz * 1.05;
        ctx.textAlign = 'left'; ctx.direction = 'ltr';
        if (ar) { ctx.direction = 'rtl'; ctx.textAlign = 'right'; var xr = (W + lw) / 2; l.forEach(function (j) { var wd = ws[j]; ctx.fillStyle = j < wordAt - 1 ? '#FFF3E3' : j === wordAt - 1 ? '#FFB347' : 'rgba(255,243,227,.45)'; ctx.fillText(wd, xr, y); xr -= ctx.measureText(wd + ' ').width; }); }
        else l.forEach(function (j) { var wd = ws[j]; ctx.fillStyle = j < wordAt - 1 ? '#FFF3E3' : j === wordAt - 1 ? '#FFB347' : 'rgba(255,243,227,.45)'; ctx.fillText(wd, x, y); x += ctx.measureText(wd + ' ').width; });
      });
    }
    raf = requestAnimationFrame(tick);
    var api = {
      play: function () { if (ended) { ended = false; idx = 0; } playing = true; startScene(idx); },
      pause: function () { playing = false; if (canSpeak) speechSynthesis.cancel(); speaking = false; A.set('idle'); if (o.onstate) o.onstate({ idx: idx, ch: S[idx].ch, playing: false, n: S.length }); },
      seek: function (i) { ended = false; playing = true; startScene(Math.max(0, Math.min(S.length - 1, i))); },
      voice: function (on) { voiceOn = on; if (!on && canSpeak) { speechSynthesis.cancel(); speaking = false; } },
      chapters: function () { return S.map(function (s) { return s.ch; }); },
      lengthSec: function () { return Math.round(S.reduce(function (a, s) { return a + dur(s); }, 0)); },
      setLang: function (l, name) { ar = l === 'ar'; S = script(ar, name); api.pause(); idx = 0; ended = false; sceneT = 0; wordAt = 0; },
      record: function (cb) {
        if (!cv.captureStream || !window.MediaRecorder) return cb && cb(null);
        var types = ['video/mp4;codecs=avc1', 'video/mp4', 'video/webm;codecs=vp9', 'video/webm'], type = types.find(function (x) { return MediaRecorder.isTypeSupported(x); }) || '';
        var rec = new MediaRecorder(cv.captureStream(30), type ? { mimeType: type, videoBitsPerSecond: 4e6 } : undefined), chunks = [];
        rec.ondataavailable = function (e) { if (e.data && e.data.size) chunks.push(e.data); };
        rec.onstop = function () { cb && cb(new Blob(chunks, { type: (type || 'video/webm').split(';')[0] })); };
        var prev = o.onend; o.onend = function () { o.onend = prev; setTimeout(function () { rec.stop(); }, 600); if (prev) prev(); };
        rec.start(); ended = false; idx = 0; playing = true; startScene(0);
        return rec;
      },
      stop: function () { cancelAnimationFrame(raf); A.stop(); if (canSpeak) speechSynthesis.cancel(); }
    };
    return api;
  };
})();
