window.WT={
 g:'g7', grade:'أولى إعدادي', back:'/grades/1prep/', unit:3, title:'Role Models', kind:'paragraph',
 minWords:80, maxWords:100,
 taskAr:'سيرة قصيرة عن شخص بتadmireه (قدوة ليك).',
 taskEn:'Write a biography of (80-100) words describing someone you admire.',
 tipsAr:'قول هو مين وليه اخترته، احكي اللي عمله بالماضي البسيط (helped / worked / became / inspired)، واذكر الصفات اللي بتخليه قدوة.',
 fields:[],
 vocab:[
  {en:'a person you admire because of their good actions',ar:'بطل أو شخص بتadmireه',a:'hero',o:['hero','leader','community'],note:'hero = بطل'},
  {en:'to make someone want to do something good',ar:'يلهم حد إنه يعمل حاجة كويسة',a:'inspire',o:['inspire','admire','overcome'],note:'inspire = يُلهم'},
  {en:'not afraid of difficult or dangerous things',ar:'شجاع مش بيخاف',a:'brave',o:['brave','caring','determined'],note:'brave = شجاع'},
  {en:'never giving up until you finish',ar:'مصمم ومش بيسيب هدفه',a:'determined',o:['determined','caring','brave'],note:'determined = مصمم'},
  {en:'kind and thinking about other people',ar:'بيحب يساعد ويهتم بالناس',a:'caring',o:['caring','brave','leader'],note:'caring = حنون/مهتم'},
  {en:'a person who guides a group',ar:'قائد بيقود مجموعة',a:'leader',o:['leader','hero','achievement'],note:'leader = قائد'},
  {en:'the people who live in the same area',ar:'المجتمع اللي حواليك',a:'community',o:['community','hero','leader'],note:'community = مجتمع'},
  {en:'something important you succeed in doing',ar:'إنجاز كبير',a:'achievement',o:['achievement','community','leader'],note:'achievement = إنجاز'}
 ],
 order:[
  {t:['He','was','born','in','1928','.'],ar:'هو اتولد سنة ١٩٢٨.'},
  {t:['She','worked','hard','to','help','people','.'],ar:'هي اشتغلت بجد عشان تساعد الناس.'},
  {t:['They','did','not','stop','when','they','faced','problems','.'],ar:'هم ما وقفوش لما واجهوا مشاكل.'},
  {t:['My','role','model','inspired','me','to','study','harder','.'],ar:'قدوتي ألهمني أذاكر أكتر.'}
 ],
 match:[
  ['Dr. Mohamed Ghoniem is a famous Egyptian doctor','and a hero to many people.'],
  ['He worked hard to help patients','in his community.'],
  ['Many young doctors say','he inspires them to become better doctors.'],
  ['His work is important','not only in Egypt, but around the world.'],
  ['He teaches us that true heroes','help people and make communities stronger.']
 ],
 grammar:{title:'الماضي البسيط',sub:'لحاجة خلصت في الماضي — أفعال منتظمة (worked) وغير منتظمة (became / wrote).',items:[
  {q:'He ____ born in 1928.',p:'',a:'was',o:['was','is','were'],h:'He → was'},
  {q:'She ____ hard to help people.',p:'(work)',a:'worked',o:['worked','works','working'],h:'الماضي المنتظم + ed'},
  {q:'They ____ not stop when they faced problems.',p:'',a:'did',o:['did','do','was'],h:'النفي: did not + المصدر'},
  {q:'He ____ a hero to many people.',p:'(become)',a:'became',o:['became','becomes','becoming'],h:'become → became'},
  {q:'My role model ____ me to study harder.',p:'(inspire)',a:'inspired',o:['inspired','inspires','inspire'],h:'+ ed'},
  {q:'We ____ a biography about someone we admire yesterday.',p:'(write)',a:'wrote',o:['wrote','written','writes'],h:'write → wrote'}
 ]},
 bank:['hero','inspire','brave','determined','caring','leader','community','achievement','admire','dedication','overcome','challenges'],
 checkVocab:['hero','inspire','brave','determined','caring','leader','community','achievement','admire','dedication','overcome','challenge'],
 model:'Dr. Mohamed Ghoniem is a famous Egyptian doctor and a hero to many people. He was a determined doctor who worked hard to help people with kidney diseases. Dr. Ghoniem\'s achievements are many, as he developed new methods for kidney transplants and helped many patients in his community. He is brave because he worked in difficult situations and did not stop when he faced problems. Dr. Ghoniem is also very kind to his patients, always taking time to listen to them. Many young doctors say that Dr. Ghoniem inspires them to become better doctors and to help others. His work is important not only in Egypt, but also around the world.',
 checks:[{id:'length',pts:20},{id:'vocab',pts:20},{id:'past',pts:20},{id:'capitals',pts:15},{id:'endstop',pts:15},{id:'linking',pts:10}]
};
