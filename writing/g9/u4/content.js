window.WT={
 g:'g9', grade:'تالتة إعدادي', back:'/grades/3prep/', unit:4, title:'Screen Time', kind:'paragraph',
 minWords:100, maxWords:130,
 taskAr:'فقرة عن إزاي توازن وقت الشاشة (حوالي ١١٠ كلمة).',
 taskEn:'Write a paragraph of 110 words about how to balance your screen time.',
 tipsAr:'استخدم ٦ كلمات على الأقل من كلمات الوحدة، وأفعال مساعدة (should / must / can) في جملتين على الأقل، وروابط (and / because / so / also).',
 fields:[],
 vocab:[
  {en:'to keep things in the right amounts, not too much of one thing',ar:'يوازن بين الحاجات',a:'balance',o:['balance','blame','limit'],note:'balance = يوازن'},
  {en:'to take your attention away from something',ar:'يشتت انتباهك',a:'distract',o:['distract','scroll','limit'],note:'distract = يشتت/يلهي'},
  {en:'to keep something to a small amount',ar:'يحد من حاجة أو يقللها',a:'limit',o:['limit','balance','blame'],note:'limit = يحد من/يقلل'},
  {en:'a message on your phone that tells you something new',ar:'إشعار أو تنبيه على الموبايل',a:'notification',o:['notification','privacy','method'],note:'notification = إشعار/تنبيه'},
  {en:'being able to keep your own life and information secret',ar:'خصوصية',a:'privacy',o:['privacy','notification','policy'],note:'privacy = خصوصية'},
  {en:'the time you spend looking at screens',ar:'وقت الشاشة',a:'screen time',o:['screen time','method','policy'],note:'screen time = وقت الشاشة'},
  {en:'giving all your attention to something',ar:'مركّز',a:'focused',o:['focused','shocked','physical'],note:'focused = مركز'},
  {en:'a person who knows a lot about something',ar:'خبير في حاجة',a:'expert',o:['expert','leader','teenager'],note:'expert = خبير'}
 ],
 order:[
  {t:['Balancing','your','screen','time','is','important','for','a','healthy','daily','life','.'],ar:'موازنة وقت الشاشة مهمة لحياة يومية صحية.'},
  {t:['First,','you','should','set','a','clear','limit','for','how','many','hours','you','spend','on','your','phone','.'],ar:'أولاً، لازم تحدد حد واضح لعدد الساعات اللي بتقضيها على موبايلك.'},
  {t:['Second,','take','short','breaks','every','hour','to','rest','your','eyes','.'],ar:'تانيًا، خد فترات راحة قصيرة كل ساعة عشان تريح عينيك.'},
  {t:['A','good','balance','makes','you','feel','healthier,','happier,','and','more','active','every','day','.'],ar:'التوازن الكويس بيخليك تحس إنك أصح وأسعد وأنشر كل يوم.'}
 ],
 match:[
  ['Balancing your screen time is important','for a healthy daily life.'],
  ['First, you should set a clear limit','for how many hours you spend on your phone, computer, or tablet each day.'],
  ['Second, take short breaks every hour','to rest your eyes and move your body.'],
  ['You can also replace screen time','with other activities like reading, sports, or spending time with family and friends.'],
  ['Planning your day and using time wisely','will help you stay focused.']
 ],
 grammar:{title:'الأفعال المساعدة والروابط',sub:"must / mustn't / should / shouldn't / can / can't — و although / while / even though.",items:[
  {q:'You ____ spend more than two hours on your phone.',p:"(shouldn't)",a:"shouldn't",o:["shouldn't",'should',"mustn't"],h:'نصيحة سلبية: shouldn\'t'},
  {q:'Students ____ follow the school rules.',p:'(must)',a:'must',o:['must',"mustn't",'should'],h:'إلزام: must'},
  {q:'People ____ smoke in hospitals.',p:"(mustn't)",a:"mustn't",o:["mustn't",'must',"can't"],h:'منع: mustn\'t'},
  {q:'We ____ visit our grandparents at the weekend.',p:'(should)',a:'should',o:['should',"shouldn't",'must'],h:'نصيحة: should'},
  {q:"____ he is rich, he isn't happy.",p:'(Although)',a:'Although',o:['Although','Because','So'],h:'Although = بالرغم من'},
  {q:"You ____ go out now. It's raining.",p:"(can't)",a:"can't",o:["can't",'can','must'],h:"can't = لا تستطيع"}
 ]},
 bank:['balance','distract','limit','notification','privacy','screen time','focused','expert','healthy','active','phone','tablet'],
 checkVocab:['balance','distract','limit','notification','privacy','screen','focused','expert','healthy','active','phone','tablet','break','sleep','time','day','life','friend','sport','read'],
 model:'How balance screen times\n\nBalancing your screen time is important for a healthy daily life. First, you should set a clear limit for how many hours you spend on your phone, computer, or tablet each day. This will help you avoid using screens too much. Second, take short breaks every hour to rest your eyes and move your body. You can also replace screen time with other activities like reading, sports, or spending time with family and friends. Try not to use screens before sleeping, because it can affect your sleep quality. Planning your day and using time wisely will help you stay focused. A good balance makes you feel healthier, happier, and more active every day.',
 checks:[{id:'length',pts:20},{id:'vocab',pts:20},{id:'present',pts:20},{id:'linking',pts:15},{id:'capitals',pts:15},{id:'endstop',pts:10}]
};
