window.WT={
 g:'g8', grade:'تانية إعدادي', back:'/grades/2prep/', unit:5, title:'Around the World', kind:'paragraph',
 minWords:90, maxWords:120,
 taskAr:'فقرة عن زيارتك للمتحف المصري الكبير (١٠٠ كلمة).',
 taskEn:'Write a text of 100 words on "Your visit to the Grand Egyptian Museum".',
 tipsAr:'استخدم ٦ كلمات على الأقل من كلمات الوحدة، والمقارنة والتفضيل (أكبر من / الأكبر — er/than, more, the most) في جملتين على الأقل، وروابط (and / because / so).',
 fields:[],
 vocab:[
  {en:'a famous place or building that people know well',ar:'مَعلم أو مكان بارز مشهور',a:'landmark',o:['landmark','ceremony','traditions'],note:'landmark = مَعلم / مكان بارز'},
  {en:'the customs and ways of life that people follow',ar:'تقاليد وعادات الناس',a:'traditions',o:['traditions','culture','customs'],note:'traditions = تقاليد'},
  {en:'the way of life, food, and customs of a group of people',ar:'ثقافة شعب — أكلهم وعاداتهم وطريقة حياتهم',a:'culture',o:['culture','traditions','continent'],note:'culture = ثقافة'},
  {en:'something you will never forget',ar:'حاجة عمرك ما هتنساها',a:'unforgettable',o:['unforgettable','impressive','organized'],note:'unforgettable = لا يُنسى'},
  {en:'making you feel great respect and admiration',ar:'مبهر ورائع',a:'impressive',o:['impressive','unforgettable','curious'],note:'impressive = مبهر / رائع'},
  {en:'a special event with traditional actions, like a wedding',ar:'احتفال أو مراسم — زي حفل زفاف',a:'ceremony',o:['ceremony','festival','landmark'],note:'ceremony = احتفال / مراسم'},
  {en:'one of the very large areas of land on Earth',ar:'قارة — مساحة أرض كبيرة جدًا',a:'continent',o:['continent','capital','culture'],note:'continent = قارة'},
  {en:'a long trip from one place to another',ar:'رحلة طويلة من مكان لمكان',a:'journey',o:['journey','experience','festival'],note:'journey = رحلة'}
 ],
 order:[
  {t:['Last','week,','I','visited','the','Grand','Egyptian','Museum','.'],ar:'الأسبوع اللي فات، زرت المتحف المصري الكبير.'},
  {t:['The','museum','is','clean','and','well','organized','.'],ar:'المتحف نضيف ومنظم كويس.'},
  {t:['I','saw','many','amazing','things','from','ancient','Egypt','.'],ar:'شفت حاجات مذهلة كتير من مصر القديمة.'},
  {t:['I','hope','to','go','there','again','and','learn','more','about','our','great','history','.'],ar:'أتمنى أروح هناك تاني وأتعلم أكتر عن تاريخنا العظيم.'}
 ],
 match:[
  ['Last week, I visited','the Grand Egyptian Museum in Egypt.'],
  ['I saw many amazing things','from ancient Egypt.'],
  ['There were statues, mummies, and old tools','used by kings and queens.'],
  ['The museum is clean and well organized,','and the guides were very kind and helpful.'],
  ['My favorite part was seeing the treasures','of King Tutankhamun.']
 ],
 grammar:{title:'المقارنة والتفضيل',sub:'المقارنة بين اتنين: er + than / more + صفة + than — والتفضيل: the + est / the most.',items:[
  {q:'Celin had the ____ garden in the neighborhood.',p:'(small)',a:'smallest',o:['smallest','smaller','small'],h:'the + صفة + est (تفضيل)'},
  {q:'Laila is ____ than Farida.',p:'(tall)',a:'taller',o:['taller','tallest','tall'],h:'صفة قصيرة + er + than'},
  {q:'Gold is ____ expensive than silver.',p:'(more)',a:'more',o:['more','most','much'],h:'more + صفة طويلة + than'},
  {q:'My house is ____ than your house.',p:'(big)',a:'bigger',o:['bigger','biggest','big'],h:'big → bigger (نضاعف الحرف الأخير)'},
  {q:'By summer, her garden was the ____ beautiful in the neighborhood.',p:'(most)',a:'most',o:['most','more','much'],h:'the most + صفة طويلة (تفضيل)'},
  {q:'The cheetah is the ____ animal.',p:'(fast)',a:'fastest',o:['fastest','faster','fast'],h:'the + fast + est'}
 ]},
 bank:['landmark','traditions','culture','unforgettable','impressive','ceremony','continent','journey','explore','festival','experience','capital'],
 checkVocab:['landmark','traditions','culture','unforgettable','impressive','ceremony','continent','journey','explore','festival','experience','capital','blogger','customs','market','respectful','rich','museum','ancient','treasure','guide','history','amazing','beautiful','old','clean','kind','helpful','happy','excited','great','learn','visit','week','Egypt','long','ago','big','organized','statue'],
 model:'My visit to the Grand Egyptian Museum\n\nLast week, I visited the Grand Egyptian Museum in Egypt. It is a very big and beautiful place. I saw many amazing things from ancient Egypt. There were statues, mummies, and old tools used by kings and queens. I learned a lot about history and how people lived long ago. The museum is clean and well organized, and the guides were very kind and helpful. My favorite part was seeing the treasures of King Tutankhamun. I felt happy and excited during my visit. I hope to go there again and learn more about our great history.',
 checks:[{id:'length',pts:20},{id:'vocab',pts:20},{id:'present',pts:20},{id:'linking',pts:15},{id:'capitals',pts:15},{id:'endstop',pts:10}]
};
