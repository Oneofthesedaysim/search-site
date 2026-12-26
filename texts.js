/* 22.12: выводы пишутся по данным один раз в день, после основного прогона (window.DASH_TXT из insights.js).
   Они заменяют расчётные тексты в основном виде каждого раздела. Во вкладках и фильтрах остаются расчётные тексты. */
(function(){
var T=window.DASH_TXT&&window.DASH_TXT.t;if(!T)return;
var DEF={
 h2:function(){return typeof cut==="undefined"||cut===0},l2:function(){return typeof cut==="undefined"||cut===0},
 h3:function(){return !(typeof mview!=="undefined"&&mview)&&(typeof m1mode==="undefined"||m1mode===1)},
 m3lede:function(){return !(typeof mview!=="undefined"&&mview)&&(typeof m1mode==="undefined"||m1mode===1)},
 h9:function(){return typeof stSrc==="undefined"||stSrc==="Все"},l9:function(){return typeof stSrc==="undefined"||stSrc==="Все"}
};
var MAP={l3:"m3lede"};
var desc=Object.getOwnPropertyDescriptor(Node.prototype,"textContent");
function lock(){
 Object.keys(T).forEach(function(k){
  var id=MAP[k]||k,el=document.getElementById(id);if(!el||el.__txt)return;el.__txt=1;
  var ok=DEF[id]||function(){return true};
  Object.defineProperty(el,"textContent",{configurable:true,get:function(){return desc.get.call(this)},set:function(v){desc.set.call(this,ok()?T[k]:v)}});
  if(ok())desc.set.call(el,T[k]);
 });
 var m=document.getElementById("mastMeta");if(m&&window.DASH_TXT.label)m.textContent=window.DASH_TXT.label;
}
lock();
var rr=window.JOURNAL_RERENDER;
if(rr)window.JOURNAL_RERENDER=function(){rr.apply(this,arguments);lock()};
document.fonts&&document.fonts.ready.then(function(){setTimeout(lock,0)});
})();
