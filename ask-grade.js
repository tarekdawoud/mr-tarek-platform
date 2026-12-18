/* ask-grade.js — مساعد الصف على منصة مستر طارق داود
   بيفتح زر «اسأل عن الدرس» في صفحة كل صف، وبيجاوب من محتوى الصفحة نفسها
   (المراجعات والامتحانات والكتب والقصص والجداول اللي في صف الطالب) — مفيش إنترنت ومفيش أي API خارجي.
   لو السؤال مش موجود في محتوى الصف، بيحوّله للمستر على واتساب. */
(function () {
  if (window.__mtGradeAsk) return;
  window.__mtGradeAsk = 1;

  var G = window.MT_GRADE || null;
  if (!G || !G.cards || !G.cards.length) return;

  var BLUE = '#1d4e89', BLUE2 = '#123b6b', AMBER = '#d49a1f', WA = '#1faa55';
  var WA_NUM = '201005445395';

  function norm(s) {
    s = String(s == null ? '' : s);
    s = s.replace(/[\u064B-\u0652\u0670\u0640]/g, '');
    s = s.replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي');
    s = s.replace(/[٠-٩]/g, function (d) { return String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)); });
    return s.toLowerCase().replace(/[^\u0621-\u064Aa-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
  }

  var STOP = ('من في على عن الى الي مع ايه ايه هو هي ازاي ازاى فين فيه فيهو اريد عايز عاوزه محتاج ممكن هل ليه لية لاني عشان علشان بخصوص بشان لو ولا و او ثم كمان بس ده دي دا شكرا لو سمحت ممكن حضرتك').split(' ');

  var SYN = {
    'جدول': 'جداول', 'جداول': 'جدول',
    'كتاب': 'كتب', 'كتب': 'كتاب',
    'قصه': 'قصص', 'قصص': 'قصه',
    'مراجعه': 'مراجع', 'مراجع': 'مراجعه',
    'امتحان': 'امتحانات', 'امتحانات': 'امتحان',
    'تحدي': 'تحدى', 'تحدى': 'تحدي',
    'ملف': 'ملفات', 'ملفات': 'ملف',
    'واجب': 'واجبات', 'واجبات': 'واجب',
    'درس': 'دروس', 'دروس': 'درس'
  };

  function stem(w) {
    var x = w.replace(/^ال/, '');
    x = x.replace(/(ات|ين|ون|ها|هم|ه|ي|ا)$/, '');
    return x.length >= 3 ? x : w;
  }

  function terms(q) {
    var out = [], seen = {};
    norm(q).split(' ').forEach(function (w) {
      if (!w || w.length < 2) return;
      if (STOP.indexOf(w) !== -1) return;
      var forms = [w];
      var bare = w.replace(/^ال/, '');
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

  function score(card, ts) {
    var hay = norm(card.t + ' ' + (card.d || '') + ' ' + (card.s || ''));
    var title = norm(card.t);
    var sc = 0;
    ts.forEach(function (forms) {
      var best = 0;
      forms.forEach(function (f) {
        if (f.length < 2) return;
        if (title.indexOf(f) !== -1) best = Math.max(best, 3);
        else if (hay.indexOf(f) !== -1) best = Math.max(best, 1);
      });
      sc += best;
    });
    return sc;
  }

  function find(q) {
    var ts = terms(q);
    if (!ts.length) return [];
    var res = G.cards.map(function (c) { return { c: c, s: score(c, ts) }; })
      .filter(function (x) { return x.s > 0; })
      .sort(function (a, b) { return b.s - a.s; });
    return res.slice(0, 3);
  }

  /* ---------- واجهة ---------- */
  var css = ''
    + '#mtgBtn{position:fixed;bottom:16px;left:16px;z-index:99998;display:flex;align-items:center;gap:8px;'
    + 'background:' + BLUE + ';color:#fff;border:0;border-radius:999px;padding:13px 18px;font:700 15px Tahoma,Arial,sans-serif;'
    + 'box-shadow:0 8px 22px rgba(18,59,107,.32);cursor:pointer;direction:rtl}'
    + '#mtgBtn:active{transform:translateY(1px)}'
    + '#mtgBtn .ic{font-size:17px;line-height:1}'
    + '#mtgWrap{position:fixed;inset:0;z-index:99999;display:none;background:rgba(10,25,45,.45)}'
    + '#mtgWrap.on{display:block}'
    + '#mtgSheet{position:absolute;left:0;right:0;bottom:0;max-height:82vh;background:#f4f7fb;border-radius:18px 18px 0 0;'
    + 'display:flex;flex-direction:column;direction:rtl;font-family:Tahoma,Arial,sans-serif;color:#1b2a41;'
    + 'box-shadow:0 -10px 30px rgba(0,0,0,.18);animation:mtgUp .18s ease-out}'
    + '@keyframes mtgUp{from{transform:translateY(18px);opacity:.6}to{transform:none;opacity:1}}'
    + '#mtgHead{background:' + BLUE + ';color:#fff;padding:14px 16px;border-radius:18px 18px 0 0;display:flex;align-items:center;justify-content:space-between}'
    + '#mtgHead b{font-size:16px}'
    + '#mtgHead small{display:block;opacity:.85;font-size:12px;margin-top:2px;font-weight:400}'
    + '#mtgClose{background:rgba(255,255,255,.16);border:0;color:#fff;width:32px;height:32px;border-radius:50%;font-size:17px;cursor:pointer}'
    + '#mtgBody{padding:12px 14px 18px;overflow:auto}'
    + '#mtgChips{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px}'
    + '.mtgChip{background:#fff;border:1px solid #dbe4f0;color:' + BLUE + ';border-radius:999px;padding:7px 12px;font:700 13px Tahoma,Arial,sans-serif;cursor:pointer}'
    + '#mtgRow{display:flex;gap:8px}'
    + '#mtgQ{flex:1;padding:12px;border:1px solid #dbe4f0;border-radius:10px;font:400 15px Tahoma,Arial,sans-serif;background:#fff}'
    + '#mtgGo{background:' + AMBER + ';color:#fff;border:0;border-radius:10px;padding:0 18px;font:700 15px Tahoma,Arial,sans-serif;cursor:pointer}'
    + '#mtgOut{margin-top:12px}'
    + '.mtgCard{display:block;text-decoration:none;background:#fff;border:1px solid #dbe4f0;border-radius:12px;padding:12px;margin-bottom:8px;color:#1b2a41}'
    + '.mtgCard b{display:block;color:' + BLUE + ';font-size:15px}'
    + '.mtgCard span{display:block;font-size:12.5px;color:#5b6b85;margin-top:3px}'
    + '.mtgCard i{display:block;font-style:normal;font-size:12px;color:#0f7b57;margin-top:6px;font-weight:700}'
    + '.mtgHint{font-size:13px;color:#5b6b85;line-height:1.7}'
    + '.mtgWa{display:inline-block;margin-top:8px;background:' + WA + ';color:#fff;text-decoration:none;border-radius:10px;padding:11px 16px;font-weight:700;font-size:14px}'
    + '@media(min-width:760px){#mtgSheet{left:auto;right:16px;bottom:16px;width:420px;border-radius:16px}'
    + '#mtgHead{border-radius:16px 16px 0 0}#mtgBtn{bottom:16px;left:16px}}';

  var st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  var btn = document.createElement('button');
  btn.id = 'mtgBtn';
  btn.type = 'button';
  btn.innerHTML = '<span class="ic">💬</span><span>اسأل عن الدرس</span>';
  document.body.appendChild(btn);

  var wrap = document.createElement('div');
  wrap.id = 'mtgWrap';
  wrap.innerHTML = ''
    + '<div id="mtgSheet" role="dialog" aria-modal="true" aria-label="مساعد الصف">'
    + '  <div id="mtgHead"><div><b>اسأل عن الدرس</b><small></small></div><button id="mtgClose" type="button" aria-label="إغلاق">✕</button></div>'
    + '  <div id="mtgBody">'
    + '    <div id="mtgChips"></div>'
    + '    <div id="mtgRow"><input id="mtgQ" type="text" placeholder="اكتب سؤالك… مثال: مراجعة الوحدة ٢" autocomplete="off"><button id="mtgGo" type="button">اسأل</button></div>'
    + '    <div id="mtgOut"></div>'
    + '  </div>'
    + '</div>';
  document.body.appendChild(wrap);

  wrap.querySelector('#mtgHead small').textContent = G.name || '';
  var out = wrap.querySelector('#mtgOut');
  var input = wrap.querySelector('#mtgQ');

  var CHIPS = [
    { k: 'المراجعات', q: 'مراجعات' },
    { k: 'الامتحانات', q: 'امتحانات' },
    { k: 'الكتب', q: 'كتب' },
    { k: 'القصص', q: 'قصص' },
    { k: 'الجداول', q: 'جداول' },
    { k: 'التحدي', q: 'تحدي' }
  ];
  var chips = wrap.querySelector('#mtgChips');
  CHIPS.forEach(function (c) {
    var b = document.createElement('button');
    b.className = 'mtgChip';
    b.type = 'button';
    b.textContent = c.k;
    b.onclick = function () { input.value = c.q; ask(); };
    chips.appendChild(b);
  });

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function ask() {
    var q = (input.value || '').trim();
    if (!q) { input.focus(); return; }
    var hits = find(q);
    if (!hits.length) {
      out.innerHTML = '<div class="mtgHint">مالقيتش حاجة بالاسم ده في محتوى ' + esc(G.name) + '. جرّب كلمة تانية (مثال: مراجعة، امتحان، كتاب، قصة، جدول)، أو اسأل المستر على واتساب.</div>'
        + '<a class="mtgWa" target="_blank" rel="noopener" href="https://wa.me/' + WA_NUM + '?text=' + encodeURIComponent('سؤال في ' + (G.name || '') + ': ' + q) + '">اسأل المستر على واتساب</a>';
      return;
    }
    var h = '';
    hits.forEach(function (x) {
      var c = x.c;
      h += '<a class="mtgCard" href="' + esc(c.u) + '"><b>' + esc(c.t) + '</b>'
        + (c.d ? '<span>' + esc(c.d) + '</span>' : '')
        + '<i>افتح ←</i></a>';
    });
    if (hits.length === 1) h += '<div class="mtgHint">لو ده مش اللي بتدور عليه، جرّب كلمة تانية أو اسأل المستر على واتساب.</div>';
    out.innerHTML = h;
  }

  wrap.querySelector('#mtgGo').onclick = ask;
  input.addEventListener('keydown', function (e) { if (e.key === 'Enter') ask(); });
  wrap.querySelector('#mtgClose').onclick = function () { wrap.classList.remove('on'); };
  wrap.addEventListener('click', function (e) { if (e.target === wrap) wrap.classList.remove('on'); });
  btn.onclick = function () {
    wrap.classList.add('on');
    if (!out.innerHTML) {
      out.innerHTML = '<div class="mtgHint">اكتب سؤالك، أو اختار من اللي فوق. المساعد بيجاوب من محتوى ' + esc(G.name) + ' على المنصة (مراجعاتك وامتحاناتك وكتبك وقصصك)، ومش بيدخل على الإنترنت.</div>';
    }
    setTimeout(function () { try { input.focus(); } catch (e) {} }, 120);
  };
})();
