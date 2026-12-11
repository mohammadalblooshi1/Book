/**
 * PHONIEX ERA · public booking, chat, groups, notes, follow-ups, files (Google Apps Script, free).
 * Paste into a Google Sheet: Extensions > Apps Script. See SETUP.md.
 * Data lives in this Sheet (tabs are created automatically) and files in your Google Drive.
 */
const CFG = {
  TZ: 'Asia/Dubai', OFFSET: '+04:00',     // UAE time (GMT+4)
  OPEN: '08:00', CLOSE: '22:00',          // meeting hours ('24:00' = midnight)
  DAYS: [0, 1, 2, 3, 4, 5, 6],            // 0 = Sunday ... 6 = Saturday
  SLOT_MIN: 30, MEETING_MIN: 30, DAYS_AHEAD: 730,
  TITLE: 'PHONIEX ERA meeting',
  SITE_URL: 'https://phoniexintelligence.com', // the PHONIEX ERA website (for links in emails)
  MAX_FILE_MB: 25
};

const TABS = {
  Leads:    ['Received', 'Name', 'Business', 'Type', 'Phone', 'Email', 'Message', 'Meeting', 'Status'],
  Convos:   ['id', 'name', 'type', 'room', 'when', 'created'],
  Members:  ['convo', 'token', 'name', 'email', 'role'],
  Messages: ['time', 'convo', 'token', 'name', 'text', 'fileUrl', 'fileName'],
  Notes:    ['id', 'convo', 'time', 'kind', 'text'],
  Tasks:    ['id', 'convo', 'title', 'kind', 'due', 'done', 'notified', 'created'],
  Files:    ['id', 'convo', 'time', 'kind', 'name', 'url', 'by'],
  Accounts: ['id', 'name', 'email', 'keyHash', 'active', 'created'],
  Forms:    ['id', 'maker', 'title', 'schema', 'status', 'created', 'updated'],
  Responses:['id', 'form', 'time', 'data']
};

/* ---------- helpers ---------- */
function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function clean_(v, max) { return String(v == null ? '' : v).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, ' ').trim().slice(0, max); }
function cell_(v) { v = String(v); return /^[=+\-@]/.test(v) ? "'" + v : v; }   // stops formula injection
function id_() { return Utilities.getUuid().replace(/-/g, ''); }
function toMin_(t) { const p = t.split(':'); return (+p[0]) * 60 + (+p[1]); }
function fmt_(ms) { return Utilities.formatDate(new Date(+ms), CFG.TZ, 'EEE d MMM yyyy, HH:mm'); }
function sh_(n) {
  const ss = SpreadsheetApp.getActive(); let sh = ss.getSheetByName(n);
  if (!sh) { sh = ss.insertSheet(n); sh.appendRow(TABS[n]); sh.setFrozenRows(1); }
  return sh;
}
function all_(n) {
  const v = sh_(n).getDataRange().getValues(), h = v.shift();
  return v.map((r, i) => { const o = { _row: i + 2 }; h.forEach((k, j) => o[k] = r[j]); return o; });
}
function add_(n, o) { sh_(n).appendRow(TABS[n].map(k => cell_(o[k] == null ? '' : o[k]))); }
function set_(n, row, key, val) { sh_(n).getRange(row, TABS[n].indexOf(key) + 1).setValue(typeof val === 'string' ? cell_(val) : val); }
function owner_() { return Session.getEffectiveUser().getEmail(); }
function ownerOk_(k) { const s = PropertiesService.getScriptProperties().getProperty('OWNER_KEY'); return !!s && !!k && k === s; }
function slow_(key, sec) { const c = CacheService.getScriptCache(); if (c.get(key)) return true; c.put(key, '1', sec); return false; }
function link_(token) { return CFG.SITE_URL ? CFG.SITE_URL.replace(/\/$/, '') + '/room.html?t=' + token : ''; }
function pub_() { return { open: CFG.OPEN, close: CFG.CLOSE, days: CFG.DAYS, slot: CFG.SLOT_MIN, len: CFG.MEETING_MIN, ahead: CFG.DAYS_AHEAD, tz: CFG.TZ, maxMb: CFG.MAX_FILE_MB }; }
function summary_(f, extra) {
  return 'Name: ' + f.name + '\nBusiness: ' + f.business + ' (' + f.type + ')\nPhone: ' + f.phone +
    '\nEmail: ' + f.email + '\nMessage: ' + (f.message || '-') + (extra ? '\n\n' + extra : '');
}
function member_(t) {
  if (!/^[a-f0-9]{32}$/.test(t || '')) return null;
  const m = all_('Members').find(x => x.token === t); if (!m) return null;
  const c = all_('Convos').find(x => x.id === m.convo); return c ? { m: m, c: c } : null;
}
function pid_(t) { return t === 'owner' ? 'owner' : Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, 'px' + t).slice(0, 8).map(b => ('0' + (b & 255).toString(16)).slice(-2)).join(''); }
function convo_(id) { return all_('Convos').find(x => x.id === id) || null; }
function msgs_(convo, after) {
  return all_('Messages').filter(x => x.convo === convo && +x.time > (+after || 0)).slice(-200)
    .map(x => ({ time: +x.time, name: x.name, me: pid_(x.token), text: x.text, fileUrl: x.fileUrl, fileName: x.fileName }));
}
function files_(convo) { return all_('Files').filter(x => x.convo === convo).map(x => ({ id: x.id, time: +x.time, kind: x.kind, name: x.name, url: x.url, by: x.by })); }
function members_(convo, withLinks) {
  return all_('Members').filter(x => x.convo === convo).map(x => {
    const o = { name: x.name, role: x.role }; if (withLinks) { o.email = x.email; o.token = x.token; o.link = link_(x.token); } return o;
  });
}

