/* حارس اللمس — يمنع اختيار الإجابة بالغلط وقت تمرير الصفحة
   tap-guard.js — v1 (2026-12-26)
   الاختيار بيتحسب بس لو: الضغطة بدأت وانتهت على نفس الزرار، من غير حركة أكتر من ١٠ بكسل،
   والصفحة مااتحركتش أثناء الضغط (يعني مش لمسة لإيقاف التمرير)، ومش ضغطة طويلة. */
(function () {
  if (window.__mtpTapGuard) return;
  window.__mtpTapGuard = 1;

  var MOVE_PX = 10;
  var SCROLL_EPS = 3;
  var MAX_PRESS_MS = 900;
  var DOWN_TTL = 1600;

  var sx = 0, sy = 0, st = 0, sy0 = 0, sEl = null, down = false, bad = false, lastDown = 0;

  function now() { return Date.now(); }
  function scrollPos() {
    return (window.pageYOffset || 0) + (window.pageXOffset || 0) * 1000;
  }
  function pt(e) {
    if (e.touches && e.touches[0]) return e.touches[0];
    if (e.changedTouches && e.changedTouches[0]) return e.changedTouches[0];
    if (e.clientX != null) return e;
    return null;
  }
  function start(e) {
    var p = pt(e);
    if (!p || p.clientX == null) return;
    sx = p.clientX; sy = p.clientY; st = now(); sy0 = scrollPos(); sEl = e.target;
    down = true; bad = false; lastDown = st;
  }
  function move(e) {
    if (!down) return;
    var p = pt(e);
    if (!p || p.clientX == null) return;
    if (Math.abs(p.clientX - sx) > MOVE_PX || Math.abs(p.clientY - sy) > MOVE_PX) bad = true;
    if (Math.abs(scrollPos() - sy0) > SCROLL_EPS) bad = true;
  }
  function end(e) {
    if (!down) return;
    down = false;
    var p = pt(e);
    if (p && p.clientX != null &&
        (Math.abs(p.clientX - sx) > MOVE_PX || Math.abs(p.clientY - sy) > MOVE_PX)) bad = true;
    if (Math.abs(scrollPos() - sy0) > SCROLL_EPS) bad = true;
  }

  document.addEventListener('touchstart', start, { passive: true, capture: true });
  document.addEventListener('touchmove', move, { passive: true, capture: true });
  document.addEventListener('touchend', end, { passive: true, capture: true });
  document.addEventListener('pointerdown', start, true);
  document.addEventListener('pointermove', move, true);
  document.addEventListener('pointerup', end, true);

  function isOption(el) {
    if (!el || !el.closest) return null;
    return el.closest('.opt, button.opt, label.opt');
  }

  document.addEventListener('click', function (e) {
    var btn = isOption(e.target);
    if (!btn) return;
    var t = now();
    var block = false;
    if ((t - lastDown) < DOWN_TTL) {
      if (bad) block = true;
      if ((t - st) > MAX_PRESS_MS) block = true;
      if (sEl && sEl !== btn && !btn.contains(sEl)) block = true;
    }
    if (block) {
      e.preventDefault();
      e.stopPropagation();
      if (e.stopImmediatePropagation) e.stopImmediatePropagation();
    }
  }, true);

  try {
    var css = document.createElement('style');
    css.textContent = '.opt,button.opt,label.opt{touch-action:manipulation;-webkit-tap-highlight-color:transparent}';
    (document.head || document.documentElement).appendChild(css);
  } catch (err) {}
})();

/* حفظ تلقائي + استئناف + حماية الخروج — الحفظ يشتغل بس لو المحرك رجّع autosave:true */
(function () {
  if (window.__mtpAutosave) return;
  window.__mtpAutosave = 1;
  var on = false, last = 0, busy = false;
  function rem() { try { return (typeof remainingSec === 'function') ? remainingSec() : null; } catch (e) { return null; } }
  function dur() { try { return (window.S && S.startedAt) ? Math.round((Date.now() - S.startedAt) / 1000) : null; } catch (e) { return null; } }
  function send(imm) {
    var St = window.S;
    if (!on || !St || !St.token || St.submitted) return;
    var t = Date.now();
    if (!imm && t - last < 24000) return;
    if (busy) return;
    last = t; busy = true;
    var p = { action: 'save', token: St.token, answers: St.answers || {}, switches: St.switches || 0, durationSec: dur(), remainingSec: rem() };
    try {
      if (imm && navigator.sendBeacon && window.API_URL) {
        navigator.sendBeacon(API_URL, new Blob([JSON.stringify(p)], { type: 'text/plain' }));
        busy = false; return;
      }
    } catch (e) {}
    try {
      var r = (typeof apiPost === 'function') ? apiPost(p) : null;
      Promise.resolve(r).catch(function () {}).then(function () { busy = false; });
    } catch (e) { busy = false; }
  }
  setInterval(function () { send(false); }, 25000);
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') send(true); });
  window.addEventListener('pagehide', function () { send(true); });
  window.addEventListener('beforeunload', function (e) {
    var St = window.S;
    if (!St || !St.token || St.submitted) return;
    send(true);
    e.preventDefault();
    e.returnValue = 'إجاباتك لسه مسلّمتش — متأكد إنك عايز تخرج؟';
    return e.returnValue;
  });
  if (typeof window.apiPost === 'function') {
    var orig = window.apiPost;
    window.apiPost = function (o) {
      var r = orig.apply(this, arguments);
      try {
        Promise.resolve(r).then(function (d) {
          if (d && d.autosave) on = true;
          if (d && d.resumed) setTimeout(function () {
            try {
              if (d.answers && window.S) S.answers = d.answers;
              if (d.remainingSec != null && window.S) S.endAt = Date.now() + Number(d.remainingSec) * 1000;
              if (typeof renderSection === 'function' && S && S.i != null) renderSection();
            } catch (e) {}
          }, 0);
          return d;
        });
      } catch (e) {}
      return r;
    };
  }
})();

