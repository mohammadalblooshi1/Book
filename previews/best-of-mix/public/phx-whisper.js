/* PHONIEX whisper card: the meeting's topics sit quietly beside "What was said". As words come in,
   each topic ticks itself when it is talked about, and the card says softly what is still to cover.
   Runs only in the browser; nothing is sent anywhere. Topics are kept on this device for this room. */
(function () {
  var box = document.getElementById('trans');
  if (!box) return;
  var AR = function () { return document.documentElement.lang === 'ar' || document.documentElement.dir === 'rtl'; };
  var X = function (en, ar) { return AR() ? ar : en; };
  var qs = new URLSearchParams(location.search), DEMO = qs.get('demo') === '1';
  var KEY = 'phxAgenda:' + (qs.get('r') || (DEMO ? 'demo' : 'room'));
  var st = { t: [], man: {} };
  try { st = Object.assign(st, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
  var fromUrl = (qs.get('ag') || '').split(/\n|\|/).map(function (x) { return x.trim().slice(0, 80); }).filter(Boolean).slice(0, 8);
  if (fromUrl.length && !st.t.length) st.t = fromUrl;
  if (DEMO && !st.t.length) st.t = AR() ? ['قائمة القاعات', 'الميزانية', 'المصور', 'عدد الضيوف', 'قائمة الأكل'] : ['Venue list', 'Budget', 'Photographer', 'Guest count', 'Catering menu'];
  function store() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }

  var css = document.createElement('style');
  css.textContent =
    '.wsp{margin:10px 0 0;border:1px solid var(--line,#EADBC6);border-radius:16px;background:var(--card,#fff);padding:12px 14px}' +
    '.wsp h3{margin:0 0 2px;font:600 15px var(--fh,inherit);display:flex;align-items:center;gap:8px;color:var(--ink,#2B1A0E)}' +
    '.wsp h3 svg{width:18px;height:18px;flex:none;color:var(--or,#B4500A)}' +
    '.wsp p.h{margin:0 0 8px;color:var(--mut,#6B5545);font-size:14px}' +
    '.wsp ul{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:6px}' +
    '.wsp li{display:flex;align-items:center;border:1px solid var(--line2,#D8C3A5);border-radius:999px;background:var(--card2,#F8F0E4);transition:background .3s,border-color .3s}' +
    '.wsp li.ok{background:#EEF6F0;border-color:#BFDCC9}' +
    '.wsp li button{border:0;background:none;font:inherit;font-size:14px;color:var(--ink,#2B1A0E);padding:6px 4px 6px 12px;cursor:pointer;display:flex;gap:6px;align-items:center;min-height:32px}' +
    '[dir=rtl] .wsp li button{padding:6px 12px 6px 4px}' +
    '.wsp li .mk{width:16px;height:16px;border-radius:50%;border:1.5px solid var(--line2,#C9AE8A);display:inline-grid;place-items:center;font-size:11px;line-height:1;flex:none}' +
    '.wsp li.ok .mk{background:var(--ok,#23784A);border-color:var(--ok,#23784A);color:#fff}' +
    '.wsp li.pop .mk{animation:wspPop .5s cubic-bezier(.2,.8,.2,1)}@keyframes wspPop{40%{transform:scale(1.35)}}' +
    '.wsp li .rm{border:0;background:none;color:var(--mut,#6B5545);font-size:16px;padding:0 10px;cursor:pointer;min-height:32px;min-width:28px}' +
    '.wsp .left{margin:10px 0 0;font-size:14px;color:var(--or2,#9D420E);font-weight:600}' +
    '.wsp .left.done{color:var(--ok,#23784A)}' +
    '.wsp form{display:flex;gap:6px;margin-top:10px;flex-wrap:wrap}' +
    '.wsp input{flex:1;min-width:0;border:1px solid var(--line2,#D8C3A5);border-radius:10px;padding:8px 10px;font:inherit;font-size:15px;background:#fff;color:var(--ink,#2B1A0E)}' +
    '.wsp form button,.wsp .use{border:1px solid var(--line2,#D8C3A5);background:#fff;color:var(--or2,#9D420E);border-radius:999px;padding:6px 12px;font-weight:600;font-size:13px;font-family:inherit;cursor:pointer;min-height:34px}' +
    '@media (prefers-reduced-motion:reduce){.wsp li,.wsp li .mk{transition:none;animation:none}}';
  document.head.appendChild(css);

  var wrap = document.createElement('div');
  wrap.className = 'wsp';
  box.insertAdjacentElement('afterend', wrap);

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  /* light matching for English and Arabic: lower case, plain Arabic letters, no "the/al-", short stems */
  function norm(s) {
    return String(s).toLowerCase().replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي')
      .replace(/[^\p{L}\p{N}\s]/gu, ' ');
  }
  var STOP = /^(the|and|for|our|with|from|about|this|that|of|to|a|an|in|on|و|في|من|على|عن|مع|ال)$/;
  function stem(w) { w = w.replace(/^(وال|بال|لل|ال)/, ''); return w.length > 5 ? w.slice(0, 5) : w; }
  function keys(t) { return norm(t).split(/\s+/).filter(function (w) { return w.length > 1 && !STOP.test(w); }).map(stem).filter(function (w) { return w.length > 1; }); }
  function covered(t, words) {
    var k = keys(t); if (!k.length) return false;
    var hit = k.filter(function (s) { return words.some(function (w) { return w.indexOf(s) === 0; }); }).length;
    return hit >= (k.length <= 3 ? k.length : k.length - 1);
  }
  var auto = {}, lastV = null, popped = {};
  function scan() {
    var v = box.value; if (v === lastV) return; lastV = v;
    var words = norm(v).split(/\s+/).filter(Boolean).map(function (w) { return w.replace(/^(وال|بال|لل|ال)/, ''); });
    var ch = false;
    st.t.forEach(function (t) { var c = covered(t, words); if (c !== !!auto[t]) { auto[t] = c; ch = true; if (c) popped[t] = 1; } });
    if (ch) render();
  }
  function isOk(t) { return st.man[t] !== undefined ? !!st.man[t] : !!auto[t]; }
  function lastAgenda() {
    try {
      var it = (JSON.parse(localStorage.getItem('phx_items') || '[]') || []).filter(function (x) { return x && x.data && String(x.data._ag || '').trim(); })[0];
      if (!it) return null;
      return { title: (it.data && it.data.title) || it.title || '', t: String(it.data._ag).split('\n').map(function (x) { return x.trim(); }).filter(Boolean).slice(0, 8) };
    } catch (e) { return null; }
  }
  function render() {
    var h = '<h3><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M20 4C11 4 5 9 4 20c3-5 7-8 12-9-4 2-7 5-8 9 8-1 12-7 12-16z"/></svg>' + X('Topics to cover', 'المواضيع اللي بتتكلمون عنها') + '</h3>';
    if (!st.t.length) {
      h += '<p class="h">' + X('Add the meeting’s topics. Each one ticks itself when people talk about it, so nothing is forgotten before you finish.', 'زيد مواضيع الاجتماع. كل موضوع يتأشر بروحه لين تكلمتوا عنه، عشان ما تنسون شي قبل لا تخلصون.') + '</p>';
      var la = lastAgenda();
      if (la && la.t.length) h += '<button type="button" class="use" data-use>' + esc(X('Use my agenda', 'استخدم جدول أعمالي') + (la.title ? ' · ' + la.title : '')) + '</button>';
    } else {
      var open = st.t.filter(function (t) { return !isOk(t); });
      h += '<p class="h">' + X('Ticks itself as people talk. Tap a topic to tick it yourself.', 'يتأشر بروحه وانتو تتكلمون. دوس على الموضوع عشان تأشره بنفسك.') + '</p><ul>';
      st.t.forEach(function (t, i) {
        var ok = isOk(t);
        h += '<li class="' + (ok ? 'ok' : '') + (ok && popped[t] ? ' pop' : '') + '"><button type="button" data-tg="' + i + '" aria-pressed="' + ok + '"><span class="mk" aria-hidden="true">' + (ok ? '✓' : '') + '</span><span dir="auto">' + esc(t) + '</span></button>' +
          '<button type="button" class="rm" data-rm="' + i + '" aria-label="' + esc(X('Remove ', 'شيل ') + t) + '">×</button></li>';
      });
      h += '</ul><p class="left' + (open.length ? '' : ' done') + '" aria-live="polite">' +
        (open.length ? X('Still to cover: ', 'باقي ما تكلمتوا عن: ') + esc(open.join(X(', ', '، '))) : X('Every topic covered. Good time to wrap up.', 'تكلمتوا عن كل المواضيع. وقت مناسب تختمون.')) + '</p>';
    }
    if (st.t.length < 8) h += '<form data-add><input maxlength="80" dir="auto" aria-label="' + esc(X('New topic', 'موضوع جديد')) + '" placeholder="' + esc(X('Add a topic, e.g. Budget', 'زيد موضوع، مثلاً الميزانية')) + '"><button type="submit">' + X('Add', 'زيد') + '</button></form>';
    var foc = document.activeElement && wrap.contains(document.activeElement) ? document.activeElement.getAttribute('data-tg') : null;
    wrap.innerHTML = h; popped = {};
    if (foc !== null) { var b = wrap.querySelector('[data-tg="' + foc + '"]'); if (b) b.focus(); }
  }
  wrap.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.hasAttribute('data-tg')) { var t = st.t[+b.getAttribute('data-tg')]; st.man[t] = !isOk(t); if (st.man[t]) popped[t] = 1; store(); render(); }
    else if (b.hasAttribute('data-rm')) { var r = st.t.splice(+b.getAttribute('data-rm'), 1)[0]; delete st.man[r]; store(); render(); var i = wrap.querySelector('input'); if (i) i.focus(); }
    else if (b.hasAttribute('data-use')) { var la = lastAgenda(); if (la) { st.t = la.t; store(); lastV = null; scan(); render(); } }
  });
  wrap.addEventListener('submit', function (e) {
    e.preventDefault(); var i = wrap.querySelector('input'), v = (i.value || '').trim().slice(0, 80);
    if (v && st.t.indexOf(v) < 0) { st.t.push(v); store(); lastV = null; scan(); }
    render(); var n = wrap.querySelector('input'); if (n) n.focus();
  });
  setInterval(scan, 900); // speech fills the box without an input event
  new MutationObserver(render).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  window.PHX_whisper = function () { return st.t.map(function (t) { return [t, isOk(t)]; }); };
  render();
})();