/* ---------- notifications ---------- */
function notify_(c, fromToken, fromName, text) {
  const mem = all_('Members').filter(x => x.convo === c.id);
  if (fromToken !== 'owner' && !slow_('no_' + c.id, 600)) {
    MailApp.sendEmail(owner_(), 'PHONIEX ERA: new message in ' + c.name, fromName + ': ' + text + '\n\nOpen your PHONIEX ERA inbox to reply.');
  }
  mem.forEach(x => {
    if (x.token === fromToken || !x.email || slow_('nm_' + c.id + x.token, 600)) return;
    const l = link_(x.token);
    MailApp.sendEmail(x.email, 'PHONIEX ERA: new message in ' + c.name, fromName + ': ' + text + (l ? '\n\nOpen the conversation: ' + l : ''));
  });
}

/* ---------- GET: availability ---------- */
function doGet(e) {
  const p = (e && e.parameter) || {};
  if (p.action === 'busy' && /^\d{4}-\d{2}-\d{2}$/.test(p.date || '')) {
    const start = new Date(p.date + 'T00:00:00' + CFG.OFFSET), end = new Date(start.getTime() + 864e5);
    const busy = CalendarApp.getDefaultCalendar().getEvents(start, end).filter(ev => !ev.isAllDayEvent())
      .map(ev => [ev.getStartTime().getTime(), ev.getEndTime().getTime()]);
    return out_({ ok: true, busy: busy, cfg: pub_() });
  }
  return out_({ ok: true, cfg: pub_() });
}