/* حفظ تلقائي + استئناف + حماية الخروج — الحفظ يشتغل بس لو المحرك رجّع autosave:true */
(function () {
  if (window.__mtpAutosave) return;
  window.__mtpAutosave = 1;
  var last = 0, busy = false;
  function rem() { try { if (window.S && S.endAt) return Math.max(0, Math.round((S.endAt - Date.now()) / 1000)); } catch (e) {} return null; }
  function dur() { try { return (window.S && S.startedAt) ? Math.round((Date.now() - S.startedAt) / 1000) : null; } catch (e) { return null; } }
  function secIdx() { try { return (window.S && S.i != null) ? Number(S.i) : 0; } catch (e) { return 0; } }
  function live() { var St = window.S; return !!(St && St.token && !St.submitted); }
  function send(imm) {
    if (!live()) return;
    var t = Date.now();
    if (!imm && t - last < 24000) return;
    if (busy) return;
    last = t; busy = true;
    var p = { action: 'save', token: S.token, answers: S.answers || {}, switches: S.switches || 0, durationSec: dur(), remainingSec: rem() };
    try {
      var r = (typeof apiPost === 'function') ? apiPost(p) : null;
      Promise.resolve(r).catch(function () {}).then(function () { busy = false; });
    } catch (e) { busy = false; }
  }
  // عند الخروج: إيقاف مؤقت (يحفظ الإجابات والوقت ورقم السؤال) — المحرك بيرجّع نفس المحاولة لما يرجع
  function pause() {
    if (!live()) return;
    var p = { action: 'pause', token: S.token, answers: S.answers || {}, switches: S.switches || 0,
      remainingSec: rem(), secIdx: secIdx(), durationSec: dur() };
    try {
      if (navigator.sendBeacon && window.API_URL) {
        navigator.sendBeacon(API_URL, new Blob([JSON.stringify(p)], { type: 'text/plain' }));
        return;
      }
    } catch (e) {}
    try { if (typeof apiPost === 'function') apiPost(p).catch(function () {}); } catch (e) {}
  }
  setInterval(function () { send(false); }, 25000);
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') pause(); });
  window.addEventListener('pagehide', function () { pause(); });
  window.addEventListener('beforeunload', function (e) {
    if (!live()) return;
    pause();
    e.preventDefault();
    e.returnValue = 'إجاباتك لسه مسلّمتش — متأكد إنك عايز تخرج؟';
    return e.returnValue;
  });
  function applyResume(d) {
    if (!d || !d.resume) return;
    var tries = 0, setEnd = false;
    var iv = setInterval(function () {
      try {
        if (window.S && S.token) {
          if (d.answers) S.answers = d.answers;
          if (d.secIdx != null) S.i = Number(d.secIdx) || 0;
          if (!setEnd && d.remainingSec != null) { S.endAt = Date.now() + Number(d.remainingSec) * 1000; setEnd = true; }
          if (typeof renderSection === 'function') renderSection();
        }
      } catch (e) {}
      if (++tries > 8) clearInterval(iv);
    }, 250);
  }
  function hook(name) {
    var f = window[name];
    if (typeof f !== 'function' || f.__mtpHooked) return;
    var w = function (o) {
      var r = f.apply(this, arguments);
      try { Promise.resolve(r).then(applyResume); } catch (e) {}
      return r;
    };
    w.__mtpHooked = true;
    window[name] = w;
  }
  hook('apiGet'); hook('apiPost');
  var hk = 0;
  var piv = setInterval(function () { hook('apiGet'); hook('apiPost'); if (++hk > 120) clearInterval(piv); }, 500);
})();
