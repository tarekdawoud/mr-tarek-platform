/* ask.js — زر المساعدة العامة لمنصة مستر طارق داود
   يشتغل على: الرئيسية / حصتي / التسجيل.
   - FAQ محلية فقط من معلومات المنصة الموثقة. أي سؤال خارجها بيتحول للمستر على واتساب.
   - كود الطالب بيتقري من localStorage بس عشان يتبعت مع رسالة الواتساب لو موجود،
     ومبيتخزنش أو يتسجل أو يتبعت في أي مكان تاني.
   - ستايل inline بالكامل (صفحة /join/ عندها قاعدة button{width:100%} لازم متأثرش على الزرار).
   - عربي فقط، وdir=rtl ثابت على الزرار واللوحة حتى لو الصفحة اتقلبت إنجليزي. */
(function () {
  if (window.__mtAskGeneralInstalled) return;
  window.__mtAskGeneralInstalled = 1;

  var WA_NUMBER = '201005445395';
  var BLUE = '#1d6fe0';
  var GREEN = '#1f9d55';

  /* ---------- بيانات الإجابات (من معلومات المنصة فقط) ---------- */
  var FAQ = [
    {
      id: 'register', label: '📝 التسجيل',
      keys: ['تسجيل', 'سجل', 'اشترك', 'اشتراك', 'جديد', 'انضم', 'استمارة', 'قدم'],
      title: 'التسجيل في المنصة',
      body: 'علشان تسجل، املأ استمارة التسجيل في صفحة «سجّل الآن» (/join/): الاسم، الصف، المجموعة، وتليفون ولي الأمر. المستر بيراجع الطلب، وبعد الموافقة بيوصلك كود الدخول على واتساب.'
    },
    {
      id: 'login', label: '🔑 الدخول والكود',
      keys: ['كود', 'دخول', 'ادخل', 'دخل', 'رقم', 'مش شغال', 'خطا', 'غلط', 'نسيت', 'باسورد', 'كلمة السر'],
      title: 'الدخول بالكود',
      body: 'كود الدخول 8 أرقام. اكتبه في صفحة «حصتي» (/student/) أو من الرئيسية. لو الكود مش شغال: تأكد إنك كاتب الأرقام صح من غير مسافات، وجرّب تاني. ولو لسه مش شغال، ابعت للمستر على واتساب.'
    },
    {
      id: 'exams', label: '📝 الامتحانات',
      keys: ['امتحان', 'اختبار', 'امتحانات', 'الكتروني', 'موعد', 'ميعاد', 'متي', 'امتي', 'يفتح', '28', 'ديسمبر'],
      title: 'الامتحانات الإلكترونية',
      body: 'الامتحانات الإلكترونية من صفحة صفك أو من /exams/. امتحان 3 إعدادي — الوحدتين 1+2 — مفتوح لحد 28 ديسمبر 23:00. النتيجة بتظهر في «حصتي» بعد التسليم.'
    },
    {
      id: 'fees', label: '💰 المصاريف',
      keys: ['مصاريف', 'فلوس', 'دفع', 'ادفع', 'سعر', 'رسوم', 'بكالوريا', 'اشتراك شهري', 'بكام', 'التكلفة'],
      title: 'المصاريف',
      body: 'يرجي التواصل مع المستر لمعرفة المصاريف'
    },
    {
      id: 'grades', label: '📊 الدرجات والنتائج',
      keys: ['درجة', 'درجات', 'نتيجة', 'نتائج', 'حضور', 'نتيجتي', 'غايب', 'تقدير'],
      title: 'الدرجات والنتائج',
      body: 'بعد ما تدخل بالكود في «حصتي» (/student/) هتلاقي درجاتك وحضورك ونتائج امتحاناتك.'
    },
    {
      id: 'homework', label: '📚 الواجبات',
      keys: ['واجب', 'واجبات', 'تسليم', 'هوم ورك', 'سلم'],
      title: 'الواجبات',
      body: 'الواجبات من تبويب «الواجبات» في «حصتي»: ابعت الحل نص أو صورة، والمستر بيصححه من 0 لـ 10.'
    },
    {
      id: 'challenges', label: '🏆 التحديات',
      keys: ['تحدي', 'تحديات', 'نقاط', 'صدارة', 'نقطه', 'مسابقة', 'نقط'],
      title: 'التحديات',
      body: 'التحديات في /challenges/: تحدي يومي ونقاط ولوحة صدارة. ادخل بالكود بتاعك.'
    },
    {
      id: 'contact', label: '📱 التواصل',
      keys: ['تواصل', 'واتساب', 'واتس', 'رقم', 'مستر', 'تليفون', 'اتصل', 'كلم'],
      title: 'التواصل مع المستر',
      body: 'واتساب المستر: 01005445395.'
    }
  ];

  /* ---------- أدوات ---------- */
  function norm(s) {
    return String(s || '')
      .replace(/[أإآٱ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي')
      .replace(/[ًٌٍَُِّْـ]/g, '').replace(/\s+/g, ' ').trim();
  }
  function savedCode() {
    try {
      return localStorage.getItem('studentCode') ||
             localStorage.getItem('hasti_ch_code') || '';
    } catch (e) { return ''; }
  }
  function el(tag, cssText) {
    var n = document.createElement(tag);
    if (cssText) n.style.cssText = cssText;
    return n;
  }
  function txt(parent, text, cssText) {
    var n = el('div', cssText || '');
    n.textContent = text;
    parent.appendChild(n);
    return n;
  }
  function findFaq(q) {
    var nq = norm(q);
    if (!nq) return null;
    for (var i = 0; i < FAQ.length; i++) {
      for (var j = 0; j < FAQ[i].keys.length; j++) {
        if (nq.indexOf(norm(FAQ[i].keys[j])) >= 0) return FAQ[i];
      }
    }
    return null;
  }
  function waLink(question) {
    var msg = 'السلام عليكم يا مستر، عندي سؤال عن المنصة: ' + question;
    var code = savedCode();
    if (code) msg += ' (الكود: ' + code + ')';
    return 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(msg);
  }

  /* ---------- لو زرار بوت الامتحانات موجود على الصفحة، متعملش زرار تاني ---------- */
  function examBtnPresent() {
    var btns = document.querySelectorAll('button');
    for (var i = 0; i < btns.length; i++) {
      if ((btns[i].textContent || '').indexOf('مشكلة في الامتحان') >= 0) return true;
    }
    return false;
  }

  /* ---------- الزرار العائم ---------- */
  /* الزرار في الأسفل يمين: زرار الواتساب الأخضر العائم في الرئيسية قاعد في
     الأسفل شمال (inset-inline-end في RTL) فأي زرار شمال هيغطيه. اللوحة overlay
     في نص الشاشة فمكانها مش مرتبط بمكان الزرار. */
  var btn = el('button',
    'position:fixed;bottom:18px;right:18px;z-index:99999;background:' + BLUE + ';color:#fff;' +
    'border:0;border-radius:24px;padding:12px 18px;font:700 14px system-ui,Arial,sans-serif;' +
    'box-shadow:0 6px 18px rgba(0,0,0,.25);cursor:pointer;width:auto;max-width:none;' +
    'margin:0;line-height:1.4;box-sizing:border-box;');
  btn.id = 'mtp-ask-btn';
  btn.setAttribute('dir', 'rtl');
  btn.type = 'button';
  btn.textContent = '💬 مساعدة المنصة';

  function compact() {
    try {
      if (window.innerWidth > 480) return;
      btn.textContent = '💬 مساعدة';
      btn.style.padding = '10px 14px';
      btn.style.fontSize = '13px';
      btn.style.borderRadius = '20px';
    } catch (e) {}
  }

  /* هامش سفلي عشان الزرار الثابت ميغطيش آخر حاجة في الصفحة (نفس نمط بوت الامتحانات) */
  function pad() {
    try {
      if (!document.body.dataset.mtAskPad) {
        document.body.dataset.mtAskPad = '1';
        document.body.style.paddingBottom = '78px';
      }
    } catch (e) {}
  }

  /* ---------- اللوحة ---------- */
  var overlay = null;
  function closePanel() {
    if (overlay) { overlay.remove(); overlay = null; }
  }
  function openPanel() {
    if (overlay) { closePanel(); return; }
    overlay = el('div',
      'position:fixed;inset:0;z-index:100000;background:rgba(0,0,0,.45);' +
      'display:flex;align-items:center;justify-content:center;padding:12px;box-sizing:border-box;');
    overlay.setAttribute('dir', 'rtl');
    /* اللوحة عمود flex: رأس ثابت + وسط قابل للتمرير (الإجابة + الشرائح) +
       تذييل مثبّت (الخانة + اسأل + واتساب) فالخانة تفضل ظاهرة دايمًا.
       أقصى ارتفاع مبني على dvh مع هامش 84px فوق وتحت، فاللوحة كلها —
       بالخانة — تقعد فوق أزرار الموبايل العائمة (الواتساب الأخضر وزرار
       المساعدة، آخرهم ~74px من أسفل الشاشة). المتصفحات القديمة اللي
       متعرفش dvh بتقع على 90vh. */
    var card = el('div',
      'display:flex;flex-direction:column;' +
      'width:min(560px,100%);max-height:90vh;max-height:calc(100dvh - 168px);overflow:hidden;border:0;border-radius:18px;' +
      'background:#fff;box-shadow:0 12px 40px rgba(0,0,0,.3);padding:20px;box-sizing:border-box;' +
      'font-family:system-ui,Arial,sans-serif;color:#12233f;text-align:right;');
    overlay.appendChild(card);
    overlay.addEventListener('click', function (e) { if (e.target === overlay) closePanel(); });

    var head = el('div', 'flex:none;display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;');
    card.appendChild(head);
    var h = el('div', 'font-size:20px;font-weight:800;');
    h.textContent = '💬 مساعدة المنصة';
    head.appendChild(h);
    var x = el('button',
      'background:#eef2f8;color:#12233f;border:0;border-radius:50%;width:34px;height:34px;' +
      'font-size:16px;font-weight:700;cursor:pointer;flex:none;width:34px;max-width:none;margin:0;' +
      'padding:0;line-height:1;box-sizing:border-box;');
    x.type = 'button';
    x.textContent = '✕';
    x.addEventListener('click', closePanel);
    head.appendChild(x);

    txt(card, 'اختار من الأسئلة الشائعة، أو اكتب سؤالك — ولو مش لاقي إجابة، ابعت للمستر على واتساب.',
      'flex:none;font-size:14px;color:#54657f;line-height:1.7;margin-bottom:14px;');

    /* الوسط القابل للتمرير: الإجابة + الشرائح */
    var mid = el('div', 'flex:1 1 auto;overflow-y:auto;min-height:0;');
    card.appendChild(mid);

    var answerBox = el('div',
      'background:#f3f6fc;border:1px solid #dbe4f2;border-radius:12px;padding:14px;' +
      'font-size:15px;line-height:1.8;min-height:56px;margin-bottom:14px;box-sizing:border-box;');
    answerBox.id = 'mtAskAnswer';
    answerBox.textContent = '👆 اختار سؤال من تحت، أو اكتب سؤالك في الخانة.';
    mid.appendChild(answerBox);

    function showFaq(item) {
      answerBox.textContent = '';
      var t = el('div', 'font-weight:800;font-size:16px;margin-bottom:6px;');
      t.textContent = item.title;
      var b = el('div', '');
      b.textContent = item.body;
      answerBox.appendChild(t);
      answerBox.appendChild(b);
    }
    function showNoMatch(q) {
      answerBox.textContent = '';
      var t = el('div', 'font-weight:800;font-size:16px;margin-bottom:6px;');
      t.textContent = 'مش لاقي إجابة جاهزة لسؤالك';
      var b = el('div', '');
      b.textContent = 'ممكن تختار من الأسئلة الشائعة فوق، أو ابعت سؤالك للمستر على واتساب بالزرار الأخضر تحت وهيرد عليك.';
      answerBox.appendChild(t);
      answerBox.appendChild(b);
    }

    var chips = el('div', 'display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px;');
    mid.appendChild(chips);
    FAQ.forEach(function (item) {
      var c = el('button',
        'background:#eaf0fa;color:#0a2a5e;border:1px solid #c9d8f0;border-radius:20px;' +
        'padding:8px 14px;font-size:14px;font-weight:700;cursor:pointer;width:auto;max-width:none;' +
        'margin:0;line-height:1.5;box-sizing:border-box;font-family:inherit;');
      c.type = 'button';
      c.textContent = item.label;
      c.addEventListener('click', function () { showFaq(item); });
      chips.appendChild(c);
    });

    /* التذييل المثبّت: الخانة + اسأل + واتساب — مبيتحركش مع التمرير */
    var foot = el('div', 'flex:none;border-top:1px solid #e8edf5;padding-top:12px;');
    card.appendChild(foot);

    var input = el('textarea',
      'width:100%;min-height:64px;border:2px solid #c9d8f0;border-radius:12px;padding:10px 12px;' +
      'font-size:15px;font-family:inherit;line-height:1.6;box-sizing:border-box;resize:vertical;' +
      'color:#12233f;background:#fff;');
    input.id = 'mtAskInput';
    input.placeholder = 'اكتب سؤالك هنا... مثال: الكود مش شغال';
    foot.appendChild(input);

    var askBtn = el('button',
      'display:block;width:100%;background:' + BLUE + ';color:#fff;border:0;border-radius:12px;' +
      'padding:12px;font-size:16px;font-weight:800;cursor:pointer;margin:10px 0 0 0;' +
      'font-family:inherit;box-sizing:border-box;');
    askBtn.type = 'button';
    askBtn.id = 'mtAskBtn';
    askBtn.textContent = 'اسأل';
    askBtn.addEventListener('click', function () {
      var q = input.value.trim();
      if (!q) { answerBox.textContent = 'اكتب سؤالك الأول 🙂'; return; }
      var item = findFaq(q);
      if (item) showFaq(item); else showNoMatch(q);
    });
    foot.appendChild(askBtn);

    var wa = el('a',
      'display:block;text-align:center;background:' + GREEN + ';color:#fff;border-radius:12px;' +
      'padding:12px;font-size:16px;font-weight:800;text-decoration:none;margin:10px 0 0 0;' +
      'font-family:inherit;box-sizing:border-box;');
    wa.textContent = '💬 ابعت للمستر على واتساب';
    wa.target = '_blank';
    wa.rel = 'noopener';
    function refreshWa() {
      wa.href = waLink(input.value.trim() || 'عندي سؤال عن المنصة');
    }
    refreshWa();
    input.addEventListener('input', refreshWa);
    foot.appendChild(wa);
    txt(foot, 'لو كودك محفوظ على الجهاز، هيتبعت مع رسالتك للمستر.',
      'font-size:12px;color:#54657f;text-align:center;margin-top:10px;line-height:1.6;');

    document.body.appendChild(overlay);
  }

  btn.addEventListener('click', openPanel);

  /* ---------- تركيب ---------- */
  function install() {
    if (examBtnPresent()) return; /* بوت الامتحانات موجود — متعملش زرار تاني */
    if (!document.body) return;
    document.body.appendChild(btn);
    pad();
    compact();
    setTimeout(compact, 400);
    /* لو بوت الامتحانات اتحمّل بعدنا، شيل زرارنا عشان ميبقاش فيه زرارين */
    setTimeout(function () {
      if (examBtnPresent()) { closePanel(); if (btn.parentNode) btn.parentNode.removeChild(btn); }
    }, 1200);
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', install);
  } else {
    install();
  }
})();
      id: 'fees', label: '💰 المصاريف',
      keys: ['مصاريف', 'فلوس', 'دفع', 'ادفع', 'سعر', 'رسوم', 'بكالوريا', 'اشتراك شهري', 'بكام', 'التكلفة'],
      title: 'المصاريف',
      body: 'يرجي التواصل مع المستر لمعرفة المصاريف'
    },
    {
      id: 'grades', label: '📊 الدرجات والنتائج',
      keys: ['درجة', 'درجات', 'نتيجة', 'نتائج', 'حضور', 'نتيجتي', 'غايب', 'تقدير'],
      title: 'الدرجات والنتائج',
      body: 'بعد ما تدخل بالكود في «حصتي» (/student/) هتلاقي درجاتك وحضورك ونتائج امتحاناتك.'
    },
    {
      id: 'homework', label: '📚 الواجبات',
      keys: ['واجب', 'واجبات', 'تسليم', 'هوم ورك', 'سلم'],
      title: 'الواجبات',
      body: 'الواجبات من تبويب «الواجبات» في «حصتي»: ابعت الحل نص أو صورة، والمستر بيصححه من 0 لـ 10.'
    },
    {
      id: 'challenges', label: '🏆 التحديات',
      keys: ['تحدي', 'تحديات', 'نقاط', 'صدارة', 'نقطه', 'مسابقة', 'نقط'],
      title: 'التحديات',
      body: 'التحديات في /challenges/: تحدي يومي ونقاط ولوحة صدارة. ادخل بالكود بتاعك.'
    },
    {
      id: 'contact', label: '📱 التواصل',
      keys: ['تواصل', 'واتساب', 'واتس', 'رقم', 'مستر', 'تليفون', 'اتصل', 'كلم'],
      title: 'التواصل مع المستر',
      body: 'واتساب المستر: 01005445395.'
    }
  ];

  /* ---------- أدوات ---------- */
  function norm(s) {
    return String(s || '')
      .replace(/[أإآٱ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي')
      .replace(/[ًٌٍَُِّْـ]/g, '').replace(/\s+/g, ' ').trim();
  }
  function savedCode() {
    try {
      return localStorage.getItem('studentCode') ||
             localStorage.getItem('hasti_ch_code') || '';
    } catch (e) { return ''; }
  }
  function el(tag, cssText) {
    var n = document.createElement(tag);
    if (cssText) n.style.cssText = cssText;
    return n;
  }
  function txt(parent, text, cssText) {
    var n = el('div', cssText || '');
    n.textContent = text;
    parent.appendChild(n);
    return n;
  }
  function findFaq(q) {
    var nq = norm(q);
    if (!nq) return null;
    for (var i = 0; i < FAQ.length; i++) {
      for (var j = 0; j < FAQ[i].keys.length; j++) {
        if (nq.indexOf(norm(FAQ[i].keys[j])) >= 0) return FAQ[i];
      }
    }
    return null;
  }
  function waLink(question) {
    var msg = 'السلام عليكم يا مستر، عندي سؤال عن المنصة: ' + question;
    var code = savedCode();
    if (code) msg += ' (الكود: ' + code + ')';
    return 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(msg);
  }

  /* ---------- لو زرار بوت الامتحانات موجود على الصفحة، متعملش زرار تاني ---------- */
  function examBtnPresent() {
    var btns = document.querySelectorAll('button');
    for (var i = 0; i < btns.length; i++) {
      if ((btns[i].textContent || '').indexOf('مشكلة في الامتحان') >= 0) return true;
    }
    return false;
  }

  /* ---------- الزرار العائم ---------- */
  /* الزرار في الأسفل يمين: زرار الواتساب الأخضر العائم في الرئيسية قاعد في
     الأسفل شمال (inset-inline-end في RTL) فأي زرار شمال هيغطيه. اللوحة overlay
     في نص الشاشة فمكانها مش مرتبط بمكان الزرار. */
  var btn = el('button',
    'position:fixed;bottom:18px;right:18px;z-index:99999;background:' + BLUE + ';color:#fff;' +
    'border:0;border-radius:24px;padding:12px 18px;font:700 14px system-ui,Arial,sans-serif;' +
    'box-shadow:0 6px 18px rgba(0,0,0,.25);cursor:pointer;width:auto;max-width:none;' +
    'margin:0;line-height:1.4;box-sizing:border-box;');
  btn.setAttribute('dir', 'rtl');
  btn.type = 'button';
  btn.textContent = '💬 مساعدة المنصة';

  function compact() {
    try {
      if (window.innerWidth > 480) return;
      btn.textContent = '💬 مساعدة';
      btn.style.padding = '10px 14px';
      btn.style.fontSize = '13px';
      btn.style.borderRadius = '20px';
    } catch (e) {}
  }

  /* هامش سفلي عشان الزرار الثابت ميغطيش آخر حاجة في الصفحة (نفس نمط بوت الامتحانات) */
  function pad() {
    try {
      if (!document.body.dataset.mtAskPad) {
        document.body.dataset.mtAskPad = '1';
        document.body.style.paddingBottom = '78px';
      }
    } catch (e) {}
  }

  /* ---------- اللوحة ---------- */
  var overlay = null;
  function closePanel() {
    if (overlay) { overlay.remove(); overlay = null; }
  }
  function openPanel() {
    if (overlay) { closePanel(); return; }
    overlay = el('div',
      'position:fixed;inset:0;z-index:100000;background:rgba(0,0,0,.45);' +
      'display:flex;align-items:center;justify-content:center;padding:12px;box-sizing:border-box;');
    overlay.setAttribute('dir', 'rtl');
    /* اللوحة عمود flex: رأس ثابت + وسط قابل للتمرير (الإجابة + الشرائح) +
       تذييل مثبّت (الخانة + اسأل + واتساب) فالخانة تفضل ظاهرة دايمًا.
       أقصى ارتفاع مبني على dvh مع هامش 84px فوق وتحت، فاللوحة كلها —
       بالخانة — تقعد فوق أزرار الموبايل العائمة (الواتساب الأخضر وزرار
       المساعدة، آخرهم ~74px من أسفل الشاشة). المتصفحات القديمة اللي
       متعرفش dvh بتقع على 90vh. */
    var card = el('div',
      'display:flex;flex-direction:column;' +
      'width:min(560px,100%);max-height:90vh;max-height:calc(100dvh - 168px);overflow:hidden;border:0;border-radius:18px;' +
      'background:#fff;box-shadow:0 12px 40px rgba(0,0,0,.3);padding:20px;box-sizing:border-box;' +
      'font-family:system-ui,Arial,sans-serif;color:#12233f;text-align:right;');
    overlay.appendChild(card);
    overlay.addEventListener('click', function (e) { if (e.target === overlay) closePanel(); });

    var head = el('div', 'flex:none;display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;');
    card.appendChild(head);
    var h = el('div', 'font-size:20px;font-weight:800;');
    h.textContent = '💬 مساعدة المنصة';
    head.appendChild(h);
    var x = el('button',
      'background:#eef2f8;color:#12233f;border:0;border-radius:50%;width:34px;height:34px;' +
      'font-size:16px;font-weight:700;cursor:pointer;flex:none;width:34px;max-width:none;margin:0;' +
      'padding:0;line-height:1;box-sizing:border-box;');
    x.type = 'button';
    x.textContent = '✕';
    x.addEventListener('click', closePanel);
    head.appendChild(x);

    txt(card, 'اختار من الأسئلة الشائعة، أو اكتب سؤالك — ولو مش لاقي إجابة، ابعت للمستر على واتساب.',
      'flex:none;font-size:14px;color:#54657f;line-height:1.7;margin-bottom:14px;');

    /* الوسط القابل للتمرير: الإجابة + الشرائح */
    var mid = el('div', 'flex:1 1 auto;overflow-y:auto;min-height:0;');
    card.appendChild(mid);

    var answerBox = el('div',
      'background:#f3f6fc;border:1px solid #dbe4f2;border-radius:12px;padding:14px;' +
      'font-size:15px;line-height:1.8;min-height:56px;margin-bottom:14px;box-sizing:border-box;');
    answerBox.id = 'mtAskAnswer';
    answerBox.textContent = '👆 اختار سؤال من تحت، أو اكتب سؤالك في الخانة.';
    mid.appendChild(answerBox);

    function showFaq(item) {
      answerBox.textContent = '';
      var t = el('div', 'font-weight:800;font-size:16px;margin-bottom:6px;');
      t.textContent = item.title;
      var b = el('div', '');
      b.textContent = item.body;
      answerBox.appendChild(t);
      answerBox.appendChild(b);
    }
    function showNoMatch(q) {
      answerBox.textContent = '';
      var t = el('div', 'font-weight:800;font-size:16px;margin-bottom:6px;');
      t.textContent = 'مش لاقي إجابة جاهزة لسؤالك';
      var b = el('div', '');
      b.textContent = 'ممكن تختار من الأسئلة الشائعة فوق، أو ابعت سؤالك للمستر على واتساب بالزرار الأخضر تحت وهيرد عليك.';
      answerBox.appendChild(t);
      answerBox.appendChild(b);
    }

    var chips = el('div', 'display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px;');
    mid.appendChild(chips);
    FAQ.forEach(function (item) {
      var c = el('button',
        'background:#eaf0fa;color:#0a2a5e;border:1px solid #c9d8f0;border-radius:20px;' +
        'padding:8px 14px;font-size:14px;font-weight:700;cursor:pointer;width:auto;max-width:none;' +
        'margin:0;line-height:1.5;box-sizing:border-box;font-family:inherit;');
      c.type = 'button';
      c.textContent = item.label;
      c.addEventListener('click', function () { showFaq(item); });
      chips.appendChild(c);
    });

    /* التذييل المثبّت: الخانة + اسأل + واتساب — مبيتحركش مع التمرير */
    var foot = el('div', 'flex:none;border-top:1px solid #e8edf5;padding-top:12px;');
    card.appendChild(foot);

    var input = el('textarea',
      'width:100%;min-height:64px;border:2px solid #c9d8f0;border-radius:12px;padding:10px 12px;' +
      'font-size:15px;font-family:inherit;line-height:1.6;box-sizing:border-box;resize:vertical;' +
      'color:#12233f;background:#fff;');
    input.id = 'mtAskInput';
    input.placeholder = 'اكتب سؤالك هنا... مثال: الكود مش شغال';
    foot.appendChild(input);

    var askBtn = el('button',
      'display:block;width:100%;background:' + BLUE + ';color:#fff;border:0;border-radius:12px;' +
      'padding:12px;font-size:16px;font-weight:800;cursor:pointer;margin:10px 0 0 0;' +
      'font-family:inherit;box-sizing:border-box;');
    askBtn.type = 'button';
    askBtn.id = 'mtAskBtn';
    askBtn.textContent = 'اسأل';
    askBtn.addEventListener('click', function () {
      var q = input.value.trim();
      if (!q) { answerBox.textContent = 'اكتب سؤالك الأول 🙂'; return; }
      var item = findFaq(q);
      if (item) showFaq(item); else showNoMatch(q);
    });
    foot.appendChild(askBtn);

    var wa = el('a',
      'display:block;text-align:center;background:' + GREEN + ';color:#fff;border-radius:12px;' +
      'padding:12px;font-size:16px;font-weight:800;text-decoration:none;margin:10px 0 0 0;' +
      'font-family:inherit;box-sizing:border-box;');
    wa.textContent = '💬 ابعت للمستر على واتساب';
    wa.target = '_blank';
    wa.rel = 'noopener';
    function refreshWa() {
      wa.href = waLink(input.value.trim() || 'عندي سؤال عن المنصة');
    }
    refreshWa();
    input.addEventListener('input', refreshWa);
    foot.appendChild(wa);
    txt(foot, 'لو كودك محفوظ على الجهاز، هيتبعت مع رسالتك للمستر.',
      'font-size:12px;color:#54657f;text-align:center;margin-top:10px;line-height:1.6;');

    document.body.appendChild(overlay);
  }

  btn.addEventListener('click', openPanel);

  /* ---------- تركيب ---------- */
  function install() {
    if (examBtnPresent()) return; /* بوت الامتحانات موجود — متعملش زرار تاني */
    if (!document.body) return;
    document.body.appendChild(btn);
    pad();
    compact();
    setTimeout(compact, 400);
    /* لو بوت الامتحانات اتحمّل بعدنا، شيل زرارنا عشان ميبقاش فيه زرارين */
    setTimeout(function () {
      if (examBtnPresent()) { closePanel(); if (btn.parentNode) btn.parentNode.removeChild(btn); }
    }, 1200);
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', install);
  } else {
    install();
  }
})();
