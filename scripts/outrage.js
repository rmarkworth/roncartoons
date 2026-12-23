/* Outrage-Seite: Regler für den Vergleich 1996 / 2026 (ohne Script: halb und halb) */
(function(){
"use strict";
var s=document.getElementById("or-slider");if(!s)return;
var r=s.querySelector("input");r.hidden=false;
function set(){s.style.setProperty("--pos",r.value+"%")}
r.addEventListener("input",set);set();
})();
