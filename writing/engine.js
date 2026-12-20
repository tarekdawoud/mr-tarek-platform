/* مدرّب الكتابة التفاعلي — محرك اللعبة (يقرأ window.WT من ملف المحتوى) */
(function(){
"use strict";
var D=window.WT||{}; if(!D.vocab) return;
var $=function(s,r){return (r||document).querySelector(s)}, $$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var ICO={
 star:'<svg viewBox="0 0 24 24" fill="#ffb703" stroke="#e79b00" stroke-width="1.2"><path d="M12 2.6l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3.1-5.8 3.1 1.1-6.5L2.6 9.4l6.5-.9z"/></svg>',
 starO:'<svg viewBox="0 0 24 24" fill="#e9e4f8" stroke="#d5cdf0" stroke-width="1.2"><path d="M12 2.6l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3.1-5.8 3.1 1.1-6.5L2.6 9.4l6.5-.9z"/></svg>',
 medal:'<svg viewBox="0 0 24 24" fill="#2f6fed"><circle cx="12" cy="9" r="6" fill="#ffd166"/><path d="M8.5 13.5L6 22l6-3 6 3-2.5-8.5z" fill="#2f6fed"/><circle cx="12" cy="9" r="3" fill="#fff5d6"/></svg>',
 snd:'<svg viewBox="0 0 24 24" fill="#7c5cff"><path d="M4 9h3l4-3.5v13L7 15H4z"/><path d="M15.5 8.2a5 5 0 010 7.6" stroke="#7c5cff" stroke-width="2" fill="none" stroke-linecap="round"/></svg>',
 mute:'<svg viewBox="0 0 24 24" fill="#b9b1d6"><path d="M4 9h3l4-3.5v13L7 15H4z"/><path d="M15 9.5l5 5M20 9.5l-5 5" stroke="#b9b1d6" stroke-width="2" stroke-linecap="round"/></svg>',
 back:'<svg viewBox="0 0 24 24" fill="none" stroke="#7c5cff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>',
 undo:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 10h9a5 5 0 010 10H8"/><path d="M8 6L4 10l4 4"/></svg>',
 check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5 5L20 6.5"/></svg>',
 eye:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6S2 12 2 12z"/><circle cx="12" cy="12" r="2.6"/></svg>',
 print:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M7 8V3h10v5"/><rect x="3" y="8" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/></svg>',
 copy:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M15 5H5a2 2 0 00-2 2v10"/></svg>',
 again:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M20 11a8 8 0 10-2.5 5.7"/><path d="M20 5v6h-6"/></svg>',
 pen:'<svg viewBox="0 0 24 24" fill="#7c5cff"><path d="M3 17.5L14.5 6l3.5 3.5L6.5 21H3z"/><path d="M16 4.5l1.5-1.5 3.5 3.5L19.5 8z"/></svg>',
 book:'<svg viewBox="0 0 24 24" fill="none" stroke="#7c5cff" stroke-width="2"><path d="M4 5.5A2.5 2.5 0 016.5 3H20v16H6.5A2.5 2.5 0 004 21.5z"/><path d="M4 19V5.5"/></svg>',
 grid:'<svg viewBox="0 0 24 24" fill="none" stroke="#12b8a6" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
 link:'<svg viewBox="0 0 24 24" fill="none" stroke="#2f6fed" stroke-width="2.2" stroke-linecap="round"><path d="M9.5 14.5l5-5"/><path d="M7 12l-2 2a3.5 3.5 0 005 5l2-2"/><path d="M17 12l2-2a3.5 3.5 0 00-5-5l-2 2"/></svg>',
 clock:'<svg viewBox="0 0 24 24" fill="none" stroke="#ffb703" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5.5l4 2.5"/></svg>',
 abc:'<svg viewBox="0 0 24 24" fill="none" stroke="#ff5ea8" stroke-width="2" stroke-linecap="round"><path d="M3 18l4-11 4 11"/><path d="M4.2 14.5h5.6"/><path d="M14 7h3.5a2.5 2.5 0 010 5H14zm0 5h4a2.5 2.5 0 010 5h-4z"/></svg>',
 target:'<svg viewBox="0 0 24 24" fill="none" stroke="#ff6b6b" stroke-width="2.2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1.4" fill="#ff6b6b"/></svg>',
 cup:'<svg viewBox="0 0 24 24" fill="#12b8a6"><path d="M5 8h12v5a5 5 0 01-5 5H10a5 5 0 01-5-5z"/><path d="M17 9h2.5a2.5 2.5 0 010 5H17" fill="none" stroke="#12b8a6" stroke-width="2"/><path d="M4 21h14" stroke="#12b8a6" stroke-width="2.4" stroke-linecap="round"/></svg>'
};
var BADGE=[ICO.abc,ICO.grid,ICO.link,ICO.clock,ICO.pen,ICO.target,ICO.cup];

/* ---------- shell ---------- */
var kindTxt={email:'إيميل',blog:'بلوج',paragraph:'فقرة'};
document.getElementById('app').innerHTML =
 '<div id="hud"><div class="row1">'+
  '<a class="back" href="'+D.back+'" title="رجوع" aria-label="رجوع">'+ICO.back+'</a>'+
  '<div class="ttl"><b>مدرّب الكتابة — '+D.grade+' · الوحدة '+String(D.unit).replace(/[0-9]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d]})+'</b><small>'+D.title+'</small></div>'+
  '<div class="stat">'+ICO.star+'<span id="stars">0</span></div>'+
  '<div class="stat pts">'+ICO.medal+'<span id="pts">0</span></div>'+
  '<button class="snd" id="sndBtn" aria-label="الصوت">'+ICO.snd+'</button>'+
 '</div><div id="steps"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div></div>'+
 '<main>'+
  '<section class="stage on" id="st1"><div class="card"><div class="sthead"><div class="badge">'+BADGE[0]+'</div><div><h2>المحطة ١ — كلمات الوحدة</h2><p>اختار الكلمة الصح. دي الكلمات اللي هتستخدمها في '+kindTxt[D.kind]+' بتاعك. <button type="button" class="sbtn" data-say="اختار الكلمة الصح. دي الكلمات اللي هتستخدمها في '+kindTxt[D.kind]+' بتاعك." data-lang="ar" aria-label="اسمع التعليمات">'+ICO.snd+'</button></p></div></div>'+
   '<div class="qbox"><div class="qtext" id="q1"></div><div class="hint" id="h1"></div><div class="spkrow" id="spk1"></div></div><div class="opts" id="o1"></div><div class="fb" id="f1"></div></div></section>'+
  '<section class="stage" id="st2"><div class="card"><div class="sthead"><div class="badge b2">'+BADGE[1]+'</div><div><h2>المحطة ٢ — رتّب الجملة</h2><p>اضغط الكلمات بالترتيب الصح من أول الجملة لآخرها. <button type="button" class="sbtn" data-say="اضغط الكلمات بالترتيب الصح من أول الجملة لآخرها." data-lang="ar" aria-label="اسمع التعليمات">'+ICO.snd+'</button></p></div></div>'+
   '<div class="qbox"><div class="qtext">رتّب الكلمات واعمل جملة صحيحة</div><div class="hint" id="h2"></div></div><div class="slot" id="slot2"></div><div class="sent" id="sent2">…</div><div class="tiles" id="tiles2"></div>'+
   '<div class="row" style="margin-top:8px"><button class="btn ghost mini" id="undo2">'+ICO.undo+' رجّع كلمة</button><button class="btn mini" id="clear2">مسح</button></div><div class="fb" id="f2"></div></div></section>'+
  '<section class="stage" id="st3"><div class="card"><div class="sthead"><div class="badge b3">'+BADGE[2]+'</div><div><h2>المحطة ٣ — وصّل نص الجملة بنصها</h2><p>اضغط أول نص، وبعده النص اللي يكمّله. <button type="button" class="sbtn" data-say="اضغط أول نص، وبعده النص اللي يكمّله." data-lang="ar" aria-label="اسمع التعليمات">'+ICO.snd+'</button></p></div></div>'+
   '<div class="pairs"><div class="paircol" id="left3"></div><div class="paircol" id="right3"></div></div><div class="fb" id="f3"></div></div></section>'+
  '<section class="stage" id="st4"><div class="card"><div class="sthead"><div class="badge b4">'+BADGE[3]+'</div><div><h2>المحطة ٤ — '+(D.grammar.title||'اللغة')+'</h2><p>'+(D.grammar.sub||'اختار الإجابة الصح.')+' <button type="button" class="sbtn" data-say="'+escAttr(D.grammar.sub||'اختار الإجابة الصح.')+'" data-lang="ar" aria-label="اسمع التعليمات">'+ICO.snd+'</button></p></div></div>'+
   '<div class="qbox"><div class="qtext" id="q4"></div><div class="hint" id="h4"></div><div class="spkrow" id="spk4"></div></div><div class="opts" id="o4"></div><div class="fb" id="f4"></div></div></section>'+
  '<section class="stage" id="st5"><div class="card"><div class="sthead"><div class="badge b5">'+BADGE[4]+'</div><div><h2>المحطة ٥ — اكتب '+kindTxt[D.kind]+'</h2><p>المطلوب من كتاب الوزارة — '+D.taskAr+' <button type="button" class="sbtn" data-say="'+escAttr(D.taskAr)+'" data-lang="ar" aria-label="اسمع المطلوب">'+ICO.snd+'</button></p></div><button class="clearbtn" id="clear5" type="button">امسح المسودة</button></div>'+
   '<div class="qbox"><div class="qtext en">'+D.taskEn+'</div><div class="hint">'+D.tipsAr+'</div><div class="spkrow"><button type="button" class="sbtn" data-say="'+escAttr(D.taskEn)+'" data-lang="en" aria-label="اسمع المطلوب بالإنجليزي">'+ICO.snd+' EN</button> <button type="button" class="sbtn" data-say="'+escAttr(D.tipsAr)+'" data-lang="ar" aria-label="اسمع النصائح">'+ICO.snd+' ع</button></div></div>'+
   '<div class="wordbank" id="bank5"></div><div class="mailbox"><div class="mailhead" id="head5"></div><textarea id="body5" spellcheck="false"></textarea></div>'+
   '<div class="counter"><span>عدد الكلمات: <b id="wc5">0</b> / '+D.minWords+'–'+D.maxWords+'</span><span id="tip5"></span></div>'+
   '<div class="row" style="margin-top:10px"><button class="btn teal" id="check5">'+ICO.check+' صحّح كتابتي</button><button class="btn ghost mini" id="modelBtn">'+ICO.eye+' شوف نموذج من الكتاب</button></div>'+
   '<div class="model" id="model5"></div></div></section>'+
  '<section class="stage" id="st6"><div class="card"><div class="sthead"><div class="badge b6">'+BADGE[5]+'</div><div><h2>المحطة ٦ — التصحيح الفوري</h2><p>بنشوف إيه اللي ناقص وإيه اللي تمام، ونحسب درجتك.</p></div></div>'+
   '<div id="res6"></div><div class="row" style="margin-top:10px"><button class="btn amber" id="again6">'+ICO.pen+' عدّل الكتابة</button></div></div></section>'+
  '<section class="stage" id="st7"><div class="card"><div class="sthead"><div class="badge b7">'+BADGE[6]+'</div><div><h2>المحطة ٧ — نسختك النهائية</h2><p>دي نسختك النهائية — اطبعها أو انسخها أو ابعتها لمستر طارق على واتساب.</p></div></div>'+
   '<div id="res7"></div><div id="done7" class="donebox" hidden></div><div class="row noprint" style="margin-top:10px"><button class="btn teal" id="print7">'+ICO.print+' اطبع / PDF</button><button class="btn ghost mini" id="copy7">'+ICO.copy+' انسخ</button><button class="btn wa mini" id="wa7">💬 ابعت للمستر واتساب</button><button class="btn mini" id="restart7">'+ICO.again+' ابدأ من جديد</button></div></div></section>'+
 '</main>'+
 '<div id="nav"><div class="wrap"><button class="prev" id="prevBtn">السابق</button><button class="next" id="nextBtn">التالي</button></div></div>'+
 '<div id="toast"><div></div></div><canvas id="fx"></canvas>';

