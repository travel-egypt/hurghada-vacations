"use strict";
(() => {
 const root=document.querySelector(".atl-editorial");
 if(!root)return;
 const cards=[...root.querySelectorAll(".atl-ed-card")], articles=[...root.querySelectorAll(".atl-ed-article")];
 const buttons=[...root.querySelectorAll(".atl-ed-filter")], count=root.querySelector("#atl-ed-count-number");
 function filter(kind){
  buttons.forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.kind===kind)));
  for(const el of [...cards,...articles])el.hidden=kind!=="all"&&el.dataset.kind!==kind;
  count.textContent=String(cards.filter(x=>!x.hidden).length);
 }
 buttons.forEach(b=>b.addEventListener("click",()=>filter(b.dataset.kind)));
 function revealHash(){
  if(!location.hash)return;
  let id;try{id=decodeURIComponent(location.hash.slice(1))}catch{return}
  const el=document.getElementById(id);
  if(el&&el.matches(".atl-ed-article")&&el.hidden){filter("all");requestAnimationFrame(()=>el.scrollIntoView({block:"start"}));}
 }
 window.addEventListener("hashchange",revealHash);revealHash();
 for(const img of root.querySelectorAll("img")){const fail=()=>{img.hidden=true};img.addEventListener("error",fail,{once:true});if(img.complete&&!img.naturalWidth)fail()}
 // Preserve the article while switching to another real, indexable language URL.
 for(const a of root.querySelectorAll(".atl-ed-lang-list a")){
  a.addEventListener("click",()=>{const id=location.hash.slice(1);if(articles.some(x=>x.id===id))a.hash=id;});
 }
})();
