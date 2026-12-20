window.WT={
 g:'g9', grade:'تالتة إعدادي', back:'/grades/3prep/', unit:5, title:'Design thinking', kind:'paragraph',
 minWords:100, maxWords:130,
 taskAr:'فقرة تقييم لمشكلة واجهتك وحليتها إزاي (حوالي ١١٠ كلمة).',
 taskEn:'Write a paragraph of 110 words: a review of a problem you faced.',
 tipsAr:'استخدم ٦ كلمات على الأقل من كلمات الوحدة، وظروف الترتيب (First / Then / Finally) في جملتين على الأقل، وروابط (and / because / so / but).',
 fields:[],
 vocab:[
  {en:'to think of many ideas quickly, without judging them',ar:'يولّد أفكار كتير بسرعة من غير ما يحكم عليها',a:'brainstorm',o:['brainstorm','hesitate','inspire'],note:'brainstorm = يولّد الأفكار'},
  {en:'a simple first model of something new',ar:'نموذج أولي بسيط لحاجة جديدة',a:'prototype',o:['prototype','designer','schedule'],note:'prototype = نموذج أولي'},
  {en:'useful in real life, not just in theory',ar:'عملي ومفيد في الحياة',a:'practical',o:['practical','curious','effective'],note:'practical = عملي'},
  {en:'to stop for a moment because you are not sure',ar:'يتردد',a:'hesitate',o:['hesitate','inspire','quit'],note:'hesitate = يتردد'},
  {en:'to make someone want to do something good',ar:'يلهم حد ويشجعه',a:'inspire',o:['inspire','hesitate','brainstorm'],note:'inspire = يلهم/يشجع'},
  {en:'the hard work you do to achieve something',ar:'مجهود',a:'effort',o:['effort','impact','growth'],note:'effort = مجهود'},
  {en:'a person who plans how something will look or work',ar:'مصمم',a:'designer',o:['designer','prototype','newcomer'],note:'designer = مصمم'},
  {en:'wanting to know or learn about something',ar:'فضولي وعايز يعرف',a:'curious',o:['curious','practical','suitable'],note:'curious = فضولي'}
 ],
 order:[
  {t:['Last','month,','I','faced','a','problem','with','my','school','project','.'],ar:'الشهر اللي فات، واجهت مشكلة في مشروع المدرسة.'},
  {t:['My','computer','suddenly','stopped','working','the','night','before','the','deadline','.'],ar:'الكمبيوتر بتاعي وقف فجأة الليلة اللي قبل التسليم.'},
  {t:['At','first,','I','did','not','know','what','to','do','.'],ar:'في الأول، مكنتش عارف أعمل إيه.'},
  {t:['He','fixed','the','computer','after','an','hour','.'],ar:'هو صلّح الكمبيوتر بعد ساعة.'}
 ],
 match:[
  ['Last month, I faced a problem','with my school project.'],
  ['My computer suddenly stopped working','the night before the deadline.'],
  ['I felt very worried','because all my work was saved on it.'],
  ['At first, I did not know what to do,','but then I asked my brother for help.'],
  ['This problem taught me an important lesson:','always save my work in more than one place.']
 ],
 grammar:{title:'ظروف الترتيب والأمر',sub:"First / Then / Finally — والأمر: Open / Don't / Never.",items:[
  {q:'____, wash your hands.',p:'(begin)',a:'First',o:['First','Finally','Then'],h:'البداية: First'},
  {q:'____, cut the vegetables.',p:'(next)',a:'Then',o:['Then','First','Finally'],h:'بعد كده: Then'},
  {q:'____, serve the food.',p:'(end)',a:'Finally',o:['Finally','First','Then'],h:'النهاية: Finally'},
  {q:'____ your book.',p:'(open)',a:'Open',o:['Open','Close',"Don't"],h:'أمر إيجابي: Open'},
  {q:"____ talk during the lesson.",p:"(don't)",a:"Don't",o:["Don't",'Do','Never'],h:'أمر سلبي: Don\'t'},
  {q:'____ your homework now.',p:'(finish)',a:'Finish',o:['Finish','Finishing','Finished'],h:'أمر: الفعل في المصدر'}
 ]},
 bank:['brainstorm','prototype','practical','hesitate','inspire','effort','designer','curious','problem','project','computer','solution'],
 checkVocab:['brainstorm','prototype','practical','hesitate','inspire','effort','designer','curious','problem','project','computer','solution','idea','test','improve','creative','design','think','solve','mistake','lesson','deadline','responsible','careful','save','help','worried','experience'],
 model:'A review of a problem you faced\n\nLast month, I faced a problem with my school project. My computer suddenly stopped working the night before the deadline. I felt very worried because all my work was saved on it. At first, I did not know what to do, but then I asked my brother for help. He fixed the computer after an hour. I was very happy and quickly finished my project. This problem taught me an important lesson: always save my work in more than one place. Although it was a stressful experience, it helped me become more careful and responsible.',
 checks:[{id:'length',pts:25},{id:'vocab',pts:25},{id:'linking',pts:20},{id:'capitals',pts:15},{id:'endstop',pts:15}]
};
