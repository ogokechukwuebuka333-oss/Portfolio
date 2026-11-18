// Loading screen: a searchlight finds the bat, the light pulses until the page has loaded, then it lifts.
// Shown once per session (decided in each page's <head>), skipped for reduced motion, and a click or key skips it.
(()=>{
const html=document.documentElement,el=document.getElementById("loader");
if(!html.classList.contains("loading")||!el){if(el)el.remove();return}
html.classList.add("ld-lock");
const MIN=2300,MAX=6000;let done=false;
function finish(){
  if(done)return;done=true;
  try{sessionStorage.setItem("ow-loader","1")}catch(_){}
  html.classList.add("loaded");
  setTimeout(()=>{html.classList.remove("loading","loaded","ld-lock");el.remove();dispatchEvent(new Event("ow:ready"))},650);
}
const settle=()=>setTimeout(finish,Math.max(0,MIN-performance.now()));
if(document.readyState==="complete")settle();else addEventListener("load",settle,{once:true});
setTimeout(finish,MAX);
el.addEventListener("click",finish);addEventListener("keydown",finish,{once:true});
})();
