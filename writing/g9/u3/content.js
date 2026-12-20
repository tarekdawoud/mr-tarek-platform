window.WT={
 g:'g9', grade:'تالتة إعدادي', back:'/grades/3prep/', unit:3, title:'Smart Robots', kind:'paragraph',
 minWords:100, maxWords:130,
 taskAr:'فقرة عن فوائد الذكاء الاصطناعي.',
 taskEn:'Write a paragraph of about (110) words about AI benefits.',
 tipsAr:'استخدم ٦ كلمات على الأقل من كلمات الوحدة، والمستقبل المبني للمجهول (will be used / will be checked)، وروابط الكلام.',
 fields:[],
 vocab:[
  {en:'computer systems that can think and learn',ar:'الذكاء الاصطناعي',a:'Artificial Intelligence',o:['Artificial Intelligence','technology','programs'],note:'AI = ذكاء اصطناعي'},
  {en:'machines that can do jobs for people',ar:'روبوتات',a:'robots',o:['robots','humans','programs'],note:'robots = روبوتات'},
  {en:'sets of instructions a computer follows',ar:'برامج',a:'programs',o:['programs','humans','care'],note:'programs = برامج'},
  {en:'happening immediately, with no waiting',ar:'فوري في نفس اللحظة',a:'instant',o:['instant','secure','distant'],note:'instant = فوري'},
  {en:'medical operations done by doctors',ar:'عمليات جراحية',a:'surgeries',o:['surgeries','programs','humans'],note:'surgeries = عمليات'},
  {en:'to help someone do something',ar:'يساعد ويساند',a:'assist',o:['assist','check','trace'],note:'assist = يساعد'},
  {en:'people, not machines',ar:'البشر',a:'humans',o:['humans','robots','programs'],note:'humans = بشر'},
  {en:'new machines and systems that help us',ar:'التكنولوجيا',a:'technology',o:['technology','surgeries','instant'],note:'technology = تكنولوجيا'}
 ],
 order:[
  {t:['Robots','will','be','used','in','many','fields','.'],ar:'الروبوتات هتستخدم في مجالات كتير.'},
  {t:['Schoolwork','will','be','checked','by','teacher','robots','.'],ar:'الواجبات هتتصحح بروبوتات المدرسين.'},
  {t:['New','medicines','will','be','discovered','by','AI','.'],ar:'أدوية جديدة هتتكتشف بالذكاء الاصطناعي.'},
  {t:['Humans','will','still','be','needed','in','the','future','.'],ar:'البشر لسه هيتلزمهم في المستقبل.'}
 ],
 match:[
  ['Cars will be driven','by computers.'],
  ['New medicines will be discovered','by Artificial Intelligence.'],
  ['Information will be protected','by special programs.'],
  ['Robots will assist doctors','in difficult surgeries.'],
  ['Mistakes will be made','if humans are not involved.']
 ],
 grammar:{title:'المستقبل المبني للمجهول',sub:'will be + التصريف الثالث — للحاجة اللي هتتعمل في المستقبل.',items:[
  {q:'Driverless cars ____ everywhere.',p:'(will / use)',a:'will be used',o:['will be used','will use','are used'],h:'will be + التصريف الثالث'},
  {q:'Schoolwork ____ by teacher robots.',p:'(will / check)',a:'will be checked',o:['will be checked','will check','is checked'],h:'will be + التصريف الثالث'},
  {q:'New medicines ____ by AI.',p:'(will / discover)',a:'will be discovered',o:['will be discovered','will discover','are discovered'],h:'will be + التصريف الثالث'},
  {q:'Information ____ by special programs.',p:'(will / protect)',a:'will be protected',o:['will be protected','will protect','is protected'],h:'will be + التصريف الثالث'},
  {q:'Robots ____ doctors in surgeries.',p:'(will / assist)',a:'will assist',o:['will assist','will be assisted','are assisted'],h:'الفاعل موجود → مبني للمعلوم'},
  {q:'Rules ____ so AI is used safely.',p:'(will / create)',a:'will be created',o:['will be created','will create','are created'],h:'will be + التصريف الثالث'}
 ]},
 bank:['Artificial Intelligence','robots','programs','instant','surgeries','assist','humans','technology'],
 checkVocab:['artificial','intelligence','robot','program','instant','surgery','assist','human','technology'],
 model:'The benefits of Artificial Intelligence\n\nArtificial Intelligence will change our lives in many useful ways. In the future, robots will be used in factories, hospitals and schools. Schoolwork will be checked by teacher robots, so students will get instant feedback. New medicines will be discovered by AI, and difficult surgeries will be assisted by smart machines. Information will be protected by special programs, and deliveries will be made by drones. Humans will still be needed, because creativity and care cannot be replaced by technology. If clear rules are created, AI will be used safely, and everyone will benefit from it.',
 checks:[{id:'length',pts:20},{id:'vocab',pts:20},{id:'futpass',pts:20},{id:'linking',pts:15},{id:'capitals',pts:15},{id:'endstop',pts:10}]
};
