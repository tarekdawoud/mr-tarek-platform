/* ask-embed.js — زر المساعدة «مشكلة في الامتحان» لصفحات الامتحانات
   - يحمّل embed.js من الـWorker (الزرار + اللوحة).
   - بيحفظ كود الطالب في localStorage عشان اللوحة تفتح بكوده من غير ما يكتبه.
   - عدّاد «الخروج من الصفحة» بيفضل شغال زي ما هو. الاستثناء الوحيد: ضغطة زرار
     «ابعت للمستر على واتساب» جوه اللوحة — بتبعت رسالة postMessage، والاستثناء
     بيغطي الخروج اللي بعدها بثواني (مرة واحدة لكل ضغطة). لو مفيش رسالة، مفيش استثناء. */
(function(){
  if (window.__mtAskEmbedInstalled) return;
  window.__mtAskEmbedInstalled = 1;

  var BASE = 'https://mr-tarek-ask-preview.mrtarekdawoud.workers.dev';
  var WA_WINDOW_MS = 15000;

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

  /* 2) استثناء واحد بس: ضغطة واتساب من جوه اللوحة */
  function panelFrame(){
    var fr = document.querySelectorAll('iframe[src*="/panel"]');
    return fr.length ? fr[fr.length - 1] : null;
  }
  window.addEventListener('message', function(e){
    try {
      var fr = panelFrame();
      if (!fr || e.source !== fr.contentWindow) return;
      if (e.origin !== BASE) return;
      var d = e.data;
      if (d && typeof d === 'object' && d.mtAsk === 'wa') window.__mtAskWaAt = Date.now();
    } catch(err){}
  }, false);

  function guardSwitches(){
    if (typeof window.onSwitch !== 'function' || window.onSwitch.__mtAskGuarded) return;
    var orig = window.onSwitch;
    var wrapped = function(){
      try {
        if (window.__mtAskWaAt && (Date.now() - window.__mtAskWaAt) < WA_WINDOW_MS) {
          window.__mtAskWaAt = 0;   /* استثناء واحد لكل ضغطة */
          return;
        }
      } catch(e){}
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

  /* 4) على الموبايل الزر بيبقى صغير عشان ميغطيش نص السؤال */
  function compact(){
    try {
      if (window.innerWidth > 480) return;
      var btns = document.querySelectorAll('button');
      for (var i = 0; i < btns.length; i++){
        var b = btns[i];
        if (b.textContent.indexOf('مشكلة في الامتحان') >= 0){
          b.textContent = '🛟 مساعدة';
          b.style.padding = '10px 14px';
          b.style.fontSize = '13px';
          b.style.borderRadius = '20px';
        }
      }
    } catch(e){}
  }

  /* 4b) في صفحات الامتحانات: الزر العائم بيختفي أثناء الامتحان عشان ميجيش فوق آخر اختيار */
  function examGuard(){
    try {
      var ev = document.getElementById('examView');
      if (!ev) return;
      function sync(){
        var inExam = !ev.classList.contains('hide');
        var bs = document.querySelectorAll('button');
        for (var i = 0; i < bs.length; i++){
          var b = bs[i], t = b.textContent || '';
          if (t.indexOf('🛟') >= 0 || t.indexOf('مشكلة في الامتحان') >= 0){
            b.style.display = inExam ? 'none' : '';
          }
        }
      }
      sync();
      try { new MutationObserver(sync).observe(ev, {attributes:true, attributeFilter:['class']}); } catch(e){}
      setTimeout(sync, 700);
    } catch(e){}
  }

  /* 5) تحميل زر المساعدة نفسه */
  var s = document.createElement('script');
  s.src = BASE + '/embed.js';
  s.defer = true;
  s.onload = function(){ pad(); compact(); examGuard(); setTimeout(compact, 400); setTimeout(examGuard, 400); };
  (document.head || document.documentElement).appendChild(s);
})();