/* ---------- POST: everything else ---------- */
function doPost(e) {
  let d;
  try { d = JSON.parse(e.postData.contents); } catch (err) { return out_({ ok: false, error: 'bad_request' }); }
  try {
    const t = d.type || 'lead';
    if (t === 'lead') return lead_(d);
    // public forms (anyone with the form link)
    if (t === 'form') return formGet_(d);
    if (t === 'submit') return submit_(d);
    // forms workspace (owner + team accounts)
    if (['me', 'forms', 'formsave', 'formstatus', 'responses', 'formsend', 'accounts', 'acctadd', 'acctset'].indexOf(t) >= 0) {
      const u = who_(d.key); if (!u) return out_({ ok: false, error: 'sign_in' }); return forms_(t, u, d);
    }
    // members (private link)
    if (['room', 'msgs', 'send', 'upload', 'sig'].indexOf(t) >= 0) {
      const mc = member_(d.t); if (!mc) return out_({ ok: false, error: 'not_found' });
      if (t === 'room') return out_({ ok: true, convo: { name: mc.c.name, type: mc.c.type, room: mc.c.room, when: mc.c.when }, me: { name: mc.m.name, id: pid_(mc.m.token) },
        members: members_(mc.c.id, false), messages: msgs_(mc.c.id, 0), files: files_(mc.c.id), now: Date.now() });
      if (t === 'msgs') return out_({ ok: true, messages: msgs_(mc.c.id, d.after), now: Date.now() });
      if (t === 'send') return send_(mc.c, mc.m.token, mc.m.name, d.text);
      if (t === 'upload') return upload_(mc.c, mc.m.token, mc.m.name, d, d.kind === 'recording' ? 'recording' : 'file');
      if (t === 'sig') return sig_(mc.c, pid_(mc.m.token), mc.m.name, d);
    }
    // owner (private key)
    if (!ownerOk_(d.key)) return out_({ ok: false, error: 'owner_only' });
    if (t === 'inbox') return inbox_();
    const c = d.c ? convo_(d.c) : null;
    if (t === 'group') return group_(d);
    if (!c) return out_({ ok: false, error: 'not_found' });
    if (t === 'thread') return out_({ ok: true, convo: { id: c.id, name: c.name, type: c.type, room: c.room, when: c.when },
      members: members_(c.id, true), messages: msgs_(c.id, d.after), files: files_(c.id),
      notes: all_('Notes').filter(x => x.convo === c.id).map(x => ({ id: x.id, time: +x.time, kind: x.kind, text: x.text })),
      tasks: all_('Tasks').filter(x => x.convo === c.id).map(x => ({ id: x.id, title: x.title, kind: x.kind, due: +x.due, done: x.done === 'yes' })), now: Date.now() });
    if (t === 'osig') return sig_(c, 'owner', 'PHONIEX ERA', d);
    if (t === 'osend') return send_(c, 'owner', 'PHONIEX ERA', d.text);
    if (t === 'oupload') return upload_(c, 'owner', 'PHONIEX ERA', d, d.kind === 'recording' ? 'recording' : 'file');
    if (t === 'note') { const text = clean_(d.text, 20000); if (!text) return out_({ ok: false, error: 'missing' });
      add_('Notes', { id: id_(), convo: c.id, time: Date.now(), kind: d.kind === 'minutes' ? 'minutes' : 'note', text: text }); return out_({ ok: true }); }
    if (t === 'task') { const title = clean_(d.title, 200);
      if (!title || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(d.due || '')) return out_({ ok: false, error: 'missing' });
      add_('Tasks', { id: id_(), convo: c.id, title: title, kind: d.kind === 'follow-up' ? 'follow-up' : 'reminder', due: new Date(d.due + ':00' + CFG.OFFSET).getTime(), done: '', notified: '', created: Date.now() });
      return out_({ ok: true }); }
    if (t === 'taskdone') { const k = all_('Tasks').find(x => x.id === d.id && x.convo === c.id); if (k) set_('Tasks', k._row, 'done', d.done ? 'yes' : ''); return out_({ ok: true }); }
    if (t === 'addm') { const name = clean_(d.name, 60), email = clean_(d.email, 80).toLowerCase();
      if (!name) return out_({ ok: false, error: 'missing' });
      const tok = id_(); add_('Members', { convo: c.id, token: tok, name: name, email: email, role: 'member' }); invite_(c, name, email, tok);
      return out_({ ok: true, link: link_(tok), token: tok }); }
    return out_({ ok: false, error: 'bad_request' });
  } catch (err) { return out_({ ok: false, error: 'server', detail: String(err && err.message || err).slice(0, 200) }); }
}

function send_(c, token, name, text) {
  text = clean_(text, 4000); if (!text) return out_({ ok: false, error: 'missing' });
  if (slow_('rs_' + token, 1)) return out_({ ok: false, error: 'slow_down' });
  add_('Messages', { time: Date.now(), convo: c.id, token: token, name: name, text: text });
  notify_(c, token, name, text); return out_({ ok: true });
}

