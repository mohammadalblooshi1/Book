/* PHONIEX arrives: when the chat opens, the phoenix flies in once and lands as the chat's own picture.
   Runs once per visit (sessionStorage), also inside a preview frame, never inside the chat's tool panel, and not with reduced motion. Tap to skip. */
(function () {
  // skip only inside the chat's own tool panel; inside a preview frame it still flies
  if (document.body && document.body.classList.contains('inpanel')) return;
  var rm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  try { if (rm || sessionStorage.getItem('phxArrived')) return; sessionStorage.setItem('phxArrived', '1'); } catch (e) { if (rm) return; }

  var css = document.createElement('style');
  css.textContent =
    '.phx-arr{position:fixed;left:0;top:0;z-index:9999;pointer-events:auto;cursor:pointer;will-change:transform,opacity}' +
    '.phx-arr img{display:block;width:100%;height:auto;filter:drop-shadow(0 14px 24px rgba(157,66,14,.28));animation:phxFlap .42s ease-in-out infinite alternate;transform-origin:50% 60%}' +
    '@keyframes phxFlap{from{transform:scaleY(1) rotate(-2deg)}to{transform:scaleY(.9) rotate(2deg)}}' +
    '.phx-spark{position:fixed;z-index:9998;width:7px;height:7px;border-radius:50%;pointer-events:none;background:radial-gradient(circle,#FFD58A,#E4680B 60%,rgba(228,104,11,0) 72%)}' +
    '.pav.phx-landed{animation:phxRing 1.1s ease-out 1}' +
    '@keyframes phxRing{0%{box-shadow:0 0 0 0 rgba(180,80,10,.45)}100%{box-shadow:0 0 0 22px rgba(180,80,10,0)}}';
  document.head.appendChild(css);

  function go() {
    var target = document.querySelector('.hello .pav');
    if (!target || !target.animate) return;
    var r = target.getBoundingClientRect();
    if (!r.width) return;
    var W = Math.min(260, innerWidth * .55), H = W * 650 / 860;
    var el = document.createElement('div');
    el.className = 'phx-arr'; el.style.width = W + 'px'; el.setAttribute('aria-hidden', 'true');
    el.innerHTML = '<img src="/phoenix-cut.webp" alt="">';
    document.body.appendChild(el);
    target.style.opacity = '0';

    var rtl = document.documentElement.dir === 'rtl';
    var sx = rtl ? -W - 40 : innerWidth + 40, sy = innerHeight * .62;      // enter from the side
    var mx = innerWidth / 2 - W / 2, my = innerHeight * .2;                  // close to the camera, mid screen
    var s = r.width / W;                                                     // land at avatar size
    var ex = r.left + r.width / 2 - W / 2, ey = r.top + r.height / 2 - H / 2;
    var flip = rtl ? '' : ' scaleX(-1)';
    var a = el.animate([
      { transform: 'translate(' + sx + 'px,' + sy + 'px) scale(.55)' + flip, opacity: 0 },
      { transform: 'translate(' + (sx * .6 + mx * .4) + 'px,' + (sy * .5) + 'px) scale(.8)' + flip, opacity: 1, offset: .3 },
      { transform: 'translate(' + mx + 'px,' + my + 'px) scale(1.15)' + flip, opacity: 1, offset: .62 },
      { transform: 'translate(' + ex + 'px,' + ey + 'px) scale(' + s + ')', opacity: 1, offset: .94 },
      { transform: 'translate(' + ex + 'px,' + ey + 'px) scale(' + s + ')', opacity: 0 }
    ], { duration: 2600, easing: 'cubic-bezier(.45,.05,.3,1)', fill: 'forwards' });

    var sparks = setInterval(function () {
      var b = el.getBoundingClientRect(); if (!b.width) return;
      var p = document.createElement('i'); p.className = 'phx-spark';
      p.style.left = (b.left + b.width * (rtl ? .2 : .8)) + 'px'; p.style.top = (b.top + b.height * .55) + 'px';
      document.body.appendChild(p);
      p.animate([{ transform: 'translate(0,0) scale(1)', opacity: .9 }, { transform: 'translate(' + (Math.random() * 30 - 15) + 'px,' + (18 + Math.random() * 20) + 'px) scale(.2)', opacity: 0 }], { duration: 700, easing: 'ease-out' }).onfinish = function () { p.remove(); };
    }, 70);

    function done() {
      clearInterval(sparks); el.remove();
      target.style.opacity = ''; target.classList.add('phx-landed');
      setTimeout(function () { target.classList.remove('phx-landed'); }, 1200);
    }
    a.onfinish = done;
    el.addEventListener('click', function () { a.cancel(); done(); });
    addEventListener('keydown', function k(e) { if (e.key === 'Escape') { a.cancel(); done(); } removeEventListener('keydown', k); });
  }
  if (document.readyState === 'complete') setTimeout(go, 250); else addEventListener('load', function () { setTimeout(go, 250); });
})();
