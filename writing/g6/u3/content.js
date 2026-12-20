window.WT={
 g:'g6', grade:'سادس ابتدائي', back:'/grades/primary/', unit:3, title:'Community Builders — A Biography of an Egyptian Hero', kind:'paragraph',
 minWords:60, maxWords:75,
 taskAr:'اكتب فقرة (سيرة قصيرة) من ٦٠-٧٥ كلمة عن شخصية مصرية مشهورة بتحبها، وخلّي بالك من ترتيب الأحداث.',
 taskEn:'Write a biography of about 60–70 words about your favourite famous Egyptian person.',
 tipsAr:'ابدأ بمين هو/هي واتولد فين وامتى، بعدين حياته المبكرة وتعليمه، وبعدين أهم إنجازاته، واختم بأثره. استخدم أفعال الماضي وروابط زي and / because / so.',
 fields:[],
 vocab:[
  {en:'came into life in a place and year',ar:'اتولد في مكان وسنة معينة',a:'was born',o:['was born','grew up','became'],note:'was born = اتولد'},
  {en:'spent his childhood and learned as a child',ar:'كبر واتربى وهو صغير',a:'grew up',o:['grew up','was born','received'],note:'grew up = كبر'},
  {en:'learned at school or university',ar:'درس في مدرسة أو جامعة',a:'studied',o:['studied','discovered','became'],note:'studied = درس'},
  {en:'started to be something (a scientist, a teacher…)',ar:'بقى حاجة معينة زي عالم أو مدرس',a:'became',o:['became','received','born'],note:'became = بقى / أصبح'},
  {en:'found something for the first time',ar:'اكتشف حاجة أول مرة',a:'discovered',o:['discovered','studied','grew up'],note:'discovered = اكتشف'},
  {en:'a prize you get for good work',ar:'جايزة بتاخدها على شغلك',a:'award',o:['award','hero','community'],note:'award = جائزة'},
  {en:'a person people admire for great work',ar:'شخص الناس بتحبه وتفتخر بيه',a:'hero',o:['hero','paramedic','tailor'],note:'hero = بطل'},
  {en:'feeling happy about someone achievements',ar:'حاسس بالفخر بإنجازات حد',a:'proud',o:['proud','embarrassed','unpleasant'],note:'proud = فخور'}
 ],
 order:[
  {t:['Mostafa','El-Sayed','was','born','in','Egypt','in','1933','.'],ar:'مصطفى السيد اتولد في مصر سنة ١٩٣٣.'},
  {t:['He','studied','at','Ain','Shams','University','in','Cairo','.'],ar:'هو درس في جامعة عين شمس في القاهرة.'},
  {t:['He','became','an','expert','in','chemistry','and','nanoscience','.'],ar:'بقى خبير في الكيمياء وعلوم النانو.'},
  {t:['He','received','many','major','awards','for','his','work','.'],ar:'هو أخد جوايز كبيرة كتير على شغله.'}
 ],
 match:[
  ['Mostafa El-Sayed was born','in Egypt in 1933.'],
  ['He studied at','Ain Shams University in Cairo.'],
  ['He became an expert in','chemistry and nanoscience.'],
  ['His work helps doctors','detect and treat some types of cancer.'],
  ['Egypt is proud of him','because he is a true hero of science.']
 ],
 grammar:{title:'أفعال القدرة (can / can\'t / able to)',sub:'بنقول نقدر نعمل إيه — can + الفعل من غير to، والنفي can\'t.',items:[
  {q:'A paramedic ____ help people in an emergency.',p:'(قدرة)',a:'can',o:['can','cans','to can'],h:'can + الفعل من غير to'},
  {q:'You ____ swim here. It is dangerous.',p:'(نفي)',a:'can\'t',o:['can\'t','can','don\'t can'],h:'النفي = can\'t'},
  {q:'She is ____ to fix the water pipe.',p:'(able)',a:'able',o:['able','can','could'],h:'is able to + الفعل'},
  {q:'A street cleaner ____ keep our community clean.',p:'(قدرة)',a:'can',o:['can','is able','cans'],h:'He/She + can'},
  {q:'I ____ speak three languages.',p:'(قدرة)',a:'can',o:['can','can to','am can'],h:'I can + الفعل'},
  {q:'He ____ come today. He is very busy.',p:'(نفي)',a:'can\'t',o:['can\'t','can','doesn\'t can'],h:'can\'t = مش قادر'}
 ]},
 bank:['was born','grew up','studied','became','discovered','award','hero','proud','scientist','university','expert','Egypt'],
 checkVocab:['born','studied','became','discovered','award','hero','proud','scientist','university','expert','egypt','community'],
 model:'Dr. Mostafa El-Sayed is a brilliant Egyptian scientist. He was born in Egypt in 1933 and loved learning from a young age. He studied at Ain Shams University in Cairo, then went to the United States to continue his research. He became a global expert in chemistry and nanoscience. His work with tiny gold particles helps doctors detect and treat some types of cancer. He received the U.S. National Medal of Science, so Egypt is very proud of him.',
 checks:[{id:'length',pts:25},{id:'vocab',pts:25},{id:'linking',pts:15},{id:'capitals',pts:20},{id:'endstop',pts:15}]
};
