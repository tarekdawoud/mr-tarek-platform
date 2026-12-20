window.WT={
 g:'g9', grade:'تالتة إعدادي', back:'/grades/3prep/', unit:6, title:'Why do We Like Stories?', kind:'paragraph',
 minWords:100, maxWords:130,
 taskAr:'قصة قصيرة عن شخص طمّاع (حوالي ١١٠ كلمة).',
 taskEn:'Write a short story of 110 words about a greedy person.',
 tipsAr:'استخدم ٦ كلمات على الأقل من كلمات الوحدة، والكلام المنقول (said that / told) في جملتين على الأقل، وكلمات الترتيب (Once upon a time / One day / In the end)، وروابط (and / because / so / but).',
 fields:[],
 vocab:[
  {en:'wanting more money or food than you need',ar:'طمّاع وعايز أكتر من اللي محتاجه',a:'greedy',o:['greedy','aware','unfair'],note:'greedy = طمّاع'},
  {en:'a fight or a serious disagreement',ar:'صراع أو خلاف',a:'conflict',o:['conflict','solution','debate'],note:'conflict = صراع/خلاف'},
  {en:'understanding how another person feels',ar:'تعاطف وفهم مشاعر غيرك',a:'empathy',o:['empathy','conflict','emotional'],note:'empathy = تعاطف'},
  {en:'an exciting journey or experience',ar:'مغامرة',a:'adventure',o:['adventure','fiction','folk'],note:'adventure = مغامرة'},
  {en:'a story that is not true, made up by the writer',ar:'قصة خيالية مش حقيقية',a:'fiction',o:['fiction','adventure','imaginary'],note:'fiction = قصة خيالية'},
  {en:'not real, only in your mind',ar:'خيالي مش حقيقي',a:'imaginary',o:['imaginary','fiction','historical'],note:'imaginary = خيالي'},
  {en:'the answer to a problem',ar:'حل لمشكلة',a:'solution',o:['solution','conflict','beak'],note:'solution = حل'},
  {en:'knowing that something exists or is happening',ar:'واعي ومدرك',a:'aware',o:['aware','greedy','unfair'],note:'aware = واعٍ/مدرك'}
 ],
 order:[
  {t:['Once','upon','a','time,','there','was','a','man','named','Ali','.'],ar:'كان يا ما كان، كان فيه راجل اسمه علي.'},
  {t:['He','was','very','greedy','.'],ar:'كان طمّاع جدًا.'},
  {t:['One','day,','he','found','a','bag','full','of','gold','in','the','market','.'],ar:'في يوم، لقى شنطة مليانة دهب في السوق.'},
  {t:['In','the','end,','Ali','learned','that','greed','can','make','people','lose','everything','.'],ar:'في الآخر، علي اتعلم إن الطمع ممكن يخلي الناس تخسر كل حاجة.'}
 ],
 match:[
  ['Once upon a time, there was a man','named Ali.'],
  ['He always wanted more','money and food.'],
  ['One day, he found a bag','full of gold in the market.'],
  ['He wanted them too, so he put down the bag','to pick them up.'],
  ['In the end, Ali learned','that greed can make people lose everything.']
 ],
 grammar:{title:'الكلام المنقول',sub:'said that + الماضي — و told + مفعول + that.',items:[
  {q:'Samir told me that he ____ a smart phone the day before.',p:'(buy)',a:'had bought',o:['had bought','bought','has bought'],h:'الماضي التام: had + التصريف الثالث'},
  {q:'Ahmed said that he ____ a new laptop the following month.',p:'(will buy)',a:'would buy',o:['would buy','will buy','buys'],h:'will ← would'},
  {q:'Soha said that she ____ a letter to her friend that day.',p:'(be writing)',a:'was writing',o:['was writing','is writing','writes'],h:'am/is + ing ← was + ing'},
  {q:'He said that he ____ fish.',p:'(like)',a:'liked',o:['liked','likes','like'],h:'المضارع ← الماضي'},
  {q:'The tourist said that he ____ never been to a desert before.',p:'(have)',a:'had',o:['had','has','have'],h:'have ← had'},
  {q:'The nurse ____ the patient to see a doctor.',p:'(advise)',a:'advised',o:['advised','advises','advise'],h:'said to ← advised + to + المصدر'}
 ]},
 bank:['greedy','conflict','empathy','adventure','fiction','imaginary','solution','aware','gold','river','market','lesson'],
 checkVocab:['greedy','conflict','empathy','adventure','fiction','imaginary','solution','aware','gold','river','market','lesson','greed','story','kind','brave','honest','friend','sad','happy'],
 model:'A short story of a greedy person\n\nOnce upon a time, there was a man named Ali. He was very greedy. He always wanted more money and food. One day, he found a bag full of gold in the market. Instead of taking only what he needed, he took all the gold and ran home happily. On the way, he saw some silver coins on the ground. He wanted them too, so he put down the bag to pick them up. But the heavy bag fell into the river. Ali lost all the gold because of his greed. He became very sad. In the end, Ali learned that greed can make people lose everything.',
 checks:[{id:'length',pts:25},{id:'vocab',pts:25},{id:'linking',pts:20},{id:'capitals',pts:15},{id:'endstop',pts:15}]
};
