/* منصة مستر طارق داود — شريط علوي: تاريخ وساعة، عربي/إنجليزي، فاتح/غامق، تواصل */
(function(){
  var NAME_AR='منصة مستر طارق داود', PHONE='201005445395', EMAIL='tarekdawoud2005@gmail.com';
  var T={
    ar:{contact:'تواصل معنا', theme:'الوضع', light:'فاتح', dark:'غامق', lang:'English', wa:'واتساب', mail:'الإيميل', call:'تليفون', close:'إغلاق', title:'تواصل مع مستر طارق', sub:'اختار الوسيلة اللي تريحك.', days:['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'], months:['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر']},
    en:{contact:'Contact', theme:'Theme', light:'Light', dark:'Dark', lang:'عربي', wa:'WhatsApp', mail:'Email', call:'Call', close:'Close', title:'Contact Mr. Tarek', sub:'Pick whichever suits you.', days:['Sun','Mon','Tue','Wed','Thu','Fri','Sat'], months:['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']}
  };
  var DICT={
    'الرجوع للصفحة الرئيسية':'Back to home','الرجوع للمراحل':'Back to stages','الرجوع':'Back',
    'تحميل':'Download','اطلب مفتاح الإجابة':'Request answer key','ملفات':'files','ملف':'file',
    'المراجعات':'Revisions','الامتحانات':'Exams','ابحث باسم المراجعة أو المصدر':'Search by name or source',
    'الامتحانات والمراجعات':'Exams & Revisions','مراجعات ونماذج امتحانات لكل صف':'Revisions and exam models for every grade',
    'اطلب الملف':'Request file','لا توجد ملفات':'No files here','ملفات الصف':'Grade files','إجابات':'Answers','اختبارات':'Exams','شرح':'Explanations','مراجعات':'Revisions','واجبات':'Homework',
    'الرجوع لصفحة الامتحانات السابقة':'Back to previous exams','الرجوع للمراجعات والنماذج':'Back to revisions & models',
    'الرجوع لصفحة المهارات':'Back to skills','الرجوع لقسم الأزهر':'Back to Azhar section',
    'ابدأ الامتحان':'Start the exam','دخول الامتحان':'Enter the exam','إرسال التسجيل':'Submit registration',
    'دخول':'Log in','خروج':'Log out','رجوع للمنصة':'Back to platform',
    'ابحث باسم المراجعة أو المصدر أو الصف':'Search by revision, source or grade'
  };
  function svg(inner){return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">'+inner+'</svg>');}
  var IC={
    '🎯':svg('<circle cx="24" cy="24" r="20" fill="#fde8e6"/><circle cx="24" cy="24" r="13" fill="#ef5350"/><circle cx="24" cy="24" r="6.5" fill="#fff"/><circle cx="24" cy="24" r="2.6" fill="#b71c1c"/>'),
    '📲':svg('<rect x="13" y="6" width="22" height="36" rx="5" fill="#1d4e89"/><rect x="16.5" y="11" width="15" height="22" rx="2" fill="#8fd3ff"/><circle cx="24" cy="37.5" r="2" fill="#cfe0f7"/><path d="M30 20l6-6m0 0h-5m5 0v5" stroke="#0f7b57" stroke-width="3" stroke-linecap="round" fill="none"/>'),
    '👨‍👩‍👧':svg('<circle cx="16" cy="18" r="6" fill="#1d4e89"/><circle cx="32" cy="18" r="6" fill="#c2185b"/><circle cx="24" cy="28" r="5" fill="#f9a825"/><path d="M6 40c0-6 4.5-9 10-9s10 3 10 9z" fill="#1d4e89" opacity=".85"/><path d="M22 40c0-6 4.5-9 10-9s10 3 10 9z" fill="#c2185b" opacity=".85"/>'),
    '👦':svg('<circle cx="24" cy="17" r="8" fill="#f9a825"/><path d="M10 42c0-8 6-12 14-12s14 4 14 12z" fill="#1d4e89"/>'),
    '💰':svg('<rect x="7" y="15" width="34" height="22" rx="5" fill="#0f7b57"/><path d="M7 22h34" stroke="#0b5b40" stroke-width="3"/><circle cx="33" cy="29" r="4" fill="#ffe082"/>'),
    '📅':svg('<rect x="7" y="10" width="34" height="31" rx="4" fill="#fff" stroke="#1d4e89" stroke-width="3"/><path d="M7 19h34" stroke="#1d4e89" stroke-width="3"/><rect x="12" y="6" width="4" height="8" rx="2" fill="#1d4e89"/><rect x="32" y="6" width="4" height="8" rx="2" fill="#1d4e89"/><circle cx="17" cy="27" r="3" fill="#ef5350"/><circle cx="26" cy="27" r="3" fill="#1d4e89"/><circle cx="17" cy="35" r="3" fill="#1d4e89"/><circle cx="26" cy="35" r="3" fill="#ef5350"/>'),
    '🗓':svg('<rect x="7" y="10" width="34" height="31" rx="4" fill="#1d4e89"/><path d="M7 19h34" stroke="#fff" stroke-width="3"/><rect x="12" y="6" width="4" height="8" rx="2" fill="#f9a825"/><rect x="32" y="6" width="4" height="8" rx="2" fill="#f9a825"/><g fill="#fff"><rect x="13" y="24" width="7" height="5" rx="1.5"/><rect x="24" y="24" width="7" height="5" rx="1.5"/><rect x="13" y="32" width="7" height="5" rx="1.5"/><rect x="24" y="32" width="7" height="5" rx="1.5" opacity=".6"/></g>'),
    '📊':svg('<rect x="8" y="26" width="8" height="14" rx="2" fill="#1d4e89"/><rect x="20" y="16" width="8" height="24" rx="2" fill="#0f7b57"/><rect x="32" y="9" width="8" height="31" rx="2" fill="#f9a825"/>'),
    '📝':svg('<path d="M11 8h20l6 6v26H11z" fill="#fff" stroke="#1d4e89" stroke-width="3"/><path d="M31 8v6h6" fill="#cfe0f7"/><g stroke="#1d4e89" stroke-width="2.6" stroke-linecap="round"><path d="M17 22h14"/><path d="M17 28h14"/><path d="M17 34h9"/></g>'),
    '🔑':svg('<circle cx="17" cy="17" r="8" fill="none" stroke="#f9a825" stroke-width="5"/><path d="M22 22l14 14" stroke="#f9a825" stroke-width="5" stroke-linecap="round"/><path d="M30 30l4-4m-1 7l4-4" stroke="#f9a825" stroke-width="4" stroke-linecap="round"/>'),
    '📚':svg('<rect x="8" y="10" width="9" height="28" rx="2" fill="#c2185b"/><rect x="19" y="8" width="9" height="30" rx="2" fill="#1d4e89"/><rect x="30" y="12" width="9" height="26" rx="2" fill="#0f7b57"/>'),
    '🏆':svg('<path d="M14 8h20v9a10 10 0 01-20 0z" fill="#f9a825"/><path d="M14 11H9v3a7 7 0 007 7M34 11h5v3a7 7 0 01-7 7" fill="none" stroke="#f9a825" stroke-width="3"/><rect x="21" y="26" width="6" height="8" fill="#e0a000"/><rect x="15" y="34" width="18" height="6" rx="2" fill="#8d6e00"/>'),
    '🎡':svg('<circle cx="24" cy="22" r="15" fill="none" stroke="#c2185b" stroke-width="3"/><g stroke="#1d4e89" stroke-width="2.4"><path d="M24 7v30M9 22h30M13 11l22 22M35 11L13 33"/></g><circle cx="24" cy="22" r="4" fill="#f9a825"/><path d="M24 37v6M16 43h16" stroke="#1d4e89" stroke-width="3" stroke-linecap="round"/>'),
    '🖥':svg('<rect x="6" y="9" width="36" height="24" rx="3" fill="#1d4e89"/><rect x="9" y="12" width="30" height="18" rx="2" fill="#8fd3ff"/><rect x="18" y="34" width="12" height="4" rx="1.5" fill="#1d4e89"/>'),
    '🔊':svg('<path d="M9 19h7l9-8v26l-9-8H9z" fill="#1d4e89"/><path d="M30 17a10 10 0 010 14M35 12a17 17 0 010 24" fill="none" stroke="#0f7b57" stroke-width="3.4" stroke-linecap="round"/>'),
    '🔇':svg('<path d="M9 19h7l9-8v26l-9-8H9z" fill="#667"/><path d="M31 19l10 10M41 19L31 29" stroke="#c62828" stroke-width="3.4" stroke-linecap="round"/>'),
    '📁':svg('<path d="M6 14a3 3 0 013-3h9l4 5h14a3 3 0 013 3v17a3 3 0 01-3 3H9a3 3 0 01-3-3z" fill="#f9a825"/>'),
    '👏':svg('<circle cx="17" cy="17" r="6" fill="#f9a825"/><circle cx="33" cy="19" r="5" fill="#f9a825"/><path d="M8 40c0-6 4-10 10-10s10 4 10 10z" fill="#0f7b57"/><path d="M26 40c0-5 3.5-8 8-8s8 3 8 8z" fill="#1d4e89"/>'),
    '🚫':svg('<circle cx="24" cy="24" r="16" fill="none" stroke="#c62828" stroke-width="5"/><path d="M13 13l22 22" stroke="#c62828" stroke-width="5" stroke-linecap="round"/>')
  };
  var lang=localStorage.getItem('mtp_lang')==='en'?'en':'ar';
  var theme=localStorage.getItem('mtp_theme')|| (window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');
  function darkSurfaces(on){
    var els=document.body?document.body.querySelectorAll('*'):[];
    for(var i=0;i<els.length;i++){
      var el=els[i];
      if(el.id==='mtpbar'||el.id==='mtpsheet')continue;
      if(el.closest&&(el.closest('#mtpbar')||el.closest('#mtpsheet')))continue;
      var tn=el.tagName; if(tn==='IMG'||tn==='SVG'||tn==='PATH'||tn==='SCRIPT'||tn==='STYLE')continue;
      var cs=getComputedStyle(el);
      if(on){
        var m=cs.backgroundColor.match(/[\d.]+/g);
        if(m&&(m.length<4||parseFloat(m[3])>0.5)&&+m[0]>224&&+m[1]>224&&+m[2]>224){
          if(!el.dataset.mtpDk){el.dataset.mtpDk='1';el.dataset.mtpBg=el.style.backgroundColor;el.dataset.mtpFg=el.style.color;}
          el.style.backgroundColor='#16233a';
          var f=cs.color.match(/[\d.]+/g);
          if(f&&+f[0]<130&&+f[1]<130&&+f[2]<130)el.style.color='#dbe6f5';
        }
      } else if(el.dataset.mtpDk){
        el.style.backgroundColor=el.dataset.mtpBg||'';
        el.style.color=el.dataset.mtpFg||'';
        delete el.dataset.mtpDk;delete el.dataset.mtpBg;delete el.dataset.mtpFg;
      }
    }
  }
  function apply(){
    document.documentElement.lang=lang;
    document.documentElement.dir=(lang==='ar')?'rtl':'ltr';
    document.documentElement.setAttribute('data-theme',theme);
    darkSurfaces(theme==='dark');
  }
  function two(n){return (n<10?'0':'')+n;}
  function fmtTime(d){
    var h=d.getHours(),m=two(d.getMinutes()),s=two(d.getSeconds());
    var ap=h<12?'ص':'م';
    var h12=h%12; if(h12===0)h12=12;
    if(lang==='en')return h12+':'+m+' '+(h<12?'AM':'PM');
    var ar=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
    var num=function(x){return String(x).split('').map(function(c){return ar[+c]||c;}).join('');};
    return num(h12)+':'+num(m)+' '+ap;
  }
  function fmtDate(d){
    var t=T[lang];
    if(lang==='en')return t.days[d.getDay()]+', '+d.getDate()+' '+t.months[d.getMonth()]+' '+d.getFullYear();
    var ar=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
    var num=function(x){return String(x).split('').map(function(c){return ar[+c]||c;}).join('');};
    return t.days[d.getDay()]+' '+num(d.getDate())+' '+t.months[d.getMonth()]+' '+num(d.getFullYear());
  }
  var ICON={sun:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.2 5.2l1.6 1.6M17.2 17.2l1.6 1.6M18.8 5.2l-1.6 1.6M6.8 17.2l-1.6 1.6"/></svg>',
    moon:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20 14.2A8.4 8.4 0 019.8 4a8.6 8.6 0 106.9 12.4 8.5 8.5 0 003.3-2.2z"/></svg>',
    mail:'<svg viewBox="0 0 24 24" fill="none" stroke="#1d4e89" stroke-width="2"><rect x="2.5" y="4.5" width="19" height="15" rx="2.5"/><path d="M3.5 6.5l8.5 6 8.5-6"/></svg>',
    wa:'<svg viewBox="0 0 24 24" fill="#0f7b57"><path d="M12 2a10 10 0 00-8.6 15L2 22l5.2-1.4A10 10 0 1012 2zm0 2a8 8 0 016.7 12.4l.4.6-.6 2.2-2.2-.6-.6.4A8 8 0 1112 4zm-3 4.3c-.3 0-.7.1-.9.5-.3.4-.8 1.1-.8 2s.6 1.8 1.6 2.9c1 1.1 2.4 2 3.9 2.4 1 .3 1.6.2 2.1 0 .5-.2 1-.7 1.1-1.1.1-.4.1-.7 0-.8l-1.5-.7c-.2-.1-.4 0-.5.1l-.5.7c-.1.2-.3.2-.5.1-.6-.2-1.4-.6-2-1.3-.5-.6-.8-1.2-.9-1.4 0-.2 0-.3.1-.4l.4-.5c.1-.2.1-.3 0-.5l-.6-1.5c-.1-.3-.3-.3-.4-.3z"/></svg>',
    phone:'<svg viewBox="0 0 24 24" fill="none" stroke="#1d4e89" stroke-width="2"><path d="M4 5.5c0-1 .8-1.8 1.8-1.8h1.6c.7 0 1.3.5 1.5 1.2l.6 2.4c.1.6-.1 1.2-.6 1.5l-1.2.8a12 12 0 005.7 5.7l.8-1.2c.4-.5 1-.7 1.5-.6l2.4.6c.7.2 1.2.8 1.2 1.5v1.6c0 1-.8 1.8-1.8 1.8A15.5 15.5 0 014 5.5z"/></svg>',
    home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3.5 11L12 3.8 20.5 11"/><path d="M6 10.5V20h12v-9.5"/><path d="M10 20v-5h4v5"/></svg>',
    search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>'};
  function build(){
    var bar=document.createElement('div');bar.id='mtpbar';
    var home=document.createElement('a');home.href='/';home.className='mtp-ico-btn';home.setAttribute('aria-label','الرئيسية');home.title='الرئيسية';
    home.innerHTML=ICON.home+'<span class="mtp-hometxt">الرئيسية</span>';
    bar.appendChild(home);
    var srch=document.createElement('a');srch.href='/search/';srch.className='mtp-ico-btn';srch.setAttribute('aria-label','بحث');srch.title='بحث في المنصة';
    srch.innerHTML=ICON.search+'<span class="mtp-searchtxt">بحث</span>';
    bar.appendChild(srch);
    var clk=document.createElement('div');clk.className='mtp-clock';
    var b=document.createElement('b'),s=document.createElement('span');
    clk.appendChild(b);clk.appendChild(s);
    bar.appendChild(clk);
    var sp=document.createElement('div');sp.className='mtp-sp';bar.appendChild(sp);
    var langB=document.createElement('button');langB.className='mtp-lang';langB.type='button';
    langB.onclick=function(){lang=(lang==='ar')?'en':'ar';localStorage.setItem('mtp_lang',lang);apply();applyLangToPage();relabel();tick();if(window.dispatchEvent)window.dispatchEvent(new Event('mtp-lang'));}; // pages that render their own content re-render on 'mtp-lang'
    var thB=document.createElement('button');thB.className='mtp-ico-btn';thB.type='button';
    thB.onclick=function(){theme=(theme==='dark')?'light':'dark';localStorage.setItem('mtp_theme',theme);apply();relabel();};
    var ctB=document.createElement('button');ctB.type='button';ctB.className='mtp-ct';
    ctB.onclick=function(){openSheet();};
    bar.appendChild(langB);bar.appendChild(thB);bar.appendChild(ctB);
    document.body.appendChild(bar);
    document.body.classList.add('mtp-hasbar');
    function tick(){var d=new Date();b.textContent=fmtTime(d);s.textContent=fmtDate(d);}
    function relabel(){
      var t=T[lang];
      langB.textContent=t.lang;
      thB.innerHTML=(theme==='dark'?ICON.sun:ICON.moon);
      thB.setAttribute('aria-label',theme==='dark'?t.light:t.dark);
      ctB.innerHTML=ICON.mail+'<span class="mtp-cttxt">'+t.contact+'</span>';
      var ht=document.querySelector('#mtpbar .mtp-hometxt'); if(ht)ht.textContent=(lang==='en'?'Home':'الرئيسية');
      var st2=document.querySelector('#mtpbar .mtp-searchtxt'); if(st2)st2.textContent=(lang==='en'?'Search':'بحث');
    }
    window.__mtpRelabel=function(){relabel();tick();};
    relabel();tick();setInterval(tick,20000);
    applyLangToPage();
  }
  function openSheet(){
    var t=T[lang];
    var old=document.getElementById('mtpsheet'); if(old)old.parentNode.removeChild(old);
    var sh=document.createElement('div');sh.id='mtpsheet';
    var wa='https://wa.me/'+PHONE+'?text='+encodeURIComponent(lang==='ar'?'السلام عليكم مستر طارق':'Hello Mr. Tarek');
    sh.innerHTML='<div class="in"><h3>'+t.title+'</h3><p>'+t.sub+'</p>'+
      '<a class="row" href="'+wa+'" target="_blank" rel="noopener"><span class="em">'+ICON.wa+'</span><span>'+t.wa+'<small dir="ltr">+20 100 544 5395</small></span></a>'+
      '<a class="row" href="mailto:'+EMAIL+'"><span class="em">'+ICON.mail+'</span><span>'+t.mail+'<small dir="ltr">'+EMAIL+'</small></span></a>'+
      '<a class="row" href="tel:+'+PHONE+'"><span class="em">'+ICON.phone+'</span><span>'+t.call+'<small dir="ltr">+20 100 544 5395</small></span></a>'+
      '<button class="x" type="button">'+t.close+'</button></div>';
    document.body.appendChild(sh);
    requestAnimationFrame(function(){sh.classList.add('on');});
    sh.addEventListener('click',function(e){if(e.target===sh||e.target.className==='x'){sh.classList.remove('on');setTimeout(function(){sh.parentNode&&sh.parentNode.removeChild(sh);},150);}});
  }
  function applyLangToPage(){
    var nodes=document.querySelectorAll('[data-en]');
    for(var i=0;i<nodes.length;i++){
      var el=nodes[i];
      if(!el.getAttribute('data-ar'))el.setAttribute('data-ar',el.textContent);
      el.textContent=(lang==='en')?el.getAttribute('data-en'):el.getAttribute('data-ar');
    }
    var alts=document.querySelectorAll('[data-en-alt]');
    for(var k=0;k<alts.length;k++){
      var im=alts[k];
      if(!im.getAttribute('data-ar-alt'))im.setAttribute('data-ar-alt',im.getAttribute('alt')||'');
      im.setAttribute('alt',(lang==='en')?im.getAttribute('data-en-alt'):im.getAttribute('data-ar-alt'));
    }
    var phs=document.querySelectorAll('[data-en-ph]');
    for(var p=0;p<phs.length;p++){
      var pe=phs[p];
      if(!pe.getAttribute('data-ar-ph'))pe.setAttribute('data-ar-ph',pe.getAttribute('placeholder')||'');
      pe.setAttribute('placeholder',(lang==='en')?pe.getAttribute('data-en-ph'):pe.getAttribute('data-ar-ph'));
    }
    var ips=document.querySelectorAll('input[placeholder],textarea[placeholder]');
    for(var q=0;q<ips.length;q++){
      var ip=ips[q];
      if(ip.hasAttribute('data-en-ph'))continue;
      var cur=ip.getAttribute('placeholder')||'';
      var ar0=ip.getAttribute('data-ar-ph')||cur;
      if(!ip.getAttribute('data-ar-ph'))ip.setAttribute('data-ar-ph',ar0);
      var en0=DICT[ar0];
      if(en0)ip.setAttribute('placeholder',(lang==='en')?en0:ar0);
    }
    if(window.__mtpGradeLabels)window.__mtpGradeLabels();
    var walk=document.querySelectorAll('a.bk,button,.chip,.tab,.btns a,.dlbtn,#gp h3,#gp .rq,#gp .na');
    for(var j=0;j<walk.length;j++){
      var n=walk[j];
      if(n.children.length)continue;
      var txt=n.textContent.trim(), ar=n.getAttribute('data-ar')||txt;
      if(!n.getAttribute('data-ar'))n.setAttribute('data-ar',ar);
      var en=DICT[ar];
      if(en)n.textContent=(lang==='en')?en:ar;
    }
  }
  window.__mtpApplyLang=applyLangToPage;
  function upgradeIcons(){
    var tw=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null,false), hits=[], n;
    while((n=tw.nextNode())){var v=n.nodeValue.trim();if(v&&IC[v]&&n.parentNode&&n.parentNode.tagName!=='SCRIPT'&&n.parentNode.tagName!=='STYLE')hits.push(n);}
    hits.forEach(function(t){
      var img=document.createElement('img');img.className='mtp-ico';img.src=IC[t.nodeValue.trim()];img.alt='';
      var sp=document.createElement('span');sp.appendChild(img);
      t.parentNode.replaceChild(sp,t);
    });
  }
  function boot(){apply();build();upgradeIcons();
    var obs=new MutationObserver(function(){if(window.__mtpT)return;window.__mtpT=setTimeout(function(){window.__mtpT=null;upgradeIcons();},300);});
    obs.observe(document.body,{childList:true,subtree:true});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
