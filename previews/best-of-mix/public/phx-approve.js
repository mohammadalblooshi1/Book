/* PHONIEX approval card: nothing leaves the chat without your OK.
   Every time the assistant is about to open WhatsApp or email with a message, it first shows a small card:
   who it goes to, how, and the exact words (which you can change). Only "Looks good" opens the app,
   and you still press send there yourself. Each approval is written to the activity log. */
(function () {
  if (window.PHX_approve) return;
  var AR = function () { return document.documentElement.lang === 'ar'; };
  var L = function (en, ar) { return AR() ? ar : en; };
  var rawOpen = window.open.bind(window);

  var st = document.createElement('style');
  st.textContent =
    'dialog.apv{border:0;padding:0;border-radius:20px;width:min(460px,calc(100vw - 32px));max-height:calc(100vh - 32px);background:#fff;color:var(--ink,#16120F);box-shadow:0 24px 60px rgba(40,25,10,.25)}' +
    'dialog.apv::backdrop{background:rgba(30,20,10,.45)}.apv form{display:grid;gap:12px;padding:18px}' +
    '.apv h2{margin:0;font-size:19px}.apv .who{display:grid;gap:4px;background:#FBF6EE;border:1px solid var(--line,#E8DCCB);border-radius:14px;padding:10px 12px;font-size:14.5px}' +
    '.apv .who span{color:var(--mut,#6B5A4B)}.apv .who b{color:var(--ink,#16120F);font-weight:600;unicode-bidi:plaintext}' +
    '.apv label{display:grid;gap:6px;font-size:14px;color:var(--mut,#6B5A4B)}' +
    '.apv textarea{font:inherit;font-size:15px;color:var(--ink,#16120F);border:1px solid var(--line2,#D8C3A5);border-radius:12px;padding:10px 12px;min-height:110px;max-height:40vh;resize:vertical;background:#fff}' +
    '.apv textarea:focus-visible,.apv button:focus-visible{outline:3px solid var(--or,#D97706);outline-offset:2px}' +
    '.apv .nt{margin:0;font-size:13.5px;color:var(--mut,#6B5A4B)}.apv .bt{display:flex;gap:10px;flex-wrap:wrap}' +
    '.apv .bt button{flex:1 1 160px;border-radius:999px;padding:12px 16px;font-weight:600;font-size:15px;font-family:inherit;cursor:pointer;border:1px solid var(--line2,#D8C3A5);background:#fff;color:var(--ink,#16120F)}' +
    '.apv .bt .go{background:var(--or2,#B54708);border-color:var(--or2,#B54708);color:#fff}';
  document.head.appendChild(st);

  function parse(url) {
    var u; try { u = new URL(url, location.href); } catch (_) { return null; }
    if (u.protocol === 'https:' && /^(wa\.me|api\.whatsapp\.com)$/.test(u.hostname)) {
      var n = (u.pathname.replace(/\D/g, '') || u.searchParams.get('phone') || '').replace(/\D/g, '');
      return { kind: 'wa', to: n ? '+' + n : '', text: u.searchParams.get('text') || '', build: function (t) { return 'https://wa.me/' + n + '?text=' + encodeURIComponent(t); } };
    }
    if (u.protocol === 'mailto:') {
      var to = decodeURIComponent(u.pathname || '');
      var subj = u.searchParams.get('subject') || '';
      return { kind: 'mail', to: to, text: u.searchParams.get('body') || '', build: function (t) { return 'mailto:' + encodeURIComponent(to).replace(/%40/g, '@') + '?subject=' + encodeURIComponent(subj) + '&body=' + encodeURIComponent(t); } };
    }
    return null;
  }

  var dlg;
  function show(p, done) {
    if (!dlg) { dlg = document.createElement('dialog'); dlg.className = 'apv'; document.body.appendChild(dlg); }
    dlg.setAttribute('dir', AR() ? 'rtl' : 'ltr');
    dlg.setAttribute('aria-labelledby', 'apvH');
    var via = p.kind === 'wa' ? 'WhatsApp' : L('Email', 'الإيميل');
    dlg.innerHTML = '<form method="dialog"><h2 id="apvH"></h2><div class="who"><div><span></span> <b data-via></b></div><div><span></span> <b data-to dir="auto"></b></div></div>' +
      '<label><span data-l></span><textarea data-x dir="auto"></textarea></label><p class="nt"></p>' +
      '<div class="bt"><button type="button" class="go" data-ok></button><button type="button" data-no></button></div></form>';
    var q = function (s) { return dlg.querySelector(s); };
    q('#apvH').textContent = L('Check before it goes', 'تأكد قبل لا ينرسل');
    var sp = dlg.querySelectorAll('.who span');
    sp[0].textContent = L('How:', 'كيف:'); sp[1].textContent = L('To:', 'لمنو:');
    q('[data-via]').textContent = via;
    q('[data-to]').textContent = p.to || L('You choose the person in ' + via, 'تختار الشخص في ' + via);
    q('[data-l]').textContent = L('The exact words (you can change them)', 'نفس الكلام اللي بينرسل (تقدر تعدّله)');
    q('[data-x]').value = p.text;
    q('.nt').textContent = L('Nothing leaves until you say so. In ' + via + ' you still press send yourself.', 'ما يطلع شي إلا بموافقتك. وفي ' + via + ' أنت اللي تضغط إرسال.');
    q('[data-ok]').textContent = L('Looks good, open ' + via, 'تمام، افتح ' + via);
    q('[data-no]').textContent = L('Not now', 'مب الحين');
    var close = function (ok) { var t = q('[data-x]').value; dlg.close(); done(ok, t); };
    q('[data-ok]').onclick = function () { close(true); };
    q('[data-no]').onclick = function () { close(false); };
    dlg.oncancel = function (e) { e.preventDefault(); close(false); };
    dlg.showModal();
    q('[data-ok]').focus();
  }

  window.PHX_approve = function (url, name, feats) {
    var p = parse(url); if (!p) return rawOpen(url, name, feats);
    show(p, function (ok, text) {
      if (!ok) { if (window.PHX_A && window.PHX_A.toast) window.PHX_A.toast(L('Not sent', 'ما انرسل'), L('Nothing left the chat.', 'ما طلع شي من المحادثة.')); return; }
      var first = String(text || '').split('\n')[0].trim().slice(0, 60);
      try { if (window.PHX_addLog) window.PHX_addLog({ act: 'approved', type: 'message', title: (p.kind === 'wa' ? 'WhatsApp' : L('Email', 'إيميل')) + (p.to ? ' → ' + p.to : '') + (first ? ': ' + first : '') }); } catch (_) {}
      rawOpen(p.build(text), name || '_blank', feats || 'noopener');
    });
    return null;
  };
  window.open = function (url, name, feats) {
    if (typeof url === 'string' && parse(url)) return window.PHX_approve(url, name, feats);
    return rawOpen(url, name, feats);
  };
})();
