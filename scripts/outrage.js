/* Outrage-Seite: Regler für den Vergleich 1996 / 2026 (ohne Script: halb und halb) */
(function(){
"use strict";
var s=document.getElementById("or-slider");if(!s)return;
var r=s.querySelector("input");r.hidden=false;
function set(){s.style.setProperty("--pos",r.value+"%")}
r.addEventListener("input",set);set();
})();
/* Teaser: erst beim Klick wird etwas von YouTube geladen (ohne Script: normaler Link) */
(function(){
"use strict";
function ytEmbed(a){a.addEventListener("click",function(e){
  if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button!==0)return;
  e.preventDefault();
  var f=document.createElement("iframe");
  f.title=a.getAttribute("data-title");
  f.referrerPolicy="strict-origin-when-cross-origin";
  f.allow="autoplay; encrypted-media; picture-in-picture; fullscreen";
  f.allowFullscreen=true;
  f.src="https://www.youtube-nocookie.com/embed/"+a.getAttribute("data-yt")+"?autoplay=1&rel=0&enablejsapi=1";
  var box=document.createElement("div");box.className=a.className;box.appendChild(f);
  a.parentNode.replaceChild(box,a);f.focus();
})}
Array.prototype.forEach.call(document.querySelectorAll("a[data-yt]"),ytEmbed);
})();
