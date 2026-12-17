/* ask-embed.js — زر المساعدة «مشكلة في الامتحان» لصفحات الامتحانات
   يحمّل embed.js من الـWorker، ويحمي عدّاد «الخروج من الصفحة» من الاحتساب
   لما الطالب يفتح لوحة المساعدة أو يكتب جواها (التركيز على الـiframe كان بيتحسب خروج). */
(function(){
  if (window.__mtAskEmbedInstalled) return;
  window.__mtAskEmbedInstalled = 1;

  var BASE = 'https://mr-tarek-ask-preview.mrtarekdawoud.workers.dev';

  /* 1) كود الطالب في localStorage — اللوحة تفتح بكوده من غير ما يكتبه تاني */
  function rememberCode(v){
    v = String(v == null ? '' : v).replace(/\s/g, '');
    try { if (v.length >= 4) localStorage.setItem('studentCode', v); } catch(e){}
  }
  document.addEventListener('input', function(e){
    var el = e.target;
    if (el && el.id === 'codeInp') rememberCode(el.value);
  }, true);
  document.addEventListener('click', function(e){
    var el = e.target;
    if (el && el.id === 'startBtn') {
      var inp = document.getElementById('codeInp');
      if (inp) rememberCode(inp.value);
    }
  }, true);

  /* 2) حماية عدّاد الخروج: طول ما لوحة المساعدة مفتوحة مفيش احتساب خروج
        (اللوحة وزرار واتساب جواها جزء من مسار المساعدة، مش مغادرة الامتحان).
        لما اللوحة تتقفل، العدّاد يرجع يشتغل عادي زي ما كان. */
  function panelOpen(){
    var kids = document.body ? document.body.children : [];
    for (var i = 0; i < kids.length; i++){
      var k = kids[i];
      if (k.tagName === 'DIV' && k.querySelector && k.querySelector('iframe[src*="/panel"]')) return true;
    }
    return false;
  }
  function guardSwitches(){
    if (typeof window.onSwitch !== 'function' || window.onSwitch.__mtAskGuarded) return;
    var orig = window.onSwitch;
    var wrapped = function(){
      try { if (panelOpen()) return; } catch(e){}
      return orig.apply(this, arguments);
    };
    wrapped.__mtAskGuarded = 1;
    window.onSwitch = wrapped;
  }
  guardSwitches();

  /* 3) هامش سفلي بسيط عشان الزر الثابت ميغطيش آخر حاجة في الصفحة */
  function pad(){
    try {
      if (!document.body.dataset.mtAskPad) {
        document.body.dataset.mtAskPad = '1';
        document.body.style.paddingBottom = '78px';
      }
    } catch(e){}
  }

  /* 4) تحميل زر المساعدة نفسه */
  var s = document.createElement('script');
  s.src = BASE + '/embed.js';
  s.defer = true;
  s.onload = pad;
  (document.head || document.documentElement).appendChild(s);
})();
