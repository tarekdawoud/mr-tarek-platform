window.WT={
 g:'g6', grade:'سادس ابتدائي', back:'/grades/primary/', unit:1, title:'A Day in My School', kind:'email',
 minWords:60, maxWords:80,
 taskAr:'اكتب إيميل غير رسمي لصاحبك سام في إنجلترا تحكي له عن يومك في المدرسة، في حدود ٧٠ كلمة.',
 taskEn:'Write an informal email to your friend Sam in England to describe your day at school (about 70 words).',
 tipsAr:'استخدم المضارع البسيط، و٦ كلمات على الأقل من كلمات الوحدة، وابدأ بـ Hi Sam, واختم بجملة ودودة زي Bye for now.',
 fields:[{id:'to',label:'To:',ph:'sam@mail.com'},{id:'subj',label:'Subject:',ph:'A Day in My School'}],
 vocab:[
  {en:'to stop sleeping in the morning',ar:'تصحى من النوم الصبح',a:'wake up',o:['wake up','stand in line','salute'],note:'wake up = تصحى'},
  {en:'to put on your clothes',ar:'تلبس هدومك',a:'get dressed',o:['get dressed','have breakfast','go home'],note:'get dressed = تلبس'},
  {en:'to eat in the morning before school',ar:'تفطر قبل المدرسة',a:'have breakfast',o:['have breakfast','have a break','do homework'],note:'have breakfast = تفطر'},
  {en:'to stand in a row with your class',ar:'تقف في طابور مع فصلك',a:'stand in line',o:['stand in line','get dressed','wake up'],note:'stand in line = تقف في الطابور'},
  {en:'to show respect to the flag',ar:'تسلّم على العلم',a:'salute the flag',o:['salute the flag','sing a song','take photos'],note:'salute the flag = تحية العلم'},
  {en:'a short rest between lessons',ar:'فسحة قصيرة بين الحصص',a:'break',o:['break','subject','homework'],note:'break = فسحة'},
  {en:'a thing you study at school, like maths',ar:'مادة بتدرسها في المدرسة زي الرياضة',a:'subject',o:['subject','classroom','anthem'],note:'subject = مادة دراسية'},
  {en:'work the teacher gives you to do at home',ar:'واجب المدرس بيطلبه منك في البيت',a:'homework',o:['homework','breakfast','break'],note:'homework = واجب'}
 ],
 order:[
  {t:['My','day','starts','early','.'],ar:'يومي بيبدأ بدري.'},
  {t:['We','stand','in','line','and','salute','the','flag','.'],ar:'إحنا بنقف في الطابور ونسلّم على العلم.'},
  {t:['At','10:15','we','have','a','short','break','.'],ar:'الساعة ١٠:١٥ بناخد فسحة قصيرة.'},
  {t:['My','favourite','subject','is','PE','.'],ar:'مادتي المفضلة هي الرياضة.'}
 ],
 match:[
  ['In the morning, I','wake up at 6:30.'],
  ['Before school, I','have a quick breakfast.'],
  ['At 7:30, we','stand in line and salute the flag.'],
  ['At 10:15, we','have a short break.'],
  ['After school, I','go home and do my homework.']
 ],
 grammar:{title:'المضارع البسيط',sub:'بنحكي عن الروتين اليومي — الفعل + s مع he / she / it.',items:[
  {q:'My day ____ early.',p:'(start)',a:'starts',o:['starts','start','starting'],h:'my day = it → الفعل + s'},
  {q:'We ____ in line every morning.',p:'(stand)',a:'stand',o:['stand','stands','standing'],h:'we → الفعل من غير s'},
  {q:'Fady ____ his homework after school.',p:'(do)',a:'does',o:['does','do','doing'],h:'Fady = he → does'},
  {q:'____ you have a break at 10:15?',p:'(سؤال)',a:'Do',o:['Do','Does','Is'],h:'you → Do'},
  {q:'My favourite subject ____ PE.',p:'(be)',a:'is',o:['is','are','be'],h:'subject = it → is'},
  {q:'The school day ____ at 1:30.',p:'(end)',a:'ends',o:['ends','end','ending'],h:'the school day = it → ends'}
 ]},
 bank:['wake up','get dressed','breakfast','stand in line','salute the flag','break','subject','homework','classroom','favourite','school','ends'],
 checkVocab:['breakfast','break','subject','homework','classroom','favourite','school','flag','line','ends'],
 model:'Hi Sam,\nHow are you? I want to tell you about a typical day at my school in Egypt.\nMy day starts early. I wake up at 6:30, get dressed and have a quick breakfast. The school day begins at 7:30. We stand in line, salute the flag and sing the national anthem. Then we go to our classrooms. Our first subject is usually Arabic. At 10:15 we have a short break. I eat a sandwich and play with my friends. My favourite subject is PE. School ends at 1:30, then I go home and do my homework.\nBye for now,\nFady',
 checks:[{id:'greeting',pts:10},{id:'first',pts:5},{id:'length',pts:20},{id:'vocab',pts:20},{id:'present',pts:15},{id:'linking',pts:10},{id:'closing',pts:10},{id:'capitals',pts:10}]
};