function upload_(c, token, name, d, kind) {
  const fname = clean_(d.name, 120).replace(/[\\/]/g, '_') || 'file';
  if (!d.data) return out_({ ok: false, error: 'missing' });
  const bytes = Utilities.base64Decode(String(d.data));
  if (bytes.length > CFG.MAX_FILE_MB * 1048576) return out_({ ok: false, error: 'too_big' });
  const root = folder_('PHONIEX ERA Files', DriveApp.getRootFolder()), sub = folder_(c.name + ' · ' + c.id.slice(0, 6), root);
  const f = sub.createFile(Utilities.newBlob(bytes, clean_(d.mime, 100) || 'application/octet-stream', fname));
  f.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  add_('Files', { id: id_(), convo: c.id, time: Date.now(), kind: kind, name: fname, url: f.getUrl(), by: name });
  add_('Messages', { time: Date.now(), convo: c.id, token: token, name: name, text: (kind === 'recording' ? 'Shared a meeting recording: ' : 'Shared a file: ') + fname, fileUrl: f.getUrl(), fileName: fname });
  notify_(c, token, name, 'shared ' + fname); return out_({ ok: true, url: f.getUrl() });
}
/* ---------- video calls inside the website (WebRTC signalling, short-lived, nothing stored) ---------- */
function sig_(c, me, name, d) {
  const cache = CacheService.getScriptCache(), pk = 'pr_' + c.id, now = Date.now();
  const lock = LockService.getScriptLock(); lock.waitLock(8000);
  let pres, inbox = [];
  try {
    pres = JSON.parse(cache.get(pk) || '{}');
    Object.keys(pres).forEach(k => { if (now - pres[k].ts > 20000) delete pres[k]; });
    if (!d.peek) {
      if (d.leave) delete pres[me]; else pres[me] = { name: name, ts: now };
      (Array.isArray(d.out) ? d.out : []).slice(0, 30).forEach(x => {
        if (!x || !/^[a-z0-9]{5,16}$/.test(String(x.to)) || ['offer', 'answer', 'bye', 'cap', 'capon'].indexOf(x.kind) < 0) return;
        const k = 'sq_' + c.id + '_' + x.to; let q = JSON.parse(cache.get(k) || '[]');
        q.push({ from: me, kind: x.kind, data: String(x.data || '').slice(0, 30000) });
        while (q.length > 1 && JSON.stringify(q).length > 90000) q.shift();
        cache.put(k, JSON.stringify(q), 300);
      });
      const mk = 'sq_' + c.id + '_' + me; inbox = JSON.parse(cache.get(mk) || '[]'); if (inbox.length) cache.remove(mk);
    }
    cache.put(pk, JSON.stringify(pres), 600);
  } finally { lock.releaseLock(); }
  return out_({ ok: true, me: me, peers: Object.keys(pres).filter(k => k !== me).map(k => ({ id: k, name: pres[k].name })), signals: inbox });
}

function folder_(n, parent) { const it = parent.getFoldersByName(n); return it.hasNext() ? it.next() : parent.createFolder(n); }

function inbox_() {
  const msgs = all_('Messages'), mem = all_('Members'), tasks = all_('Tasks');
  const list = all_('Convos').map(c => {
    const m = msgs.filter(x => x.convo === c.id), last = m[m.length - 1];
    return { id: c.id, name: c.name, type: c.type, when: c.when, created: +c.created,
      members: mem.filter(x => x.convo === c.id).map(x => x.name),
      last: last ? { time: +last.time, name: last.name, text: last.text } : null,
      open: tasks.filter(x => x.convo === c.id && x.done !== 'yes').length };
  }).sort((a, b) => ((b.last && b.last.time) || b.created) - ((a.last && a.last.time) || a.created));
  return out_({ ok: true, convos: list, siteUrl: CFG.SITE_URL });
}

function group_(d) {
  const name = clean_(d.name, 80); if (!name) return out_({ ok: false, error: 'missing' });
  const id = id_(), room = 'PHONIEX-ERA-' + id.slice(0, 12);
  add_('Convos', { id: id, name: name, type: 'group', room: room, when: '', created: Date.now() });
  const links = [];
  (d.members || []).slice(0, 50).forEach(x => {
    const n = clean_(x.name, 60), em = clean_(x.email, 80).toLowerCase(); if (!n) return;
    const tok = id_(); add_('Members', { convo: id, token: tok, name: n, email: em, role: 'member' }); invite_({ name: name }, n, em, tok);
    links.push({ name: n, email: em, link: link_(tok), token: tok });
  });
  return out_({ ok: true, id: id, links: links });
}
function invite_(c, name, email, tok) {
  const l = link_(tok); if (!email || !l) return;
  MailApp.sendEmail(email, 'You are invited to "' + c.name + '" on PHONIEX ERA', 'Hi ' + name + ',\n\nYou have been added to "' + c.name + '" on PHONIEX ERA.\nOpen it here (this link is personal, please keep it private):\n' + l);
}

