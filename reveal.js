/* Появление при прокрутке (20.12, v3). Текст раздела появляется, когда раздел входит в экран;
   рисунок (лента, квадраты, полосы, цифры) — когда в экран входит сам рисунок. Один раз.
   Разделы ниже шапки ждут живых данных из Notion (не дольше 10 с). */
(function(){
"use strict";
var RM=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
var SEEN=window.__SEEN||(window.__SEEN={});
var T0=window.__RVT0||(window.__RVT0=Date.now());
var EASE="cubic-bezier(.22,.61,.36,1)";
if(!document.getElementById("rvCss")){var css=document.createElement("style");css.id="rvCss";
css.textContent=
".rv-wait .rv{opacity:0;transform:translateY(28px)}"+
".rv{transition:opacity 1s "+EASE+",transform 1s "+EASE+"}"+
".rv-wait .flowbox svg{clip-path:inset(0 0 100% 0)}"+
".rv-sq{opacity:0!important;transform:translateY(16px) scale(.2)!important}"+
".sq i{transition:transform .18s ease-out}.sq i:hover{transform:scale(1.35)}"+
"figure svg rect[width='12'],figure svg rect[height='12']{transform-box:fill-box;transform-origin:center;transition:transform .18s ease-out}"+
"figure svg rect[width='12']:hover,figure svg rect[height='12']:hover{transform:scale(1.3)}"+
".br{transition:background-color .2s}.br:hover{background-color:rgba(0,0,0,.035)}"+
"svg .rv-sq{transform-box:fill-box;transform-origin:center}"+
".rv-bar{transform:scaleX(0)!important;transform-origin:left center}";
document.head.appendChild(css);}
function ready(){return true;}/* 20.12: не ждём живых данных, играем по сохранённой загрузке */
function blocks(sec){return sec.classList.contains("hero")?[].slice.call(sec.children):[].slice.call(sec.querySelectorAll(".grid > *"));}
function squares(sec){var out=[],big=!!sec.closest("#s4,#s5");sec.querySelectorAll(".sq i, svg rect").forEach(function(el){if(el.closest(".flowbox"))return;if(el.closest(".off"))return;var r=el.getBoundingClientRect();if(r.width>=6&&r.width<=16&&r.height>=6&&r.height<=16)out.push(el);else if(big&&r.width>=3&&r.width<=160&&Math.abs(r.width-r.height)<1.5)out.push(el);});return out;}
function bars(sec){var out=[];sec.querySelectorAll(".br *, .fbar *").forEach(function(el){if(el.children.length)return;var w=el.style.width;if(w&&/%|px/.test(w)&&el.getBoundingClientRect().height<=20)out.push(el);});return out;}
function nums(sec){var out=[];sec.querySelectorAll(".kpi b, .kpi2 b, svg text, .r, td, .br > *").forEach(function(el){if(el.children.length||el.closest(".flowbox"))return;var t=el.textContent.trim();if(/^\d{1,5}$/.test(t)&&+t>1)out.push(el);});return out;}
function count(el,ms,delay){var to=+el.textContent.trim(),t0=null;el.textContent="0";
  setTimeout(function(){function step(t){if(t0==null)t0=t;var k=Math.min(1,(t-t0)/ms),e=1-Math.pow(1-k,3);el.textContent=String(Math.round(to*e));if(k<1)requestAnimationFrame(step);}requestAnimationFrame(step);},delay||0);
  setTimeout(function(){el.textContent=String(to)},(delay||0)+ms+200);}
function conn(fig,delay){
  var p=fig.querySelector("path.conn");if(!p||!p.getTotalLength)return null;
  var svg=p.ownerSVGElement,NS="http://www.w3.org/2000/svg",len=Math.ceil(p.getTotalLength()),m=document.createElementNS(NS,"mask"),mp=document.createElementNS(NS,"path");
  m.setAttribute("id","rvConn");m.setAttribute("maskUnits","userSpaceOnUse");m.setAttribute("x","0");m.setAttribute("y","0");m.setAttribute("width","10000");m.setAttribute("height","10000");
  mp.setAttribute("d",p.getAttribute("d"));mp.setAttribute("fill","none");mp.setAttribute("stroke","#fff");mp.setAttribute("stroke-width","8");
  mp.style.strokeDasharray=len;mp.style.strokeDashoffset=len;m.appendChild(mp);svg.appendChild(m);p.setAttribute("mask","url(#rvConn)");
  var ar=fig.querySelector("path.conn-a");if(ar)ar.style.opacity="0";
  return function(d,dur){d=d==null?delay:d;dur=dur||1300;var dr=Math.max(200,dur-120);
    setTimeout(function(){mp.style.transition="stroke-dashoffset "+dr+"ms linear";mp.style.strokeDashoffset="0"},d);
    setTimeout(function(){if(ar){ar.style.transition="opacity .12s";ar.style.opacity="1"}},d+dr);
    setTimeout(function(){p.removeAttribute("mask");m.remove();if(ar){ar.style.transition="";ar.style.opacity=""}},d+dr+400);
  };
}
function ease(t){return t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2}
function sweep(svg,cn,F){if(svg.classList.contains("mS"))return mgrow(svg,F);F=F||1;
  var FB=window.__FLOWBANDS;if(!FB){svg.style.clipPath="";return}
  var W=FB.W,H=FB.H,B=FB.b.map(function(b){var h=b[1]-b[0],d=b[2]==="c"?3:b[2]==="y"?1:Math.max(1.2,Math.min(4,h/80));return {y0:b[0],y1:b[1],m:b[2],d:d}}),sum=B.reduce(function(s,b){return s+b.d},0);
  B.forEach(function(b){b.d=b.d/sum*2400*F});
  var i=0,t0=null;function P(x,y){return (x/W*100).toFixed(3)+"% "+(y/H*100).toFixed(3)+"%"}
  function set(yd,b,k){var pts;
    if(!b){svg.style.clipPath="";return}
    if(b.m==="x"){var xp=W*k;pts=[P(0,0),P(W,0),P(W,yd),P(xp,yd),P(xp,b.y1),P(0,b.y1)]}
    else if(b.m==="y"){var yp=b.y0+(b.y1-b.y0)*k;pts=[P(0,0),P(W,0),P(W,yp),P(0,yp)]}
    else pts=[P(0,0),P(W,0),P(W,b.y1),P(0,b.y1)];
    svg.style.clipPath="polygon("+pts.join(",")+")";}
  function step(t){
    if(i>=B.length){svg.style.clipPath="";return}
    var b=B[i];if(t0==null){t0=t;if(b.m==="c"&&cn)cn(0,b.d)}
    var k=Math.min(1,(t-t0)/b.d);set(b.y0,b,b.m==="c"?1:ease(k));
    if(k>=1){i++;t0=null}
    requestAnimationFrame(step);}
  svg.style.transition="none";set(0,B[0],0);requestAnimationFrame(step);
  var tot=B.reduce(function(s,b){return s+b.d},0);setTimeout(function(){svg.style.clipPath=""},tot+600);
}
/* единая анимация квадратов: одна траектория, 0,55 с на квадрат, весь набор вылетает за ~1 с */
function sqIn(L,d0,F){F=F||1;var n=L.length,span=(n>8?1000:n*120)*F;
  L.forEach(function(s,i){s.style.transition="opacity "+(.45*F)+"s ease-out, transform "+(.55*F)+"s cubic-bezier(.3,1.4,.5,1)";s.style.transitionDelay=(d0+(n>1?Math.round(i/(n-1)*span):0))+"ms";});
  void (L[0]&&L[0].getBoundingClientRect());L.forEach(function(s){s.classList.remove("rv-sq")});}
/* путь вакансий собирается по элементам (20.12): этапы вырастают, ленты перетекают от источника к цели, потом стрелка, потом нижний график */
function mgrow(svg,F){F=F||1;svg.style.clipPath="";
  /* мобильный путь, ~2,4 с: ряды друг за другом; в ряду число считается от нуля, полосы сегментов заполняются по очереди слева направо,
     подпись сегмента проявляется сразу после него; название этапа и процент — вместе с числом */
  var rows=[].slice.call(svg.querySelectorAll("g.msr")),RT=2400*F/Math.max(1,rows.length+1),VW=svg.viewBox.baseVal.width||1;
  rows.forEach(function(g,i){var sg=[].slice.call(g.querySelectorAll(".mseg")),lb=[].slice.call(g.querySelectorAll(".mlb")),num=g.querySelector(".mnum"),tx=[].slice.call(g.querySelectorAll(":scope>text")).filter(function(t){return t!==num});
    var N=num?+num.textContent:0;if(num)num.textContent="0";
    tx.concat(lb).forEach(function(t){t.style.transition="none";t.style.opacity=0});lb.forEach(function(t){t.style.transform="translateY(4px)"});
    sg.forEach(function(r){r.style.transition="none";r.style.transformBox="fill-box";r.style.transformOrigin="0 50%";r.style.transform="scaleX(0)"});
    var t0=i*RT,dur=RT*1.6;
    setTimeout(function(){tx.forEach(function(t){t.style.transition="opacity .5s";t.style.opacity=""});
      if(num){var st=performance.now();(function tick(n){var k=Math.min(1,(n-st)/dur),e=1-Math.pow(1-k,3);num.textContent=Math.round(N*e);if(k<1)requestAnimationFrame(tick)})(st)}
      var acc=0;sg.forEach(function(r,k){var d=Math.max(120,dur*(+r.getAttribute("width")/VW));
        r.style.transition="transform "+d+"ms cubic-bezier(.25,.6,.3,1) "+acc+"ms";r.style.transform="";
        var L=lb[k];if(L){L.style.transition="opacity .35s "+(acc+d*.6)+"ms, transform .35s "+(acc+d*.6)+"ms";L.style.opacity="";L.style.transform=""}
        acc+=d*.75})},t0)})}
function grow(svg,cn,F){
  if(svg.classList.contains("mS"))return mgrow(svg,F);
  F=F||1;var FB=window.__FLOWBANDS;if(!FB){svg.style.clipPath="";return}
  var V=FB.b.length>3,cb=FB.b.filter(function(b){return b[2]==="c"})[0],ySplit=cb?cb[0]:1e9,yAfter=cb?cb[1]:1e9;
  var T1=1100*F,TC=600*F,T2=800*F,D=450*F;
  var els=[].slice.call(svg.querySelectorAll("rect,path,text")).filter(function(e){return !e.closest("defs,mask")&&!e.classList.contains("conn")&&!e.classList.contains("conn-a")&&e.id!=="selTag"});
  var A=[[],[]];
  els.forEach(function(e){var bb;try{bb=e.getBBox()}catch(x){return}var part=bb.y>=yAfter-1?1:(bb.y+bb.height<=ySplit+1||bb.y<ySplit?0:1);var key=V?bb.y:bb.x;A[part].push({e:e,bb:bb,k:key})});
  var undo=[];
  function hide(o){var e=o.e,t=e.tagName.toLowerCase(),bb=o.bb;
    if(t==="text"){e.style.opacity="0";o.kind="t"}
    else if(t==="rect"){e.style.transformBox="fill-box";var vert=bb.height>bb.width;e.style.transformOrigin=vert?"center top":"left center";e.style.transform=vert?"scaleY(0)":"scaleX(0)";o.kind="r"}
    else{var sw=e.getAttribute("stroke-width"),fillNone=e.getAttribute("fill")==="none";
      if(fillNone&&sw){var L=e.getTotalLength();e.style.strokeDasharray=L+" "+L;e.style.strokeDashoffset=L;o.kind="s";o.L=L}
      else{e.style.clipPath=V?"inset(0 0 100% 0)":"inset(0 100% 0 0)";o.kind="b"}}
    e.style.transition="none";undo.push(e);}
  function show(o,delay){var e=o.e;setTimeout(function(){
    if(o.kind==="t"){e.style.transition="opacity "+(D*.7)+"ms ease-out";e.style.opacity=""}
    else if(o.kind==="r"){e.style.transition="transform "+D+"ms cubic-bezier(.3,.7,.3,1)";e.style.transform="none"}
    else if(o.kind==="s"){e.style.transition="stroke-dashoffset "+(D*1.3)+"ms cubic-bezier(.4,.1,.3,1)";e.style.strokeDashoffset="0"}
    else{e.style.transition="clip-path "+(D*1.3)+"ms cubic-bezier(.4,.1,.3,1)";e.style.clipPath="inset(0 0 0 0)"}},delay);}
  A[0].concat(A[1]).forEach(hide);
  svg.style.clipPath="";void svg.getBoundingClientRect();
  function run(L,t0,T){if(!L.length)return;var mn=Infinity,mx=-Infinity;L.forEach(function(o){mn=Math.min(mn,o.k);mx=Math.max(mx,o.k)});
    L.forEach(function(o){var d=t0+(mx>mn?(o.k-mn)/(mx-mn)*T:0);if(o.kind==="t")d+=D*.4;show(o,d)});}
  run(A[0],0,T1-D);
  if(cn)cn(T1,TC);
  run(A[1],T1+TC,T2-D);
  setTimeout(function(){undo.forEach(function(e){e.style.transition="";e.style.transform="";e.style.transformOrigin="";e.style.transformBox="";e.style.opacity="";e.style.strokeDasharray="";e.style.strokeDashoffset="";e.style.clipPath=""})},T1+TC+T2+D*2+300);
}
var FIGP=[];
function prepFig(fig,nm){
  var sq=squares(fig),br=bars(fig),fl=fig.querySelector(".flowbox svg");
  sq.forEach(function(s){s.style.transition="none";s.classList.add("rv-sq")});
  br.forEach(function(s){s.style.transition="none";s.classList.add("rv-bar")});
  if(fl){fl.style.transition="none";fl.style.clipPath="inset(0 0 100% 0)";}
  fig.__rv={sq:sq,br:br,fl:fl,nm:nm||nums(fig),cn:fl?conn(fig,2400):null};
  FIGP.push(fig);
}
var PLAYED=[];
function playFig(fig){
  var o=fig.__rv;if(!o)return;fig.__rv=null;var big=!!fig.closest("#s4,#s5"),F=fig.__n?0.7:1;fig.__n=(fig.__n||0)+1;fig.__t=Date.now()+7000*F;fig.__end=Date.now()+3200*F;PLAYED.push(fig);
  var sq=o.sq,br=o.br,fl=o.fl;
  sqIn(sq,150,F);
  br.forEach(function(b,i){b.style.transition="transform "+(1.3*F)+"s "+EASE;b.style.transitionDelay=(150+i*90*F)+"ms"});

  void fig.offsetWidth;
  sq.forEach(function(s){s.classList.remove("rv-sq")});
  br.forEach(function(b){b.classList.remove("rv-bar")});
  if(fl)grow(fl,o.cn,F);
  o.nm.forEach(function(el){count(el,1500*F,150)});

  setTimeout(function(){sq.concat(br).forEach(function(s){s.style.transition="";s.style.transitionDelay=""});if(fl){fl.style.transition="";fl.style.transitionDelay=""}},6500*F);
}
function play(sec){
  SEEN[sec.id]=1;
  var bl=blocks(sec);
  var U=[].slice.call(sec.querySelectorAll("figure, .kpi, .kpi2"));
  U.filter(function(e){return !U.some(function(o){return o!==e&&o.contains(e)})}).forEach(function(f){prepFig(f)});
  bl.forEach(function(b,i){b.style.transitionDelay=(i*160)+"ms"});
  void sec.offsetWidth;
  sec.classList.remove("rv-wait");
  setTimeout(function(){bl.forEach(function(b){b.style.transitionDelay="";b.classList.remove("rv")})},3000);
  checkFig();
}
function checkFig(){
  var vh=innerHeight||document.documentElement.clientHeight,now=Date.now();
  PLAYED=PLAYED.filter(function(f){if(!f.isConnected||f.__rv)return false;if(now<f.__t)return true;var r=f.getBoundingClientRect();if(r.bottom<0||r.top>vh){prepFig(f);return false}return true;});
  if(!FIGP.length)return;
  FIGP=FIGP.filter(function(f){if(!f.isConnected||!f.__rv)return false;var r=f.getBoundingClientRect(),v=Math.min(r.bottom,vh)-Math.max(r.top,0);if(v>=Math.min(r.height,vh)*0.45){playFig(f);return false}return true;});
}
var PEND=[];
function check(){
  var vh=innerHeight||document.documentElement.clientHeight,rd=ready();
  if(PEND.length)PEND=PEND.filter(function(sec){if(!sec.isConnected)return false;if(!rd&&!sec.classList.contains("hero"))return true;var r=sec.getBoundingClientRect();if(r.top<vh*0.85){play(sec);return false}return true;});
  checkFig();
}
var bound=false;
function init(){
  if(RM)return;
  var secs=[].slice.call(document.querySelectorAll("section.hero, section.sp")).filter(function(s){return !SEEN[s.id]});
  secs.forEach(function(sec){sec.classList.add("rv-wait");blocks(sec).forEach(function(b){b.classList.add("rv")})});PEND=secs;FIGP=FIGP.filter(function(f){return f.isConnected});
  if(!bound){bound=true;addEventListener("scroll",check,{passive:true,capture:true});addEventListener("resize",check);}
  setTimeout(check,60);
  if(!window.__RVI)window.__RVI=setInterval(check,150);
}
/* переключатели: квадраты перелетают на новые места, полосы меняют длину, цифры досчитываются (20.12) */
function vis(el){if(el.closest(".off"))return null;var r=el.getBoundingClientRect();return r.width>0&&r.height>0?r:null}
function snapT(sec){
  var K={},Q=[],Bw=[],Nv=[];
  sec.querySelectorAll("figure [data-u]").forEach(function(el){if(el.closest(".flowbox"))return;var r=vis(el);if(!r)return;var k=el.getAttribute("data-u");(K[k]||(K[k]=[])).push(r)});
  bars(sec).forEach(function(el){Bw.push(el.getBoundingClientRect().width)});
  nums(sec).forEach(function(el){Nv.push(+el.textContent.trim())});
  return {K:K,B:Bw,N:Nv};
}
function countFT(el,from,to,ms){var t0=null;el.textContent=String(from);function step(t){if(t0==null)t0=t;var k=Math.min(1,(t-t0)/ms),e=1-Math.pow(1-k,3);el.textContent=String(Math.round(from+(to-from)*e));if(k<1)requestAnimationFrame(step);}requestAnimationFrame(step);setTimeout(function(){el.textContent=String(to)},ms+150);}
function animT(sec,S,keep){
  var moved=[],entered=[];
  sec.querySelectorAll("figure [data-u]").forEach(function(el){if(el.closest(".flowbox"))return;var r=vis(el);if(!r)return;var k=el.getAttribute("data-u"),o=S.K[k]&&S.K[k].shift();
    if(o){var dx=o.left-r.left,dy=o.top-r.top;if(Math.abs(dx)+Math.abs(dy)>.5)moved.push([el,dx,dy])}else entered.push(el)});
  squares(sec).forEach(function(el){if(!el.hasAttribute("data-u")&&vis(el))entered.push(el)});
  moved.forEach(function(m){m[0].style.transition="none";m[0].style.transform="translate("+m[1]+"px,"+m[2]+"px)"});
  entered.forEach(function(el){el.style.transition="none";el.classList.add("rv-sq")});
  var B=bars(sec);B.forEach(function(el,i){var w=el.getBoundingClientRect().width,ow=S.B[i];el.style.transition="none";el.style.transformOrigin="left center";el.style.transform="scaleX("+(ow!=null&&w>0?Math.max(0,ow/w):0)+")"});
  void sec.offsetWidth;
  var n=moved.length;
  moved.forEach(function(m,i){m[0].style.transition="transform .75s cubic-bezier(.3,.8,.25,1)";m[0].style.transitionDelay=(n>1?Math.round(i/(n-1)*250):0)+"ms";m[0].style.transform=""});
  sqIn(entered,100,1);
  B.forEach(function(el,i){el.style.transition="transform .8s "+EASE;el.style.transitionDelay=(i*40)+"ms";el.style.transform=""});
  var N=nums(sec);N.forEach(function(el,i){var to=+el.textContent.trim(),fr=S.N.length===N.length?S.N[i]:(keep?to:0);if(fr!==to)countFT(el,fr,to,800)});
  setTimeout(function(){moved.forEach(function(m){m[0].style.transition="";m[0].style.transitionDelay=""});entered.concat(B).forEach(function(el){el.style.transition="";el.style.transitionDelay=""})},1800);
}
if(!window.__RVTG){window.__RVTG=1;document.addEventListener("click",function(e){
  if(RM)return;var b=e.target.closest(".seg button, .ctl button");if(!b)return;var sec=b.closest("section");if(!sec||sec.classList.contains("rv-wait"))return;
  var S=snapT(sec);setTimeout(function(){animT(sec,S)},0);
},true);}
/* высокий рисунок: левая колонка с заголовком и кнопками держится на экране, пока листаешь рисунок (20.12) */
function tall(){var vh=innerHeight||900;document.querySelectorAll("section.sp").forEach(function(sec){var f=sec.querySelector(".R8,.R"),l=sec.querySelector(".L5");if(!f||!l)return;sec.classList.toggle("tall",innerWidth>900&&f.getBoundingClientRect().height>vh-80)})}
if(!document.getElementById("rvTall")){var st=document.createElement("style");st.id="rvTall";st.textContent="section.tall .L5>.ctl{margin-top:0;padding-top:28px}";document.head.appendChild(st);}
tall();setTimeout(tall,800);if(!window.__RVTL){window.__RVTL=1;addEventListener("resize",tall);}
/* повтор по клику на заголовок раздела (20.12) */
if(!document.getElementById("rvHead")){var sh=document.createElement("style");sh.id="rvHead";sh.textContent="section.sp h2,section.hero h1{cursor:pointer;transition:opacity .2s}section.sp h2:hover,section.hero h1:hover{opacity:.72}";document.head.appendChild(sh);}
if(!window.__RVHC){window.__RVHC=1;document.addEventListener("click",function(e){
  if(RM)return;var h=e.target.closest("section.sp h2, section.hero h1");if(!h)return;var sec=h.closest("section");if(!sec||sec.classList.contains("rv-wait"))return;
  var now=Date.now(),U=[].slice.call(sec.querySelectorAll("figure, .kpi, .kpi2"));
  U.filter(function(x){return !U.some(function(o){return o!==x&&o.contains(x)})}).forEach(function(f){if(f.__rv||(f.__t&&now<f.__t-7000*.3))return;PLAYED=PLAYED.filter(function(p){return p!==f});prepFig(f);});
  setTimeout(checkFig,30);
});}
window.__REVEAL=init;
var orig=window.JOURNAL_RERENDER;
/* 20.12: свежие данные пришли — не проигрываем заново, а плавно переводим уже показанное в новые значения */
function tops(sec){var U=[].slice.call(sec.querySelectorAll("figure, .kpi, .kpi2"));return U.filter(function(e){return !U.some(function(o){return o!==e&&o.contains(e)})})}
function liveRR(){
  if(RM){orig.apply(this,arguments);init();tall();return}
  var now=Date.now(),busy=0;PLAYED.forEach(function(f){if(f.isConnected&&f.__end>busy)busy=f.__end});
  if(busy>now){var a=arguments,t=this;setTimeout(function(){liveRR.apply(t,a)},busy-now+50);return}
  var st={};
  Object.keys(SEEN).forEach(function(id){var sec=document.getElementById(id);if(!sec)return;
    var fl=sec.querySelector(".flowbox svg"),cl=null,ff=fl&&tops(sec).filter(function(f){return f.contains(fl)})[0];if(fl&&ff&&!ff.__rv&&ff.__n){var r=fl.getBoundingClientRect(),br=fl.parentNode.getBoundingClientRect();cl=[fl.cloneNode(true),r.left-br.left,r.top-br.top]}
    st[id]={S:snapT(sec),P:tops(sec).map(function(f){return !f.__rv&&!!f.__n}),fl:cl}});
  orig.apply(this,arguments);
  init();tall();
  Object.keys(st).forEach(function(id){var sec=document.getElementById(id);if(!sec)return;var o=st[id];
    sec.classList.remove("rv-wait");blocks(sec).forEach(function(b){b.classList.remove("rv")});
    tops(sec).forEach(function(f,i){if(o.P[i]){f.__n=1;f.__t=Date.now();f.__end=0;PLAYED.push(f)}else prepFig(f)});
    animT(sec,o.S,1);
    var nb=sec.querySelector(".flowbox svg");
    if(o.fl&&nb){var box=nb.parentNode,old=o.fl[0];if(getComputedStyle(box).position==="static")box.style.position="relative";
      old.style.cssText+=";position:absolute;left:"+o.fl[1]+"px;top:"+o.fl[2]+"px;pointer-events:none;transition:opacity .6s ease;clip-path:none";
      box.appendChild(old);nb.style.opacity="0";nb.style.transition="opacity .6s ease";void nb.offsetWidth;
      nb.style.opacity="";old.style.opacity="0";setTimeout(function(){old.remove();nb.style.transition=""},700)}
  });
  setTimeout(checkFig,30);
}
if(orig)window.JOURNAL_RERENDER=liveRR;
init();
})();
