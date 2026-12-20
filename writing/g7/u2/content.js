window.WT={
 g:'g7', grade:'أولى إعدادي', back:'/grades/1prep/', unit:2, title:'Learning to Learn', kind:'paragraph',
 minWords:80, maxWords:100,
 taskAr:'فقرة عن خطة التعلم بتاعتك.',
 taskEn:'Write a paragraph of 80–100 words about your learning plan.',
 tipsAr:'استخدم ٦ كلمات على الأقل من كلمات الوحدة، والمضارع المستمر (am/is/are + ing) في جملتين على الأقل، وروابط (and / because / so / also). ابدأ بجملة افتتاحية واضحة واختم بجملة ختامية.',
 fields:[],
 vocab:[
  {en:'a drawing that organizes your ideas with pictures and words',ar:'رسمة بتنظم أفكارك وبتساعدك تفتكر الدرس',a:'mind map',o:['mind map','chart','diagram'],note:'mind map = خريطة ذهنية'},
  {en:'to put things in a good order',ar:'ترتب حاجتك وتحط كل حاجة في مكانها',a:'organize',o:['organize','build','discuss'],note:'organize = ينظم / يرتب'},
  {en:'a drawing that shows information in a clear way',ar:'رسم بياني بيوضح المعلومات',a:'chart',o:['chart','mind map','topic'],note:'chart = رسم بياني / مخطط'},
  {en:'a scientific test you do to learn something new',ar:'تجربة بتعملها عشان تتعلم حاجة جديدة',a:'experiment',o:['experiment','method','passion'],note:'experiment = تجربة (في معمل)'},
  {en:'words that make something clear and easy to understand',ar:'كلام بيشرح الحاجة وبيخليها واضحة',a:'explanation',o:['explanation','topic','chart'],note:'explanation = شرح / تفسير'},
  {en:'learning by seeing pictures and diagrams',ar:'بتتعلم لما تشوف صور ورسوم',a:'visual',o:['visual','auditory','kinesthetic'],note:'visual = بصري / مرئي'},
  {en:'learning by listening',ar:'بتتعلم لما تسمع الشرح',a:'auditory',o:['auditory','visual','kinesthetic'],note:'auditory = سمعي'},
  {en:'learning by moving and doing things',ar:'بتتعلم لما تتحرك وتعمل الحاجة بإيدك',a:'kinesthetic',o:['kinesthetic','visual','auditory'],note:'kinesthetic = حركي'}
 ],
 order:[
  {t:['I','am','drawing','a','mind','map','now','.'],ar:'أنا برسم خريطة ذهنية دلوقتي.'},
  {t:['She','is','listening','to','her','teacher','now','.'],ar:'هي بتسمع المدرسة بتاعتها دلوقتي.'},
  {t:['They','are','doing','activities','in','class','now','.'],ar:'هم بيعملوا أنشطة في الفصل دلوقتي.'},
  {t:['We','are','organizing','our','books','now','.'],ar:'إحنا بننظم كتبنا دلوقتي.'}
 ],
 match:[
  ['Every student learns','in a different way.'],
  ['Some learn best by listening','to their teacher.'],
  ['Others prefer reading or writing','to remember information.'],
  ['Some learners like using pictures or videos','to learn.'],
  ['Teachers often use many methods','to help students learn well.']
 ],
 grammar:{title:'المضارع المستمر + can',sub:'am / is / are + الفعل + ing — للحاجة اللي بتحصل دلوقتي. can + المصدر للقدرة.',items:[
  {q:'I ____ a mind map now.',p:'(draw)',a:'am drawing',o:['am drawing','draw','is drawing'],h:'I → am + verb-ing'},
  {q:'She ____ to her teacher now.',p:'(listen)',a:'is listening',o:['is listening','listens','are listening'],h:'She → is + verb-ing'},
  {q:'The children ____ books in the library at the moment.',p:'(read)',a:'are reading',o:['are reading','reads','is reading'],h:'at the moment → مضارع مستمر'},
  {q:'Look! They ____ in the garden.',p:'(play)',a:'are playing',o:['are playing','plays','is playing'],h:'Look! → مضارع مستمر'},
  {q:'He ____ repair his car.',p:'(can)',a:'can',o:['can','cans','could'],h:'can + المصدر من غير to'},
  {q:'____ he swim?',p:'(Can ...?)',a:'Can',o:['Can','Does','Is'],h:'السؤال بـ Can بيبدأ بـ Can'}
 ]},
 bank:['mind map','organize','chart','experiment','visual','auditory','kinesthetic','learner','method','topic','prefer','passion'],
 checkVocab:['mind','map','organize','chart','experiment','visual','auditory','kinesthetic','learner','method','topic','prefer','passion','diagram','style','confident','group','listen','picture','video'],
 model:'My personal learning styles and habits\n\nI am a visual learner, which means I learn best by seeing information. I like to use colorful pens when I write notes because they help me remember key points. When I study, I often draw diagrams or mind maps to organize my ideas. I also prefer reading textbooks and looking at pictures rather than just listening. In conclusion, using images and colors is the best way for me to understand and remember new information, as I am a visual learner.',
 checks:[{id:'length',pts:20},{id:'vocab',pts:20},{id:'ing',pts:20},{id:'linking',pts:15},{id:'capitals',pts:15},{id:'endstop',pts:10}]
};
