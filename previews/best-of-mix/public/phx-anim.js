/* PHONIEX animated phoenix (canvas). Built from the transparent phoenix image:
   wings flap (strip warp), body floats and tilts, eyes blink, beak moves while talking, sparks rise.
   Usage: const a = PHX_anim(canvas, {src}); a.set('idle'|'speak'|'listen'|'think'|'hello'); a.beat(); a.stop(). */
(function () {
  var SRC_W = 860, SRC_H = 650;                       // phoenix-cut.webp size
  var CX = 520;                                       // body centre (x): wings flap around it
  var VX = 445;                                       // visual centre (x) used to place the bird
  var EYES = [{ x: 477, y: 399, rx: 28, ry: 32 }, { x: 549, y: 420, rx: 19, ry: 23 }];
  var MOUTH = { x: 503, y: 448 };
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.PHX_anim = function (cv, o) {
    o = o || {};
    var img = new Image(), ready = false; img.decoding = 'async'; img.onload = function () { ready = true; }; img.src = o.src || '/phoenix-cut.webp';
    var ctx = cv.getContext('2d'), st = o.state || 'idle', t0 = performance.now(), raf = 0, live = true;
    var pre = document.createElement('canvas'), warp = document.createElement('canvas'), preK = 0;
    var blinkAt = 1.2, mouth = 0, mouthT = 0, beatV = 0, parts = [], dpr = o.dpr || Math.min(2, window.devicePixelRatio || 1);
    function size() { var r = cv.getBoundingClientRect(); var w = Math.max(1, Math.round((o.w || r.width) * dpr)), h = Math.max(1, Math.round((o.h || r.height) * dpr)); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } }
    function spark(W, H, s) { parts.push({ x: W * (0.25 + Math.random() * 0.5), y: H * (0.55 + Math.random() * 0.35), vy: -(0.25 + Math.random() * 0.6) * s, vx: (Math.random() - 0.5) * 0.3 * s, r: (0.8 + Math.random() * 2.2) * s, life: 1 }); }
    function frame(now) {
      if (!live) return;
      raf = requestAnimationFrame(frame);
      size();
      var W = cv.width, H = cv.height, t = (now - t0) / 1000;
      ctx.clearRect(0, 0, W, H);
      var sc = Math.min(W / SRC_W, H / SRC_H) * (o.zoom || 0.92);
      var spd = st === 'speak' ? 1.5 : st === 'hello' ? 2.2 : st === 'think' ? 0.9 : st === 'listen' ? 0.7 : 0.55;
      var amp = reduce ? 0 : (st === 'hello' ? 26 : st === 'speak' ? 12 : st === 'listen' ? 6 : 10);
      var ph = Math.sin(t * spd * Math.PI * 2);
      var bob = reduce ? 0 : Math.sin(t * 1.3) * 6 * sc * 2 - beatV * 6 * sc;
      var tilt = reduce ? 0 : (st === 'listen' ? -0.06 : st === 'think' ? 0.05 * Math.sin(t * 1.7) : Math.sin(t * 0.9) * 0.025);
      beatV *= 0.85;
      // glow
      var gx = W / 2, gy = H / 2 + bob, gr = Math.max(W, H) * (st === 'speak' || st === 'listen' ? 0.48 : 0.42) * (1 + beatV * 0.06);
      var g = ctx.createRadialGradient(gx, gy, 0, gx, gy, gr);
      g.addColorStop(0, st === 'listen' ? 'rgba(120,230,170,.20)' : 'rgba(255,160,60,.30)'); g.addColorStop(1, 'rgba(255,120,30,0)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      // sparks behind
      if (!reduce && Math.random() < (st === 'hello' ? 0.6 : 0.3)) spark(W, H, sc * 2.2);
      drawParts(true);
      if (ready) {
        // pre-scale once per size, then warp in whole-pixel strips (no seams)
        var pw = Math.round(SRC_W * sc), phh = Math.round(SRC_H * sc), pad = Math.round(60 * sc);
        if (preK !== pw) { preK = pw; pre.width = pw; pre.height = phh; pre.getContext('2d').drawImage(img, 0, 0, pw, phh); warp.width = pw; warp.height = phh + pad * 2; }
        var wc = warp.getContext('2d'); wc.clearRect(0, 0, warp.width, warp.height);
        var step = 2, cxs = CX * sc;
        for (var x = 0; x < pw; x += step) {
          var d = Math.abs(x + 1 - cxs) / sc - 70; var f = d > 0 ? Math.pow(d / (SRC_W / 2), 1.25) : 0;
          var dy = Math.round(-amp * ph * f * 3 * sc);
          wc.drawImage(pre, x, 0, step, phh, x, pad + dy, step, phh);
        }
        ctx.save();
        ctx.translate(W / 2, H / 2 + bob); ctx.rotate(tilt); var k = 1 + beatV * 0.03; ctx.scale(k, k);
        ctx.drawImage(warp, -VX * sc, -phh / 2 - pad);
        ctx.scale(sc, sc); ctx.translate(-VX, -SRC_H / 2);
        // blink
        var bt = t - blinkAt, lid = 0;
        if (bt > 0 && bt < 0.18) lid = bt < 0.09 ? bt / 0.09 : (0.18 - bt) / 0.09;
        if (bt >= 0.18) blinkAt = t + 2.2 + Math.random() * 3;
        if (st === 'think') lid = Math.max(lid, 0.35);
        if (lid > 0) EYES.forEach(function (e) {
          ctx.save(); ctx.beginPath(); ctx.ellipse(e.x, e.y, e.rx + 2, e.ry + 2, 0, 0, Math.PI * 2); ctx.clip();
          var lg = ctx.createLinearGradient(0, e.y - e.ry, 0, e.y + e.ry); lg.addColorStop(0, '#F7B54A'); lg.addColorStop(1, '#EE9330');
          ctx.fillStyle = lg; var h = (e.ry * 2 + 4) * lid; ctx.fillRect(e.x - e.rx - 3, e.y - e.ry - 2, e.rx * 2 + 6, h);
          ctx.strokeStyle = '#5A2A0E'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(e.x - e.rx, e.y - e.ry - 2 + h); ctx.quadraticCurveTo(e.x, e.y - e.ry + h + 4, e.x + e.rx, e.y - e.ry - 2 + h); ctx.stroke();
          ctx.restore();
        });
        // talking beak
        if (st === 'speak' && !reduce) { mouthT += 0.016; var target = (Math.sin(mouthT * 22) * 0.5 + 0.5) * (0.4 + beatV); mouth += (target - mouth) * 0.35; } else mouth *= 0.8;
        if (mouth > 0.04) { ctx.fillStyle = '#4A1606'; ctx.beginPath(); ctx.ellipse(MOUTH.x, MOUTH.y + 2, 9, 2 + mouth * 7, 0.15, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#E2562A'; ctx.beginPath(); ctx.ellipse(MOUTH.x + 1, MOUTH.y + 3 + mouth * 3, 5, 1 + mouth * 3, 0.15, 0, Math.PI * 2); ctx.fill(); }
        ctx.restore();
      }
      drawParts(false);
      if (o.onframe) o.onframe(t);
    }
    function drawParts(back) {
      for (var i = parts.length - 1; i >= 0; i--) {
        var p = parts[i]; if ((i % 3 === 0) !== back) continue;
        p.x += p.vx; p.y += p.vy; p.life -= 0.008;
        if (p.life <= 0) { parts.splice(i, 1); continue; }
        ctx.fillStyle = 'rgba(255,' + (170 + Math.round(60 * p.life)) + ',90,' + (p.life * 0.9).toFixed(2) + ')';
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r * p.life, 0, Math.PI * 2); ctx.fill();
      }
    }
    raf = requestAnimationFrame(frame);
    return {
      set: function (s) { st = s; if (s === 'hello') for (var i = 0; i < 24; i++) spark(cv.width, cv.height, 2.2); },
      get state() { return st; },
      beat: function () { beatV = 1; },
      stop: function () { live = false; cancelAnimationFrame(raf); }
    };
  };
})();
