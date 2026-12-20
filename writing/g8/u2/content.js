window.WT={
 g:'g8', grade:'تانية إعدادي', back:'/grades/2prep/', unit:2, title:'My Digital Footprint', kind:'tips',
 minWords:50, maxWords:90,
 taskAr:'٥–٧ نصايح تحمي بها خصوصيتك على الإنترنت.',
 taskEn:'Write 5-7 tips to protect your online privacy.',
 tipsAr:'اكتب عنوان، وكل نصيحة في سطر لوحدها، واستخدم ٦ كلمات على الأقل من كلمات الوحدة، والمبني للمجهول (should be changed / are checked).',
 fields:[{id:'subj',label:'Title:',ph:'5 tips to protect your online privacy'}],
 vocab:[
  {en:'keeping your personal information safe online',ar:'خصوصيتك — إن معلوماتك تفضل محفوظة',a:'privacy',o:['privacy','password','settings'],note:'privacy = خصوصية'},
  {en:'a secret word that protects your account',ar:'كلمة سر بتحمي حسابك',a:'password',o:['password','privacy','data'],note:'password = كلمة سر'},
  {en:'the information about you, like photos and messages',ar:'بياناتك ومعلوماتك',a:'data',o:['data','settings','adult'],note:'data = بيانات'},
  {en:'to find out where something came from or went',ar:'يتتبّع مصدر الحاجة',a:'trace',o:['trace','share','secure'],note:'trace = يتتبع'},
  {en:'to give something to other people',ar:'تشارك حاجة مع حد',a:'share',o:['share','trace','check'],note:'share = يشارك'},
  {en:'safe and protected',ar:'آمن ومحمي',a:'secure',o:['secure','trusted','scary'],note:'secure = آمن'},
  {en:'the choices you make in an app to protect yourself',ar:'إعدادات التطبيق',a:'settings',o:['settings','password','data'],note:'settings = إعدادات'},
  {en:'the mark you leave online',ar:'الأثر اللي بتسيبه على الإنترنت',a:'footprint',o:['footprint','privacy','adult'],note:'footprint = أثر'}
 ],
 order:[
  {t:['Strong','passwords','should','be','changed','often','.'],ar:'كلمات السر القوية لازم تتغير كتير.'},
  {t:['Your','data','can','be','traced','online','.'],ar:'بياناتك ممكن تتتبّع على الإنترنت.'},
  {t:['Photos','are','not','posted','before','an','adult','sees','them','.'],ar:'الصور ما تتنشرش قبل ما شخص كبير يشوفها.'},
  {t:['Check','your','privacy','settings','every','month','.'],ar:'راجع إعدادات الخصوصية كل شهر.'}
 ],
 match:[
  ['Your full name or school','shouldn\'t be shared online.'],
  ['Strong passwords should be','chosen for every account.'],
  ['Strange links','are never opened.'],
  ['Your privacy settings','are checked every month.'],
  ['Your digital footprint','shows what you do online.']
 ],
 grammar:{title:'المبني للمجهول',sub:'is / are / should be + التصريف الثالث — لما الفاعل مش مهم أو مش معروف.',items:[
  {q:'Passwords ____ often.',p:'(should / change)',a:'should be changed',o:['should be changed','should change','are change'],h:'should be + التصريف الثالث'},
  {q:'Your data ____ by other people.',p:'(can / trace)',a:'can be traced',o:['can be traced','can trace','can be trace'],h:'can be + التصريف الثالث'},
  {q:'Photos ____ before an adult sees them.',p:'(not / post)',a:'are not posted',o:['are not posted','do not post','is not posted'],h:'are not + التصريف الثالث'},
  {q:'Emails ____ to my friends every day.',p:'(send)',a:'are sent',o:['are sent','are sending','send'],h:'send → sent'},
  {q:'Screen time ____ by teenagers.',p:'(should / limit)',a:'should be limited',o:['should be limited','should limit','is limit'],h:'should be + التصريف الثالث'},
  {q:'Privacy settings ____ every month.',p:'(check)',a:'are checked',o:['are checked','are checking','check'],h:'are + التصريف الثالث'}
 ]},
 bank:['privacy','password','data','trace','share','trusted','secure','settings','adult','footprint'],
 checkVocab:['privacy','password','data','trace','share','trust','secure','setting','adult','footprint'],
 model:'5 tips to protect your online privacy\n\n1. Your full name, address or school shouldn\'t be shared online.\n2. Strong passwords should be chosen for every account, and they should be changed often.\n3. Your privacy settings are checked every month.\n4. Photos are not posted before an adult sees them.\n5. Strange links are never opened.\n6. Your data can be traced, so think before you post.\nIf these tips are followed, your digital footprint will be safe and secure.',
 checks:[{id:'first',pts:10},{id:'length',pts:20},{id:'vocab',pts:20},{id:'passive',pts:25},{id:'capitals',pts:15},{id:'endstop',pts:10}]
};
