/* مراجعات ونماذج العام - مشترك */
(function(){
window.RV={
 /* English labels for stage/grade/type names and fixed UI strings.
    File titles and sources stay Arabic (real file names). */
 EN:{"ابتدائي":"Primary","إعدادي":"Preparatory","ثانوي":"Secondary","بكالوريا":"Baccalaureate","عام":"General",
 "الصف الرابع الابتدائي":"4th Primary","الصف الخامس الابتدائي":"5th Primary","الصف السادس الابتدائي":"6th Primary",
 "الصف الأول الإعدادي":"1st Preparatory","الصف الثاني الإعدادي":"2nd Preparatory","الصف الثالث الإعدادي":"3rd Preparatory",
 "الصف الأول الثانوي":"1st Secondary","الصف الثاني الثانوي":"2nd Secondary","الصف الثالث الثانوي":"3rd Secondary",
 "١ بكالوريا":"Baccalaureate 1","٢ بكالوريا":"Baccalaureate 2","كل الصفوف":"All grades",
 "مراجعة":"Revision","نموذج امتحان":"Exam model","تقييمات":"Assessments",
 "تحميل":"Download","اطلب مفتاح الإجابة":"Request answer key",
 "تحميل باوربوينت (بالإجابات)":"Download PowerPoint (with answers)","اعرض في المتصفح":"View in browser",
 "تحميل الملف":"Download the file",
 "لسه مفيش ملفات هنا. بنحدّثها أول بأول.":"No files here yet. We update them regularly.",
 "مفيش نتائج مطابقة. جرّب كلمة تانية.":"No matching results. Try another word.",
 "مفيش نتائج مطابقة في المرحلة دي. جرّب كلمة تانية.":"No matching results in this stage. Try another word.",
 "مفيش ملف مفتوح. ارجع واختار ملف من القسم.":"No file is open. Go back and pick a file from the section.",
 "لو الملف مش ظاهر، جرّب تفتحه من زرار «تحميل» أو حدّث الصفحة.":"If the file does not show, try opening it with the “Download” button or refresh the page.",
 "اختار المرحلة الأول من صفحة المراجعات.":"Choose a stage first from the revisions page."},
 isEn:function(){try{return localStorage.getItem('mtp_lang')==='en'}catch(e){return false}},
 t:function(s){return (RV.isEn()&&RV.EN[s])?RV.EN[s]:s},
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
 teacherHref:function(it){
  var m={"الصف الأول الإعدادي":"1prep","الصف الثاني الإعدادي":"2prep","الصف الثالث الإعدادي":"3prep","الصف الأول الثانوي":"1sec","الصف الثاني الثانوي":"2sec","الصف الثالث الثانوي":"3sec","٢ بكالوريا":"bac2","الصف السادس الابتدائي":"primary","الصف الخامس الابتدائي":"primary","الصف الرابع الابتدائي":"primary"};
  var g=m[it.g]||"";
  return "../teachers/grade.html?from=ppt"+(g?"&g="+g:"")+"&t="+encodeURIComponent(it.t+(it.g?" - "+it.g:""));
 },
 keyHref:function(it){return "../skills/key.html?src="+encodeURIComponent("مراجعات ونماذج العام")+"&t="+encodeURIComponent(it.t+(it.g?" - "+it.g:""))},
 itemRow:function(it){
  var c=RV.el("div","it");
  c.appendChild(RV.el("div","itt",it.t));
  var meta=RV.el("div","itm");
  if(it.src)meta.appendChild(RV.el("span","chip",it.src));
  if(it.g)meta.appendChild(RV.el("span","chip g",RV.t(it.g)));
  if(it.ty)meta.appendChild(RV.el("span","chip ty",RV.t(it.ty)));
  c.appendChild(meta);
  var b=RV.el("div","btns"), dm=RV.demo()&&it.dm;
  if(it.f&&it.f!=="#"&&!dm){var a=RV.el("a",null,RV.t("تحميل"));a.href=it.f;a.target="_blank";a.rel="noopener";b.appendChild(a)}
  else b.appendChild(RV.el("span","dis",RV.t("تحميل")));
  if(it.ppt&&!dm){var pp=RV.el("a","ppt",RV.t("باوربوينت (للمدرسين — بكود)"));pp.href=RV.teacherHref(it);pp.rel="noopener";pp.style.background="#7a3fa0";b.appendChild(pp)}
  if(it.view&&!dm){var vw=RV.el("a","vw",RV.t("اعرض في المتصفح"));vw.href=it.ppt?RV.teacherHref(it):("show.html?f="+encodeURIComponent(it.view)+"&t="+encodeURIComponent(it.t+(it.g?" - "+it.g:"")));vw.style.background="#0b6ea8";b.appendChild(vw)}
  if(it.key){if(dm)b.appendChild(RV.el("span","dis",RV.t("اطلب مفتاح الإجابة")));
   else{var k=RV.el("a","k",RV.t("اطلب مفتاح الإجابة"));k.href=RV.keyHref(it);b.appendChild(k)}}
  c.appendChild(b);
  return c;
 },
 empty:function(txt){return RV.el("div","empty",RV.t(txt||"لسه مفيش ملفات هنا. بنحدّثها أول بأول."))},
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