/* ---------- public form + booking ---------- */
function lead_(d) {
  if (d.website) return out_({ ok: true });                               // spam trap
  const f = { name: clean_(d.name, 60), business: clean_(d.business, 80), type: clean_(d.type, 40), phone: clean_(d.phone, 20), email: clean_(d.email, 80).toLowerCase(), message: clean_(d.message, 500) };
  if (!f.name || !f.business) return out_({ ok: false, error: 'missing' });
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email)) return out_({ ok: false, error: 'email' });
  if (f.phone.replace(/\D/g, '').length < 7) return out_({ ok: false, error: 'phone' });
  if (slow_('rl_' + Utilities.base64EncodeWebSafe(f.email), 30)) return out_({ ok: false, error: 'slow_down' });
  const now = Utilities.formatDate(new Date(), CFG.TZ, 'yyyy-MM-dd HH:mm'), leads = sh_('Leads');

  if (!d.start) {
    leads.appendRow([now, f.name, f.business, f.type, f.phone, f.email, f.message, '', 'New'].map(cell_));
    MailApp.sendEmail(owner_(), 'PHONIEX ERA: new request from ' + f.name, summary_(f, 'No meeting booked yet.'));
    return out_({ ok: true });
  }
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(d.start)) return out_({ ok: false, error: 'time' });
  const start = new Date(d.start + ':00' + CFG.OFFSET), end = new Date(start.getTime() + CFG.MEETING_MIN * 60000);
  const dow = (+Utilities.formatDate(start, CFG.TZ, 'u')) % 7, hm = toMin_(Utilities.formatDate(start, CFG.TZ, 'HH:mm'));
  const close = CFG.CLOSE === '24:00' ? 1440 : toMin_(CFG.CLOSE);
  if (start.getTime() < Date.now() + 30 * 60000) return out_({ ok: false, error: 'past' });
  if (start.getTime() > Date.now() + CFG.DAYS_AHEAD * 864e5) return out_({ ok: false, error: 'too_far' });
  if (CFG.DAYS.indexOf(dow) < 0 || hm < toMin_(CFG.OPEN) || hm + CFG.MEETING_MIN > close) return out_({ ok: false, error: 'closed' });

  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    if (CalendarApp.getDefaultCalendar().getEvents(start, end).filter(ev => !ev.isAllDayEvent()).length) return out_({ ok: false, error: 'taken' });
    const id = id_(), room = 'PHONIEX-ERA-' + id.slice(0, 12), tok = id_();
    const when = fmt_(start.getTime()) + ' (UAE time)', page = link_(tok);
    add_('Convos', { id: id, name: 'Meeting · ' + f.name + ' (' + f.business + ')', type: 'meeting', room: room, when: when, created: Date.now() });
    add_('Members', { convo: id, token: tok, name: f.name, email: f.email, role: 'client' });
    CalendarApp.getDefaultCalendar().createEvent(CFG.TITLE + ' · ' + f.name + ' (' + f.business + ')', start, end, {
      description: 'Booked on the PHONIEX ERA website.' + (page ? '\n\nJoin the meeting: ' + page : '') + '\n\n' + summary_(f, ''),
      location: page || 'PHONIEX ERA', guests: f.email, sendInvites: true });
    leads.appendRow([now, f.name, f.business, f.type, f.phone, f.email, f.message, when, 'Meeting booked'].map(cell_));
    MailApp.sendEmail(owner_(), 'PHONIEX ERA: meeting booked with ' + f.name, summary_(f, 'Meeting: ' + when + '\nStart the call from your PHONIEX ERA inbox.'));
    return out_({ ok: true, token: tok, room: room, when: when });
  } finally { lock.releaseLock(); }
}

