"use strict";
(() => {
 const categories=["food","beach","shops","pharmacy","meeting","other"],MAX_PLACES=60;
 const text=(v,max=180)=>typeof v==="string"?v.trim().replace(/[\u0000-\u001F\u007F\u202A-\u202E\u2066-\u2069]/g,"").slice(0,max):"";
 const western=s=>String(s).replace(/[٠-٩۰-۹]/g,c=>String(c.charCodeAt(0)-(c.charCodeAt(0)>=0x6f0?0x6f0:0x660)));
 const pinValid=p=>!!p&&Number.isFinite(p.lat)&&Math.abs(p.lat)<=90&&Number.isFinite(p.lon)&&Math.abs(p.lon)<=180&&Number.isFinite(p.accuracy)&&p.accuracy>=0;
 const normalizePlace=p=>{
  if(!p||!text(p.name,100))return null;
  return {name:western(text(p.name,100)),address:western(text(p.address)),landmark:western(text(p.landmark,120)),pin:pinValid(p.pin)?{lat:p.pin.lat,lon:p.pin.lon,accuracy:p.pin.accuracy}:null};
 };
 const validCategory=c=>categories.includes(c);
 const normalizeSaved=p=>{const d=normalizePlace(p);return d&&typeof p.id==="string"&&validCategory(p.category)?{...d,id:p.id,category:p.category}:null};
 const coords=p=>p.lat.toFixed(6)+", "+p.lon.toFixed(6);
 const query=p=>pinValid(p.pin)?coords(p.pin):[p.name,p.address||"Hurghada, Egypt",p.landmark].filter(Boolean).join(", ");
 function mapURL(p,mode="search"){
  const u=new URL(mode==="search"?"https://www.google.com/maps/search/":"https://www.google.com/maps/dir/");
  u.searchParams.set("api","1");u.searchParams.set(mode==="search"?"query":"destination",query(p));
  if(mode==="driving"||mode==="walking")u.searchParams.set("travelmode",mode);
  return u.href;
 }
 function fareValid(v){if(v==="")return null;const n=Number(western(v).replace("٫","."));return Number.isFinite(n)&&n>=0.01&&n<=1000000&&Math.abs(n*100-Math.round(n*100))<1e-5?n:null}
 function buildCard(p,fare=""){
  if(!p)return "";
  const lines=["من فضلك، أريد الذهاب إلى هذا المكان.","اسم المكان: "+p.name];
  if(p.address)lines.push("العنوان: "+p.address);
  if(p.landmark)lines.push("علامة مميزة قريبة: "+p.landmark);
  if(pinValid(p.pin))lines.push("إحداثيات الموقع: "+coords(p.pin));
  const f=fareValid(fare);if(f!==null)lines.push("إجمالي الأجرة المتفق عليها: "+new Intl.NumberFormat("en-GB",{numberingSystem:"latn",maximumFractionDigits:2}).format(f)+" EGP (جنيه مصري).");
  lines.push("شكرًا جزيلًا!");return lines.join("\n");
 }
 if(typeof module==="object"&&module.exports){module.exports={western,pinValid,normalizePlace,normalizeSaved,query,mapURL,fareValid,buildCard};return}
 const $=id=>document.getElementById(id);
 const t=JSON.parse($("nav-translations").textContent),key="atlantis-stay-navigator-v1";
 let state={hotel:null,places:[]},draftPin=null,editId=null,selection="hotel",storageOK=true;
 try{
  const data=JSON.parse(localStorage.getItem(key)||"null");
  if(data){state.hotel=normalizePlace(data.hotel);state.places=Array.isArray(data.places)?data.places.map(normalizeSaved).filter(Boolean).slice(0,MAX_PLACES):[]}
 }catch(_){storageOK=false}
 function save(){
  try{localStorage.setItem(key,JSON.stringify(state));storageOK=true}catch(_){storageOK=false}
  $("storage-status").textContent=storageOK?t.saved:t.storageError;
 }
 function status(id,msg){$(id).textContent=msg||""}
 function assignHotelForm(){
  for(const k of ["name","address","landmark"])$("hotel-"+k).value=state.hotel?.[k]||"";
  draftPin=state.hotel?.pin||null;renderPin();
 }
 function renderPin(){
  $("pin-status").textContent=draftPin?coords(draftPin)+" · "+t.accuracy+": "+Math.round(draftPin.accuracy)+" m":"";
  $("remove-pin").hidden=!draftPin;
 }
 function anchor(label,href){
  const a=document.createElement("a");a.className="nav-button secondary";a.textContent=label;a.href=href;a.target="_blank";a.rel="noopener noreferrer";return a;
 }
 function mapLinks(el,p,includeWalk=true){
  el.replaceChildren();if(!p)return;
  el.append(anchor(t.map,mapURL(p)));
  el.append(anchor(t.drive,mapURL(p,"driving")));
  if(includeWalk)el.append(anchor(t.walk,mapURL(p,"walking")));
 }
 function button(label,handler){
  const b=document.createElement("button");b.type="button";b.className="nav-button secondary";b.textContent=label;b.addEventListener("click",handler);return b;
 }
 function choose(id,scroll=false){
  if(selection!==id)$("fare").value="";selection=id;renderSelection();
  if(scroll)$("driver-card").scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth",block:"start"});
 }
 function selected(){return selection==="hotel"?state.hotel:state.places.find(p=>p.id===selection)||null}
 function renderSelection(){
  const select=$("card-place");select.replaceChildren();
  const options=[...(state.hotel?[["hotel",t.hotel+" · "+state.hotel.name]]:[]),...state.places.map(p=>[p.id,p.name])];
  if(!options.some(([id])=>id===selection)){selection=options[0]?.[0]||"hotel";$("fare").value=""}
  if(!options.length){const opt=document.createElement("option");opt.value="";opt.textContent=t.notSaved;select.append(opt)}
  for(const [id,label] of options){const opt=document.createElement("option");opt.value=id;opt.textContent=label;select.append(opt)}
  if(options.length)select.value=selection;
  select.disabled=!options.length;
  renderCard();
 }
 function renderCard(){
  const p=selected(),fare=$("fare").value,valid=!fare||fareValid(fare)!==null;
  $("arabic-card").textContent=p?buildCard(p,valid?fare:""):t.notSaved;
  $("arabic-card").setAttribute("lang",p?"ar":document.documentElement.lang);
  $("arabic-card").setAttribute("dir",p?"rtl":document.documentElement.dir);
  $("card-copy").disabled=!p||!valid;$("card-download").disabled=!p||!valid;
  status("card-status",valid?"":t.invalid);
  mapLinks($("card-maps"),p);
 }
 function renderHotel(){
  $("hotel-summary").textContent=state.hotel?[state.hotel.name,state.hotel.address,state.hotel.landmark].filter(Boolean).join(" · "):t.notSaved;
  $("hotel-clear").hidden=!state.hotel;$("hotel-show").disabled=!state.hotel;mapLinks($("hotel-maps"),state.hotel);
 }
 function resetPlace(){editId=null;$("place-form").reset();$("place-submit").textContent=t.add;$("place-cancel").hidden=true;status("place-status","")}
 function renderPlaces(){
  const box=$("places-list");box.replaceChildren();$("places-empty").hidden=state.places.length>0;
  for(const p of state.places){
   const article=document.createElement("article"),h=document.createElement("strong"),small=document.createElement("p"),actions=document.createElement("div");
   article.className="saved-place";h.textContent=p.name;small.textContent=[t[p.category],p.address,p.landmark].filter(Boolean).join(" · ");actions.className="nav-actions";
   actions.append(button(t.showCard,()=>choose(p.id,true)),anchor(t.map,mapURL(p)),button(t.edit,()=>{
    editId=p.id;for(const k of ["name","address","landmark","category"])$("place-"+k).value=p[k];
    $("place-submit").textContent=t.update;$("place-cancel").hidden=false;$("place-name").focus();
   }),button(t.delete,()=>{
    if(!confirm(t.confirmDelete))return;
    state.places=state.places.filter(x=>x.id!==p.id);
    if(editId===p.id)resetPlace();save();renderPlaces();renderSelection();
   }));
   article.append(h,small,actions);box.append(article);
  }
 }
 function formData(prefix){return {name:$(prefix+"-name").value,address:$(prefix+"-address").value,landmark:$(prefix+"-landmark").value}}
 $("hotel-form").addEventListener("submit",e=>{
  e.preventDefault();
  const p=normalizePlace({...formData("hotel"),pin:draftPin});
  if(!p){status("hotel-status",t.invalid);return}
  state.hotel=p;$("fare").value="";save();assignHotelForm();renderHotel();choose("hotel");status("hotel-status",storageOK?t.saved:t.storageError);
 });
 $("hotel-clear").addEventListener("click",()=>{
  if(!confirm(t.confirmDelete))return;
  state.hotel=null;draftPin=null;save();assignHotelForm();renderHotel();renderSelection();status("hotel-status","");
 });
 $("hotel-show").addEventListener("click",()=>choose("hotel",true));
 $("remove-pin").addEventListener("click",()=>{draftPin=null;renderPin();status("hotel-status","")});
 $("locate").addEventListener("click",()=>{
  if(!navigator.geolocation){status("hotel-status",t.locError);return}
  $("locate").disabled=true;status("hotel-status",t.locating);
  navigator.geolocation.getCurrentPosition(position=>{
   const {latitude:lat,longitude:lon,accuracy}=position.coords;const p={lat,lon,accuracy};$("locate").disabled=false;
   if(!pinValid(p)){status("hotel-status",t.locError);return}
   draftPin=p;renderPin();status("hotel-status",t.pinSaved);
  },()=>{$("locate").disabled=false;status("hotel-status",t.locError)},{enableHighAccuracy:true,timeout:12000,maximumAge:0});
 });
 $("place-form").addEventListener("submit",e=>{
  e.preventDefault();const p=normalizePlace(formData("place")),category=$("place-category").value;
  if(!p||!validCategory(category)||(!editId&&state.places.length>=MAX_PLACES)){status("place-status",t.invalid);return}
  const id=editId||((globalThis.crypto&&crypto.randomUUID)?crypto.randomUUID():Date.now()+"-"+Math.random()),entry={...p,id,category};
  if(editId){state.places=state.places.map(x=>x.id===editId?entry:x);if(selection===editId)$("fare").value=""}else state.places.push(entry);
  save();resetPlace();renderPlaces();choose(id);status("place-status",storageOK?t.saved:t.storageError);
 });
 $("place-cancel").addEventListener("click",resetPlace);
 $("card-place").addEventListener("change",()=>{selection=$("card-place").value;$("fare").value="";renderCard()});
 $("fare").addEventListener("input",renderCard);
 $("card-copy").addEventListener("click",async()=>{
  const p=selected();if(!p)return;
  try{await navigator.clipboard.writeText(buildCard(p,$("fare").value));status("card-status",t.copied)}
  catch(_){status("card-status",t.copyFail)}
 });
 $("card-download").addEventListener("click",()=>{
  const p=selected();if(!p)return;
  const body="ATLANTIS TOURS & EXPERIENCES\n\n"+buildCard(p,$("fare").value)+"\n\n"+t.name+": "+p.name;
  const url=URL.createObjectURL(new Blob(["\uFEFF"+body],{type:"text/plain;charset=utf-8"}));
  const a=document.createElement("a");a.href=url;a.download="Atlantis-Taxi-Card.txt";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
 });
 assignHotelForm();renderHotel();renderPlaces();renderSelection();status("storage-status",storageOK?t.saved:t.storageError);
})();
