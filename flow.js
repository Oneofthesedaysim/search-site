(function(){
var PC={"HeadHunter":"#b23443","Telegram":"#4093bf","LinkedIn":"#386594","Хабр Карьера":"var(--n-purple)","remote-job.ru":"var(--n-green)","Quick Offer":"var(--n-orange)","Wantapply":"var(--n-pink)","Arc.dev":"var(--n-yellow)"};
function pcol(n){return PC[n]||"var(--n-gray)";}
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;");}
function fmt(s){var p=s.split("-");return p[2]+"."+p[1];}
function p2(n){return (n<10?"0":"")+n;}
function pct(a,b){return b?Math.round(a/b*100)+"%":"—";}
function topSources(O){var a=(O||[]).slice().sort(function(x,y){return (x[0]==="Остальные")-(y[0]==="Остальные")||y[1]-x[1]||y[2]-x[2];});if(a.length<=6)return a;
  var sf=0,sa=0,ss=0,sn=0,sx=0,sp=0,K=5;var r5=a.slice(5).reduce(function(t,o){return t+o[1];},0);if(r5>a[4][1])K=6;a.slice(K).forEach(function(o){sp+=o[5]||0;sf+=o[1];sa+=o[2];sx+=o[4]||0;if(o[3]!=null&&o[2]){ss+=o[3]*o[2];sn+=o[2];}});
  return a.slice(0,K).concat([["Остальные",sf,sa,sn?Math.round(ss/sn*10)/10:null,sx,sp]]);}
function flowSVG(D,W){
var APPS=D.apps||[],found=0,src=[];
topSources(D.origins).forEach(function(o){found+=o[1];src.push([o[0],o[1],pcol(o[0])]);});
if(!found)return '<p class="sub" style="margin:0">Вакансий пока нет.</p>';
/* этапы отклика по порядку; отказ остаётся на этапе, где его получили */
var STG=["Отправлено","Просмотрено","Ответ HR","Скрининг HR","Собеседование с руководителем","Оффер"],SC=["var(--n-blue)","var(--n-purple)","var(--n-pink)","var(--n-yellow)","var(--n-orange)","var(--n-red)"];
var LVL={"Отправлено":0,"Без ответа":0,"Просмотрено":1,"Ответ HR":2,"Скрининг HR":3,"Собеседование с руководителем":4,"Собеседование":4,"Оффер":5};
var NOREPLY=5,reach=[0,0,0,0,0,0],rej=[0,0,0,0,0,0],mrej=[0,0,0,0,0,0],wt=[0,0,0,0,0,0],nl=[0,0,0,0,0,0],na=0,applied=0,mimo=0,wait=0,snyata=0;
var SNT=/^(Отправлено|Без ответа|Просмотрено|Ответ HR|Скрининг HR|Собеседование|Собеседование с руководителем|Оффер|Отказ)$/,WKD=(D.wkapps||[]),nS=APPS.filter(function(a){return SNT.test(a[1]);}).length,wki=0,nowT=Date.now();
APPS.forEach(function(a){var st=a[1],ok=a[3]!==0,l,dt=null;if(SNT.test(st)){dt=a[4]||(WKD.length===nS&&WKD[wki]?WKD[wki][0]:null);wki++;}
  if(st==="Мимо"&&a[5]!=null){l=a[5];mrej[l]++;applied++;for(var i=0;i<=l;i++)reach[i]++;return;} /* 24.12: «Мимо» с откликом остаётся в воронке на достигнутом этапе, ветка идёт в «Мимо» (он вышел сам), «Отказ» только отказы компаний */
  if(st==="Отказ"){l=LVL[a[2]];if(l==null)l=1;rej[l]++;}
  else if(LVL[st]!=null){l=LVL[st];var old=l<=1,sd=a[6],quiet=l>=2&&l<=4&&sd&&(nowT-Date.parse(String(sd).slice(0,10)))/864e5>=NOREPLY;if(old){na++;nl[l]++;}else if(quiet)nl[l]++;else wt[l]++;}
  else{if(ok){if(st==="Мимо")mimo++;else if(st==="Вакансия снята")snyata++;else wait++;}return;}
  applied++;for(var i=0;i<=l;i++)reach[i]++;});
var sel=applied+mimo+wait+snyata,out=Math.max(0,found-sel);window.__FLOWNUM={src:src,found:found,sel:sel,out:out,applied:applied,mimo:mimo,wait:wait,snyata:snyata,reach:reach.slice(),rej:rej.slice(),mrej:mrej.slice(),nl:nl.slice(),wt:wt.slice()};
var V=W<960,fs=V?12:13,NT=V?8:12,o="",nodes=[],links=[];
function f(v){return Math.round(v*10)/10;}
function N(name,val,color,col,prev){var n={name:name,val:val,color:color,col:col,prev:prev};nodes.push(n);return n;}
function L(a,b,color){if(b.val>0)links.push({a:a,b:b,v:b.val,color:color||b.color});}
function text(x,y,str,anchor,mut,size,bold){return '<text class="halo" x="'+f(x)+'" y="'+f(y)+'" text-anchor="'+anchor+'" font-size="'+(size||fs)+'"'+(bold?' font-weight="600"':'')+(mut?' style="fill:var(--mut)"':'')+'>'+str+'</text>';}
function rect(x,y,w,h,color,faint,tip){return '<rect x="'+f(x)+'" y="'+f(y)+'" width="'+f(w)+'" height="'+f(h)+'" rx="4" style="fill:'+color+'"'+(faint?' opacity=".35"':'')+'><title>'+esc(tip)+'</title></rect>';}
function band(d,color,tip){return '<path d="'+d+'" style="fill:'+color+'" fill-opacity=".8"><title>'+esc(tip)+'</title></path>';}
function num(v){return '<tspan font-weight="700">'+v+'</tspan>';}
/* перелив ленты: у концов цвет соседнего разделителя, в середине собственный */
var gn=0,gd="";
function grad(x1,y1,x2,y2,a,own,b){if(a===own&&b===own)return own;var id="fg"+(++gn);
  gd+='<linearGradient id="'+id+'" gradientUnits="userSpaceOnUse" x1="'+f(x1)+'" y1="'+f(y1)+'" x2="'+f(x2)+'" y2="'+f(y2)+'">'+[[0,a],[.4,own],[.6,own],[1,b]].map(function(q){return '<stop offset="'+q[0]+'" style="stop-color:'+q[1]+'"/>';}).join("")+'</linearGradient>';
  return 'url(#'+id+')';}
function stroke(d,w,color,tip){return '<path d="'+d+'" fill="none" style="stroke:'+color+'" stroke-width="'+f(Math.max(1,w))+'" stroke-opacity=".8"><title>'+esc(tip)+'</title></path>';}

/* ---- 1. отбор: толщина строго по числу ---- */
var S=src.filter(function(x){return x[1]>0;}).map(function(x){return N(x[0],x[1],x[2],0);});
var F=N("Найдено ИИ",found,"var(--n-gray)",1),O=N("Отобрано ИИ",sel,"var(--n-green)",2,found),X=N("Отсеяно ИИ",out,"var(--drop)",2,found),
 P=N("Отправлено",applied,"var(--n-blue)",3,sel),M=N("Мимо",mimo,"var(--drop)",3,sel),Q=N(V?"Ждут":"Ждут решения",wait,"var(--n-green)",3,sel),R=N("Вакансия снята",snyata,"var(--n-gray)",3,sel);
S.forEach(function(n){links.push({a:n,b:F,v:n.val,color:n.color});});
L(F,O);L(F,X);L(O,P);L(O,M);L(O,Q);L(O,R);
var K,H1,cpos,sg=V?4:16,GAPL=V?46:0,x=0;
function th(n){return n.val?Math.max(2,n.val*K):0;}
/* сетка страницы может задать колонки извне; форма лент не меняется */
var FL=(!V&&window.FLOWLAYOUT)?window.FLOWLAYOUT(W):null;
var lm=FL?FL.lm:112,S1=FL?FL.S1:(W-lm-172)/5;
if(!V){
  K=(300-(S.length-1)*sg)/found;cpos=FL?FL.cpos:[lm,lm+S1*2,lm+S1*4,lm+S1*5];
  var top=34;x=top;S.forEach(function(n){n.x=x;x+=th(n)+sg;});
  F.x=O.x=P.x=top;Q.x=P.x+th(P)+30;M.x=Q.x+th(Q)+30;R.x=M.x+th(M)+30;X.x=R.x+th(R)+36;
  H1=Math.max(x,X.x+th(X),M.x+th(M))+12;
}else{
  K=(W-4-(S.length-1)*sg)/found;cpos=[2,88,244,396];
  x=2;S.forEach(function(n){n.x=x;x+=th(n)+sg;});
  var ln=function(i){return 2+i*(W-4)/4;};
  F.x=O.x=P.x=ln(0);Q.x=ln(1);M.x=ln(2);R.x=ln(3);X.lx=ln(2);X.x=W-2-th(X);
  H1=396+NT+40;
}
var oo=new Map(),ii=new Map();
links.forEach(function(l){(oo.get(l.a)||oo.set(l.a,[]).get(l.a)).push(l);(ii.get(l.b)||ii.set(l.b,[]).get(l.b)).push(l);});
oo.forEach(function(ls,n){ls.sort(function(p,q){return p.b.x-q.b.x;});var y=n.x;ls.forEach(function(l){l.s=n.col===0?th(n):l.v*K;l.y0=y;y+=l.s;});});
ii.forEach(function(ls,n){ls.sort(function(p,q){return p.a.x-q.a.x;});var y=n.x;ls.forEach(function(l){l.t=n===F?l.v*K:th(n);l.y1=y;y+=l.t;});});
function pt(c,x){return V?f(x)+","+f(c):f(c)+","+f(x);}
links.forEach(function(l){var c0=cpos[l.a.col]+NT+(l.a.col?GAPL:0),c1=cpos[l.b.col],m=(c0+c1)/2,p0=l.y0+l.s/2,p1=l.y1+l.t/2;
  var tip=l.a.name+' → '+l.b.name+': '+l.v,col=grad(V?0:c0,V?c0:0,V?0:c1,V?c1:0,l.a.color,l.color,l.b.color);
  /* на телефоне очень широкую ленту рисуем заливкой: линия такой толщины ломается на изгибе */
  if(V&&l.s>60)o+=band('M'+pt(c0,l.y0)+' C'+pt(m,l.y0)+' '+pt(m,l.y1)+' '+pt(c1,l.y1)+' L'+pt(c1,l.y1+l.t)+' C'+pt(m,l.y1+l.t)+' '+pt(m,l.y0+l.s)+' '+pt(c0,l.y0+l.s)+'Z',col,tip);
  else o+=stroke('M'+pt(c0,p0)+' C'+pt(m,p0)+' '+pt(m,p1)+' '+pt(c1,p1),l.s,col,tip);});
nodes.forEach(function(n){
  var c=cpos[n.col],h=Math.max(2.5,th(n)),tip=n.name+": "+n.val+(n.prev?" · "+pct(n.val,n.prev):"")+(n===X?" (по стопам и без оценки)":"");
  o+=V?rect(n.x,c,h,NT,n.color,!n.val,tip):rect(c,n.x,NT,h,n.color,!n.val,tip);
  var pc=n.prev&&n.val?'<tspan class="m"> · '+pct(n.val,n.prev)+'</tspan>':'',nm=esc(n.name);
  if(n.col===0){if(!V)o+=text(c-8,n.x+h/2+4.5,nm+' '+num(n.val),"end");return;}
  if(!V){o+=text(c,n.x-8,nm+' '+num(n.val)+pc,"start");return;}
  var tx=n.lx!=null?n.lx:n.x;
  o+=text(tx,c+NT+15,nm,"start")+text(tx,c+NT+30,num(n.val)+pc,"start");
  if(oo.get(n))o+=rect(n.x,c+GAPL,h,NT,n.color,false,tip);
});

/* пунктир от «Отправлено» ко второму графику */
var ty=H1+22,dash=function(d){return '<path class="conn" d="'+d+'" fill="none" style="stroke:var(--mut)" stroke-width="1.5" stroke-dasharray="4 4"/>';};
/* 20.12: пунктир доходит до левого края графиков и упирается стрелкой вниз в «Отправлено» второго графика; подписи нет */
if(!V){var py=P.x+Math.max(2.5,th(P))/2,xr=W-4,ax=lm+NT/2,tip=ty+66-28;
  o+=dash('M'+f(cpos[3]+NT+4)+','+f(py)+' L'+f(xr)+','+f(py)+' L'+f(xr)+','+f(ty-5)+' L'+f(ax)+','+f(ty-5)+' L'+f(ax)+','+f(tip-8))+'<path class="conn-a" d="M'+f(ax)+','+f(tip)+' l-5,-9 h10 z" style="fill:var(--mut)"/>';
}else{var tipV=ty+44-6;o+=dash('M6,'+f(396+NT+38)+' L6,'+f(tipV-8))+'<path class="conn-a" d="M6,'+f(tipV)+' l-5,-9 h10 z" style="fill:var(--mut)"/>';}

/* ---- 2. отклики крупно ---- */
var u=Math.min(V?9:10,(V?110:150)/Math.max(1,applied));
function wd(v){return v?Math.max(1.5,v*u):0;}
function drops(i){var a=[];if(rej[i])a.push(["Отказ",rej[i],"var(--drop)"]);if(mrej[i])a.push(["Мимо",mrej[i],"var(--drop)"]);if(i<=1&&nl[i])a.push([i===0?"Не просмотрено":"Без ответа",nl[i],"var(--drop)"]);if(i>=2&&nl[i])/* 24.12: на экране везде «Без ответа»; в имени узла после этапа 2 стоят невидимые U+200B (по одному на этап после второго), чтобы подсветка и фильтр различали узлы разных этапов */a.push(["Без ответа"+"\u200b".repeat(i-1),nl[i],"var(--drop)",NOREPLY+"+ дн. после этапа «"+STG[i]+"» без движения"]);return a;}
function stageLabel(i){return esc(STG[i])+' '+num(reach[i])+(reach[i]?'<tspan class="m"> · '+pct(reach[i],i?reach[i-1]:sel)+'</tspan>':'');}
var H;
if(!V){
  var top2=ty+66,sw=S1,x2=function(i){return FL&&FL.x2?FL.x2[i]:lm+i*sw;},bottom=top2+wd(reach[0]);
  for(var i=0;i<6;i++){
    var sx=x2(i),h=wd(reach[i]),cur=top2;
    o+=rect(sx,top2,NT,reach[i]?h:3,SC[i],!reach[i],STG[i]+": "+reach[i]);
    o+=text(sx,top2-9,stageLabel(i),"start",!reach[i]);
    if(i<5&&reach[i+1]){var w=wd(reach[i+1]);
      o+=stroke('M'+f(sx+NT)+','+f(top2+w/2)+' L'+f(x2(i+1))+','+f(top2+w/2),w,grad(sx+NT,0,x2(i+1),0,SC[i],SC[i+1],SC[i+1]),STG[i]+' → '+STG[i+1]+': '+reach[i+1]);cur+=w;}
    var y=cur+22;
    drops(i).forEach(function(d){var w=wd(d[1]),a0=sx+NT,a1=i<5?x2(i+1):sx+sw*.45,m=(a0+a1)/2,p0=cur+w/2,p1=y+w/2;
      o+=stroke('M'+f(a0)+','+f(p0)+' C'+f(m)+','+f(p0)+' '+f(m)+','+f(p1)+' '+f(a1)+','+f(p1),w,grad(a0,0,a1,0,SC[i],d[2],d[2]),STG[i]+' → '+d[0]+': '+d[1]);
      o+=rect(a1,y,NT,w,d[2],false,d[0]+": "+d[1]+(d[3]?" · "+d[3]:""))+text(a1+NT+7,y+w/2+4.5,esc(d[0])+' '+num(d[1]),"start");
      cur+=w;bottom=Math.max(bottom,y+Math.max(w,16));y+=Math.max(w,16)+10;});
  }
  H=bottom+10;
}else{
  var y=ty+44,xb=Math.round(W*.52);
  for(var i=0;i<6;i++){
    var h=wd(reach[i]),bw=reach[i]?h:3,ds=drops(i);
    o+=rect(2,y,bw,NT,SC[i],!reach[i],STG[i]+": "+reach[i])+text(2+bw+8,y+NT,stageLabel(i),"start",!reach[i]);
    if(i===5){y+=NT;break;}
    var nw=reach[i+1]?wd(reach[i+1]):0,yd=y+NT+30,a=2+nw,segs=[];
    ds.forEach(function(d){d.h=wd(d[1]);d.y=yd;yd+=Math.max(d.h,14)+10;});
    ds.slice().reverse().forEach(function(d){d.a=a;a+=d.h;});
    var next=ds.length?yd+14:y+NT+(nw?30:22);
    if(nw)o+=band('M2,'+f(y+NT)+' L'+f(2+nw)+','+f(y+NT)+' L'+f(2+nw)+','+f(next)+' L2,'+f(next)+'Z',grad(0,y+NT,0,next,SC[i],SC[i+1],SC[i+1]),STG[i]+' → '+STG[i+1]+': '+reach[i+1]);
    ds.forEach(function(d){var ax=d.a+d.h/2,py=y+NT,yc=d.y+d.h/2;
      o+=stroke('M'+f(ax)+','+f(py)+' C'+f(ax)+','+f(py+(yc-py)*.6)+' '+f(xb-(xb-ax)*.6)+','+f(yc)+' '+xb+','+f(yc),d.h,grad(ax,py,xb,yc,SC[i],d[2],d[2]),STG[i]+' → '+d[0]+': '+d[1]);
      o+=rect(xb,d.y,NT,d.h,d[2],false,d[0]+": "+d[1])+text(xb+NT+7,d.y+d.h/2+4.5,esc(d[0])+' '+num(d[1]),"start");});
    y=next;
  }
  H=y+12;
}
var lg=V?'<div class="leg" style="margin:0 0 10px">'+src.map(function(x){return '<u style="--c:'+x[2]+'">'+esc(x[0])+' '+x[1]+'</u>';}).join("")+'</div>':"";
/* полосы для анимации появления (20.12): x — заполнить слева направо, y — сверху вниз, c — пауза на стрелку */
if(!V){window.__FLOWBANDS={W:W,H:H,b:[[0,ty-12,"x"],[ty-12,ty+46,"c"],[ty+46,H,"x"]]};}
else{var bb=[],y0=0;cpos.forEach(function(c,i){var e=c+NT+GAPL;bb.push([y0,e,"x"]);if(i<cpos.length-1){bb.push([e,cpos[i+1],"y"]);y0=cpos[i+1];}else y0=e;});
  bb.push([y0,ty+30,"c"]);bb.push([ty+30,H,"x"]);window.__FLOWBANDS={W:W,H:H,b:bb};}
var _m=0,_s=0;(D.statuses||[]).forEach(function(q){if(q[0]==="Мимо")_m=q[1];if(q[0]==="Отправлено")_s=q[1];});
return lg+'<svg viewBox="0 0 '+f(W)+' '+f(H)+'" role="img" aria-label="Путь вакансий от источников до ответа"><defs>'+gd+'</defs>'+o+'</svg>';
}
window.flowSVG=flowSVG;window.PCOL=pcol;window.topSources=topSources;})();
