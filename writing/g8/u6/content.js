window.WT={
 g:'g8', grade:'تانية إعدادي', back:'/grades/2prep/', unit:6, title:'Young Innovators', kind:'paragraph',
 minWords:90, maxWords:120,
 taskAr:'فقرة — سيرة ذاتية عن أحمد زويل (١٠٠ كلمة).',
 taskEn:'Write a text of 100 words on "A biography of Ahmed Zewail".',
 tipsAr:'استخدم ٦ كلمات على الأقل من كلمات الوحدة، وحالة الشرط الأولى (If + مضارع بسيط، will) في جملتين على الأقل، وروابط (and / because / so).',
 fields:[],
 vocab:[
  {en:'a person who creates something new for the first time',ar:'مخترع — شخص بيعمل حاجة جديدة لأول مرة',a:'inventor',o:['inventor','scientist','version'],note:'inventor = مخترع'},
  {en:'a strong effect on something',ar:'تأثير قوي على حاجة',a:'impact',o:['impact','thought','process'],note:'impact = تأثير / أثر'},
  {en:'something new that you find for the first time',ar:'اكتشاف — حاجة جديدة بتلاقيها لأول مرة',a:'discovery',o:['discovery','invention','success'],note:'discovery = اكتشاف'},
  {en:'to make someone want to do something good',ar:'يُلهم — يخلي حد عايز يعمل حاجة كويسة',a:'inspire',o:['inspire','achieve','discourage'],note:'inspire = يُلهم'},
  {en:'to succeed in doing something after trying hard',ar:'يحقق هدف بعد مجهود',a:'achieve',o:['achieve','inspire','grow'],note:'achieve = يحقق'},
  {en:"the story of a person's life, written by someone else",ar:'سيرة ذاتية — قصة حياة شخص',a:'biography',o:['biography','version','model'],note:'biography = سيرة ذاتية'},
  {en:'difficult to understand because it has many parts',ar:'معقد — صعب عشان فيه أجزاء كتير',a:'complex',o:['complex','final','simple'],note:'complex = معقد / مركب'},
  {en:'the ability to wait calmly for something',ar:'الصبر — إنك تستنى بهدوء',a:'patience',o:['patience','process','thought'],note:'patience = صبر'}
 ],
 order:[
  {t:['If','I','see','her,','I','will','tell','her','about','the','party','.'],ar:'لو شفتها، هقولها عن الحفلة.'},
  {t:['If','you','study','hard,','you','will','pass','the','exam','.'],ar:'لو ذاكرت كويس، هتنجح في الامتحان.'},
  {t:['We','will','celebrate','if','we','win','the','game','.'],ar:'هنحتفل لو كسبنا الماتش.'},
  {t:['If','I','had','wings,','I','would','fly','over','the','clouds','.'],ar:'لو كان عندي جناحات، كنت هطير فوق السحاب.'}
 ],
 match:[
  ['Ahmed Zewail was born in Damanhur in 1946','and grew up in Alexandria.'],
  ['Ahmed Zewail became very famous','for his important discovery in chemistry.'],
  ['In 1999, he won the Nobel Prize','in Chemistry.'],
  ['He made Egypt proud','and helped many scientists around the world.'],
  ['He loved science from a young age','and studied chemistry.']
 ],
 grammar:{title:'حالة الشرط الأولى والتانية',sub:'الحالة الأولى (حقيقي/ممكن): If + مضارع بسيط، will + المصدر — والتانية (خيال): If + ماضي بسيط، would + المصدر.',items:[
  {q:'If it ____, he will stay home.',p:'(rain)',a:'rains',o:['rains','rained','rain'],h:'If + مضارع بسيط → will'},
  {q:"If it's sunny, he ____ outside and play football.",p:'(go)',a:'will go',o:['will go','would go','goes'],h:'حالة أولى: will + المصدر'},
  {q:'If I had wings, I ____ fly over the clouds.',p:'(would)',a:'would',o:['would','will','can'],h:'حالة تانية: would + المصدر'},
  {q:'If you study hard, you ____ pass the exam.',p:'(will)',a:'will',o:['will','would','are'],h:'If + مضارع بسيط → will'},
  {q:'We will go to the beach if it ____ sunny.',p:'(be)',a:'is',o:['is','was','will be'],h:'if + مضارع بسيط'},
  {q:"If we hurry, we ____ be late.",p:"(won't)",a:"won't",o:["won't","wouldn't","don't"],h:'حالة أولى منفية: won\'t + المصدر'}
 ]},
 bank:['inventor','impact','discovery','inspire','achieve','biography','complex','patience','scientist','chemistry','success','model'],
 checkVocab:['inventor','impact','discovery','inspire','achieve','biography','complex','patience','scientist','chemistry','success','model','famous','born','prize','education','role','proud','world','science','imagination','process','test','thought','version','step'],
 model:'A biography of Ahmed Zewail\n\nAhmed Zewail was a famous Egyptian scientist. He was born in 1946 in Egypt. He loved science from a young age and studied chemistry. Later, he moved to the United States to continue his education. Ahmed Zewail became very famous for his important discovery in chemistry. He studied very fast chemical reactions using special tools. In 1999, he won the Nobel Prize in Chemistry. This is one of the highest awards in science. He made Egypt proud and helped many scientists around the world. Ahmed Zewail is remembered as a great scientist and a role model for students everywhere.',
 checks:[{id:'length',pts:20},{id:'vocab',pts:20},{id:'present',pts:20},{id:'linking',pts:15},{id:'capitals',pts:15},{id:'endstop',pts:10}]
};
