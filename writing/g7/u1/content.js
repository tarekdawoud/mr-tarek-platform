window.WT={
 g:'g7', grade:'أولى إعدادي', back:'/grades/1prep/', unit:1, title:'Life in a Digital World', kind:'email',
 minWords:80, maxWords:100,
 taskAr:'إيميل لصاحبك عن يومك مع التكنولوجيا.',
 taskEn:'Write an email to a friend of 80–100 words telling him/her about your daily routine using technology.',
 tipsAr:'استخدم ٦ كلمات على الأقل من كلمات الوحدة، وظرفين تكرار على الأقل، وابدأ بـ Hi [name], واختم بـ Write back soon!',
 fields:[{id:'to',label:'To:',ph:'friend@moe.com'},{id:'subj',label:'Subject:',ph:'اكتب عنوان الإيميل هنا'}],
 vocab:[
  {en:'a flat surface on which pictures or words are shown',ar:'الحاجة اللي بتشوف عليها الصور والكلام على الموبايل أو الكمبيوتر',a:'screen',o:['screen','printer','mouse'],note:'screen = شاشة'},
  {en:'an electronic book you read on a screen',ar:'كتاب بتقراه على الشاشة مش على ورق',a:'ebook',o:['ebook','keyboard','camera'],note:'ebook = كتاب إلكتروني'},
  {en:'a portable computer',ar:'كمبيوتر صغير تقدر تشيله معاك',a:'laptop',o:['laptop','smartboard','speaker'],note:'laptop = كمبيوتر محمول'},
  {en:'a darker screen setting to protect your eyes',ar:'وضع في التابلت بيخلي الشاشة أغمق عشان يحمي عينك',a:'night mode',o:['night mode','screen time','social media'],note:'night mode = الوضع الليلي'},
  {en:'an interactive board used in classrooms',ar:'سبورة تفاعلية المدرس بيستخدمها في الفصل',a:'smartboard',o:['smartboard','website','printer'],note:'smartboard = سبورة ذكية'},
  {en:'a device used to type letters and numbers',ar:'لوحة المفاتيح اللي بتكتب بيها على الكمبيوتر',a:'keyboard',o:['keyboard','webcam','microphone'],note:'keyboard = لوحة مفاتيح'},
  {en:'a page on the internet that gives information',ar:'صفحة على الإنترنت فيها معلومات',a:'website',o:['website','ebook','tablet'],note:'website = موقع إلكتروني'},
  {en:'a camera used to make video calls',ar:'الكاميرا اللي بتعمل بيها مكالمة فيديو',a:'webcam',o:['webcam','headphones','mouse'],note:'webcam = كاميرا ويب'}
 ],
 order:[
  {t:['I','always','check','my','mobile','phone','.'],ar:'أنا دايمًا بتأكد على الموبايل بتاعي.'},
  {t:['Teachers','usually','use','a','smartboard','to','help','us','learn','well','.'],ar:'المدرسين عادةً بيستخدموا سبورة ذكية عشان يساعدونا نتعلم كويس.'},
  {t:['I','never','read','ebooks','on','my','tablet','.'],ar:'أنا عمري ما بقرأ كتب إلكترونية على التابلت.'},
  {t:['I','often','search','for','information','on','my','laptop','.'],ar:'أنا غالبًا بدوّر على معلومات على اللاب توب.'}
 ],
 match:[
  ['At school, teachers usually use','a smartboard to help us learn well.'],
  ['Before bedtime, I often read','ebooks on my tablet.'],
  ['After school, I always do','my homework first.'],
  ['In the evening, I sometimes play','online games with my friends.'],
  ['At breakfast, I often use my tablet','to search for the news.']
 ],
 grammar:{title:'ظروف التكرار',sub:'always · usually · often · sometimes · rarely · never — اختار اللي يناسب النسبة.',items:[
  {q:'I ____ check my phone in the morning.',p:'(100%)',a:'always',o:['always','usually','sometimes'],h:'100% = always'},
  {q:'Ali is ____ late for school.',p:'(0%)',a:'never',o:['never','always','often'],h:'مع فعل be (is) الظرف بيجي بعده'},
  {q:'He ____ uses his tablet for homework.',p:'(70%)',a:'often',o:['often','never','rarely'],h:'70% = often'},
  {q:'I ____ play online games with my friends in the evening.',p:'(50%)',a:'sometimes',o:['sometimes','always','never'],h:'50% = sometimes'},
  {q:'My sister ____ the computer every day.',p:'(use)',a:'uses',o:['uses','use','using'],h:'He / She / It → الفعل + s'},
  {q:'I ____ read ebooks on my tablet. I think they are boring.',p:'(0%)',a:'never',o:['never','always','usually'],h:'0% = never'}
 ]},
 bank:['tablet','ebooks','digital','phone','online','messages','smartboard','search','screen','websites','camera','tool'],
 checkVocab:['tablet','ebook','digital','phone','online','message','smartboard','search','screen','website','camera','tool'],
 checkAdverbs:['always','usually','often','sometimes','rarely','never'],
 model:'Hi Ayman,\nHow are you? I want to tell you about my digital day. When I get up, I always check my phone. I read messages from my friends and reply to them. Then, I have breakfast while I use my tablet to search for the latest news. At school, teachers usually use a smartboard to help us learn well. We always use computers in the ICT class. After school, I often go online searching for the information for my homework. I always take information from the websites I trust. In the evening, I sometimes play online games with my friends. I never read ebooks on my tablet. I think they are boring. My mother always says, "Reading is better than playing online games." What about you?\nWrite back and tell me about your digital day.\nYours,\nAhmed',
 checks:[{id:'greeting',pts:10},{id:'first',pts:5},{id:'length',pts:20},{id:'vocab',pts:20},{id:'adverbs',pts:15},{id:'closing',pts:10},{id:'capitals',pts:10},{id:'endstop',pts:10}]
};
