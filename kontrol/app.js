/* ============================================================
   كنترول النقل — المعاهد الأزهرية 2027
   نسخة ويب تعمل على الموبايل — بيانات محلية على الجهاز
   ============================================================ */

const STORE_KEY = window.KONTROL_STORE || 'kontrol2027.v1';
const TERMS = [
  { id: 't1', name: 'الفصل الدراسي الأول' },
  { id: 't2', name: 'الفصل الدراسي الثاني' },
  { id: 'year', name: 'العام كله' }
];
const ABSENT = 'غ';

/* ---------- الاتصال بقاعدة البيانات أونلاين ---------- */
const SUPABASE_URL = 'https://kjwplewusymohcbvmibb.supabase.co';
const SUPABASE_KEY = 'sb_publishable_tETvGKusOimctFy7aCs1KQ_l4bZ-Dmw';
const EMAIL_DOMAIN = '@kontrol.local';
const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

const STAGES = [
  { id: 'p', name: 'الابتدائي' },
  { id: 'm', name: 'الإعدادي' },
  { id: 's', name: 'الثانوي' }
];

const GRADES = [
  { id: 'p1', stage: 'p', name: 'الأول الابتدائي' },
  { id: 'p2', stage: 'p', name: 'الثاني الابتدائي' },
  { id: 'p3', stage: 'p', name: 'الثالث الابتدائي' },
  { id: 'p4', stage: 'p', name: 'الرابع الابتدائي' },
  { id: 'p5', stage: 'p', name: 'الخامس الابتدائي' },
  { id: 'p6', stage: 'p', name: 'السادس الابتدائي' },
  { id: 'm1', stage: 'm', name: 'الأول الإعدادي' },
  { id: 'm2', stage: 'm', name: 'الثاني الإعدادي' },
  { id: 'm3', stage: 'm', name: 'الثالث الإعدادي' },
  { id: 's1', stage: 's', name: 'الأول الثانوي' },
  { id: 's2', stage: 's', name: 'الثاني الثانوي' },
  { id: 's3', stage: 's', name: 'الثالث الثانوي' }
];

const SUBJECTS = {
  p: ['القرآن الكريم', 'القرآن الكريم شفوي', 'اللغة العربية والخط', 'التربية الإسلامية',
    'الرياضيات', 'العلوم', 'اللغة الإنجليزية', 'الدراسات الاجتماعية',
    'تكنولوجيا المعلومات', 'المهارات المهنية', 'القيم واحترام الآخر',
    'التربية الفنية', 'التربية الرياضية', 'التوكاتسو', 'المستوى الرفيع'],
  m: ['القرآن الكريم تحريري', 'القرآن الكريم شفوي', 'الفقه', 'التفسير', 'الحديث',
    'التوحيد', 'النحو', 'الصرف', 'البلاغة', 'المطالعة والنصوص', 'الأدب',
    'اللغة الأجنبية الأولى', 'اللغة الأجنبية الثانية', 'الدراسات الاجتماعية',
    'الرياضيات', 'العلوم', 'الحاسب الآلي', 'التربية الفنية', 'المستوى الرفيع'],
  s: ['القرآن الكريم تحريري', 'القرآن الكريم شفوي', 'الفقه', 'التفسير', 'الحديث',
    'التوحيد', 'النحو', 'الصرف', 'البلاغة', 'الأدب', 'المطالعة والإنشاء',
    'اللغة الأجنبية الأولى', 'اللغة الأجنبية الثانية', 'التاريخ', 'الجغرافيا',
    'الفلسفة والمنطق', 'علم النفس', 'الرياضيات', 'الفيزياء', 'الكيمياء',
    'الأحياء', 'الحاسب الآلي', 'المستوى الرفيع']
};

const COMPS = {
  p: [
    { key: 'tasks', name: 'المهام', max: 20 },
    { key: 'attend', name: 'المواظبة', max: 10 },
    { key: 'm1', name: 'الشهر الأول', max: 15 },
    { key: 'm2', name: 'الشهر الثاني', max: 15 },
    { key: 'final', name: 'الامتحان', max: 40 }
  ],
  m: [
    { key: 'work', name: 'أعمال السنة', max: 20 },
    { key: 'final', name: 'الامتحان', max: 80 }
  ],
  s: [
    { key: 'work', name: 'أعمال السنة', max: 20 },
    { key: 'final', name: 'الامتحان', max: 80 }
  ]
};

/* ---------------- state ---------------- */
let S = null;
let session = null;
let booting = true;
let ui = { grade: null, section: null, term: 't1', subject: null, student: null, q: '', detail: false, subjGrade: null };

function uid(p) { return p + Math.random().toString(36).slice(2, 8) + Date.now().toString(36).slice(-4); }
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
function num(v) { const n = parseFloat(v); return isNaN(n) ? null : n; }
function fmt(n, d) { if (n == null || isNaN(n)) return '—'; return (Math.round(n * 100) / 100).toFixed(d == null ? 1 : d).replace(/\.0$/, ''); }

function blank() {
  const st = {
    version: 1,
    org: { region: '', edara: '', institute: '', year: '2027', principal: '', control: '' },
    settings: { passPct: 50, secondRoundMax: 2, rankScope: 'section', comps: JSON.parse(JSON.stringify(COMPS)) },
    users: [],
    sections: [],
    subjects: [],
    students: [],
    marks: {}
  };
  GRADES.forEach(g => {
    SUBJECTS[g.stage].forEach(nm => {
      st.subjects.push({ id: uid('s'), grade: g.id, name: nm });
    });
  });
  return st;
}

function load() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    S = raw ? JSON.parse(raw) : null;
  } catch (e) { S = null; }
  if (!S || !S.version) S = emptyState();
}
function save() { if (S) localStorage.setItem(STORE_KEY, JSON.stringify(S)); }

function emptyState() {
  return {
    version: 2,
    org: { region: '', edara: '', institute: '', year: '2027', principal: '', control: '' },
    settings: { passPct: 50, secondRoundMax: 2, rankScope: 'section', comps: JSON.parse(JSON.stringify(COMPS)) },
    users: [], sections: [], subjects: [], students: [], marks: {}
  };
}

function toast(msg, bad) {
  const d = document.createElement('div');
  d.textContent = msg;
  d.style.cssText = 'position:fixed;left:50%;transform:translateX(-50%);bottom:84px;z-index:99;padding:10px 16px;border-radius:12px;font-size:14px;color:#fff;background:' + (bad ? '#b3262e' : '#1c7a4c') + ';box-shadow:0 6px 18px rgba(0,0,0,.2)';
  document.body.appendChild(d);
  setTimeout(() => d.remove(), bad ? 4000 : 2000);
}

async function pullAll() {
  const { data: row } = await sb.from('settings').select('data').eq('id', 1).maybeSingle();
  const d = (row && row.data) || {};
  const fresh = emptyState();
  fresh.org = Object.assign(fresh.org, d.org || {});
  if (d.settings) {
    fresh.settings.passPct = d.settings.passPct != null ? d.settings.passPct : fresh.settings.passPct;
    fresh.settings.secondRoundMax = d.settings.secondRoundMax != null ? d.settings.secondRoundMax : fresh.settings.secondRoundMax;
    fresh.settings.rankScope = d.settings.rankScope || fresh.settings.rankScope;
    if (d.settings.comps) fresh.settings.comps = d.settings.comps;
  }
  const [sec, sub, stu, mk, pr] = await Promise.all([
    sb.from('sections').select('*'),
    sb.from('subjects').select('*'),
    sb.from('students').select('*'),
    sb.from('marks').select('*'),
    sb.from('profiles').select('*')
  ]);
  fresh.sections = (sec.data || []).map(r => ({ id: r.id, grade: r.grade, name: r.name }));
  fresh.subjects = (sub.data || []).map(r => ({ id: r.id, grade: r.grade, name: r.name }));
  fresh.students = (stu.data || []).map(r => ({
    id: r.id, name: r.name, code: r.code || '', grade: r.grade, section: r.section || '',
    gender: r.gender || 'ذكر', sight: r.sight || 'مبصر', nationality: r.nationality || '',
    religion: r.religion || '', status: r.status || 'مقيد', nationalId: r.national_id || '',
    birth: r.birth || '', notes: r.notes || ''
  }));
  fresh.marks = {};
  (mk.data || []).forEach(r => {
    const a = fresh.marks[r.student_id] || (fresh.marks[r.student_id] = {});
    const b = a[r.term] || (a[r.term] = {});
    b[r.subject_id] = r.vals;
  });
  fresh.users = (pr.data || []).map(r => ({ id: r.id, u: r.username, name: r.full_name || r.username, role: r.role }));
  S = fresh;
  save();
}

