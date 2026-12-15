/* مراجعات ونماذج العام - مشترك */
(function(){
window.RV={
 stages:[
  {s:"ابتدائي",grades:["الصف الرابع الابتدائي","الصف الخامس الابتدائي","الصف السادس الابتدائي"]},
  {s:"إعدادي",grades:["الصف الأول الإعدادي","الصف الثاني الإعدادي","الصف الثالث الإعدادي"]},
  {s:"ثانوي",grades:["الصف الأول الثانوي","الصف الثاني الثانوي","الصف الثالث الثانوي"]},
  {s:"بكالوريا",grades:["١ بكالوريا","٢ بكالوريا"]},
  {s:"عام",grades:["كل الصفوف"]}
 ],
 types:["مراجعة","نموذج امتحان","تقييمات"],
 norm:function(s){return (s==null?"":""+s).toLowerCase()
   .replace(/[\u064B-\u0652\u0670\u0640]/g,"")
   .replace(/[\u0623\u0625\u0622\u0671]/g,"\u0627")
   .replace(/\u0649/g,"\u064A").replace(/\u0629/g,"\u0647")
   .replace(/\u0624/g,"\u0648").replace(/\u0626/g,"\u064A")
   .replace(/\s+/g," ").trim()},
 qp:function(k){var m=new RegExp("[?&]"+k+"=([^&]*)").exec(location.search);return m?decodeURIComponent(m[1].replace(/\+/g," ")):""},
 demo:function(){return /(^|[?&])demo=1(&|$)/.test(location.search)},
 items:function(){var a=(window.RV_ITEMS||[]).slice();if(window.RV_DEMO&&RV.demo())a=a.concat(window.RV_DEMO);return a},
 el:function(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e},
 keyHref:function(it){return "../skills/key.html?src="+encodeURIComponent("مراجعات ونماذج العام")+"&t="+encodeURIComponent(it.t+(it.g?" - "+it.g:""))},
 itemRow:function(it){
  var c=RV.el("div","it");
  c.appendChild(RV.el("div","itt",it.t));
  var meta=RV.el("div","itm");
  if(it.src)meta.appendChild(RV.el("span","chip",it.src));
  if(it.g)meta.appendChild(RV.el("span","chip g",it.g));
  if(it.ty)meta.appendChild(RV.el("span","chip ty",it.ty));
  c.appendChild(meta);
  var b=RV.el("div","btns"), dm=RV.demo()&&it.dm;
  if(it.f&&it.f!=="#"&&!dm){var a=RV.el("a",null,"تحميل");a.href=it.f;a.target="_blank";a.rel="noopener";b.appendChild(a)}
  else b.appendChild(RV.el("span","dis","تحميل"));
  if(it.ppt&&!dm){var pp=RV.el("a","ppt","تحميل باوربوينت (بالإجابات)");pp.href=it.ppt;pp.target="_blank";pp.rel="noopener";pp.style.background="#7a3fa0";b.appendChild(pp)}
  if(it.view&&!dm){var vw=RV.el("a","vw","اعرض في المتصفح");vw.href="show.html?f="+encodeURIComponent(it.view)+"&t="+encodeURIComponent(it.t+(it.g?" - "+it.g:""));vw.style.background="#0b6ea8";b.appendChild(vw)}
  if(it.key){if(dm)b.appendChild(RV.el("span","dis","اطلب مفتاح الإجابة"));
   else{var k=RV.el("a","k","اطلب مفتاح الإجابة");k.href=RV.keyHref(it);b.appendChild(k)}}
  c.appendChild(b);
  return c;
 },
 empty:function(txt){return RV.el("div","empty",txt||"لسه مفيش ملفات هنا. بنحدّثها أول بأول.")},
 DEMO:[
  {st:"ابتدائي",g:"الصف السادس الابتدائي",ty:"مراجعة",t:"مراجعة معاصر - الترم الأول",src:"معاصر",f:"#",key:0,dm:1},
  {st:"إعدادي",g:"الصف الثالث الإعدادي",ty:"مراجعة",t:"مراجعة أضواء - الترم الأول",src:"أضواء",f:"#",key:1,dm:1},
  {st:"إعدادي",g:"الصف الثالث الإعدادي",ty:"نموذج امتحان",t:"نموذج امتحان معاصر - الترم الأول",src:"معاصر",f:"#",key:1,dm:1},
  {st:"إعدادي",g:"الصف الثاني الإعدادي",ty:"تقييمات",t:"تقييمات الأسبوع الأول والثاني",src:"أسباير",f:"#",key:0,dm:1},
  {st:"ثانوي",g:"الصف الأول الثانوي",ty:"مراجعة",t:"مراجعة عمالقة - الوحدات ١-٣",src:"عمالقة",f:"#",key:1,dm:1},
  {st:"ثانوي",g:"الصف الثالث الثانوي",ty:"نموذج امتحان",t:"نموذج امتحان أضواء الاسترشادي",src:"أضواء",f:"#",key:1,dm:1},
  {st:"بكالوريا",g:"٢ بكالوريا",ty:"نموذج امتحان",t:"نموذج امتحان بكالوريا - الترم الأول",src:"أسباير",f:"#",key:1,dm:1}
 ]
};
window.RV_DEMO=RV.DEMO;
})();
