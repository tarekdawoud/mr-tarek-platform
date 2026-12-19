window.WT={
 g:'g8', grade:'تانية إعدادي', back:'/grades/2prep/', unit:1, title:'Gen Alpha', kind:'blog',
 minWords:90, maxWords:100,
 taskAr:'بلوج عن يوم في حياة مراهق من جيل ألفا.',
 taskEn:'Write a blog of 90–100 words about "A Day in the Life of a Gen-Alpha Teen".',
 tipsAr:'استخدم ٦ كلمات على الأقل من كلمات الوحدة، ومضارع مستمر (am/is/are + ing) في جملتين على الأقل، وروابط (and / because / so / also).',
 fields:[{id:'subj',label:'Blog title:',ph:'A Day in the Life of a Gen-Alpha Teen'}],
 vocab:[
  {en:'the popular things that everyone is following now',ar:'الترندات والموضة اللي الناس بتتابعها دلوقتي',a:'trends',o:['trends','emojis','balance'],note:'trends = ترندات'},
  {en:'small pictures you send in messages to show feelings',ar:'الرموز التعبيرية اللي بتبعتها في الرسايل',a:'emojis',o:['emojis','games','trends'],note:'emojis = إيموجي'},
  {en:'the time you spend looking at screens',ar:'الوقت اللي بتقضيه على الشاشة',a:'screen time',o:['screen time','balance','in common'],note:'screen time = وقت الشاشة'},
  {en:'a good mix between two things in your life',ar:'توازن بين حاجتين في حياتك',a:'balance',o:['balance','screen time','trends'],note:'balance = توازن'},
  {en:'something that you and another person share',ar:'حاجة مشتركة بينك وبين حد تاني',a:'in common',o:['in common','include','connect'],note:'in common = مشترك'},
  {en:'to talk and stay in touch with people',ar:'تتواصل مع الناس',a:'connect',o:['connect','include','balance'],note:'connect = يتواصل'},
  {en:'to have something as a part of a group',ar:'يشمل أو يضم حاجة جوه مجموعة',a:'include',o:['include','connect','trends'],note:'include = يشمل'},
  {en:'phones that can do everything, like a small computer',ar:'الموبايلات الذكية',a:'smartphones',o:['smartphones','games','emojis'],note:'smartphones = موبايلات ذكية'}
 ],
 order:[
  {t:['I','am','not','watching','TV','now','.'],ar:'أنا مش بتفرج على التلفزيون دلوقتي.'},
  {t:['The','students','are','studying','now','.'],ar:'الطلاب بيدرسوا دلوقتي.'},
  {t:['He','is','writing','his','posts','in','English','now','.'],ar:'هو بيكتب بوستاته بالإنجليزي دلوقتي.'},
  {t:['They','are','doing','a','new','project','now','.'],ar:'هم بيعملوا مشروع جديد دلوقتي.'}
 ],
 match:[
  ['Gen Alpha kids are growing up','with technology from a very young age.'],
  ['They follow the latest trends like','watching short videos and playing online games.'],
  ['They spend a lot of screen time','on their smartphones and tablets.'],
  ['This makes them connect with others','and learn new things.'],
  ['They are learning to find a balance','between screens and real-world activities.']
 ],
 grammar:{title:'المضارع المستمر',sub:'am / is / are + الفعل + ing — للحاجة اللي بتحصل دلوقتي أو ترتيب مستقبلي.',items:[
  {q:'He ____ his posts in English now.',p:'(write)',a:'is writing',o:['is writing','writes','is write'],h:'He → is + verb-ing'},
  {q:'The students ____ now.',p:'(study)',a:'are studying',o:['are studying','is studying','study'],h:'The students (جمع) → are + ing'},
  {q:'I ____ TV now.',p:'(not watch)',a:'am not watching',o:['am not watching','do not watch','am not watch'],h:'I → am not + ing'},
  {q:'Look! The birds ____ in the sky.',p:'(fly)',a:'are flying',o:['are flying','is flying','fly'],h:'The birds → are + ing'},
  {q:'The ship ____ on Monday next week.',p:'(sail)',a:'is sailing',o:['is sailing','sails','sail'],h:'ترتيب مستقبلي → مضارع مستمر'},
  {q:'Nader ____ to help his classmates today.',p:'(volunteer)',a:'is volunteering',o:['is volunteering','volunteers','volunteer'],h:'Nader → is + ing'}
 ]},
 bank:['trends','emojis','digital','screen time','balance','in common','include','smartphones','connect','games'],
 checkVocab:['trend','emoji','digital','screen','balance','common','include','smartphone','connect','game'],
 model:'A Day in the Life of a Gen-Alpha Teen\n\nHow wonderful the generation of today is! Gen Alpha refers to children born around 2010. They are true digital natives because they grow up using technology from a very young age. They follow the latest trends like watching short videos, using emojis, and playing online games. They spend a lot of screen time on their smartphones, tablets, and computers. This makes them connect with others and learn new things. Many Gen Alpha kids have things in common with Generation Z, like caring about the environment and using technology in daily life. They are learning to find a balance between using screens and enjoying real-world activities.',
 checks:[{id:'first',pts:10},{id:'length',pts:20},{id:'vocab',pts:20},{id:'present',pts:20},{id:'linking',pts:10},{id:'capitals',pts:10},{id:'endstop',pts:10}]
};
