/* Booking page builder: breaks and holiday / season hours, for any business and any culture.
   Adds the two sections to the builder form and keeps the client script that each booking page carries. */
(function () {
  var $ = function (i) { return document.getElementById(i); };
  var AR = function () { return document.documentElement.lang === 'ar'; };
  var X = function (en, ar) { return AR() ? ar : en; };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var S = { breaks: [], special: [] };

  // the script each booking page carries (kept as text so a downloaded page works on its own)
  window.PHXB_CLIENT = '';
  var viaTag = function () { if (window.PHXB_CLIENT) return; var sc = document.createElement('script'); sc.src = 'phx-client-text.js'; document.head.appendChild(sc); };
  fetch('phx-book-client.js').then(function (r) { return r.ok ? r.text() : ''; }).then(function (t) { window.PHXB_CLIENT = t; if (!t) viaTag(); }).catch(viaTag);

  var BREAKS = [['Lunch', 'استراحة الغدا'], ['Prayer', 'الصلاة'], ['Staff break', 'استراحة الموظفين'], ['Cleaning', 'التنظيف'], ['Team meeting', 'اجتماع الفريق']];
  var SEASONS = [['Ramadan', 'رمضان'], ['Eid', 'العيد'], ['National Day', 'اليوم الوطني'], ['Christmas', 'الكريسماس'], ['New Year', 'رأس السنة'], ['Diwali', 'ديوالي'], ['Lunar New Year', 'رأس السنة القمرية'], ['Summer', 'الصيف'], ['School holidays', 'إجازة المدارس'], ['Exam season', 'موسم الامتحانات'], ['Wedding season', 'موسم الأعراس'], ['Renovation', 'صيانة']];

  var css = document.createElement('style');
  css.textContent =
    '.bx{border:1px solid var(--line,#EADBC6);border-radius:14px;padding:12px;margin:4px 0 12px;background:var(--card2,#F8F0E4)}' +
    '.bx .rw{display:flex;gap:6px;flex-wrap:wrap;align-items:center}.bx .rw>*{flex:1 1 110px;min-width:0}' +
    '.bx .chips2{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}.bx .chips2 button{border:1px solid var(--line2,#D8C3A5);background:#fff;color:var(--or2,#9D420E);border-radius:999px;padding:5px 11px;font-weight:600;font-size:13px;font-family:inherit;cursor:pointer}' +
    '.bx ul{list-style:none;margin:8px 0 0;padding:0;display:grid;gap:6px}.bx li{display:flex;gap:8px;align-items:center;background:#fff;border:1px solid var(--line,#EADBC6);border-radius:10px;padding:7px 10px;font-size:14px}' +
    '.bx li span{flex:1}.bx li button{border:0;background:none;color:var(--bad,#B3261E);font-weight:600;font-size:13px;font-family:inherit;cursor:pointer}' +
    '.bx .add{flex:0 0 auto!important}.bx label.ck{display:flex;gap:6px;align-items:center;font-size:14px;margin:0;flex:0 0 auto!important}.bx label.ck input{width:24px;height:24px}';
  document.head.appendChild(css);

  var anchor = $('bPolicy'); if (!anchor) return;
  var after = anchor.nextElementSibling && anchor.nextElementSibling.classList.contains('hint') ? anchor.nextElementSibling : anchor;
  var box = document.createElement('div');
  box.innerHTML =
    '<label id="brLbl">' + X('Breaks (optional)', 'الاستراحات (اختياري)') + '</label>' +
    '<div class="bx" role="group" aria-labelledby="brLbl"><p class="hint" style="margin:0 0 6px">' + X('Times nobody can book, every day. Prayer times change through the year, so set your own.', 'أوقات ما ينحجز فيها كل يوم. أوقات الصلاة تتغير خلال السنة، فحطها بنفسك.') + '</p>' +
    '<div class="chips2" id="brChips">' + BREAKS.map(function (b, i) { return '<button type="button" data-b="' + i + '">+ ' + X(b[0], b[1]) + '</button>'; }).join('') + '</div>' +
    '<div class="rw"><input class="inp" id="brName" dir="auto" placeholder="' + X('Name, e.g. Lunch', 'الاسم، مثلاً الغدا') + '" aria-label="' + X('Break name', 'اسم الاستراحة') + '"><input class="inp" id="brFrom" type="time" aria-label="' + X('From', 'من') + '"><input class="inp" id="brTo" type="time" aria-label="' + X('To', 'إلى') + '"><button type="button" class="btn ghost add" id="brAdd">' + X('Add', 'أضف') + '</button></div><ul id="brList"></ul></div>' +
    '<label id="spLbl">' + X('Holiday and season hours (optional)', 'مواعيد الإجازات والمواسم (اختياري)') + '</label>' +
    '<div class="bx" role="group" aria-labelledby="spLbl"><p class="hint" style="margin:0 0 6px">' + X('Pick any holiday or season you follow, add the dates, and your page changes its hours by itself on those days.', 'اختار أي إجازة أو موسم تتبعه، حط التواريخ، وصفحتك تغيّر مواعيدها بروحها في هالأيام.') + '</p>' +
    '<div class="chips2" id="spChips">' + SEASONS.map(function (s, i) { return '<button type="button" data-s="' + i + '">' + X(s[0], s[1]) + '</button>'; }).join('') + '</div>' +
    '<div class="rw"><input class="inp" id="spName" dir="auto" placeholder="' + X('Holiday or season', 'الإجازة أو الموسم') + '" aria-label="' + X('Holiday or season', 'الإجازة أو الموسم') + '"><input class="inp" id="spFrom" type="date" aria-label="' + X('First day', 'أول يوم') + '"><input class="inp" id="spTo" type="date" aria-label="' + X('Last day', 'آخر يوم') + '"></div>' +
    '<div class="rw" style="margin-top:6px"><input class="inp" id="spOpen" type="time" aria-label="' + X('Opens at', 'يفتح الساعة') + '"><input class="inp" id="spClose" type="time" aria-label="' + X('Closes at', 'يسكّر الساعة') + '"><label class="ck"><input type="checkbox" id="spShut"> ' + X('Closed', 'مسكّر') + '</label><button type="button" class="btn ghost add" id="spAdd">' + X('Add', 'أضف') + '</button></div>' +
    '<p class="err" id="spErr" style="margin:6px 0 0" aria-live="polite"></p><ul id="spList"></ul></div>';
  after.insertAdjacentElement('afterend', box);

  function draw() {
    $('brList').innerHTML = S.breaks.map(function (b, i) { return '<li><span dir="auto">' + esc(b.label) + ' · ' + esc(b.from) + '–' + esc(b.to) + '</span><button type="button" data-rb="' + i + '">' + X('Remove', 'شيل') + '</button></li>'; }).join('');
    $('spList').innerHTML = S.special.map(function (s, i) { return '<li><span dir="auto"><b>' + esc(s.name) + '</b> · ' + esc(s.from) + ' → ' + esc(s.to) + ' · ' + (s.closed ? X('Closed', 'مسكّر') : esc(s.open) + '–' + esc(s.close)) + '</span><button type="button" data-rs="' + i + '">' + X('Remove', 'شيل') + '</button></li>'; }).join('');
  }
  box.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.dataset.b) { var p = BREAKS[+b.dataset.b]; $('brName').value = X(p[0], p[1]); $('brFrom').focus(); }
    else if (b.dataset.s) { var q = SEASONS[+b.dataset.s]; $('spName').value = X(q[0], q[1]); $('spFrom').focus(); }
    else if (b.id === 'brAdd') {
      var f = $('brFrom').value, t = $('brTo').value; if (!f || !t) { $('brFrom').focus(); return; }
      S.breaks.push({ label: $('brName').value.trim() || X('Break', 'استراحة'), from: f, to: t }); $('brName').value = $('brFrom').value = $('brTo').value = ''; draw();
    } else if (b.id === 'spAdd') {
      var n = $('spName').value.trim(), a = $('spFrom').value, z = $('spTo').value, shut = $('spShut').checked, o = $('spOpen').value, c = $('spClose').value;
      var err = !n ? X('Name the holiday or season.', 'سمّ الإجازة أو الموسم.') : !a || !z ? X('Add the first and last day.', 'حط أول وآخر يوم.') : z < a ? X('The last day is before the first day.', 'آخر يوم قبل أول يوم.') : !shut && (!o || !c) ? X('Add the opening hours, or tick Closed.', 'حط المواعيد، أو اختار مسكّر.') : '';
      $('spErr').textContent = err; if (err) return;
      S.special.push({ name: n, from: a, to: z, closed: shut, open: shut ? '' : o, close: shut ? '' : c });
      ['spName', 'spFrom', 'spTo', 'spOpen', 'spClose'].forEach(function (k) { $(k).value = ''; }); $('spShut').checked = false; draw();
    } else if (b.dataset.rb) { S.breaks.splice(+b.dataset.rb, 1); draw(); }
    else if (b.dataset.rs) { S.special.splice(+b.dataset.rs, 1); draw(); }
  });
  $('spShut').onchange = function () { $('spOpen').disabled = $('spClose').disabled = this.checked; };

  window.PHXBX = {
    get: function () { return { breaks: S.breaks.slice(), special: S.special.slice() }; },
    set: function (d) { S.breaks = (d && d.breaks) || []; S.special = (d && d.special) || []; draw(); }
  };
})();
