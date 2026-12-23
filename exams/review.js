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

/* ===== حفظ تلقائي + حفظ عند الخروج (بيشتغل في كل صفحات الامتحانات) ===== */
(function () {
  if (window.__mtpAutoSave) return;
  window.__mtpAutoSave = 1;

  var HIDDEN_SAVE_MS = 8000;  /* لو الصفحة اتخفت أكتر من كده بنحفظ على السيرفر */
  var LOCAL_MS = 20000;        /* حفظ محلي دوري */
  var hideTimer = null, localTimer = null, autoPaused = false, lastSave = 0;

  function st(){ return window.S || null; }
  function api(){ return window.API_URL || ''; }
  function active(){ var s = st(); return !!(s && s.token && !s.submitted); }
  function answers(){ try { if (typeof window.collectCurrent === 'function') window.collectCurrent(); } catch (e) {} var s = st(); return (s && s.answers) || {}; }
  function remaining(){
    try { if (typeof window.remainingSec === 'function') return window.remainingSec(); } catch (e) {}
    var s = st();
    if (s && s.endAt) return Math.max(0, Math.round((s.endAt - Date.now()) / 1000));
    return 0;
  }
  /* بعض صفحات الامتحانات شغالة على نسخة قديمة من السيرفر مش بتعرف إجراء pause؛ بنكتشفها من وجود دالة الإيقاف في الصفحة */
  function canPause(){ try { return (typeof window.pauseExam === 'function') || !!(st() && st().endAt && document.getElementById('pauseBtn')); } catch (e) { return false; } }
  function codeNow(){ try { var el = document.getElementById('codeInp'); return ((el && el.value) || '').replace(/\s/g, ''); } catch (e) { return ''; } }

  function saveLocal() {
    var s = st(); if (!s || !s.token) return;
    try { localStorage.setItem('mtp_ans_' + s.token, JSON.stringify({ a: answers(), i: s.i || 0, t: Date.now() })); } catch (e) {}
  }

  function saveServer() {
    if (!active()) return;
    var s = st();
    var body = JSON.stringify({ action: 'pause', token: s.token, answers: answers(), switches: s.switches || 0, remainingSec: remaining(), secIdx: s.i || 0 });
    var sent = false;
    try { if (navigator.sendBeacon) sent = navigator.sendBeacon(api(), new Blob([body], { type: 'text/plain' })); } catch (e) {}
    if (!sent) { try { fetch(api(), { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: body, keepalive: true }); } catch (e) {} }
    autoPaused = canPause(); lastSave = Date.now();
  }

  /* رجوع الطالب بعد حفظ تلقائي: نكمّل المحاولة بصمت عشان يقدر يسلّم عادي */
  function resumeQuietly() {
    if (!autoPaused) return;
    var c = codeNow(); if (!c) return;
    autoPaused = false;
    var dev = JSON.stringify({ ua: navigator.userAgent, platform: navigator.platform || '', screen: (screen.width + 'x' + screen.height), lang: navigator.language || '', tz: -new Date().getTimezoneOffset() / 60, did: (function(){ try { return localStorage.getItem('mtp_did') || ''; } catch(e){ return ''; } })() });
    try { fetch(api() + '?action=start&code=' + encodeURIComponent(c) + '&device=' + encodeURIComponent(dev), { cache: 'no-store' }); } catch (e) {}
  }

  function onHidden() {
    saveLocal();
    if (!active()) return;
    if (hideTimer) clearTimeout(hideTimer);
    hideTimer = setTimeout(function () { hideTimer = null; if (document.visibilityState === 'hidden') saveServer(); }, HIDDEN_SAVE_MS);
  }
  function onVisible() {
    if (hideTimer) { clearTimeout(hideTimer); hideTimer = null; }
    if (autoPaused) resumeQuietly();
  }

  function boot() {
    if (!api()) return;
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'hidden') onHidden(); else onVisible();
    });
    window.addEventListener('pagehide', function () { saveLocal(); saveServer(); });
    window.addEventListener('beforeunload', function () { saveLocal(); });
    document.addEventListener('input', function () { saveLocal(); }, true);
    document.addEventListener('change', function () { saveLocal(); }, true);
    localTimer = setInterval(saveLocal, LOCAL_MS);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();


/* شبكة أمان للاختيار — 2026-12-23-06
   البلوك المضمّن في كل صفحة فيه throttle عام 250ms بيخلي أي لمستين متقاربتين تفقد التانية.
   الهاندلر ده بيلف في مرحلة الـbubble وبينفّذ التحديد لو البلوك ما نفّذوش. التحديد idempotent (set مش toggle). */
(function(){
  if(window.__mtpPickSafe) return; window.__mtpPickSafe=1;
  function apply(el){
    var id=el.getAttribute('data-item'), val=el.getAttribute('data-val');
    if(!id) return;
    var box=document.getElementById('qBox')||document;
    var list=box.querySelectorAll('button.opt[data-item="'+id+'"]');
    for(var i=0;i<list.length;i++){ list[i].classList.remove('sel'); list[i].setAttribute('aria-pressed','false'); }
    el.classList.add('sel'); el.setAttribute('aria-pressed','true');
    try{ if(window.S && S.answers){ S.answers[id]=val; } }catch(e){}
  }
  function handler(ev){
    var t=ev.target;
    while(t && t!==document && !(t.classList && t.classList.contains('opt'))) t=t.parentElement;
    if(!t || t===document || !t.classList || !t.classList.contains('opt')) return;
    if(t.classList.contains('sel')) return;
    apply(t);
  }
  ['pointerup','touchend','click'].forEach(function(tp){ document.addEventListener(tp, handler, false); });
})();