async function saveSettings() {
  const { error } = await sb.from('settings').update({ data: { org: S.org, settings: S.settings } }).eq('id', 1);
  if (error) toast('تعذر حفظ الإعدادات: ' + error.message, true);
}

async function ensureSeed() {
  if (S.subjects.length) return;
  const rows = [];
  GRADES.forEach(g => SUBJECTS[g.stage].forEach((nm, i) => rows.push({ grade: g.id, name: nm, ord: i })));
  const { error } = await sb.from('subjects').insert(rows);
  if (error) { toast('تعذر تجهيز المواد: ' + error.message, true); return; }
  await pullAll();
}

/* ---------------- auth ---------------- */
const ROLE_NAMES = { admin: 'مدير الكنترول', entry: 'مدخل بيانات', viewer: 'مشاهد فقط' };
function can(action) {
  const r = session && session.role;
  if (!r) return false;
  if (r === 'admin') return true;
  if (r === 'entry') return ['students', 'grades', 'results', 'prints'].includes(action);
  if (r === 'viewer') return ['results', 'prints'].includes(action);
  return false;
}

async function startSession() {
  const { data: { user } } = await sb.auth.getUser();
  if (!user) { session = null; booting = false; renderLogin(); return; }
  const { data: prof } = await sb.from('profiles').select('*').eq('id', user.id).maybeSingle();
  if (!prof || prof.active === false) {
    await sb.auth.signOut();
    session = null;
    booting = false;
    renderLogin('الحساب موقوف — كلّم مدير الكنترول');
    return;
  }
  session = { id: user.id, name: prof.full_name || prof.username, role: prof.role, u: prof.username };
  await pullAll();
  if (session.role === 'admin') await ensureSeed();
  booting = false;
  route();
}

/* ---------------- lookups ---------------- */
function gradeName(id) { const g = GRADES.find(x => x.id === id); return g ? g.name : ''; }
function gradeStage(id) { const g = GRADES.find(x => x.id === id); return g ? g.stage : 'p'; }
function sectionsOf(gradeId) { return S.sections.filter(s => s.grade === gradeId); }
function subjectsOf(gradeId) { return S.subjects.filter(s => s.grade === gradeId); }
function compsOf(gradeId) { return S.settings.comps[gradeStage(gradeId)] || COMPS.p; }
function subjectMax(gradeId) { return compsOf(gradeId).reduce((a, c) => a + (+c.max || 0), 0); }
function studentsOf(gradeId, sectionId) {
  return S.students.filter(s => s.grade === gradeId && (!sectionId || s.section === sectionId));
}
function defaultGrade() {
  const withSec = GRADES.find(g => S.sections.some(x => x.grade === g.id));
  return (withSec || GRADES[0]).id;
}
function activeTerm() { return ui.term; }

/* ---------------- marks ---------------- */
function getRow(sid, term, subjId) {
  const st = S.marks[sid] || (S.marks[sid] = {});
  const t = st[term] || (st[term] = {});
  return t[subjId] || (t[subjId] = []);
}
function setMark(sid, term, subjId, idx, val) {
  const row = getRow(sid, term, subjId);
  while (row.length < idx) row.push(null);
  row[idx] = val;
  save();
}
function subjectTotal(sid, term, subjId) {
  if (term === 'year') {
    const a = subjectTotal(sid, 't1', subjId);
    const b = subjectTotal(sid, 't2', subjId);
    if (a.absent || b.absent) return { absent: true, total: null };
    if (a.total == null && b.total == null) return { absent: false, total: null };
    return { absent: false, total: (a.total || 0) + (b.total || 0) };
  }
  const row = getRow(sid, term, subjId);
  if (row.includes(ABSENT)) return { absent: true, total: null };
  if (!row.length || row.every(v => v == null || v === '')) return { absent: false, total: null };
  const t = row.reduce((a, v) => a + (num(v) || 0), 0);
  return { absent: false, total: t };
}
function termTotals(sid, term) {
  const gradeId = (S.students.find(s => s.id === sid) || {}).grade;
  const subs = subjectsOf(gradeId);
  let total = 0, max = 0, absentCount = 0, failed = 0, entered = 0;
  const per = {};
  subs.forEach(sb => {
    const r = subjectTotal(sid, term, sb.id);
    per[sb.id] = r;
    const sm = subjectMax(gradeId);
    if (r.absent) { absentCount++; return; }
    if (r.total == null) return;
    entered++;
    total += r.total;
    max += sm;
    if ((r.total / sm) * 100 < S.settings.passPct) failed++;
  });
  const pct = max ? (total / max) * 100 : null;
  let status;
  if (!entered && absentCount) status = 'متخلف';
  else if (!entered) status = 'لم تُدخل';
  else if (failed === 0) status = 'ناجح';
  else if (failed <= S.settings.secondRoundMax) status = 'دور ثان';
  else status = 'راسب';
  return { total, max, pct, failed, absentCount, entered, status, per };
}
function yearTotals(sid) {
  const a = termTotals(sid, 't1'), b = termTotals(sid, 't2');
  const total = (a.total || 0) + (b.total || 0);
  const max = (a.max || 0) + (b.max || 0);
  const pct = max ? (total / max) * 100 : null;
  let status;
  const entered = a.entered + b.entered;
  if (!entered) status = (a.absentCount || b.absentCount) ? 'متخلف' : 'لم تُدخل';
  else {
    const failed = Math.max(a.failed, b.failed);
    if (failed === 0) status = 'ناجح';
    else if (failed <= S.settings.secondRoundMax) status = 'دور ثان';
    else status = 'راسب';
  }
  return { total, max, pct, status, failed: Math.max(a.failed, b.failed), entered };
}
function totalsFor(sid, term) { return term === 'year' ? yearTotals(sid) : termTotals(sid, term); }

function rankedStudents(gradeId, sectionId, term) {
  const list = studentsOf(gradeId, sectionId).map(st => {
    const t = totalsFor(st.id, term);
    return { st, ...t };
  });
  const scope = S.settings.rankScope;
  const pool = scope === 'section' ? list : studentsOf(gradeId, null).map(st => {
    const t = totalsFor(st.id, term);
    return { st, ...t };
  });
  pool.sort((a, b) => (b.total || 0) - (a.total || 0));
  let rank = 0, prev = null;
  pool.forEach((r, i) => {
    if (r.total !== prev) { rank = i + 1; prev = r.total; }
    r.rank = rank;
  });
  const map = {};
  pool.forEach(r => map[r.st.id] = r);
  return list.map(r => ({ ...r, rank: map[r.st.id] ? map[r.st.id].rank : null }))
    .sort((a, b) => (a.st.name || '').localeCompare(b.st.name || '', 'ar'));
}

/* ---------------- router ---------------- */
const routes = {
  home: viewHome,
  students: viewStudents,
  student: viewStudent,
  grades: viewGrades,
  results: viewResults,
  prints: viewPrints,
  settings: viewSettings,
  users: viewUsers,
  backup: viewBackup
};

