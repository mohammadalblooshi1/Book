/* PHONIEX assistant tools (loaded after the main script of assistant.html).
   Renewals, ready-check, evening message, at your pace, activity log, family helper,
   minutes "each person's part", request vs confirmed, what I know, parked registrations,
   Friday hours and "hand a task to someone". Everything stays on this device (localStorage). */
(function () {
'use strict';
const A = window.PHX_A; if (!A) return;
const AR_ON = window.PHX_LANG !== 'en';
const L = (en, ar) => AR_ON ? ar : en;
const esc = A.esc, LS = A.LS, norm = A.normAr;
const $ = id => document.getElementById(id);
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const clip = (s, n) => String(s == null ? '' : s).replace(/\s+/g, ' ').trim().slice(0, n);
const today = () => A.ymd(A.uaeNow());
const addDays = (d, n) => A.ymd(new Date(Date.parse(d + 'T12:00:00Z') + n * 864e5));
const dayDiff = (a, b) => Math.round((Date.parse(b + 'T12:00:00Z') - Date.parse(a + 'T12:00:00Z')) / 864e5);
const isYmd = s => /^\d{4}-\d{2}-\d{2}$/.test(s || '') && !isNaN(Date.parse(s + 'T12:00:00Z'));
const at9 = d => Date.parse(d + 'T09:00:00+04:00');
const uaeYmdOf = ms => A.ymd(new Date(ms + 4 * 36e5));
const fmtD = d => isYmd(d) ? new Date(d + 'T12:00:00Z').toLocaleDateString(AR_ON ? 'ar-AE-u-nu-latn' : 'en-GB', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }) : '';
const fmtT = t => { const m = /^(\d{1,2}):(\d{2})/.exec(t || ''); if (!m) return ''; let h = +m[1]; const pm = h >= 12; h = h % 12 || 12; return h + ':' + m[2] + ' ' + (pm ? L('pm', 'م') : L('am', 'ص')); };
const fmtWhen = ms => new Date(ms).toLocaleString(AR_ON ? 'ar-AE-u-nu-latn' : 'en-GB', { timeZone: 'Asia/Dubai', weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
const userName = () => clip(LS.get('phx_name', '') || '', 40);

/* ---------- styles ---------- */
const css = document.createElement('style');
css.textContent = `
.tl{display:flex;align-items:center;gap:10px;border:1px solid var(--line);background:#120D0A;border-radius:12px;padding:10px 12px;margin-top:8px}
.tl>span{flex:1;min-width:0;overflow-wrap:anywhere}
.tl small{color:var(--dim);font-size:12px;flex:none}
.tl.done>span{color:var(--dim);text-decoration:line-through}
.mcs{display:flex;align-items:center;gap:10px;border:1px solid var(--line);border-radius:12px;padding:10px 12px;margin-top:8px}
.mcs>span{flex:1;min-width:0}
.sw{width:44px;height:26px;border-radius:99px;border:1px solid var(--line);background:#2A1E17;flex:none;position:relative;padding:0;cursor:pointer;transition:background .2s}
.sw::after{content:'';position:absolute;top:3px;inset-inline-start:3px;width:18px;height:18px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.3);transition:inset-inline-start .2s}
.sw[aria-checked=true]{background:var(--ok,#2E9E5B);border-color:transparent}
.sw[aria-checked=true]::after{inset-inline-start:21px}
.mca{width:100%;margin-top:6px}
.pace{margin:10px 0 4px;padding:10px 12px;border-radius:12px;font-size:14px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.18);color:#fff}.pace.tight{background:rgba(232,120,40,.22);border-color:rgba(255,170,90,.55)}.pace.ok{color:#cfe9c9}.mcl{margin-top:14px;padding:12px 14px;border-radius:14px;background:rgba(201,107,30,.07);border:1px solid rgba(201,107,30,.22)}.mcl .h4t{margin:0 0 4px}.mcli{margin:8px 0 10px;padding:0;list-style:none;display:grid;gap:6px}.mcli li{padding:8px 12px;border-radius:10px;background:#fff;border:1px solid rgba(201,107,30,.18);color:inherit;font-size:14px}.mcp{white-space:pre-wrap;border:1px dashed var(--line);border-radius:12px;padding:10px 12px;margin-top:10px;font-size:14px}
.tick{width:28px;height:28px;border-radius:8px;border:1.5px solid #5A3A28;background:none;flex:none;display:grid;place-items:center;color:var(--ok);padding:0;font-weight:700}
.tick[aria-pressed=true]{border-color:var(--ok);background:#12301F}
.tick[aria-pressed=true]::after{content:'✓'}
.pill2{display:inline-block;font-size:12px;font-weight:700;border-radius:99px;padding:3px 10px;border:1px solid #5A3A28;color:var(--or2);white-space:nowrap}
.pill2.ok{color:var(--ok);border-color:#2F6B4D}.pill2.wait{color:var(--gold);border-color:#6B5A2F}.pill2.bad{color:var(--bad);border-color:#6B3A2F}
.xbox{border-top:1px dashed var(--line);margin-top:12px;padding-top:10px}
.xnote{border-inline-start:3px solid var(--gold);background:#1F1A10;border-radius:10px;padding:8px 12px;margin-top:10px;font-size:14px;color:var(--mut)}
.xmut{color:var(--dim);font-size:13px;margin:6px 0 0}
.xok{color:var(--ok)}
.set{display:flex;align-items:flex-start;gap:12px;padding:14px 0;border-bottom:1px solid var(--line)}
.set>div{flex:1;min-width:0}.set small{display:block;color:var(--dim);font-size:13px}
.sw{position:relative;width:50px;height:30px;border-radius:99px;border:1px solid var(--line);background:var(--card2);flex:none;padding:0}
.sw::after{content:'';position:absolute;top:4px;inset-inline-start:4px;width:20px;height:20px;border-radius:50%;background:var(--mut);transition:inset-inline-start .2s}
.sw[aria-checked=true]{background:var(--or);border-color:var(--or)}.sw[aria-checked=true]::after{inset-inline-start:24px;background:#fff}
.tabs{display:flex;gap:6px;margin:14px 0 4px;flex-wrap:wrap}
.tabs button{border:1px solid var(--line);background:var(--card);border-radius:99px;padding:8px 14px;color:#fff}
.tabs button[aria-selected=true]{border-color:var(--or);background:#2A160B}
.h2t{font:600 24px 'DM Sans','Noto Kufi Arabic',sans-serif;margin:8px 0 6px}
.lead2{color:var(--mut);margin:0 0 12px}
.h4t{font:600 17px 'DM Sans','Noto Kufi Arabic',sans-serif;margin:22px 0 2px}
.xin{background:#120D0A;border:1px solid var(--line);border-radius:10px;padding:9px 10px;width:100%;color:#fff}
.xrow{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px;align-items:center}
.xrow>label{font-size:13px;color:var(--mut);flex:1 1 180px}
.xrow>label .xin{margin-top:4px;display:block}
.who{font-weight:600;color:var(--or2);margin-top:12px}
.toast span{white-space:pre-line}
body.big{font-size:18px}
body.big .msg.ai p,body.big .card .d,body.big .tl,body.big .up .m span,body.big .msg.user .bub{font-size:19px}
body.big .box textarea{font-size:19px}body.big .btn{font-size:17px;min-height:46px}
body.big .nav a,body.big .nav button,body.big .list button{font-size:18px}
body.big .chip,body.big .opts span{font-size:15px}body.big .xmut,body.big .xnote{font-size:16px}
`;
document.head.appendChild(css);

/* ---------- settings ---------- */
const SET_K = 'phx_set';
let S = Object.assign({ evening: { on: false, time: '20:30' }, speak: false, one: false }, LS.get(SET_K, {}));
if (!S.evening || typeof S.evening !== 'object') S.evening = { on: false, time: '20:30' };
if (!/^\d{2}:\d{2}$/.test(S.evening.time || '')) S.evening.time = '20:30';
const saveS = () => LS.set(SET_K, S);
const bigOn = () => { try { return !!localStorage.getItem('phx_big'); } catch (_) { return false; } };
const setBig = v => { try { localStorage.setItem('phx_big', v ? '1' : ''); } catch (_) {} document.body.classList.toggle('big', !!v); };
setBig(bigOn());
const canSpeak = 'speechSynthesis' in window && typeof window.SpeechSynthesisUtterance === 'function';

/* ---------- notifications (same path as the page's alerts) ---------- */
const FIRED_K = 'phx_tfired';
const fired = () => LS.get(FIRED_K, {});
const markFired = k => { const f = fired(); f[k] = Date.now(); Object.keys(f).forEach(x => { if (f[x] < Date.now() - 400 * 864e5) delete f[x]; }); LS.set(FIRED_K, f); };
function notify(title, body, tag, onClick) {
  A.toast(title, body, onClick);
  try { if (navigator.vibrate && (!navigator.userActivation || navigator.userActivation.hasBeenActive)) navigator.vibrate([200, 100, 200]); } catch (_) {}
  if (!('Notification' in window) || Notification.permission !== 'granted') return;
  const opt = { body, tag: tag || uid(), icon: 'icon.svg', badge: 'icon.svg', data: { url: 'assistant.html' } };
  const r = A.swReg; if (r) r.showNotification(title, opt).catch(() => {}); else { try { new Notification(title, opt); } catch (_) {} }
}

/* ---------- activity log (سجل العنقاء) ---------- */
const LOG_K = 'phx_log';
let log = LS.get(LOG_K, []); if (!Array.isArray(log)) log = [];
const saveLog = () => { log = log.slice(0, 200); LS.set(LOG_K, log); };
function addLog(e) { e.id = uid(); e.at = Date.now(); log.unshift(e); saveLog(); return e; }
window.PHX_addLog = addLog;
const snapItems = () => { const m = {}; A.items.forEach(i => { m[i.id] = JSON.stringify(i); }); return m; };
let snap = snapItems(), quiet = false;
/* changes made by the assistant itself (status flags, "sent" marks) are not logged as your edits */
function sys(fn) { quiet = true; try { fn(); A.save(); } finally { quiet = false; } }
window.PHX_onSave = function () {
  const now = snapItems();
  if (!quiet) {
    for (const id in now) {
      if (!snap[id]) { const it = JSON.parse(now[id]); addLog({ act: it.type === 'note' ? 'note' : 'created', type: it.type, title: it.title, itemId: id }); }
      else if (snap[id] !== now[id]) {
        const it = JSON.parse(now[id]), last = log.find(e => e.itemId === id);
        if (last && !last.undone && (last.act === 'edited' || last.act === 'created' || last.act === 'note') && Date.now() - last.at < 120000) { last.title = it.title; saveLog(); }
        else addLog({ act: 'edited', type: it.type, title: it.title, itemId: id, prev: snap[id] });
      }
    }
    for (const id in snap) if (!now[id]) { const it = JSON.parse(snap[id]); addLog({ act: 'deleted', type: it.type, title: it.title, itemId: id, prev: snap[id] }); }
  }
  snap = now; counts();
};
window.PHX_onFire = function (it) { addLog({ act: 'fired', type: it.type, title: (it.data && it.data.title) || it.title }); };
const TYPE_N = { reminder: ['reminder', 'تذكير'], appointment: ['appointment', 'موعد'], note: ['note', 'ملاحظة'], form: ['form', 'نموذج'], request: ['request tracker', 'متابعة طلب'], renewal: ['renewal', 'تجديد'], parked: ['parked registration', 'تسجيل ينتظر'], handed: ['handed task', 'مهمة لشخص'], message: ['message', 'رسالة'], evening: ['evening message', 'رسالة الليل'] };
const ACT_N = { created: ['Created', 'سويت'], note: ['Saved', 'حفظت'], edited: ['Edited', 'عدّلت'], deleted: ['Deleted', 'مسحت'], fired: ['Sent a reminder for', 'أرسلت تنبيه عن'], undo: ['Undid', 'تراجعت عن'], approved: ['You approved', 'وافقت على'] };
function canUndo(e) {
  if (e.undone || !e.itemId) return false;
  const has = A.items.some(x => x.id === e.itemId);
  if (e.act === 'created' || e.act === 'note') return has;
  if (e.act === 'deleted') return !has && !!e.prev;
  if (e.act === 'edited') return has && !!e.prev && log.find(x => x.itemId === e.itemId && !x.undone) === e;
  return false;
}
function undo(id) {
  const e = log.find(x => x.id === id); if (!e || !canUndo(e)) return;
  sys(() => {
    if (e.act === 'created' || e.act === 'note') A.items = A.items.filter(x => x.id !== e.itemId);
    else { const it = JSON.parse(e.prev); A.items = [it, ...A.items.filter(x => x.id !== it.id)]; }
  });
  e.undone = true; saveLog();
  A.toast(L('Undone', 'تراجعت'), e.title || '');
}
function logRows(withDelete) {
  if (!log.length) return `<p class="xmut">${L('Nothing yet. What I do for you shows here.', 'ما في شي للحين. اللي أسويه لك يبين هني.')}</p>`;
  return log.map(e => {
    const a = ACT_N[e.act] || [e.act, e.act], t = TYPE_N[e.type] || [e.type || '', e.type || ''];
    const right = canUndo(e) ? `<button class="btn ghost sm" data-undo="${esc(e.id)}">${L('Undo', 'تراجع')}</button>`
      : e.undone ? `<small class="xok">${L('Undone', 'تراجعت')}</small>` : e.act === 'fired' ? `<small>${L('Sent', 'انرسل')}</small>` : '';
    return `<div class="tl"><span dir="auto"><b>${L(a[0], a[1])} ${L(t[0], t[1])}</b>${e.title ? ': ' + esc(e.title) : ''}<br><small>${esc(fmtWhen(e.at))}</small></span>${right}${withDelete ? `<button class="btn ghost sm" data-logdel="${esc(e.id)}" aria-label="${L('Delete this line', 'امسح هالسطر')}">✕</button>` : ''}</div>`;
  }).join('');
}
function bindLog(root, redraw) {
  root.addEventListener('click', ev => {
    const u = ev.target.closest('[data-undo]'); if (u) { undo(u.dataset.undo); redraw(); return; }
    const d = ev.target.closest('[data-logdel]'); if (d) { log = log.filter(x => x.id !== d.dataset.logdel); saveLog(); redraw(); }
  });
}
function logView() {
  const inner = A.page(L('Activity log', 'سجل العنقاء'), 'log');
  const draw = () => {
    inner.innerHTML = `<h2 class="h2t">${L('Activity log', 'سجل العنقاء')}</h2><p class="lead2">${L('What I did for you, newest first. Undo where possible.', 'كل شي سويته لك، الأحدث فوق. تقدر تتراجع لين يصير.')}</p>${logRows(false)}
    <p class="xmut">${L('Sent messages and reminders can’t be pulled back. The log keeps the last 200 lines, on this device only.', 'الرسايل والتنبيهات اللي انرسلت ما تنسحب. السجل يحفظ آخر 200 سطر، على هالجهاز بس.')}</p>`;
  };
  draw(); bindLog(inner, draw);
}

/* ---------- ready-check (قبل لا نبدأ) ---------- */
const RC = {
  id: { n: ['Emirates ID renewal', 'تجديد الهوية الإماراتية'], items: [
    ['Current ID', 'الهوية الحالية', 'Document', 'مستند'],
    ['Photo with a white background', 'صورة شخصية بخلفية بيضا', 'Document', 'مستند'],
    ['Residence renewal first, if you are not a citizen', 'تجديد الإقامة أول، إذا مب مواطن', 'Approval', 'موافقة'],
    ['The fee', 'الرسوم', 'Fee', 'رسوم'],
    ['Typing centre or the official app', 'مركز طباعة أو التطبيق الرسمي', 'Typing', 'طباعة'],
    ['Biometrics (fingerprints), if they ask', 'البصمة، إذا طلبوها', 'Biometrics', 'بصمة']],
    end: ['Ready. You book on the official channel; I can remind you.', 'جاهز. الحجز من القناة الرسمية، وأنا أذكّرك.'] },
  car: { n: ['Car registration renewal (Mulkiya)', 'تجديد ملكية السيارة'], items: [
    ['Valid car insurance', 'تأمين ساري للسيارة', 'Document', 'مستند'],
    ['Traffic fines paid', 'المخالفات مدفوعة', 'Fee', 'رسوم'],
    ['Vehicle test, if the car’s age needs it', 'فحص السيارة، إذا عمرها يطلبه', 'Test', 'فحص'],
    ['The renewal fee', 'رسوم التجديد', 'Fee', 'رسوم'],
    ['The official app or a service centre', 'التطبيق الرسمي أو مركز خدمة', 'Typing', 'طباعة']],
    end: ['Ready. You renew on the official app or at a centre; I can remind you.', 'جاهز. التجديد من التطبيق الرسمي أو المركز، وأنا أذكّرك.'] },
  hall: { n: ['Hall booking', 'حجز قاعة'], items: [
    ['The venue’s approval first', 'موافقة القاعة أول', 'Approval', 'موافقة'],
    ['Your ID or trade licence copy', 'نسخة الهوية أو الرخصة التجارية', 'Document', 'مستند'],
    ['Date and number of guests', 'التاريخ وعدد الضيوف', 'Details', 'تفاصيل'],
    ['The fee and any deposit (ask the venue)', 'الرسوم وأي تأمين (اسأل القاعة)', 'Fee', 'رسوم'],
    ['The venue’s booking form', 'نموذج الحجز حق القاعة', 'Typing', 'طباعة']],
    end: ['Ready. Now we can send the booking request.', 'جاهز. الحين نقدر نرسل طلب الحجز.'] },
  other: { n: ['Any registration or booking', 'أي تسجيل أو حجز'], items: [
    ['Documents (ID, photos, certificates)', 'المستندات (الهوية، الصور، الشهادات)', 'Document', 'مستند'],
    ['Any approval needed first', 'أي موافقة لازم قبل', 'Approval', 'موافقة'],
    ['The fee', 'الرسوم', 'Fee', 'رسوم'],
    ['Typing centre or the official app', 'مركز طباعة أو التطبيق الرسمي', 'Typing', 'طباعة'],
    ['Biometrics, if they ask', 'البصمة، إذا طلبوها', 'Biometrics', 'بصمة'],
    ['Medical test, if it is needed', 'الفحص الطبي، إذا يحتاجونه', 'Test', 'فحص']],
    end: ['Ready. Now we can send the request.', 'جاهز. الحين نقدر نرسل الطلب.'] }
};
const RC_K = 'phx_rc';
function pickRC(t) {
  t = norm(t).toLowerCase();
  if (/emirates id|\bid card|هوية|هويتي|الهويه/.test(t)) return 'id';
  if (/mulkiya|car registration|vehicle|ملكية|ملكيه|مليكة|السيارة|سيارتي|السياره/.test(t)) return 'car';
  if (/\bhall\b|venue|wedding|قاعة|قاعه|عرس|زفاف/.test(t)) return 'hall';
  return 'other';
}
function rcHtml(key, picker) {
  const t = RC[key] || RC.other, tk = (LS.get(RC_K, {})[key]) || {};
  const left = t.items.filter((_, i) => !tk[i]).length, all = left === 0;
  return `${picker ? `<div class="opts">${Object.keys(RC).map(k => `<span class="chip${k === key ? ' on' : ''}" data-rck="${k}">${L(RC[k].n[0], RC[k].n[1])}</span>`).join('')}</div>` : ''}
  <p class="d" style="margin-top:10px;color:#fff"><b>${L('Before we start', 'قبل لا نبدأ')}: ${L(t.n[0], t.n[1])}</b></p>
  ${t.items.map((it, i) => `<div class="tl${tk[i] ? ' done' : ''}"><button type="button" class="tick" data-rct="${key}:${i}" aria-pressed="${!!tk[i]}" aria-label="${L('I have it', 'عندي')}"></button><span dir="auto">${L(it[0], it[1])}</span><small>${L(it[2], it[3])}</small></div>`).join('')}
  <p class="d" style="margin-top:10px">${all ? `<b class="xok">${L(t.end[0], t.end[1])}</b>` : L('Still needed: ', 'باقي: ') + left + '. ' + L('Booking opens when all are ready.', 'الحجز ينفتح لين يكون كل شي جاهز.')}</p>
  <div class="row"><button type="button" class="btn" data-rcgo="${key}" ${all ? '' : 'disabled'}>${key === 'hall' ? L('Send the booking request', 'أرسل طلب الحجز') : L('Add it to my plans', 'ضيفه لمواعيدي')}</button></div>
  <p class="xmut">${L('Sample list, check the official page. Lists change; I don’t book for you.', 'قائمة مثال، شيّك على الصفحة الرسمية. القوايم تتغير، وأنا ما أحجز عنك.')}</p>`;
}
function bindRC(root, getKey, setKey) {
  root.addEventListener('click', ev => {
    const k = ev.target.closest('[data-rck]'); if (k && setKey) { setKey(k.dataset.rck); return; }
    const t = ev.target.closest('[data-rct]');
    if (t) { const [key, i] = t.dataset.rct.split(':'); const all = LS.get(RC_K, {}); all[key] = all[key] || {}; all[key][i] = !all[key][i]; LS.set(RC_K, all); setKey ? setKey(getKey()) : null; return; }
    const g = ev.target.closest('[data-rcgo]');
    if (g && !g.disabled) { const r = RC[g.dataset.rcgo] || RC.other; A.ask((AR_ON ? 'احجز ' : 'Book ') + L(r.n[0], r.n[1])); }
  });
}
function rcCard(o, m) {
  const el = document.createElement('div'); el.className = 'card';
  const draw = () => { el.innerHTML = `<span class="kind">${L('Ready-check', 'قبل لا نبدأ')}</span>` + rcHtml(o.key, true); };
  if (!RC[o.key]) o.key = 'other';
  draw(); bindRC(el, () => o.key, k => { o.key = RC[k] ? k : 'other'; draw(); A.save(); });
  return el;
}

/* ---------- meeting checklist: switches before, action checklist after ---------- */
const MEET_RE = /\b(meeting|meet|call|zoom|teams|google meet|interview|standup|stand-up|review|workshop|catch.?up)\b|اجتماع|ميتنج|ميتينغ|مكالمة|مقابلة|لقاء/i;
const MC = [
  ['agenda', 'Agenda for the meeting', 'جدول أعمال للاجتماع', 1],
  ['short', 'Keep it short', 'خله قصير', 0],
  ['notes', 'PHONIEX takes the notes (with everyone’s OK)', 'العنقاء ياخذ الملاحظات (بموافقة الكل)', 1],
  ['few', 'Invite only the people who decide', 'ادعِ بس اللي يقررون', 0],
  ['turns', 'Everyone gets a turn to speak', 'كل واحد ياخذ دوره في الكلام', 0]
];
// "Since last time": open items from the latest meeting notes (read only), one tap onto the new agenda
function sinceLast(o) {
  let ch = []; try { ch = JSON.parse(localStorage.getItem('phx_chats') || '[]') || []; } catch (_) {}
  const words = String((o.with || '') + ' ' + (o.title || '')).toLowerCase().split(/[\s,،&+]+/).filter(w => w.length > 2 && !/^(meeting|with|the|and|team|اجتماع|ويا|مع|فريق)$/.test(w));
  let best = null;
  for (const c of ch) for (const mm of (c.msgs || [])) {
    if (!mm || !mm.data || !mm.data.reply) continue; const acts = actionsOf(mm.data.reply); if (!acts.length) continue;
    const t = mm.data._mt || {}, open = acts.filter((x, i) => !t[i]).map(x => x.text);
    const hit = words.some(w => acts.some(x => (x.who + ' ' + x.text).toLowerCase().includes(w)) || String(c.title || '').toLowerCase().includes(w));
    const r = { title: c.title || '', total: acts.length, open, hit };
    if (!best || (hit && !best.hit)) best = r; if (best.hit) break;
  }
  return best && best.open.length ? best : null;
}
function meetCard(o, m) {
  const el = document.createElement('div'); el.className = 'card';
  o._mc = o._mc && typeof o._mc === 'object' ? o._mc : {};
  const on = k => (k in o._mc ? !!o._mc[k] : !!(MC.find(x => x[0] === k) || [])[3]);
  const inv = () => {
    const ln = [L('Meeting: ', 'اجتماع: ') + (o.title || L('Meeting', 'اجتماع')) + (o.date || o.time ? ' · \u2066' + [o.date, o.time].filter(Boolean).join(' ') + '\u2069' : '')];
    if (on('agenda')) { const t = String(o._ag || '').split('\n').map(x => x.trim()).filter(Boolean).slice(0, 5); ln.push(L('Agenda:', 'جدول الأعمال:') + (t.length ? '\n' + t.map((x, i) => (i + 1) + '. ' + x).join('\n') : ' ' + L('to follow', 'بيوصلكم'))); }
    if (on('short')) ln.push(L('We will keep it to ' + (+o.minutes || 30) + ' minutes.', 'بنخليه ' + (+o.minutes || 30) + ' دقيقة بس.'));
    if (on('turns')) ln.push(L('Everyone gets a turn to speak.', 'كل واحد بياخذ دوره في الكلام.'));
    if (on('notes')) ln.push(L('PHONIEX AI will take the notes only if everyone agrees. Reply if you prefer no notes.', 'العنقاء (ذكاء اصطناعي) بياخذ الملاحظات بس إذا الكل وافق. رد علي لو ما تبا ملاحظات.'));
    return ln.join('\n\n');
  };
  const draw = () => {
    const n = MC.filter(x => on(x[0])).length;
    el.innerHTML = `<span class="kind">${L('Meeting checklist', 'قائمة الاجتماع')}</span>
    <p class="d" style="margin-top:6px">${L('Switch on what this meeting needs. ', 'شغّل اللي يحتاجه هالاجتماع. ')}<b>${n}/${MC.length}</b></p>
    ${MC.map(x => `<div class="mcs"><span dir="auto">${L(x[1], x[2])}</span><button type="button" class="sw" role="switch" data-mcs="${x[0]}" aria-checked="${on(x[0])}" aria-label="${esc(L(x[1], x[2]))}"></button></div>` + (x[0] === 'agenda' && on('agenda') ? `<textarea class="mca" rows="3" maxlength="400" dir="auto" data-mcag placeholder="${esc(L('One topic per line (up to 5)', 'كل موضوع في سطر (لين ٥)'))}">${esc(o._ag || '')}</textarea>` : '') + (x[0] === 'few' && on('few') ? `<p class="xmut">${L('Tip: people who only need the result can get the action list afterwards.', 'نصيحة: اللي يحتاجون النتيجة بس، يوصلهم ملخص المهام بعدين.')}</p>` : '')).join('')}
    ${(() => { const sl = sinceLast(o); if (!sl) return ''; el._sl = sl; const added = sl.open.slice(0, 5).every(x => String(o._ag || '').split('\n').map(y => y.trim()).includes(x)); return `<div class="mcl"><p class="h4t">${L('Since last time', 'من آخر مرة')}</p><p class="xmut" dir="auto">${L('From', 'من')} “${esc(sl.title.slice(0, 48))}”: <b>${sl.open.length}</b> ${L('of', 'من')} ${sl.total} ${L('still open', 'باقية')}</p><ul class="mcli">${sl.open.slice(0, 5).map(x => `<li dir="auto">${esc(x)}</li>`).join('')}</ul><div class="xrow"><button type="button" class="btn ghost sm" data-mcl ${added ? 'disabled' : ''}>${added ? L('On the agenda ✓', 'في جدول الأعمال ✓') : L('Add open items to the agenda', 'حط الباقي في جدول الأعمال')}</button></div></div>`; })()}
    <p class="h4t" style="margin-top:14px">${L('Invite message', 'رسالة الدعوة')}</p><div class="mcp" dir="auto">${esc(inv())}</div>
    <div class="xrow"><button type="button" class="btn ghost sm" data-mcc>${L('Copy', 'انسخ')}</button><button type="button" class="btn ghost sm" data-mcw>${L('Send on WhatsApp', 'أرسل على الواتساب')}</button><button type="button" class="btn sm" data-mcm>${L('After the meeting: notes → action checklist', 'بعد الاجتماع: الملاحظات ← قائمة مهام')}</button></div>
    <p class="xmut">${L('You send the invite yourself. Nothing is recorded without everyone’s OK.', 'إنت اللي ترسل الدعوة. ولا شي يتسجل بدون موافقة الكل.')}</p>`;
  };
  draw();
  el.addEventListener('click', e => {
    const sw = e.target.closest('[data-mcs]'); if (sw) { o._mc[sw.dataset.mcs] = !on(sw.dataset.mcs); A.save(); draw(); const b = el.querySelector(`[data-mcs="${sw.dataset.mcs}"]`); if (b) b.focus(); return; }
    if (e.target.closest('[data-mcl]') && el._sl) { const cur = String(o._ag || '').split('\n').map(x => x.trim()).filter(Boolean); el._sl.open.slice(0, 5).forEach(x => { if (!cur.includes(x)) cur.push(x); }); o._ag = cur.slice(0, 5).join('\n').slice(0, 400); o._mc.agenda = true; A.save(); draw(); const b = el.querySelector('[data-mcl]'); if (b) b.focus(); return; }
    if (e.target.closest('[data-mcc]')) { try { navigator.clipboard && navigator.clipboard.writeText(inv()); } catch (_) {} e.target.textContent = L('Copied ✓', 'انسخ ✓'); return; }
    if (e.target.closest('[data-mcw]')) { window.open('https://wa.me/?text=' + encodeURIComponent(inv()), '_blank', 'noopener'); return; }
    if (e.target.closest('[data-mcm]')) { const ib = document.getElementById('ideas'); if (ib) { ib.click(); const k = document.querySelector('#pop [data-pk="minutes"]'); if (k) k.click(); const pp = document.getElementById('pop'); if (pp) pp.classList.remove('show'); const q = document.getElementById('q'); if (q) q.focus(); } }
  });
  el.addEventListener('input', e => { if (e.target.matches('[data-mcag]')) { o._ag = e.target.value.slice(0, 400); A.save(); const p = el.querySelector('.mcp'); if (p) p.textContent = inv(); } });
  return el;
}

/* ---------- renewals ---------- */
const DOCS = {
  id: ['Emirates ID', 'الهوية الإماراتية', /emirates id|\bid card|\bmy id\b|هوية|هويتي|الهويه/i, 'id'],
  car: ['Car registration (Mulkiya)', 'ملكية السيارة', /mulkiya|car registration|vehicle registration|ملكية|ملكيه|مليكة|استمارة/i, 'car'],
  ejari: ['Tenancy (Ejari)', 'عقد الإيجار (إيجاري)', /ejari|tenancy|lease|rent contract|ايجاري|إيجاري|الإيجار|الايجار/i, 'other'],
  passport: ['Passport', 'جواز السفر', /passport|جواز/i, 'other'],
  visa: ['Residence visa', 'الإقامة', /residence|\bvisa\b|iqama|إقامة|اقامة|إقامتي|اقامتي/i, 'other'],
  licence: ['Driving licence', 'رخصة السواقة', /driving licen[cs]e|licen[cs]e|رخصة|رخصتي|ليسن/i, 'other'],
  other: ['Other document', 'وثيقة ثانية', /$^/, 'other']
};
const MONTHS = [['jan', 'يناير'], ['feb', 'فبراير'], ['mar', 'مارس'], ['apr', 'ابريل|أبريل'], ['may', 'مايو'], ['jun', 'يونيو'], ['jul', 'يوليو'], ['aug', 'اغسطس|أغسطس'], ['sep', 'سبتمبر'], ['oct', 'اكتوبر|أكتوبر'], ['nov', 'نوفمبر'], ['dec', 'ديسمبر']];
function parseDate(t) {
  t = norm(t).toLowerCase(); let m;
  const ok = (y, mo, d) => { const s = y + '-' + String(mo).padStart(2, '0') + '-' + String(d).padStart(2, '0'); return isYmd(s) && +mo >= 1 && +mo <= 12 && +d >= 1 && +d <= 31 ? s : ''; };
  if ((m = /(\d{4})-(\d{1,2})-(\d{1,2})/.exec(t))) return ok(m[1], m[2], m[3]);
  if ((m = /(\d{1,2})[\/.\-](\d{1,2})[\/.\-](\d{4})/.exec(t))) return ok(m[3], m[2], m[1]);
  const mi = s => MONTHS.findIndex(x => new RegExp('^(' + x[0] + '|' + x[1] + ')').test(s)) + 1;
  const MW = '([a-z]{3,9}|[\\u0600-\\u06FF]{3,8})';
  if ((m = new RegExp('(\\d{1,2})\\s+' + MW + ',?\\s+(\\d{4})').exec(t)) && mi(m[2])) return ok(m[3], mi(m[2]), m[1]);
  if ((m = new RegExp(MW + '\\s+(\\d{1,2}),?\\s+(\\d{4})').exec(t)) && mi(m[1])) return ok(m[3], mi(m[1]), m[2]);
  if ((m = new RegExp(MW + '\\s+(\\d{4})').exec(t)) && mi(m[1])) return ok(m[2], mi(m[1]), 1);
  return '';
}
const REL_AR = 'ولدي|بنتي|زوجتي|ريلي|ابوي|أبوي|امي|أمي|الوالد|الوالدة|اخوي|أخوي|اختي|أختي|ولدنا|بنتنا';
function whoseOf(t) {
  t = norm(t); let m;
  if ((m = /\bmy\s+(son|daughter|wife|husband|dad|father|mum|mom|mother|brother|sister)(?:\s+([A-Z][a-z]{1,20}))?(?:'s)?/i.exec(t))) return clip('my ' + m[1].toLowerCase() + (m[2] ? ' ' + m[2] : ''), 40);
  if ((m = new RegExp('(' + REL_AR + ')(?:\\s+([\\u0600-\\u06FF]{2,15}))?').exec(t))) {
    const nm = m[2] && !/^(ينتهي|تنتهي|بينتهي|بتنتهي|يخلص|تخلص|في|يوم|بتاريخ|على|تاريخ|بعد|لين)$/.test(m[2]) && !MONTHS.some(x => new RegExp('^(' + x[1] + ')$').test(m[2])) ? ' ' + m[2] : '';
    return clip(m[1] + nm, 40);
  }
  return '';
}
const docOf = t => { t = norm(t); for (const k in DOCS) if (k !== 'other' && DOCS[k][2].test(t)) return k; return ''; };
const renTitle = o => L(DOCS[o.doc][0], DOCS[o.doc][1]) + (o.whose ? ' · ' + o.whose : '');
function cleanRenewal(o) {
  o = o && typeof o === 'object' ? o : {};
  return { doc: DOCS[o.doc] ? o.doc : (docOf(String(o.doc || '')) || 'other'), whose: clip(String(o.whose || '').replace(/\d{4,}[\d\- ]*/g, ''), 40), expiry: isYmd(o.expiry) ? o.expiry : '', _saved: o._saved };
}
function renReminders(o, it) {
  const f = fired();
  return [90, 30, 7].map(n => { const d = addDays(o.expiry, -n), ms = at9(d), key = 'ren|' + (o._saved || '') + '|' + n;
    return { n, d, sent: !!f[key], passed: ms < Date.now() && !f[key], key, ms, created: it ? it.at : Date.now() }; });
}
function saveRenewal(o) { o._saved = o._saved || uid(); A.saveItem('renewal', renTitle(o), o, o._saved); }
// pace: things still to get ready (ready-check ticks) against the weeks left; nothing invented, only the user's own ticks and the date
function paceHtml(o, left) {
  if (left === null) return '';
  const key = DOCS[o.doc][3], t = RC[key] || RC.other, tk = (LS.get(RC_K, {})[key]) || {};
  const n = t.items.filter((_, i) => !tk[i]).length, w = Math.max(0, Math.floor(left / 7));
  if (!n) return `<p class="pace ok">${L('Everything on the ready-check is ticked.', 'كل شي في «قبل لا نبدأ» جاهز.')}</p>`;
  const tight = left < 0 || n > Math.max(1, w);
  return `<p class="pace${tight ? ' tight' : ''}" role="status"><b>${tight ? L('Tight', 'الوقت ضيق') : L('On track', 'ماشي تمام')}</b> · ${L(n + (n === 1 ? ' thing' : ' things') + ' still to get ready, ' + (w ? w + (w === 1 ? ' week' : ' weeks') + ' left' : 'less than a week left') + '.', 'باقي ' + (n === 1 ? 'شي واحد' : n + ' أشياء') + ' تجهزها، و' + (w ? 'باقي ' + w + ' أسبوع' : 'أقل من أسبوع') + '.')} ${tight ? L('Start this week.', 'ابدا هالأسبوع.') : L('About one a week is enough.', 'شي واحد كل أسبوع يكفي.')}</p>`;
}
function renewalCard(o, m, opt) {
  opt = opt || {};
  const el = document.createElement('div'); el.className = 'card';
  let rcOpen = !!opt.rcOpen;
  const draw = () => {
    const left = o.expiry ? dayDiff(today(), o.expiry) : null;
    const rs = o.expiry ? renReminders(o, A.items.find(x => x.id === o._saved)) : [];
    el.innerHTML = `<span class="kind">${L('Renewal', 'تجديد')}</span><h3 dir="auto">${esc(renTitle(o))}</h3>
    <div class="grid2" style="margin-top:10px">
     <label>${L('Document', 'الوثيقة')}<select data-rk="doc">${Object.keys(DOCS).map(k => `<option value="${k}" ${k === o.doc ? 'selected' : ''}>${L(DOCS[k][0], DOCS[k][1])}</option>`).join('')}</select></label>
     <label>${L('Expiry date', 'تاريخ الانتهاء')}<input type="date" data-rk="expiry" value="${esc(o.expiry)}"></label>
     <label style="grid-column:1/-1">${L('Whose? (optional)', 'حق منو؟ (اختياري)')}<input data-rk="whose" value="${esc(o.whose)}" maxlength="40" dir="auto" placeholder="${L('Me, or e.g. my son Hamdan', 'أنا، أو مثلاً ولدي حمدان')}"></label>
    </div>
    ${o.expiry ? `<p class="d" style="margin-top:12px;font-size:17px;color:#fff"><b>${left < 0 ? L('Expired ' + (-left) + ' days ago', 'انتهت من ' + (-left) + ' يوم') : left === 0 ? L('Expires today', 'تنتهي اليوم') : L(left + ' days left', 'باقي ' + left + ' يوم')}</b></p>
    ${paceHtml(o, left)}
    ${rs.map(r => `<div class="tl${r.passed ? ' done' : ''}"><small>${L(r.n + ' days before', 'قبل ' + r.n + ' يوم')}</small><span>${esc(fmtD(r.d))}</span><small class="${r.sent ? 'xok' : ''}">${r.sent ? L('sent', 'وصلك') : r.passed ? L('passed', 'فات') : L('will reach you', 'بيوصلك')}</small></div>`).join('')}` : `<p class="xmut">${L('Pick the expiry date and I work out the days left and the 3 reminders.', 'اختر تاريخ الانتهاء، وأنا أحسب الباقي والتذكيرات الثلاث.')}</p>`}
    <div class="row">${o._saved ? `<button type="button" class="btn ghost" disabled>${L('Saved ✓', 'محفوظ ✓')}</button>` : `<button type="button" class="btn" data-rsave ${o.expiry ? '' : 'disabled'}>${L('Save & remind me', 'احفظ وذكرني')}</button>`}<button type="button" class="btn ghost" data-rrc aria-expanded="${rcOpen}">${L('Ready-check', 'قبل لا نبدأ')}</button></div>
    ${rcOpen ? `<div class="xbox" data-rcbox>${rcHtml(DOCS[o.doc][3], false)}</div>` : ''}
    <p class="xmut">${L('Each reminder opens the ready-check. Only the type, whose and the date are kept. I never ask for the document number.', 'كل تذكير يفتح «قبل لا نبدأ». أحفظ النوع وحق منو والتاريخ بس. ما أطلب رقم الوثيقة أبداً.')}</p>`;
  };
  draw();
  const sync = () => { if (o._saved) saveRenewal(o); else if (m) A.save(); };
  el.addEventListener('change', e => { const k = e.target.dataset.rk; if (!k) return; o[k] = k === 'expiry' ? (isYmd(e.target.value) ? e.target.value : '') : k === 'whose' ? clip(e.target.value.replace(/\d{4,}[\d\- ]*/g, ''), 40) : e.target.value; sync(); draw(); });
  el.addEventListener('click', e => {
    if (e.target.closest('[data-rsave]')) { saveRenewal(o); A.save(); draw(); A.askNotify(); A.toast(L('Saved ✓', 'محفوظ ✓'), L('I’ll remind you 90, 30 and 7 days before.', 'بذكرك قبل 90 و30 و7 أيام.')); return; }
    if (e.target.closest('[data-rrc]')) { rcOpen = !rcOpen; draw(); return; }
  });
  bindRC(el, () => DOCS[o.doc][3], () => draw());
  return el;
}
function renewalsView(openId) {
  const inner = A.page(L('Renewals', 'تجديداتك'), 'renewal');
  const draw = () => {
    const list = A.items.filter(i => i.type === 'renewal').sort((a, b) => (a.data.expiry || '9').localeCompare(b.data.expiry || '9'));
    inner.innerHTML = `<h2 class="h2t">${L('Renewals', 'تجديداتك')}</h2><p class="lead2">${L('Documents and their expiry dates. 3 reminders: 90, 30 and 7 days before.', 'وثايقك وتواريخ انتهائها. 3 تذكيرات: قبل 90 و30 و7 أيام.')}</p>
    <div class="row" style="margin-bottom:6px"><button type="button" class="btn" data-radd>${L('+ Add a renewal', '+ ضيف تجديد')}</button></div><div data-new></div>`
      + (list.length ? '' : `<p class="xmut">${L('No renewals yet. Type e.g. “my Emirates ID expires on 2027-01-12”.', 'ما في تجديدات للحين. اكتب مثلاً: «هويتي تنتهي 2027-01-12».')}</p>`);
    list.forEach(it => {
      const wrap = document.createElement('div'); it.data._saved = it.id;
      wrap.append(renewalCard(it.data, null, { rcOpen: it.id === openId }));
      const del = document.createElement('button'); del.className = 'btn ghost'; del.textContent = L('Delete', 'امسح'); del.style.marginTop = '-4px';
      del.onclick = () => { A.items = A.items.filter(x => x.id !== it.id); A.save(); draw(); };
      wrap.append(del); inner.append(wrap);
    });
    inner.querySelector('[data-radd]').onclick = () => { const box = inner.querySelector('[data-new]'); box.innerHTML = ''; const o = { doc: 'id', whose: '', expiry: '' }; const c = renewalCard(o, null); c.addEventListener('click', e => { if (e.target.closest('[data-rsave]')) setTimeout(draw, 50); }); box.append(c); };
  };
  draw();
  if (openId) setTimeout(() => { const b = inner.querySelector('[data-rcbox]'); b && b.scrollIntoView({ block: 'center' }); }, 60);
}

/* ---------- parked registration (تسجيل ينتظر وقته) ---------- */
function parkCard(o, m) {
  const el = document.createElement('div'); el.className = 'card';
  const draw = () => {
    el.innerHTML = `<span class="kind">${L('Parked registration', 'تسجيل ينتظر وقته')}</span>
    <div class="grid2" style="margin-top:10px"><label style="grid-column:1/-1">${L('What to register', 'شو التسجيل')}<input data-pk2="title" value="${esc(o.title)}" maxlength="100" dir="auto" placeholder="${L('e.g. Quran class for Yuma', 'مثلاً: حلقة تحفيظ ليوما')}"></label>
    <label>${L('Wakes on', 'يصحى يوم')}<input type="date" data-pk2="wakes" value="${esc(o.wakes)}" min="${today()}"></label></div>
    ${o.hint ? `<p class="xmut">${esc(o.hint)}</p>` : ''}
    ${o.woke ? `<div class="xnote">${L('Its time has come. Here is the ready-check. Shall we go on?', 'حان وقته. هذي قائمة «قبل لا نبدأ». نكمّل؟')}</div><div class="xbox">${rcHtml('other', false)}</div>` : ''}
    <div class="row">${o._saved ? `<span class="pill2 wait">${o.woke ? L('Woke up', 'صحى') : L('Parked', 'ينتظر')}${o.wakes ? ' · ' + esc(fmtD(o.wakes)) : ''}</span>` : `<button type="button" class="btn" data-psave ${o.wakes && o.title ? '' : 'disabled'}>${L('Park it', 'خله ينتظر')}</button>`}</div>
    <p class="xmut">${L('I stay silent until then, then send one message. I never register by myself.', 'بظل ساكت لين يجي وقته، وبعدين أرسل رسالة وحدة. ما أسجل بروحي أبداً.')}</p>`;
  };
  draw();
  const sync = () => { if (o._saved) A.saveItem('parked', o.title, o, o._saved); else A.save(); };
  el.addEventListener('change', e => { const k = e.target.dataset.pk2; if (!k) return; o[k] = k === 'wakes' ? (isYmd(e.target.value) ? e.target.value : '') : clip(e.target.value, 100); if (k === 'wakes' && o.wakes > today()) o.woke = false; sync(); draw(); });
  el.addEventListener('click', e => { if (e.target.closest('[data-psave]')) { o._saved = uid(); A.saveItem('parked', o.title, o, o._saved); A.save(); draw(); A.askNotify(); } });
  bindRC(el, () => 'other', () => draw());
  return el;
}

/* ---------- hand a task to someone (أرسلها لخالد) ---------- */
function waNum(p) { let d = String(p || '').replace(/[^\d]/g, ''); if (d.startsWith('00')) d = d.slice(2); if (/^05\d{8}$/.test(d)) d = '971' + d.slice(1); return /^\d{9,15}$/.test(d) ? d : ''; }
function handMsg(o) {
  const me = userName();
  return AR_ON ? `السلام عليكم ${o.name}. أنا مساعد ذكي (AI) أكتب عن ${me || 'اللي أرسل لك هالرسالة'}. يطلب منك: ${o.task}. رد بكلمة «تم» أو «ما أقدر».`
    : `Hello ${o.name}. I am an AI assistant writing for ${me || 'the person who sent you this'}. They ask you to: ${o.task}. Please reply "done" or "can't".`;
}
function handCard(o, m) {
  const el = document.createElement('div'); el.className = 'card';
  const draw = () => {
    const st = o.state || '';
    el.innerHTML = `<span class="kind">${L('Hand to someone', 'أرسلها لأحد')}</span>
    ${st ? `<h3 dir="auto">${esc(o.task)}</h3><p class="d"><span class="pill2 ${st === 'done' ? 'ok' : st === 'cant' ? 'bad' : 'wait'}">${st === 'done' ? L('Done by ', 'خلصها ') + esc(o.name) : st === 'cant' ? esc(o.name) + L(' can’t', ' ما يقدر') : L('Handed to ', 'عند ') + esc(o.name) + L(' · waiting', ' · ننتظر الرد')}</span></p>
      ${st === 'waiting' ? `<div class="row"><button type="button" class="btn" data-hs="done">${L('Done', 'تم')}</button><button type="button" class="btn ghost" data-hs="cant">${L('Can’t', 'ما يقدر')}</button><button type="button" class="btn ghost" data-hwa>${L('Open WhatsApp again', 'افتح الواتساب مرة ثانية')}</button></div>
      <div class="xrow"><label>${L('Remind me once if no answer by', 'ذكرني مرة وحدة لو ما رد لين')}<input class="xin" type="datetime-local" data-hk="remindAt" value="${esc(o.remindAt || '')}"></label></div>` : ''}
      ${st === 'cant' ? `<p class="xmut">${L('Ask someone else? Hand it again with another name.', 'نسأل أحد ثاني؟ أرسلها مرة ثانية باسم ثاني.')}</p>` : ''}`
    : `<div class="grid2" style="margin-top:10px"><label style="grid-column:1/-1">${L('The task', 'المهمة')}<input data-hk="task" value="${esc(o.task)}" maxlength="300" dir="auto" placeholder="${L('e.g. pick up Yuma from the majlis at 9', 'مثلاً: يجيب يوما من المجلس الساعة 9')}"></label>
      <label>${L('Name', 'الاسم')}<input data-hk="name" value="${esc(o.name)}" maxlength="40" dir="auto" placeholder="${L('e.g. Khalid', 'مثلاً: خالد')}"></label>
      <label>${L('Phone (optional)', 'الرقم (اختياري)')}<input type="tel" inputmode="tel" data-hk="phone" value="${esc(o.phone)}" maxlength="20" dir="ltr" placeholder="05x xxx xxxx"></label></div>
      ${o.task && o.name ? `<div class="xnote" dir="auto">${esc(handMsg(o))}</div>` : ''}
      <div class="row"><button type="button" class="btn" data-hgo ${o.task && o.name ? '' : 'disabled'}>${L('Prepare the WhatsApp message', 'جهّز رسالة الواتساب')}</button></div>`}
    <p class="xmut">${L('One WhatsApp that says it is from an AI assistant. You tap send. Their number is used only for this. At most one reminder.', 'رسالة واتساب وحدة تقول إنها من مساعد ذكي، وأنت تضغط إرسال. رقمه ما يُستخدم إلا لهذا. تذكير واحد بالكثير.')}</p>`;
  };
  draw();
  const sync = () => { if (o._saved) A.saveItem('handed', (L('Handed to ', 'عند ') + o.name + ': ' + o.task).slice(0, 80), o, o._saved); else A.save(); };
  const openWa = () => { const n = waNum(o.phone); window.open('https://wa.me/' + n + '?text=' + encodeURIComponent(handMsg(o)), '_blank', 'noopener'); };
  el.addEventListener('change', e => { const k = e.target.dataset.hk; if (!k) return; o[k] = k === 'remindAt' ? (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(e.target.value) ? e.target.value : '') : clip(e.target.value, k === 'task' ? 300 : k === 'phone' ? 20 : 40); if (k === 'remindAt') o.reminded = false; sync(); draw(); });
  el.addEventListener('input', e => { const k = e.target.dataset.hk; if (!k || k === 'remindAt') return; o[k] = clip(e.target.value, k === 'task' ? 300 : 40); const go = el.querySelector('[data-hgo]'); if (go) go.disabled = !(o.task && o.name); });
  el.addEventListener('click', e => {
    if (e.target.closest('[data-hgo]')) { if (!o.task || !o.name) return; openWa(); o.state = 'waiting'; o._saved = o._saved || uid(); sync(); A.save(); draw(); return; }
    if (e.target.closest('[data-hwa]')) { openWa(); return; }
    const s = e.target.closest('[data-hs]'); if (s) { o.state = s.dataset.hs; sync(); draw(); }
  });
  return el;
}

/* ---------- appointment extras: request vs confirmed, Friday hours, family helper ---------- */
const PARENT = [[/\bmy (dad|father)\b|\bdad'?s\b|\bfather'?s\b|ابوي|أبوي|الوالد(?!ة|ه)|والدي|لابوي|لأبوي|للوالد(?!ة|ه)/i, 'dad'], [/\bmy (mum|mom|mother)\b|\b(mum|mom|mother)'?s\b|امي|أمي|الوالدة|الوالده|والدتي|لامي|لأمي|للوالدة/i, 'mum']];
const parentOf = t => { t = norm(t); for (const [re, w] of PARENT) if (re.test(t)) return w; return ''; };
const PW = { dad: ['Dad', 'الوالد'], mum: ['Mum', 'الوالدة'] };
function apptExtras(el, k, o, sync, draw) {
  if (k !== 'appointment') return;
  const box = document.createElement('div'); box.className = 'xbox';
  const st = o.status === 'sent' ? 'sent' : 'confirmed';
  let h = `<div class="xrow"><span class="pill2 ${st === 'sent' ? '' : 'ok'}">${st === 'sent' ? L('Request sent', 'طلب مرسل') : L('Confirmed', 'موعد مؤكد')}</span>`
    + (st === 'sent' ? `<button type="button" class="btn sm" data-xs="confirmed">${L('They confirmed', 'أكدوا الموعد')}</button>` : `<button type="button" class="btn ghost sm" data-xs="sent">${L('Not confirmed yet', 'للحين ما أكدوا')}</button>`) + `</div>`;
  if (st === 'sent') h += `<p class="xmut">${L('Not booked yet. Reminders start only after they confirm.', 'للحين مب محجوز. التذكيرات تبدا بس بعد ما يأكدون.')}</p>
    <div class="xrow"><label>${L('Remind me once if no reply by', 'ذكرني مرة وحدة لو ما ردوا لين')}<input class="xin" type="datetime-local" data-xk="noReplyBy" value="${esc(o.noReplyBy || '')}"></label></div>`;
  /* Friday */
  if (isYmd(o.date) && new Date(o.date + 'T12:00:00Z').getUTCDay() === 5) {
    const mins = /^(\d{2}):(\d{2})$/.test(o.time || '') ? +o.time.slice(0, 2) * 60 + +o.time.slice(3) : -1;
    const clash = mins >= 690 && mins <= 810;
    h += `<div class="xnote">${L('Friday is different: many places open later (after Jumu’ah prayer, around 1:30 pm) or close. Check the place’s Friday hours.', 'الجمعة غير: أماكن واجد تفتح متأخر (بعد صلاة الجمعة، حوالي 1:30 الظهر) أو تسكّر. شيّك على دوامهم يوم الجمعة.')}
     ${clash ? `<br><b>${L('This time is around Jumu’ah. After 2 pm is safer.', 'هالوقت وقت صلاة الجمعة. بعد الساعة 2 أضمن.')}</b> <button type="button" class="btn ghost sm" data-xfri style="margin-top:6px">${L('Move to 2:00 pm', 'خله الساعة 2:00 الظهر')}</button>` : ''}</div>`;
  }
  /* family helper */
  const f = o.family;
  if (f && PW[f.who]) {
    const nm = L(PW[f.who][0], PW[f.who][1]);
    h += `<p class="d" style="margin-top:12px;color:#fff"><b>${L('Booking for ', 'الحجز حق ') + nm}</b></p>`;
    if (!f.asked) h += `<p class="d">${f.who === 'mum' ? L('Is someone going with her?', 'بيروح أحد وياها؟') : L('Is someone going with him?', 'بيروح أحد وياه؟')}</p>
      <div class="xrow"><button type="button" class="btn sm" data-xc="me">${L('Yes, me', 'إي، أنا')}</button><button type="button" class="btn ghost sm" data-xc="">${L('No', 'لا')}</button></div>
      <div class="xrow"><input class="xin" data-xcname maxlength="40" dir="auto" style="flex:1 1 160px" placeholder="${L('Or someone else: name', 'أو أحد ثاني: الاسم')}" aria-label="${L('Companion name', 'اسم المرافق')}"><button type="button" class="btn ghost sm" data-xcadd>${L('Add', 'ضيف')}</button></div>`;
    else {
      h += `<p class="xmut">${L('Companion: ', 'المرافق: ') + (f.companion === 'me' ? L('you', 'أنت') : f.companion ? esc(f.companion) : L('none', 'محد'))}</p>`;
    }
  }
  box.innerHTML = h;
  const row = el.querySelector('.row'); row ? el.insertBefore(box, row) : el.append(box);
  box.addEventListener('click', e => {
    const s = e.target.closest('[data-xs]'); if (s) { o.status = s.dataset.xs; if (o.status === 'confirmed') o.noReplyDone = true; sync(); draw(); return; }
    if (e.target.closest('[data-xfri]')) { o.time = '14:00'; sync(); draw(); return; }
    const c = e.target.closest('[data-xc]'); if (c) { f.asked = true; f.companion = c.dataset.xc; sync(); draw(); return; }
    if (e.target.closest('[data-xcadd]')) { const v = clip(box.querySelector('[data-xcname]').value, 40); if (!v) return; f.asked = true; f.companion = v; sync(); draw(); return; }
  });
  box.addEventListener('change', e => { if (e.target.dataset.xk === 'noReplyBy') { o.noReplyBy = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(e.target.value) ? e.target.value : ''; o.noReplyDone = false; sync(); } });
}
window.PHX_cardx = apptExtras;

/* ---------- alerts: requests wait for confirmation; evening message replaces the night-before alerts ---------- */
const eveAt = d => Date.parse(d + 'T' + S.evening.time + ':00+04:00');
window.PHX_alerts = function (it, s, alerts) {
  const o = it.data || {};
  if (it.type === 'appointment' && o.status === 'sent') return [];
  if (!S.evening.on) return alerts;
  const day = uaeYmdOf(s.getTime()), prev = addDays(day, -1);
  if (eveAt(prev) < (it.at || 0)) return alerts;
  const same = alerts.filter(a => uaeYmdOf(s.getTime() - a * 6e4) === day);
  if (same.length === alerts.length) return alerts.length > 2 ? alerts.slice().sort((a, b) => a - b).slice(0, 2) : alerts;
  return same.sort((a, b) => a - b).slice(0, 2);
};
function tomorrowList() {
  const tm = addDays(today(), 1);
  return A.upcoming().filter(x => uaeYmdOf(x.s.getTime()) === tm)
    .map(x => '• ' + fmtT(new Date(x.s.getTime() + 4 * 36e5).toISOString().slice(11, 16)) + ' ' + (x.it.data.title || '') + (x.it.type === 'appointment' && x.it.data.status === 'sent' ? L(' (request sent)', ' (طلب مرسل)') : ''));
}
const eveBody = lines => lines.join('\n') + '\n' + L('Good night.', 'تصبح على خير.');

/* ---------- background checks while the site is open ---------- */
function tick() {
  const now = Date.now(), f = fired(); let dirty = false;
  A.items.forEach(it => {
    const o = it.data || {};
    if (it.type === 'renewal' && isYmd(o.expiry)) {
      const due = renReminders(Object.assign({}, o, { _saved: it.id }), it).filter(r => now >= r.ms && !f[r.key] && r.ms >= (it.at || 0) - 864e5 && now - r.ms < 120 * 864e5);
      if (due.length) {
        due.forEach(r => markFired(r.key));
        const left = dayDiff(today(), o.expiry);
        notify(L('Renewal: ', 'تجديد: ') + it.title, (left >= 0 ? L(left + ' days left.', 'باقي ' + left + ' يوم.') : L('It has expired.', 'انتهت.')) + ' ' + L('Tap for the ready-check.', 'اضغط تشوف «قبل لا نبدأ».'), 'ren-' + it.id, () => renewalsView(it.id));
        addLog({ act: 'fired', type: 'renewal', title: it.title });
      }
    }
    if (it.type === 'parked' && !o.woke && isYmd(o.wakes) && now >= at9(o.wakes)) {
      sys(() => { o.woke = true; }); dirty = true;
      notify(L('Its time has come: ', 'حان وقته: ') + (o.title || ''), L('Here is the ready-check. I won’t register by myself.', 'هذي قائمة «قبل لا نبدأ». ما أسجل بروحي.'), 'park-' + it.id, () => A.showSaved('request'));
      addLog({ act: 'fired', type: 'parked', title: o.title });
    }
    if (it.type === 'handed' && o.state === 'waiting' && o.remindAt && !o.reminded && now >= Date.parse(o.remindAt + ':00+04:00')) {
      sys(() => { o.reminded = true; }); dirty = true;
      notify(L('No answer yet from ', 'ما رد للحين: ') + o.name, o.task, 'hand-' + it.id, () => A.showSaved('request'));
      addLog({ act: 'fired', type: 'handed', title: it.title });
    }
    if (it.type === 'appointment' && o.status === 'sent' && o.noReplyBy && !o.noReplyDone && now >= Date.parse(o.noReplyBy + ':00+04:00')) {
      sys(() => { o.noReplyDone = true; }); dirty = true;
      notify(L('No reply yet: ', 'ما ردوا للحين: ') + (o.title || ''), L('They haven’t confirmed. Chase them, or find another place?', 'للحين ما أكدوا. نتابع معاهم، ولا ندور مكان ثاني؟'), 'nr-' + it.id, () => A.showSaved('appointment'));
      addLog({ act: 'fired', type: 'appointment', title: o.title });
    }
  });
  if (S.evening.on) {
    const d = today(), key = 'eve|' + d;
    if (!f[key] && now >= eveAt(d) && uaeYmdOf(now) === d) {
      const lines = tomorrowList();
      if (lines.length) { markFired(key); notify(L('Tomorrow you have:', 'باچر عندك:'), eveBody(lines), 'eve-' + d, () => A.showUpcoming()); addLog({ act: 'fired', type: 'evening', title: lines.length + L(' plans', ' مواعيد') }); }
    }
  }
  if (dirty) counts();
}

/* ---------- minutes: each person's part ---------- */
const NOT_OWNER = /^(action|actions|note|notes|deadline|when|who|due|by|tomorrow|today|next|sun|mon|tue|wed|thu|fri|sat|لازم|سوف|يجب|باچر|بكرة|اليوم|الموعد|ملاحظة|المهام|المطلوب|قبل|بعد|نرسل|نتصل)/i;
function ownerOf(line) {
  let m;
  if ((m = /^([^:：]{1,30})[:：]\s*(.+)$/.exec(line)) && m[1].trim().split(/\s+/).length <= 3 && !NOT_OWNER.test(m[1].trim())) return [m[1].trim(), m[2].trim()];
  if ((m = /^(.+?)\s*\((?:who:\s*|المسؤول:\s*)?([^,()،]{2,30})(?:[,،][^)]*)?\)\s*\.?$/i.exec(line)) && !NOT_OWNER.test(m[2].trim()) && !/\d/.test(m[2])) return [m[2].trim(), m[1].trim()];
  if ((m = /^(.+?)\s+[—–]\s+([^—–]{2,25})$/.exec(line)) && !NOT_OWNER.test(m[2].trim())) return [m[2].trim(), m[1].trim()];
  if ((m = /^([A-Z][a-zA-Z]+)\s+(will|to|should|must|needs? to|is going to|can)\b/.exec(line)) && !NOT_OWNER.test(m[1])) return [m[1], line];
  if ((m = /^(على|عند)\s+([؀-ۿ]{2,15})\s*[:：]?\s*(.+)$/.exec(line))) return [m[2], m[3]];
  if ((m = /^([؀-ۿ]{2,15})\s+(لازم|سوف|راح|بي[؀-ۿ]+|ب[يت][؀-ۿ]+)/.exec(line)) && !NOT_OWNER.test(m[1])) return [m[1], line];
  return ['', line];
}
function actionsOf(reply) {
  const lines = String(reply || '').split('\n'); let i = lines.findIndex(l => /^\s*(?:\*\*|#+\s*)?\s*(action items|actions|next steps|المهام|بنود العمل|الإجراءات|الاجراءات|المطلوب|المهام المطلوبة)\s*(?:\*\*)?\s*[:：]?\s*(?:\*\*)?\s*$/i.test(l));
  if (i < 0) return [];
  const out = [];
  for (i++; i < lines.length; i++) {
    const l = lines[i].trim(); if (!l) { if (out.length) break; continue; }
    const b = /^(?:[-•*]|\d+[.)])\s*(.+)$/.exec(l); if (!b) break;
    const [who, what] = ownerOf(b[1].replace(/\*\*/g, '').trim()); out.push({ who, what, text: b[1].replace(/\*\*/g, '').trim() });
  }
  return out.slice(0, 40);
}
function minutesPart(body, m) {
  const acts = actionsOf(m.data.reply); if (!acts.length) return;
  m.data._mt = m.data._mt && typeof m.data._mt === 'object' ? m.data._mt : {};
  const el = document.createElement('div'); el.className = 'card';
  const NO = L('No owner yet', 'بدون مسؤول');
  const draw = () => {
    const groups = {}; acts.forEach((a, i) => { const k = a.who || NO; (groups[k] = groups[k] || []).push(i); });
    const open = acts.map((a, i) => i).filter(i => !m.data._mt[i]);
    el.innerHTML = `<span class="kind">${L('Each person’s part', 'نصيب كل واحد')}</span>
    ${Object.keys(groups).map(g => `<p class="who" dir="auto">${esc(g)}</p>${groups[g].map(i => `<div class="tl${m.data._mt[i] ? ' done' : ''}"><button type="button" class="tick" data-mt="${i}" aria-pressed="${!!m.data._mt[i]}" aria-label="${L('Done', 'خلصت')}"></button><span dir="auto">${esc(acts[i].what)}</span></div>`).join('')}
      <div class="xrow"><button type="button" class="btn ghost sm" data-mc="${esc(g)}">${L('Copy their part', 'انسخ نصيبه')}</button><button type="button" class="btn ghost sm" data-mw="${esc(g)}">${L('Send their part (WhatsApp)', 'أرسل نصيبه (واتساب)')}</button></div>`).join('')}
    <p class="h4t" style="margin-top:16px">${L('Open items before the next meeting', 'اللي باقي قبل الاجتماع الياي')}</p>
    ${open.length ? open.map(i => `<div class="tl"><span dir="auto">${esc(acts[i].text)}</span></div>`).join('') + `<div class="xrow"><button type="button" class="btn ghost sm" data-mc="*">${L('Copy', 'انسخ')}</button><button type="button" class="btn ghost sm" data-mw="*">${L('Share on WhatsApp', 'شارك على الواتساب')}</button></div>` : `<p class="xmut xok">${L('Nothing open.', 'ما في شي باقي.')}</p>`}
    <p class="xmut">${L('Share only with people who agreed to the minutes. Each person gets only their own items.', 'شارك بس ويا اللي وافقوا على المحضر. كل واحد يوصله بنوده بس.')}</p>`;
    el._groups = groups;
  };
  const textFor = g => {
    if (g === '*') return L('Open items before the next meeting:', 'اللي باقي قبل الاجتماع الياي:') + '\n' + acts.map((a, i) => i).filter(i => !m.data._mt[i]).map(i => '- ' + acts[i].text).join('\n');
    const ids = (el._groups[g] || []).filter(i => !m.data._mt[i]);
    return (g === NO ? L('Items with no owner yet:', 'بنود بدون مسؤول:') : L('Your part from the meeting, ' + g + ':', 'نصيبك من الاجتماع يا ' + g + ':')) + '\n' + (ids.length ? ids.map(i => '- ' + acts[i].what).join('\n') : L('Nothing open.', 'ما في شي باقي.'));
  };
  draw();
  el.addEventListener('click', e => {
    const t = e.target.closest('[data-mt]'); if (t) { const i = +t.dataset.mt; m.data._mt[i] = !m.data._mt[i]; A.save(); draw(); return; }
    const c = e.target.closest('[data-mc]'); if (c) { try { navigator.clipboard && navigator.clipboard.writeText(textFor(c.dataset.mc)); } catch (_) {} c.textContent = L('Copied ✓', 'انسخ ✓'); return; }
    const w = e.target.closest('[data-mw]'); if (w) window.open('https://wa.me/?text=' + encodeURIComponent(textFor(w.dataset.mw)), '_blank', 'noopener');
  });
  body.append(el);
}

/* ---------- what I know (شو أعرف عنك) ---------- */
const MEM_K = 'phx_mem';
let MEM = Object.assign({ on: false, facts: [] }, LS.get(MEM_K, {})); if (!Array.isArray(MEM.facts)) MEM.facts = [];
const saveMem = () => LS.set(MEM_K, MEM);
const fact = key => MEM.on ? MEM.facts.find(x => x.key === key) : null;
function memCandidates(text, o) {
  if (!MEM.on) return [];
  const out = [], t = norm(text), has = k => MEM.facts.some(x => x.key === k);
  const p = parentOf(t); if (p && !has('family_' + p)) out.push({ key: 'family_' + p, text: L('Family: ' + PW[p][0], 'العيلة: ' + PW[p][1]) });
  const w = whoseOf(t); if (w && !/^(my (dad|father|mum|mom|mother)|ابوي|أبوي|امي|أمي|الوالد|الوالدة)$/.test(w) && !has('family_' + w)) out.push({ key: 'family_' + w, text: L('Family: ' + w, 'العيلة: ' + w) });
  if (o && /^\d{2}:\d{2}$/.test(o.time || '')) {
    if (/fuala|فوالة|فواله/i.test(t) && /\d/.test(t) && !has('fuala_time')) out.push({ key: 'fuala_time', val: o.time, text: L('Fuala is usually at ' + fmtT(o.time), 'الفوالة عادةً الساعة ' + fmtT(o.time)) });
    if (/clinic|dental|dentist|doctor|عيادة|عياده|دكتور|طبيب|اسنان|أسنان/i.test(t) && /\d/.test(t) && !has('clinic_pref')) { const am = +o.time.slice(0, 2) < 12; out.push({ key: 'clinic_pref', val: am ? '10:00' : '16:00', text: am ? L('Prefers morning clinic visits', 'تحب العيادة الصبح') : L('Prefers afternoon clinic visits', 'تحب العيادة العصر') }); }
  }
  return out.slice(0, 2);
}
function knowView(tab) {
  tab = tab || 0;
  const inner = A.page(L('What I know', 'شو أعرف عنك'), 'know');
  const CAN = [['I make reminders, appointments, notes, forms and renewals on this device.', 'أسوي تذكيرات ومواعيد وملاحظات ونماذج وتجديدات على هالجهاز.'], ['I notify you while PHONIEX is open, at most 3 alerts per item.', 'أنبهك وPHONIEX مفتوح، 3 تنبيهات بالكثير لكل شي.'], ['I prepare WhatsApp messages. You tap send; I never send for you.', 'أجهز رسايل الواتساب. أنت تضغط إرسال، وأنا ما أرسل عنك.'], ['I never book or register on my own. A request stays “Request sent” until the place confirms.', 'ما أحجز ولا أسجل بروحي. الطلب يظل «طلب مرسل» لين المكان يأكد.'], ['I never ask for document numbers.', 'ما أطلب أرقام الوثايق أبداً.']];
  const draw = () => {
    inner.innerHTML = `<h2 class="h2t">${L('What I know', 'شو أعرف عنك')}</h2><p class="lead2">${L('I know, I can, I did. Delete any line. Everything stays on this device.', 'شو أعرف، وشو أقدر، وشو سويت. امسح أي سطر. كل شي يظل على هالجهاز.')}</p>
    <div class="set"><div><b>${L('Memory', 'الذاكرة')}</b><small>${L('When it is on, I remember simple facts you confirm, like family names or your usual fuala time. Off by default.', 'لين تكون شغالة، أتذكر أشياء بسيطة توافق عليها، مثل أسامي العيلة أو وقت الفوالة. طافية من الأساس.')}</small></div><button type="button" class="sw" role="switch" aria-checked="${MEM.on}" data-memon aria-label="${L('Memory', 'الذاكرة')}"></button></div>
    <div class="tabs" role="tablist">${[['I know', 'أعرف'], ['I can', 'أقدر'], ['I did', 'سوّيت']].map((t, i) => `<button type="button" role="tab" aria-selected="${i === tab}" data-tab="${i}">${L(t[0], t[1])}</button>`).join('')}</div>
    <div data-body></div>
    <div class="row" style="margin-top:18px"><button type="button" class="btn ghost" data-wipe>${L('Delete everything', 'امسح كل شي')}</button></div>
    <p class="xmut">${L('“Delete everything” removes what I know and the activity log. Your saved reminders and appointments stay.', '«امسح كل شي» يمسح اللي أعرفه وسجل العنقاء. تذكيراتك ومواعيدك المحفوظة تظل.')}</p>`;
    const b = inner.querySelector('[data-body]');
    if (tab === 0) b.innerHTML = (MEM.facts.length ? MEM.facts.map(x => `<div class="tl"><span dir="auto">${esc(x.text)}</span><button type="button" class="btn ghost sm" data-fdel="${esc(x.id)}">${L('Delete', 'امسح')}</button></div>`).join('') : `<p class="xmut">${MEM.on ? L('Nothing yet. When I notice something, I ask before I keep it.', 'ما في شي للحين. لين ألاحظ شي، أسألك قبل لا أحفظه.') : L('Memory is off. Nothing is kept about you; every chat starts fresh.', 'الذاكرة طافية. ما أحفظ شي عنك، وكل محادثة تبدا من الصفر.')}</p>`)
      + (MEM.on ? `<div class="xrow"><input class="xin" data-fnew maxlength="80" dir="auto" style="flex:1 1 180px" placeholder="${L('Add a fact, e.g. Dad’s clinic is in Al Ain', 'ضيف معلومة، مثلاً: عيادة الوالد في العين')}" aria-label="${L('New fact', 'معلومة يديدة')}"><button type="button" class="btn ghost sm" data-fadd>${L('Add', 'ضيف')}</button></div>` : '');
    else if (tab === 1) b.innerHTML = CAN.map(c => `<div class="tl"><span>${L(c[0], c[1])}</span></div>`).join('');
    else b.innerHTML = logRows(true);
  };
  draw();
  inner.addEventListener('click', e => {
    if (e.target.closest('[data-memon]')) { MEM.on = !MEM.on; saveMem(); draw(); return; }
    const t = e.target.closest('[data-tab]'); if (t) { tab = +t.dataset.tab; draw(); return; }
    const d = e.target.closest('[data-fdel]'); if (d) { MEM.facts = MEM.facts.filter(x => x.id !== d.dataset.fdel); saveMem(); draw(); return; }
    if (e.target.closest('[data-fadd]')) { const v = clip(inner.querySelector('[data-fnew]').value, 80); if (v) { MEM.facts.push({ id: uid(), text: v, at: Date.now() }); saveMem(); } draw(); return; }
    if (e.target.closest('[data-wipe]')) { if (confirm(L('Delete everything I know and the activity log?', 'أمسح كل اللي أعرفه وسجل العنقاء؟'))) { MEM.facts = []; saveMem(); log = []; saveLog(); draw(); } return; }
    const u = e.target.closest('[data-undo]'); if (u) { undo(u.dataset.undo); draw(); return; }
    const ld = e.target.closest('[data-logdel]'); if (ld) { log = log.filter(x => x.id !== ld.dataset.logdel); saveLog(); draw(); }
  });
}

/* ---------- settings: at your pace + evening message ---------- */
function speak(text) {
  if (!canSpeak || !text) return;
  try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(String(text).slice(0, 1200));
    const ar = AR_ON || /[؀-ۿ]/.test(text);
    u.lang = ar ? 'ar-AE' : 'en-GB';
    const vs = speechSynthesis.getVoices() || []; const v = (window.PHX_voiceFor && PHX_voiceFor(ar)) || vs.find(x => ar ? /^ar/i.test(x.lang) : /^en/i.test(x.lang)); if (v) u.voice = v;
    u.rate = window.PHX_rate ? PHX_rate(0.95) : 0.95; speechSynthesis.speak(u);
  } catch (_) {}
}
function settingsView() {
  const inner = A.page(L('Settings', 'الإعدادات'), 'settings');
  const sw = (k, on, label) => `<button type="button" class="sw" role="switch" aria-checked="${!!on}" data-sw="${k}" aria-label="${label}"></button>`;
  const draw = () => {
    inner.innerHTML = `<h2 class="h2t">${L('Settings', 'الإعدادات')}</h2>
    <p class="h4t">${L('At your pace', 'على راحتك')}</p>
    <div class="set"><div><b>${L('Larger text', 'خط أكبر')}</b><small>${L('Bigger letters across the assistant.', 'حروف أكبر في كل المساعد.')}</small></div>${sw('big', bigOn(), L('Larger text', 'خط أكبر'))}</div>
    ${canSpeak ? `<div class="set"><div><b>${L('Read replies aloud', 'اقرا الردود بصوت')}</b><small>${L('Uses your device’s voice. Arabic needs an Arabic voice on the device.', 'يستخدم صوت جهازك. العربي يحتاج صوت عربي على الجهاز.')}</small><button type="button" class="btn ghost sm" data-try style="margin-top:8px">${L('Try it', 'جرّب')}</button></div>${sw('speak', S.speak, L('Read replies aloud', 'اقرا الردود بصوت'))}</div>` : ''}
    <div class="set"><div><b>${L('One question at a time', 'سؤال واحد كل مرة')}</b><small>${L('When you book, I ask what is missing one question at a time.', 'لين تحجز، أسألك عن الناقص سؤال سؤال.')}</small></div>${sw('one', S.one, L('One question at a time', 'سؤال واحد كل مرة'))}</div>
    <p class="h4t">${L('One evening message for tomorrow', 'رسالة وحدة في الليل عن باچر')}</p>
    <div class="set"><div><b>${L('Evening message', 'رسالة الليل')}</b><small>${L('One message the night before lists tomorrow’s plans, instead of their separate night-before alerts. Each plan still has at most 3 alerts.', 'رسالة وحدة في الليل فيها مواعيد باچر، بدال تنبيهات كل موعد في الليلة اللي قبلها. وكل موعد يظل له 3 تنبيهات بالكثير.')}</small>
      <div class="xrow"><label>${L('Time', 'الوقت')}<input class="xin" type="time" data-evt value="${esc(S.evening.time)}"></label></div>
      <button type="button" class="btn ghost sm" data-prev style="margin-top:10px">${L('Preview tomorrow’s message', 'شوف رسالة باچر')}</button><div data-prevbox></div></div>${sw('eve', S.evening.on, L('Evening message', 'رسالة الليل'))}</div>
    <p class="xmut">${L('Works while PHONIEX is open in a tab or on your home screen. Delivery with the site closed comes with accounts.', 'يشتغل وPHONIEX مفتوح في المتصفح أو على الشاشة الرئيسية. الإرسال والموقع مسكّر بييي ويا الحسابات.')}</p>
    <div class="row" style="margin-top:14px"><button type="button" class="btn ghost" data-know>${L('What I know about you', 'شو أعرف عنك')}</button></div>`;
  };
  draw();
  inner.addEventListener('click', e => {
    const s = e.target.closest('[data-sw]');
    if (s) { const k = s.dataset.sw; if (k === 'big') setBig(!bigOn()); else if (k === 'eve') { S.evening.on = !S.evening.on; saveS(); if (S.evening.on) A.askNotify(); } else { S[k] = !S[k]; saveS(); if (k === 'speak' && !S.speak && canSpeak) speechSynthesis.cancel(); } draw(); return; }
    if (e.target.closest('[data-try]')) { speak(L('Hello. I am PHONIEX, your assistant.', 'هلا. أنا مساعد العنقاء.')); return; }
    if (e.target.closest('[data-know]')) { knowView(0); return; }
    if (e.target.closest('[data-prev]')) {
      const lines = tomorrowList(), box = inner.querySelector('[data-prevbox]');
      box.innerHTML = `<div class="xnote" dir="auto" style="white-space:pre-wrap">${lines.length ? `<small>${L('Today', 'اليوم')} ${esc(fmtT(S.evening.time))}</small>\n<b>${L('Tomorrow you have:', 'باچر عندك:')}</b>\n${esc(eveBody(lines))}` : L('Nothing for tomorrow yet. The message is sent only when there is something.', 'ما في شي باچر للحين. الرسالة توصلك بس لين يكون في شي.')}</div>`;
    }
  });
  inner.addEventListener('change', e => { if (e.target.dataset.evt !== undefined && /^\d{2}:\d{2}$/.test(e.target.value)) { S.evening.time = e.target.value; saveS(); } });
}

/* ---------- one question at a time (booking) ---------- */
let wiz = null;
const BOOK_RE = /^(please\s+)?(book|reserve|schedule)\b|\bbook (a|an|me|my)\b|^(ابا|أبا|ابغى|أبغى|ابي|أبي)?\s*(احجز|أحجز)|احجز لي|احجزلي|ابا موعد|أبا موعد/i;
const SKIP_RE = /^(skip|no|none|later|تخطى|تخطي|لا|ما في|مافي|بعدين|عادي)$/i;
function wizAsk() {
  const q = wiz.qs[wiz.i], n = wiz.qs.length;
  const Q = { what: [L('What would you like to book?', 'شو تبا تحجز؟'), AR_ON ? ['موعد عيادة', 'موعد أسنان', 'صالون'] : ['A clinic visit', 'A dental visit', 'A salon visit']],
    day: [L('Which day?', 'أي يوم؟'), AR_ON ? ['اليوم', 'باچر', 'يوم الأحد', 'يوم الخميس'] : ['Today', 'Tomorrow', 'Sunday', 'Thursday']],
    time: [L('What time?', 'أي ساعة؟'), AR_ON ? ['10 الصبح', '4 العصر', '7 المسا'] : ['10 am', '4 pm', '7 pm']],
    place: [L('Where is it, or who is it with? You can skip.', 'وين، أو ويا منو؟ تقدر تتخطى.'), AR_ON ? ['تخطى'] : ['Skip']] }[q];
  return { type: 'answer', reply: L('Question ' + (wiz.i + 1) + ' of ' + n, 'سؤال ' + (wiz.i + 1) + ' من ' + n) + '\n' + Q[0], suggestions: Q[1].concat(AR_ON ? ['الغ'] : ['Cancel']) };
}
function wizStart(text) {
  const t = norm(text), base = A.localAnswer(text, 'appointment', '').appointment;
  const hasDay = /today|tomorrow|sunday|monday|tuesday|wednesday|thursday|friday|saturday|in \d+ days?|\d{4}-\d{2}-\d{2}|اليوم|باچر|باكر|بكرة|بكره|غدا|الاحد|الأحد|الاثنين|الإثنين|الثلاثاء|الاربعاء|الأربعاء|الخميس|الجمعة|السبت/i.test(t);
  const hasTime = /\d/.test(t.replace(/\d{4}-\d{2}-\d{2}/, ''));
  const what = clip(base.title, 80), hasWhat = what.length > 2 && !/^(appointment|موعد)$/i.test(what) && !/^(a|an|an appointment|appointment for me)$/i.test(what);
  const qs = []; if (!hasWhat) qs.push('what'); if (!hasDay) qs.push('day'); if (!hasTime) qs.push('time'); qs.push('place');
  if (qs.length === 1 && hasWhat && hasDay && hasTime) return null;
  wiz = { chat: A.cur && A.cur.id, i: 0, qs, o: base, src: text };
  return wizAsk();
}
function wizNext(text) {
  const q = wiz.qs[wiz.i], o = wiz.o, t = norm(text).trim();
  if (q === 'what') o.title = clip(t, 80);
  else if (q === 'day') o.date = A.whenFrom(t).date;
  else if (q === 'time') { if (/\d/.test(t)) o.time = A.whenFrom(t).time; }
  else if (q === 'place' && !SKIP_RE.test(t)) o.place = clip(t, 120);
  wiz.i++;
  if (wiz.i < wiz.qs.length) return wizAsk();
  const src = wiz.src; wiz = null;
  return { type: 'appointment', reply: L('Here is the booking request. Check it, then save it.', 'هذا طلب الحجز. شيّك عليه، وبعدين احفظه.'), appointment: o, _src: src };
}

/* ---------- typed requests handled on the device (work in demo mode too) ---------- */
const RC_RE = /(شو|ايش|وش|اشو)\s*(احتاج|أحتاج|نحتاج|يحتاج|تحتاج|المطلوب|يبون|يبغون)|what do (i|we) need|what('s| is) needed|ready.?check|get ready for|قبل لا نبد|استعد ل/i;
const ADD_REN_RE = /(add|new)\s+(a\s+)?renewal|(ضيف|اضيف|أضيف|ابا اضيف|أبا أضيف)\s+تجديد/i;
const EXP_RE = /expire|expires|expiry|expiring|renew|تنتهي|ينتهي|بتنتهي|بينتهي|انتهاء|تخلص|يخلص|تجديد|جدد/i;
const PARK_RE = /(لين|لما|until|till|when (she|he|they)('s| is| turns?)|\bpark\b|يصحى|ينتظر|wake)/i;
const REG_RE = /(سجل|تسجيل|register|registration|enrol|sign\s+\w+\s+up)/i;
window.PHX_pre = function (text, kind) {
  const t = norm(text), low = t.toLowerCase();
  if (wiz && A.cur && wiz.chat === A.cur.id) {
    if (/^(cancel|stop|الغ|إلغ|الغي|خلاص|وقف)/i.test(low.trim())) { wiz = null; return { type: 'answer', reply: L('Stopped. Nothing was booked.', 'وقفت. ما انحجز شي.') }; }
    return wizNext(text);
  }
  wiz = null;
  if (kind && kind !== 'appointment') return null;
  if (RC_RE.test(low)) return { type: 'readycheck', reply: L('Before we start, here is what is usually needed. Tick what you have.', 'قبل لا نبدأ، هذا اللي يحتاجونه عادةً. علّم على اللي عندك.'), readycheck: { key: pickRC(t) } };
  const isRemind = /^(remind|ذكرني|ذكريني|فكرني|نبهني)/i.test(low), isBook = BOOK_RE.test(low);
  const doc = docOf(t);
  if (ADD_REN_RE.test(low) || (!isRemind && !isBook && doc && EXP_RE.test(low))) {
    const o = cleanRenewal({ doc: doc || 'id', whose: whoseOf(t), expiry: parseDate(t) });
    return { type: 'renewal', reply: o.expiry ? L('Saved your renewal. I’ll remind you 90, 30 and 7 days before. I don’t need the document number.', 'حفظت التجديد. بذكرك قبل 90 و30 و7 أيام. ما أحتاج رقم الوثيقة.') : L('Pick the document and its expiry date. I never ask for the number.', 'اختر الوثيقة وتاريخ انتهائها. ما أطلب الرقم أبداً.'), renewal: o };
  }
  if (REG_RE.test(low) && PARK_RE.test(low) && !isRemind) {
    const age = /(\d{1,2})\s*(سنين|سنوات|سنة|سنه|years?)/i.exec(low);
    const title = clip(t.split(/\s(لين|لما|until|till|when)\s/i)[0].replace(/^(please\s+)?(park\s+)?(register|سجل)\s*/i, ''), 100);
    return { type: 'parked', reply: L('I’ll park it. Pick the day it wakes; I stay silent until then.', 'بخليه ينتظر. اختر اليوم اللي يصحى فيه، وبظل ساكت لين ذاك اليوم.'), parked: { title: (AR_ON ? 'تسجيل: ' : 'Register: ') + title, wakes: parseDate(t), hint: age ? L('When is that birthday? Pick the date the window opens.', 'متى عيد الميلاد؟ اختر اليوم اللي يفتح فيه التسجيل.') : '' } };
  }
  let m;
  if ((m = /^(?:please\s+)?(?:hand|give|pass)\s+(?:this|the|a)?\s*(?:task|job)?\s*to\s+([A-Za-z؀-ۿ]{2,20})\s*[:,\-]?\s*(.*)$/i.exec(t)) ||
      (m = /^(?:ارسلها|أرسلها|عطها|عطيها|حولها|ارسل المهمة|أرسل المهمة)\s+(?:ل|لـ)\s*([؀-ۿ]{2,20})\s*[:،,]?\s*(.*)$/.exec(t)) ||
      (m = /^(?:ارسلها|أرسلها|عطها|عطيها|حولها)\s+ل([؀-ۿ]{2,20})\s*[:،,]?\s*(.*)$/.exec(t)) ||
      (m = /^(?:خلي|خل)\s+([؀-ۿ]{2,20})\s+(ي[؀-ۿ]+.*)$/.exec(t)) ||
      (m = /^(?:have|ask)\s+([A-Z][a-z]{1,20})\s+(?:to\s+)?(.+)$/.exec(t))) {
    if (!/^(ني|نا|ه|ها|هم|الموعد|التذكير|me|us|him|her|them)$/i.test(m[1]))
      return { type: 'hand', reply: L('I’ll prepare one WhatsApp for ' + m[1] + '. Check it, then tap to send it yourself.', 'بجهز رسالة واتساب وحدة لـ' + m[1] + '. شيّك عليها، وأنت اللي ترسلها.'), hand: { task: clip(m[2], 300), name: clip(m[1], 40), phone: '' } };
  }
  if (S.one && (kind === 'appointment' || isBook)) return wizStart(text);
  return null;
};

window.PHX_post = function (text, data) {
  if (!data || typeof data !== 'object') return data;
  const t = norm(text);
  if (data.type === 'renewal') {
    data.renewal = cleanRenewal(data.renewal);
    if (data.renewal.expiry && !data.renewal._saved) saveRenewal(data.renewal);
  }
  if (data.type === 'readycheck') data.readycheck = { key: RC[(data.readycheck || {}).key] ? data.readycheck.key : pickRC(t) };
  if (data.type === 'parked') { const p = data.parked || {}; data.parked = { title: clip(p.title, 100), wakes: isYmd(p.wakes) ? p.wakes : '', hint: clip(p.hint, 200) }; }
  if (data.type === 'hand') { const h = data.hand || {}; data.hand = { task: clip(h.task, 300), name: clip(h.name, 40), phone: '' }; }
  if (data.type === 'appointment' && data.appointment) {
    const o = data.appointment, src = data._src || text;
    if (o.status !== 'sent' && o.status !== 'confirmed') o.status = BOOK_RE.test(norm(src).toLowerCase()) || data._src ? 'sent' : 'confirmed';
    if (o.status === 'sent') {
      if (/\bbooked\b|i('ve| have) booked|is booked|تم الحجز|حجزت لك|حجزتلك|انحجز|حجزته/i.test(data.reply || '')) data.reply = L('I prepared the booking request. It is not booked yet.', 'جهزت طلب الحجز. للحين مب محجوز.');
      data.reply = (data.reply || '') + '\n' + L('It shows “Request sent” until the place confirms. Reminders start after that.', 'بيبين «طلب مرسل» لين المكان يأكد، والتذكيرات تبدا بعدها.');
    }
    const p = parentOf(src); if (p && !o.family) { o.family = { who: p, asked: false, companion: '' };
      if (/with (one|a) companion|with me\b|ومعاه مرافق|ومعاها مرافق|وياه مرافق|وياها مرافق|مرافق واحد/i.test(norm(src))) { o.family.asked = true; o.family.companion = /with me\b/i.test(src) ? 'me' : L('one companion', 'مرافق واحد'); } }
    if (!/\d/.test(src)) { const ft = /fuala|فوالة|فواله/i.test(src) ? fact('fuala_time') : /clinic|dental|عيادة|عياده|اسنان|أسنان|دكتور/i.test(src) ? fact('clinic_pref') : null; if (ft && ft.val) { o.time = ft.val; data.reply += '\n' + L('I used your usual time (from “What I know”).', 'حطيت وقتك المعتاد (من «شو أعرف عنك»).'); } }
    const mc = memCandidates(src, o); if (mc.length) data._mem = mc;
  }
  delete data._src;
  return data;
};
window.PHX_after = function (data) { if (S.speak && data && data.reply) speak(data.reply); };

window.PHX_msg = function (body, m) {
  const r = m.data || {};
  if (r.type === 'renewal' && r.renewal) body.append(renewalCard(r.renewal, m));
  if (r.type === 'readycheck' && r.readycheck) body.append(rcCard(r.readycheck, m));
  if (r.type === 'parked' && r.parked) body.append(parkCard(r.parked, m));
  if (r.type === 'hand' && r.hand) body.append(handCard(r.hand, m));
  if (r.type === 'answer' && r.reply) minutesPart(body, m);
  if (r.type === 'appointment' && r.appointment && MEET_RE.test(norm((r.appointment.title || '') + ' ' + (r.appointment.with || '') + ' ' + (r.appointment.note || '')))) body.append(meetCard(r.appointment, m));
  if (Array.isArray(r._mem) && r._mem.length && MEM.on) {
    const box = document.createElement('div'); box.className = 'xnote';
    box.innerHTML = `<b>${L('Shall I remember this?', 'أتذكر هذا؟')}</b>` + r._mem.map((c, i) => `<div class="xrow"><span dir="auto" style="flex:1 1 150px">${esc(c.text)}</span><button type="button" class="btn sm" data-mk="${i}">${L('Remember', 'تذكّر')}</button><button type="button" class="btn ghost sm" data-mn="${i}">${L('No', 'لا')}</button></div>`).join('');
    box.addEventListener('click', e => {
      const k = e.target.closest('[data-mk]'), n = e.target.closest('[data-mn]'); if (!k && !n) return;
      const i = +(k || n).dataset[k ? 'mk' : 'mn'], c = r._mem[i];
      if (k && c && !MEM.facts.some(x => x.key === c.key)) { MEM.facts.push({ id: uid(), key: c.key, val: c.val, text: c.text, at: Date.now() }); saveMem(); A.toast(L('Remembered ✓', 'تذكرته ✓'), c.text); }
      r._mem.splice(i, 1); A.save(); A.render();
    });
    body.append(box);
  }
};

/* ---------- views ---------- */
window.PHX_view = function (type) {
  if (type === 'renewal') { renewalsView(); return true; }
  if (type === 'log') { logView(); return true; }
  if (type === 'know') { knowView(0); return true; }
  if (type === 'settings') { settingsView(); return true; }
  return false;
};
window.PHX_viewAfter = function (type, inner) {
  if (type !== 'request') return;
  [['parked', L('Parked', 'ينتظر وقته'), parkCard, L('Nothing parked. Type e.g. “register Yuma for the Quran class when she turns 5”.', 'ما في شي ينتظر. اكتب مثلاً: «سجّل يوما في حلقة القرآن لين تكمل 5 سنين».')],
   ['handed', L('Handed to someone', 'عند غيرك'), handCard, L('Nothing handed over. Type e.g. “hand this task to Khalid: pick up Yuma at 9”.', 'ما عطيت أحد شي. اكتب مثلاً: «خلي خالد يجيب يوما الساعة 9».')]].forEach(([tp, name, card, empty]) => {
    const h = document.createElement('h3'); h.className = 'h4t'; h.textContent = name; inner.append(h);
    const list = A.items.filter(i => i.type === tp);
    if (!list.length) { const p = document.createElement('p'); p.className = 'xmut'; p.textContent = empty; inner.append(p); }
    list.forEach(it => { it.data._saved = it.id; const w = document.createElement('div'); w.append(card(it.data, null));
      const del = document.createElement('button'); del.className = 'btn ghost'; del.textContent = L('Delete', 'امسح'); del.style.marginTop = '-4px';
      del.onclick = () => { A.items = A.items.filter(x => x.id !== it.id); A.save(); A.showSaved('request'); }; w.append(del); inner.append(w); });
  });
};
window.PHX_popExtra = function () {
  const b = (k, l, d) => `<button role="menuitem" data-ptool="${k}"><svg class="i" viewBox="0 0 24 24"><path d="${d}"/></svg>${l}</button>`;
  return b('readycheck', L('Ready-check before booking', 'قبل لا نبدأ: شو أحتاج'), 'M9 11l2 2 4-4M5 3h14v18H5z')
    + b('renewal', L('Add a renewal', 'ضيف تجديد'), 'M3 5h18v14H3zM14 10h4M14 13h3M6 15h5')
    + b('parked', L('Park a registration', 'تسجيل ينتظر وقته'), 'M12 7v5l3 2M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18')
    + b('hand', L('Hand a task to someone', 'أرسل مهمة لأحد'), 'M4 12h12M12 6l6 6-6 6');
};
$('pop').addEventListener('click', e => {
  const b = e.target.closest('[data-ptool]'); if (!b) return;
  const k = b.dataset.ptool;
  if (k === 'readycheck') A.pushAI({ type: 'readycheck', reply: L('Before we start: pick what you are preparing, then tick what you have.', 'قبل لا نبدأ: اختر شو تجهز، وعلّم على اللي عندك.'), readycheck: { key: 'id' } });
  if (k === 'renewal') A.pushAI({ type: 'renewal', reply: L('Pick the document and its expiry date. I never ask for the number.', 'اختر الوثيقة وتاريخ انتهائها. ما أطلب الرقم أبداً.'), renewal: { doc: 'id', whose: '', expiry: '' } });
  if (k === 'parked') A.pushAI({ type: 'parked', reply: L('What should wait, and when should it wake?', 'شو اللي ينتظر، ومتى يصحى؟'), parked: { title: '', wakes: '' } });
  if (k === 'hand') A.pushAI({ type: 'hand', reply: L('Who should do it? I prepare one WhatsApp; you send it.', 'منو بيسويها؟ أجهز رسالة واتساب وحدة، وأنت ترسلها.'), hand: { task: '', name: '', phone: '' } });
});

/* ---------- sidebar count ---------- */
function counts() { const c = $('cRenewal'); if (c) c.textContent = A.items.filter(i => i.type === 'renewal').length || ''; }

/* ---------- start ---------- */
counts();
setInterval(tick, 20000);
document.addEventListener('visibilitychange', () => { if (!document.hidden) tick(); });
const startUp = () => {
  tick();
  const h = location.hash;
  if (h === '#renewals') renewalsView();
  else if (h === '#log') logView();
  else if (h === '#know') knowView(0);
  else if (h === '#settings') settingsView();
  else if (/^#ready-check/.test(h)) A.pushAI({ type: 'readycheck', reply: L('Before we start, here is what is usually needed. Tick what you have.', 'قبل لا نبدأ، هذا اللي يحتاجونه عادةً. علّم على اللي عندك.'), readycheck: { key: RC[h.split('-').pop()] ? h.split('-').pop() : 'other' } });
};
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', startUp); else startUp();
})();