/* ---------- audio ---------- */
var AC=null, muted=(localStorage.getItem('g7w.snd')==='0');
function ac(){ if(!AC){ try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){AC=null} } if(AC&&AC.state==='suspended')AC.resume(); return AC; }
function tone(f,dur,type,delay,g0){ if(muted)return; var c=ac(); if(!c)return; var t0=c.currentTime+(delay||0);
 var o=c.createOscillator(),g=c.createGain(); o.type=type||'sine'; o.frequency.setValueAtTime(f,t0);
 g.gain.setValueAtTime(0,t0); g.gain.linearRampToValueAtTime(g0||.14,t0+.012); g.gain.exponentialRampToValueAtTime(.0008,t0+dur);
 o.connect(g); g.connect(c.destination); o.start(t0); o.stop(t0+dur+.03); }
var SFX={tap:function(){tone(520,.07,'sine',0,.05)},ok:function(){tone(660,.14,'sine',0,.13);tone(880,.16,'sine',.09,.12)},
 star:function(){tone(1046,.12,'triangle',0,.1);tone(1318,.12,'triangle',.09,.1);tone(1568,.2,'triangle',.18,.1)},
 no:function(){tone(190,.2,'square',0,.07);tone(150,.24,'square',.08,.06)},
 win:function(){[523,659,784,1046,1318].forEach(function(f,i){tone(f,.26,'triangle',i*.1,.11)})},
 level:function(){[784,988,1175].forEach(function(f,i){tone(f,.2,'sine',i*.08,.1)})}};
