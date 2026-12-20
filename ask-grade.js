/* ask-grade.js — مساعد الصف على منصة مستر طارق داود
   زر «اسأل عن الدرس» في صفحة كل صف.
   الترتيب: السؤال الحر → البوت (مذكرات المستر) → البحث المحلي في محتوى الصف → تحويل واتساب.
   الأزرار السريعة (المراجعات/الامتحانات/الكتب/القصص/الجداول/التحدي) بحث محلي مباشر — مش بتتبعت للبوت.
   - البوت بيتبعت له: السؤال + اسم الصف + كود الصف + كود الطالب (لحد ١٥ سؤال في اليوم بس).
     مفيش أي بيانات درجات أو حضور بتتبعت للبوت.
   - لو البوت مش مربوط (زي دلوقتي) أو مالوش إجابة، اللوحة بتشتغل محلي بالكامل من محتوى الصفحة.
   - مفيش إنترنت غير نداء البوت نفسه؛ البحث المحلي كله في المتصفح. */
(function () {
  if (window.__mtGradeAsk) return;
  window.__mtGradeAsk = 1;

  var G = window.MT_GRADE || null;
  if (!G || !G.cards || !G.cards.length) return;

  var BLUE = '#1d4e89', AMBER = '#d49a1f', WA = '#1faa55';
  var WA_NUM = '201005445395';
  var DAILY_LIMIT = 15;

  /* ============================================================
     إعداد البوت (خطوة الربط الأخيرة):
     window.MT_ASK_BOT = { url: 'https://<worker-base>/ask', mode: 'json' };
     الطلب: POST JSON { q, grade, gradeKey, code }
     الرد:  { answer: 'نص الإجابة', sources: [ { t: 'اسم الملف', u: 'لينك' } ] }
     ============================================================ */
  var BOT = window.MT_ASK_BOT || { url: 'https://mr-tarek-lesson.mrtarekdawoud.workers.dev/ask' };
  var BASE = BOT && BOT.url ? BOT.url.replace(/\/ask\/?$/, '') : '';
  var BOT_OK = true;   /* لو /who رجّع 401 الكود مش معروف للبوت → بحث محلي بس */
  var QUOTA_KEY = 'mtg_quota_' + (G.key || G.name || 'g');

  function today() { var d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
  function quotaLeft() {
    try {
      var raw = localStorage.getItem(QUOTA_KEY);
      if (!raw) return DAILY_LIMIT;
      var o = JSON.parse(raw);
      if (!o || o.d !== today()) return DAILY_LIMIT;
      return Math.max(0, DAILY_LIMIT - (o.n || 0));
    } catch (e) { return DAILY_LIMIT; }
  }
  function studentCode() {
    try { return (localStorage.getItem('studentCode') || '').replace(/\s/g, ''); } catch (e) { return ''; }
  }

  function askBot(q) {
    return new Promise(function (resolve) {
      if (!BOT || !BOT.url) { resolve({ skip: true }); return; }
      var code = studentCode();
      if (!code || !BOT_OK) { resolve({ nocode: true }); return; }   /* مش داخل بكوده أو الكود مش معروف: بحث محلي بس */
      var done = false, ctl = null;
      function fin(v) { if (done) return; done = true; resolve(v); }
      var t = setTimeout(function () { try { if (ctl) ctl.abort(); } catch (e) {} fin({ skip: true }); }, 30000);
      try { ctl = new AbortController(); } catch (e) { ctl = null; }
      fetch(BOT.url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: code, q: q, grade: G.key || '' }),
        signal: ctl ? ctl.signal : undefined
      }).then(function (r) {
        if (r.status === 429) { clearTimeout(t); fin({ quota: true }); return null; }
        if (!r.ok) { clearTimeout(t); fin({ skip: true }); return null; }   /* 401/403/400/503/500 → محلي */
        return r.json();
      }).then(function (d) {
        if (d === null || done) return;
        clearTimeout(t);
        if (d && d.answer) fin(d); else fin({ skip: true });
      }).catch(function () { clearTimeout(t); fin({ skip: true }); });
    });
  }

  /* تسخين الكاش: نداء /who في الخلفية أول ما الصفحة تفتح (أول سؤال بياخد وقت أطول) */
  function warm() {
    var code = studentCode();
    if (!code || !BASE) return;
    fetch(BASE + '/who?code=' + encodeURIComponent(code), { cache: 'no-store' })
      .then(function (r) { BOT_OK = (r.status !== 401); })
      .catch(function () {});
  }

  /* ---------- البحث المحلي ---------- */
  function norm(s) {
    s = String(s == null ? '' : s);
    s = s.replace(/[\u064B-\u0652\u0670\u0640]/g, '');
    s = s.replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي');
    s = s.replace(/[٠-٩]/g, function (d) { return String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)); });
    return s.toLowerCase().replace(/[^\u0621-\u064Aa-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
  }
  var STOP = ('من في على عن الى الي مع ايه هو هي ازاي ازاى فين فيه فيهو اريد عايز عاوزه محتاج ممكن هل ليه لية لاني عشان علشان بخصوص بشان لو ولا و او ثم كمان بس ده دي دا شكرا سمحت حضرتك').split(' ');
  var SYN = {
    'جدول': 'جداول', 'جداول': 'جدول', 'كتاب': 'كتب', 'كتب': 'كتاب',
    'قصه': 'قصص', 'قصص': 'قصه', 'مراجعه': 'مراجع', 'مراجع': 'مراجعه',
    'امتحان': 'امتحانات', 'امتحانات': 'امتحان', 'تحدي': 'تحدى', 'تحدى': 'تحدي',
    'ملف': 'ملفات', 'ملفات': 'ملف', 'واجب': 'واجبات', 'واجبات': 'واجب',
    'درس': 'دروس', 'دروس': 'درس', 'فيديو': 'فيديوهات', 'فيديوهات': 'فيديو'
  };
  function stem(w) {
    var x = w.replace(/^ال/, '');
    x = x.replace(/(ات|ين|ون|ها|هم|ه|ي|ا)$/, '');
    return x.length >= 3 ? x : w;
  }
  function terms(q) {
    var out = [], seen = {};
    norm(q).split(' ').forEach(function (w) {
      if (!w || w.length < 2 || STOP.indexOf(w) !== -1) return;
      var forms = [w], bare = w.replace(/^ال/, '');
      if (bare !== w && bare.length >= 2) forms.push(bare);
      var st = stem(w);
      if (forms.indexOf(st) === -1) forms.push(st);
      var sy = SYN[st] || SYN[w];
      if (sy && forms.indexOf(sy) === -1) forms.push(sy);
      var key = forms.join('|');
      if (seen[key]) return;
      seen[key] = 1;
      out.push(forms);
    });
    return out;
  }
  function find(q) {
    var ts = terms(q);
    if (!ts.length) return [];
    return G.cards.map(function (c) {
      var hay = norm(c.t + ' ' + (c.d || '') + ' ' + (c.s || '')), title = norm(c.t), sc = 0;
      ts.forEach(function (forms) {
        var best = 0;
        forms.forEach(function (f) {
          if (f.length < 2) return;
          if (title.indexOf(f) !== -1) best = Math.max(best, 3);
          else if (hay.indexOf(f) !== -1) best = Math.max(best, 1);
        });
        sc += best;
      });
      return { c: c, s: sc };
    }).filter(function (x) { return x.s > 0; }).sort(function (a, b) { return b.s - a.s; }).slice(0, 3);
  }

  /* ---------- الواجهة ---------- */
  var css = ''
    + '#mtgBtn{position:fixed;bottom:16px;left:16px;z-index:99998;display:flex;align-items:center;gap:8px;background:' + BLUE + ';color:#fff;border:0;border-radius:999px;padding:13px 18px;font:700 15px Tahoma,Arial,sans-serif;box-shadow:0 8px 22px rgba(18,59,107,.32);cursor:pointer;direction:rtl}'
    + '#mtgBtn:active{transform:translateY(1px)}'
    + '#mtgWrap{position:fixed;inset:0;z-index:99999;display:none;background:rgba(10,25,45,.45)}'
    + '#mtgWrap.on{display:block}'
    + '#mtgSheet{position:absolute;left:0;right:0;bottom:0;height:80vh;max-height:80vh;background:#eef3fa;border-radius:18px 18px 0 0;display:flex;flex-direction:column;direction:rtl;font-family:Tahoma,Arial,sans-serif;color:#1b2a41;box-shadow:0 -10px 30px rgba(0,0,0,.18)}'
    + '#mtgHead{background:' + BLUE + ';color:#fff;padding:13px 16px;border-radius:18px 18px 0 0;display:flex;align-items:center;justify-content:space-between;flex:none}'
    + '#mtgHead b{font-size:16px}'
    + '#mtgHead small{display:block;opacity:.85;font-size:12px;margin-top:2px;font-weight:400}'
    + '#mtgClose{background:rgba(255,255,255,.16);border:0;color:#fff;width:32px;height:32px;border-radius:50%;font-size:17px;cursor:pointer}'
    + '#mtgMsgs{flex:1;overflow:auto;padding:12px 14px 4px}'
    + '.mtgMsg{max-width:86%;padding:10px 13px;border-radius:14px;font-size:14.5px;line-height:1.65;margin-bottom:8px;white-space:pre-wrap;word-wrap:break-word}'
    + '.mtgMe{background:' + BLUE + ';color:#fff;margin-inline-start:auto;border-bottom-left-radius:5px}'
    + '.mtgBot{background:#fff;border:1px solid #dbe4f0;border-bottom-right-radius:5px}'
    + '.mtgSys{background:#fff8e6;border:1px solid #f0dfae;color:#6b5320;font-size:13px}'
    + '.mtgCard{display:block;text-decoration:none;background:#fff;border:1px solid #dbe4f0;border-radius:12px;padding:11px;margin:6px 0;color:#1b2a41}'
    + '.mtgCard b{display:block;color:' + BLUE + ';font-size:14.5px}'
    + '.mtgCard span{display:block;font-size:12.5px;color:#5b6b85;margin-top:3px}'
    + '.mtgCard i{display:block;font-style:normal;font-size:12px;color:#0f7b57;margin-top:5px;font-weight:700}'
    + '.mtgSrc{font-size:12.5px;color:#5b6b85;margin:6px 0 2px}'
    + '.mtgWa{display:inline-block;margin-top:8px;background:' + WA + ';color:#fff;text-decoration:none;border-radius:10px;padding:10px 15px;font-weight:700;font-size:13.5px}'
    + '#mtgChips{display:flex;gap:6px;flex-wrap:wrap;padding:8px 14px 0;flex:none}'
    + '.mtgChip{background:#fff;border:1px solid #dbe4f0;color:' + BLUE + ';border-radius:999px;padding:6px 11px;font:700 12.5px Tahoma,Arial,sans-serif;cursor:pointer}'
    + '#mtgRow{display:flex;gap:8px;padding:10px 14px calc(12px + env(safe-area-inset-bottom,0px));flex:none;background:#eef3fa}'
    + '#mtgQ{flex:1;padding:11px;border:1px solid #dbe4f0;border-radius:10px;font:400 15px Tahoma,Arial,sans-serif;background:#fff}'
    + '#mtgGo{background:' + AMBER + ';color:#fff;border:0;border-radius:10px;padding:0 18px;font:700 15px Tahoma,Arial,sans-serif;cursor:pointer}'
    + '#mtgGo[disabled]{opacity:.6}'
    + '@media(min-width:760px){#mtgSheet{left:auto;right:16px;bottom:16px;width:430px;height:600px;max-height:80vh;border-radius:16px}#mtgHead{border-radius:16px 16px 0 0}}';

  var st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  var btn = document.createElement('button');
  btn.id = 'mtgBtn';
  btn.type = 'button';
  btn.innerHTML = '<span>💬</span><span>اسأل عن الدرس</span>';
  document.body.appendChild(btn);

  var wrap = document.createElement('div');
  wrap.id = 'mtgWrap';
  wrap.innerHTML = ''
    + '<div id="mtgSheet" role="dialog" aria-modal="true" aria-label="مساعد الصف">'
    + '  <div id="mtgHead"><div><b>اسأل عن الدرس</b><small></small></div><button id="mtgClose" type="button" aria-label="إغلاق">✕</button></div>'
    + '  <div id="mtgMsgs"></div>'
    + '  <div id="mtgChips"></div>'
    + '  <div id="mtgRow"><input id="mtgQ" type="text" placeholder="اكتب سؤالك… مثال: مراجعة الوحدة ٢" autocomplete="off"><button id="mtgGo" type="button">اسأل</button></div>'
    + '</div>';
  document.body.appendChild(wrap);

  var msgs = wrap.querySelector('#mtgMsgs');
  var input = wrap.querySelector('#mtgQ');
  var goBtn = wrap.querySelector('#mtgGo');
  wrap.querySelector('#mtgHead small').textContent = G.name || '';

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function add(html, cls) {
    var d = document.createElement('div');
    d.className = 'mtgMsg ' + cls;
    if (cls === 'mtgBot' || cls === 'mtgSys') d.innerHTML = html; else d.textContent = html;
    msgs.appendChild(d);
    msgs.scrollTop = msgs.scrollHeight;
    return d;
  }
  function waLink(q) {
    return 'https://wa.me/' + WA_NUM + '?text=' + encodeURIComponent('سؤال في ' + (G.name || '') + ': ' + q);
  }

  var CHIPS = [
    { k: 'المراجعات', q: 'مراجعات' }, { k: 'الامتحانات', q: 'امتحانات' }, { k: 'الكتب', q: 'كتب' },
    { k: 'القصص', q: 'قصص' }, { k: 'الجداول', q: 'جداول' }, { k: 'التحدي', q: 'تحدي' }
  ];
  var chips = wrap.querySelector('#mtgChips');
  CHIPS.forEach(function (c) {
    var b = document.createElement('button');
    b.className = 'mtgChip';
    b.type = 'button';
    b.textContent = c.k;
    b.onclick = function () {
      /* الأزرار السريعة بحث محلي بس — مش بتبعت حاجة للبوت */
      if (busy) return;
      input.value = '';
      add(c.k, 'mtgMe');
      localAnswer(c.q);
    };
    chips.appendChild(b);
  });

  function localAnswer(q) {
    var hits = find(q);
    if (!hits.length) {
      add('<div>مالقيتش حاجة بالاسم ده في محتوى ' + esc(G.name) + '. جرّب كلمة تانية، أو اسأل المستر على واتساب.</div>'
        + '<a class="mtgWa" target="_blank" rel="noopener" href="' + waLink(q) + '">اسأل المستر على واتساب</a>', 'mtgBot');
      return false;
    }
    var h = '';
    hits.forEach(function (x) {
      h += '<a class="mtgCard" href="' + esc(x.c.u) + '"><b>' + esc(x.c.t) + '</b>'
        + (x.c.d ? '<span>' + esc(x.c.d) + '</span>' : '') + '<i>افتح ←</i></a>';
    });
    if (hits.length === 1) h += '<div class="mtgSrc">لو ده مش اللي بتدور عليه، جرّب كلمة تانية أو اسأل المستر.</div>';
    add(h, 'mtgBot');
    return true;
  }

  var busy = false;
  function ask() {
    var q = (input.value || '').trim();
    if (!q || busy) return;
    input.value = '';
    add(q, 'mtgMe');
    busy = true; goBtn.disabled = true;
    var thinking = null;
    if (BOT && BOT.url) thinking = add('بيدور في ملفات المستر…', 'mtgSys');

    askBot(q).then(function (res) {
      if (thinking && thinking.parentNode) thinking.parentNode.removeChild(thinking);
      if (res && res.answer) {
        var h = '<div>' + esc(res.answer) + '</div>';
        if (res.sources && res.sources.length) {
          h += '<div class="mtgSrc">من مذكرات المستر:</div>';
          res.sources.slice(0, 5).forEach(function (s) {
            var name = (s && (s.file || s.t)) || '';
            var pg = (s && (s.page || s.p)) || '';
            h += '<div class="mtgSrc">• ' + esc(name) + (pg ? ' — صفحة ' + esc(pg) : '') + '</div>';
          });
        }
        add(h, 'mtgBot');
        if (typeof res.left === 'number') {
          add('فاضل لك ' + res.left + ' سؤال النهاردة.', 'mtgSys');
        }
        busy = false; goBtn.disabled = false;
        return;
      }
      if (res && res.quota) {
        add('خلص عدد أسئلتك النهاردة (' + DAILY_LIMIT + ' سؤال في اليوم). تحت نفس السؤال من محتوى صفك، أو اسأل المستر على واتساب.', 'mtgSys');
      }
      localAnswer(q);
      busy = false; goBtn.disabled = false;
    });
  }

  goBtn.onclick = ask;
  input.addEventListener('keydown', function (e) { if (e.key === 'Enter') ask(); });
  wrap.querySelector('#mtgClose').onclick = function () { wrap.classList.remove('on'); };
  wrap.addEventListener('click', function (e) { if (e.target === wrap) wrap.classList.remove('on'); });
  setTimeout(warm, 800);

  btn.onclick = function () {
    wrap.classList.add('on');
    if (!msgs.children.length) {
      add('أهلًا 👋 أنا مساعد ' + esc(G.name) + '. اسألني عن أي حاجة في درسك: مراجعة، امتحان، كتاب، قصة، جدول — وهجاوبك من مذكرات المستر ومحتوى صفك على المنصة. مفيش إنترنت ومفيش بيانات تانية بتتبعت.', 'mtgBot');
    }
    setTimeout(function () { try { input.focus(); } catch (e) {} }, 120);
  };
})();
