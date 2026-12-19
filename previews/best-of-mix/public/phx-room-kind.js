/* "What kind of meeting?" in the meeting room. Any meeting, not only office ones.
   The choice shapes the minutes (an interview gets strengths and next step, a class gets homework,
   a doctor's visit gets medicines and the next appointment). Remembered on this device only. */
(function () {
  var pane = document.getElementById('p-minutes'), trans = document.getElementById('trans');
  if (!pane || !trans) return;
  var AR = (window.PHX_LANG || 'en') !== 'en' || document.documentElement.lang === 'ar';
  var X = function (en, ar) { return AR ? ar : en; };
  // [key, EN, AR]
  var K = [
    ['team', 'Team meeting', 'اجتماع فريق'], ['client', 'Client call', 'مكالمة عميل'], ['sales', 'Sales call', 'مكالمة مبيعات'],
    ['interview', 'Interview', 'مقابلة'], ['class', 'Class or lecture', 'حصة أو محاضرة'], ['study', 'Study group', 'مذاكرة جماعية'],
    ['doctor', 'Doctor’s visit', 'زيارة دكتور'], ['family', 'Family gathering', 'جمعة عائلية'], ['event', 'Event planning', 'تنظيم مناسبة'],
    ['board', 'Board or committee', 'مجلس أو لجنة'], ['kickoff', 'Project kickoff', 'بداية مشروع'], ['other', 'Something else', 'شي ثاني']
  ];
  var KEY = 'phx_room_kind', cur = '';
  try { cur = localStorage.getItem(KEY) || ''; } catch (e) {}
  if (!K.some(function (k) { return k[0] === cur; })) cur = '';

  var st = document.createElement('style');
  st.textContent = '.rk{margin:2px 0 0}.rk>b{display:block;font-size:14px;margin:0 0 6px}.rk .chipsP button[aria-pressed=true]{background:var(--or2,#B54708)!important;border-color:var(--or2,#B54708)!important;color:#fff!important}';
  document.head.appendChild(st);
  var box = document.createElement('div'); box.className = 'rk';
  box.innerHTML = '<b id="rkL">' + X('What kind of meeting?', 'شو نوع الاجتماع؟') + '</b><div class="chipsP" role="group" aria-labelledby="rkL">' +
    K.map(function (k) { return '<button type="button" data-k="' + k[0] + '" aria-pressed="' + (k[0] === cur) + '">' + (AR ? k[2] : k[1]) + '</button>'; }).join('') + '</div>';
  var lab = pane.querySelector('label[for="trans"]') || trans;
  lab.parentNode.insertBefore(box, lab);
  box.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-k]'); if (!b) return;
    cur = cur === b.dataset.k ? '' : b.dataset.k;
    box.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x.dataset.k === cur); });
    try { cur ? localStorage.setItem(KEY, cur) : localStorage.removeItem(KEY); } catch (e) {}
  });
  window.PHX_roomKind = function () { var k = K.filter(function (x) { return x[0] === cur; })[0]; return k ? k[1] : ''; };

  // send the kind along with the "make minutes" request
  var f0 = window.fetch;
  window.fetch = function (u, o) {
    try {
      if (String(u).indexOf('/api/assistant') >= 0 && o && typeof o.body === 'string' && cur) {
        var b = JSON.parse(o.body); if (b && b.mode === 'minutes') { b.kind = window.PHX_roomKind(); o = Object.assign({}, o, { body: JSON.stringify(b) }); }
      }
    } catch (e) {}
    return f0.apply(this, [u, o]);
  };
})();