var sndBtn=$('#sndBtn'); sndBtn.innerHTML=muted?ICO.mute:ICO.snd;
sndBtn.onclick=function(){ muted=!muted; localStorage.setItem('g7w.snd',muted?'0':'1'); sndBtn.innerHTML=muted?ICO.mute:ICO.snd; if(muted){try{if('speechSynthesis' in window)speechSynthesis.cancel()}catch(e){}} else SFX.tap(); };

/* ---------- read-aloud (Web Speech API — tap only, never auto-plays) ---------- */
function escAttr(s){return esc(s).replace(/"/g,'&quot;').replace(/\n/g,' ')}
function pickVoice(lang){try{var vs=speechSynthesis.getVoices()||[];var re=lang==='ar'?/^ar/i:/^en/i;var m=vs.filter(function(v){return re.test(v.lang||'')});if(!m.length)return null;
 var pref=lang==='ar'?['ar-EG','ar-SA']:['en-GB','en-US'];for(var i=0;i<pref.length;i++){var f=m.filter(function(v){return (v.lang||'').toLowerCase()===pref[i].toLowerCase()});if(f.length)return f[0]}return m[0]}catch(e){return null}}
function speak(t,lang){if(muted||!t)return;try{if(!('speechSynthesis' in window))return;speechSynthesis.cancel();
 var u=new SpeechSynthesisUtterance(String(t));u.lang=lang==='ar'?'ar-EG':'en-US';u.rate=lang==='ar'?0.95:0.9;var v=pickVoice(lang);if(v)u.voice=v;speechSynthesis.speak(u)}catch(e){}}
function spkSpan(text,lang){var s=document.createElement('span');s.className='sbtn mini';s.title='اسمع';s.innerHTML=ICO.snd;s.onclick=function(e){e.stopPropagation();speak(text,lang)};return s}
try{if('speechSynthesis' in window){speechSynthesis.getVoices();speechSynthesis.onvoiceschanged=function(){speechSynthesis.getVoices()}}}catch(e){}
document.addEventListener('click',function(e){var t=e.target&&e.target.closest?e.target.closest('[data-say],[data-wa]'):null;if(!t)return;if(t.hasAttribute('data-wa')){sendWA();return}speak(t.getAttribute('data-say'),t.getAttribute('data-lang')||'en')});
var _st=document.createElement('style');_st.textContent='.sbtn{display:inline-flex;align-items:center;gap:4px;background:#efeafe;border:1.5px solid #d9ccff;color:#5b3fd4;border-radius:8px;padding:3px 7px;font-size:12.5px;font-weight:700;cursor:pointer;vertical-align:middle;line-height:1}.sbtn svg{width:18px;height:18px}.sbtn.mini{padding:2px 4px;border-radius:6px}.sbtn.mini svg{width:15px;height:15px}.spkrow{margin-top:6px;display:flex;gap:6px;flex-wrap:wrap}.donebox{margin-top:12px;background:#e9fbf0;border:2px solid #4be0b0;border-radius:12px;padding:12px 14px;font-size:15px;line-height:1.9;color:#14532d}.donebox b{font-size:16px}.btn.wa{background:linear-gradient(145deg,#2ee06f,#1da851);box-shadow:0 6px 0 #128c4b,0 10px 20px rgba(29,168,81,.28)}.btn.wa.mini{box-shadow:0 4px 0 #128c4b}.sent{direction:ltr;text-align:center;font-size:16px;font-weight:900;color:#1b4a8a;min-height:26px;line-height:1.5;margin:0 0 8px}';document.head.appendChild(_st);

/* ---------- state ---------- */
var S={st:1,pts:0,stars:0,done:{},s1:{i:0,right:0},s2:{i:0,right:0},s3:{right:0},s4:{i:0,right:0},score:null};
var T=$('#toast div');
function addPts(n){S.pts+=n;$('#pts').textContent=S.pts}
function addStars(n){S.stars+=n;$('#stars').textContent=S.stars;SFX.star()}
function toast(t){T.textContent=t;T.classList.add('on');clearTimeout(T._t);T._t=setTimeout(function(){T.classList.remove('on')},1700)}
function paint(){$$('#steps i').forEach(function(el,i){el.className=(i+1<S.st)?'done':((i+1===S.st)?'now':'')})}
function show(n){S.st=n;$$('.stage').forEach(function(s){s.classList.remove('on')});$('#st'+n).classList.add('on');
 $('#prevBtn').style.display=n===1?'none':'';$('#nextBtn').disabled=(n===7)?false:!S.done[n];$('#nextBtn').textContent=n===7?'خلصت ✓':'التالي';paint();
 window.scrollTo({top:0,behavior:'smooth'});if(n===6)result();if(n===7)final()}
$('#prevBtn').onclick=function(){if(S.st>1){SFX.tap();show(S.st-1)}};
$('#nextBtn').onclick=function(){if(S.st<7){SFX.level();show(S.st+1)}else{var d=$('#done7');
 d.innerHTML='<b>خلصت! 🎉</b><br>درجتك: <b>'+(S.score==null?'—':S.score)+' / 100</b> &nbsp;·&nbsp; نجومك: <b>'+S.stars+' / 21</b> &nbsp;·&nbsp; نقاطك: <b>'+S.pts+'</b><br><span style="font-size:13px">اطبع نسختك أو انسخها أو ابعتها لمستر طارق على واتساب.</span><br><button type="button" class="btn wa mini" data-wa="1" style="margin-top:8px">💬 ابعت للمستر واتساب</button>';
 d.hidden=false;confetti(90);SFX.win();toast('برافو! خلّصت كل المحطات 🎉')}};
function fb(id,cls,msg){var el=$(id);if(!el)return;if(!cls){el.className='fb';el.innerHTML='';return}el.className='fb on '+cls;el.innerHTML=msg}
function starTxt(n){return n===3?'٣ نجوم ⭐⭐⭐':n===2?'نجمتين ⭐⭐':n===1?'نجمة ⭐':'كمّل المحطة تاني'}

/* ---------- effects ---------- */
var cv=$('#fx'),cx=cv.getContext('2d'),parts=[],raf=null;
function sizeFx(){cv.width=innerWidth;cv.height=innerHeight} addEventListener('resize',sizeFx); sizeFx();
function confetti(n){n=n||60;var cols=['#ff6b6b','#ffb703','#12b8a6','#7c5cff','#ff5ea8','#2f6fed','#4be0b0'];
 for(var i=0;i<n;i++)parts.push({x:Math.random()*cv.width,y:-20-Math.random()*120,vx:(Math.random()-.5)*2.4,vy:2+Math.random()*3.2,s:5+Math.random()*7,c:cols[(Math.random()*cols.length)|0],r:Math.random()*6.28,vr:(Math.random()-.5)*.3,life:150+Math.random()*90});
 if(!raf)tick()}
function tick(){cx.clearRect(0,0,cv.width,cv.height);
 parts=parts.filter(function(p){p.x+=p.vx;p.y+=p.vy;p.vy+=.045;p.r+=p.vr;p.life--;
  cx.save();cx.translate(p.x,p.y);cx.rotate(p.r);cx.fillStyle=p.c;cx.globalAlpha=Math.max(0,Math.min(1,p.life/60));
  cx.fillRect(-p.s/2,-p.s/2,p.s,p.s*.62);cx.restore();return p.life>0&&p.y<cv.height+40});
 if(parts.length)raf=requestAnimationFrame(tick);else{raf=null;cx.clearRect(0,0,cv.width,cv.height)}}
function burst(el,txt){var r=el.getBoundingClientRect();for(var i=0;i<5;i++){var b=document.createElement('div');b.className='burst';b.textContent=txt||'✨';
 b.style.left=(r.left+r.width/2)+'px';b.style.top=(r.top+r.height/2)+'px';b.style.setProperty('--dx',((Math.random()-.5)*120)+'px');
 b.style.setProperty('--dy',(-40-Math.random()*80)+'px');b.style.setProperty('--r',((Math.random()-.5)*60)+'deg');document.body.appendChild(b);
 setTimeout(function(){b.remove()},1000)}}
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=(Math.random()*(i+1))|0,t=a[i];a[i]=a[j];a[j]=t}return a}
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}