function route() {
  if (booting) return;
  if (!S) S = emptyState();
  if (!session) return renderLogin();
  const h = location.hash.replace(/^#\/?/, '') || 'home';
  const [name, arg] = h.split('/');
  const fn = routes[name] || viewHome;
  renderShell(fn(arg));
}

function go(path) { location.hash = '#/' + path; }

/* ---------------- chrome ---------------- */
function renderLogin(errMsg) {
  document.getElementById('app').innerHTML = `
  <div class="auth-wrap"><div class="auth-card">
    <div class="auth-logo">◈</div>
    <h1>كنترول النقل</h1>
    <div class="sub">${esc((S && S.org.institute) || 'المعاهد الأزهرية')} — ${esc((S && S.org.year) || '2027')}</div>
    <label>اسم المستخدم</label><input id="lg-u" autocomplete="username">
    <label>كلمة السر</label><input id="lg-p" type="password" autocomplete="current-password">
    <div class="auth-err" id="lg-err">${esc(errMsg || '')}</div>
    <button class="btn block" id="lg-go">دخول</button>
    <div class="note" style="text-align:center;margin-top:12px">البيانات محفوظة على السيرفر — كل مستخدم بصلاحيته.</div>
  </div></div>`;
  const submit = async () => {
    const u = document.getElementById('lg-u').value.trim().toLowerCase();
    const p = document.getElementById('lg-p').value;
    const err = document.getElementById('lg-err');
    if (!u || !p) { err.textContent = 'اكتب اسم المستخدم وكلمة السر'; return; }
    err.textContent = '...';
    const email = u.indexOf('@') > -1 ? u : u + EMAIL_DOMAIN;
    const { error } = await sb.auth.signInWithPassword({ email, password: p });
    if (error) { err.textContent = 'اسم المستخدم أو كلمة السر غير صحيحة'; return; }
    await startSession();
  };
  document.getElementById('lg-go').onclick = submit;
  document.getElementById('lg-p').onkeydown = e => { if (e.key === 'Enter') submit(); };
}

function navItems() {
  const items = [
    { r: 'home', ic: '⌂', t: 'الرئيسية' },
    { r: 'students', ic: '☰', t: 'الطلاب', need: 'students' },
    { r: 'grades', ic: '✎', t: 'الدرجات', need: 'grades' },
    { r: 'results', ic: '★', t: 'النتائج', need: 'results' },
    { r: 'prints', ic: '⎙', t: 'الطباعة', need: 'prints' }
  ];
  return items.filter(i => !i.need || can(i.need));
}

function renderShell(html) {
  const cur = (location.hash.replace(/^#\/?/, '') || 'home').split('/')[0];
  const nav = navItems().map(i => `<a href="#/${i.r}" class="${cur === i.r ? 'on' : ''}"><span class="ic">${i.ic}</span>${i.t}</a>`).join('');
  document.getElementById('app').innerHTML = `
    <div class="topbar">
      <button class="icon-btn" id="btn-menu">☰</button>
      <h2>${esc(S.org.institute || 'كنترول النقل')}</h2>
      <div class="who">${esc(session.name)}</div>
    </div>
    <div class="shell">${html}</div>
    <nav class="bottomnav">${nav}</nav>
    <div id="printRoot"></div>`;
  document.getElementById('btn-menu').onclick = openMenu;
}

function openMenu() {
  const admin = session.role === 'admin';
  const box = document.createElement('div');
  box.style.cssText = 'position:fixed;inset:0;background:rgba(6,25,45,.45);z-index:60;display:flex';
  box.innerHTML = `<div style="width:270px;max-width:82%;background:#fff;height:100%;padding:18px 14px;overflow:auto">
    <div style="font-size:16px;margin-bottom:4px">${esc(session.name)}</div>
    <div class="note" style="margin-bottom:16px">${esc(ROLE_NAMES[session.role] || '')}</div>
    <a class="item" href="#/settings" style="text-decoration:none;color:inherit;box-shadow:none;border:1px solid var(--line);margin-bottom:8px"><span class="t"><b>بيانات المعهد والمواد</b><small>المنطقة، الإدارة، توزيع الدرجات</small></span></a>
    ${admin ? `<a class="item" href="#/users" style="text-decoration:none;color:inherit;box-shadow:none;border:1px solid var(--line);margin-bottom:8px"><span class="t"><b>المستخدمون والصلاحيات</b><small>مدير / مدخل بيانات / مشاهد</small></span></a>` : ''}
    <a class="item" href="#/backup" style="text-decoration:none;color:inherit;box-shadow:none;border:1px solid var(--line);margin-bottom:8px"><span class="t"><b>نسخة احتياطية</b><small>تصدير واستيراد البيانات</small></span></a>
    <button class="btn ghost block" id="m-logout" style="margin-top:12px">خروج</button>
  </div>`;
  document.body.appendChild(box);
  box.onclick = e => { if (e.target === box) box.remove(); };
  box.querySelector('#m-logout').onclick = () => { session = null; box.remove(); location.hash = ''; route(); };
  box.querySelectorAll('a').forEach(a => a.addEventListener('click', () => box.remove()));
}

/* ---------------- home ---------------- */
function viewHome() {
  const totalStudents = S.students.length;
  const sections = S.sections.length;
  const grades = new Set(S.students.map(s => s.grade)).size;
  return `
  <div class="stats" style="margin-bottom:12px">
    <div class="stat"><b class="num">${totalStudents}</b><span>طالب</span></div>
    <div class="stat"><b class="num">${sections}</b><span>فصل</span></div>
    <div class="stat"><b class="num">${grades}</b><span>صف فيه طلاب</span></div>
    <div class="stat"><b class="num">${S.users.length}</b><span>مستخدم</span></div>
  </div>
  <div class="tiles">
    ${can('students') ? `<a class="tile" href="#/students"><span class="ic">☰</span><b>الطلاب</b><small>إضافة وتعديل وبيانات الطالب</small></a>` : ''}
    ${can('grades') ? `<a class="tile" href="#/grades"><span class="ic">✎</span><b>إدخال الدرجات</b><small>بالفصل والمادة والفصل الدراسي</small></a>` : ''}
    <a class="tile" href="#/results"><span class="ic">★</span><b>النتائج</b><small>المجموع والنسبة والترتيب</small></a>
    <a class="tile" href="#/prints"><span class="ic">⎙</span><b>الطباعة</b><small>شيت الدرجات، كشف النتيجة، الإحصاء</small></a>
  </div>
  <div class="card" style="margin-top:12px">
    <h3>الخطوات</h3>
    <div class="note">
      ١. ${can('students') ? '<a href="#/students">أضف الطلاب</a>' : 'الطلاب'} لكل صف وفصل.<br>
      ٢. ${can('grades') ? '<a href="#/grades">أدخل الدرجات</a>' : 'الدرجات'} مادة مادة.<br>
      ٣. راجع ${'<a href="#/results">النتائج</a>'} ثم اطبع من ${'<a href="#/prints">الطباعة</a>'}.
    </div>
  </div>`;
}

/* ---------------- students ---------------- */
function viewStudents() {
  if (!can('students') && !can('results')) return '<div class="card">لا تملك صلاحية عرض الطلاب.</div>';
  const q = ui.q.trim();
  const list = S.students.filter(s => !q || (s.name || '').includes(q) || (s.code || '').includes(q) || (s.nationalId || '').includes(q));
  const rows = list.slice(0, 300).map(s => `
    <div class="item" data-act="open-student" data-id="${s.id}">
      <span class="t"><b>${esc(s.name)}</b><small>${esc(gradeName(s.grade))}${s.section ? ' — ' + esc((S.sections.find(x => x.id === s.section) || {}).name || '') : ''}${s.code ? ' — كود ' + esc(s.code) : ''}</small></span>
      <span class="go">›</span>
    </div>`).join('');
  return `
  <div class="card">
    <div class="row">
      <input id="st-q" placeholder="بحث بالاسم أو الكود أو الرقم القومي" value="${esc(ui.q)}">
      ${can('students') ? '<button class="btn" data-act="new-student">إضافة طالب</button>' : ''}
    </div>
  </div>
  <div class="list">${rows || '<div class="empty">لا يوجد طلاب بعد</div>'}</div>
  ${can('students') ? `<div class="card" style="margin-top:12px">
    <h3>استيراد طلاب <span class="hint">— كل سطر: الاسم، والكود اختياري</span></h3>
    <div class="grid two">
      <label class="field"><span>الصف</span><select id="imp-grade">${GRADES.map(g => `<option value="${g.id}">${g.name}</option>`).join('')}</select></label>
      <label class="field"><span>الفصل</span><select id="imp-section"><option value="">— بدون —</option></select></label>
    </div>
    <label class="field" style="margin-top:8px"><span>الأسماء</span>
      <textarea id="imp-text" rows="5" placeholder="أحمد محمد علي، 1001&#10;محمود سيد حسن"></textarea>
    </label>
    <button class="btn" style="margin-top:10px" data-act="import-students">استيراد</button>
  </div>` : ''}
  ${list.length > 300 ? `<div class="note" style="text-align:center;margin-top:10px">يتم عرض أول ٣٠٠ — ضيّق البحث.</div>` : ''}`;
}

function viewStudent(id) {
  const isNew = id === 'new';
  const st = isNew ? { id: uid('st'), name: '', grade: defaultGrade(), section: '', code: '', nationalId: '', birth: '', gender: 'ذكر', sight: 'مبصر', health: '', nationality: 'مصري', religion: '', status: 'مقيد', notes: '' }
    : S.students.find(x => x.id === id);
  if (!st) return '<div class="card">الطالب غير موجود</div>';
  const readOnly = !can('students');
  const gradeOpts = GRADES.map(g => `<option value="${g.id}" ${st.grade === g.id ? 'selected' : ''}>${g.name}</option>`).join('');
  const secOpts = ['<option value="">— بدون —</option>'].concat(
    sectionsOf(st.grade).map(s => `<option value="${s.id}" ${st.section === s.id ? 'selected' : ''}>${esc(s.name)}</option>`)
  ).join('');
  return `
  <div class="card">
    <h3>${isNew ? 'طالب جديد' : 'بيانات الطالب'}</h3>
    <div class="grid two">
      <label class="field"><span>اسم الطالب</span><input id="f-name" value="${esc(st.name)}" ${readOnly ? 'disabled' : ''}></label>
      <label class="field"><span>كود الطالب</span><input id="f-code" value="${esc(st.code)}" ${readOnly ? 'disabled' : ''}></label>
      <label class="field"><span>الصف</span><select id="f-grade" ${readOnly ? 'disabled' : ''}>${gradeOpts}</select></label>
      <label class="field"><span>الفصل</span><select id="f-section" ${readOnly ? 'disabled' : ''}>${secOpts}</select></label>
      <label class="field"><span>الرقم القومي</span><input id="f-nid" value="${esc(st.nationalId)}" class="num" ${readOnly ? 'disabled' : ''}></label>
      <label class="field"><span>تاريخ الميلاد</span><input id="f-birth" type="date" value="${esc(st.birth)}" ${readOnly ? 'disabled' : ''}></label>
      <label class="field"><span>النوع</span><select id="f-gender" ${readOnly ? 'disabled' : ''}>
        <option ${st.gender === 'ذكر' ? 'selected' : ''}>ذكر</option><option ${st.gender === 'أنثى' ? 'selected' : ''}>أنثى</option></select></label>
      <label class="field"><span>الإبصار</span><select id="f-sight" ${readOnly ? 'disabled' : ''}>
        <option ${st.sight === 'مبصر' ? 'selected' : ''}>مبصر</option><option ${st.sight === 'كفيف' ? 'selected' : ''}>كفيف</option></select></label>
      <label class="field"><span>الجنسية</span><input id="f-nat" value="${esc(st.nationality)}" ${readOnly ? 'disabled' : ''}></label>
      <label class="field"><span>المذهب</span><input id="f-rel" value="${esc(st.religion)}" ${readOnly ? 'disabled' : ''}></label>
      <label class="field"><span>حالة القيد</span><select id="f-status" ${readOnly ? 'disabled' : ''}>
        ${['مقيد', 'منقول', 'وافد', 'مؤجل'].map(x => `<option ${st.status === x ? 'selected' : ''}>${x}</option>`).join('')}</select></label>
      <label class="field"><span>ملاحظات</span><input id="f-notes" value="${esc(st.notes)}" ${readOnly ? 'disabled' : ''}></label>
    </div>
    ${readOnly ? '' : `<div class="row" style="margin-top:14px">
      <button class="btn" data-act="save-student" data-id="${st.id}" data-new="${isNew ? 1 : 0}">حفظ</button>
      ${isNew ? '' : `<button class="btn danger" data-act="del-student" data-id="${st.id}">حذف</button>`}
      <span class="spacer"></span><button class="btn ghost" data-act="back">رجوع</button>
    </div>`}
  </div>`;
}

/* ---------------- grades entry ---------------- */
function pickerBar(extra, terms) {
  const grade = ui.grade || defaultGrade();
  const secs = sectionsOf(grade);
  const sec = ui.section || '';
  ui.grade = grade; ui.section = sec || null;
  return `
  <div class="card">
    <div class="grid two">
      <label class="field"><span>الصف</span><select id="pick-grade">${GRADES.map(g => `<option value="${g.id}" ${grade === g.id ? 'selected' : ''}>${g.name}</option>`).join('')}</select></label>
      <label class="field"><span>الفصل</span><select id="pick-section"><option value="" ${sec ? '' : 'selected'}>كل الفصول</option>${secs.map(s => `<option value="${s.id}" ${sec === s.id ? 'selected' : ''}>${esc(s.name)}</option>`).join('')}</select></label>
    </div>
    <div class="seg" style="margin-top:10px">
      ${(terms || TERMS).map(t => `<button data-act="set-term" data-term="${t.id}" class="${ui.term === t.id ? 'on' : ''}">${t.name}</button>`).join('')}
    </div>
    ${extra || ''}
  </div>`;
}

function viewGrades() {
  if (!can('grades')) return '<div class="card">لا تملك صلاحية إدخال الدرجات.</div>';
  const grade = ui.grade || defaultGrade();
  const secs = sectionsOf(grade);
  if (!secs.length) {
    return pickerBar() + `<div class="card"><div class="empty">مفيش فصول للصف ده. أضف فصل من بيانات المعهد.</div>
      <button class="btn block" data-act="go-settings">فتح الإعدادات</button></div>`;
  }
  const subs = subjectsOf(grade);
  const subj = subs.find(s => s.id === ui.subject) || subs[0];
  if (!subj) return pickerBar() + '<div class="card"><div class="empty">مفيش مواد للصف ده.</div></div>';
  ui.subject = subj.id;
  const comps = compsOf(grade);
  if (ui.term === 'year') ui.term = 't1';
  const term = ui.term;
  const students = studentsOf(grade, ui.section);
  const head = comps.map(c => `<th>${esc(c.name)}<br><span class="num" style="font-size:11px">من ${c.max}</span></th>`).join('');
  const body = students.map(st => {
    const row = getRow(st.id, term, subj.id);
    const cells = comps.map((c, i) => `<td><input class="cell num" inputmode="decimal" data-act="mark" data-sid="${st.id}" data-subj="${subj.id}" data-term="${term}" data-idx="${i}" value="${row[i] == null ? '' : esc(row[i])}"></td>`).join('');
    const absent = row.includes(ABSENT);
    const tot = subjectTotal(st.id, term, subj.id);
    return `<tr class="${absent ? 'absent' : ''}">
      <td class="name">${esc(st.name)}</td>${cells}
      <td class="tot">${absent ? ABSENT : (tot.total == null ? '—' : fmt(tot.total, 2))}</td>
      <td><button class="btn sm ghost" data-act="absent" data-sid="${st.id}" data-subj="${subj.id}" data-term="${term}">${absent ? 'إلغاء' : 'غـ'}</button></td>
    </tr>`;
  }).join('');
  return pickerBar(`
    <label class="field" style="margin-top:10px"><span>المادة</span>
      <select id="pick-subject">${subs.map(s => `<option value="${s.id}" ${subj.id === s.id ? 'selected' : ''}>${esc(s.name)}</option>`).join('')}</select>
    </label>`, [TERMS[0], TERMS[1]]) + `
  <div class="card">
    <h3>${esc(subj.name)} <span class="hint">— الدرجة العظمى ${subjectMax(grade)}</span></h3>
    ${students.length ? `<div class="tablewrap"><table class="data">
      <thead><tr><th>الاسم</th>${head}<th>المجموع</th><th>غياب</th></tr></thead>
      <tbody>${body}</tbody></table></div>` : '<div class="empty">مفيش طلاب في الفصل ده.</div>'}
  </div>`;
}

function viewResults() {
  const grade = ui.grade || defaultGrade();
  const secs = sectionsOf(grade);
  const secId = ui.section || null;
  const list = rankedStudents(grade, secId, ui.term);
  const subs = subjectsOf(grade);
  const mode = `
    <div class="seg" style="margin-bottom:10px">
      <button data-act="res-mode" data-mode="summary" class="${ui.detail ? '' : 'on'}">ملخص</button>
      <button data-act="res-mode" data-mode="subjects" class="${ui.detail ? 'on' : ''}">بالمواد</button>
    </div>`;
  let table;
  if (!ui.detail) {
    table = `<div class="tablewrap"><table class="data">
      <thead><tr><th>الاسم</th><th>المجموع</th><th>النسبة</th><th>النتيجة</th><th>الترتيب</th></tr></thead>
      <tbody>${list.map(r => `<tr>
        <td class="name">${esc(r.st.name)}</td>
        <td class="num tot">${fmt(r.total, 2)}</td>
        <td class="num">${r.pct == null ? '—' : fmt(r.pct, 1) + '%'}</td>
        <td>${statusTag(r.status)}</td>
        <td class="num">${r.rank || '—'}</td>
      </tr>`).join('')}</tbody></table></div>`;
  } else {
    table = `<div class="tablewrap"><table class="data">
      <thead><tr><th>الاسم</th>${subs.map(sb => `<th>${esc(sb.name)}</th>`).join('')}<th>المجموع</th><th>النسبة</th><th>النتيجة</th><th>الترتيب</th></tr></thead>
      <tbody>${list.map(r => `<tr>
        <td class="name">${esc(r.st.name)}</td>
        ${subs.map(sb => {
          const m = r.per ? r.per[sb.id] : subjectTotal(r.st.id, ui.term, sb.id);
          return `<td class="num">${m && m.absent ? ABSENT : (m && m.total != null ? fmt(m.total, 2) : '—')}</td>`;
        }).join('')}
        <td class="num tot">${fmt(r.total, 2)}</td>
        <td class="num">${r.pct == null ? '—' : fmt(r.pct, 1) + '%'}</td>
        <td>${statusTag(r.status)}</td>
        <td class="num">${r.rank || '—'}</td>
      </tr>`).join('')}</tbody></table></div>`;
  }
  return pickerBar() + `
  <div class="card">
    <div class="row" style="margin-bottom:10px">
      <span class="pill">الدرجة العظمى للمادة ${subjectMax(grade)}</span>
      <span class="spacer"></span>
      <button class="btn sm" data-act="print-results">طباعة الشيت</button>
    </div>
    ${mode}
    ${list.length ? table : '<div class="empty">مفيش طلاب لعرض نتائجهم.</div>'}
  </div>`;
}

function statusTag(s) {
  const cls = s === 'ناجح' ? 'ok' : (s === 'راسب' || s === 'متخلف' ? 'bad' : 'warn');
  return `<span class="tag ${cls}">${esc(s || '—')}</span>`;
}

/* ---------------- prints ---------------- */
function viewPrints() {
  const grade = ui.grade || defaultGrade();
  const secs = sectionsOf(grade);
  const students = studentsOf(grade, ui.section || null);
  return pickerBar() + `
  <div class="tiles">
    <button class="tile" data-act="print-results"><span class="ic">⎙</span><b>شيت الدرجات</b><small>كل المواد والمجموع والنتيجة</small></button>
    <button class="tile" data-act="print-stats"><span class="ic">∑</span><b>إحصاء النتائج</b><small>أعداد الناجح والراسب والدور الثاني</small></button>
  </div>
  <div class="card" style="margin-top:12px">
    <h3>كشف نتيجة طالب</h3>
    ${students.length ? `<div class="list">${students.map(st => `
      <div class="item" data-act="print-cert" data-id="${st.id}">
        <span class="t"><b>${esc(st.name)}</b><small>اضغط لطباعة كشف النتيجة</small></span><span class="go">⎙</span>
      </div>`).join('')}</div>` : '<div class="empty">مفيش طلاب في الفصل ده.</div>'}
  </div>`;
}

function orgHead(title, sub) {
  const o = S.org || {};
  const place = [o.edara, o.region].filter(Boolean).join(' — ');
  const line2 = [place, 'العام الدراسي ' + (o.year || '')].filter(Boolean).join(' — ');
  return `<div class="print-head">
    <div class="l1">${esc(o.institute || '')}</div>
    <div class="l2">${esc(line2)}</div>
    <div class="l3">${esc(title)}${sub ? ' — ' + esc(sub) : ''}</div>
  </div>`;
}

function printResults() {
  const grade = ui.grade || defaultGrade();
  const secs = sectionsOf(grade);
  const secId = ui.section || null;
  const secName = (S.sections.find(s => s.id === secId) || {}).name || '';
  const subs = subjectsOf(grade);
  const list = rankedStudents(grade, secId, ui.term);
  const termName = (TERMS.find(t => t.id === ui.term) || {}).name || '';
  const rows = list.map((r, i) => `
    <tr>
      <td class="num">${i + 1}</td>
      <td class="name">${esc(r.st.name)}</td>
      ${subs.map(s => {
        const m = r.per ? r.per[s.id] : subjectTotal(r.st.id, ui.term, s.id);
        return `<td>${m && m.absent ? ABSENT : (m && m.total != null ? fmt(m.total, 2) : '-')}</td>`;
      }).join('')}
      <td>${fmt(r.total, 2)}</td>
      <td>${r.pct == null ? '-' : fmt(r.pct, 1) + '%'}</td>
      <td>${esc(r.status || '-')}</td>
      <td>${r.rank || '-'}</td>
    </tr>`).join('');
  const html = `<div class="print-sheet">
    ${orgHead('شيت درجات ' + gradeName(grade), (secName ? secName + ' — ' : '') + termName)}
    <table class="print">
      <thead><tr><th>م</th><th>اسم الطالب</th>${subs.map(s => `<th>${esc(s.name)}</th>`).join('')}<th>المجموع</th><th>النسبة</th><th>النتيجة</th><th>الترتيب</th></tr></thead>
      <tbody>${rows || '<tr><td colspan="99">لا يوجد طلاب</td></tr>'}</tbody>
    </table>
    <div class="signs"><span>راجعه: ${esc(S.org.control || '................')}</span><span>الكنترول: ................</span><span>يعتمد: ${esc(S.org.principal || '................')}</span></div>
  </div>`;
  doPrint(html);
}

function printCert(studentId) {
  const st = S.students.find(s => s.id === studentId);
  if (!st) return;
  const subs = subjectsOf(st.grade);
  const t = totalsFor(st.id, ui.term);
  const rows = subs.map(s => {
    const m = subjectTotal(st.id, ui.term, s.id);
    return `<tr><td class="name">${esc(s.name)}</td><td>${m.absent ? ABSENT : (m.total != null ? fmt(m.total, 2) : '-')}</td><td>${subjectMax(st.grade)}</td></tr>`;
  }).join('');
  const html = `<div class="print-sheet portrait">
    <div class="cert">
      ${orgHead('كشف نتيجة الطالب', (TERMS.find(x => x.id === ui.term) || {}).name)}
      <div style="display:flex;justify-content:space-between;gap:16px;font-size:12px;margin:10px 0">
        <div>الاسم: <b>${esc(st.name)}</b></div>
        <div>الصف: ${esc(gradeName(st.grade))}</div>
        <div>الفصل: ${esc((S.sections.find(x => x.id === st.section) || {}).name || '-')}</div>
      </div>
      <table class="print"><thead><tr><th>المادة</th><th>الدرجة</th><th>العظمى</th></tr></thead><tbody>${rows}</tbody></table>
      <div style="display:flex;justify-content:space-between;margin-top:10px;font-size:12px">
        <span>المجموع: <b>${fmt(t.total, 2)}</b> من ${fmt(t.max, 0)}</span>
        <span>النسبة: <b>${t.pct == null ? '-' : fmt(t.pct, 1) + '%'}</b></span>
        <span>النتيجة: <b>${esc(t.status || '-')}</b></span>
      </div>
      <div class="signs"><span>شؤون الطلاب</span><span>الكنترول</span><span>يعتمد: ${esc(S.org.principal || '................')}</span></div>
    </div>
  </div>`;
  doPrint(html);
}

function printStats() {
  const grade = ui.grade || defaultGrade();
  const secs = sectionsOf(grade);
  const secId = ui.section || null;
  const list = rankedStudents(grade, secId, ui.term);
  const counts = { 'ناجح': 0, 'دور ثان': 0, 'راسب': 0, 'متخلف': 0, 'لم تُدخل': 0 };
  list.forEach(r => { counts[r.status] = (counts[r.status] || 0) + 1; });
  const boys = list.filter(r => r.st.gender === 'ذكر').length;
  const blind = list.filter(r => r.st.sight === 'كفيف').length;
  const html = `<div class="print-sheet portrait">
    ${orgHead('إحصاء نتائج ' + gradeName(grade), ((S.sections.find(s => s.id === secId) || {}).name ? (S.sections.find(s => s.id === secId) || {}).name + ' — ' : '') + ((TERMS.find(t => t.id === ui.term) || {}).name || ''))}
    <table class="print">
      <thead><tr><th>البيان</th><th>العدد</th></tr></thead>
      <tbody>
        <tr><td class="name">عدد الطلاب</td><td>${list.length}</td></tr>
        <tr><td class="name">بنين</td><td>${boys}</td></tr>
        <tr><td class="name">بنات</td><td>${list.length - boys}</td></tr>
        <tr><td class="name">كفيف</td><td>${blind}</td></tr>
        <tr><td class="name">ناجح</td><td>${counts['ناجح'] || 0}</td></tr>
        <tr><td class="name">دور ثان</td><td>${counts['دور ثان'] || 0}</td></tr>
        <tr><td class="name">راسب</td><td>${counts['راسب'] || 0}</td></tr>
        <tr><td class="name">متخلف (غياب)</td><td>${counts['متخلف'] || 0}</td></tr>
        <tr><td class="name">لم تُدخل درجاته</td><td>${counts['لم تُدخل'] || 0}</td></tr>
      </tbody>
    </table>
    <div class="signs"><span>الكنترول</span><span>يعتمد: ${esc(S.org.principal || '................')}</span></div>
  </div>`;
  doPrint(html);
}

function doPrint(html) {
  const root = document.getElementById('printRoot');
  if (!root) return;
  root.innerHTML = html;
  if (!window.KONTROL_NOPRINT) setTimeout(() => window.print(), 120);
}

/* ---------------- settings ---------------- */
function viewSettings() {
  const admin = session.role === 'admin';
  const comps = S.settings.comps;
  const compBlock = STAGES.map(st => `
    <div style="margin-top:12px">
      <b style="font-weight:normal">${st.name}</b>
      <div class="grid three" style="margin-top:6px">
        ${(comps[st.id] || []).map((c, i) => `
          <label class="field"><span>${esc(c.name)}</span>
            <input class="num" data-act="comp-max" data-stage="${st.id}" data-idx="${i}" value="${c.max}" ${admin ? '' : 'disabled'}>
          </label>`).join('')}
      </div>
    </div>`).join('');
  const secList = S.sections.map(s => `
    <div class="item"><span class="t"><b>${esc(s.name)}</b><small>${esc(gradeName(s.grade))}</small></span>
      ${admin ? `<button class="btn sm ghost" data-act="del-section" data-id="${s.id}">حذف</button>` : ''}</div>`).join('');
  return `
  <div class="card">
    <h3>بيانات المعهد</h3>
    <div class="grid two">
      <label class="field"><span>المنطقة</span><input id="o-region" value="${esc(S.org.region)}" ${admin ? '' : 'disabled'}></label>
      <label class="field"><span>الإدارة</span><input id="o-edara" value="${esc(S.org.edara)}" ${admin ? '' : 'disabled'}></label>
      <label class="field"><span>المعهد</span><input id="o-institute" value="${esc(S.org.institute)}" ${admin ? '' : 'disabled'}></label>
      <label class="field"><span>العام الدراسي</span><input id="o-year" value="${esc(S.org.year)}" ${admin ? '' : 'disabled'}></label>
      <label class="field"><span>مسؤول الكنترول</span><input id="o-control" value="${esc(S.org.control)}" ${admin ? '' : 'disabled'}></label>
      <label class="field"><span>شيخ المعهد</span><input id="o-principal" value="${esc(S.org.principal)}" ${admin ? '' : 'disabled'}></label>
    </div>
    ${admin ? '<button class="btn" style="margin-top:12px" data-act="save-org">حفظ</button>' : ''}
  </div>
  <div class="card">
    <h3>توزيع الدرجات <span class="hint">— لكل مرحلة</span></h3>
    ${compBlock}
    ${admin ? '<button class="btn" style="margin-top:12px" data-act="save-comps">حفظ التوزيع</button>' : ''}
  </div>
  <div class="card">
    <h3>قواعد النتيجة</h3>
    <div class="grid two">
      <label class="field"><span>نسبة النجاح في المادة (%)</span><input class="num" id="r-pass" value="${S.settings.passPct}" ${admin ? '' : 'disabled'}></label>
      <label class="field"><span>أقصى عدد مواد للدور الثاني</span><input class="num" id="r-sr" value="${S.settings.secondRoundMax}" ${admin ? '' : 'disabled'}></label>
    </div>
    ${admin ? '<button class="btn" style="margin-top:12px" data-act="save-rules">حفظ القواعد</button>' : ''}
  </div>
  <div class="card">
    <h3>مواد الصف</h3>
    <label class="field"><span>الصف</span><select id="subj-grade">${GRADES.map(g => `<option value="${g.id}" ${(ui.subjGrade || defaultGrade()) === g.id ? 'selected' : ''}>${g.name}</option>`).join('')}</select></label>
    <div class="list" style="margin-top:10px">
      ${subjectsOf(ui.subjGrade || defaultGrade()).map(sb => `<div class="item">
        <span class="t"><b>${esc(sb.name)}</b></span>
        ${admin ? `<button class="btn sm ghost" data-act="del-subject" data-id="${sb.id}">حذف</button>` : ''}
      </div>`).join('') || '<div class="empty">مفيش مواد</div>'}
    </div>
    ${admin ? `<div class="row" style="margin-top:10px">
      <input id="subj-name" placeholder="اسم المادة الجديدة" style="flex:1">
      <button class="btn sm" data-act="add-subject">إضافة</button>
    </div>` : ''}
  </div>
  <div class="card">
    <h3>الفصول</h3>
    <div class="grid two">
      <label class="field"><span>الصف</span><select id="sec-grade">${GRADES.map(g => `<option value="${g.id}">${g.name}</option>`).join('')}</select></label>
      <label class="field"><span>اسم الفصل</span><input id="sec-name" placeholder="مثال: ١/١ أو أ"></label>
    </div>
    ${admin ? `<div class="row" style="margin-top:10px;display:flex;gap:6px;flex-wrap:wrap">
      <button class="btn sm ghost" data-act="quick-section" data-name="أ">أ</button>
      <button class="btn sm ghost" data-act="quick-section" data-name="ب">ب</button>
      <button class="btn sm ghost" data-act="quick-section" data-name="ج">ج</button>
      <button class="btn sm ghost" data-act="quick-section" data-name="أدبي">أدبي</button>
      <button class="btn sm ghost" data-act="quick-section" data-name="علمي">علمي</button>
      <button class="btn sm ghost" data-act="quick-section" data-name="بكالوريا">بكالوريا</button>
    </div>
    <button class="btn" style="margin-top:10px" data-act="add-section">إضافة فصل</button>` : ''}
    <div class="list" style="margin-top:10px">${secList || '<div class="empty">مفيش فصول</div>'}</div>
  </div>`;
}

function viewUsers() {
  if (session.role !== 'admin') return '<div class="card">الصفحة للمدير فقط.</div>';
  const list = S.users.map(u => `
    <div class="item"><span class="t"><b>${esc(u.name)}</b><small>${esc(u.u)} — ${esc(ROLE_NAMES[u.role])}</small></span>
      ${u.u === 'admin' ? '<span class="tag ok">أساسي</span>' : `<button class="btn sm ghost" data-act="del-user" data-id="${u.id}">حذف</button>`}
    </div>`).join('');
  return `
  <div class="card">
    <h3>مستخدم جديد</h3>
    <div class="grid two">
      <label class="field"><span>الاسم</span><input id="u-name"></label>
      <label class="field"><span>اسم الدخول</span><input id="u-user"></label>
      <label class="field"><span>كلمة السر</span><input id="u-pass" type="password"></label>
      <label class="field"><span>الصلاحية</span><select id="u-role">
        <option value="entry">مدخل بيانات</option><option value="viewer">مشاهد فقط</option><option value="admin">مدير</option></select></label>
    </div>
    <button class="btn" style="margin-top:12px" data-act="add-user">إضافة</button>
    <div class="auth-err" id="u-err"></div>
  </div>
  <div class="card"><h3>المستخدمون</h3><div class="list">${list}</div></div>`;
}

function viewBackup() {
  const size = new Blob([JSON.stringify(S)]).size;
  return `
  <div class="card">
    <h3>نسخة احتياطية</h3>
    <div class="note">البيانات محفوظة على هذا الجهاز (${Math.round(size / 1024)} كيلوبايت). نزّل نسخة تحفظها، وارفعها على جهاز تاني لو حبيت.</div>
    <div class="row" style="margin-top:12px">
      <button class="btn" data-act="export">تنزيل نسخة</button>
      <button class="btn ghost" data-act="import">استيراد نسخة</button>
    </div>
    <input type="file" id="imp-file" accept="application/json" style="display:none">
  </div>
  <div class="card">
    <h3>مسح البيانات</h3>
    <div class="note">يمسح كل الطلاب والدرجات من هذا الجهاز.</div>
    <button class="btn danger" style="margin-top:10px" data-act="wipe">مسح الكل</button>
  </div>`;
}

/* ---------------- events ---------------- */
document.addEventListener('click', async e => {
  const t = e.target.closest('[data-act]');
  if (!t) return;
  const act = t.dataset.act;
  const ZERO = '00000000-0000-0000-0000-000000000000';

  if (act === 'open-student') { ui.student = t.dataset.id; go('student/' + t.dataset.id); }
  else if (act === 'new-student') { go('student/new'); }
  else if (act === 'back') { history.back(); }
  else if (act === 'save-student') {
    const id = t.dataset.id, isNew = t.dataset.new === '1';
    const row = {
      name: document.getElementById('f-name').value.trim(),
      code: document.getElementById('f-code').value.trim(),
      grade: document.getElementById('f-grade').value,
      section: document.getElementById('f-section').value || null,
      national_id: document.getElementById('f-nid').value.trim(),
      birth: document.getElementById('f-birth').value || null,
      gender: document.getElementById('f-gender').value,
      sight: document.getElementById('f-sight').value,
      nationality: document.getElementById('f-nat').value.trim(),
      religion: document.getElementById('f-rel').value.trim(),
      status: document.getElementById('f-status').value,
      notes: document.getElementById('f-notes').value.trim()
    };
    if (!row.name) { toast('اكتب اسم الطالب', true); return; }
    if (isNew) {
      const { error } = await sb.from('students').insert(row);
      if (error) { toast('تعذر الحفظ: ' + error.message, true); return; }
    } else {
      const { error } = await sb.from('students').update(row).eq('id', id);
      if (error) { toast('تعذر الحفظ: ' + error.message, true); return; }
    }
    await pullAll();
    toast('تم الحفظ');
    go('students');
  }
  else if (act === 'del-student') {
    if (!confirm('حذف الطالب ودرجاته؟')) return;
    const { error } = await sb.from('students').delete().eq('id', t.dataset.id);
    if (error) { toast('تعذر الحذف: ' + error.message, true); return; }
    await pullAll();
    go('students');
  }
  else if (act === 'set-term') { ui.term = t.dataset.term; route(); }
  else if (act === 'absent') {
    const row = getRow(t.dataset.sid, t.dataset.term, t.dataset.subj);
    let vals;
    if (row.includes(ABSENT)) { vals = row.map(v => (v === ABSENT ? null : v)); }
    else { vals = [ABSENT]; }
    await pushMark(t.dataset.sid, t.dataset.term, t.dataset.subj, vals);
    route();
  }
  else if (act === 'res-mode') { ui.detail = t.dataset.mode === 'subjects'; route(); }
  else if (act === 'print-results') { printResults(); }
  else if (act === 'print-stats') { printStats(); }
  else if (act === 'print-cert') { printCert(t.dataset.id); }
  else if (act === 'go-settings') { go('settings'); }
  else if (act === 'save-org') {
    S.org.region = document.getElementById('o-region').value.trim();
    S.org.edara = document.getElementById('o-edara').value.trim();
    S.org.institute = document.getElementById('o-institute').value.trim();
    S.org.year = document.getElementById('o-year').value.trim();
    S.org.control = document.getElementById('o-control').value.trim();
    S.org.principal = document.getElementById('o-principal').value.trim();
    await saveSettings(); toast('تم الحفظ'); route();
  }
  else if (act === 'save-comps') {
    document.querySelectorAll('[data-act="comp-max"]').forEach(inp => {
      const st = inp.dataset.stage, i = +inp.dataset.idx;
      S.settings.comps[st][i].max = +inp.value || 0;
    });
    await saveSettings(); toast('تم الحفظ'); route();
  }
  else if (act === 'save-rules') {
    S.settings.passPct = +document.getElementById('r-pass').value || 50;
    S.settings.secondRoundMax = +document.getElementById('r-sr').value || 0;
    await saveSettings(); toast('تم الحفظ'); route();
  }
  else if (act === 'add-subject') {
    const gid = ui.subjGrade || defaultGrade();
    const nm = document.getElementById('subj-name').value.trim();
    if (!nm) return;
    const { error } = await sb.from('subjects').insert({ grade: gid, name: nm, ord: 0 });
    if (error) { toast('تعذر الإضافة: ' + error.message, true); return; }
    await pullAll(); route();
  }
  else if (act === 'del-subject') {
    const { error } = await sb.from('subjects').delete().eq('id', t.dataset.id);
    if (error) { toast('تعذر الحذف: ' + error.message, true); return; }
    await pullAll(); route();
  }
  else if (act === 'import-students') {
    const gid = document.getElementById('imp-grade').value;
    const sid = document.getElementById('imp-section').value || null;
    const txt = document.getElementById('imp-text').value;
    const lines = txt.split('\n').map(l => l.trim()).filter(Boolean);
    const rows = [];
    lines.forEach(line => {
      const parts = line.split(/[,\t;]/).map(x => x.trim());
      if (!parts[0]) return;
      rows.push({
        name: parts[0], code: parts[1] || '', grade: gid, section: sid,
        gender: 'ذكر', sight: 'مبصر', nationality: 'مصري', status: 'مقيد',
        national_id: parts[2] || '', notes: ''
      });
    });
    if (!rows.length) return;
    const { error } = await sb.from('students').insert(rows);
    if (error) { toast('تعذر الاستيراد: ' + error.message, true); return; }
    await pullAll();
    toast('تم إضافة ' + rows.length + ' طالب');
    route();
  }
  else if (act === 'quick-section') {
    const grade = document.getElementById('sec-grade').value;
    const name = t.dataset.name;
    if (S.sections.some(x => x.grade === grade && x.name === name)) { toast('الفصل موجود بالفعل'); return; }
    const { error } = await sb.from('sections').insert({ grade, name });
    if (error) { toast('تعذر الإضافة: ' + error.message, true); return; }
    await pullAll(); route();
  }
  else if (act === 'add-section') {
    const grade = document.getElementById('sec-grade').value;
    const name = document.getElementById('sec-name').value.trim();
    if (!name) return;
    const { error } = await sb.from('sections').insert({ grade, name });
    if (error) { toast('تعذر الإضافة: ' + error.message, true); return; }
    await pullAll(); route();
  }
  else if (act === 'del-section') {
    const id = t.dataset.id;
    if (S.students.some(s => s.section === id)) { toast('فيه طلاب في الفصل ده', true); return; }
    const { error } = await sb.from('sections').delete().eq('id', id);
    if (error) { toast('تعذر الحذف: ' + error.message, true); return; }
    await pullAll(); route();
  }
  else if (act === 'add-user') {
    const name = document.getElementById('u-name').value.trim();
    const u = document.getElementById('u-user').value.trim().toLowerCase();
    const p = document.getElementById('u-pass').value;
    const role = document.getElementById('u-role').value;
    const err = document.getElementById('u-err');
    if (!u || p.length < 6) { err.textContent = 'اسم الدخول وكلمة سر ٦ حروف على الأقل'; return; }
    err.textContent = '...';
    const { data, error } = await sb.functions.invoke('admin-users', {
      body: { action: 'create', username: u, password: p, full_name: name || u, role }
    });
    if (error || (data && data.error)) {
      err.textContent = (data && data.error) || error.message || 'تعذر إنشاء المستخدم';
      return;
    }
    await pullAll(); route();
  }
  else if (act === 'del-user') {
    if (!confirm('حذف المستخدم؟')) return;
    const { data, error } = await sb.functions.invoke('admin-users', { body: { action: 'delete', id: t.dataset.id } });
    if (error || (data && data.error)) { toast((data && data.error) || 'تعذر الحذف', true); return; }
    await pullAll(); route();
  }
  else if (act === 'export') {
    const blob = new Blob([JSON.stringify(S, null, 1)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'kontrol-backup-' + new Date().toISOString().slice(0, 10) + '.json';
    a.click();
  }
  else if (act === 'import') { document.getElementById('imp-file').click(); }
  else if (act === 'wipe') {
    if (!confirm('مسح كل الطلاب والدرجات من السيرفر؟')) return;
    await sb.from('marks').delete().neq('student_id', ZERO);
    await sb.from('students').delete().neq('id', ZERO);
    await pullAll(); toast('تم المسح'); route();
  }
});

async function pushMark(sid, term, subjId, vals) {
  const row = getRow(sid, term, subjId);
  row.length = 0;
  vals.forEach(v => row.push(v));
  const { error } = await sb.from('marks').upsert({
    student_id: sid, term, subject_id: subjId, vals, updated_at: new Date().toISOString()
  });
  if (error) { toast('تعذر حفظ الدرجة: ' + error.message, true); return; }
  refreshRowTotal(sid, term, subjId);
}

function refreshRowTotal(sid, term, subjId) {
  const cell = document.querySelector('input[data-act="mark"][data-sid="' + sid + '"][data-subj="' + subjId + '"][data-term="' + term + '"][data-idx="0"]');
  if (!cell) return;
  const tr = cell.closest('tr');
  if (!tr) return;
  const t = subjectTotal(sid, term, subjId);
  const box = tr.querySelector('td.tot');
  if (box) box.textContent = t.absent ? ABSENT : (t.total == null ? '—' : fmt(t.total, 2));
  tr.classList.toggle('absent', t.absent);
}

document.addEventListener('change', e => {
  const t = e.target;
  if (t.id === 'subj-grade') { ui.subjGrade = t.value; route(); }
  else if (t.id === 'imp-grade') {
    const secs = sectionsOf(t.value);
    const sel = document.getElementById('imp-section');
    sel.innerHTML = ['<option value="">— بدون —</option>'].concat(secs.map(x => `<option value="${x.id}">${esc(x.name)}</option>`)).join('');
  }
  else if (t.id === 'pick-grade') { ui.grade = t.value; ui.section = null; ui.subject = null; route(); }
  else if (t.id === 'pick-section') { ui.section = t.value; route(); }
  else if (t.id === 'pick-subject') { ui.subject = t.value; route(); }
  else if (t.id === 'f-grade') {
    const secs = sectionsOf(t.value);
    const sel = document.getElementById('f-section');
    sel.innerHTML = ['<option value="">— بدون —</option>'].concat(secs.map(s => `<option value="${s.id}">${esc(s.name)}</option>`)).join('');
  }
  else if (t.id === 'imp-file') {
    const f = t.files[0];
    if (!f) return;
    const fr = new FileReader();
    fr.onload = async () => {
      try {
        const data = JSON.parse(fr.result);
        if (!data || !data.students) throw new Error('bad');
        if (!confirm('استيراد ' + data.students.length + ' طالب؟ ده هيضيفهم للسيرفر جنب الموجود.')) return;
        const rows = data.students.map(st => ({
          name: st.name, code: st.code || '', grade: st.grade, section: null,
          gender: st.gender || 'ذكر', sight: st.sight || 'مبصر',
          nationality: st.nationality || '', religion: st.religion || '',
          status: st.status || 'مقيد', national_id: st.nationalId || '', notes: st.notes || ''
        }));
        const { error } = await sb.from('students').insert(rows);
        if (error) { toast('تعذر الاستيراد: ' + error.message, true); return; }
        await pullAll(); toast('تم الاستيراد'); route();
      } catch (err) { toast('الملف غير صالح', true); }
    };
    fr.readAsText(f);
  }
  else if (t.dataset && t.dataset.act === 'mark') {
    const v = t.value.trim();
    const idx = +t.dataset.idx;
    const row = getRow(t.dataset.sid, t.dataset.term, t.dataset.subj).slice();
    while (row.length <= idx) row.push(null);
    row[idx] = v === '' ? null : v;
    pushMark(t.dataset.sid, t.dataset.term, t.dataset.subj, row);
  }
});

document.addEventListener('keydown', e => {
  const t = e.target;
  if (t && t.dataset && t.dataset.act === 'mark' && e.key === 'Enter') {
    e.preventDefault();
    const cells = Array.from(document.querySelectorAll('input[data-act="mark"]'));
    const i = cells.indexOf(t);
    if (i > -1 && cells[i + 1]) { cells[i + 1].focus(); cells[i + 1].select(); }
  }
});

let searchTimer = null;
document.addEventListener('input', e => {
  const t = e.target;
  if (t.id === 'st-q') {
    ui.q = t.value;
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      route();
      const box = document.getElementById('st-q');
      if (box) { box.focus(); box.setSelectionRange(box.value.length, box.value.length); }
    }, 250);
  }
});

/* ---------------- boot ---------------- */
window.addEventListener('hashchange', route);
load();
sb.auth.getSession().then(({ data }) => {
  if (data && data.session) startSession();
  else { session = null; booting = false; renderLogin(); }
});
