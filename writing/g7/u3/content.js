window.WT={
 g:'g7', grade:'أولى إعدادي', back:'/grades/1prep/', unit:3, title:'Role Models', kind:'paragraph',
 minWords:80, maxWords:100,
 taskAr:'سيرة ذاتية عن شخصية مشهورة بتعجبك.',
 taskEn:'Write a biography of 80–100 words about "A famous character I admire".',
 tipsAr:'استخدم ٦ كلمات على الأقل من كلمات الوحدة، والماضي البسيط (was / worked / helped / died) في جملك، وروابط (and / because / so / also). رتب الأحداث: الميلاد، التعليم، الإنجازات، ولماذا تعجبك الشخصية.',
 fields:[],
 vocab:[
  {en:'something great you do after working hard',ar:'حاجة عظيمة بتعملها بعد تعب ومجهود',a:'achievement',o:['achievement','courage','symbol'],note:'achievement = إنجاز'},
  {en:'not afraid of danger',ar:'مش بيخاف من الخطر',a:'brave',o:['brave','kind','caring'],note:'brave = شجاع'},
  {en:'kind and thinking about other people',ar:'عطوف ومهتم بالناس اللي حواليه',a:'caring',o:['caring','brave','determined'],note:'caring = عطوف / مهتم'},
  {en:'the strong wish to do something and never give up',ar:'إصرار وعزيمة إنك تكمل للآخر',a:'determination',o:['determination','courage','knowledge'],note:'determination = عزيمة'},
  {en:'sure you will do something and you will not stop',ar:'مصمم يعمل الحاجة ومش هيوقف',a:'determined',o:['determined','brave','inspiring'],note:'determined = مصمم / مثابر'},
  {en:'a person who does brave and great things',ar:'شخص بيعمل حاجات شجاعة وعظيمة',a:'hero',o:['hero','symbol','kind'],note:'hero = بطل'},
  {en:'to make someone want to do something great',ar:'تخلي حد نفسه يعمل حاجة عظيمة زيك',a:'inspire',o:['inspire','help','teach'],note:'inspire = يلهم'},
  {en:'nice and helpful to other people',ar:'طيب وبيساعد الناس',a:'kind',o:['kind','brave','caring'],note:'kind = طيب / عطوف'}
 ],
 order:[
  {t:['She','was','born','in','Egypt','in','1917','.'],ar:'هي اتولدت في مصر سنة ١٩١٧.'},
  {t:['He','helped','many','people','by','doing','heart','surgeries','.'],ar:'هو ساعد ناس كتير بعمليات القلب.'},
  {t:['She','died','in','a','car','accident','in','1952','.'],ar:'هي ماتت في حادثة عربية سنة ١٩٥٢.'},
  {t:['He','started','hospitals','and','programs','to','help','poor','patients','.'],ar:'هو بدأ مستشفيات وبرامج عشان يساعد المرضى الفقرا.'}
 ],
 match:[
  ['She was determined to study physics','and became one of the first Egyptian women to get a PhD.'],
  ['Her achievement in science and her moving spirit','made her a symbol of hope for many Egyptian girls.'],
  ['He works very hard in training','and always tries to improve his skills.'],
  ['Second, he helps poor families','and gives money to charities and hospitals in Egypt.'],
  ['He is kind and respectful','to his teammates, coaches, and fans everywhere.']
 ],
 grammar:{title:'الماضي البسيط',sub:'الفعل + ed للمنتظم — was / were / became / taught / died للماضي غير المنتظم. اختار الصيغة الصح.',items:[
  {q:'She ____ in Egypt in 1917.',p:'(be born)',a:'was born',o:['was born','is born','were born'],h:'1917 → ماضي بسيط: was born'},
  {q:'She ____ hard in research and taught students at Cairo University.',p:'(work)',a:'worked',o:['worked','works','working'],h:'الفعل المنتظم في الماضي + ed'},
  {q:'Dr. Magdi Yacoub ____ many people by doing heart surgeries.',p:'(help)',a:'helped',o:['helped','helps','helping'],h:'الماضي البسيط: helped'},
  {q:'She ____ physics and became one of the first Egyptian women to get a PhD.',p:'(study)',a:'studied',o:['studied','studies','studying'],h:'study → studied (y → ied)'},
  {q:'Sadly, she ____ in a car accident in 1952.',p:'(die)',a:'died',o:['died','dies','dead'],h:'die → died'},
  {q:'He ____ hospitals and programs to help poor patients.',p:'(start)',a:'started',o:['started','starts','starting'],h:'start → started'}
 ]},
 bank:['achievement','brave','caring','determination','determined','hero','inspire','kind','courage','symbol','peace','knowledge'],
 checkVocab:['achievement','brave','caring','determination','determined','hero','inspire','kind','courage','symbol','peace','knowledge','inspiring','discovery','community','famous','admire','respectful','hard','help'],
 model:'A biography of Dr. Samira Moussa\n\nDr. Samira Moussa was a true hero who continues to inspire people today. She was born in Egypt in 1917. She was determined to study physics and became one of the first Egyptian women to get a PhD in atomic radiation. She worked hard in research and taught students at Cairo University. Her achievement in science and her moving spirit made her a symbol of hope for many Egyptian girls. She often said, "My wish for cancer treatment is to be as cheap as aspirin." Sadly, she died in a car accident in 1952, but her work still inspires scientists around the world.',
 checks:[{id:'length',pts:25},{id:'vocab',pts:25},{id:'linking',pts:20},{id:'capitals',pts:15},{id:'endstop',pts:15}]
};
