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
