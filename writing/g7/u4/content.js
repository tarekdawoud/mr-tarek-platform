window.WT={
 g:'g7', grade:'أولى إعدادي', back:'/grades/1prep/', unit:4, title:'Smart Choices', kind:'blog',
 minWords:80, maxWords:100,
 taskAr:'بلوج عن مشكلة واجهتك، ومعاها نصايح.',
 taskEn:'Write a blog post of 80–100 words about a problem you faced and include some advice.',
 tipsAr:'استخدم ٦ كلمات على الأقل من كلمات الوحدة، وshould / shouldn\'t للنصايح، وجملة شرطية (If ... will ...)، وعنوان جذاب للبلوج.',
 fields:[{id:'subj',label:'Blog title:',ph:'A problem I faced'}],
 vocab:[
  {en:'a choice you make after thinking',ar:'قرار بتاخده بعد ما تفكر',a:'decision',o:['decision','mistake','choice'],note:'decision = قرار'},
  {en:'to think carefully about something and say if it is good or bad',ar:'تفحص الحاجة وتقول هي كويسة ولا لأ',a:'evaluate',o:['evaluate','plan','invite'],note:'evaluate = يقيّم'},
  {en:'doing what you should do; you can be trusted',ar:'بيعمل اللي عليه وتقدر تعتمد عليه',a:'responsible',o:['responsible','careless','positive'],note:'responsible = مسؤول'},
  {en:'not giving enough attention; making mistakes',ar:'مش مركز وبيغلط كتير',a:'careless',o:['careless','responsible','negative'],note:'careless = مهمل'},
  {en:'good; hopeful',ar:'حاجة كويسة ومبهجة',a:'positive',o:['positive','negative','responsible'],note:'positive = إيجابي'},
  {en:'bad; not good',ar:'حاجة وحشة وسلبية',a:'negative',o:['negative','positive','careless'],note:'negative = سلبي'},
  {en:'to help someone feel brave and want to do something',ar:'تشجع حد وتخليه عايز يعمل الحاجة',a:'encourage',o:['encourage','invite','behave'],note:'encourage = يشجع'},
  {en:'to ask someone to come to a place',ar:'تعزم حد إنه ييجي مكان',a:'invite',o:['invite','encourage','join'],note:'invite = يدعو'}
 ],
 order:[
  {t:['I','used','to','feel','very','nervous','when','I','had','to','speak','.'],ar:'كنت بحس بتوتر جامد لما كان لازم أتكلم.'},
  {t:['I','practiced','in','front','of','a','mirror','.'],ar:'أنا اتدربت قدام المراية.'},
  {t:['I','also','watched','videos','of','confident','speakers','.'],ar:'أنا كمان اتفرجت على فيديوهات لمتحدثين واثقين.'},
  {t:['I','became','more','confident','in','public','speaking','.'],ar:'بقيت واثق أكتر في الكلام قدام الناس.'}
 ],
 match:[
  ['A problem I faced was forgetting','to study for an important test.'],
  ['I felt worried and stressed','because I did not know the answers.'],
  ['I learned to manage my time better','and make a study plan for the future.'],
  ['To overcome this, I practiced','in front of a mirror and recorded myself speaking.'],
  ['If you also feel nervous about speaking in public,','try practicing a little every day.']
 ],
 grammar:{title:'الشرط الأول + should',sub:'If + مضارع بسيط، will + المصدر. should / shouldn\'t + المصدر للنصيحة.',items:[
  {q:'If you study hard, you ____ the exam.',p:'(pass)',a:'will pass',o:['will pass','pass','would pass'],h:'If + مضارع بسيط، will + المصدر'},
  {q:'If you practice every day, you ____ more confident.',p:'(become)',a:'will become',o:['will become','become','becomes'],h:'If + مضارع بسيط، will + المصدر'},
  {q:'You ____ eat too much fast food. It is bad for you.',p:'(advice)',a:'shouldn\'t',o:['shouldn\'t','should','will'],h:'shouldn\'t + المصدر للنصيحة بعدم عمل حاجة'},
  {q:'If he ____ his time well, he will finish his homework.',p:'(manage)',a:'manages',o:['manages','will manage','managed'],h:'بعد If ييجي مضارع بسيط: manages'},
  {q:'You should ____ to your teacher when you have a problem.',p:'(talk)',a:'talk',o:['talk','talks','talking'],h:'should + المصدر من غير to'},
  {q:'If she practices speaking, she ____ speak English well.',p:'(will)',a:'will',o:['will','would','should'],h:'If + مضارع بسيط، will + المصدر'}
 ]},
 bank:['decision','evaluate','responsible','careless','positive','negative','encourage','invite','choice','mistake','advice','confident'],
 checkVocab:['decision','evaluate','responsible','careless','positive','negative','encourage','invite','choice','mistake','advice','confident','problem','nervous','practice','speaking','mirror','video','tip','plan'],
 model:'A problem I faced\n\nI used to feel very nervous when I had to speak in front of a class or a group of people. My hands would shake, and I would forget what I wanted to say. To overcome this, I practiced in front of a mirror and recorded myself speaking. I also watched videos of confident speakers and copied some of their tips. In conclusion, by practicing regularly and learning from others, I became more confident in public speaking and less nervous before presentations. If you also feel nervous about speaking in public, try practicing a little every day, and remember that everyone can improve with time.',
 checks:[{id:'first',pts:10},{id:'length',pts:25},{id:'vocab',pts:20},{id:'linking',pts:15},{id:'capitals',pts:15},{id:'endstop',pts:15}]
};
