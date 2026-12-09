'use strict';
const APP_VERSION = '0.20.6';

/* =========================================================
   PRÜFLISTE (Vorlage)
   Später: je Leaf ein Array `points` mit konkreten Prüfpunkten
   und eigener `minPhotos`-Vorgabe ergänzen.
   Jede Session speichert eine Kopie der Vorlage -> spätere
   Änderungen brechen bestehende Physicals nicht.
   ========================================================= */
const DEFAULT_MIN_PHOTOS = 1;
const CHECKLIST = [
  { id: '1', title: 'A/C Placards & Markings', folder: '1 AC Placards & Markings', children: [
    { id: '1.1', title: 'Registration', folder: '1.1 Registration' },
    { id: '1.2', title: 'National Flag', folder: '1.2 National Flag' },
    { id: '1.3', title: 'Lease- / Owner Plate + Manufacture Plate', folder: '1.3 Lease- Owner Plate + Manufacture Plate', minPhotos: 2 },
    { id: '1.4', title: 'Samples', folder: '1.4 Samples' } ] },
  { id: '2', title: 'A/C Documentation', folder: '2 AC Documentation', children: [
    { id: '2.1', title: 'A/C Compliance with AFM', folder: '2.1 AC Compliance with AFM', children: [
      { id: '2.1.1', title: 'EFB = Comply?', folder: '2.1.1 EFB', minPhotos: 0 },
      { id: '2.1.2', title: 'Sample (TCDS, AFM, etc.)', folder: '2.1.2 Sample' } ] },
    // docs: alle Fotos in einem Ordner, Dateiname beginnt mit Dokument-Nr.; je Pflichtdokument min. 1 Foto (mehrseitig möglich)
    { id: '2.2', title: 'On-Board Documentation / Techlog', folder: '2.2 On-Board Documentation - Techlog', docs: [
      { id: '2.2.1', name: 'CofA' }, { id: '2.2.2', name: 'CofR' }, { id: '2.2.3', name: 'Radio License' },
      { id: '2.2.4', name: 'AOC' }, { id: '2.2.5', name: 'Noise Certificate' }, { id: '2.2.6', name: 'ARC' },
      { id: '2.2.7', name: 'Insurance' }, { id: '2.2.8', name: 'TLB', optional: 'if applicable' } ] } ] },
  { id: '3', title: 'A/C Functional Checks', folder: '3 AC Functional Checks', children: [
    { id: '3.1', title: 'Check A/C Fluid Levels per CDU', folder: '3.1 AC Fluid Levels per CDU', docs: [
      { id: '3.1.1', name: 'ENG Oil' }, { id: '3.1.2', name: 'HYD' }, { id: '3.1.3', name: 'OXY' }, { id: '3.1.4', name: 'NAV Database' }, { id: '3.1.5', name: 'APU Hours + Cycles' } ] },
    { id: '3.2', title: 'Initiate A/C Functional Checks as required', folder: '3.2 AC Functional Checks', docs: [
      { id: '3.2.1', name: 'Exterior Lights Check', optional: true }, { id: '3.2.2', name: 'Flaps - Slats - Spoiler Check', optional: true },
      { id: '3.2.3', name: 'Cockpit Video System Check', optional: true }, { id: '3.2.4', name: 'Flight Control Check', optional: true } ] } ] },
  { id: '4', title: 'A/C Interior Inspection', folder: '4 AC Interior Inspection', children: [
    { id: '4.1', title: 'Interior – Emergency Equipment (Cockpit & Cabin)', folder: '4.1 Interior - Emergency Equipment', docs: [
      { id: '4.1.1', name: 'Cockpit Emergency Equipment' }, { id: '4.1.2', name: 'Cabin Emergency Equipment' },
      { id: '4.1.3', name: 'Emergency Light Check', optional: true } ] },
    { id: '4.2', title: 'Interior – Cockpit', folder: '4.2 Interior - Cockpit' },
    { id: '4.3', title: 'Interior – Cabin', folder: '4.3 Interior - Cabin' } ] },
  { id: '5', title: 'A/C Exterior Inspection', folder: '5 AC Exterior Inspection', children: [
    { id: '5.1', title: 'Exterior – A/C General Condition', folder: '5.1 Exterior - AC General Condition' },
    { id: '5.2', title: 'Exterior – Structures Condition', folder: '5.2 Exterior - Structures Condition' },
    { id: '5.3', title: 'Exterior – Engine Condition', folder: '5.3 Exterior - Engine Condition', children: [
      { id: '5.3.1', title: 'Engine #1', folder: '5.3.1 Engine 1', docs: [{ id: '5.3.1.1', name: 'Manufacture Plate' }] },
      { id: '5.3.2', title: 'Engine #2', folder: '5.3.2 Engine 2', docs: [{ id: '5.3.2.1', name: 'Manufacture Plate' }] },
      { id: '5.3.3', title: 'APU', folder: '5.3.3 APU', docs: [{ id: '5.3.3.1', name: 'Manufacture Plate' }] } ] },
    { id: '5.4', title: 'Exterior – Landing Gears Condition', folder: '5.4 Exterior - Landing Gears Condition', children: [
      { id: '5.4.1', title: 'NLG', folder: '5.4.1 NLG' },
      { id: '5.4.2', title: 'MLG LH', folder: '5.4.2 MLG LH' },
      { id: '5.4.3', title: 'MLG RH', folder: '5.4.3 MLG RH' } ] },
    { id: '5.5', title: 'Exterior – Doors / Panels', folder: '5.5 Exterior - Doors - Panels' },
    { id: '5.6', title: 'Exterior – Cargo Compartment', folder: '5.6 Exterior - Cargo Compartment', children: [
      { id: '5.6.1', title: 'FWD Cargo', folder: '5.6.1 FWD Cargo' },
      { id: '5.6.2', title: 'AFT Cargo', folder: '5.6.2 AFT Cargo' } ] },
    { id: '5.7', title: 'Exterior – Avionics Bay', folder: '5.7 Exterior - Avionics Bay' } ] },
  // samples: Samples werden aus beliebigen Prüfpunkten heraus angelegt und landen hier
  { id: '6', title: 'A/C Physical Compliance with Records', folder: '6 AC Physical Compliance with Records', children: [
    { id: '6.1', title: 'Component Samples', folder: '6.1 Component Samples', samples: 'comp' },
    { id: '6.2', title: 'LOPA Samples', folder: '6.2 LOPA Samples', samples: 'lopa' },
    { id: '6.3', title: 'D&B Samples', folder: '6.3 D&B Samples', samples: 'db' },
    { id: '6.4', title: 'MOD / STC Samples', folder: '6.4 MOD STC Samples', samples: 'mod' } ] },
];

/* ---------------- Gedankenstützen je Prüfpunkt ----------------
   Werden immer aus dieser aktuellen Liste gelesen (nicht aus der
   Session-Kopie) -> Änderungen wirken auch in laufenden Physicals.
   Einfach Zeilen ergänzen/ändern; Key = Prüfpunkt-ID. */
/* Radzählung (Blick in Flugrichtung) je Typfamilie + Skizze für 5.4.x */
const gearFam = type => /33\d/.test(type || '') ? 'a330' : /3[12]\d/.test(type || '') ? 'a320' : null;
const WHEELS = {
  a320: { label: 'A320 family', nlg: [1, 2], lh: [[1, 2]], rh: [[3, 4]] },
  a330: { label: 'A330', nlg: [1, 2], lh: [[1, 2], [5, 6]], rh: [[3, 4], [7, 8]] },
};
const GEAR_ITEMS = { '5.4.1': 'nlg', '5.4.2': 'lh', '5.4.3': 'rh' };
function wheelText(fam, g) {
  const w = WHEELS[fam];
  if (g === 'nlg') return 'Wheel numbering NLG: 1 = LH, 2 = RH (looking forward)';
  const rows = w[g], dir = g === 'lh' ? 'outbd → inbd' : 'inbd → outbd';
  return `Wheel numbering ${g === 'lh' ? 'LH' : 'RH'} MLG: ` + (rows.length > 1 ? `${rows[0].join(', ')} (fwd) · ${rows[1].join(', ')} (aft)` : rows[0].join(', ')) + `, ${dir} (looking forward)`;
}
function wheelSVG(fam, g) {
  const w = WHEELS[fam], W = 220, r = 12, rowsN = w.lh.length, H = 120 + rowsN * 32;
  const c = (x, y, n, on) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${on ? 'var(--acc)' : 'none'}" stroke="${on ? 'var(--acc)' : 'var(--mut)'}" stroke-width="1.5"/><text x="${x}" y="${y + 4.5}" text-anchor="middle" font-size="13" font-weight="700" fill="${on ? 'var(--accfg)' : 'var(--mut)'}">${n}</text>`;
  let o = `<line x1="${W / 2}" y1="30" x2="${W / 2}" y2="${H - 16}" stroke="var(--line)" stroke-width="10" stroke-linecap="round"/>`;
  o += `<path d="M${W / 2} 4 l-7 11 h14z" fill="var(--mut)"/><text x="${W / 2 + 12}" y="14" font-size="11" fill="var(--mut)">FWD</text>`;
  o += c(W / 2 - 15, 46, w.nlg[0], g === 'nlg') + c(W / 2 + 15, 46, w.nlg[1], g === 'nlg');
  w.lh.forEach((row, i) => { const y = 100 + i * 32; o += c(30, y, row[0], g === 'lh') + c(60, y, row[1], g === 'lh') + c(W - 60, y, w.rh[i][0], g === 'rh') + c(W - 30, y, w.rh[i][1], g === 'rh'); });
  o += `<text x="45" y="${H - 4}" text-anchor="middle" font-size="11" fill="var(--mut)">LH</text><text x="${W - 45}" y="${H - 4}" text-anchor="middle" font-size="11" fill="var(--mut)">RH</text>`;
  return `<figure class="wheels"><svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${esc(w.label)} wheel numbering">${o}</svg><figcaption class="mut sm">${esc(w.label)}</figcaption></figure>`;
}
const HINTS = {
  '4.2': [
    'Windshields & Side Windows – delamination, scratches, cracks, heating',
    'Seats incl. Observer – adjustment, harnesses/buckles, covers',
    'Lights – panel/flood/dome/map lights, annunciator test',
    'Placards & Markings – present, legible, correct (compass card, limitations, INOP ↔ MEL/techlog)',
    'Additionally: panels/displays, crew oxygen masks, pulled CBs ↔ techlog, cockpit door',
  ],
  '4.3': [
    'Furniture general (e.g. bins, side walls, windscreens, floor area) – damage, bin latches, loose parts, carpets',
    'Windows – scratches, cracks, shades',
    'Passenger Seats (incl. seat belts, tables, armrests, seat pocket) – recline, life vest under seat',
    'Attendant Seats – auto-retract, harness',
    'Lights – cabin lights, reading lights, exit signs, floor path marking',
    'Galley function / condition – latches, trolley stops, inserts, water/drain',
    'Lavatories function / condition – smoke detector, waste bin flap, ashtray',
    'Placards & Markings – no smoking/fasten seatbelt, row/bin/exit placards',
    'Additionally: PSU/oxygen box doors, doors/slide armed indication, assist handles',
  ],
  '5.1': ['Paint condition', 'Exterior lights', 'Fluid leakages', 'Missing parts (e.g. fasteners, static dischargers)'],
  '5.2': ['Airframe condition', 'Radome condition', 'LH wing condition (flaps extended)', 'RH wing condition (flaps extended)',
    'Horizontal stabilizer condition', 'Vertical stabilizer condition', 'Pitot tubes condition', 'Static ports & area condition'],
  '5.3': ['Engine cowling condition (fan cowls opened)', 'Engine air inlet condition', 'Fan condition (incl. lining)', 'Fluid levels / leakages', 'Access panel condition'],
  '5.4': ['Tire condition', 'Brake condition', 'Shock strut condition', 'Fluid leakages', 'Gear door condition'],
  '5.5': ['Passenger / service door function / condition', 'Cargo door function / condition', 'Access door / panel condition', 'Proper bonding (EWIS)'],
  '5.6': ['General condition', 'Cargo securing devices', 'Lights', 'ETOPS requirements (as applicable)'],
  '5.7': ['General condition (EWIS)', 'Lights'],
};

/* ---------------- Vorbereitung (vor dem Physical) ---------------- */
const PREP = [
  { id: 'p1', text: 'Download current LOPA' },
  { id: 'p2', text: 'Download current EEL' },
  { id: 'p3', text: 'Print A/C Instant Info at date of physical' },
  { id: 'p4', text: 'Print D&B at date of physical' },
  { id: 'p5', text: 'Print Configuration Control Report at date of physical' },
  { id: 'p6', text: 'Pre-select samples on EEL', optional: true, kind: 'eel' },
  { id: 'p7', text: 'Pre-select samples on LOPA', optional: true, kind: 'lopa' },
  { id: 'p8', text: 'Pre-select samples on D&B', optional: true, kind: 'db' },
  { id: 'p9', text: 'Pre-select MOD / STC samples', optional: true, kind: 'mod' },
];
const prepState = s => { const req = PREP.filter(x => !x.optional), d = s.prep || {}; return { done: req.filter(x => d[x.id]).length, total: req.length }; };

/* ---------------- Samples (Prüfpunkt 6) ---------------- */
const SAMPLE_KINDS = { comp: { item: '6.1', label: 'Component' }, lopa: { item: '6.2', label: 'LOPA' }, db: { item: '6.3', label: 'D&B' },
  eel: { item: '4.1', label: 'EEL' }, mod: { item: '6.4', label: 'MOD/STC' } };
const EEL_AREAS = [['4.1.1', 'Cockpit'], ['4.1.2', 'Cabin']]; // EEL-Samples hängen unter 4.1.1 / 4.1.2
const PRE_ONLY = ['eel', 'mod']; // nur über Preparation bzw. 4.1 / 6.4 anlegbar
// Sitzgruppen je Typ (aus Feld „Type“ des Physicals); Fallback Narrowbody
const lopaSides = type => /A?33\d/i.test(type || '') ? ['AC', 'DEFG', 'HK'] : ['ABC', 'DEF'];
// Sample-Nr. mit Prüflisten-Bezug, z. B. 6.1.03 (EEL: 4.1.1.xx / 4.1.2.x)
// Zählkreis je Art, EEL getrennt nach Bereich (4.1.1 / 4.1.2); nie wiederverwenden, auch nach Löschen
const smKey = (kind, area) => kind === 'eel' ? 'eel:' + (area || '4.1.1') : kind;
function nextSmNum(s, kind, area) {
  const k = smKey(kind, area), sq = s.sampleSeq ||= {};
  const used = (s.samples || []).filter(x => smKey(x.kind, x.area) === k).reduce((m, x) => Math.max(m, x.num || 0), 0);
  return sq[k] = Math.max(sq[k] || 0, used) + 1;
}
const smNo = sm => `${sm.kind === 'eel' ? sm.area || SAMPLE_KINDS.eel.item : SAMPLE_KINDS[sm.kind]?.item || ''}.${pad(sm.num)}`;
const samplesOf = (s, kind) => (s.samples || []).filter(x => x.kind === kind).sort((a, b) => a.num - b.num);
function smOrigin(s, sm) { const l = sm.origin && leafById(s, sm.origin); return l ? `${l.id} ${l.title}` : sm.pre ? 'Pre-selected' : ''; }
function smLabel(s, sm) {
  if (sm.kind === 'lopa') return [sm.name, `Row ${sm.row || '?'} ${sm.side || ''}`.trim(), sm.desc].filter(Boolean).join(' · ');
  return [sm.name, smOrigin(s, sm), sm.pn && 'P/N ' + sm.pn, sm.sn && 'S/N ' + sm.sn, sm.desc].filter(Boolean).join(' · ');
}
function smFile(s, sm) {
  const k = SAMPLE_KINDS[sm.kind], o = sm.origin && leafById(s, sm.origin);
  const parts = [smNo(sm)];
  if (sm.name) parts.push(sm.name.slice(0, 40));
  if (sm.kind === 'lopa') parts.push(`Row ${sm.row || 'X'} ${sm.side || ''}`.trim());
  else if (o && !o.samples) parts.push(o.folder);
  if (['comp', 'eel'].includes(sm.kind) && sm.pn) parts.push('PN ' + sm.pn);
  if (['comp', 'eel'].includes(sm.kind) && sm.sn) parts.push('SN ' + sm.sn);
  if (sm.kind === 'db' && sm.desc && !sm.name) parts.push(sm.desc.slice(0, 40));
  return safeName(parts.join('_'));
}
// Erlaubte Sample-Arten je Herkunft: Kat. 4 ohne D&B, Kat. 5 ohne LOPA
const allowedKinds = id => Object.keys(SAMPLE_KINDS).filter(k => !PRE_ONLY.includes(k) && !(/^4\./.test(id || '') && k === 'db') && !(/^5\./.test(id || '') && k === 'lopa'));
const defaultKind = id => /^4\.3/.test(id) ? 'lopa' : /^5\.[12]/.test(id) ? 'db' : 'comp';

const AC_TYPES = ['A320-212', 'A320-214', 'A320-271N', 'A321-211', 'A321-271NX', 'A330-941'];

const QUALITY = {
  original: { label: 'Original (full resolution, large) – default', max: 0 },
  high:     { label: 'High – max. 3000 px', max: 3000, q: 0.88 },
  medium:   { label: 'Medium – max. 2000 px', max: 2000, q: 0.85 },
};

