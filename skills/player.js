/* منصة مستر طارق داود — محرّك المهارات التفاعلية
   خطوات متسلسلة: الطالب ما يعديش خطوة غير لما يجاوب صح، وبعدها اختبار مستوى بدرجة ونسبة وأضعف خطوة. */
(function(){
  var S = window.SKILL;
  if(!S) return;
  var app = document.getElementById('app');
  var KEY = 'mtp_skill_' + S.id;
  var L = function(){ return localStorage.getItem('mtp_lang')==='en' ? 'en' : 'ar'; };
  function T(o){ return o ? (o[L()] || o.ar || '') : ''; }
  function esc(s){ return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }

  var st = { step:0, done:[], best:0, view:'steps', answers:[], submitted:false };
  try{
    var saved = JSON.parse(localStorage.getItem(KEY)||'{}');
    if(saved.done && saved.done.length) st.done = saved.done;
    if(typeof saved.step === 'number') st.step = Math.min(saved.step, S.steps.length);
    if(saved.best) st.best = saved.best;
  }catch(e){}
  function save(){
    try{ localStorage.setItem(KEY, JSON.stringify({done:st.done, step:st.step, best:st.best})); }catch(e){}
  }
  function isDone(i){ return st.done.indexOf(S.steps[i].id) >= 0; }
  function firstUndone(){
    for(var i=0;i<S.steps.length;i++){ if(!isDone(i)) return i; }
    return S.steps.length;
  }

  var UI = {
    ar:{step:'خطوة', of:'من', next:'الخطوة اللي بعدها', again:'جرّب تاني', why:'ليه؟',
        right:'صح ✔', wrong:'غلط — فكّر تاني', testTitle:'اختبار المستوى',
        testIntro:'{n} سؤال على كل خطوات المهارة. جاوب على الكل وبعدها اضغط «صحّح» — مش هتشوف الإجابة غير في الآخر.',
        submit:'صحّح الاختبار', score:'نتيجتك', pct:'النسبة', weakest:'أضعف خطوة عندك',
        strong:'مفيش خطوة ضعيفة — كل الخطوات تمام', retry:'أعد الاختبار', review:'الإجابات الصح',
        back:'رجوع لصفحة المهارات', startTest:'ابدأ اختبار المستوى', stepsDone:'خطوات خلصتها',
        resume:'كمّل من عندك', restart:'ابدأ من الأول', best:'أحسن نتيجة', yourAnswer:'إجابتك',
        correct:'الصح', notAnswered:'لسه فيه أسئلة مش متجاوبة', level:{great:'مستواك عالي', good:'مستواك كويس', weak:'محتاج مراجعة', low:'ابدأ تاني بالخطوات'},
        writeTitle:'تدريب كتابة (مش داخل الدرجة)', writeHint:'اكتب إجابتك وبعدين شوف النموذج وقارن.', showModel:'شوف النموذج', model:'النموذج' },
    en:{step:'Step', of:'of', next:'Next step', again:'Try again', why:'Why?',
        right:'Correct ✔', wrong:'Not quite — think again', testTitle:'Level test',
        testIntro:'{n} questions on all the steps. Answer them all, then press Check — you will not see the answers before the end.',
        submit:'Check the test', score:'Your score', pct:'Percent', weakest:'Your weakest step',
        strong:'No weak step — all steps are fine', retry:'Retake the test', review:'Correct answers',
        back:'Back to skills', startTest:'Start the level test', stepsDone:'steps done',
        resume:'Continue where you stopped', restart:'Start from the beginning', best:'Best score', yourAnswer:'Your answer',
        correct:'Correct', notAnswered:'Some questions are not answered yet', level:{great:'Strong level', good:'Good level', weak:'Needs revision', low:'Go through the steps again'},
        writeTitle:'Writing practice (not counted in the score)', writeHint:'Write your answer, then open the model and compare.', showModel:'Show the model', model:'Model answer' }
  };
  function t(k){ return UI[L()][k]; }

  function head(){
    var pct = Math.round(st.done.length / S.steps.length * 100);
    return '<div class="top">'+
      '<div class="prog"><div class="bar2"><i style="width:'+pct+'%"></i></div>'+
      '<span>'+st.done.length+' / '+S.steps.length+' '+t('stepsDone')+(st.best?' · '+t('best')+': '+st.best+'%':'')+'</span></div>'+
      '</div>';
  }

  function stepCard(i){
    var s = S.steps[i], done = isDone(i), open = (i===st.step);
    var h = '<div class="card'+(done?' done':'')+(open?' open':'')+'">';
    h += '<div class="sh"><span class="n">'+(done?'✔':(i+1))+'</span><h2>'+esc(T(s.t))+'</h2></div>';
    if(open){
      h += '<p class="d">'+T(s.d)+'</p>';
      if(s.ex) h += '<div class="ex"><b>'+t('why').replace('؟','')+'</b> '+(L()==='en'?'<span class="lb">Example</span>':'<span class="lb">مثال</span>')+'<div class="exb">'+T(s.ex)+'</div></div>';
      h += '<div class="q"><div class="stem">'+T(s.q.q)+'</div><div class="opts">';
      for(var k=0;k<s.q.opts.length;k++){
        h += '<button type="button" class="opt" data-step="'+i+'" data-opt="'+k+'">'+esc(T(s.q.opts[k]))+'</button>';
      }
      h += '</div><div class="fb" id="fb'+i+'"></div></div>';
      if(done) h += '<button type="button" class="next" data-go="'+(i+1)+'">'+t('next')+'</button>';
    }
    h += '</div>';
    return h;
  }

  function stepsView(){
    var h = head();
    var show = Math.min(st.step, S.steps.length-1);
    for(var i=0;i<S.steps.length;i++){
      if(i < show && isDone(i)){ h += stepCard(i); }
      else if(i === show){ h += stepCard(i); }
      else { h += '<div class="card locked"><div class="sh"><span class="n">'+(i+1)+'</span><h2>'+esc(T(S.steps[i].t))+'</h2></div></div>'; }
    }
    if(st.done.length === S.steps.length){
      if(S.write) h += writeCard();
      h += '<button type="button" class="big" id="toTest">'+t('startTest')+'</button>';
    }
    h += '<a class="bk" href="../">'+t('back')+'</a>';
    return h;
  }

  function writeCard(){
    return '<div class="card write"><h2 class="th">'+t('writeTitle')+'</h2><p class="d">'+t('writeHint')+'</p>'+
      '<div class="wp">'+esc(T(S.write.prompt))+'</div>'+
      '<textarea id="wtext" rows="4" placeholder="Write your answer here">'+esc(st.wtext||'')+'</textarea>'+
      '<button type="button" class="next" id="showModel">'+t('showModel')+'</button>'+
      '<div class="wmodel'+(st.wmodel?' on':'')+'" id="wmodel"><b>'+t('model')+':</b> '+esc(T(S.write.model))+'</div></div>';
  }

  function testView(){
    var h = '<div class="card"><h2 class="th">'+t('testTitle')+'</h2><p class="d">'+t('testIntro').replace('{n}', S.test.items.length)+'</p></div>';
    if(S.test.text) h += '<div class="card passage">'+S.test.text[L()]+'</div>';
    for(var i=0;i<S.test.items.length;i++){
      var it = S.test.items[i];
      h += '<div class="card q" id="q'+i+'"><div class="stem"><span class="num">'+(i+1)+'</span> '+esc(T(it.q))+'</div><div class="opts">';
      for(var k=0;k<it.opts.length;k++){
        h += '<button type="button" class="opt" data-t="'+i+'" data-o="'+k+'">'+esc(T(it.opts[k]))+'</button>';
      }
      h += '</div><div class="fb" id="tfb'+i+'"></div></div>';
    }
    h += '<button type="button" class="big" id="submitTest">'+t('submit')+'</button>';
    h += '<a class="bk" href="../">'+t('back')+'</a>';
    return h;
  }

  function resultView(){
    var items = S.test.items, right = 0, per = {}, names = {};
    for(var i=0;i<items.length;i++){
      var ok = st.answers[i] === items[i].a;
      if(ok) right++;
      var sid = items[i].step;
      per[sid] = per[sid] || {c:0,t:0};
      per[sid].t++; if(!ok) per[sid].c++;
    }
    var pct = Math.round(right/items.length*100);
    st.best = Math.max(st.best, pct); save();
    var worst = null, worstN = 0;
    for(var s=0;s<S.steps.length;s++){
      var id = S.steps[s].id;
      if(per[id] && per[id].c > worstN){ worstN = per[id].c; worst = S.steps[s]; }
    }
    var lv = pct>=85?'great':pct>=70?'good':pct>=50?'weak':'low';
    var h = '<div class="card res"><div class="score">'+right+' / '+items.length+'</div>'+
      '<div class="pcts">'+pct+'%</div>'+
      '<div class="lv '+lv+'">'+UI[L()].level[lv]+'</div>'+
      '<div class="wk">'+ (worst ? t('weakest')+': <b>'+esc(T(worst.t))+'</b>' : t('strong')) +'</div></div>';
    h += '<div class="card"><h2 class="th">'+t('review')+'</h2>';
    for(var j=0;j<items.length;j++){
      var it2 = items[j], ok2 = st.answers[j] === it2.a;
      h += '<div class="rev '+(ok2?'ok':'no')+'"><div class="rq"><span class="num">'+(j+1)+'</span> '+esc(T(it2.q))+'</div>'+
        '<div class="ra">'+(L()==='en'?'Correct':'الصح')+': <b>'+esc(T(it2.opts[it2.a]))+'</b></div>'+
        (ok2?'':'<div class="ry">'+T(it2.why)+'</div>')+'</div>';
    }
    h += '</div>';
    h += '<button type="button" class="big" id="retry">'+t('retry')+'</button>';
    h += '<a class="bk" href="../">'+t('back')+'</a>';
    return h;
  }

  function render(){
    if(st.view === 'test') app.innerHTML = testView();
    else if(st.view === 'result') app.innerHTML = resultView();
    else app.innerHTML = stepsView();
  }

  app.addEventListener('input', function(e){
    if(e.target && e.target.id === 'wtext') st.wtext = e.target.value;
  });

  app.addEventListener('click', function(e){
    var b = e.target.closest ? e.target.closest('button,a') : null;
    if(!b) return;
    if(b.classList.contains('opt') && b.hasAttribute('data-step')){
      var i = +b.getAttribute('data-step'), k = +b.getAttribute('data-opt'), s = S.steps[i];
      var fb = document.getElementById('fb'+i);
      if(k === s.q.a){
        fb.className = 'fb good'; fb.innerHTML = '<b>'+t('right')+'</b> '+T(s.q.why);
        if(st.done.indexOf(s.id) < 0) st.done.push(s.id);
        st.step = Math.min(i+1, S.steps.length); save();
        render();
      }else{
        b.classList.add('bad');
        fb.className = 'fb bad'; fb.innerHTML = '<b>'+t('wrong')+'</b>';
      }
      return;
    }
    if(b.classList.contains('opt') && b.hasAttribute('data-t')){
      var ti = +b.getAttribute('data-t'), to = +b.getAttribute('data-o');
      st.answers[ti] = to;
      var wrap = b.parentNode, opts = wrap.querySelectorAll('.opt');
      for(var x=0;x<opts.length;x++) opts[x].classList.remove('sel');
      b.classList.add('sel');
      return;
    }
    if(b.id === 'showModel'){ st.wmodel = true; var wm = document.getElementById('wmodel'); if(wm) wm.classList.add('on'); return; }
    if(b.hasAttribute('data-go')){ st.step = +b.getAttribute('data-go'); save(); render(); window.scrollTo(0,0); return; }
    if(b.id === 'toTest'){ st.view='test'; st.answers=[]; render(); window.scrollTo(0,0); return; }
    if(b.id === 'submitTest'){
      var missing = 0;
      for(var m=0;m<S.test.items.length;m++) if(st.answers[m]==null) missing++;
      if(missing){ alert(t('notAnswered')+' ('+missing+')'); return; }
      st.view='result'; render(); window.scrollTo(0,0); return;
    }
    if(b.id === 'retry'){ st.view='test'; st.answers=[]; render(); window.scrollTo(0,0); return; }
  });

  window.addEventListener('mtp-lang', render);
  render();
})();