/* ---------- forms builder: team accounts, forms, responses ---------- */
const FTYPES = ['short', 'long', 'email', 'phone', 'number', 'date', 'time', 'select', 'radio', 'checkbox', 'rating', 'yesno', 'file'];
const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
function hex_(bytes) { return bytes.map(b => ('0' + (b & 255).toString(16)).slice(-2)).join(''); }
function hash_(k) { return hex_(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, 'pxa' + k)); }
function who_(k) {
  if (ownerOk_(k)) return { id: 'owner', name: 'PHONIEX ERA', email: owner_(), owner: true };
  if (!/^[a-f0-9]{40}$/.test(k || '')) return null;
  const h = hash_(k), a = all_('Accounts').find(x => x.keyHash === h && x.active === 'yes');
  return a ? { id: a.id, name: a.name, email: a.email, owner: false } : null;
}
function formLink_(id) { return CFG.SITE_URL ? CFG.SITE_URL.replace(/\/$/, '') + '/form.html?f=' + id : ''; }
function schema_(s) {
  if (!s || typeof s !== 'object') return null;
  const title = clean_(s.title, 120); if (!title) return null;
  const secs = (Array.isArray(s.sections) ? s.sections : []).slice(0, 20).map(x => ({
    title: clean_(x && x.title, 120), desc: clean_(x && x.desc, 1000),
    fields: (Array.isArray(x && x.fields) ? x.fields : []).slice(0, 50).map(f => {
      f = f || {}; const type = FTYPES.indexOf(f.type) >= 0 ? f.type : 'short';
      const o = { id: /^[a-z0-9]{4,12}$/.test(f.id || '') ? f.id : id_().slice(0, 8), type: type, label: clean_(f.label, 200) || 'Question', help: clean_(f.help, 300), required: !!f.required };
      if (['select', 'radio', 'checkbox'].indexOf(type) >= 0) o.options = (Array.isArray(f.options) ? f.options : []).map(v => clean_(v, 100)).filter(String).slice(0, 50);
      return o;
    })
  }));
  if (!secs.length) return null;
  return { title: title, desc: clean_(s.desc, 1000), thanks: clean_(s.thanks, 300), sections: secs };
}
function forms_(t, u, d) {
  if (t === 'me') return out_({ ok: true, me: { name: u.name, owner: u.owner }, siteUrl: CFG.SITE_URL });
  if (t === 'accounts' || t === 'acctadd' || t === 'acctset') {
    if (!u.owner) return out_({ ok: false, error: 'owner_only' });
    if (t === 'acctadd') {
      const name = clean_(d.name, 60), email = clean_(d.email, 80).toLowerCase();
      if (!name || !EMAIL_RE.test(email)) return out_({ ok: false, error: 'missing' });
      if (all_('Accounts').some(a => a.email === email && a.active === 'yes')) return out_({ ok: false, error: 'exists' });
      const key = id_() + id_().slice(0, 8);
      add_('Accounts', { id: id_().slice(0, 12), name: name, email: email, keyHash: hash_(key), active: 'yes', created: Date.now() });
      MailApp.sendEmail(email, 'Your PHONIEX ERA account', 'Hi ' + name + ',\n\nYou now have a PHONIEX ERA account to create forms and share them with clients.\n' +
        (CFG.SITE_URL ? 'Sign in here: ' + CFG.SITE_URL.replace(/\/$/, '') + '/forms.html\n' : '') + '\nYour account key (keep it private, it is your password):\n' + key);
      return out_({ ok: true, key: key });
    }
    if (t === 'acctset') { const a = all_('Accounts').find(x => x.id === d.id); if (a) set_('Accounts', a._row, 'active', d.active ? 'yes' : ''); return out_({ ok: true }); }
    const fs = all_('Forms');
    return out_({ ok: true, accounts: all_('Accounts').map(a => ({ id: a.id, name: a.name, email: a.email, active: a.active === 'yes', created: +a.created, forms: fs.filter(f => f.maker === a.id).length })) });
  }
  const mine = f => u.owner || f.maker === u.id, find = id => all_('Forms').find(x => x.id === id && mine(x));
  if (t === 'forms') {
    const resp = all_('Responses'), acc = all_('Accounts');
    return out_({ ok: true, siteUrl: CFG.SITE_URL, forms: all_('Forms').filter(mine).map(f => ({ id: f.id, title: f.title, status: f.status, created: +f.created, updated: +f.updated,
      schema: JSON.parse(f.schema || '{}'), count: resp.filter(r => r.form === f.id).length,
      maker: f.maker === 'owner' ? 'PHONIEX ERA' : ((acc.find(a => a.id === f.maker) || {}).name || '') })).sort((a, b) => b.updated - a.updated) });
  }
  if (t === 'formsave') {
    const sc = schema_(d.schema); if (!sc) return out_({ ok: false, error: 'invalid' });
    const js = JSON.stringify(sc); if (js.length > 45000) return out_({ ok: false, error: 'too_big' });
    if (d.id) {
      const f = find(d.id); if (!f) return out_({ ok: false, error: 'not_found' });
      set_('Forms', f._row, 'schema', js); set_('Forms', f._row, 'title', sc.title); set_('Forms', f._row, 'updated', Date.now());
      return out_({ ok: true, id: f.id, schema: sc });
    }
    const id = id_().slice(0, 16);
    add_('Forms', { id: id, maker: u.id, title: sc.title, schema: js, status: 'open', created: Date.now(), updated: Date.now() });
    return out_({ ok: true, id: id, schema: sc });
  }
  const f = find(d.id); if (!f) return out_({ ok: false, error: 'not_found' });
  if (t === 'formstatus') { if (['open', 'closed', 'archived'].indexOf(d.status) < 0) return out_({ ok: false, error: 'bad_request' }); set_('Forms', f._row, 'status', d.status); return out_({ ok: true }); }
  if (t === 'responses') return out_({ ok: true, schema: JSON.parse(f.schema), rows: all_('Responses').filter(r => r.form === f.id).map(r => ({ id: r.id, time: +r.time, data: JSON.parse(r.data || '{}') })).reverse() });
  if (t === 'formsend') {
    const link = formLink_(f.id); if (!link) return out_({ ok: false, error: 'no_site' });
    if (f.status !== 'open') return out_({ ok: false, error: 'closed' });
    const list = (Array.isArray(d.emails) ? d.emails : []).map(x => clean_(x, 80).toLowerCase()).filter(x => EMAIL_RE.test(x)).slice(0, 30);
    const note = clean_(d.note, 1000);
    list.forEach(e => MailApp.sendEmail(e, f.title, (note ? note + '\n\n' : 'Please fill in this form:\n') + link + '\n\nPHONIEX ERA' + (u.owner ? '' : ' · ' + u.name)));
    return out_({ ok: true, sent: list.length });
  }
  return out_({ ok: false, error: 'bad_request' });
}
function formGet_(d) {
  const f = all_('Forms').find(x => x.id === d.f);
  if (!f) return out_({ ok: false, error: 'not_found' });
  if (f.status !== 'open') return out_({ ok: false, error: 'closed', title: f.title });
  return out_({ ok: true, form: JSON.parse(f.schema), maxMb: 10 });
}
function submit_(d) {
  if (d.website) return out_({ ok: true });                                         // spam trap
  const f = all_('Forms').find(x => x.id === d.f);
  if (!f || f.status !== 'open') return out_({ ok: false, error: 'closed' });
  if (slow_('fs_' + f.id + '_' + clean_(d.sid, 40), 20)) return out_({ ok: false, error: 'slow_down' });
  const sc = JSON.parse(f.schema), a = (d.answers && typeof d.answers === 'object') ? d.answers : {}, data = {}, files = [];
  let size = 0;
  const bad = (q, why) => out_({ ok: false, error: why || 'required', field: q.label });
  for (const s of sc.sections) for (const q of s.fields) {
    let v = a[q.id];
    if (q.type === 'file') {
      if (v && v.data) { const bytes = Utilities.base64Decode(String(v.data)); size += bytes.length; if (size > 10 * 1048576) return bad(q, 'too_big'); files.push({ q: q, v: v, bytes: bytes }); }
      else if (q.required) return bad(q);
      continue;
    }
    if (q.type === 'checkbox') { v = (Array.isArray(v) ? v : []).map(x => clean_(x, 100)).filter(x => q.options.indexOf(x) >= 0); if (q.required && !v.length) return bad(q); if (v.length) data[q.id] = v; continue; }
    v = clean_(v, q.type === 'long' ? 5000 : 300);
    if (!v) { if (q.required) return bad(q); continue; }
    if (q.type === 'email' && !EMAIL_RE.test(v)) return bad(q, 'invalid');
    if (q.type === 'phone' && v.replace(/\D/g, '').length < 7) return bad(q, 'invalid');
    if (q.type === 'number' && !isFinite(+v)) return bad(q, 'invalid');
    if (q.type === 'date' && !/^\d{4}-\d{2}-\d{2}$/.test(v)) return bad(q, 'invalid');
    if (q.type === 'time' && !/^\d{2}:\d{2}$/.test(v)) return bad(q, 'invalid');
    if ((q.type === 'select' || q.type === 'radio') && q.options.indexOf(v) < 0) return bad(q, 'invalid');
    if (q.type === 'rating' && !/^[1-5]$/.test(v)) return bad(q, 'invalid');
    if (q.type === 'yesno' && v !== 'Yes' && v !== 'No') return bad(q, 'invalid');
    data[q.id] = v;
  }
  const acc = f.maker === 'owner' ? null : all_('Accounts').find(x => x.id === f.maker);
  if (files.length) {
    const fo = folder_(sc.title + ' · ' + f.id.slice(0, 6), folder_('PHONIEX ERA Forms', DriveApp.getRootFolder()));
    files.forEach(x => {
      const file = fo.createFile(Utilities.newBlob(x.bytes, clean_(x.v.mime, 100) || 'application/octet-stream', clean_(x.v.name, 120).replace(/[\\/]/g, '_') || 'file'));
      if (acc && acc.email) { try { file.addViewer(acc.email); } catch (e) {} }
      data[x.q.id] = { name: file.getName(), url: file.getUrl() };
    });
  }
  const js = JSON.stringify(data); if (js.length > 45000) return out_({ ok: false, error: 'too_big' });
  add_('Responses', { id: id_().slice(0, 12), form: f.id, time: Date.now(), data: js });
  const to = acc ? acc.email : owner_();
  if (to && !slow_('fn_' + f.id, 600)) {
    const lines = []; sc.sections.forEach(s => s.fields.forEach(q => { const v = data[q.id]; if (v != null) lines.push(q.label + ': ' + (Array.isArray(v) ? v.join(', ') : (v.url ? v.name + ' ' + v.url : v))); }));
    MailApp.sendEmail(to, 'New response: ' + sc.title, lines.join('\n') + '\n\nSee all responses in PHONIEX ERA Forms.');
  }
  return out_({ ok: true, thanks: sc.thanks || '' });
}