/* ---------------- Utils ---------------- */
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = () => (crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2));
const pad = (n, l = 2) => String(n).padStart(l, '0');
const nowISO = () => new Date().toISOString();
const fmtDT = iso => { const d = new Date(iso); return `${pad(d.getDate())}.${pad(d.getMonth() + 1)}.${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`; };
const fmtDay = ymd => { const [y, m, d] = String(ymd || '').split('-'); return d ? `${d}.${m}.${y}` : ''; };
const todayYMD = () => { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
const fmtMB = b => (b / 1048576).toFixed(b > 104857600 ? 0 : 1) + ' MB';
const safeName = s => String(s).replace(/[\\/:*?"<>|#%]+/g, '-').replace(/\s+/g, ' ').trim();
const byCreated = (a, b) => a.createdAt.localeCompare(b.createdAt);
const extOf = t => ({ 'image/jpeg': 'jpg', 'image/png': 'png', 'image/heic': 'heic', 'image/heif': 'heif', 'image/webp': 'webp' }[t] || 'jpg');
const fNo = f => 'F' + pad(f.num);

const settings = { quality: 'original' };
try { Object.assign(settings, JSON.parse(localStorage.getItem('arc-settings') || '{}')); } catch {}
const saveSettings = () => { try { localStorage.setItem('arc-settings', JSON.stringify(settings)); } catch {} };

/* ---------------- IndexedDB ---------------- */
let dbp;
function db() {
  return dbp ||= new Promise((res, rej) => {
    const r = indexedDB.open('arc-physical', 1);
    r.onupgradeneeded = () => {
      const d = r.result;
      d.createObjectStore('sessions', { keyPath: 'id' });
      d.createObjectStore('findings', { keyPath: 'id' }).createIndex('sessionId', 'sessionId');
      d.createObjectStore('photos', { keyPath: 'id' }).createIndex('sessionId', 'sessionId');
      d.createObjectStore('blobs', { keyPath: 'id' }); // Vollbild als ArrayBuffer (robuster als Blob auf iOS)
    };
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
  });
}
const reqP = r => new Promise((res, rej) => { r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
async function tx(stores, mode, fn) {
  const d = await db();
  return new Promise((res, rej) => {
    const t = d.transaction(stores, mode); let out;
    Promise.resolve(fn(t)).then(v => { out = v; });
    t.oncomplete = () => res(out);
    t.onerror = () => rej(t.error);
    t.onabort = () => rej(t.error || new Error('Transaction aborted'));
  });
}
const get = (s, k) => tx([s], 'readonly', t => reqP(t.objectStore(s).get(k)));
const getAll = s => tx([s], 'readonly', t => reqP(t.objectStore(s).getAll()));
const bySession = (s, id) => tx([s], 'readonly', t => reqP(t.objectStore(s).index('sessionId').getAll(id)));
const put = (s, v) => tx([s], 'readwrite', t => { t.objectStore(s).put(v); });

/* ---------------- Modell ---------------- */
let cur = null; // { s, findings, photos }
let capture = null, fFilter = 'all', exportReady = null, viewer = null, reportReady = null;
const prepOpen = new Set(); // aufgeklappte Pre-select-Blöcke (nur für die laufende Sitzung)
let rptOnlyNew = true, rptSel = null; // Report-Auswahl: nur ungesendete Findings; rptSel = Set gewählter Prüfpunkt-IDs (null = alle)
const thumbURLs = new Map();

// Beliebig tiefe Verschachtelung: nur Knoten ohne `children` sind prüfbare Punkte
function walk(nodes, parents = [], out = []) {
  for (const n of nodes) {
    if (n.children) walk(n.children, [...parents, n], out);
    else out.push({ ...n, parents, group: parents[0] || null });
  }
  return out;
}
const leaves = s => walk(s.checklist);
const leafById = (s, id) => leaves(s).find(l => l.id === id);
const leafPath = l => [...(l.parents || []).map(p => p.folder), l.folder].join('/');
const itemState = (s, id) => (s.items[id] ||= { status: 'open', reason: '', note: '' });

// EEL-Sample (vor Ort oder pre-selected) mit Foto gilt als Nachweis für 4.1.1 / 4.1.2
const eelOk = (c, area) => EEL_AREAS.some(([v]) => v === area) && samplesOf(c.s, 'eel').some(x => (x.area || '4.1.1') === area && c.photos.some(p => p.sampleId === x.id));
function evalItem(c, l) {
  const st = c.s.items[l.id] || { status: 'open', reason: '', note: '' };
  const n = c.photos.filter(p => p.itemId === l.id).length;
  let min = l.minPhotos ?? DEFAULT_MIN_PHOTOS, ok = n >= min, miss = [];
  if (l.docs) {
    const req = l.docs.filter(d => !d.optional);
    miss = req.filter(d => !c.photos.some(p => p.itemId === l.id && p.docId === d.id) && !eelOk(c, d.id));
    min = req.length; ok = !miss.length;
  }
  if (l.samples) { min = 1; ok = samplesOf(c.s, l.samples).some(x => c.photos.some(p => p.sampleId === x.id)); }
  const fnd = c.findings.filter(f => f.itemId === l.id).sort((a, b) => a.num - b.num);
  let state = 'open';
  if (st.status === 'na') state = st.reason?.trim() ? 'done' : 'warn';
  else if (st.status === 'ok') state = ok ? 'done' : 'warn';
  return { st, n, min, ok, miss, fnd, state };
}
function checkIssues(c) {
  const r = { open: [], noPhoto: [], noReason: [] };
  for (const l of leaves(c.s)) {
    const e = evalItem(c, l);
    if (e.st.status === 'open') r.open.push(l);
    else if (e.st.status === 'ok' && !e.ok) r.noPhoto.push(l);
    else if (e.st.status === 'na' && !e.st.reason?.trim()) r.noReason.push(l);
  }
  const fs = [...c.findings].sort((a, b) => a.num - b.num);
  r.noWO = fs.filter(f => !f.wo?.trim());
  r.noText = fs.filter(f => !f.text?.trim());
  r.count = r.open.length + r.noPhoto.length + r.noReason.length + r.noWO.length + r.noText.length;
  return r;
}
function summary(c) {
  const L = leaves(c.s);
  return { done: L.filter(l => evalItem(c, l).state === 'done').length, total: L.length,
    photos: c.photos.length, findings: c.findings.length, noWO: c.findings.filter(f => !f.wo?.trim()).length };
}
async function touch() {
  const c = cur; if (!c) return;
  c.s.modifiedAt = nowISO(); c.s.summary = summary(c);
  reportReady = null; // Report nach Änderungen neu erzeugen
  if (exportReady?.ready) URL.revokeObjectURL(exportReady.ready.url); exportReady = null;
  await put('sessions', c.s);
}
function revokeThumbs() { for (const u of thumbURLs.values()) URL.revokeObjectURL(u); thumbURLs.clear(); }
async function loadSession(id) {
  if (cur && cur.s.id === id) return cur;
  revokeThumbs(); cur = null; exportReady = null; reportReady = null; rptSel = null; rptOnlyNew = true;
  const s = await get('sessions', id); if (!s) return null;
  const [findings, photos] = await Promise.all([bySession('findings', id), bySession('photos', id)]);
  cur = { s, findings, photos };
  if (!s.closedAt) await syncChecklist(cur);
  return cur;
}
// Offene Physicals übernehmen die aktuelle Prüfliste; abgeschlossene bleiben unverändert.
// Fotos/Findings auf entfallenen Punkten werden umgehängt (Doku-Nr. -> docs, sonst erster Unterpunkt).
async function syncChecklist(c) {
  const s = c.s, next = JSON.stringify(CHECKLIST);
  if (JSON.stringify(s.checklist) === next) return;
  s.checklist = JSON.parse(next);
  const L = leaves(s), ids = new Set(L.map(l => l.id));
  const map = id => {
    if (ids.has(id)) return null;
    const dl = L.find(l => l.docs?.some(d => d.id === id));
    if (dl) return { itemId: dl.id, docId: id };
    const ch = L.find(l => l.id.startsWith(id + '.')) || L.find(l => id.startsWith(l.id + '.'));
    return ch ? { itemId: ch.id } : null;
  };
  const ph = [], fn = [];
  for (const p of c.photos) {
    const m = map(p.itemId);
    if (m) { p.itemId = m.itemId; if (m.docId && !p.findingId) p.docId = m.docId; ph.push(p); }
    else if (p.docId && !L.find(l => l.id === p.itemId)?.docs?.some(d => d.id === p.docId)) { p.docId = null; ph.push(p); }
  }
  for (const f of c.findings) { const m = map(f.itemId); if (m) { f.itemId = m.itemId; fn.push(f); } }
  for (const [k, v] of Object.entries(s.items)) { const m = map(k); if (m && !s.items[m.itemId]) s.items[m.itemId] = v; }
  if (ph.length) await savePhotoMetas(ph);
  if (fn.length) await tx(['findings'], 'readwrite', t => { for (const f of fn) t.objectStore('findings').put(f); });
  await touch();
}
function thumbURL(p) {
  if (!p.thumb) return '';
  let u = thumbURLs.get(p.id);
  if (!u) { u = URL.createObjectURL(new Blob([p.thumb], { type: 'image/jpeg' })); thumbURLs.set(p.id, u); }
  return u;
}

/* Debounced Speichern von Texteingaben */
const dirtyF = new Set(); let sessDirty = false, flushT;
function schedule() { clearTimeout(flushT); flushT = setTimeout(flush, 400); }
async function flush() {
  clearTimeout(flushT);
  const fs = [...dirtyF]; dirtyF.clear(); const sd = sessDirty; sessDirty = false;
  for (const f of fs) await put('findings', f);
  if (cur && (sd || fs.length)) await touch();
}

/* ---------------- Bilder ---------------- */
function drawScaled(img, max) {
  const w = img.naturalWidth, h = img.naturalHeight;
  const k = max ? Math.min(1, max / Math.max(w, h)) : 1;
  const cv = document.createElement('canvas');
  cv.width = Math.round(w * k); cv.height = Math.round(h * k);
  cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
  return cv;
}
const toBlob = (cv, q) => new Promise((res, rej) => cv.toBlob(b => b ? res(b) : rej(new Error('Image conversion failed')), 'image/jpeg', q));
async function processImage(file) {
  const url = URL.createObjectURL(file);
  try {
    const img = new Image(); img.src = url;
    try { await img.decode(); } catch { // nicht dekodierbar (z. B. HEIC am Desktop): Original ohne Vorschau
      return { full: await file.arrayBuffer(), type: file.type || 'image/jpeg', thumb: null, w: 0, h: 0 };
    }
    const q = QUALITY[settings.quality] || QUALITY.high;
    let full, type, w = img.naturalWidth, h = img.naturalHeight;
    if (!q.max || (Math.max(w, h) <= q.max && file.type === 'image/jpeg')) {
      full = await file.arrayBuffer(); type = file.type || 'image/jpeg';
    } else {
      const cv = drawScaled(img, q.max); w = cv.width; h = cv.height;
      full = await (await toBlob(cv, q.q)).arrayBuffer(); type = 'image/jpeg'; cv.width = cv.height = 0;
    }
    const tc = drawScaled(img, 400);
    const thumb = await (await toBlob(tc, 0.72)).arrayBuffer(); tc.width = tc.height = 0;
    return { full, type, thumb, w, h };
  } finally { URL.revokeObjectURL(url); }
}
const LOW_SPACE = 500 * 1024 * 1024; // Warnschwelle freier Speicher
async function storageState() {
  try {
    const est = await navigator.storage?.estimate?.(); if (!est) return null;
    return { usage: est.usage || 0, quota: est.quota || 0, free: Math.max(0, (est.quota || 0) - (est.usage || 0)), pers: await navigator.storage?.persisted?.() };
  } catch { return null; }
}
async function warnLowSpace() {
  const st = await storageState();
  if (st && st.quota && st.free < LOW_SPACE) toast(`Low storage: only ${fmtMB(st.free)} free – export soon`);
}
async function hashFile(file) {
  try { const d = await crypto.subtle.digest('SHA-256', await file.arrayBuffer()); return [...new Uint8Array(d)].map(b => b.toString(16).padStart(2, '0')).join(''); }
  catch { return null; }
}

async function addPhotos(files, ctx) {
  const c = cur; if (!c) return;
  let fid = ctx.fid;
  if (ctx.newFinding) fid = (await createFinding(ctx.item)).id;
  if (files.length > 1) busy(`Saving ${files.length} photos …`);
  const added = [], dups = [];
  const known = new Map(c.photos.filter(p => p.srcHash).map(p => [p.srcHash, p]));
  try {
    for (const file of files) {
      const srcHash = await hashFile(file);
      if (srcHash && known.has(srcHash)) { dups.push(known.get(srcHash)); continue; }
      const r = await processImage(file);
      const meta = { id: uid(), sessionId: c.s.id, itemId: ctx.item, findingId: fid || null, docId: (!fid && ctx.doc) || null, sampleId: (!fid && ctx.sample) || null, thumb: r.thumb,
        type: r.type, w: r.w, h: r.h, size: r.full.byteLength, createdAt: nowISO(), note: '', srcHash };
      await tx(['photos', 'blobs'], 'readwrite', t => {
        t.objectStore('photos').put(meta);
        t.objectStore('blobs').put({ id: meta.id, buf: r.full, type: r.type });
      });
      c.photos.push(meta); added.push(meta); if (srcHash) known.set(srcHash, meta);
    }
  } finally { busy(false); }
  const dupMsg = dups.length ? `${dups.length} duplicate${dups.length > 1 ? 's' : ''} skipped (already assigned to ${[...new Set(dups.map(p => p.itemId))].join(', ')})` : '';
  if (!added.length) { if (ctx.newFinding) await deleteEmptyFinding(fid); render(); toast(dupMsg || 'No photo saved'); return; }
  await touch();
  navigator.storage?.persist?.();
  warnLowSpace();
  if (dupMsg) setTimeout(() => toast(dupMsg), 2500);
  if (ctx.newFinding) { location.hash = `#/s/${c.s.id}/f/${fid}`; return; }
  render();
  const n = c.photos.filter(p => p.itemId === ctx.item).length;
  if (ctx.smEdit) { const sm = c.s.samples.find(x => x.id === ctx.sample); if (sm) return smDetailSheet(sm); }
  toast(`${added.length > 1 ? added.length + ' photos' : 'Photo'} saved · ${ctx.sample ? smNo(c.s.samples.find(x => x.id === ctx.sample) || { num: 0 }) : ctx.doc || ctx.item} (${ctx.sample ? c.photos.filter(p => p.sampleId === ctx.sample).length : ctx.doc ? c.photos.filter(p => p.docId === ctx.doc).length : n})`, 'Undo', () => deletePhotos(added));
}
async function deletePhotos(list) {
  const c = cur; if (!c) return;
  await tx(['photos', 'blobs'], 'readwrite', t => { for (const p of list) { t.objectStore('photos').delete(p.id); t.objectStore('blobs').delete(p.id); t.objectStore('blobs').delete(p.id + '#ann'); } });
  const ids = new Set(list.map(p => p.id));
  c.photos = c.photos.filter(p => !ids.has(p.id));
  for (const id of ids) { const u = thumbURLs.get(id); if (u) { URL.revokeObjectURL(u); thumbURLs.delete(id); } }
  await touch(); render();
}
async function deleteEmptyFinding(fid) {
  const c = cur; if (!fid || c.photos.some(p => p.findingId === fid)) return;
  const f = c.findings.find(x => x.id === fid);
  await tx(['findings'], 'readwrite', t => t.objectStore('findings').delete(fid));
  c.findings = c.findings.filter(x => x.id !== fid);
  if (f && f.num === c.s.findingSeq) c.s.findingSeq--; // keine Lücke in der Nummerierung
  await touch();
}
async function findingFromPhoto(p) {
  const c = cur, nf = await createFinding(p.itemId); p.findingId = nf.id; p.inReport = true;
  await savePhotoMetas([p]); await touch(); closeViewer(); location.hash = `#/s/${c.s.id}/f/${nf.id}`;
}
async function createFinding(itemId) {
  const c = cur;
  c.s.findingSeq = (c.s.findingSeq || 0) + 1;
  const f = { id: uid(), sessionId: c.s.id, num: c.s.findingSeq, itemId, text: '', wo: '', rectified: false, rect: '', createdAt: nowISO() };
  await put('findings', f); c.findings.push(f); await touch();
  return f;
}
async function savePhotoMetas(list) { await tx(['photos'], 'readwrite', t => { for (const p of list) t.objectStore('photos').put(p); }); }

/* ---------------- UI-Bausteine ---------------- */
const app = $('#app');
function topbar(title, sub, back, right = '') {
  const b = back === 'history' ? `<button class="tb-back" data-act="back" aria-label="Back">‹</button>`
    : back ? `<a class="tb-back" href="${back}" aria-label="Back">‹</a>` : '<span class="tb-sp"></span>';
  return `<header class="top">${b}<div class="tb-t"><div class="tb-title">${esc(title)}</div>${sub ? `<div class="tb-sub">${esc(sub)}</div>` : ''}</div>${right || '<span class="tb-sp"></span>'}</header>`;
}
const sessSub = s => [s.msn && 'MSN ' + s.msn, s.type, fmtDay(s.date)].filter(Boolean).join(' · ');
function tabs(c, active) {
  const b = `#/s/${c.s.id}`, iss = checkIssues(c);
  const ps = prepState(c.s);
  return `<nav class="tabs"><a href="${b}/prep" class="${active === 'prep' ? 'on' : ''}">Prep${ps.done < ps.total ? ` <span class="dot"></span>` : ' ✓'}</a><a href="${b}" class="${active === 'list' ? 'on' : ''}">Checklist</a>
  <a href="${b}/findings" class="${active === 'findings' ? 'on' : ''}">Findings${c.findings.length ? ` (${c.findings.length})` : ''}</a>
  <a href="${b}/close" class="${active === 'close' ? 'on' : ''}">Finalize${iss.count ? ` <span class="dot"></span>` : ''}</a></nav>`;
}
function photoGrid(ph, ctx) {
  if (!ph.length) return '<div class="mut sm">No photos yet</div>';
  return `<div class="grid">${ph.map(p => `<button class="ph" data-act="view" data-pid="${p.id}" data-ctx="${esc(ctx)}">${p.thumb ? `<img src="${thumbURL(p)}" alt="" loading="lazy">` : '<span class="noth">Photo</span>'}${p.findingId ? `<span class="ph-f">${fNo(cur.findings.find(f => f.id === p.findingId) || { num: 0 })}</span>` : ''}${p.findingId && inReport(p) ? '<span class="ph-r">PDF</span>' : ''}</button>`).join('')}</div>`;
}
function itemSelect(s, val, field, extra = '') {
  return `<select class="inp" data-field="${field}" ${extra}>${leaves(s).map(l => `<option value="${esc(l.id)}" ${l.id === val ? 'selected' : ''}>${esc(l.id + ' ' + l.title)}</option>`).join('')}</select>`;
}
function stIcon(e) {
  if (e.state === 'done') return e.st.status === 'na' ? ['na', '–'] : ['done', '✓'];
  if (e.state === 'warn') return ['warn', '!'];
  return ['open', ''];
}
function itemRow(c, l, sub) {
  const e = evalItem(c, l), [cls, ic] = stIcon(e);
  return `<a class="row${sub ? ' sub' : ''}" href="#/s/${c.s.id}/i/${l.id}"><span class="st ${cls}">${ic}</span>
  <span class="row-t"><span class="row-id">${esc(l.id)}</span> ${esc(l.title)}</span>
  <span class="row-m">${e.n ? `<span class="chip">📷 ${e.n}</span>` : ''}${e.fnd.length ? `<span class="chip fnd">⚠ ${e.fnd.length}</span>` : ''}</span><span class="chev">›</span></a>`;
}
function progressBox(c) {
  const m = summary(c), pct = Math.round(m.done / m.total * 100);
  return `<div class="card pad"><div class="pb-h"><b>${m.done} / ${m.total} items done</b><span>${pct} %</span></div>
  <div class="pbar"><i style="width:${pct}%"></i></div>
  <div class="mut sm">📷 ${m.photos} photos · ⚠ ${m.findings} Findings${m.noWO ? ` · <span class="bad">${m.noWO} without WO</span>` : ''}${c.s.closedAt ? ` · <span class="ok">closed</span>` : ''}</div></div>`;
}
function findingMini(c, f) {
  return `<a class="fmini" href="#/s/${c.s.id}/f/${f.id}"><b>${fNo(f)}</b><span class="grow">${esc(f.text || '(no description)')}</span>
  <span class="chip ${f.wo ? 'ok' : 'bad'}">${f.wo ? 'WO ' + esc(f.wo) : 'no WO'}</span></a>`;
}

/* ---------------- Views ---------------- */
async function viewHome() {
  const ss = (await getAll('sessions')).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  let h = topbar('ARC Physical', 'Physical Survey Helper', null, `<button class="tb-btn" data-act="settings" aria-label="Settings">⚙︎</button>`);
  h += `<main class="wrap"><button class="btn pri big block" data-act="newSession">+ New Physical</button>`;
  if (!ss.length) h += `<p class="empty">No Physicals yet.</p>`;
  for (const s of ss) {
    const m = s.summary || { done: 0, total: 17, photos: 0, findings: 0, noWO: 0 };
    const pct = m.total ? Math.round(m.done / m.total * 100) : 0;
    const unexp = (m.photos || m.findings) && (!s.exportedAt || s.modifiedAt > s.exportedAt);
    h += `<a class="card sess" href="#/s/${s.id}"><div class="sess-h"><b>${esc(s.reg)}</b><span class="mut">${esc(fmtDay(s.date))}</span></div>
    <div class="mut sm">${esc([s.msn && 'MSN ' + s.msn, s.type, s.location].filter(Boolean).join(' · '))}</div>
    <div class="pbar"><i style="width:${pct}%"></i></div>
    <div class="chips">${(() => { const ps = prepState(s); return ps.done < ps.total ? `<span class="chip">Prep ${ps.done}/${ps.total}</span>` : ''; })()}<span class="chip">${m.done}/${m.total}</span><span class="chip">📷 ${m.photos}</span>
    <span class="chip ${m.findings ? 'fnd' : ''}">⚠ ${m.findings}${m.noWO ? ` · ${m.noWO} without WO` : ''}</span>
    ${s.closedAt ? '<span class="chip ok">closed</span>' : ''}${unexp ? '<span class="chip bad">not exported</span>' : ''}</div></a>`;
  }
  return h + '</main>';
}
function viewSession(c) {
  let h = topbar(c.s.reg, sessSub(c.s), '#/', `<button class="tb-btn" data-act="editSession" aria-label="Edit">✎</button>`);
  h += tabs(c, 'list') + `<main class="wrap">` + progressBox(c);
  const cnt = L => `${L.filter(l => evalItem(c, l).state === 'done').length}/${L.length}`;
  for (const g of c.s.checklist) {
    if (!g.children) { h += `<div class="ghead"><span></span></div><div class="card">${itemRow(c, { ...g, parents: [], group: null })}</div>`; continue; }
    h += `<div class="ghead"><span>${esc(g.id)} ${esc(g.title)}</span><span>${cnt(walk(g.children, [g]))}</span></div><div class="card">`;
    for (const ch of g.children) {
      if (ch.children) {
        const L = walk(ch.children, [g, ch]);
        h += `<div class="subhead"><span>${esc(ch.id)} ${esc(ch.title)}</span><span>${cnt(L)}</span></div>${L.map(l => itemRow(c, l, true)).join('')}`;
      } else h += itemRow(c, { ...ch, parents: [g], group: g });
    }
    h += '</div>';
  }
  return h + '</main>';
}
function viewItem(c, id) {
  const L = leaves(c.s), i = L.findIndex(l => l.id === id);
  if (i < 0) return notFound(c);
  const l = L[i], e = evalItem(c, l), st = e.st, base = `#/s/${c.s.id}`;
  const prev = L[i - 1], next = L[i + 1];
  let h = topbar(`${l.id} ${l.title}`, `${c.s.reg}${l.parents.length ? ' · ' + l.parents[l.parents.length - 1].title : ''}`, base);
  h += `<main class="wrap has-bbar"><div class="card pad"><div class="lbl">Status</div><div class="seg">
  ${[['open', 'Open'], ['ok', 'Checked'], ['na', 'N/A']].map(([v, t]) => `<button data-act="setStatus" data-item="${l.id}" data-v="${v}" class="${st.status === v ? 'on ' + v : ''}">${t}</button>`).join('')}</div>
  ${st.status === 'na' ? `<div class="lbl">N/A reason</div><input class="inp" data-field="naReason" data-id="${l.id}" value="${esc(st.reason)}" placeholder="Required">` : ''}
  ${e.state === 'warn' ? `<div class="hint">${st.status === 'ok' ? (l.docs ? `Missing documents: ${e.miss.map(d => d.name).join(', ')}` : l.samples ? 'At least 1 sample with photo required' : `Required photo missing (${e.n} / ${e.min})`) : 'N/A reason missing'}</div>` : ''}</div>`;
  // Hinweise des Prüfpunkts, sonst vom nächsten Elternknoten (z. B. 5.3 -> 5.3.1/5.3.2/5.3.3)
  const hi = [l, ...[...(l.parents || [])].reverse()].map(n => HINTS[n.id]).find(Boolean) || [];
  const g = GEAR_ITEMS[l.id], fam = gearFam(c.s.type), fams = g ? (fam ? [fam] : Object.keys(WHEELS)) : [];
  const wh = fams.map(f => `<div class="wh">${wheelSVG(f, g)}<div class="sm">${esc(wheelText(f, g))}</div></div>`).join('');
  if (hi.length || wh) h += `<details class="card pad hints"><summary class="lbl">What to look for</summary>${wh}${hi.length ? `<ul>${hi.map(t => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}</details>`;
  const supK = l.samples || (l.id === SAMPLE_KINDS.eel.item ? 'eel' : null);
  if (supK) h += `<div class="card pad">${supportBox(c, supK)}</div>`;
  const ph = c.photos.filter(p => p.itemId === l.id).sort(byCreated);
  if (l.docs) {
    for (const d of l.docs) {
      const dp = ph.filter(p => p.docId === d.id);
      h += `<div class="card pad"><div class="lbl">${esc(d.id)} ${esc(d.name)}${d.optional ? ` <span class="mut">(${d.optional === true ? 'optional' : esc(d.optional)})</span>` : ''} <span class="mut">${dp.length ? dp.length + ' photo(s)' : ''}</span></div>${photoGrid(dp, 'd:' + d.id)}
      <button class="btn" data-act="cam" data-item="${l.id}" data-doc="${d.id}">📷 Photo</button>
      <button class="link" data-act="library" data-item="${l.id}" data-doc="${d.id}">From library</button></div>`;
      if (l.id === SAMPLE_KINDS.eel.item && EEL_AREAS.some(([v]) => v === d.id)) {
        for (const sm of samplesOf(c.s, 'eel').filter(x => (x.area || '4.1.1') === d.id)) {
          const sp = c.photos.filter(p => p.sampleId === sm.id);
          h += `<div class="card pad pre-sm"><div class="sm-h"><b>${smNo(sm)}</b>${sm.pre ? '<span class="pre-b">PRE</span>' : ''}<span class="mut grow">EEL sample</span><button class="link bad" data-act="smDel" data-sid="${sm.id}">Delete</button></div>
          ${smFields(sm, [])}${photoGrid(sp, 'sm:' + sm.id)}
          <button class="btn" data-act="cam" data-item="${l.id}" data-sample="${sm.id}">📷 Photo</button>
          <button class="link" data-act="library" data-item="${l.id}" data-sample="${sm.id}">From library</button></div>`;
        }
        h += `<button class="btn block pre-add" data-act="smPre" data-kind="eel" data-area="${d.id}">＋ EEL sample (${d.id})</button>`;
      }
    }
    const rest = ph.filter(p => !p.docId && !p.findingId && !p.sampleId);
    h += otherPhotos(rest, l.id);
  } else if (l.samples) {
    const list = samplesOf(c.s, l.samples), sides = lopaSides(c.s.type);
    if (!list.length) h += '<div class="card pad"><div class="mut sm">No samples yet. Use „＋ Sample“ in any checklist item, or add one here.</div></div>';
    for (const sm of list) {
      const sp = ph.filter(p => p.sampleId === sm.id);
      h += `<div class="card pad"><div class="sm-h"><b>${smNo(sm)}</b>${sm.pre ? '<span class="pre-b">PRE</span>' : ''}<span class="mut grow">${esc(smOrigin(c.s, sm))}</span><button class="link bad" data-act="smDel" data-sid="${sm.id}">Delete</button></div>
      ${smFields(sm, sides)}${photoGrid(sp, 'sm:' + sm.id)}
      <button class="btn" data-act="cam" data-item="${l.id}" data-sample="${sm.id}">📷 Photo</button>
      <button class="link" data-act="library" data-item="${l.id}" data-sample="${sm.id}">From library</button></div>`;
    }
    const rest = ph.filter(p => !p.sampleId && !p.findingId);
    h += otherPhotos(rest, l.id);
    h += `<button class="btn block" data-act="smNew" data-origin="${l.id}" data-kind="${l.samples}">＋ New ${SAMPLE_KINDS[l.samples].label} sample</button>`;
  } else h += `<div class="card pad"><div class="lbl">Photos <span class="mut">${e.n}${e.min ? ` / min. ${e.min}` : ''}</span></div>${photoGrid(ph, 'item:' + l.id)}
  <button class="link" data-act="library" data-item="${l.id}">Add from library</button></div>`;
  const here = (c.s.samples || []).filter(x => x.origin === l.id && !l.samples).sort((a, b) => a.kind.localeCompare(b.kind) || a.num - b.num);
  if (here.length) h += `<div class="card pad"><div class="lbl">Samples taken here</div>${here.map(x => `<a class="iss-i" href="#/s/${c.s.id}/i/${SAMPLE_KINDS[x.kind].item}">${smNo(x)} · ${esc(SAMPLE_KINDS[x.kind].label)}${x.pn ? ' · P/N ' + esc(x.pn) : ''}${x.row ? ' · Row ' + esc(x.row) + ' ' + esc(x.side) : ''} · 📷 ${c.photos.filter(p => p.sampleId === x.id).length} ›</a>`).join('')}</div>`;
  h += `<div class="card pad"><div class="lbl">Findings</div>${e.fnd.length ? e.fnd.map(f => findingMini(c, f)).join('') : '<div class="mut sm">None</div>'}
  <button class="link" data-act="libFinding" data-item="${l.id}">New finding from library</button>
  <button class="link" data-act="newFindingNoPhoto" data-item="${l.id}">Create finding without photo</button></div>`;
  h += `<div class="card pad"><div class="lbl">Note</div><textarea class="inp" rows="2" data-field="itemNote" data-id="${l.id}" placeholder="optional">${esc(st.note)}</textarea></div>`;
  h += `<div class="nav2">${prev ? `<a class="btn" href="${base}/i/${prev.id}">‹ ${esc(prev.id)}</a>` : '<span></span>'}
  ${next ? `<a class="btn" href="${base}/i/${next.id}">${esc(next.id)} ›</a>` : `<a class="btn" href="${base}/close">Abschluss ›</a>`}</div></main>`;
  h += `<div class="bbar"><button class="btn pri big grow" data-act="cam" data-item="${l.id}">📷 Photo</button>
  ${l.samples || !/^[45]\./.test(l.id) ? '' : `<button class="btn big smbtn" data-act="smNew" data-origin="${l.id}">＋ Sample</button>`}
  <button class="btn big fndbtn" data-act="camFinding" data-item="${l.id}">⚠ Finding</button></div>`;
  return h;
}
// Allgemeine Fotos eines Prüfpunkts mit Dokumenten/Samples – immer mit Bibliotheks-Import (wie 📷 in der Bottom-Bar)
const otherPhotos = (rest, id) => `<div class="card pad"><div class="lbl">Other photos <span class="mut">${rest.length || ''}</span></div>${rest.length ? photoGrid(rest, 'item:' + id) : ''}
  <button class="link" data-act="library" data-item="${id}">Add from library</button></div>`;
function viewFinding(c, fid) {
  const f = c.findings.find(x => x.id === fid);
  if (!f) return notFound(c);
  const l = leafById(c.s, f.itemId), ph = c.photos.filter(p => p.findingId === f.id).sort(byCreated);
  let h = topbar(`Finding ${fNo(f)}`, l ? `${l.id} ${l.title}` : '', 'history');
  h += `<main class="wrap has-bbar"><div class="card pad"><div class="lbl">Description</div>
  <textarea class="inp" rows="3" data-field="fText" data-fid="${f.id}" placeholder="Short description (dictate via keyboard mic)">${esc(f.text)}</textarea>
  <button class="btn block bld-btn" data-act="builder" data-fid="${f.id}">🧩 Finding builder</button></div>`;
  h += `<div class="card pad"><div class="lbl">Photos <span class="mut">${ph.length}</span></div>${photoGrid(ph, 'f:' + f.id)}
  ${ph.length > 1 ? '<div class="mut sm">Photos marked PDF go into the finding report – tap a photo to change.</div>' : ''}
  <button class="link" data-act="library" data-item="${f.itemId}" data-fid="${f.id}">Add from library</button></div>`;
  h += `<div class="card pad"><div class="lbl">Work Order</div>
  <input class="inp" data-field="fWO" data-fid="${f.id}" value="${esc(f.wo)}" placeholder="WO number" autocapitalize="characters" autocomplete="off" autocorrect="off" spellcheck="false">
  <label class="chk"><input type="checkbox" data-field="fRectified" data-fid="${f.id}" ${f.rectified ? 'checked' : ''}> Rectified</label>
  ${f.rectified ? `<textarea class="inp" rows="2" data-field="fRect" data-fid="${f.id}" placeholder="Rectification (optional)">${esc(f.rect)}</textarea>` : ''}</div>`;
  h += `<div class="card pad"><div class="lbl">Checklist item</div>${itemSelect(c.s, f.itemId, 'fItem', `data-fid="${f.id}"`)}
  <div class="mut sm" style="margin-top:8px">Created ${fmtDT(f.createdAt)}</div></div>
  <button class="btn danger block" data-act="delFinding" data-fid="${f.id}">Delete finding</button></main>`;
  h += `<div class="bbar"><button class="btn pri big grow" data-act="cam" data-item="${f.itemId}" data-fid="${f.id}">📷 Photo for finding</button></div>`;
  return h;
}
/* ---------------- Finding-Baukasten ----------------
   Bausteine antippen -> englischer Satz, der in die Beschreibung übernommen wird.
   Bauteil-Listen je Prüfpunkt (Präfix-Match: '5.3.1' -> '5.3.1', '5.3', '5'); einfach erweitern. */
const B_COMP = {
  '1': ['Registration marking', 'National flag', 'Lease plate', 'Owner plate', 'Manufacturer plate', 'Placard'],
  '4.1': ['Fire extinguisher', 'PBE', 'Portable oxygen bottle', 'First aid kit', 'Emergency medical kit', 'Life vest', 'Flashlight', 'Megaphone', 'Crash axe', 'ELT', 'Escape slide', 'Escape rope', 'Bracket', 'Safety pin / seal', 'Placard'],
  '4.2': ['Windshield', 'Side window', 'Captain seat', 'F/O seat', 'Observer seat', 'Seat harness', 'Sun visor', 'Panel', 'Switch', 'Display', 'Oxygen mask', 'Flashlight', 'Escape rope', 'Floor covering', 'Lighting', 'Placard'],
  '4.3': ['Passenger seat', 'Seat belt', 'Tray table', 'Armrest', 'Seat cushion', 'PSU', 'Overhead bin', 'Attendant seat', 'Lavatory', 'Galley', 'Carpet', 'Floor covering', 'Sidewall panel', 'Ceiling panel', 'Window shade', 'Exit sign', 'Floor path marking', 'Smoke detector', 'Lighting', 'Placard'],
  '5.1': ['Fuselage skin', 'Radome', 'Wing skin', 'Leading edge', 'Slat', 'Flap', 'Flap track fairing', 'Aileron', 'Spoiler', 'Wing tip / Sharklet', 'Horizontal stabilizer', 'Elevator', 'Vertical stabilizer', 'Rudder', 'Belly fairing', 'Antenna', 'Static discharger', 'Pitot probe', 'Static port', 'AOA sensor', 'Window', 'Navigation light', 'Beacon light', 'Logo light', 'Fastener', 'Repair / doubler', 'Marking', 'Placard'],
  '5.3': ['Inlet cowl', 'Inlet lip', 'Acoustic liner', 'Spinner', 'Fan blade', 'Fan cowl', 'Fan cowl latch', 'Thrust reverser cowl', 'Thrust reverser latch', 'Exhaust nozzle', 'Exhaust plug', 'Pylon', 'Pylon fairing', 'Drain mast', 'Access panel', 'Placard'],
  '5.3.3': ['APU access door', 'APU air intake', 'APU intake flap', 'APU exhaust', 'APU compartment', 'Drain mast', 'Access panel', 'Placard'],
  '5.4': ['Tire', 'Wheel', 'Brake', 'Brake wear indicator pin', 'Axle', 'Shock absorber', 'Sliding tube (chrome)', 'Torque link', 'Side brace', 'Drag brace', 'Retraction actuator', 'Steering', 'Gear door', 'Hydraulic line', 'Wiring harness', 'Proximity sensor', 'Taxi / landing light', 'Placard'],
  '5.5': ['Passenger door', 'Emergency exit', 'Overwing exit', 'Cargo door', 'Service door', 'Access panel', 'Door seal', 'Door handle', 'Latch', 'Hinge', 'Fastener', 'Refuel panel', 'Placard'],
  '5.6': ['Cargo door', 'Cargo liner', 'Floor panel', 'Ceiling panel', 'Sidewall panel', 'Cargo net', 'Door net', 'Roller', 'Ball mat', 'PDU', 'Restraint lock', 'Decompression panel', 'Smoke detector', 'Lighting', 'Placard'],
  '5.7': ['Equipment rack', 'LRU', 'Connector', 'Wiring harness', 'Bonding strap', 'Cooling duct', 'Fan', 'Access door', 'Placard'],
  '*': ['Panel', 'Fastener', 'Bracket', 'Seal', 'Hose', 'Line', 'Wiring', 'Light', 'Marking', 'Placard'],
};
B_COMP['5.2'] = B_COMP['5.1'];
// Befund: s = Oberflächenschaden ("Dent on X"), c = Zustand des Bauteils ("X missing"), l = Leck ("Hydraulic leak at X")
const B_DEF = [['Dent', 's'], ['Scratch', 's'], ['Crack', 's'], ['Corrosion', 's'], ['Paint damage', 's'], ['Chafing', 's'], ['Erosion', 's'], ['Nick', 's'], ['Gouge', 's'],
  ['Delamination', 's'], ['Deformation', 's'], ['Burn mark', 's'], ['Contamination', 's'],
  ['Hydraulic leak', 'l'], ['Oil leak', 'l'], ['Fuel leak', 'l'],
  ['missing', 'c'], ['loose', 'c'], ['broken', 'c'], ['damaged', 'c'], ['worn', 'c'], ['torn', 'c'], ['inoperative', 'c'], ['illegible', 'c'], ['expired', 'c'], ['not secured', 'c']];
// Detailteil am Bauteil (z. B. Rivets loose on exhaust nozzle); '-' = nicht zählbar
const B_PART = ['Rivet', 'Fastener', 'Screw', 'Bolt', 'Nut', 'Latch', 'Hinge', 'Seal', 'Bracket', 'Clamp', 'Bonding strap', 'Placard', 'Sealant-'];
const B_SIDE = ['LH', 'RH', 'Center'], B_AREA = ['FWD', 'Mid', 'AFT', 'Upper', 'Lower', 'Inboard', 'Outboard'];
let bld = null;
function bComps(itemId) { for (let k = itemId; k; k = k.includes('.') ? k.slice(0, k.lastIndexOf('.')) : '') if (B_COMP[k]) return B_COMP[k]; return B_COMP['*']; }
function bText(b) {
  const comp = (b.compOwn || b.comp || '').trim(); if (!comp && !b.def && !b.part && !b.partOwn.trim()) return '';
  const side = b.side && !/^(LH|RH)\b/.test(comp) ? b.side + ' ' : '';
  const lc = comp.split(' ').map(w => /^[A-Z0-9/&]{2,}$|^[A-Z]\/[A-Z]/.test(w) ? w : w.toLowerCase()).join(' '); // Abkürzungen (PSU, APU) bleiben groß
  const cs = side + (lc || (b.wheel ? 'wheel' : 'component')) + (b.wheel ? ' #' + b.wheel : ''), d = B_DEF.find(x => x[0] === b.def);
  // Detailteil: Anzahl wandert in den Teilnamen ("3 rivets"), ohne Anzahl "rivet(s)"
  const pRaw = (b.partOwn.trim() || b.part).replace(/-$/, ''), unc = !b.partOwn.trim() && b.part.endsWith('-'), q = b.qty.trim();
  const pl = w => /(s|sh|ch|x)$/.test(w) ? w + 'es' : w + 's', pw = pRaw.toLowerCase();
  const pt = !pRaw ? '' : unc || b.partOwn.trim() ? (q ? `${q} EA ${pw}` : pw) : q === '1' ? `1 EA ${pw}` : q ? `${q} EA ${pl(pw)}` : `${pw}(s)`;
  const UNC = /^(Corrosion|Paint damage|Chafing|Erosion|Delamination|Deformation|Contamination)$/; // nicht zählbar -> Menge ans Ende
  let t;
  if (pt) t = !d ? `${pt} on ${cs}:` : d[1] === 'c' ? `${pt} ${d[0]} on ${cs}` : d[1] === 'l' ? `${d[0]} at ${pt} of ${cs}` : `${d[0]} on ${pt} of ${cs}`;
  else if (q && q !== '1' && d && !UNC.test(d[0])) { // Menge vorn: "2 EA dents on radome", "2 EA placards missing"
    const n = q === '1' ? x => x : x => x.replace(/^(.*?)(\S+)(\s#\d+)?$/, (m, a, w, h) => a + pl(w) + (h || ''));
    t = d[1] === 'c' ? `${q} EA ${n(cs)} ${d[0]}` : `${q} EA ${n(d[0].toLowerCase())} ${d[1] === 'l' ? 'at' : 'on'} ${cs}`;
  }
  else t = !d ? cs + ':' : d[1] === 'c' ? `${cs} ${d[0]}` : d[1] === 'l' ? `${d[0]} at ${cs}` : `${d[0]} on ${cs}`;
  const area = B_AREA.filter(a => b.area.has(a)).map(a => /^(FWD|AFT)$/.test(a) ? a : a.toLowerCase()).join(' ');
  const parts = [];
  if (area) parts.push(area + ' area');
  if (b.clock) parts.push(`at ${b.clock} o'clock position`);
  if (b.loc.trim()) parts.push(b.loc.trim());
  const dim = [b.l, b.w].filter(x => x.trim()).join(' x ');
  if (dim) parts.push(`approx. ${dim} mm`);
  if (b.dp.trim()) parts.push(`depth approx. ${b.dp.trim()} mm`);
  if (!pt && q && q !== '1' && (!d || UNC.test(d[0]))) parts.push(`${q} EA`);
  t = [t.replace(/^\w/, m => m.toUpperCase()), ...parts].join(', ');
  return t.endsWith(':') ? t : t + '.';
}
function openBuilder(c, fid) {
  const f = c.findings.find(x => x.id === fid); if (!f) return;
  bld = { fid, comp: '', compOwn: '', part: '', partOwn: '', side: '', area: new Set(), clock: '', wheel: '', def: '', loc: '', l: '', w: '', dp: '', qty: '' };
  const it = f.itemId, chips = (g, arr, lbl = x => x) => `<div class="bchips" data-g="${g}">${arr.map(v => `<button class="bchip" data-act="bChip" data-g="${g}" data-v="${esc(v)}">${esc(lbl(v))}</button>`).join('')}</div>`;
  const fam = gearFam(c.s.type), gk = Object.keys(GEAR_ITEMS).find(k => it === k);
  const wheels = gk && fam ? (GEAR_ITEMS[gk] === 'nlg' ? WHEELS[fam].nlg : WHEELS[fam][GEAR_ITEMS[gk]].flat()) : [];
  const eng = /^5\.3/.test(it);
  let h = `<h2>Finding builder</h2><div class="bprev" id="bPrev"><span class="mut">Tap component and finding …</span></div>
  <div class="lbl">Component</div>${chips('comp', bComps(it))}<input class="inp" data-b="compOwn" placeholder="… or type component" style="margin-top:6px">
  <div class="lbl">Detail part <span class="mut">(optional, e.g. rivets on the component)</span></div>${chips('part', B_PART, v => v.replace(/-$/, ''))}<input class="inp" data-b="partOwn" placeholder="… or type detail part" style="margin-top:6px">
  <div class="lbl">Finding</div>${chips('def', B_DEF.map(x => x[0]), v => v.replace(/^\w/, m => m.toUpperCase()))}
  <div class="lbl">Side</div>${chips('side', B_SIDE)}
  <div class="lbl">Area</div>${chips('area', B_AREA)}`;
  if (wheels.length) h += `<div class="lbl">Wheel / tire # <span class="mut">(${esc(WHEELS[fam].label)})</span></div>${chips('wheel', wheels.map(String))}`;
  if (eng) h += `<div class="lbl">Clock position</div>${chips('clock', ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'])}`;
  h += `<div class="lbl">Location detail</div><input class="inp" data-b="loc" placeholder="e.g. 3rd fastener row, near access panel / STA / frame">
  <div class="lbl">Size (mm) · quantity</div><div class="bsize"><input class="inp" data-b="l" inputmode="decimal" placeholder="length"><input class="inp" data-b="w" inputmode="decimal" placeholder="width"><input class="inp" data-b="dp" inputmode="decimal" placeholder="depth"><input class="inp" data-b="qty" inputmode="numeric" placeholder="qty"></div>
  <div class="bact"><button class="btn" data-act="sheetClose">Cancel</button><button class="btn pri grow" data-act="bInsert" data-fid="${fid}">${f.text?.trim() ? 'Add to description' : 'Use as description'}</button></div>`;
  openSheet(h);
}
function bUpdate() { const t = bText(bld), el = $('#bPrev'); if (el) el.innerHTML = t ? esc(t) : '<span class="mut">Tap component and finding …</span>'; }
/* Support-Dokumente (z. B. LOPA-PDF aus OneDrive) je Sample-Art: nur zum Nachschlagen, nicht im Export. */
function supportBox(c, kind) {
  const list = (c.s.support || []).filter(d => d.kind === kind);
  return `<div class="sup"><div class="lbl">Support documents <span class="mut">(${esc(SAMPLE_KINDS[kind].label)}, not exported)</span></div>${list.map(d =>
    `<div class="sup-r"><button class="link grow" data-act="supOpen" data-id="${d.id}">${/pdf/.test(d.type) ? '📄' : '🖼️'} ${esc(d.name)}</button><span class="mut sm">${fmtMB(d.size)}</span><button class="link bad" data-act="supDel" data-id="${d.id}">Delete</button></div>`).join('')}
  <button class="link" data-act="supAdd" data-kind="${kind}">＋ Add document (PDF / image)</button></div>`;
}
async function addSupport(files, kind) {
  const s = cur.s; s.support ||= [];
  for (const f of files) {
    const id = uid(), buf = await f.arrayBuffer();
    await put('blobs', { id: 'sup:' + id, buf });
    s.support.push({ id, kind, name: f.name, type: f.type || 'application/pdf', size: f.size, createdAt: nowISO() });
  }
  await touch(); render(); warnLowSpace();
}
async function openSupport(id) {
  const d = (cur.s.support || []).find(x => x.id === id), b = d && await get('blobs', 'sup:' + id);
  if (!b) { toast('Document not found'); return; }
  const u = URL.createObjectURL(new Blob([b.buf], { type: d.type })), a = document.createElement('a');
  a.href = u; a.target = '_blank'; a.rel = 'noopener'; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(u), 300000);
}
async function deleteSupport(id) {
  const s = cur.s; s.support = (s.support || []).filter(x => x.id !== id);
  await tx(['blobs'], 'readwrite', t => t.objectStore('blobs').delete('sup:' + id));
  await touch(); render();
}
function viewPrep(c) {
  const s = c.s, d = s.prep || {}, ps = prepState(s);
  let h = topbar(s.reg, sessSub(s), '#/') + tabs(c, 'prep') + '<main class="wrap">';
  h += `<div class="card pad"><div class="pb-h"><b>Preparation ${ps.done} / ${ps.total}</b><span class="mut sm">physical date ${esc(fmtDay(s.date))}</span></div>`;
  for (const x of PREP) {
    h += `<label class="chk prep"><input type="checkbox" data-field="prep" data-id="${x.id}" ${d[x.id] ? 'checked' : ''}> <span>${esc(x.text)}${x.optional ? ' <span class="mut">(optional)</span>' : ''}</span></label>`;
    if (!x.kind || !d[x.id]) continue;
    const k = SAMPLE_KINDS[x.kind], list = samplesOf(s, x.kind).filter(sm => sm.pre), nd = (s.support || []).filter(u => u.kind === x.kind).length;
    h += `<details class="pre-blk" data-pk="${x.id}" ${prepOpen.has(x.id) ? 'open' : ''}><summary>${list.length} sample${list.length === 1 ? '' : 's'}${nd ? ` · ${nd} document${nd === 1 ? '' : 's'}` : ''}</summary>`;
    for (const sm of list) h += `<div class="pre-sm"><div class="sm-h"><b>${smNo(sm)}</b><span class="mut grow">📷 ${c.photos.filter(p => p.sampleId === sm.id).length}</span><button class="link bad" data-act="smDel" data-sid="${sm.id}">Delete</button></div>${smFields(sm, lopaSides(s.type))}</div>`;
    h += `<button class="btn block pre-add" data-act="smPre" data-kind="${x.kind}">＋ Add ${esc(k.label)} sample → ${k.item}</button>` + supportBox(c, x.kind) + '</details>';
  }
  h += `<label class="lbl" style="margin-top:14px;display:block">Notes</label><textarea class="inp" rows="3" data-field="prepNote" placeholder="e.g. pre-selected samples, open questions">${esc(s.prepNote || '')}</textarea></div>`;
  return h + '</main>';
}
function reportOptions(c) {
  const sent = c.findings.filter(f => f.sentAt).length, base = rptBase(c), { fs, label } = rptScope(c);
  const ids = [...new Set(base.map(f => f.itemId))], L = leaves(c.s).filter(l => ids.includes(l.id));
  const groups = []; for (const l of L) { const g = l.group ? l.group.id : l.id; let G = groups.find(x => x.id === g); if (!G) groups.push(G = { id: g, title: l.group ? l.group.title : l.title, ls: [] }); G.ls.push(l); }
  const on = id => !rptSel || rptSel.has(id), n = id => base.filter(f => f.itemId === id).length;
  let h = `<div class="card pad rpt"><b>Finding report</b>
    <div class="filters" style="margin:8px 0"><button class="chip-btn ${rptOnlyNew ? 'on' : ''}" data-act="rptNew" data-v="1">Only new ${c.findings.length - sent}</button><button class="chip-btn ${rptOnlyNew ? '' : 'on'}" data-act="rptNew" data-v="0">All ${c.findings.length}</button></div>
    ${sent ? `<div class="mut" style="font-size:13px">${sent} finding${sent === 1 ? '' : 's'} already shared. <button class="link" data-act="rptResetSent">Reset</button></div>` : ''}`;
  if (groups.length) {
    h += `<details class="rpt-sel" ${rptSel ? 'open' : ''}><summary>Items: ${rptSel ? 'selection' : 'all'}</summary>`;
    for (const G of groups) {
      const gOn = G.ls.every(l => on(l.id));
      h += `<label class="chk rg"><input type="checkbox" data-act="rptGrp" data-v="${esc(G.id)}" ${gOn ? 'checked' : ''}> ${esc(G.id)} ${esc(G.title)}</label>`;
      if (!(G.ls.length === 1 && G.ls[0].id === G.id)) for (const l of G.ls) h += `<label class="chk ri"><input type="checkbox" data-act="rptItem" data-v="${esc(l.id)}" ${on(l.id) ? 'checked' : ''}> ${esc(l.id)} ${esc(l.title)} <span class="mut">(${n(l.id)})</span></label>`;
    }
    h += `${rptSel ? '<button class="link" data-act="rptAll">Select all</button>' : ''}</details>`;
  }
  h += fs.length ? `<button class="btn pri block" data-act="buildReport" style="margin-top:10px">📄 Create finding report (${fs.length})${label ? ' · ' + esc(label.split(' - ')[0]) : ''}</button>`
    : '<p class="empty">No findings in this selection.</p>';
  return h + '</div>';
}
function viewFindings(c) {
  let h = topbar(c.s.reg, sessSub(c.s), '#/') + tabs(c, 'findings') + '<main class="wrap">';
  const all = [...c.findings].sort((a, b) => a.num - b.num);
  const flt = { all: () => true, nowo: f => !f.wo?.trim(), wo: f => f.wo?.trim() && !f.rectified, rect: f => f.rectified };
  const lbl = { all: 'All', nowo: 'No WO', wo: 'WO open', rect: 'Rectified' };
  h += `<div class="filters">${Object.keys(flt).map(k => `<button class="chip-btn ${fFilter === k ? 'on' : ''}" data-act="fFilter" data-v="${k}">${lbl[k]} ${all.filter(flt[k]).length}</button>`).join('')}</div>`;
  if (all.length) {
    h += reportReady && reportReady.sid === c.s.id
      ? `<div class="card pad"><div class="okbox">Report ready: ${esc(reportReady.name)} (${fmtMB(reportReady.blob.size)}, ${reportReady.fids.length} finding${reportReady.fids.length === 1 ? '' : 's'})</div>
        <button class="btn pri block" data-act="shareReport">Share / Save to Files</button><button class="btn block" data-act="openReport">Open</button>
        <button class="link" data-act="buildReport">Regenerate</button> <button class="link" data-act="rptDiscard">Change selection</button></div>`
      : reportOptions(c);
  }
  const list = all.filter(flt[fFilter] || flt.all);
  if (!list.length) h += '<p class="empty">No findings in this view.</p>';
  for (const f of list) {
    const l = leafById(c.s, f.itemId), ph = c.photos.filter(p => p.findingId === f.id).sort(byCreated);
    h += `<div class="card fcard"><a class="fc-h" href="#/s/${c.s.id}/f/${f.id}"><b>${fNo(f)}</b><span class="mut grow">${esc(l ? l.id + ' ' + l.title : f.itemId)}</span>${f.sentAt ? `<span class="sent" title="Shared ${esc(fmtDT(f.sentAt))}">sent</span>` : ''}<span class="chev">›</span></a>
    ${ph.length ? `<div class="fc-ph">${ph.slice(0, 3).map(p => `<button class="ph" data-act="view" data-pid="${p.id}" data-ctx="f:${f.id}">${p.thumb ? `<img src="${thumbURL(p)}" alt="">` : '<span class="noth">Photo</span>'}</button>`).join('')}</div>` : ''}
    <div class="fc-t">${esc(f.text || '(no description)')}</div>
    <div class="fc-wo"><input class="inp" data-field="fWO" data-fid="${f.id}" value="${esc(f.wo)}" placeholder="Enter WO number" autocapitalize="characters" autocomplete="off" autocorrect="off" spellcheck="false">
    ${f.rectified ? '<span class="chip ok">rectified</span>' : ''}</div></div>`;
  }
  return h + '</main>';
}
function viewClose(c) {
  const s = c.s, iss = checkIssues(c), b = `#/s/${s.id}`;
  let h = topbar(s.reg, sessSub(s), '#/') + tabs(c, 'close') + '<main class="wrap">';
  const sec = (title, arr, link) => arr.length ? `<div class="iss"><div class="iss-h">${title} <span class="chip bad">${arr.length}</span></div>${arr.map(link).join('')}</div>` : '';
  const li = l => `<a class="iss-i" href="${b}/i/${l.id}">${esc(l.id)} ${esc(l.title)} ›</a>`;
  const lf = f => `<a class="iss-i" href="${b}/f/${f.id}">${fNo(f)} · ${esc(f.itemId)} ${esc((f.text || '').slice(0, 40))} ›</a>`;
  h += `<div class="card pad"><div class="lbl">Completeness check</div>`;
  h += iss.count ? sec('Items open', iss.open, li) + sec('Required photo missing', iss.noPhoto, li) + sec('N/A without reason', iss.noReason, li)
    + sec('Findings without WO number', iss.noWO, lf) + sec('Findings without description', iss.noText, lf)
    : `<div class="okbox">✓ All items assessed, required photos present, all findings with WO.</div>`;
  h += '</div>';
  if (!s.closedAt) {
    h += `<div class="card pad"><div class="lbl">Close Physical</div>
    ${iss.count ? `<textarea class="inp" rows="2" data-field="closeReason" placeholder="Reason for closing with open items (required)">${esc(s.closeReason || '')}</textarea>` : ''}
    <button class="btn pri block" data-act="closeSession">Close Physical</button></div>`;
  } else {
    h += `<div class="card pad"><div class="okbox">Closed ${fmtDT(s.closedAt)}</div>${s.closeReason ? `<div class="sm">Reason: ${esc(s.closeReason)}</div>` : ''}
    <div class="mut sm">WO numbers and rectifications can still be added.</div>
    <button class="btn block" data-act="reopen">Reopen</button></div>`;
  }
  const size = c.photos.reduce((a, p) => a + (p.size || 0), 0);
  const exp = s.exportedAt && s.modifiedAt <= s.exportedAt;
  h += `<div class="card pad"><div class="lbl">Export (ZIP)</div>
  <div class="sm">${c.photos.length} photos · approx. ${fmtMB(size)} · folder structure per checklist item, findings folder, Findings + Samples tables, inspection report</div>
  <div class="sm ${exp ? 'ok' : 'bad'}">${s.exportedAt ? (exp ? 'Exported ' + fmtDT(s.exportedAt) : 'Changed since last export') : 'Not exported yet'}</div>`;
  const X = exportReady && exportReady.sid === s.id ? exportReady : null;
  const plan = X || planExport(c);
  if (plan.parts.length > 1) h += `<div class="hint">Large export – split into ${plan.parts.length} ZIP parts (max. ${fmtMB(PART_MAX())} each). Unzip all parts into the same folder.</div>`;
  if (plan.parts.length === 1) {
    h += X?.ready ? `<div class="okbox">ZIP ready: ${esc(X.ready.name)} (${fmtMB(X.ready.blob.size)})</div>
      <button class="btn pri block" data-act="shareZip">Share / Save to Files</button><button class="btn block" data-act="downloadZip">Download</button>`
      : `<button class="btn pri block" data-act="buildZip" data-idx="0">Create ZIP</button>`;
  } else for (const pt of plan.parts) {
    const rdy = X?.ready?.idx === pt.idx, done = X?.done.has(pt.idx);
    h += `<div class="part"><div class="sm"><b>Part ${pt.idx + 1}/${plan.parts.length}</b> · ${pt.entries.length} files · approx. ${fmtMB(pt.size)}${pt.idx === 0 ? ' · incl. report, CSV, protocol' : ''} ${done ? '<span class="ok">✓ saved</span>' : ''}</div>
    ${rdy ? `<button class="btn pri block" data-act="shareZip">Share / Save part ${pt.idx + 1}</button><button class="btn block" data-act="downloadZip">Download part ${pt.idx + 1}</button>`
      : `<button class="btn ${done ? '' : 'pri'} block" data-act="buildZip" data-idx="${pt.idx}">${done ? 'Create again' : 'Create'} part ${pt.idx + 1}</button>`}</div>`;
  }
  h += `</div><div class="card pad"><div class="lbl">Clean up device</div>
  ${s.closedAt && c.photos.length ? `<div class="mut sm">Delete only the photos (approx. ${fmtMB(size)}) to free up space. Checklist, findings, WO numbers and notes are kept; a later export contains no photos.</div>
  <button class="btn block" data-act="delPhotos">Delete photos only</button>` : ''}
  <div class="mut sm">Permanently deletes this Physical incl. all photos from the app.</div>
  <button class="btn danger block" data-act="delSession">Delete Physical from device</button></div></main>`;
  return h;
}
function notFound(c) { return topbar('Not found', '', c ? `#/s/${c.s.id}` : '#/') + '<main class="wrap"><p class="empty">Entry does not exist (anymore).</p></main>'; }

/* ---------------- Router ---------------- */
function parseRoute() {
  const p = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean).map(decodeURIComponent);
  if (p[0] !== 's' || !p[1]) return { view: 'home' };
  const r = { sid: p[1], view: 'list' };
  if (p[2] === 'prep') r.view = 'prep';
  else if (p[2] === 'findings') r.view = 'findings';
  else if (p[2] === 'close') r.view = 'close';
  else if (p[2] === 'i') { r.view = 'item'; r.id = p[3]; }
  else if (p[2] === 'f') { r.view = 'finding'; r.id = p[3]; }
  return r;
}
let lastKey = '';
async function render() {
  const r = parseRoute(), key = location.hash, y = window.scrollY;
  let html;
  try {
    if (r.view === 'home') html = await viewHome();
    else {
      const c = await loadSession(r.sid);
      if (!c) { location.hash = '#/'; return; }
      html = { list: viewSession, prep: viewPrep, findings: viewFindings, close: viewClose, item: viewItem, finding: viewFinding }[r.view](c, r.id);
    }
  } catch (err) { console.error(err); html = `<main class="wrap"><p class="bad">Error: ${esc(err.message)}</p></main>`; }
  app.innerHTML = html;
  window.scrollTo(0, key === lastKey ? y : 0);
  lastKey = key;
}

/* ---------------- Overlays ---------------- */
let toastT, toastFn;
function toast(msg, action, fn) {
  const el = $('#toast');
  el.innerHTML = `<span>${esc(msg)}</span>${action ? `<button data-act="toastAct">${esc(action)}</button>` : ''}`;
  toastFn = fn; el.hidden = false;
  clearTimeout(toastT); toastT = setTimeout(() => { el.hidden = true; toastFn = null; }, action ? 5000 : 3000);
}
function busy(msg) { const el = $('#busy'); if (msg === false) { el.hidden = true; return; } el.textContent = msg; el.hidden = false; }
function openSheet(html) { const el = $('#sheet'); el.innerHTML = `<div class="sheet-bg" data-act="sheetBg"><div class="sheet">${html}</div></div>`; el.hidden = false; }
function closeSheet() { const el = $('#sheet'); el.hidden = true; el.innerHTML = ''; }

function sessionSheet(s) {
  const v = s || { reg: 'D-A', msn: '', type: '', location: '', date: todayYMD() };
  openSheet(`<h2>${s ? 'Edit Physical' : 'New Physical'}</h2>
  <label class="lbl">Registration *</label><input class="inp" id="fReg" value="${esc(v.reg)}" placeholder="D-ABCD" autocapitalize="characters" autocomplete="off" autocorrect="off">
  <label class="lbl">MSN</label><input class="inp" id="fMsn" value="${esc(v.msn)}" autocomplete="off">
  <label class="lbl">Type</label><select class="inp" id="fType"><option value="">– select –</option>${[...AC_TYPES, ...(v.type && !AC_TYPES.includes(v.type) ? [v.type] : [])].map(t => `<option ${v.type === t ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select>
  <label class="lbl">Location</label><input class="inp" id="fLoc" value="${esc(v.location)}" autocomplete="off">
  <label class="lbl">Date</label><input class="inp" id="fDate" type="date" value="${esc(v.date)}">
  <div class="row2"><button class="btn" data-act="sheetCancel">Cancel</button><button class="btn pri" data-act="saveSession" data-id="${s ? s.id : ''}">Save</button></div>`);
  if (!s) setTimeout(() => { const r = $('#fReg'); if (r) { r.focus(); r.setSelectionRange(r.value.length, r.value.length); } }, 50);
}
function smFields(sm, sides, inSheet) {
  const a = k => inSheet ? `id="sm_${k}"` : `data-field="sm_${k}" data-sid="${sm.id}"`;
  const inp = (k, lbl, ph = '', extra = '') => `<label class="lbl">${lbl}</label><input class="inp" ${a(k)} value="${esc(sm[k] || '')}" placeholder="${ph}" autocomplete="off" autocorrect="off" ${extra}>`;
  const cap = 'autocapitalize="characters" spellcheck="false"';
  if (sm.kind === 'eel') return `<label class="lbl">Area *</label><select class="inp" ${a('area')}>${EEL_AREAS.map(([v, t]) => `<option value="${v}" ${sm.area === v ? 'selected' : ''}>${v} ${t}</option>`).join('')}</select>` + inp('name', 'Name / EEL position *', 'e.g. FCU, ATA 22') + inp('pn', 'P/N', 'optional', cap) + inp('sn', 'S/N', 'optional', cap) + inp('desc', 'Remarks', 'optional');
  if (sm.kind === 'mod') return inp('name', 'MOD / STC No. *', 'e.g. STC EASA.10012345', cap) + inp('desc', 'Remarks', 'optional, e.g. title, location, placards to check');
  const nm = sm.pre || sm.name ? inp('name', 'Name', 'optional') : '';
  if (sm.kind === 'comp') return nm + inp('pn', 'P/N', 'optional', 'autocapitalize="characters" spellcheck="false"') + inp('sn', 'S/N', 'optional', 'autocapitalize="characters" spellcheck="false"') + inp('desc', 'Description', 'optional');
  if (sm.kind === 'lopa') return nm + inp('row', 'Row *', 'e.g. 12', 'inputmode="numeric"')
    + `<label class="lbl">Seats *</label><select class="inp" ${a('side')}>${sides.map(x => `<option ${sm.side === x ? 'selected' : ''}>${x}</option>`).join('')}</select>` + inp('desc', 'Remark', 'optional');
  return nm + inp('desc', 'Location / description', 'optional, e.g. LH wing lower skin aft of MLG');
}
let smDraft = null;
function sampleSheet() {
  const sm = smDraft, fixed = sm.fixed, sides = lopaSides(cur.s.type);
  if (sm.kind === 'lopa' && !sm.side) sm.side = sides[0];
  openSheet(`<h2>New sample</h2>${sm.origin ? `<div class="mut sm">Origin: ${esc(smOrigin(cur.s, sm))}</div>` : ''}
  ${fixed ? '' : `<div class="seg" style="margin-top:12px">${Object.entries(SAMPLE_KINDS).filter(([k]) => allowedKinds(sm.origin).includes(k)).map(([k, v]) => `<button data-act="smKind" data-v="${k}" class="${sm.kind === k ? 'on open' : ''}">${esc(v.label)}</button>`).join('')}</div>`}
  ${sm.kind === 'comp' ? '<div class="mut sm" style="margin-top:12px">Take the photo first – P/N, S/N and description are entered afterwards.</div>' : smFields(sm, sides, true)}
  <div class="row2"><button class="btn" data-act="sheetCancel">Cancel</button><button class="btn pri" data-act="smCreate">📷 Save & photo</button></div>
  <button class="link" data-act="smCreate" data-src="lib">Save & choose from library</button>`);
}
function smDetailSheet(sm) {
  openSheet(`<h2>${smNo(sm)} · ${esc(SAMPLE_KINDS[sm.kind].label)}</h2>${sm.origin ? `<div class="mut sm">Origin: ${esc(smOrigin(cur.s, sm))}</div>` : ''}
  ${smFields(sm, lopaSides(cur.s.type))}
  <div class="row2"><button class="btn pri" data-act="smDone">Done</button></div>`);
  setTimeout(() => $('#sheet [data-field="sm_pn"]')?.focus(), 50);
}
function smReadSheet() { for (const k of ['area', 'name', 'pn', 'sn', 'desc', 'row', 'side']) { const el = $('#sm_' + k); if (el) smDraft[k] = el.value.trim(); } }

async function saveSession(id) {
  const reg = $('#fReg').value.trim().toUpperCase();
  if (!reg || reg === 'D-A') { toast('Registration missing'); return; }
  const data = { reg, msn: $('#fMsn').value.trim(), type: $('#fType').value.trim(), location: $('#fLoc').value.trim(), date: $('#fDate').value || todayYMD() };
  if (id) { Object.assign(cur.s, data); await touch(); closeSheet(); render(); return; }
  const s = { id: uid(), ...data, createdAt: nowISO(), modifiedAt: nowISO(), checklist: JSON.parse(JSON.stringify(CHECKLIST)),
    items: {}, findingSeq: 0, closedAt: null, closeReason: '', exportedAt: null, appVersion: APP_VERSION };
  s.summary = { done: 0, total: leaves(s).length, photos: 0, findings: 0, noWO: 0 };
  await put('sessions', s);
  navigator.storage?.persist?.();
  closeSheet(); location.hash = `#/s/${s.id}`;
}
async function settingsSheet() {
  openSheet(`<h2>Settings</h2><label class="lbl">Photo quality (for new photos)</label>
  <select class="inp" id="setQ">${Object.entries(QUALITY).map(([k, q]) => `<option value="${k}" ${settings.quality === k ? 'selected' : ''}>${q.label}</option>`).join('')}</select>
  <div class="mut sm">“Original” keeps full resolution and EXIF data but creates very large exports. “High” keeps placards legible and the ZIP export on the iPhone more stable.</div>
  <div class="lbl">Storage</div><div class="sm" id="storInfo">…</div>
  <div class="lbl">Export template</div>
  <button class="btn" data-act="exportTemplate">⬇︎ Download template folder (ZIP)</button>
  <div class="mut sm">Shows the folder structure and all reports/tables of a finished physical, filled with placeholder data (no photos). Always reflects the current app version.</div>
  <div class="mut sm">Version ${APP_VERSION}. Data stays on this device only.</div>
  <div class="row2"><button class="btn pri" data-act="sheetCancel">Done</button></div>`);
  $('#setQ').onchange = e => { settings.quality = e.target.value; saveSettings(); };
  try {
    const st = await storageState();
    $('#storInfo').innerHTML = st ? `${fmtMB(st.usage)} used · ${st.quota ? `<b class="${st.free < LOW_SPACE ? 'bad' : ''}">${fmtMB(st.free)} free</b>` : 'free space unknown'}<br>Persistent storage: ${st.pers ? 'yes' : 'not confirmed (add app to Home Screen)'}` : 'not available';
  } catch { $('#storInfo').textContent = 'not available'; }
}

/* Foto-Viewer */
async function openViewer(pid, ctx, orig = false) {
  const p = cur?.photos.find(x => x.id === pid); if (!p) return;
  const b = await get('blobs', p.annotated && !orig ? pid + '#ann' : pid);
  if (viewer?.url) URL.revokeObjectURL(viewer.url);
  viewer = { pid, ctx, orig, url: b ? URL.createObjectURL(new Blob([b.buf], { type: b.type })) : '' };
  document.body.classList.add('noscroll');
  renderViewer();
}
function viewerList() {
  const i = viewer.ctx.indexOf(':'), k = viewer.ctx.slice(0, i), v = viewer.ctx.slice(i + 1);
  return cur.photos.filter(p => k === 'f' ? p.findingId === v : k === 'd' ? p.docId === v : k === 'sm' ? p.sampleId === v : p.itemId === v).sort(byCreated);
}
function renderViewer() {
  const c = cur, p = c.photos.find(x => x.id === viewer.pid);
  if (!p) return closeViewer();
  const list = viewerList(), i = list.findIndex(x => x.id === p.id), el = $('#viewer');
  el.innerHTML = `<div class="v-top"><button class="v-btn" data-act="vClose" aria-label="Close">✕</button>
  <span class="v-info">${i + 1}/${list.length}</span>
  ${p.annotated ? `<button class="v-btn txt" data-act="vOrig">${viewer.orig ? 'Marked' : 'Original'}</button>` : ''}
  <button class="v-btn txt mark" data-act="vEdit">✏︎ Mark up</button>
  <button class="v-btn" data-act="vDel" aria-label="Delete">🗑</button></div>
  <div class="v-img">${viewer.url ? `<img src="${viewer.url}" alt="">` : '<span>Image not readable</span>'}
  ${i > 0 ? '<button class="v-nav l" data-act="vPrev">‹</button>' : ''}${i < list.length - 1 ? '<button class="v-nav r" data-act="vNext">›</button>' : ''}</div>
  <div class="v-panel"><div class="v-meta">${fmtDT(p.createdAt)}${p.annotated ? (viewer.orig ? ' · Original' : ' · marked copy') : ''}</div><label>Checklist item</label>${itemSelect(c.s, p.itemId, 'vItem')}
  ${p.findingId ? '' : `<button class="btn v-mkf" data-act="vMakeFinding">⚠ Make finding from this photo</button>`}
  <label>Finding</label><select class="inp" data-field="vFinding"><option value="">– no finding (evidence photo) –</option>
  ${[...c.findings].sort((a, b) => a.num - b.num).map(f => `<option value="${f.id}" ${p.findingId === f.id ? 'selected' : ''}>${fNo(f)} · ${esc(f.itemId)} ${esc((f.text || '').slice(0, 30))}</option>`).join('')}
  <option value="__new">+ New finding from this photo</option></select>
  ${p.findingId ? `<label class="chk"><input type="checkbox" data-field="vReport" ${inReport(p) ? 'checked' : ''}> Include in finding report</label>` : ''}
  <label>Note</label><input class="inp" data-field="vNote" value="${esc(p.note)}" placeholder="optional"></div>`;
  el.hidden = false;
}
function closeViewer() {
  const el = $('#viewer'); el.hidden = true; el.innerHTML = '';
  if (viewer?.url) URL.revokeObjectURL(viewer.url);
  viewer = null; document.body.classList.remove('noscroll'); render();
}
async function viewerStep(d) {
  const list = viewerList(), i = list.findIndex(x => x.id === viewer.pid), n = list[i + d];
  if (n) await openViewer(n.id, viewer.ctx);
}

/* ---------------- Markieren ----------------
   Original bleibt unverändert (Beweiswert). Markierungen werden als
   Vektoren (normierte Koordinaten 0..1) gespeichert -> jederzeit
   nachbearbeitbar. Zusätzlich wird eine markierte JPEG-Kopie erzeugt. */
let ed = null, edTool = 'circle', edColor = '#ff1f1f';
const ED_W = 0.008; // Strichstärke relativ zur längeren Bildkante

function drawShapes(ctx, shapes, W, H) {
  const m = Math.max(W, H);
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (const s of shapes) {
    ctx.strokeStyle = s.c; ctx.lineWidth = s.w * m; ctx.beginPath();
    if (s.t === 'circle') {
      const [x1, y1, x2, y2] = s.p;
      ctx.ellipse((x1 + x2) / 2 * W, (y1 + y2) / 2 * H, Math.max(1, Math.abs(x2 - x1) / 2 * W), Math.max(1, Math.abs(y2 - y1) / 2 * H), 0, 0, Math.PI * 2);
    } else if (s.t === 'arrow') {
      const x1 = s.p[0] * W, y1 = s.p[1] * H, x2 = s.p[2] * W, y2 = s.p[3] * H;
      const a = Math.atan2(y2 - y1, x2 - x1), L = s.w * m * 4;
      ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
      ctx.moveTo(x2 - L * Math.cos(a - 0.45), y2 - L * Math.sin(a - 0.45)); ctx.lineTo(x2, y2);
      ctx.lineTo(x2 - L * Math.cos(a + 0.45), y2 - L * Math.sin(a + 0.45));
    } else {
      for (let i = 0; i < s.p.length; i += 2) { const x = s.p[i] * W, y = s.p[i + 1] * H; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
    }
    ctx.stroke();
  }
}
async function openEditor(pid) {
  const p = cur.photos.find(x => x.id === pid);
  const b = await get('blobs', pid);
  if (!b) { toast('Original not readable'); return; }
  const url = URL.createObjectURL(new Blob([b.buf], { type: b.type })), img = new Image(); img.src = url;
  try { await img.decode(); } catch { URL.revokeObjectURL(url); toast('This image format cannot be marked up'); return; }
  $('#toast').hidden = true;
  ed = { p, img, url, shapes: JSON.parse(JSON.stringify(p.shapes || [])), drawing: null };
  const el = $('#editor');
  el.innerHTML = `<div class="v-top"><button class="v-btn" data-act="edCancel" aria-label="Cancel">✕</button>
  <span class="v-info">Mark up · ${esc(p.itemId)}</span><button class="btn pri" data-act="edSave">Save</button></div>
  <div class="ed-wrap"><canvas id="edCv"></canvas></div><div class="ed-bar" id="edBar"></div>`;
  el.hidden = false;
  const cv = $('#edCv');
  cv.addEventListener('pointerdown', edDown); cv.addEventListener('pointermove', edMove);
  cv.addEventListener('pointerup', edUp); cv.addEventListener('pointercancel', edUp);
  edBar(); edLayout();
}
function edBar() {
  const tools = [['circle', '◯ Circle'], ['arrow', '➚ Arrow'], ['free', '✎ Free']];
  const cols = ['#ff1f1f', '#ffd400', '#ffffff'];
  $('#edBar').innerHTML = tools.map(([v, t]) => `<button class="ed-b ${edTool === v ? 'on' : ''}" data-act="edTool" data-v="${v}">${t}</button>`).join('')
    + cols.map(c => `<button class="ed-c ${edColor === c ? 'on' : ''}" style="background:${c}" data-act="edColor" data-v="${c}" aria-label="Colour"></button>`).join('')
    + `<span class="grow"></span><button class="ed-b" data-act="edUndo" ${ed.shapes.length ? '' : 'disabled'}>↶</button>
    <button class="ed-b" data-act="edClear" ${ed.shapes.length ? '' : 'disabled'}>All</button>`;
}
function edLayout() {
  if (!ed) return;
  const cv = $('#edCv'), wrap = cv.parentElement, dpr = window.devicePixelRatio || 1;
  const W = wrap.clientWidth, H = wrap.clientHeight, iw = ed.img.naturalWidth, ih = ed.img.naturalHeight;
  cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + 'px'; cv.style.height = H + 'px';
  const k = Math.min(W / iw, H / ih);
  ed.box = { x: (W - iw * k) / 2, y: (H - ih * k) / 2, w: iw * k, h: ih * k, dpr };
  edDraw();
}
function edDraw() {
  const cv = $('#edCv'), ctx = cv.getContext('2d'), b = ed.box;
  ctx.setTransform(b.dpr, 0, 0, b.dpr, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height);
  ctx.drawImage(ed.img, b.x, b.y, b.w, b.h);
  ctx.save(); ctx.translate(b.x, b.y);
  drawShapes(ctx, ed.drawing ? [...ed.shapes, ed.drawing] : ed.shapes, b.w, b.h);
  ctx.restore();
}
function edPt(e) {
  const r = e.currentTarget.getBoundingClientRect(), b = ed.box, cl = v => Math.min(1, Math.max(0, v));
  return [cl((e.clientX - r.left - b.x) / b.w), cl((e.clientY - r.top - b.y) / b.h)];
}
function edDown(e) {
  e.preventDefault(); e.currentTarget.setPointerCapture(e.pointerId);
  const [x, y] = edPt(e);
  ed.drawing = { t: edTool, c: edColor, w: ED_W, p: edTool === 'free' ? [x, y] : [x, y, x, y] };
}
function edMove(e) {
  if (!ed?.drawing) return;
  const [x, y] = edPt(e), d = ed.drawing;
  if (d.t === 'free') d.p.push(x, y); else { d.p[2] = x; d.p[3] = y; }
  edDraw();
}
function edUp() {
  const d = ed?.drawing; if (!d) return; ed.drawing = null;
  const big = d.t === 'free' ? d.p.length > 4 : Math.hypot(d.p[2] - d.p[0], d.p[3] - d.p[1]) > 0.015;
  if (big) ed.shapes.push(d);
  edDraw(); edBar();
}
async function makeThumb(img, shapes) {
  const k = Math.min(1, 400 / Math.max(img.naturalWidth, img.naturalHeight));
  const cv = document.createElement('canvas'); cv.width = Math.round(img.naturalWidth * k); cv.height = Math.round(img.naturalHeight * k);
  const ctx = cv.getContext('2d'); ctx.drawImage(img, 0, 0, cv.width, cv.height);
  if (shapes.length) drawShapes(ctx, shapes, cv.width, cv.height);
  const buf = await (await toBlob(cv, 0.72)).arrayBuffer(); cv.width = cv.height = 0;
  return buf;
}
async function edSave() {
  const { p, img, shapes } = ed;
  busy('Saving mark-up …');
  try {
    if (shapes.length) {
      const cv = document.createElement('canvas'); cv.width = img.naturalWidth; cv.height = img.naturalHeight;
      const ctx = cv.getContext('2d'); ctx.drawImage(img, 0, 0); drawShapes(ctx, shapes, cv.width, cv.height);
      const full = await (await toBlob(cv, 0.9)).arrayBuffer(); cv.width = cv.height = 0;
      p.thumb = await makeThumb(img, shapes); p.shapes = shapes; p.annotated = true;
      await tx(['photos', 'blobs'], 'readwrite', t => { t.objectStore('photos').put(p); t.objectStore('blobs').put({ id: p.id + '#ann', buf: full, type: 'image/jpeg' }); });
    } else {
      p.thumb = await makeThumb(img, []); p.shapes = []; p.annotated = false;
      await tx(['photos', 'blobs'], 'readwrite', t => { t.objectStore('photos').put(p); t.objectStore('blobs').delete(p.id + '#ann'); });
    }
    const u = thumbURLs.get(p.id); if (u) { URL.revokeObjectURL(u); thumbURLs.delete(p.id); }
    await touch();
  } catch (err) { console.error(err); toast('Save failed: ' + err.message); }
  finally { busy(false); }
  const ctx = viewer?.ctx; closeEditor();
  if (ctx) await openViewer(p.id, ctx);
}
function closeEditor() {
  const el = $('#editor'); el.hidden = true; el.innerHTML = '';
  if (ed?.url) URL.revokeObjectURL(ed.url); ed = null;
}
window.addEventListener('resize', () => setTimeout(edLayout, 100));

/* ---------------- Export ---------------- */
const FINDINGS_DIR = '7 Finding Rectification Data';
const findingFolder = f => safeName(`${fNo(f)}_${f.itemId}_${f.wo?.trim() ? 'WO' + f.wo.trim() : 'no-WO'}`);
const encPath = p => p.split('/').map(encodeURIComponent).join('/');

function smTable(c) {
  const all = Object.keys(SAMPLE_KINDS).flatMap(k => samplesOf(c.s, k));
  return `<h2>Samples</h2>${all.length ? `<table><tr><th>No.</th><th>Type</th><th>Name</th><th>Origin</th><th>P/N</th><th>S/N</th><th>Row / Seats</th><th>Description</th></tr>${all.map(x =>
    `<tr><td>${smNo(x)}</td><td>${esc(SAMPLE_KINDS[x.kind].label)}</td><td>${esc(x.name)}</td><td>${esc(smOrigin(c.s, x))}</td><td>${esc(x.pn)}</td><td>${esc(x.sn)}</td><td>${x.row ? esc(x.row + ' ' + x.side) : ''}</td><td>${esc(x.desc)}</td></tr>`).join('')}</table>` : '<p>No samples.</p>'}`;
}
/* ---------------- Finding Report (PDF) ---------------- */
// Fotos im Report: explizit markierte, sonst das erste Foto des Findings
function reportPhotos(c, fid) {
  const ph = c.photos.filter(p => p.findingId === fid).sort(byCreated), sel = ph.filter(p => p.inReport);
  return sel.length ? sel : ph.slice(0, 1);
}
const inReport = p => reportPhotos(cur, p.findingId).includes(p);
/* ---------------- Component-Sample-Liste (6.1) als Excel ----------------
   Layout wie Finding Report: Reg fett groß, Titel, Unterzeile, graue Kopfzeile.
   Tickboxen = native Excel-365-Kontrollkästchen (Zellformat); ältere Excel-Versionen zeigen FALSCH/WAHR. */
const compXlsxName = s => safeName(`${s.reg}_Component Samples_${todayYMD()}.xlsx`);
/* Excel-Tabelle (ListObject), damit in Excel Zeilen ergänzt werden können (Format + Filter wachsen mit). */
const XL_TABLE_CT = '<Override PartName="/xl/tables/table1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.table+xml"/>';
function addXlTable(z, name, ref, head) {
  const esc2 = v => String(v).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
  z.file('xl/tables/table1.xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<table xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" id="1" name="${name}" displayName="${name}" ref="${ref}" totalsRowShown="0"><autoFilter ref="${ref}"/>
<tableColumns count="${head.length}">${head.map((h, i) => `<tableColumn id="${i + 1}" name="${esc2(h)}"/>`).join('')}</tableColumns>
<tableStyleInfo name="TableStyleLight15" showFirstColumn="0" showLastColumn="0" showRowStripes="0" showColumnStripes="0"/></table>`);
  z.file('xl/worksheets/_rels/sheet1.xml.rels', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/table" Target="../tables/table1.xml"/></Relationships>`);
}
/* Einfache Tabellen-XLSX (Findings / Samples): Kopfzeile fett, Filter, fixiert; Text als Textformat (@), damit Excel 5.3 nicht als Datum liest. */
const xlCol = i => { let r = ''; for (i++; i; i = (i - 1) / 26 | 0) r = String.fromCharCode(65 + (i - 1) % 26) + r; return r; };
async function buildTableXLSX(c, title, head, rows, widths = []) {
  const s = c.s;
  rows = rows.length ? [...rows] : [head.map(() => '')];
  const x = v => String(v ?? '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
  const str = (ref, v, st) => `<c r="${ref}" s="${st}" t="inlineStr"><is><t xml:space="preserve">${x(v)}</t></is></c>`;
  const cell = (ref, v) => typeof v === 'number' ? `<c r="${ref}" s="9"><v>${v}</v></c>` : str(ref, v, 8);
  const run = (t, sz) => `<r><rPr><b/><sz val="${sz}"/><rFont val="Arial"/><family val="2"/></rPr><t xml:space="preserve">${x(t)}</t></r>`;
  const n = head.length, lc = xlCol(n - 1), last = rows.length + 4;
  const out = [`<row r="1" ht="24" customHeight="1"><c r="A1" s="1" t="inlineStr"><is>${run(s.reg + '   ', 15)}${run(title, 12)}</is></c></row>`,
    `<row r="2" ht="15" customHeight="1">${str('A2', [s.msn && 'MSN ' + s.msn, s.type].filter(Boolean).join(' · '), 3)}${str(lc + '2', 'Date ' + fmtDay(s.date), 4)}</row>`,
    `<row r="4" ht="20" customHeight="1">${head.map((h, j) => str(xlCol(j) + 4, h, 5)).join('')}</row>`,
    ...rows.map((r, i) => `<row r="${i + 5}">${r.map((v, j) => cell(xlCol(j) + (i + 5), v)).join('')}</row>`)];
  const cols = head.map((h, j) => `<col min="${j + 1}" max="${j + 1}" width="${widths[j] || Math.min(50, Math.max(10, h.length + 2, ...rows.map(r => String(r[j] ?? '').length + 2)))}" customWidth="1"/>`).join('');
  const sheet = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
<sheetPr><pageSetUpPr fitToPage="1"/></sheetPr><dimension ref="A1:${lc}${last}"/>
<sheetViews><sheetView workbookViewId="0" showGridLines="0"><pane ySplit="4" topLeftCell="A5" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>
<sheetFormatPr defaultRowHeight="15"/><cols>${cols}</cols><sheetData>${out.join('')}</sheetData>
${n > 2 ? `<mergeCells count="2"><mergeCell ref="A1:${xlCol(n - 2)}1"/><mergeCell ref="A2:${xlCol(n - 2)}2"/></mergeCells>` : ''}
<pageMargins left="0.4" right="0.4" top="0.5" bottom="0.6" header="0.3" footer="0.3"/>
<pageSetup paperSize="9" orientation="landscape" fitToWidth="1" fitToHeight="0"/>
<headerFooter><oddFooter>&amp;L${x(s.reg)} · ${x(title)}&amp;RPage &amp;P / &amp;N</oddFooter></headerFooter>
<tableParts count="1"><tablePart r:id="rId1"/></tableParts></worksheet>`;
  const z = new JSZip(), nm = x(title).replace(/'/g, "''");
  z.file('[Content_Types].xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>
<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>
<Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>${XL_TABLE_CT}</Types>`);
  z.file('_rels/.rels', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>`);
  z.file('xl/workbook.xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="${nm}" sheetId="1" r:id="rId1"/></sheets>
<definedNames><definedName name="_xlnm.Print_Titles" localSheetId="0">'${nm}'!$4:$4</definedName></definedNames></workbook>`);
  z.file('xl/_rels/workbook.xml.rels', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`);
  z.file('xl/worksheets/sheet1.xml', sheet);
  z.file('xl/styles.xml', xlStyles());
  addXlTable(z, title.replace(/\W/g, ''), `A4:${lc}${last}`, head);
  return z.generateAsync({ type: 'uint8array', compression: 'DEFLATE' });
}
function findingsTable(c) {
  const s = c.s, fs = [...c.findings].sort((a, b) => a.num - b.num);
  return [['Finding', 'Item', 'Item Title', 'Description (Physical)', 'WO No.', 'Folder', 'Created', 'WO Wording (manual)'],
    fs.map(f => [fNo(f), f.itemId, leafById(s, f.itemId)?.title || '', f.text, f.wo,
      FINDINGS_DIR + '/' + findingFolder(f), fmtDT(f.createdAt), ''])];
}
function samplesTable(c) {
  const s = c.s;
  return [['Sample', 'Type', 'Name', 'P/N', 'S/N', 'Row', 'Seats', 'Description', 'Created'],
    Object.keys(SAMPLE_KINDS).flatMap(k => samplesOf(s, k)).map(x => [smNo(x), SAMPLE_KINDS[x.kind].label, x.name || '',
      x.pn, x.sn, x.row, x.side, x.desc, fmtDT(x.createdAt)])];
}
const tableFiles = async (R, c) => {
  R.file('Samples.xlsx', await buildTableXLSX(c, 'Samples', ...samplesTable(c)));
  R.file('Findings.xlsx', await buildTableXLSX(c, 'Findings', ...findingsTable(c), [8, 9, 28, 45, 12, 32, 16, 45]));
};
/* Gemeinsame Styles aller Excel-Listen (Design der Component-Samples-Liste).
   0 normal · 1 Titel 15 · 2 Titel 12 · 3 Info · 4 Info rechts · 5 Kopf · 6 Text-Zelle · 7 Checkbox · 8 Text · 9 Zahl */
function xlStyles(comp) {
  const font = (sz, b) => `<font>${b ? '<b/>' : ''}<sz val="${sz}"/><name val="Arial"/><family val="2"/></font>`;
  const bd = '<border><left style="thin"><color rgb="FF595959"/></left><right style="thin"><color rgb="FF595959"/></right><top style="thin"><color rgb="FF595959"/></top><bottom style="thin"><color rgb="FF595959"/></bottom><diagonal/></border>';
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:mc="http://schemas.openxmlformats.org/markup-compatibility/2006" xmlns:xfpb="http://schemas.microsoft.com/office/spreadsheetml/2022/featurepropertybag" mc:Ignorable="xfpb">
<fonts count="5">${font(10)}${font(15, 1)}${font(12, 1)}${font(9)}${font(9, 1)}</fonts>
<fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FFEBEEF2"/><bgColor indexed="64"/></patternFill></fill></fills>
<borders count="2"><border><left/><right/><top/><bottom/><diagonal/></border>${bd}</borders>
<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>
<cellXfs count="${comp ? 8 : 10}">
<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>
<xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1" applyAlignment="1"><alignment vertical="center"/></xf>
<xf numFmtId="0" fontId="2" fillId="0" borderId="0" xfId="0" applyFont="1" applyAlignment="1"><alignment vertical="center"/></xf>
<xf numFmtId="0" fontId="3" fillId="0" borderId="0" xfId="0" applyFont="1"/>
<xf numFmtId="0" fontId="3" fillId="0" borderId="0" xfId="0" applyFont="1" applyAlignment="1"><alignment horizontal="right"/></xf>
<xf numFmtId="0" fontId="4" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment vertical="center" wrapText="1"/></xf>
<xf numFmtId="0" fontId="3" fillId="0" borderId="1" xfId="0" applyFont="1" applyBorder="1" applyAlignment="1"><alignment vertical="top" wrapText="1"/></xf>
<xf numFmtId="0" fontId="3" fillId="0" borderId="1" xfId="0" applyFont="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="top"/>${comp ? `<extLst><ext uri="{C7286773-470A-42A8-94C5-96B5CB345126}" xmlns:xfpb="http://schemas.microsoft.com/office/spreadsheetml/2022/featurepropertybag"><xfpb:xfComplement i="0"/></ext></extLst>` : ''}</xf>
${comp ? '' : `<xf numFmtId="49" fontId="3" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyBorder="1" applyAlignment="1"><alignment vertical="top" wrapText="1"/></xf>
<xf numFmtId="0" fontId="3" fillId="0" borderId="1" xfId="0" applyFont="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="top"/></xf>
`}</cellXfs>
<cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles>
</styleSheet>`;
}
async function buildCompXLSX(c) {
  const s = c.s, list = samplesOf(s, 'comp');
  const x = v => String(v ?? '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
  const str = (ref, v, st) => `<c r="${ref}" s="${st}" t="inlineStr"><is><t xml:space="preserve">${x(v)}</t></is></c>`;
  const box = (ref) => `<c r="${ref}" s="7" t="b"><v>0</v></c>`;
  const H = ['Item', 'Description', 'P/N', 'S/N', 'On A/C?', 'In Equipment List?', 'Remarks'];
  const rows = [];
  const run = (t, sz) => `<r><rPr><b/><sz val="${sz}"/><rFont val="Arial"/><family val="2"/></rPr><t xml:space="preserve">${x(t)}</t></r>`;
  rows.push(`<row r="1" ht="24" customHeight="1"><c r="A1" s="1" t="inlineStr"><is>${run(s.reg + '   ', 15)}${run('Component Samples', 12)}</is></c></row>`);
  rows.push(`<row r="2" ht="15" customHeight="1">${str('A2', [s.msn && 'MSN ' + s.msn, s.type].filter(Boolean).join(' · '), 3)}${str('G2', 'Date ' + fmtDay(s.date), 4)}</row>`);
  rows.push(`<row r="4" ht="20" customHeight="1">${H.map((h, i) => str('ABCDEFG'[i] + 4, h, 5)).join('')}</row>`);
  list.forEach((sm, i) => {
    const r = i + 5;
    rows.push(`<row r="${r}">${str('A' + r, smNo(sm), 6)}${str('B' + r, [sm.name, sm.desc].filter(Boolean).join(' – '), 6)}${str('C' + r, sm.pn, 6)}${str('D' + r, sm.sn, 6)}${box('E' + r)}${box('F' + r)}${str('G' + r, '', 6)}</row>`);
  });
  if (!list.length) rows.push(`<row r="5">${'ABCD'.split('').map(cl => str(cl + 5, '', 6)).join('')}${box('E5')}${box('F5')}${str('G5', '', 6)}</row>`);
  const last = Math.max(5, list.length + 4);
  const sheet = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
<sheetPr><pageSetUpPr fitToPage="1"/></sheetPr><dimension ref="A1:G${last}"/>
<sheetViews><sheetView workbookViewId="0" showGridLines="0"><pane ySplit="4" topLeftCell="A5" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>
<sheetFormatPr defaultRowHeight="15"/>
<cols><col min="1" max="1" width="8" customWidth="1"/><col min="2" max="2" width="42" customWidth="1"/><col min="3" max="4" width="22" customWidth="1"/><col min="5" max="5" width="11" customWidth="1"/><col min="6" max="6" width="18" customWidth="1"/><col min="7" max="7" width="42" customWidth="1"/></cols>
<sheetData>${rows.join('')}</sheetData>
<mergeCells count="2"><mergeCell ref="A1:F1"/><mergeCell ref="A2:F2"/></mergeCells>
<pageMargins left="0.4" right="0.4" top="0.5" bottom="0.6" header="0.3" footer="0.3"/>
<pageSetup paperSize="9" orientation="landscape" fitToWidth="1" fitToHeight="0"/>
<headerFooter><oddFooter>&amp;L${x(s.reg)} · Component Samples&amp;RPage &amp;P / &amp;N</oddFooter></headerFooter>
<tableParts count="1"><tablePart r:id="rId1"/></tableParts>
</worksheet>`;
  const styles = xlStyles(true);
  const fpb = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<FeaturePropertyBags xmlns="http://schemas.microsoft.com/office/spreadsheetml/2022/featurepropertybag"><bag type="Checkbox"/><bag type="XFControls"><bagId k="CellControl">0</bagId></bag><bag type="XFComplement"><bagId k="XFControls">1</bagId></bag><bag type="XFComplements" extRef="XFComplementsMapperExtRef"><a k="MappedFeaturePropertyBags"><bagId>2</bagId></a></bag></FeaturePropertyBags>`;
  const z = new JSZip();
  z.file('[Content_Types].xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>
<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>
<Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>
<Override PartName="/xl/featurePropertyBag/featurePropertyBag.xml" ContentType="application/vnd.ms-excel.featurepropertybag+xml"/>${XL_TABLE_CT}</Types>`);
  z.file('_rels/.rels', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>`);
  z.file('xl/workbook.xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="Component Samples" sheetId="1" r:id="rId1"/></sheets>
<definedNames><definedName name="_xlnm.Print_Titles" localSheetId="0">'Component Samples'!$4:$4</definedName></definedNames></workbook>`);
  z.file('xl/_rels/workbook.xml.rels', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/><Relationship Id="rId3" Type="http://schemas.microsoft.com/office/2022/11/relationships/FeaturePropertyBag" Target="featurePropertyBag/featurePropertyBag.xml"/></Relationships>`);
  z.file('xl/worksheets/sheet1.xml', sheet);
  z.file('xl/styles.xml', styles);
  z.file('xl/featurePropertyBag/featurePropertyBag.xml', fpb);
  addXlTable(z, 'ComponentSamples', 'A4:G' + last, H);
  return z.generateAsync({ type: 'uint8array', compression: 'DEFLATE' });
}

const reportName = (s, part) => safeName(`${s.reg}_Finding Report_${todayYMD()}${part ? '_Part ' + part : ''}.pdf`);
// Report-Umfang aus Auswahl: Basis (alle / nur ungesendete) und Prüfpunkt-Filter
function rptBase(c) { return c.findings.filter(f => !rptOnlyNew || !f.sentAt); }
function rptScope(c) {
  const base = rptBase(c), fs = rptSel ? base.filter(f => rptSel.has(f.itemId)) : base;
  const partial = fs.length < c.findings.length, part = partial ? (c.s.reportSeq || 0) + 1 : 0;
  const label = partial ? `Part ${part}` + (rptOnlyNew ? ' - new findings' : '') + (rptSel ? ' - selected items' : '') : '';
  return { fs, part, label };
}
const pdfTxt = t => String(t ?? '').replace(/[↔→]/g, '-').replace(/[^\x20-\x7E\xA0-\xFF\u2013\u2014\u2018\u2019\u201C\u201D\u2022\u2026\u20AC\n]/g, '?');
async function pdfImage(p) {
  const b = (p.annotated && await get('blobs', p.id + '#ann')) || await get('blobs', p.id); if (!b) return null;
  const url = URL.createObjectURL(new Blob([b.buf], { type: b.type }));
  try {
    const img = new Image(); img.src = url; await img.decode();
    const cv = drawScaled(img, 1400), r = { data: cv.toDataURL('image/jpeg', 0.82), w: cv.width, h: cv.height };
    cv.width = cv.height = 0; return r;
  } catch { return null; } finally { URL.revokeObjectURL(url); }
}
const RPT = { m: 12, picW: 100, woW: 24, imgH: 75, maxImg: 4 };
async function buildReportPDF(c, opt = {}) {
  const { jsPDF } = window.jspdf, doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const s = c.s, W = 210, H = 297, m = RPT.m, cw = W - 2 * m - RPT.picW - RPT.woW, x1 = m + RPT.picW, x2 = x1 + cw, top = 30, bottom = H - 14;
  const head = () => {
    doc.setFont('helvetica', 'bold'); doc.setFontSize(15); doc.text(pdfTxt(s.reg), m, 15);
    doc.setFontSize(12); doc.text('Physical Review Findings', m + doc.getTextWidth(pdfTxt(s.reg)) * 15 / 12 + 4, 15);
    doc.setFont('helvetica', 'normal'); doc.setFontSize(9);
    doc.text(pdfTxt([s.msn && 'MSN ' + s.msn, s.type].filter(Boolean).join(' · ')), m, 20.5);
    doc.text(pdfTxt((opt.label ? opt.label + ' · ' : '') + 'Generated ' + fmtDT(nowISO())), W - m, 20.5, { align: 'right' });
    doc.setFillColor(235, 238, 242); doc.rect(m, 23, W - 2 * m, 7, 'F'); doc.setFont('helvetica', 'bold'); doc.setFontSize(9);
    doc.text('Picture', m + 2, 27.6); doc.text('Complaint', x1 + 2, 27.6); doc.text('WO', x2 + 2, 27.6);
    doc.setDrawColor(170); doc.setLineWidth(0.2); doc.rect(m, 23, W - 2 * m, 7);
  };
  head();
  let y = top;
  const fs = (opt.findings || c.findings).slice().sort((a, b) => a.num - b.num);
  for (const f of fs) {
    busy(`Creating finding report … ${fNo(f)}`);
    const l = leafById(s, f.itemId), sel = reportPhotos(c, f.id), shown = sel.slice(0, RPT.maxImg);
    const imgs = []; for (const p of shown) imgs.push(await pdfImage(p));
    doc.setFontSize(9);
    doc.setFont('helvetica', 'bold');
    const loc = doc.splitTextToSize(pdfTxt(`${fNo(f)} · ${l ? l.id + ' ' + l.title : f.itemId}`), cw - 4);
    doc.setFont('helvetica', 'normal');
    const body = doc.splitTextToSize(pdfTxt(f.text || '(no description)'), cw - 4);
    const rect = f.rectified ? doc.splitTextToSize(pdfTxt('Rectified' + (f.rect ? ': ' + f.rect : '')), cw - 4) : [];
    const lh = 4.2, textH = 4 + lh * (loc.length + body.length + (rect.length ? rect.length + 0.5 : 0)) + 2;
    const more = sel.length > shown.length ? 5 : 0, ih = imgs.length ? Math.min(RPT.imgH, (bottom - top - 2 - more) / imgs.length - 2) : RPT.imgH; // max. eine Seite pro Finding
    const imgH = imgs.length ? imgs.length * (ih + 2) + 2 + more : 12;
    const rowH = Math.max(textH, imgH, 16);
    if (y + rowH > bottom) { doc.addPage(); head(); y = top; }
    doc.setDrawColor(170); doc.setLineWidth(0.2);
    doc.rect(m, y, RPT.picW, rowH); doc.rect(x1, y, cw, rowH); doc.rect(x2, y, RPT.woW, rowH);
    let iy = y + 2;
    if (!imgs.length) { doc.setFont('helvetica', 'italic'); doc.setTextColor(120); doc.text(sel.length ? 'image not displayable' : 'no photo', m + 2, y + 6); doc.setTextColor(0); }
    for (const im of imgs) {
      if (im) { const bw = RPT.picW - 4, k = Math.min(bw / im.w, ih / im.h), w = im.w * k, h = im.h * k;
        doc.addImage(im.data, 'JPEG', m + 2 + (bw - w) / 2, iy + (ih - h) / 2, w, h); }
      else { doc.setFont('helvetica', 'italic'); doc.setTextColor(120); doc.text('image not displayable', m + 2, iy + 5); doc.setTextColor(0); }
      iy += ih + 2;
    }
    if (sel.length > shown.length) { doc.setFont('helvetica', 'italic'); doc.setFontSize(8); doc.text(`+${sel.length - shown.length} more photo(s)`, m + 2, iy + 2); doc.setFontSize(9); }
    let ty = y + 5;
    doc.setFont('helvetica', 'bold'); doc.text(loc, x1 + 2, ty); ty += lh * loc.length + 0.6;
    doc.setFont('helvetica', 'normal'); doc.text(body, x1 + 2, ty); ty += lh * body.length;
    if (rect.length) { ty += lh * 0.5; doc.setFont('helvetica', 'italic'); doc.setTextColor(0, 110, 50); doc.text(rect, x1 + 2, ty); doc.setTextColor(0); }
    doc.setFont('helvetica', 'bold'); doc.setFontSize(10); doc.text(doc.splitTextToSize(pdfTxt(f.wo || '–'), RPT.woW - 4), x2 + 2, y + 5.2);
    y += rowH;
  }
  if (!fs.length) { doc.setFont('helvetica', 'italic'); doc.text('No findings.', m, top + 6); }
  const n = doc.getNumberOfPages();
  for (let i = 1; i <= n; i++) { doc.setPage(i); doc.setFont('helvetica', 'normal'); doc.setFontSize(8); doc.setTextColor(90);
    doc.text(`Page ${i} of ${n}`, W / 2, H - 7, { align: 'center' }); doc.text(pdfTxt(`${s.reg} · Physical Review Findings${opt.label ? ' · ' + opt.label.split(' - ')[0] : ''}`), m, H - 7); doc.setTextColor(0); }
  return doc.output('blob');
}

function protocolHTML(c, names, annNames) {
  const s = c.s, L = leaves(s), iss = checkIssues(c), stl = { open: 'open', ok: 'checked', na: 'N/A' };
  const rows = L.map(l => {
    const e = evalItem(c, l);
    const rem = [e.st.status === 'na' ? 'Reason: ' + (e.st.reason || '—') : '', e.st.note].filter(Boolean).join(' | ');
    return `<tr class="${e.state}"><td>${esc(l.id)}</td><td>${esc(l.title)}</td><td>${stl[e.st.status]}${e.state === 'warn' ? ' ⚠' : ''}</td><td>${e.fnd.map(fNo).join(', ')}</td><td>${esc(rem)}</td><td>${e.st.changedAt ? fmtDT(e.st.changedAt) : ''}</td></tr>`;
  }).join('');
  const fs = [...c.findings].sort((a, b) => a.num - b.num);
  const frows = fs.map(f => `<tr><td>${fNo(f)}</td><td>${esc(f.itemId)}</td><td>${esc(f.text)}</td><td>${esc(f.wo)}</td><td>${f.rectified ? 'yes' : 'no'}</td><td>${esc(f.rect)}</td></tr>`).join('');
  const fig = p => `<figure><a href="${encPath(annNames.get(p.id) || names.get(p.id))}"><img src="${encPath(annNames.get(p.id) || names.get(p.id))}" loading="lazy"></a><figcaption>${esc(names.get(p.id).split('/').pop())} · ${fmtDT(p.createdAt)}${p.findingId ? ' · ' + fNo(c.findings.find(f => f.id === p.findingId) || { num: 0 }) : ''}${p.note ? ' · ' + esc(p.note) : ''}</figcaption></figure>`;
  const gal = L.map(l => { const ph = c.photos.filter(p => p.itemId === l.id).sort(byCreated); return ph.length ? `<h3>${esc(l.id)} ${esc(l.title)}</h3><div class="g">${ph.map(fig).join('')}</div>` : ''; }).join('');
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Inspection Report ${esc(s.reg)} ${esc(fmtDay(s.date))}</title>
<style>body{font:13px/1.4 -apple-system,Segoe UI,Arial,sans-serif;margin:24px;color:#111}h1{font-size:20px;margin:0 0 4px}h2{font-size:16px;margin:24px 0 8px;border-bottom:2px solid #111}h3{font-size:14px;margin:16px 0 6px}
table{border-collapse:collapse;width:100%}th,td{border:1px solid #bbb;padding:4px 6px;text-align:left;vertical-align:top}th{background:#eee}tr.warn td,tr.open td{background:#fdecea}
.meta td{border:none;padding:2px 12px 2px 0}.g{display:flex;flex-wrap:wrap;gap:8px}figure{margin:0;width:180px}figure img{width:180px;height:135px;object-fit:cover;border:1px solid #ccc}figcaption{font-size:10px;color:#555}
@media print{figure{break-inside:avoid}h2{break-after:avoid}}</style></head><body>
<h1>ARC Physical Survey – Inspection Report</h1>
<table class="meta"><tr><td><b>Registrierung</b></td><td>${esc(s.reg)}</td><td><b>MSN</b></td><td>${esc(s.msn)}</td></tr>
<tr><td><b>Typ</b></td><td>${esc(s.type)}</td><td><b>Ort</b></td><td>${esc(s.location)}</td></tr>
<tr><td><b>Date</b></td><td>${esc(fmtDay(s.date))}</td><td><b>Closed</b></td><td>${s.closedAt ? fmtDT(s.closedAt) : 'not closed'}</td></tr>
${s.closeReason ? `<tr><td><b>Reason</b></td><td colspan="3">${esc(s.closeReason)}</td></tr>` : ''}
<tr><td><b>Open items</b></td><td colspan="3">${iss.count ? `${iss.open.length} open, ${iss.noPhoto.length} without required photo, ${iss.noReason.length} N/A without reason, ${iss.noWO.length} findings without WO` : 'none'}</td></tr>
<tr><td><b>Export</b></td><td colspan="3">${fmtDT(nowISO())} · ARC Physical Helper ${APP_VERSION}</td></tr></table>
<h2>Checklist Items</h2><table><tr><th>No.</th><th>Item</th><th>Status</th><th>Findings</th><th>Remark</th><th>Assessed</th></tr>${rows}</table>
<h2>Findings</h2>${fs.length ? `<table><tr><th>No.</th><th>Item</th><th>Description</th><th>WO</th><th>Rectified</th><th>Rectification</th></tr>${frows}</table>` : '<p>No findings.</p>'}
${smTable(c)}<h2>Photo Evidence</h2>${gal || '<p>No photos.</p>'}</body></html>`;
}

// ZIP-Export in Teilen: iOS Safari hält das ZIP komplett im Arbeitsspeicher -> pro Teil max. PART_MAX.
// Alle Teile haben dieselbe Ordnerstruktur und können in einen Ordner entpackt werden.
const PART_MAX = () => window.__partMax || 250 * 1048576;
function planExport(c) {
  const s = c.s, L = leaves(s), root = safeName(`${s.date}_${s.reg}_ARC-Physical`);
  const photos = [...c.photos].sort(byCreated), names = new Map(), annNames = new Map(), cnt = {}, entries = [];
  for (const p of photos) {
    const ext = extOf(p.type), f = p.findingId && c.findings.find(x => x.id === p.findingId);
    let path;
    if (f) { const fn = findingFolder(f); cnt[fn] = (cnt[fn] || 0) + 1; path = `${FINDINGS_DIR}/${fn}/${safeName(fNo(f) + '_' + f.itemId)}_${pad(cnt[fn])}.${ext}`; } // WO nur im Ordnernamen
    else {
      const l = L.find(x => x.id === p.itemId) || { id: p.itemId, folder: 'Unassigned', parents: [] };
      const d = p.docId && l.docs?.find(x => x.id === p.docId), sm = p.sampleId && (s.samples || []).find(x => x.id === p.sampleId);
      if (sm) { cnt[sm.id] = (cnt[sm.id] || 0) + 1; path = `${leafPath(l)}/${smFile(s, sm)}_${pad(cnt[sm.id])}.${ext}`; }
      else if (d) { cnt[d.id] = (cnt[d.id] || 0) + 1; path = `${leafPath(l)}/${safeName(d.id + ' ' + d.name)}_${pad(cnt[d.id])}.${ext}`; }
      else { cnt[l.id] = (cnt[l.id] || 0) + 1; path = `${leafPath(l)}/${l.id}_${pad(cnt[l.id], 3)}.${ext}`; }
    }
    names.set(p.id, path);
    entries.push({ key: p.id, path, date: p.createdAt, size: p.size || 0 });
    if (p.annotated) { const ap = path.replace(/\.[^.]+$/, '_markiert.jpg'); annNames.set(p.id, ap); entries.push({ key: p.id + '#ann', path: ap, date: p.createdAt, size: (p.size || 0) * 0.6 }); }
  }
  // nach Pfad sortieren, damit Kategorien möglichst zusammen in einem Teil landen
  entries.sort((a, b) => a.path.localeCompare(b.path, 'en', { numeric: true }));
  const parts = []; let curP = null;
  for (const e of entries) {
    if (!curP || (curP.size + e.size > PART_MAX() && curP.entries.length)) parts.push(curP = { entries: [], size: 0 });
    curP.entries.push(e); curP.size += e.size;
  }
  if (!parts.length) parts.push({ entries: [], size: 0 });
  const n = parts.length;
  parts.forEach((pt, i) => { pt.idx = i; pt.name = n > 1 ? `${root}_Part${i + 1}of${n}.zip` : root + '.zip'; });
  // bereits gespeicherte Teile überleben Reload/App-Wechsel, solange sich nichts geändert hat
  const ep = s.exportProgress, done = ep && ep.at === s.modifiedAt && ep.n === parts.length ? ep.done : [];
  return { sid: s.id, root, names, annNames, photos, parts, ready: null, done: new Set(done), builtAt: nowISO() };
}
async function buildZip(idx = 0) {
  const c = cur, s = c.s;
  if (typeof JSZip === 'undefined') { toast('ZIP library not loaded'); return; }
  await flush();
  if (!exportReady || exportReady.sid !== s.id) exportReady = planExport(c);
  const X = exportReady, part = X.parts[idx];
  if (X.ready) { URL.revokeObjectURL(X.ready.url); X.ready = null; } // vorherigen Teil freigeben
  const zip = new JSZip(), R = zip.folder(X.root);
  busy('Collecting photos …');
  try {
    if (idx === 0) {
      for (const l of leaves(s)) R.folder(leafPath(l)); // vollständige Ordnerstruktur, auch leere
      R.folder(FINDINGS_DIR);
      const fs = [...c.findings].sort((a, b) => a.num - b.num);
      if (samplesOf(s, 'comp').length) R.file(compXlsxName(s), await buildCompXLSX(c));
      await tableFiles(R, c);
      if (c.findings.length) { busy('Creating finding report …'); R.file(reportName(s), await buildReportPDF(c)); }
      R.file('Pruefprotokoll.html', protocolHTML(c, X.names, X.annNames));
      R.file('session.json', JSON.stringify({ app: 'ARC Physical Helper', version: APP_VERSION, exportedAt: X.builtAt, parts: X.parts.length, session: s, findings: fs,
        photos: X.photos.map(p => ({ id: p.id, itemId: p.itemId, findingId: p.findingId, sampleId: p.sampleId || null, createdAt: p.createdAt, note: p.note, file: X.names.get(p.id), annotatedFile: X.annNames.get(p.id) || null })) }, null, 1));
    }
    let i = 0;
    for (const e of part.entries) {
      busy(`Collecting photos … ${++i}/${part.entries.length}`);
      const b = await get('blobs', e.key);
      if (b) R.file(e.path, b.buf, { binary: true, date: new Date(e.date) });
    }
    const blob = await zip.generateAsync({ type: 'blob', compression: 'STORE', streamFiles: true }, m => busy(`Creating ZIP${X.parts.length > 1 ? ` (part ${idx + 1}/${X.parts.length})` : ''} … ${Math.round(m.percent)} %`));
    X.ready = { idx, blob, name: part.name, url: URL.createObjectURL(blob) };
  } catch (err) { console.error(err); toast('Export failed: ' + err.message); }
  finally { busy(false); }
  render();
}
async function markPartDone() {
  const X = exportReady; X.done.add(X.ready.idx);
  cur.s.exportProgress = { at: cur.s.modifiedAt, n: X.parts.length, done: [...X.done] };
  if (X.done.size === X.parts.length) cur.s.exportedAt = X.builtAt > cur.s.modifiedAt ? X.builtAt : cur.s.modifiedAt;
  await put('sessions', cur.s); render();
}
async function shareZip() {
  const x = exportReady?.ready; if (!x) return;
  const file = new File([x.blob], x.name, { type: 'application/zip' });
  try {
    if (navigator.canShare?.({ files: [file] })) { await navigator.share({ files: [file], title: x.name }); await markPartDone(); }
    else downloadZip();
  } catch (err) { if (err.name !== 'AbortError') toast('Share failed: ' + err.message); }
}
function downloadZip() {
  const x = exportReady.ready, a = document.createElement('a'); a.href = x.url; a.download = x.name;
  document.body.appendChild(a); a.click(); a.remove(); markPartDone();
}
// Template-Export: gleicher Aufbau wie buildZip, aber mit Platzhalterdaten und ohne Fotos.
async function exportTemplate() {
  if (typeof JSZip === 'undefined') { toast('ZIP library not loaded'); return; }
  busy('Creating template …');
  try {
    const t = nowISO(), s = { id: 'template', reg: 'D-XXXX', msn: '0000', type: 'A/C Type', location: 'Location', date: todayYMD(), createdAt: t, modifiedAt: t,
      checklist: JSON.parse(JSON.stringify(CHECKLIST)), items: {}, findingSeq: 1, closedAt: t, closeReason: '', exportedAt: null, appVersion: APP_VERSION,
      samples: [{ id: 'tsm1', kind: 'comp', num: 1, name: 'Example component', pn: 'P/N', sn: 'S/N', desc: 'Example sample (placeholder)', pre: true, createdAt: t }] };
    const L = leaves(s), fi = L.find(l => l.id === '5.3') || L[0];
    const f = { id: 'tf1', num: 1, itemId: fi.id, text: 'Example finding (placeholder)', wo: '000000', rectified: false, rect: '', createdAt: t };
    const c = { s, findings: [f], photos: [] }, root = safeName(`TEMPLATE_${s.reg}_ARC-Physical`);
    const zip = new JSZip(), R = zip.folder(root);
    for (const l of L) R.folder(leafPath(l));
    R.folder(FINDINGS_DIR + '/' + findingFolder(f));
    R.file(compXlsxName(s), await buildCompXLSX(c));
    await tableFiles(R, c);
    R.file(reportName(s), await buildReportPDF(c));
    R.file('Pruefprotokoll.html', protocolHTML(c, new Map(), new Map()));
    R.file('session.json', JSON.stringify({ app: 'ARC Physical Helper', version: APP_VERSION, template: true, session: s, findings: [f], photos: [] }, null, 1));
    const blob = await zip.generateAsync({ type: 'blob' }), name = root + '.zip';
    const u = URL.createObjectURL(blob), a = document.createElement('a'); a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 60000);
  } catch (err) { console.error(err); toast('Template export failed: ' + err.message); }
  finally { busy(false); }
}
async function deleteSession() {
  const c = cur;
  await tx(['sessions', 'findings', 'photos', 'blobs'], 'readwrite', t => {
    t.objectStore('sessions').delete(c.s.id);
    for (const f of c.findings) t.objectStore('findings').delete(f.id);
    for (const d of c.s.support || []) t.objectStore('blobs').delete('sup:' + d.id);
    for (const p of c.photos) { t.objectStore('photos').delete(p.id); t.objectStore('blobs').delete(p.id); t.objectStore('blobs').delete(p.id + '#ann'); }
  });
  revokeThumbs(); cur = null; exportReady = null; reportReady = null; rptSel = null; rptOnlyNew = true; location.hash = '#/';
}

// Nur Fotos löschen (Speicher freigeben); modifiedAt bleibt, damit der Export-Status erhalten bleibt
async function deletePhotos() {
  const c = cur;
  await tx(['photos', 'blobs'], 'readwrite', t => {
    for (const p of c.photos) { t.objectStore('photos').delete(p.id); t.objectStore('blobs').delete(p.id); t.objectStore('blobs').delete(p.id + '#ann'); }
  });
  revokeThumbs(); c.photos = []; c.s.photosDeletedAt = nowISO(); c.s.summary = summary(c);
  if (exportReady?.ready) URL.revokeObjectURL(exportReady.ready.url); exportReady = null; reportReady = null;
  await put('sessions', c.s); render(); toast('Photos deleted');
}

/* ---------------- Events ---------------- */
document.addEventListener('click', async e => {
  const el = e.target.closest('[data-act]'); if (!el) return;
  const a = el.dataset.act, c = cur, d = el.dataset;
  try {
    switch (a) {
      // Kamera muss synchron im Klick ausgelöst werden (User-Geste)
      case 'cam': capture = { item: d.item, sample: d.sample || null, doc: d.doc || null, fid: d.fid || null, newFinding: false }; $('#camIn').click(); break;
      case 'camFinding': capture = { item: d.item, fid: null, newFinding: true }; $('#camIn').click(); break;
      case 'libFinding': capture = { item: d.item, fid: null, newFinding: true }; $('#libIn').click(); break;
      case 'supAdd': capture = { support: d.kind }; $('#supIn').click(); break;
      case 'supOpen': openSupport(d.id); break;
      case 'supDel': if (confirm('Delete this support document?')) deleteSupport(d.id); break;
      case 'library': capture = { item: d.item, sample: d.sample || null, doc: d.doc || null, fid: d.fid || null, newFinding: false }; $('#libIn').click(); break;
      case 'newFindingNoPhoto': { const f = await createFinding(d.item); location.hash = `#/s/${c.s.id}/f/${f.id}`; break; }
      case 'setStatus': { const st = itemState(c.s, d.item); st.status = d.v; st.changedAt = nowISO(); await touch(); render(); break; }
      case 'view': await openViewer(d.pid, d.ctx); break;
      case 'back': if (history.length > 1) history.back(); else location.hash = '#/'; break;
      case 'fFilter': fFilter = d.v; render(); break;
      case 'newSession': sessionSheet(); break;
      case 'editSession': sessionSheet(c.s); break;
      case 'smNew': smDraft = { kind: d.kind || defaultKind(d.origin), origin: d.kind ? null : d.origin, fixed: !!d.kind }; sampleSheet(); break;
      case 'smPre': prepOpen.add(PREP.find(x => x.kind === d.kind)?.id); { // Vorausgewähltes Sample ohne Foto anlegen (Preparation)
        const area = d.kind === 'eel' ? d.area || '4.1.1' : '', num = nextSmNum(c.s, d.kind, area);
        (c.s.samples ||= []).push({ id: uid(), kind: d.kind, origin: null, name: '', pn: '', sn: '', row: '', side: d.kind === 'lopa' ? lopaSides(c.s.type)[0] : '', area, pre: !d.area, desc: '', num, createdAt: nowISO() });
        await touch(); render(); setTimeout(() => [...document.querySelectorAll('.pre-sm input')].filter(e => !e.value).pop()?.focus(), 50); break;
      }
      case 'smDone': closeSheet(); await flush(); render(); break;
      case 'smKind': smReadSheet(); smDraft.kind = d.v; sampleSheet(); break;
      case 'smCreate': { // synchron bis zum Kamera-Klick (User-Geste)
        smReadSheet();
        if (smDraft.kind === 'lopa' && !smDraft.row) { toast('Row missing'); break; }
        if (PRE_ONLY.includes(smDraft.kind) && !smDraft.name) { toast('Name missing'); break; }
        const { fixed, ...base } = smDraft;
        const sm = { id: uid(), ...base, name: base.name || '', pn: ['comp', 'eel'].includes(base.kind) ? base.pn || '' : '', sn: ['comp', 'eel'].includes(base.kind) ? base.sn || '' : '',
          row: base.kind === 'lopa' ? base.row : '', side: base.kind === 'lopa' ? base.side : '', desc: base.desc || '', num: nextSmNum(c.s, base.kind, base.area), createdAt: nowISO() };
        (c.s.samples ||= []).push(sm);
        capture = { item: SAMPLE_KINDS[sm.kind].item, sample: sm.id, smEdit: sm.kind === 'comp', doc: null, fid: null, newFinding: false };
        $(d.src === 'lib' ? '#libIn' : '#camIn').click();
        closeSheet(); smDraft = null; await touch(); render(); break;
      }
      case 'smDel': {
        const sm = c.s.samples.find(x => x.id === d.sid), sp = c.photos.filter(p => p.sampleId === sm.id);
        if (!confirm(`Delete ${smNo(sm)}${sp.length ? ` incl. ${sp.length} photo(s)` : ''}?`)) break;
        c.s.samples = c.s.samples.filter(x => x !== sm);
        if (sp.length) await deletePhotos(sp); else { await touch(); render(); }
        break;
      }
      case 'saveSession': await saveSession(d.id); break;
      case 'settings': settingsSheet(); break;
      case 'exportTemplate': exportTemplate(); break;
      case 'sheetCancel': closeSheet(); break;
      case 'sheetBg': if (e.target === el) closeSheet(); break;
      case 'sheetClose': closeSheet(); bld = null; break;
      case 'builder': openBuilder(c, d.fid); break;
      case 'bChip': {
        const g = d.g, v = d.v;
        if (g === 'area') { bld.area.has(v) ? bld.area.delete(v) : bld.area.add(v); el.classList.toggle('on'); }
        else { bld[g] = bld[g] === v ? '' : v; el.parentNode.querySelectorAll('.bchip').forEach(x => x.classList.toggle('on', x === el && bld[g] === v)); }
        bUpdate(); break;
      }
      case 'bInsert': {
        const t = bText(bld); if (!t) { toast('Select component or finding first'); break; }
        const fi = c.findings.find(x => x.id === d.fid), old = (fi.text || '').trim();
        fi.text = old ? old + '\n' + t : t; dirtyF.add(fi); await flush(); bld = null; closeSheet(); render(); break;
      }
      case 'toastAct': { const fn = toastFn; $('#toast').hidden = true; toastFn = null; fn?.(); break; }
      case 'delFinding': {
        const f = c.findings.find(x => x.id === d.fid);
        if (!confirm(`Delete ${fNo(f)}? Its photos remain as evidence photos of the checklist item.`)) break;
        const ph = c.photos.filter(p => p.findingId === f.id); ph.forEach(p => { p.findingId = null; });
        await savePhotoMetas(ph);
        await tx(['findings'], 'readwrite', t => { t.objectStore('findings').delete(f.id); });
        c.findings = c.findings.filter(x => x.id !== f.id); await touch();
        location.hash = `#/s/${c.s.id}/i/${f.itemId}`; break;
      }
      case 'closeSession': {
        await flush(); const iss = checkIssues(c);
        if (iss.count && !c.s.closeReason?.trim()) { toast('Reason for open items required'); break; }
        if (!iss.count) c.s.closeReason = '';
        c.s.closedAt = nowISO(); await touch(); render(); break;
      }
      case 'reopen': c.s.closedAt = null; await touch(); render(); break;
      case 'buildZip': await buildZip(+d.idx || 0); break;
      case 'shareZip': await shareZip(); break;
      case 'buildReport': {
        busy('Creating finding report …');
        const sc = rptScope(c); if (!sc.fs.length) { busy(false); toast('No findings in this selection'); break; }
        if (reportReady) URL.revokeObjectURL(reportReady.url);
        try { const blob = await buildReportPDF(c, { findings: sc.fs, label: sc.label }); reportReady = { sid: c.s.id, blob, name: reportName(c.s, sc.part), url: URL.createObjectURL(blob), fids: sc.fs.map(f => f.id), part: sc.part }; }
        finally { busy(false); }
        render(); break;
      }
      case 'shareReport': {
        const x = reportReady, file = new File([x.blob], x.name, { type: 'application/pdf' });
        let done = false;
        try { if (navigator.canShare?.({ files: [file] })) await navigator.share({ files: [file], title: x.name }); else window.open(x.url, '_blank'); done = true; }
        catch (err) { if (err.name !== 'AbortError') toast('Share failed: ' + err.message); }
        if (done) { // erst nach erfolgreichem Teilen als gesendet markieren
          const t = nowISO(); for (const f of c.findings) if (x.fids.includes(f.id) && !f.sentAt) { f.sentAt = t; await put('findings', f); }
          if (x.part) c.s.reportSeq = Math.max(c.s.reportSeq || 0, x.part);
          await touch(); render(); toast(`${x.fids.length} finding(s) marked as sent`);
        }
        break;
      }
      case 'vMakeFinding': await findingFromPhoto(c.photos.find(x => x.id === viewer.pid)); break;
      case 'openReport': window.open(reportReady.url, '_blank'); break;
      case 'rptDiscard': URL.revokeObjectURL(reportReady.url); reportReady = null; render(); break;
      case 'rptNew': rptOnlyNew = d.v === '1'; rptSel = null; render(); break;
      case 'rptAll': rptSel = null; render(); break;
      case 'rptItem': case 'rptGrp': {
        const ids = [...new Set(rptBase(c).map(f => f.itemId))], L = leaves(c.s).filter(l => ids.includes(l.id));
        const tgt = a === 'rptItem' ? [d.v] : L.filter(l => (l.group ? l.group.id : l.id) === d.v).map(l => l.id);
        const sel = rptSel ? new Set(rptSel) : new Set(ids), chk = el.checked;
        for (const id of tgt) chk ? sel.add(id) : sel.delete(id);
        rptSel = ids.every(id => sel.has(id)) ? null : sel; render(); break;
      }
      case 'rptResetSent': {
        if (!confirm('Mark all findings as not shared? The next "Only new" report will contain all findings again.')) break;
        for (const f of c.findings) if (f.sentAt) { f.sentAt = null; await put('findings', f); }
        c.s.reportSeq = 0; await touch(); render(); break;
      }
      case 'downloadZip': downloadZip(); break;
      case 'delSession': {
        const exp = c.s.exportedAt && c.s.modifiedAt <= c.s.exportedAt;
        if (!confirm(`Permanently delete Physical ${c.s.reg} with ${c.photos.length} photos?`)) break;
        if (!exp && !confirm('WARNING: The current state has NOT been exported. Delete anyway?')) break;
        await deleteSession(); break;
      }
      case 'delPhotos': {
        const exp = c.s.exportedAt && c.s.modifiedAt <= c.s.exportedAt;
        if (!confirm(`Permanently delete all ${c.photos.length} photos of ${c.s.reg}? Findings and checklist are kept.`)) break;
        if (!exp && !confirm('WARNING: The current state has NOT been exported. Delete photos anyway?')) break;
        await deletePhotos(); break;
      }
      case 'vClose': closeViewer(); break;
      case 'vOrig': await openViewer(viewer.pid, viewer.ctx, !viewer.orig); break;
      case 'vEdit': await openEditor(viewer.pid); break;
      case 'edTool': edTool = d.v; edBar(); break;
      case 'edColor': edColor = d.v; edBar(); break;
      case 'edUndo': ed.shapes.pop(); edDraw(); edBar(); break;
      case 'edClear': ed.shapes = []; edDraw(); edBar(); break;
      case 'edCancel': closeEditor(); break;
      case 'edSave': await edSave(); break;
      case 'vPrev': await viewerStep(-1); break;
      case 'vNext': await viewerStep(1); break;
      case 'vDel': {
        if (!confirm('Delete photo?')) break;
        const list = viewerList(), i = list.findIndex(x => x.id === viewer.pid), nxt = list[i + 1] || list[i - 1];
        const p = c.photos.find(x => x.id === viewer.pid); const ctx = viewer.ctx;
        await deletePhotos([p]);
        if (nxt) await openViewer(nxt.id, ctx); else closeViewer();
        break;
      }
    }
  } catch (err) { console.error(err); toast('Error: ' + err.message); }
});

async function onField(el, commit) {
  const f = el.dataset.field, c = cur; if (!f || !c) return;
  const v = el.type === 'checkbox' ? el.checked : el.value;
  const fi = el.dataset.fid && c.findings.find(x => x.id === el.dataset.fid);
  switch (f) {
    case 'naReason': itemState(c.s, el.dataset.id).reason = v; sessDirty = true; schedule(); if (commit) { await flush(); render(); } break;
    case 'itemNote': itemState(c.s, el.dataset.id).note = v; sessDirty = true; schedule(); break;
    case 'prep': if (commit) { (c.s.prep ||= {})[el.dataset.id] = v; v ? prepOpen.add(el.dataset.id) : prepOpen.delete(el.dataset.id); await touch(); render(); } break; // frisch angehakt: einmal aufklappen
    case 'prepNote': c.s.prepNote = v; sessDirty = true; schedule(); break;
    case 'closeReason': c.s.closeReason = v; sessDirty = true; schedule(); break;
    case 'fText': fi.text = v; dirtyF.add(fi); schedule(); break;
    case 'fWO': fi.wo = v.trim(); dirtyF.add(fi); schedule(); break;
    case 'fRect': fi.rect = v; dirtyF.add(fi); schedule(); break;
    case 'fRectified': if (commit) { fi.rectified = v; await put('findings', fi); await touch(); render(); } break;
    case 'fItem': if (commit) {
      fi.itemId = v; const ph = c.photos.filter(p => p.findingId === fi.id); ph.forEach(p => { p.itemId = v; });
      await savePhotoMetas(ph); await put('findings', fi); await touch(); render(); toast(`${fNo(fi)} moved to ${v}`);
    } break;
    case 'sm_area': case 'sm_name': case 'sm_pn': case 'sm_sn': case 'sm_desc': case 'sm_row': case 'sm_side': {
      const sm = c.s.samples.find(x => x.id === el.dataset.sid), k = f.slice(3), val = typeof v === 'string' ? v.trim() : v;
      if (k === 'area' && sm.kind === 'eel') { if (!commit || val === (sm.area || '4.1.1')) break; const sq = c.s.sampleSeq ||= {}, ok = smKey('eel', sm.area); if (sq[ok] === sm.num) sq[ok]--; // frei gewordene letzte Nr. zurückgeben
        sm.num = nextSmNum(c.s, 'eel', val); sm.area = val; await touch(); render(); break; } // neuer Bereich -> neue Nr.
      sm[k] = val; sessDirty = true; schedule(); break;
    }
    case 'vReport': if (commit) {
      const p = c.photos.find(x => x.id === viewer.pid), fp = c.photos.filter(x => x.findingId === p.findingId);
      if (!fp.some(x => x.inReport)) { const d0 = reportPhotos(c, p.findingId)[0]; if (d0) d0.inReport = true; } // Default explizit machen
      p.inReport = v; await savePhotoMetas(fp); await touch(); reportReady = null;
    } break;
    case 'vNote': { const p = c.photos.find(x => x.id === viewer.pid); p.note = v; if (commit) { await savePhotoMetas([p]); await touch(); } break; }
    case 'vItem': if (commit) {
      const p = c.photos.find(x => x.id === viewer.pid); p.itemId = v;
      const fd = p.findingId && c.findings.find(x => x.id === p.findingId);
      if (fd && fd.itemId !== v) p.findingId = null;
      p.sampleId = null; p.docId = null;
      await savePhotoMetas([p]); await touch(); closeViewer(); toast(`Photo moved to ${v}`);
    } break;
    case 'vFinding': if (commit) {
      const p = c.photos.find(x => x.id === viewer.pid);
      if (v === '__new') { await findingFromPhoto(p); break; }
      p.findingId = v || null;
      if (v) p.itemId = c.findings.find(x => x.id === v).itemId;
      await savePhotoMetas([p]); await touch(); closeViewer(); toast(v ? 'Photo assigned to finding' : 'Photo set as evidence photo');
    } break;
  }
}
document.addEventListener('toggle', e => { const k = e.target.dataset?.pk; if (k) e.target.open ? prepOpen.add(k) : prepOpen.delete(k); }, true);
document.addEventListener('input', e => { const k = e.target.dataset?.b; if (k && bld) { bld[k] = e.target.value; bUpdate(); } });
document.addEventListener('input', e => { if (e.target.dataset.field) onField(e.target, false).catch(console.error); });
document.addEventListener('change', e => { if (e.target.dataset.field) onField(e.target, true).catch(err => toast('Error: ' + err.message)); });

$('#supIn').addEventListener('change', async () => {
  const inp = $('#supIn'), files = [...inp.files]; inp.value = '';
  const ctx = capture; capture = null;
  if (!files.length || !ctx?.support) return;
  busy('Saving document …');
  try { await addSupport(files, ctx.support); } catch (err) { console.error(err); toast('Document not saved: ' + err.message); } finally { busy(false); }
});
for (const id of ['camIn', 'libIn']) {
  const inp = $('#' + id);
  inp.addEventListener('change', async () => {
    const files = [...inp.files]; inp.value = '';
    const ctx = capture; capture = null;
    if (!files.length || !ctx) return;
    try { await addPhotos(files, ctx); } catch (err) { console.error(err); toast('Photo not saved: ' + err.message); }
  });
}

// Wischen im Foto-Viewer
let tx0 = null;
$('#viewer').addEventListener('touchstart', e => { if (e.target.closest('.v-img')) tx0 = e.touches[0].clientX; }, { passive: true });
$('#viewer').addEventListener('touchend', e => {
  if (tx0 === null) return; const dx = e.changedTouches[0].clientX - tx0; tx0 = null;
  if (Math.abs(dx) > 60) viewerStep(dx < 0 ? 1 : -1);
}, { passive: true });

window.addEventListener('hashchange', async () => { if (!location.hash.endsWith('/prep')) prepOpen.clear(); await flush(); closeEditor(); if (viewer) { const el = $('#viewer'); el.hidden = true; el.innerHTML = ''; if (viewer.url) URL.revokeObjectURL(viewer.url); viewer = null; document.body.classList.remove('noscroll'); } closeSheet(); render(); });
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') flush(); });

if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(reg => {
    // iOS prüft bei Home-Screen-Apps selten auf Updates -> beim Öffnen/Zurückkehren aktiv prüfen
    reg.update().catch(() => {});
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') reg.update().catch(() => {}); });
    reg.addEventListener('updatefound', () => {
      const w = reg.installing;
      w?.addEventListener('statechange', () => {
        if (w.state === 'installed' && navigator.serviceWorker.controller) toast('Update available', 'Reload', () => location.reload());
      });
    });
  }).catch(() => {});
}
navigator.storage?.persist?.().catch(() => {});
warnLowSpace();
render();
