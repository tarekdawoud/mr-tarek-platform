window.WT={
 g:'g7', grade:'أولى إعدادي', back:'/grades/1prep/', unit:2, title:'Learning to Learn', kind:'paragraph',
 minWords:80, maxWords:100,
 taskAr:'فقرة عن عاداتك في المذاكرة وطرق التعلّم اللي بتستخدمها.',
 taskEn:'Write a paragraph of (80-100) words about "Your learning habits".',
 tipsAr:'ابدأ بجملة موضوع (topic sentence)، استخدم ٦ كلمات على الأقل من كلمات الوحدة، واستخدم can / can\'t والمضارع المستمر.',
 fields:[],
 vocab:[
  {en:'to get better at something',ar:'يحسّن أو يطوّر مستواه',a:'improve',o:['improve','organize','try'],note:'improve = يحسّن'},
  {en:'to do something many times so you get better',ar:'يتمرن على حاجة عشان يبقى أحسن فيها',a:'practice',o:['practice','visual','ideas'],note:'practice = يتمرن'},
  {en:'learning better by seeing pictures and videos',ar:'تتعلم أحسن لما تشوف صور وفيديوهات',a:'visual',o:['visual','mistakes','try'],note:'visual = بصري'},
  {en:'the things you do wrong while you are learning',ar:'الأخطاء اللي بتعملها وإنت بتتعلم',a:'mistakes',o:['mistakes','mind maps','ideas'],note:'mistakes = أخطاء'},
  {en:'diagrams that connect ideas together',ar:'خرائط بتربط الأفكار ببعضها',a:'mind maps',o:['mind maps','practice','mistakes'],note:'mind maps = خرائط ذهنية'},
  {en:'to put things in order so you can find them',ar:'تنظّم حاجتك عشان تلاقيها بسهولة',a:'organize',o:['organize','improve','visual'],note:'organize = ينظّم'},
  {en:'the thoughts and plans in your head',ar:'الأفكار اللي في دماغك',a:'ideas',o:['ideas','practice','improve'],note:'ideas = أفكار'},
  {en:'to make an effort to do something',ar:'يحاول يعمل حاجة',a:'try',o:['try','organize','mistakes'],note:'try = يحاول'}
 ],
 order:[
  {t:['I','am','practicing','vocabulary','right','now','.'],ar:'أنا بتمرن على الكلمات دلوقتي.'},
  {t:['I','can','make','videos','.'],ar:'أنا أقدر أعمل فيديوهات.'},
  {t:['I','can\'t','answer','the','question','.'],ar:'أنا مش قادر أجاوب على السؤال.'},
  {t:['We','are','learning','new','words','today','.'],ar:'إحنا بنتعلم كلمات جديدة النهاردة.'}
 ],
 match:[
  ['To practice writing, I write','3-5 sentences every day.'],
  ['I can record my voice','to know the correct pronunciation.'],
  ['Sometimes I can watch videos','to help me learn better.'],
  ['I always talk to my friends','in English.'],
  ['We like to draw diagrams','to remind us.']
 ],
 grammar:{title:'المضارع المستمر و can',sub:'am / is / are + ing للحاجة اللي بتحصل دلوقتي، و can / can\'t للقدرة.',items:[
  {q:'I ____ practicing vocabulary right now.',p:'',a:'am',o:['am','is','are'],h:'I → am'},
  {q:'She ____ watching videos now.',p:'',a:'is',o:['is','am','are'],h:'She → is'},
  {q:'They ____ learning new words today.',p:'',a:'are',o:['are','is','am'],h:'They → are'},
  {q:'I ____ make videos. It is easy for me.',p:'(ability)',a:'can',o:['can','can\'t','am'],h:'القدرة = can'},
  {q:'I ____ answer this question. It is very difficult.',p:'(not ability)',a:'can\'t',o:['can\'t','can','don\'t'],h:'مش قادر = can\'t'},
  {q:'Look! The students ____ mind maps now.',p:'(draw)',a:'are drawing',o:['are drawing','is drawing','draw'],h:'now → مضارع مستمر'}
 ]},
 bank:['improve','ideas','practice','try','visual','mistakes','mind maps','organize'],
 checkVocab:['improve','idea','practice','try','visual','mistake','mind','organize','organise','learning','style','diagram','pronunciation'],
 model:'My Learning Plan\n\nTo improve my English, I use learning styles when I study at home and at school. In English class, I try to sit at the front to see the board clearly. To practice writing, I write 3-5 sentences each day about what I did. I can record my voice to improve and know the correct pronunciation of words. Sometimes, I can watch videos to help me, as I can learn better when I listen and see at the same time. Now, I am practicing vocabulary anywhere. I always talk to my friends in English, and we like to draw diagrams to remind us.',
 checks:[{id:'length',pts:20},{id:'vocab',pts:20},{id:'present',pts:15},{id:'can',pts:15},{id:'capitals',pts:15},{id:'endstop',pts:15}]
};
