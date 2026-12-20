window.WT={
 g:'g9', grade:'تالتة إعدادي', back:'/grades/3prep/', unit:3, title:'Artificial Intelligence', kind:'paragraph',
 minWords:100, maxWords:130,
 taskAr:'فقرة عن مدرّس الروبوت (حوالي ١١٠ كلمة).',
 taskEn:'Write a paragraph of 110 words about "The robot teacher".',
 tipsAr:'استخدم ٦ كلمات على الأقل من كلمات الوحدة، والمستقبل (will) والمبني للمجهول (will be + التصريف الثالث) في جملتين على الأقل، وروابط (and / because / so / also).',
 fields:[],
 vocab:[
  {en:'modern and developed, using the latest ideas',ar:'متقدم ومتطور',a:'advanced',o:['advanced','basic','powerful'],note:'advanced = متقدم/متطور'},
  {en:'a set of rules a computer follows to solve a problem',ar:'الخوارزمية — مجموعة قواعد الكمبيوتر بيتبعها',a:'algorithm',o:['algorithm','innovation','initiative'],note:'algorithm = الخوارزمية'},
  {en:'to help someone',ar:'يساعد حد',a:'assist',o:['assist','recognize','quit'],note:'assist = يساعد'},
  {en:'having new and good ideas',ar:'مُبدع وعنده أفكار جديدة',a:'creative',o:['creative','powerful','advanced'],note:'creative = مُبدع/مبتكر'},
  {en:'to change something to make it fit what you want',ar:'يخصّص حاجة أو يعدّلها على مزاجه',a:'customize',o:['customize','compose','recognize'],note:'customize = يخصّص/يعدّل'},
  {en:'a new idea or a new way of doing something',ar:'ابتكار أو فكرة جديدة',a:'innovation',o:['innovation','algorithm','creativity'],note:'innovation = ابتكار/إبداع'},
  {en:'having a lot of power',ar:'قوي',a:'powerful',o:['powerful','advanced','creative'],note:'powerful = قوي'},
  {en:'to know someone or something you have seen before',ar:'يتعرّف على حاجة شافها قبل كده',a:'recognize',o:['recognize','assist','notice'],note:'recognize = يتعرّف على'}
 ],
 order:[
  {t:['Robot','teachers','have','many','advantages','.'],ar:'مدرّسين الروبوت ليهم مميزات كتير.'},
  {t:['They','never','get','tired','.'],ar:'هم عمرهم ما بيتعبوا.'},
  {t:['They','can','also','explain','a','difficult','lesson','many','times','.'],ar:'هم كمان يقدروا يشرحوا الدرس الصعب مرات كتير.'},
  {t:['The','best','classroom','will','combine','robot','technology','with','human','care','.'],ar:'أحسن فصل هيجمع بين تكنولوجيا الروبوت والرعاية البشرية.'}
 ],
 match:[
  ['In the future, robot teachers might become','very common in classrooms.'],
  ['These robots use artificial intelligence','to help students learn many subjects.'],
  ['They never get tired,','and they can speak many different languages perfectly.'],
  ['However, robots cannot replace','human teachers completely.'],
  ['They do not have real feelings,','so they cannot show love, patience, or inspire students the way a human teacher does.']
 ],
 grammar:{title:'المستقبل البسيط',sub:'will + المصدر — والمبني للمجهول: will be + التصريف الثالث.',items:[
  {q:'My father ____ his car tomorrow.',p:'(mend)',a:'will mend',o:['will mend','mends','is mending'],h:'المستقبل: will + المصدر'},
  {q:'In schools, lessons ____ by AI programs.',p:'(explain)',a:'will be explained',o:['will be explained','will explain','are explained'],h:'المجهول: will be + التصريف الثالث'},
  {q:'A lot of jobs ____ in the future because of AI.',p:'(not find)',a:"won't be found",o:["won't be found","won't find",'will not find'],h:"won't be + التصريف الثالث"},
  {q:'Will the mistake ____ soon?',p:'(correct)',a:'be corrected',o:['be corrected','correct','corrected'],h:'Will + ... + be + التصريف الثالث'},
  {q:'The final match ____ at 6 p.m. next Friday.',p:'(play)',a:'will be played',o:['will be played','will play','is played'],h:'will be + التصريف الثالث'},
  {q:'____ lessons be explained by AI programs?',p:'(Will)',a:'Will',o:['Will','Do','Are'],h:'سؤال Yes/No في المستقبل: Will + ...'}
 ]},
 bank:['robot','future','advanced','algorithm','assist','creative','customize','innovation','powerful','recognize','human','care'],
 checkVocab:['robot','future','advanced','algorithm','assist','creative','customize','innovation','powerful','recognize','human','care','advantage','language','learn','student','classroom','teacher','technology','intelligence'],
 model:'The robot teacher\n\nImagine having a robot as your teacher! In the future, robot teachers might become very common in classrooms. These robots use artificial intelligence to help students learn many subjects, like math, science, and languages.\nRobot teachers have many advantages. They never get tired, and they can speak many different languages perfectly. They can also explain a difficult lesson many times until every student understands it.\nHowever, robots cannot replace human teachers completely. They do not have real feelings, so they cannot show love, patience, or inspire students the way a human teacher does. Therefore, the best classroom will combine robot technology with human care.',
 checks:[{id:'length',pts:20},{id:'vocab',pts:20},{id:'present',pts:20},{id:'linking',pts:15},{id:'capitals',pts:15},{id:'endstop',pts:10}]
};
