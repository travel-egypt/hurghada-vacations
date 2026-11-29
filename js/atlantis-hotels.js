(function(){
"use strict";
const KEY="atlantis-hotel-explorer-v1",LIMIT=3,CURRENCIES=["EUR","USD","EGP","GBP","PLN","CZK","TRY"];
function normalize(s){return String(s??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim();}
function matches(h,filters){return (!filters.query||normalize(h.search).includes(normalize(filters.query)))&&(!filters.area||h.area===filters.area)&&(!filters.stars||String(h.stars)===filters.stars)&&(!filters.feature||h.features.includes(filters.feature))&&(!filters.savedOnly||filters.saved.includes(h.id));}
function list(x,max){return Array.isArray(x)?[...new Set(x.filter(v=>typeof v==="string"&&/^[a-z0-9-]+$/.test(v)))].slice(0,max):[];}
function dates(a,b){if(!/^\d{4}-\d{2}-\d{2}$/.test(a)||!/^\d{4}-\d{2}-\d{2}$/.test(b))return 0;const x=new Date(a+"T00:00:00Z"),y=new Date(b+"T00:00:00Z");if(!Number.isFinite(+x)||!Number.isFinite(+y)||x.toISOString().slice(0,10)!==a||y.toISOString().slice(0,10)!==b)return 0;return Math.max(0,(y-x)/86400000);}
function valid(p){return !!p&&dates(p.arrival,p.departure)>0&&Number.isInteger(p.adults)&&p.adults>=1&&p.adults<=20&&Number.isInteger(p.children)&&p.children>=0&&p.children<=8&&Number.isInteger(p.rooms)&&p.rooms>=1&&p.rooms<=10&&Array.isArray(p.ages)&&p.ages.length===p.children&&p.ages.every(n=>Number.isInteger(n)&&n>=0&&n<=17)&&CURRENCIES.includes(p.currency);}
function sanitize(o){o=o&&typeof o==="object"?o:{};const hotel=typeof o.hotel==="string"&&/^[a-z0-9-]+$/.test(o.hotel)?o.hotel:"";return {saved:list(o.saved,500),compare:list(o.compare,LIMIT),hotel,plan:valid(o.plan)?o.plan:null};}
function bookingURL(query,p){const u=new URL("https://www.booking.com/searchresults.html");u.searchParams.set("ss",query);if(valid(p)){for(const [k,v] of Object.entries({checkin:p.arrival,checkout:p.departure,group_adults:p.adults,group_children:p.children,no_rooms:p.rooms,selected_currency:p.currency}))u.searchParams.set(k,String(v));p.ages.forEach(age=>u.searchParams.append("age",String(age)));}return u.href;}
function boot(doc,store,fetcher){
 const root=doc.getElementById("hotel-explorer"),config=doc.getElementById("ht-config");if(!root||!config)return;
 const c=JSON.parse(config.textContent),t=c.labels,$=id=>doc.getElementById(id);
 let state=sanitize(null),db=new Map(),visible=24,savedOnly=false,storageError=false;
 const notice=doc.createElement("p");notice.className="ht-notice";notice.setAttribute("role","status");notice.hidden=true;root.prepend(notice);
 function message(str){notice.hidden=false;notice.textContent=str;}
 try{state=sanitize(JSON.parse(store.getItem(KEY)||"{}"));}catch(_){storageError=true;message(t.storage);}
 function persist(){try{store.setItem(KEY,JSON.stringify(state));}catch(_){storageError=true;message(t.storage);}}
 const cards=Array.from(root.querySelectorAll("[data-hotel]"));
 function fromCard(card){return {id:card.dataset.hotel,area:card.dataset.area,stars:+card.dataset.stars,features:card.dataset.features.split(",").filter(Boolean),search:card.dataset.search,name:card.querySelector("h3").textContent.trim()};}
 cards.forEach(card=>{let h=fromCard(card);db.set(h.id,h);});
 if(c.hotel){const h=root.querySelector("h1");if(h)db.set(c.hotel,{id:c.hotel,name:h.textContent.trim(),area:"",stars:0,features:[]});}
 const href=id=>c.prefix+"hotels/"+id+".html";
 function make(tag,s,cls){const el=doc.createElement(tag);if(s!==undefined)el.textContent=s;if(cls)el.className=cls;return el;}
 function anchor(id,label){const a=make("a",label,"ht-btn");a.href=href(id);return a;}
 function refreshCards(reset){if(reset)visible=24;const list=cards.filter(card=>matches(fromCard(card),{query:$("ht-search")?.value||"",area:$("ht-area")?.value||"",stars:$("ht-stars")?.value||"",feature:$("ht-feature")?.value||"",savedOnly,saved:state.saved}));
  if($("ht-grid")){const show=new Set(list.slice(0,visible));cards.forEach(card=>card.hidden=!show.has(card));$("ht-count").textContent=String(list.length);$("ht-empty").hidden=list.length!==0;$("ht-more").hidden=list.length<=visible;}
 }
 function renderCompare(){const box=$("ht-compare-content");if(!box)return;box.replaceChildren();if(!state.compare.length)return;
 const wrap=make("div",undefined,"ht-table-wrap"),table=make("table",undefined,"ht-table"),thead=make("thead"),header=make("tr");header.append(make("th",t.facts));
 state.compare.forEach(id=>{const h=db.get(id);const th=make("th");th.append(anchor(id,h?.name||id));header.append(th);});thead.append(header);table.append(thead);
 const tbody=make("tbody");const rows=[[t.area,h=>c.areas[h.area]||t.unknown],[t.stars,h=>h.stars?String(h.stars)+" ★":t.unknown],[t.features,h=>h.features?.map(x=>c.features[x]).filter(Boolean).join(" · ")||t.unknown],[t.roomcount,h=>h.rooms?String(h.rooms):t.unknown],[t.airport,h=>h.airport?String(h.airport)+" km":t.unknown]];
 for(const [label,fn] of rows){const tr=make("tr");const th=make("th",label);th.scope="row";tr.append(th);state.compare.forEach(id=>tr.append(make("td",fn(db.get(id)||{}))));tbody.append(tr);}
 const tr=make("tr");tr.append(make("th",t.remove));state.compare.forEach(id=>{const td=make("td"),b=make("button",t.remove,"ht-btn");b.type="button";b.dataset.compare=id;td.append(b);tr.append(td);});tbody.append(tr);table.append(tbody);wrap.append(table);box.append(wrap);
 }
 function refresh(){root.querySelectorAll("[data-save]").forEach(b=>{const on=state.saved.includes(b.dataset.save);b.textContent=on?t.saved:t.save;b.setAttribute("aria-pressed",String(on));});
 root.querySelectorAll("[data-compare]").forEach(b=>{const on=state.compare.includes(b.dataset.compare);b.setAttribute("aria-pressed",String(on));});
 root.querySelectorAll("[data-choose]").forEach(b=>{const on=state.hotel===b.dataset.choose;b.textContent=on?t.saved:t.selecthotel;b.setAttribute("aria-pressed",String(on));});
 const selected=$("ht-chosen");if(selected){selected.replaceChildren();if(state.hotel)selected.append(anchor(state.hotel,db.get(state.hotel)?.name||state.hotel));else selected.textContent=t.none;}
 const search=$("ht-plan-search");if(search){const h=db.get(state.hotel);search.hidden=!(h&&state.plan);if(!search.hidden)search.href=bookingURL(h.name+" "+(c.areas[h.area]||"")+" Egypt",state.plan);else search.removeAttribute("href");}
 if($("ht-detail-dates"))$("ht-detail-dates").textContent=state.plan?state.plan.arrival+" – "+state.plan.departure+" · "+String(dates(state.plan.arrival,state.plan.departure))+" "+t.nights:"";
 if($("ht-booking"))$("ht-booking").href=bookingURL($("ht-booking").dataset.booking,state.plan);
 renderCompare();refreshCards(false);
 }
 function ageInputs(values){const target=$("ht-ages");if(!target)return;const amount=Math.min(8,Math.max(0,Math.floor(Number($("ht-children").value)||0)));const old=values||Array.from(target.querySelectorAll("input")).map(x=>x.value);
 target.replaceChildren();for(let i=0;i<amount;i++){const label=make("label",t.age+" "+String(i+1));const inp=make("input");inp.type="number";inp.min="0";inp.max="17";inp.required=true;inp.inputMode="numeric";inp.value=old[i]??"";label.append(inp);target.append(label);}
 }
 function restorePlan(){if(!$("ht-form"))return;const p=state.plan;$("ht-in").value=p?.arrival||"";$("ht-out").value=p?.departure||"";$("ht-adults").value=p?.adults??2;$("ht-children").value=p?.children??0;$("ht-rooms").value=p?.rooms??1;$("ht-currency").value=p?.currency||"EUR";ageInputs(p?.ages||[]);$("ht-nights").textContent=p?String(dates(p.arrival,p.departure))+" "+t.nights:"";}
 root.addEventListener("click",event=>{const b=event.target.closest("button");if(!b)return;const id=b.dataset.save||b.dataset.compare||b.dataset.choose;if(id&&!db.has(id)&&!state.compare.includes(id)&&!state.saved.includes(id))return;
  if(b.dataset.save){state.saved=state.saved.includes(id)?state.saved.filter(x=>x!==id):[...state.saved,id].slice(0,500);persist();refresh();}
  if(b.dataset.compare){if(state.compare.includes(id))state.compare=state.compare.filter(x=>x!==id);else if(state.compare.length<LIMIT)state.compare.push(id);else{message(t.comparelimit);return;}persist();refresh();if(c.hotel&&!storageError)message(t.saved+" · "+t.compare);}
  if(b.dataset.choose){state.hotel=id;persist();refresh();if(!storageError)message(t.saved+" · "+t.plan);}
 });
 for(const id of ["ht-search","ht-area","ht-stars","ht-feature"])$(id)?.addEventListener(id==="ht-search"?"input":"change",()=>refreshCards(true));
 $("ht-more")?.addEventListener("click",()=>{visible+=24;refreshCards(false);});
 $("ht-saved-only")?.addEventListener("click",()=>{savedOnly=!savedOnly;$("ht-saved-only").setAttribute("aria-pressed",String(savedOnly));refreshCards(true);});
 $("ht-reset")?.addEventListener("click",()=>{for(const id of ["ht-search","ht-area","ht-stars","ht-feature"])if($(id)&&!$(id).disabled)$(id).value="";savedOnly=false;$("ht-saved-only").setAttribute("aria-pressed","false");refreshCards(true);});
 $("ht-clear-compare")?.addEventListener("click",()=>{state.compare=[];persist();refresh();});
 $("ht-children")?.addEventListener("change",()=>ageInputs());
 $("ht-clear-plan")?.addEventListener("click",()=>{state.plan=null;state.hotel="";persist();restorePlan();refresh();$("ht-plan-status").textContent=t.clear;});
 $("ht-form")?.addEventListener("submit",event=>{event.preventDefault();const p={arrival:$("ht-in").value,departure:$("ht-out").value,adults:+$("ht-adults").value,children:+$("ht-children").value,rooms:+$("ht-rooms").value,currency:$("ht-currency").value,ages:Array.from($("ht-ages").querySelectorAll("input")).map(x=>x.value===""?NaN:+x.value)};
 if(!valid(p)){$("ht-plan-status").textContent=t.invalid;return;}state.plan=p;persist();refresh();$("ht-plan-status").textContent=storageError?t.storage:t.saved;$("ht-nights").textContent=String(dates(p.arrival,p.departure))+" "+t.nights;});
 restorePlan();refresh();
 // Only hotel pages fetch the compact directory; no API credentials or rate requests are made.
 if(fetcher)fetcher(c.dataPath).then(r=>{if(!r.ok)throw Error();return r.json();}).then(data=>{if(data.version!==1||!Array.isArray(data.hotels))throw Error();for(const h of data.hotels)if(h&&typeof h.id==="string"&&typeof h.name==="string")db.set(h.id,h);state.saved=state.saved.filter(id=>db.has(id));state.compare=state.compare.filter(id=>db.has(id));if(state.hotel&&!db.has(state.hotel))state.hotel="";refresh();}).catch(()=>{});
}
if(typeof module!=="undefined"&&module.exports)module.exports={normalize,matches,dates,valid,sanitize,bookingURL};
if(typeof document!=="undefined"){let storage;try{storage=window.localStorage;}catch(_){}boot(document,storage,window.fetch?.bind(window));}
})();
