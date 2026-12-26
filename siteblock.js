/* Блок 12 «Сайт»: рисует по window.SITE (файл site.js, его обновляет утренний запуск).
   days: [дата, посещения, чтение, действия, из них связались]; считаются люди, не нажатия.
   Нет данных или чтение не удалось: показывает последние цифры с их временем. */
window.SITE_DRAW=function(){
var S=window.SITE,box=document.getElementById("siteBlock");if(!box)return;
function $(s){return box.querySelector(s)}
function esc(t){return String(t).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
var WD=["вс","пн","вт","ср","чт","пт","сб"];
function dd(s){return +s.slice(8)+"."+s.slice(5,7)}
function addDays(s,k){return new Date(Date.parse(s+"T00:00:00Z")+k*864e5).toISOString().slice(0,10)}
if(!S||!S.days){$("#siteDays").innerHTML='<p class="note0">Данных по сайту ещё нет.</p>';$("#siteKey").innerHTML="";$("#siteSrc").innerHTML="";$("#siteClk").textContent="";$("#siteOpen").textContent="";return}
if(!window.__siteRs){window.__siteRs=1;var tm0;addEventListener("resize",function(){clearTimeout(tm0);tm0=setTimeout(function(){window.SITE_DRAW&&window.SITE_DRAW()},150)})}
var last=S.asOf.slice(0,10),tm=(S.asOfLabel.split("· ")[1]||"");
var M={};S.days.forEach(function(x){M[x[0]]=[x[1]||0,x[2]||0,x[3]||0,x[4]||0]});
var vf=S.visitsFrom||"9999-12-31",narrow=innerWidth<700;
/* график: три столбца рядом на каждый день, подписи прямо у столбцов; нули не рисуем */
var cnt=narrow?7:14,from=addDays(last,-(cnt-1));if(from<S.start&&!narrow){from=S.start}
var n=Math.round((Date.parse(last)-Date.parse(from))/864e5)+1;if(n<7){from=addDays(last,-6);n=7}
var mx=1,i,g="",H=250;
for(i=0;i<n;i++){var m=M[addDays(from,i)]||[0,0,0,0];mx=Math.max(mx,m[0],m[1])}
function bar(cls,val){if(!val)return '<div class="bw"></div>';var h=Math.max(4,val/mx*(H-22));return '<div class="bw"><i class="'+cls+'" style="height:'+h+'px"><em>'+val+'</em></i></div>'}
for(i=0;i<n;i++){var d=addDays(from,i),has=d>=S.start,v=M[d]||[0,0,0,0],tdy=d===last,hv=d>=vf,wd=WD[new Date(d+"T00:00:00Z").getUTCDay()];
 g+='<div class="sd'+(has?'':' no')+(tdy?' tdy':'')+'" data-d="'+d+'" data-v="'+v.join(",")+'" data-h="'+(hv?1:0)+'"><div class="sb" style="height:'+H+'px">'+(has?(hv?bar("o",v[0]):'<div class="bw"></div>')+bar("m",v[1])+bar("a",v[2]):'')+'</div><span>'+dd(d)+'</span><small>'+(tdy?'до '+tm:wd)+'</small></div>'}
$("#siteDays").innerHTML=g;$("#siteDays").style.gridTemplateColumns="repeat("+n+",1fr)";
/* легенда одной строкой и итоги с начала счёта */
var tot=[0,0,0,0],vt=0;S.days.forEach(function(x){tot[1]+=x[2]||0;tot[2]+=x[3]||0;tot[3]+=x[4]||0;if(x[0]>=vf)vt+=x[1]||0});
var vok=vf<=last;
function k(c,t,d){return '<span><i class="'+c+'"></i><b>'+t+'</b> '+d+'</span>'}
$("#siteKey").innerHTML=(vok?k("o","Посещения","открыл сайт и немного полистал"):"")+k("m","Чтение","десять секунд и четверть страницы")+k("a","Действия","нажал на любую ссылку или кнопку на сайте")+
 '<em>С '+dd(S.start)+': '+(vok?"посещений "+vt+", ":"")+"чтение "+tot[1]+", действий "+tot[2]+(tot[3]?", из них связались "+tot[3]:"")+'</em>';
/* откуда пришли читавшие */
var src=(S.sources||[]).filter(function(x){return x[1]>0}).sort(function(a,b){return b[1]-a[1]}),tt=0;src.forEach(function(x){tt+=x[1]});var sm=Math.max.apply(null,src.map(function(x){return x[1]}).concat([1]));
$("#siteSrc").innerHTML='<p class="sh">Откуда пришли те, кто читал</p><div class="bars">'+src.map(function(x,j){return '<div class="br"><span>'+esc(x[0])+'</span><div><i style="width:'+(x[1]/sm*100)+'%;background:'+(j===0?"var(--ink)":"var(--drop)")+'"></i></div><b>'+x[1]+'</b><small>'+(tt?Math.round(x[1]/tt*100)+"%":"")+'</small></div>'}).join("")+'</div>';
var p=S.people||S.clicks||{};$("#siteClk").innerHTML='Из действий связались: Почта <b>'+(p.email||0)+'</b> · Telegram <b>'+(p.telegram||0)+'</b> · LinkedIn <b>'+(p.linkedin||0)+'</b>';
$("#siteOpen").innerHTML=S.opens!=null?'Все открытия страницы, включая роботов: <b>'+S.opens+'</b>':"";
$("#siteCap").textContent="Люди по дням на трёх уровнях."+(S.visitsFrom&&S.visitsFrom>last?" Посещения считаются с "+dd(S.visitsFrom)+".":"");
$("#siteUpd").textContent="Источник: Umami, данные на "+S.asOfLabel+(S.stale?" · последнее чтение не удалось":"")+(S.demo?" · ПРОБНЫЕ ДАННЫЕ":"");
var tip=document.getElementById("tip"),dz=$("#siteDays");
dz.onmousemove=function(e){var q=e.target.closest(".sd");if(!q||q.classList.contains("no")){tip.style.display="none";return}var v=q.dataset.v.split(","),hv=q.dataset.h==="1";tip.innerHTML='<b>'+dd(q.dataset.d)+(q.classList.contains("tdy")?", до "+tm:"")+'</b><span>'+(hv?'Посещения '+v[0]+' · ':'')+'Чтение '+v[1]+' · Действия '+v[2]+(+v[3]?' (связались '+v[3]+')':'')+'</span>';tip.style.display="block";var x=e.clientX+14,y=e.clientY+14;if(x+tip.offsetWidth>innerWidth-8)x=e.clientX-tip.offsetWidth-14;tip.style.left=x+"px";tip.style.top=y+"px"};
dz.onmouseleave=function(){tip.style.display="none"};
};