/* ---------- station 1: vocabulary ---------- */
function renderV(){var it=D.vocab[S.s1.i],box=$('#o1');
 $('#q1').innerHTML='<span style="font-size:13px;color:#7c5cff;direction:ltr;display:inline-block">'+it.en+'</span><br>'+it.ar;
 $('#spk1').innerHTML='<button type="button" class="sbtn" data-say="'+escAttr(it.en)+'" data-lang="en" aria-label="اسمع التعريف بالإنجليزي">'+ICO.snd+' EN</button> <button type="button" class="sbtn" data-say="'+escAttr(it.ar)+'" data-lang="ar" aria-label="اسمع الشرح بالعربي">'+ICO.snd+' ع</button>';
 $('#h1').textContent='سؤال '+(S.s1.i+1)+' من '+D.vocab.length; box.innerHTML='';
 shuffle(it.o.slice()).forEach(function(w,k){var b=document.createElement('button');b.className='opt';b.type='button';
  b.innerHTML='<span class="k">'+'ABC'[k]+'</span><span>'+w+'</span>';
  b.appendChild(spkSpan(w,'en'));
  b.onclick=function(){ if(box.dataset.lock)return;
   if(w===it.a){box.dataset.lock=1;b.classList.add('ok');SFX.ok();burst(b,'⭐');addPts(10);S.s1.right++;fb('#f1','good','صح! ✅ '+it.note);
    setTimeout(function(){box.dataset.lock='';if(S.s1.i<D.vocab.length-1){S.s1.i++;renderV();fb('#f1')}else finish(1,S.s1.right,D.vocab.length,[7,5,3])},900)}
   else{b.classList.add('no');SFX.no();b.disabled=true;fb('#f1','bad','مش دي — جرّب تاني 💪')}};
  box.appendChild(b)})}

/* ---------- station 2: order ---------- */
var cur2=[],pool2=[];
function renderO(){cur2=[];pool2=shuffle(D.order[S.s2.i].t.slice());
 $('#h2').textContent='جملة '+(S.s2.i+1)+' من '+D.order.length+' — لازم تبدأ بحرف كبير وتنتهي بنقطة.';drawO()}
