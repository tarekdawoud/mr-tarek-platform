/* مراجعة إجابات الطالب بعد التسليم — ملف مشترك لكل امتحانات المنصة
   يشتغل تلقائيا: يستقبل رد التسليم من سكربت الامتحان، ولو فيه review يعرضها.
   السلوك: «الغلط بس» افتراضي + زرار «الكل». */
(function () {
  if (window.__mtpReview) return;
  window.__mtpReview = 1;

  var CSS = [
    '.rvw{margin-top:16px}',
    '.rvbar{display:flex;justify-content:space-between;align-items:center;margin-top:16px;font-size:15px;color:#1d4e89;gap:8px;flex-wrap:wrap}',
    '.rvbtns{display:flex;gap:6px}',
    '.rvt{font-family:inherit;font-size:13px;font-weight:900;border:2px solid #cfdcee;background:#fff;color:#1d4e89;border-radius:8px;padding:5px 10px;cursor:pointer}',
    '.rvt.on{background:#1d4e89;color:#fff;border-color:#1d4e89}',
    '.rvq{background:#fff;border:2px solid #eef2f7;border-radius:10px;padding:10px 12px;margin-top:8px}',
    '.rvq.bad{border-color:#f0c9bd;background:#fdf7f5}',
    '.rvq.good{border-color:#cfe6d8;background:#f7fbf8}',
    '.rvq .st{font-weight:900;font-size:15px;color:#1b2a41;line-height:1.7}',
    '.rvq .st .num{color:#1d4e89}',
    '.rvq .ln{font-size:14px;margin-top:6px;line-height:1.7}',
    '.rvq .ln .lbl{color:#7b8aa3;font-weight:900}',
    '.rvq .ln .good{color:#0f7b57;font-weight:900}',
    '.rvq .ln .bad{color:#b0543a;font-weight:900}',
    '.rvq .ln .mut{color:#5b6b82}',
    '.rvnote{font-size:13px;color:#5b6b82;margin-top:8px}'
  ].join('\n');

  function injectCSS() {
    if (document.getElementById('mtpReviewCSS')) return;
    var s = document.createElement('style');
    s.id = 'mtpReviewCSS';
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  function esc(t) {
    return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  var state = { list: [], mode: 'wrong', box: null };

  function target() {
    var ids = ['resultView', 'result', 'results', 'resView', 'resultCard'];
    for (var i = 0; i < ids.length; i++) {
      var el = document.getElementById(ids[i]);
      if (el) return el;
    }
    var anchor = document.getElementById('resTable') || document.getElementById('scoreNum');
    if (anchor) {
      var p = anchor;
      while (p && p !== document.body && !p.classList.contains('card')) p = p.parentElement;
      if (p) return p;
    }
    return document.body;
  }

  function build() {
    var host = target();
    if (!host) return null;
    if (state.box && document.body.contains(state.box)) return state.box;
    injectCSS();
    var wrap = document.createElement('div');
    wrap.className = 'rvw';
    wrap.id = 'mtpReviewWrap';
    wrap.innerHTML = '<div class="rvbar"><b>مراجعة إجاباتك</b>' +
      '<span class="rvbtns"><button type="button" class="rvt on" id="mtpRvWrong">الغلط بس</button>' +
      '<button type="button" class="rvt" id="mtpRvAll">الكل</button></span></div>' +
      '<div id="mtpRvBox"></div>';
    host.appendChild(wrap);
    state.box = wrap;
    wrap.querySelector('#mtpRvWrong').onclick = function () { state.mode = 'wrong'; paint(); };
    wrap.querySelector('#mtpRvAll').onclick = function () { state.mode = 'all'; paint(); };
    return wrap;
  }

  function paint() {
    var wrap = build();
    if (!wrap) return;
    var box = wrap.querySelector('#mtpRvBox');
    var html = '';
    state.list.forEach(function (it) {
      if (state.mode === 'wrong' && it.ok) return;
      html += '<div class="rvq ' + (it.ok ? 'good' : 'bad') + '">';
      html += '<div class="st"><span class="num">' + esc(it.n) + '.</span> ' + esc(it.stem) + '</div>';
      if (it.kind === 'match' && it.pairs) {
        it.pairs.forEach(function (pr) {
          var okp = (String(pr.pick) === String(pr.right));
          html += '<div class="ln"><span class="lbl">' + esc(pr.l) + ':</span> ' +
            (okp ? '<span class="good">' + esc(pr.right) + ' ✓</span>'
                 : '<span class="bad">' + esc(pr.pick || '—') + ' ✗</span> <span class="mut">الصح: </span><span class="good">' + esc(pr.right) + '</span>') +
            '</div>';
        });
      } else {
        html += '<div class="ln"><span class="lbl">إجابتك:</span> ' +
          (it.ok ? '<span class="good">' + esc(it.pick) + ' ✓</span>'
                 : '<span class="bad">' + esc(it.pick || 'مفيش إجابة') + ' ✗</span>') + '</div>';
        if (!it.ok) html += '<div class="ln"><span class="lbl">الصح:</span> <span class="good">' + esc(it.correct) + '</span></div>';
      }
      html += '</div>';
    });
    if (!html) html = '<p class="rvnote">مفيش أسئلة غلط — كل حاجة صح 🎉</p>';
    box.innerHTML = html;
    var w = wrap.querySelector('#mtpRvWrong'), a = wrap.querySelector('#mtpRvAll');
    if (w) w.className = 'rvt' + (state.mode === 'wrong' ? ' on' : '');
    if (a) a.className = 'rvt' + (state.mode === 'all' ? ' on' : '');
  }

  function show(list) {
    state.list = list || [];
    state.mode = 'wrong';
    var old = document.getElementById('mtpReviewWrap');
    if (old) old.remove();
    state.box = null;
    if (!state.list.length) return;
    setTimeout(paint, 80);
    setTimeout(paint, 600);
  }

  // التقاط رد التسليم من صفحة الامتحان
  var of = window.fetch;
  if (of) {
    window.fetch = function () {
      var p = of.apply(this, arguments);
      try {
        p.then(function (r) {
          try {
            r.clone().json().then(function (d) {
              if (d && d.review && d.review.length) show(d.review);
            }).catch(function () {});
          } catch (e) {}
        }).catch(function () {});
      } catch (e) {}
      return p;
    };
  }
  window.mtpShowReview = show;
})();
