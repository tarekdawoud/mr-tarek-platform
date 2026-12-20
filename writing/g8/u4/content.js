window.WT={
 g:'g8', grade:'تانية إعدادي', back:'/grades/2prep/', unit:4, title:'Art and Expression', kind:'paragraph',
 minWords:90, maxWords:120,
 taskAr:'فقرة عن أهمية الفن في حياتنا (١٠٠ كلمة).',
 taskEn:'Write a text of 100 words on "The importance of art in our life".',
 tipsAr:'استخدم ٦ كلمات على الأقل من كلمات الوحدة، وروابط السبب والنتيجة (because / so / but / although) في جملتين على الأقل، والمضارع البسيط.',
 fields:[],
 vocab:[
  {en:'something an artist makes, like a painting or a statue',ar:'عمل فني — زي لوحة أو تمثال',a:'artwork',o:['artwork','gallery','sculpture'],note:'artwork = عمل فني'},
  {en:'a place where you can see paintings and statues',ar:'معرض بتشوف فيه لوحات وتماثيل',a:'gallery',o:['gallery','artwork','studio'],note:'gallery = معرض'},
  {en:'a work of art made from stone, metal, or clay',ar:'تمثال أو نحت من حجر أو معدن أو طين',a:'sculpture',o:['sculpture','painting','artwork'],note:'sculpture = تمثال / نحت'},
  {en:'the ability to think of new ideas and pictures in your mind',ar:'الخيال — إنك تتخيل أفكار وصور جديدة',a:'imagination',o:['imagination','creativity','message'],note:'imagination = خيال'},
  {en:'worth a lot of money or very important',ar:'قيّم وثمين — غالي ومهم',a:'valuable',o:['valuable','special','original'],note:'valuable = قيم / ثمين'},
  {en:'new and different, not a copy',ar:'أصلي — جديد ومختلف مش نسخة',a:'original',o:['original','special','hidden'],note:'original = أصلي'},
  {en:'very surprising and wonderful',ar:'مذهل — جميل بشكل يدهشك',a:'amazing',o:['amazing','incredible','special'],note:'amazing = مذهل'},
  {en:'different from others in a good way',ar:'خاص ومميز عن غيره',a:'special',o:['special','valuable','amazing'],note:'special = خاص / مميز'}
 ],
 order:[
  {t:['Art','is','very','important','in','our','life','.'],ar:'الفن مهم جدًا في حياتنا.'},
  {t:['Art','makes','us','happy','and','relaxed','.'],ar:'الفن بيخلينا مبسوطين ومسترخيين.'},
  {t:['We','can','use','art','to','draw,','paint,','sing,','dance,','or','act','.'],ar:'نقدر نستخدم الفن عشان نرسم ونغني ونرقص ونمثل.'},
  {t:['Without','art,','life','would','be','boring','and','less','interesting','.'],ar:'من غير الفن، الحياة هتبقى مملة وأقل إثارة.'}
 ],
 match:[
  ['It helps us show','our feelings and ideas.'],
  ['Art makes us happy','and relaxed.'],
  ['When we look at art,','we can learn about different cultures and people.'],
  ['Art is everywhere around us,','like in books, movies, and music.'],
  ['That is why we should enjoy art','and practice it every day.']
 ],
 grammar:{title:'الروابط',sub:'because للسبب، so للنتيجة، but و although للتناقض — اختار الرابط الصح.',items:[
  {q:'Marwa smiled ____ she got good grades.',p:'(because)',a:'because',o:['because','so','although'],h:'because + السبب'},
  {q:'Basma studied hard, ____ she passed her exam.',p:'(so)',a:'so',o:['so','because','but'],h:'so + النتيجة (بعد فاصلة)'},
  {q:"____ the soil was heavy, Bony didn't give up.",p:'(Although)',a:'Although',o:['Although','Because','So'],h:'Although + جملة فيها تناقض'},
  {q:'It was small, ____ it was very strong.',p:'(but)',a:'but',o:['but','because','so'],h:'but = لكن (تناقض)'},
  {q:'We stayed inside ____ the rain.',p:'(because of)',a:'because of',o:['because of','because','so'],h:'because of + اسم (the rain)'},
  {q:'____ Omar skipped lunch, he felt hungry.',p:'(Because)',a:'Because',o:['Because','So','But'],h:'Because في أول الجملة + فاصلة'}
 ]},
 bank:['artwork','gallery','sculpture','imagination','valuable','original','amazing','special','painting','creative','colorful','beautiful'],
 checkVocab:['artwork','gallery','sculpture','imagination','valuable','original','amazing','special','painting','creative','colorful','beautiful','artist','artistic','creativity','emotional','culture','important','relaxed','happy','feelings','ideas'],
 model:'The importance of art in our life\n\nArt is very important in our life. It helps us show our feelings and ideas. We can use art to draw, paint, sing, dance, or act. Art makes us happy and relaxed. It also helps us be more creative and think in new ways. When we look at art, we can learn about different cultures and people. Art is everywhere around us, like in books, movies, and music. It makes our world more colorful and beautiful. Without art, life would be boring and less interesting. That is why we should enjoy art and practice it every day.',
 checks:[{id:'length',pts:20},{id:'vocab',pts:20},{id:'linking',pts:20},{id:'present',pts:15},{id:'capitals',pts:15},{id:'endstop',pts:10}]
};
