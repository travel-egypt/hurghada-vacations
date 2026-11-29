(function(){
"use strict";
const IDS=["c1","c2","c3","c4","c5"];
function normalize(value){return Array.isArray(value)?IDS.filter(id=>value.includes(id)):[];}
function start(root,storage){
  if(!root)return;
  const inputs=Array.from(root.querySelectorAll("[data-atl-check]"));
  const key="atlantis-arrival-checklist-v1:"+root.dataset.guide;
  const count=root.querySelector("#arr-count"),meter=root.querySelector("#arr-meter"),error=root.querySelector("#arr-error");
  let selected=[];
  function failed(){if(error)error.hidden=false;}
  try{selected=normalize(JSON.parse(storage.getItem(key)||"[]"));}catch(_){failed();}
  function render(){inputs.forEach(input=>{input.checked=selected.includes(input.dataset.atlCheck);});count.textContent=String(selected.length)+"/"+String(IDS.length);meter.value=selected.length;}
  function persist(){try{storage.setItem(key,JSON.stringify(selected));}catch(_){failed();}render();}
  inputs.forEach(input=>input.addEventListener("change",()=>{selected=normalize(inputs.filter(x=>x.checked).map(x=>x.dataset.atlCheck));persist();}));
  root.querySelector("#arr-reset").addEventListener("click",()=>{selected=[];persist();});
  render();
}
if(typeof module!=="undefined"&&module.exports)module.exports={normalize,start};
if(typeof document!=="undefined"){let store;try{store=window.localStorage;}catch(_){}start(document.querySelector("#arrival-guide"),store);}
})();