function drawO(){var slot=$('#slot2'),tl=$('#tiles2');slot.innerHTML='';tl.innerHTML='';
 var sn=$('#sent2');if(sn)sn.textContent=cur2.length?cur2.join(' ').replace(/ ([.,!?])/g,'$1'):'…';
 cur2.forEach(function(w,i){var b=document.createElement('button');b.className='tile';b.type='button';b.textContent=w;
  b.onclick=function(){if(slot.dataset.lock)return;SFX.tap();cur2.splice(i,1);pool2.push(w);drawO()};slot.appendChild(b)});
 pool2.forEach(function(w,i){var b=document.createElement('button');b.className='tile';b.type='button';b.textContent=w;
  b.onclick=function(){if(slot.dataset.lock)return;SFX.tap();cur2.push(w);pool2.splice(i,1);drawO();checkO()};tl.appendChild(b)})}
function checkO(){var it=D.order[S.s2.i];if(cur2.length!==it.t.length)return;var slot=$('#slot2');
 if(cur2.join(' ')===it.t.join(' ')){slot.dataset.lock=1;SFX.ok();burst(slot,'🎉');addPts(15);S.s2.right++;fb('#f2','good','جملة صح! ✅ '+it.ar);
  setTimeout(function(){slot.dataset.lock='';if(S.s2.i<D.order.length-1){S.s2.i++;renderO();fb('#f2')}else finish(2,S.s2.right,D.order.length,[4,3,2])},1000)}
 else{slot.style.borderColor='#ff8f8f';SFX.no();fb('#f2','bad','الترتيب مش مظبوط — بص على مكان الكلمة المفتاحية قبل الفعل.');setTimeout(function(){slot.style.borderColor=''},700)}}
$('#undo2').onclick=function(){if(cur2.length){SFX.tap();pool2.push(cur2.pop());drawO()}};
$('#clear2').onclick=function(){SFX.tap();pool2=pool2.concat(cur2);cur2=[];drawO()};

/* ---------- station 3: match ---------- */
var sel3=null;
function renderM(){var L=$('#left3'),R=$('#right3');L.innerHTML='';R.innerHTML='';sel3=null;
 shuffle(D.match.map(function(p,i){return{t:p[0],i:i}})).forEach(function(o){var b=document.createElement('button');b.className='half';b.type='button';b.dataset.i=o.i;b.textContent=o.t;
  b.onclick=function(){if(b.classList.contains('done'))return;SFX.tap();$$('.half',L).forEach(function(x){x.classList.remove('sel')});b.classList.add('sel');sel3=b};L.appendChild(b)});
 shuffle(D.match.map(function(p,i){return{t:p[1],i:i}})).forEach(function(o){var b=document.createElement('button');b.className='half';b.type='button';b.dataset.i=o.i;b.textContent=o.t;
  b.onclick=function(){if(b.classList.contains('done'))return;
   if(!sel3){SFX.no();toast('اختار الأول نص الجملة 👈');return}
   if(sel3.dataset.i===b.dataset.i){sel3.classList.add('done');sel3.classList.remove('sel');b.classList.add('done');SFX.ok();addPts(12);S.s3.right++;burst(b,'💚');
    fb('#f3','good','وصلة صح! ✅ ('+S.s3.right+' من '+D.match.length+')');sel3=null;
    if(S.s3.right===D.match.length)finish(3,S.s3.right,D.match.length,[5,4,3])}
   else{b.classList.add('no');SFX.no();fb('#f3','bad','مش دي — اقرأ النصين تاني وجرّب.');setTimeout(function(){b.classList.remove('no')},500)}};R.appendChild(b)})}

/* ---------- station 4: grammar ---------- */
function renderA(){var it=D.grammar.items[S.s4.i],box=$('#o4');
 $('#q4').innerHTML='<span class="en">'+it.q+'</span>'+(it.p?' <span style="color:#ff8a00">'+it.p+'</span>':'');
 $('#h4').textContent=(it.h||'')+' — سؤال '+(S.s4.i+1)+' من '+D.grammar.items.length;box.innerHTML='';
 $('#spk4').innerHTML='<button type="button" class="sbtn" data-say="'+escAttr(it.q.replace(/_{2,}|\.\.\./g,' … '))+'" data-lang="en" aria-label="اسمع السؤال بالإنجليزي">'+ICO.snd+' EN</button>'+(it.h?' <button type="button" class="sbtn" data-say="'+escAttr(it.h)+'" data-lang="ar" aria-label="اسمع التلميح">'+ICO.snd+' ع</button>':'');
 shuffle(it.o.slice()).forEach(function(w,k){var b=document.createElement('button');b.className='opt';b.type='button';
  b.innerHTML='<span class="k">'+'ABC'[k]+'</span><span>'+w+'</span>';
  b.onclick=function(){if(box.dataset.lock)return;
   if(w===it.a){box.dataset.lock=1;b.classList.add('ok');SFX.ok();burst(b,'⭐');addPts(10);S.s4.right++;
    fb('#f4','good','صح! ✅ '+it.q.replace(/_{2,}|\.\.\./g,it.a));
    setTimeout(function(){box.dataset.lock='';if(S.s4.i<D.grammar.items.length-1){S.s4.i++;renderA();fb('#f4')}else finish(4,S.s4.right,D.grammar.items.length,[5,4,2])},900)}
   else{b.classList.add('no');SFX.no();b.disabled=true;fb('#f4','bad','مش دي — '+(it.h||'جرّب تاني'))}};
  box.appendChild(b)})}
function finish(n,right,total,th){var st=right>=th[0]?3:right>=th[1]?2:right>=th[2]?1:0;addStars(st);S.done[n]=1;
 fb('#f'+n,'good','خلصت المحطة: '+right+' من '+total+' صح — '+starTxt(st));$('#nextBtn').disabled=false;confetti(50);if(st===3)SFX.win()}

