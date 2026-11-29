"use strict";
(() => {
 const $=id=>document.getElementById(id);
 const t=JSON.parse($("wallet-translations").textContent);
 const saveButton=$("wallet-offline-save"),installButton=$("wallet-install"),status=$("wallet-offline-status"),instructions=$("wallet-install-instructions");
 const base="/hurghada-vacations/",supported="serviceWorker" in navigator&&window.isSecureContext;
 let prompt=null,prepared=false,busy=false;
 const installed=()=>window.matchMedia("(display-mode: standalone)").matches||navigator.standalone===true;
 const show=text=>{status.textContent=text||""};
 function setReady(ok){
  prepared=ok;saveButton.dataset.ready=ok?"yes":"no";
  if(ok)show(t.offlineReady);
 }
 if(installed())installButton.hidden=true;
 window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();prompt=e;});
 window.addEventListener("appinstalled",()=>{prompt=null;installButton.hidden=true;instructions.hidden=true;show(t.installed)});
 // The wallet pack is explicit and separate from the existing Pocket and Price
 // guide packs. Avoid silently downloading tour media.
 async function registration(update){
  let r=await navigator.serviceWorker.getRegistration(base);
  if(update&&navigator.onLine!==false){
   r=await navigator.serviceWorker.register(base+"service-worker.js",{scope:base,updateViaCache:"none"});
   try{await r.update()}catch(_){}
  }
  if(!r)return null;
  const pending=r.installing||r.waiting;
  if(pending&&pending.state!=="activated"&&pending.state!=="redundant"){
   await new Promise(resolve=>{
    let timer;
    const done=()=>{clearTimeout(timer);pending.removeEventListener("statechange",change);resolve()};
    const change=()=>{if(pending.state==="activated"||pending.state==="redundant")done()};
    pending.addEventListener("statechange",change);timer=setTimeout(done,45000);change();
   });
  }
  return r.active?r:null;
 }
 async function request(type,timeout,update=false){
  const r=await registration(update);if(!r?.active)return false;
  return await new Promise((resolve,reject)=>{
   const c=new MessageChannel(),timer=setTimeout(()=>{c.port1.close();reject(new Error("Wallet offline timeout"))},timeout);
   c.port1.onmessage=e=>{
    if(e.data?.type!=="ATL_WALLET_RESULT")return;
    clearTimeout(timer);c.port1.close();resolve(e.data.ready===true);
   };
   try{r.active.postMessage({type},[c.port2])}catch(err){clearTimeout(timer);c.port1.close();reject(err)}
  });
 }
 async function check(){
  if(!supported||busy)return;
  try{
   const ready=await request("ATL_WALLET_STATUS",4000);if(busy)return;
   if(ready)setReady(true);
   else{setReady(false);if(navigator.onLine===false)show(t.offlineNeedNet)}
  }catch(_){if(busy)return;setReady(false);if(navigator.onLine===false)show(t.offlineNeedNet)}
 }
 saveButton.addEventListener("click",async()=>{
  if(busy)return;
  if(!supported){show(t.offlineError);return}
  busy=true;saveButton.disabled=true;installButton.disabled=true;show(t.offlineSaving);
  try{
   const ready=await request(navigator.onLine===false?"ATL_WALLET_STATUS":"ATL_WALLET_SAVE",240000,navigator.onLine!==false);
   setReady(ready);if(!ready)show(navigator.onLine===false?t.offlineNeedNet:t.offlineError);
  }catch(_){setReady(false);show(navigator.onLine===false?t.offlineNeedNet:t.offlineError)}
  finally{busy=false;saveButton.disabled=false;installButton.disabled=false}
 });
 installButton.addEventListener("click",async()=>{
  if(!prepared){show(t.installFirst);return}
  instructions.hidden=false;
  if(installed()){installButton.hidden=true;return}
  if(prompt){
   const p=prompt;prompt=null;
   try{await p.prompt();const choice=await p.userChoice;if(choice?.outcome==="accepted"){installButton.hidden=true;show(t.installed)}}catch(_){}
  }
 });
 window.addEventListener("online",check);window.addEventListener("offline",check);
 if(!supported){saveButton.disabled=true;show(t.offlineError)}
 else check();
})();
