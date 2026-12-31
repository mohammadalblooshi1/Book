/* PHONIEX language layer: the site opens in English, and Emirati Arabic (right-to-left) is the
   second language, one tap away. Only the site's own text is translated (from /i18n/ar-ae.js);
   customer data and AI replies are never changed or sent anywhere. */
(function () {
  var KEY = "phx_lang", lang = "en";
  // Since 2026-12-15 English is the first language: older saved choices reset once to English.
  try { if (localStorage.getItem("phx_lang_v") !== "2") { localStorage.setItem(KEY, "en"); localStorage.setItem("phx_lang_v", "2"); } lang = localStorage.getItem(KEY) || "en"; } catch (_) {}
  var AR = window.PHX_AR || {}, html = document.documentElement, on = lang === "ar";
  window.PHX_LANG = lang;
  var norm = function (s) { return String(s).replace(/\s+/g, " ").trim(); };
  window.PHX_t = function (s) { return on ? AR[norm(s)] || s : s; };
  window.PHX_ar = function (s) { return AR[norm(s)] || ""; };
  if (on) { html.lang = "ar"; html.dir = "rtl"; html.classList.add("phx-wait"); }

  var ATTRS = ["placeholder", "aria-label", "title", "data-ask", "data-s"];
  function text(n) {
    var v = n.nodeValue, k = norm(v);
    if (!k || !/[A-Za-z]/.test(k)) return;
    var t = AR[k];
    if (t && t !== k) n.nodeValue = v.replace(/^(\s*)[\s\S]*?(\s*)$/, "$1" + t + "$2");
  }
  function attrs(el) {
    for (var i = 0; i < ATTRS.length; i++) {
      var a = ATTRS[i], v = el.getAttribute && el.getAttribute(a);
      var t = v && /[A-Za-z]/.test(v) && AR[norm(v)];
      if (t && t !== v) el.setAttribute(a, t);
    }
  }
  function walk(root) {
    if (root.nodeType === 3) return text(root);
    if (root.nodeType !== 1 || /^(SCRIPT|STYLE|TEXTAREA)$/.test(root.tagName)) return;
    attrs(root);
    var w = document.createTreeWalker(root, 5, null), n;
    while ((n = w.nextNode())) {
      if (n.nodeType === 3) { var p = n.parentNode; if (p && !/^(SCRIPT|STYLE|TEXTAREA)$/.test(p.nodeName)) text(n); }
      else attrs(n);
    }
  }
  function toggle() {
    var b = document.createElement("button");
    b.type = "button"; b.id = "phxLang"; b.setAttribute("data-noi18n", "");
    b.textContent = on ? "EN" : "ع";
    b.title = on ? "Switch to English" : "التحويل للعربي";
    b.setAttribute("aria-label", b.title);
    b.style.cssText = "position:fixed;left:0;top:46%;z-index:9999;border:1px solid #5A3A28;border-left:0;border-radius:0 12px 12px 0;background:#1A1411;color:#FF9F43;font:700 13px Inter,'Noto Kufi Arabic',sans-serif;padding:9px 8px;cursor:pointer;opacity:.9";
    b.onclick = function () { try { localStorage.setItem(KEY, on ? "en" : "ar"); } catch (_) {} location.reload(); };
    var tl = document.querySelector('[data-phx-tools]');
    var nw = tl && tl.getAttribute('data-phx-narrow'), nb = nw && innerWidth < 560 && document.querySelector(nw);
    if (tl) { b.removeAttribute('style'); b.className = 'round'; b.style.cssText = 'cursor:pointer;font-weight:700;color:inherit' + (nb ? ';flex:none' : ''); if (nb) nb.appendChild(b); else tl.after(b); }
    else document.body.appendChild(b);
  }
  function start() {
    if (on) {
      if (AR[norm(document.title)]) document.title = AR[norm(document.title)];
      walk(document.body);
      new MutationObserver(function (list) {
        for (var i = 0; i < list.length; i++) {
          var m = list[i];
          if (m.type === "characterData") text(m.target);
          else if (m.type === "attributes") attrs(m.target);
          else for (var j = 0; j < m.addedNodes.length; j++) walk(m.addedNodes[j]);
        }
      }).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
      html.classList.remove("phx-wait");
    }
    toggle();
  }
  if (on) { var st = document.createElement("style"); st.textContent = "html[dir=rtl] .hp{left:auto!important;right:-9999px!important}html[dir=rtl],html[dir=rtl] body{overflow-x:clip}html.phx-wait body{opacity:0}body{font-family:Inter,'Noto Kufi Arabic',system-ui,sans-serif}"; document.head.appendChild(st); setTimeout(function () { html.classList.remove("phx-wait"); }, 1500); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