/* ---------- station 5: write ---------- */
var F=D.fields||[{id:'to',label:'To:',ph:'friend@moe.com'},{id:'subj',label:'Subject:',ph:'My Day'}];
if(F.length){$('#head5').innerHTML=F.map(function(f){return '<label>'+f.label+' <input type="text" id="f_'+f.id+'" placeholder="'+esc(f.ph||'')+'" spellcheck="false"></label>'}).join('')}else{$('#head5').style.display='none'}
function val(id){var e=$('#f_'+id);return e?e.value:''}
(D.bank||[]).forEach(function(w){var c=document.createElement('button');c.className='chip';c.type='button';c.textContent=w;c.appendChild(spkSpan(w,'en'));c.onclick=function(){SFX.tap();ins(w)};$('#bank5').appendChild(c)});
$('#model5').innerHTML='<button type="button" class="sbtn" data-say="'+escAttr(D.model)+'" data-lang="en" aria-label="اسمع النموذج">'+ICO.snd+' اسمع النموذج</button><br><b>النموذج من كتاب الوزارة:</b><br><br>'+esc(D.model).replace(/\n/g,'<br>');
$('#modelBtn').onclick=function(){SFX.tap();$('#model5').classList.toggle('on')};
function ins(w){var ta=$('#body5'),s=ta.selectionStart||ta.value.length,e=ta.selectionEnd||s,pre=ta.value.slice(0,s),post=ta.value.slice(e);
 var add=(pre&&!/\s$/.test(pre)?' ':'')+w+(post&&!/^[\s.,!?]/.test(post)?' ':'');ta.value=pre+add+post;ta.focus();var p=(pre+add).length;ta.setSelectionRange(p,p);count();save()}