/* ---------- reminders (runs every 15 minutes) ---------- */
function checkReminders() {
  const now = Date.now(), convos = all_('Convos');
  all_('Tasks').forEach(k => {
    if (k.done === 'yes' || k.notified === 'yes' || +k.due > now) return;
    const c = convos.find(x => x.id === k.convo);
    MailApp.sendEmail(owner_(), 'PHONIEX ERA ' + (k.kind === 'follow-up' ? 'follow-up' : 'reminder') + ': ' + k.title,
      k.title + '\nFor: ' + (c ? c.name : '-') + '\nDue: ' + fmt_(+k.due) + ' (UAE time)\n\nOpen your PHONIEX ERA inbox to mark it done.');
    set_('Tasks', k._row, 'notified', 'yes');
  });
}

/** Run once from the editor: creates the tabs, your private owner key, and the reminder timer. */
function setup() {
  Object.keys(TABS).forEach(sh_);
  const p = PropertiesService.getScriptProperties();
  if (!p.getProperty('OWNER_KEY')) p.setProperty('OWNER_KEY', id_() + id_().slice(0, 8));
  if (!ScriptApp.getProjectTriggers().some(t => t.getHandlerFunction() === 'checkReminders'))
    ScriptApp.newTrigger('checkReminders').timeBased().everyMinutes(15).create();
  MailApp.sendEmail(owner_(), 'Your PHONIEX ERA owner key', 'Keep this private. Paste it into your PHONIEX ERA inbox page to sign in:\n\n' + p.getProperty('OWNER_KEY'));
  Logger.log('Owner key emailed to ' + owner_());
}
