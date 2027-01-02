// 24.12 v2: на компьютере Mac открываем карточку Notion обычной вкладкой (так приложение точно получает ссылку),
// и через 3,5 с эту вкладку закрываем: Notion к этому времени уже передал страницу приложению.
// Вариант с notion:// не годится: рамка артефакта его не пропускает. На телефоне и вне Mac ничего не меняется.
(function(){
if(window.__nopen)return;window.__nopen=1;
var orig=window.open.bind(window);
var mac=/Mac/i.test(navigator.platform||"")&&!(navigator.maxTouchPoints>1);
function isN(u){return typeof u==="string"&&/^https:\/\/(app\.notion\.com|(www\.)?notion\.so)\//.test(u)}
function openCard(u){
 var w=null;
 try{w=orig(u,"_blank")}catch(e){}
 if(w&&mac){setTimeout(function(){try{w.close()}catch(e){}},3500)}
}
window.open=function(u,t,f){if(isN(u)){openCard(u);return null}return orig(u,t,f)};
document.addEventListener("click",function(e){
 if(e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.button)return;
 var a=e.target.closest&&e.target.closest("a[href]");
 if(a&&isN(a.href)){e.preventDefault();openCard(a.href)}
},true);
})();