function words(t){return (t.trim().match(/[A-Za-z][A-Za-z'\-]*/g)||[]).length}
function count(){var n=words($('#body5').value);$('#wc5').textContent=n;$('#wc5').className=(n>=D.minWords&&n<=D.maxWords)?'in':(n?'out':'');
 $('#tip5').textContent=n===0?'ابدأ بأول سطر زي ما الكتاب بيقول':(n<D.minWords?'ناقص '+(D.minWords-n)+' كلمة':(n>D.maxWords?'زوّدت '+(n-D.maxWords)+' كلمة':'تمام كده ✅'))}
var K='g7w.'+D.g+'.'+D.unit;
function save(){try{var o={};F.forEach(function(f){o[f.id]=val(f.id)});o.b=$('#body5').value;sessionStorage.setItem(K,JSON.stringify(o))}catch(e){}}
function load(){try{var o=JSON.parse(sessionStorage.getItem(K)||'null');if(o){F.forEach(function(f){var e=$('#f_'+f.id);if(e)e.value=o[f.id]||''});$('#body5').value=o.b||''}}catch(e){}count()}
F.forEach(function(f){var e=$('#f_'+f.id);if(e)e.addEventListener('input',function(){count();save()})});
$('#body5').addEventListener('input',function(){count();save()});

/* ---------- station 6: checks ---------- */
function analyse(){var body=$('#body5').value.trim(),low=body.toLowerCase();
 var vocab=(D.checkVocab||D.bank||[]).filter(function(w){return new RegExp('(^|[^a-z])'+w.toLowerCase()+'s?([^a-z]|$)').test(low)});
 var advs=(D.checkAdverbs||[]).filter(function(w){return new RegExp('(^|[^a-z])'+w+'([^a-z]|$)').test(low)});
 var ing=(body.match(/\b(am|is|are)\s+[A-Za-z]+ing\b/gi)||[]);
 var perf=(body.match(/\b(have|has)\s+(been|[A-Za-z]+ed|[A-Za-z]+en|had|done|made|written|taken|given|seen)\b/gi)||[]);
 var link=(low.match(/\b(and|because|so|also|but)\b/g)||[]);
 var simp=(body.match(/\b(?!is\b|has\b|was\b|does\b|this\b|his\b|its\b|always\b|sometimes\b|us\b)[A-Za-z]{3,}s\b/g)||[]);
 var pres=ing.concat(simp);
 var sents=body.split(/[.!?]+/).map(function(s){return s.trim()}).filter(Boolean);
 var sf=F.filter(function(f){return f.id==='subj'})[0]||F[0];
 var subj=sf?val(sf.id).trim():'';
 if(!subj){var fl=(body.split(/\n/)[0]||'').trim();var fm=fl.match(/^(subject|title|الموضوع|العنوان)\s*:\s*(.+)$/i);
  if(fm&&fm[2].trim())subj=fm[2].trim();
  else if(D.kind==='blog'&&!/^(hi|hello|dear)\b/i.test(fl)&&!/[.!?]$/.test(fl)&&words(fl)>=2&&words(fl)<=12)subj=fl}
 if(!subj&&!sf)subj='x';
 return {body:body,n:words(body),vocab:vocab,advs:advs,ing:ing,pres:pres,perf:perf,link:link,sents:sents.length,
  greet:/^\s*(hi|hello|dear)\s+[A-Za-z][A-Za-z'\-]*/i.test(body),first:subj,
  close:/(write back|talk to you later|write soon|see you|best wishes|yours|love,|take care|thanks)/i.test(body),
  capOK:sents.every(function(s){return /^[A-Z"'\u201c]/.test(s)||/^[0-9]/.test(s)}),
  iOK:!/(^|[\s(])i([\s,.)!?]|$)/.test(body), endOK:(function(){var ls=body.split(/\n/).map(function(x){return x.trim()}).filter(Boolean);
  while(ls.length&&words(ls[ls.length-1])<=4&&!/[.!?]/.test(ls[ls.length-1]))ls.pop();
  return /[.!?]\s*$/.test(ls.join(' '))})()}}
var CHK={
 greeting:{ok:function(a){return a.greet},label:'بدأت بـ <b>Hi + اسم صاحبك</b>,',tip:'زي: Hi Omar,'},
 first:{ok:function(a){return !!a.first},label:D.kind==='blog'?'كتبت <b>عنوان البلوج</b>':'كتبت <b>Subject</b> للإيميل',tip:'مثال: '+(F.filter(function(f){return f.id==='subj'})[0]||F[0]||{ph:''}).ph},
 length:{ok:function(a){return a.n>=D.minWords&&a.n<=D.maxWords+10},part:function(a){return a.n>=D.minWords*.75&&a.n<=D.maxWords*1.4},
  label:function(a){return 'عدد الكلمات <b>'+a.n+'</b> (المطلوب '+D.minWords+'–'+D.maxWords+')'},tip:function(a){return a.n<D.minWords?'اكتب '+(D.minWords-a.n)+' كلمة كمان':(a.n>D.maxWords+10?'اختصر شوية':'')}},
 vocab:{ok:function(a){return a.vocab.length>=6},part:function(a){return a.vocab.length>=4},
  label:function(a){return 'كلمات الوحدة: <b>'+a.vocab.length+'</b> (المطلوب ٦)'},tip:function(a){return a.vocab.length?'اللي استخدمته: '+a.vocab.join(' · '):'من: '+(D.checkVocab||D.bank).slice(0,10).join(' · ')}},
 adverbs:{ok:function(a){return a.advs.length>=2},part:function(a){return a.advs.length===1},
  label:function(a){return 'ظروف التكرار: <b>'+(a.advs.length?a.advs.join(', '):'مفيش')+'</b> (المطلوب ٢)'},tip:'always · usually · often · sometimes · never'},
 ing:{ok:function(a){return a.ing.length>=2},part:function(a){return a.ing.length===1},
  label:function(a){return 'زمن المضارع المستمر: <b>'+a.ing.length+'</b> جملة (المطلوب ٢)'},tip:'am / is / are + الفعل + ing — زي: I am writing.'},
 present:{ok:function(a){return a.pres.length>=4},part:function(a){return a.pres.length>=2},
  label:function(a){return 'أفعال المضارع اللي استخدمتها: <b>'+a.pres.length+'</b>'},tip:'is / are + ing للمضارع المستمر، والفعل + s للمضارع البسيط'},
 perfect:{ok:function(a){return a.perf.length>=2},part:function(a){return a.perf.length===1},
  label:function(a){return 'المضارع التام (have/has): <b>'+a.perf.length+'</b> (المطلوب ٢)'},tip:'have / has + التصريف الثالث — زي: I have helped.'},
 linking:{ok:function(a){return a.link.length>=2},part:function(a){return a.link.length===1},
  label:function(a){return 'روابط الكلام: <b>'+a.link.length+'</b> (المطلوب ٢)'},tip:'and · because · so · also'},
 closing:{ok:function(a){return a.close},label:'ختمت بجملة ختام',tip:'Write back soon! / Talk to you later! / Best wishes'},
 capitals:{ok:function(a){return a.capOK&&a.iOK},part:function(a){return a.capOK||a.iOK},label:'الحروف الكبيرة صح (أول الجملة و <b>I</b>)',tip:'I دايمًا capital'},
 endstop:{ok:function(a){return a.endOK},label:'الجملة الأخيرة منتهية بـ <b>. أو ?</b>',tip:''}
};
function result(){var a=analyse(),items=[],score=0,spec=D.checks||[{id:'greeting',pts:10},{id:'first',pts:5},{id:'length',pts:20},{id:'vocab',pts:20},{id:'closing',pts:10},{id:'capitals',pts:10},{id:'endstop',pts:10}];
 spec.forEach(function(c){var f=CHK[c.id];if(!f)return;var ok=!!f.ok(a),part=f.part?!!f.part(a):false,got=ok?c.pts:(part?Math.round(c.pts*.6):0);score+=got;
  var label=typeof f.label==='function'?f.label(a):f.label, tip=typeof f.tip==='function'?f.tip(a):(c.tip||f.tip||'');
  items.push({cls:ok?'yes':(part?'part':'no2'),ico:ok?'✓':(part?'~':'!'),label:label,pts:got,full:c.pts,tip:tip})});
 score=Math.min(100,score);
 var st=score>=85?3:score>=70?2:score>=50?1:0;
 if(!S.done[6]){addStars(st);addPts(Math.round(score/2));S.done[6]=1;S.done[5]=1}
 S.score=score;
 var html='<div class="scorebig"><div class="ring" style="--p:'+score+'"><span>'+score+'</span></div><div><div class="stars">'+
  ICO.star.repeat(st)+ICO.starO.repeat(3-st)+'</div><div style="font-size:13px;color:#5d6c95">درجتك من ١٠٠</div></div></div>';
 html+='<div class="disclaimer">'+ICO.pen+' <span>تقييم تدريبي: الدرجة دي بتقيس عناصر الكتابة (الطول، كلمات الوحدة، الزمن، التحية والخاتمة، الحروف الكبيرة…) — مش جودة الكتابة ولا معناها، ومش درجة من المستر.</span></div>';
 html+='<div class="check">'+items.map(function(o){return '<div class="ck '+o.cls+'"><span class="i">'+o.ico+'</span><span><b>'+o.label+'</b>'+(o.tip?'<br><span style="color:#6b7aa5;font-size:12px">'+o.tip+'</span>':'')+'</span><span style="margin-inline-start:auto;color:#7c5cff">'+o.pts+'/'+o.full+'</span></div>'}).join('')+'</div>';
 var msg=score>=85?'ممتاز جداً! نسختك جاهزة للتسليم 🎉':score>=70?'كويس جداً! ظبط الحاجات اللي فوق ويبقى تمام 💪':score>=50?'كمّل — إنت قريب، بص على النقط اللي فوق ✍️':'يلا نجرب تاني — بص على النموذج واكتب تاني، إنت تقدر 🌟';
 html+='<div class="fb on '+(score>=70?'good':'bad')+'">'+msg+' <button type="button" class="sbtn" data-say="'+escAttr(msg)+'" data-lang="ar" aria-label="اسمع النتيجة">'+ICO.snd+'</button></div>';
 html+='<div class="model '+(score<70?'on':'')+'"><button type="button" class="sbtn" data-say="'+escAttr(D.model)+'" data-lang="en" aria-label="اسمع النموذج">'+ICO.snd+' اسمع النموذج</button><br><b>النموذج من كتاب الوزارة:</b><br><br>'+esc(D.model).replace(/\n/g,'<br>')+'</div>';
 $('#res6').innerHTML=html; if(score>=70){SFX.win();confetti(70)}else SFX.no();
 $('#nextBtn').disabled=false}
$('#check5').onclick=function(){var a=analyse();if(a.n<15){SFX.no();toast('اكتب ١٥ كلمة على الأقل الأول ✍️');return}
 if(!S.done[5]){var st5=(a.n>=D.minWords&&a.n<=D.maxWords+10)?3:(a.n>=D.minWords*.75&&a.n<=D.maxWords*1.4)?2:1;addStars(st5)}
 SFX.level();show(6)};
$('#again6').onclick=function(){SFX.tap();show(5);$('#body5').focus()};

/* ---------- station 7: final ---------- */
function final(){var a=analyse(),st=(S.score>=85?3:S.score>=70?2:S.score>=50?1:0);
 if(!S.done[7])addStars(3); /* المحطة ٧ — نجوم الإتمام: الوصول للنسخة النهائية */
 var d7=$('#done7');if(d7)d7.hidden=true;
 var today=new Date().toLocaleDateString('ar-EG',{day:'numeric',month:'long',year:'numeric'});
 var head=F.map(function(f){return esc(val(f.id)||f.ph||'')}).join(' · ');
 var html='<div class="cert"><b>مدرّب الكتابة — '+D.grade+' · الوحدة '+String(D.unit).replace(/[0-9]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d]})+' · '+D.title+'</b><span style="font-size:12.5px;color:#4a2fd0">'+today+'</span></div>';
 html+='<div class="final"><h3>'+(D.kind==='email'?'✉️ New Message':D.kind==='blog'?'📝 Blog Post':'📄 My Writing')+(head?' — '+head:'')+'</h3>';
 html+='<div class="body">'+esc(a.body||'(لسه مفيش كتابة)')+'</div>';
 html+='<div style="display:flex;justify-content:space-between;align-items:center;margin-top:10px;font-size:13px;color:#7a4a00"><span>'+a.n+' كلمة</span><span class="stars">'+ICO.star.repeat(st)+ICO.starO.repeat(3-st)+'</span></div></div>';
 html+='<div class="disclaimer">'+ICO.pen+' <span>تقييم تدريبي: الدرجة دي بتقيس عناصر الكتابة (الطول، كلمات الوحدة، الزمن، التحية والخاتمة، الحروف الكبيرة…) — مش جودة الكتابة ولا معناها، ومش درجة من المستر.</span></div>';
 html+='<div style="margin-top:10px" class="noprint"><button type="button" class="btn ghost mini" data-say="'+escAttr(a.body||'')+'" data-lang="en" aria-label="اسمع نسختك">'+ICO.snd+' اسمع نسختك</button></div>';
 html+='<div style="margin-top:10px" class="noprint"><span style="font-size:12.5px;color:#5d6c95">نقاطك: <b>'+S.pts+'</b> · نجومك: <b>'+S.stars+' / 21</b> — قول لمستر طارق إنك خلّصت المدرّب 😉</span></div>';
 $('#res7').innerHTML=html; S.done[7]=1; $('#nextBtn').disabled=false; confetti(90); SFX.win()}
$('#print7').onclick=function(){SFX.tap();window.print()};
$('#copy7').onclick=function(){var a=analyse();var txt=a.body;
 if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(function(){toast('اتنسخ ✅');SFX.ok()},function(){toast('حدد النص وانسخه بإيدك')})}
 else{var ta=document.createElement('textarea');ta.value=txt;document.body.appendChild(ta);ta.select();try{document.execCommand('copy');toast('اتنسخ ✅')}catch(e){toast('مش عارف أنسخ')}ta.remove()}};
/* ---------- ابعت للمستر واتساب (اختياري — مبيمنعش أي حاجة) ---------- */
function waMsg(){var a=analyse();
 var lines=['مدرّب الكتابة — '+D.grade+' · الوحدة '+String(D.unit).replace(/[0-9]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d]})+' — '+D.title,
 'نوع الكتابة: '+kindTxt[D.kind]];
 if(a.first&&a.first!=='x')lines.push((D.kind==='blog'?'العنوان: ':'الموضوع: ')+a.first);
 lines.push('الدرجة: '+(S.score==null?'—':S.score)+' / 100 · النجوم: '+S.stars+' / 21 · النقاط: '+S.pts);
 lines.push('عدد الكلمات: '+a.n);
 lines.push('');
 lines.push(a.body||'(لسه مفيش كتابة)');
 return lines.join('\n')}
function sendWA(){window.open('https://wa.me/201005445395?text='+encodeURIComponent(waMsg()),'_blank')}
$('#wa7').onclick=function(){SFX.tap();sendWA()};
function wipe(){try{sessionStorage.removeItem(K)}catch(e){}
 F.forEach(function(f){var e=$('#f_'+f.id);if(e)e.value=''});$('#body5').value='';count();
 S.done[5]=S.done[6]=false;S.score=null;$('#nextBtn').disabled=true;toast('اتمسحت — ابدأ من جديد ✍️')}
$('#clear5').onclick=function(){SFX.tap();if(confirm('تمسح المسودة وتبدأ من جديد؟'))wipe()};
$('#restart7').onclick=function(){if(!confirm('تبدأ من الأول؟ الكتابة هتتشال.'))return;
 try{sessionStorage.removeItem(K)}catch(e){}
 S={st:1,pts:0,stars:0,done:{},s1:{i:0,right:0},s2:{i:0,right:0},s3:{right:0},s4:{i:0,right:0},score:null};
 $('#pts').textContent='0';$('#stars').textContent='0';F.forEach(function(f){var e=$('#f_'+f.id);if(e)e.value=''});$('#body5').value='';count();
 ['#f1','#f2','#f3','#f4'].forEach(function(id){fb(id)});renderV();renderO();renderM();renderA();show(1);SFX.tap()};

/* ---------- init ---------- */
document.addEventListener('pointerdown',function once(){ac();document.removeEventListener('pointerdown',once)},{once:true});
renderV();renderO();renderM();renderA();load();show(1);
})();
