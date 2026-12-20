window.WT={
 g:'g7', grade:'أولى إعدادي', back:'/grades/1prep/', unit:5, title:'Future Dreams', kind:'paragraph',
 minWords:80, maxWords:100,
 taskAr:'مراجعة (رأي) عن وظيفة أحلامك والخطوات اللي هتعملها عشان توصلها.',
 taskEn:'Write a review of 80–100 words about your dream job.',
 tipsAr:'استخدم ٦ كلمات على الأقل من كلمات الوحدة، وgoing to في جملتين على الأقل (I am going to ...)، وروابط (and / because / so / also). قول رأيك في الوظيفة: الحلو والوحش فيها.',
 fields:[],
 vocab:[
  {en:'a strong wish to do something great',ar:'أمنية قوية إنك تعمل حاجة عظيمة',a:'ambition',o:['ambition','passion','future'],note:'ambition = طموح'},
  {en:'a person who makes new things like clothes or buildings',ar:'الشخص اللي بيصمم حاجات جديدة',a:'designer',o:['designer','worker','doctor'],note:'designer = مُصمّم'},
  {en:'to grow or make something better',ar:'تطور الحاجة وتخليها أحسن',a:'develop',o:['develop','explore','discover'],note:'develop = يطور / ينمي'},
  {en:'to travel and learn about new places',ar:'تسافر وتتعرف على أماكن جديدة',a:'explore',o:['explore','discover','develop'],note:'explore = يستكشف'},
  {en:'a good chance to do something',ar:'فرصة حلوة تعمل بيها حاجة',a:'opportunity',o:['opportunity','passion','ambition'],note:'opportunity = فرصة'},
  {en:'a very strong feeling of love for something',ar:'حب قوي جدًا لحاجة بتعملها',a:'passion',o:['passion','ambition','future'],note:'passion = شغف'},
  {en:'the way you follow to reach something',ar:'الطريق اللي بتمشي فيه عشان توصل لهدفك',a:'path',o:['path','plan','career'],note:'path = طريق / مسار'},
  {en:'a job that needs special study and training',ar:'وظيفة محتاجة دراسة وتدريب',a:'profession',o:['profession','career','worker'],note:'profession = مهنة'}
 ],
 order:[
  {t:['My','dream','job','is','to','be','a','doctor','.'],ar:'وظيفة أحلامي إني أبقى دكتور.'},
  {t:['I','want','to','help','sick','people','feel','better','.'],ar:'أنا عايز أساعد المرضى يحسوا بتحسن.'},
  {t:['It','can','be','a','difficult','job','when','animals','are','in','pain','.'],ar:'ممكن تبقى وظيفة صعبة لما الحيوانات تتألم.'},
  {t:['I','think','being','a','vet','is','the','best','job','.'],ar:'أنا شايف إن البيطري أحسن وظيفة.'}
 ],
 match:[
  ['Being a vet is my dream job','because it allows me to help and protect animals who cannot speak.'],
  ['The good side is that we treat sick animals','and try to save their lives.'],
  ['It is an interesting career','because we can work with many different types of animals.'],
  ['My future dream is to travel','around the world.'],
  ['Traveling will help me learn more','and become more confident.']
 ],
 grammar:{title:'المستقبل بـ going to',sub:'am / is / are + going to + المصدر — لخطط المستقبل.',items:[
  {q:'I ____ to study medicine and become a doctor.',p:'(going to)',a:'am going',o:['am going','will','go'],h:'I → am going to + المصدر'},
  {q:'What ____ you ____ to do to reach this job?',p:'(going to)',a:'are going',o:['are going','is going','will going'],h:'What are you going to do...?'},
  {q:'She ____ to travel abroad after she graduates.',p:'(going to)',a:'is going',o:['is going','are going','am going'],h:'She → is going to + المصدر'},
  {q:'They ____ to learn new skills to achieve their goals.',p:'(going to)',a:'are going',o:['are going','is going','am going'],h:'They → are going to + المصدر'},
  {q:'My dream job is to be a teacher because I want to help students. I ____ prepare fun lessons.',p:'(going to)',a:'am going',o:['am going','going','will to'],h:'I am going to prepare...'},
  {q:'He is going to ____ hard to learn new skills.',p:'(work)',a:'work',o:['work','working','works'],h:'going to + المصدر من غير ing'}
 ]},
 bank:['ambition','designer','develop','explore','future','opportunity','passion','path','plan','profession','career','skillful'],
 checkVocab:['ambition','designer','develop','explore','future','opportunity','passion','path','plan','profession','career','skillful','dream','job','doctor','teacher','vet','skill','talent','graduate','excited','bright'],
 model:'A review of my dream job: Being a vet\n\nBeing a vet is my dream job because it allows me to help and protect animals who cannot speak. The good side is that we treat sick animals and try to save their lives, which is a very useful task. It is an interesting career because we can work with many different types of animals, from small cats to large horses. However, there are some hard sides. It can be a difficult job when animals are in pain, but it feels amazing when you see them get better again. In conclusion, I think being a vet is the best job for anyone who loves animals and wants to make the world a kinder place.',
 checks:[{id:'length',pts:20},{id:'vocab',pts:20},{id:'ing',pts:20},{id:'linking',pts:15},{id:'capitals',pts:15},{id:'endstop',pts:10}]
};
