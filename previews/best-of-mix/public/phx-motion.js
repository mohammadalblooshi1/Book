/* PHONIEX "Motion off" switch: one tap stills every animation, remembered on this device */
(function () {
  var K = 'phx_motion', off = false;
  try { off = localStorage.getItem(K) === 'off'; } catch (_) {}
  var html = document.documentElement;
  if (off) {
    html.classList.add('phx-still');
    var mm = window.matchMedia && window.matchMedia.bind(window);
    if (mm) window.matchMedia = function (q) { if (/prefers-reduced-motion\s*:\s*reduce/.test(q)) { var r = mm(q); try { return Object.assign(Object.create(Object.getPrototypeOf(r)), { matches: true, media: q, onchange: null, addListener: function () {}, removeListener: function () {}, addEventListener: function () {}, removeEventListener: function () {}, dispatchEvent: function () { return false; } }); } catch (_) { return { matches: true, media: q, addListener: function () {}, removeListener: function () {}, addEventListener: function () {}, removeEventListener: function () {} }; } } return mm(q); };
    var st = document.createElement('style');
    st.textContent = 'html.phx-still *,html.phx-still *::before,html.phx-still *::after{animation-duration:.001ms!important;animation-delay:0s!important;animation-iteration-count:1!important;transition-duration:.001ms!important;scroll-behavior:auto!important}';
    (document.head || html).appendChild(st);
  }
  function put() {
    if (document.getElementById('phxMotion')) return;
    var ar = /^ar/.test(html.lang) || html.dir === 'rtl', b = document.createElement('button');
    b.type = 'button'; b.id = 'phxMotion'; b.setAttribute('data-noi18n', '');
    b.setAttribute('aria-pressed', off ? 'true' : 'false');
    b.title = off ? (ar ? 'تشغيل الحركة' : 'Turn motion on') : (ar ? 'إيقاف الحركة' : 'Turn motion off');
    b.setAttribute('aria-label', b.title);
    b.innerHTML = off ? '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>' : '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/></svg>';
    b.style.cssText = 'position:fixed;left:0;top:calc(46% + 44px);z-index:9999;border:1px solid #E2C9A8;border-left:0;border-radius:0 12px 12px 0;background:#FFF8EE;color:#B4500A;padding:8px 9px;cursor:pointer;line-height:0;opacity:.92';
    b.onclick = function () { try { localStorage.setItem(K, off ? 'on' : 'off'); } catch (_) {} location.reload(); };
    var hb = document.getElementById('lang2');
    var tl = document.querySelector('[data-phx-tools]');
    if (tl) { b.removeAttribute('style'); b.className = 'round'; b.style.cssText = 'cursor:pointer;color:inherit;padding:0 12px'; var nw = tl.getAttribute('data-phx-narrow'), nb = nw && innerWidth < 560 && document.querySelector(nw); if (nb) { b.style.cssText = 'cursor:pointer;color:inherit;padding:0 12px;flex:none'; nb.appendChild(b); } else { var lg = document.getElementById('phxLang'); (lg && lg.parentNode === tl.parentNode ? lg : tl).after(b); } }
    var fc = tl ? null : document.querySelector('footer .in > div:last-child');
    if (tl) {}
    else if (hb && fc && innerWidth < 560) { b.removeAttribute('style'); b.style.cssText = 'display:flex;gap:6px;align-items:center;background:none;border:0;padding:6px 0;font:inherit;color:inherit;cursor:pointer;text-decoration:underline;text-underline-offset:3px'; b.insertAdjacentHTML('beforeend', '<span>' + (off ? (ar ? 'شغّل الحركة' : 'Motion on') : (ar ? 'وقّف الحركة' : 'Motion off')) + '</span>'); fc.appendChild(b); }
    else if (hb && hb.parentNode) { b.removeAttribute('style'); b.className = hb.className; b.style.cssText = 'display:inline-grid;place-items:center;line-height:0'; hb.parentNode.insertBefore(b, hb); }
    else document.body.appendChild(b);
    if (off) [].forEach.call(document.querySelectorAll('video[autoplay]'), function (v) { try { v.pause(); } catch (_) {} });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', put); else put();
})();
