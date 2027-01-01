/* whoami.js — سطر ترحيب باسم الطالب تحت الهيدر في صفحات الصفوف
   - الاسم والصف بيتخزنوا وقت الدخول بالكود في /student/ (localStorage: mtp_student).
   - لو مفيش بيانات دخول، مفيش أي حاجة بتظهر خالص.
   - عربي/إنجليزي حسب لغة الصفحة (mtp_lang). */
(function () {
  if (window.__mtWhoami) return;
  window.__mtWhoami = 1;

  var EN = {
    'G5': 'Primary', 'G7': '1st Preparatory', 'G8': '2nd Preparatory', 'G9': '3rd Preparatory',
    'G10': '1st Secondary', 'G11': '2nd Secondary (General)', 'G11A': '2nd Secondary Azhar',
    'G12': '3rd Secondary (General)', 'G12A': '3rd Secondary Azhar', 'BACC': '2nd Secondary Baccalaureate'
  };

  function data() {
    try {
      var raw = localStorage.getItem('mtp_student');
      if (!raw) return null;
      var d = JSON.parse(raw);
      if (!d || !d.n) return null;
      return d;
    } catch (e) { return null; }
  }

  function lang() {
    try { return localStorage.getItem('mtp_lang') === 'en' ? 'en' : 'ar'; } catch (e) { return 'ar'; }
  }

  function render() {
    var d = data();
    if (!d) return;
    var header = document.querySelector('header') || document.querySelector('.hero') || document.querySelector('.topbar');
    if (!header) return;
    if (document.getElementById('mtWho')) return;

    var en = lang() === 'en';
    var grade = en ? (EN[d.gk] || d.g || '') : (d.g || '');
    var line = document.createElement('div');
    line.id = 'mtWho';
    line.setAttribute('dir', en ? 'ltr' : 'rtl');
    if (!document.getElementById('mtWhoCss')) {
      var st = document.createElement('style');
      st.id = 'mtWhoCss';
      st.textContent = ''
        + '#mtWho{background:#e8eff9!important;color:#1d4e89!important;text-align:center;font:700 15px Tahoma,Arial,sans-serif;padding:9px 14px;border-bottom:1px solid #cfdcf0;line-height:1.6;word-break:break-word}'
        + '#mtWho .mtn{color:#C62828!important;font-size:1.15rem;font-weight:900;line-height:1.45}'
        + 'html[data-theme="dark"] #mtWho{background:#16233a!important;color:#c9d6e8!important;border-bottom-color:#25324a}'
        + 'html[data-theme="dark"] #mtWho .mtn{color:#FF7A7A!important}'
        + '#mtWho .mtb{display:inline-flex;gap:8px;margin-inline-start:10px;vertical-align:middle}'
        + '#mtWho .mtb a{background:#1d4e89;color:#fff!important;text-decoration:none;border-radius:999px;padding:4px 12px;font:700 13px Tahoma,Arial,sans-serif;white-space:nowrap}'
        + '#mtWho .mtb a.mtq{background:#eef3fa;color:#1d4e89!important;border:1px solid #cfdcf0}'
        + 'html[data-theme="dark"] #mtWho .mtb a.mtq{background:#22304a;color:#c9d6e8!important;border-color:#33425e}';
      document.head.appendChild(st);
    }
    function bdi(t, style) {
      var e = document.createElement('bdi');
      e.textContent = t;
      if (style) e.style.cssText = style;
      return e;
    }
    line.appendChild(document.createTextNode(en ? 'Welcome, ' : 'أهلاً، '));
    var nameEl = bdi(d.n, null);
    nameEl.className = 'mtn';
    line.appendChild(nameEl);
    if (grade) {
      line.appendChild(document.createTextNode(' — '));
      line.appendChild(bdi(grade));
    }
    var box = document.createElement('span');
    box.className = 'mtb';
    var mine = document.createElement('a');
    mine.href = '/mydata/';
    mine.textContent = en ? 'My data' : 'بياناتي';
    mine.className = 'mtq';
    var out = document.createElement('a');
    out.href = '#';
    out.textContent = en ? 'Log out' : 'خروج';
    out.onclick = function (ev) {
      ev.preventDefault();
      try {
        localStorage.removeItem('mtp_student');
        localStorage.removeItem('studentCode');
        localStorage.removeItem('mtp_after');
      } catch (e) {}
      location.href = '/student/';
    };
    box.appendChild(mine);
    box.appendChild(out);
    line.appendChild(box);
    header.insertAdjacentElement('afterend', line);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', render);
  else render();

  /* لو الطالب غيّر اللغة، السطر بيتحدّث */
  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!t) return;
    var txt = (t.textContent || '').trim();
    if (/^(English|عربي|العربية)$/.test(txt)) setTimeout(function () {
      var old = document.getElementById('mtWho');
      if (old) old.parentNode.removeChild(old);
      render();
    }, 260);
  }, true);

  /* بعد الدخول بكود جديد: السطر يتحدّث من نفس سجل الطالب */
  window.__mtWhoamiRefresh = function () {
    var old = document.getElementById('mtWho');
    if (old && old.parentNode) old.parentNode.removeChild(old);
    render();
  };
})();
