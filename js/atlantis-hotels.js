(function(){
"use strict";
const KEY="atlantis-hotel-explorer-v1",LIMIT=3,CURRENCIES=["EUR","USD","EGP","GBP","PLN","CZK","TRY"];
function normalize(s){return String(s??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim();}
// Shared interface strings for all ten published languages.
const UI={
 en:["Add a feature","All selected features must be listed","Sort by","Name A–Z","Published stars: high to low","Listed","No hotels selected yet","Remove filter"],
 de:["Merkmal hinzufügen","Alle gewählten Merkmale müssen aufgeführt sein","Sortieren nach","Name A–Z","Veröffentlichte Sterne: absteigend","Aufgeführt","Noch keine Hotels ausgewählt","Filter entfernen"],
 ru:["Добавить удобство","Все выбранные удобства должны быть указаны","Сортировка","Название А–Я","Звёзды: по убыванию","Указано","Отели пока не выбраны","Удалить фильтр"],
 fr:["Ajouter un équipement","Tous les équipements choisis doivent être indiqués","Trier par","Nom A–Z","Étoiles publiées : décroissant","Indiqué","Aucun hôtel sélectionné","Retirer le filtre"],
 pl:["Dodaj udogodnienie","Wszystkie wybrane udogodnienia muszą być wymienione","Sortuj według","Nazwa A–Z","Gwiazdki: malejąco","Wymieniono","Nie wybrano jeszcze hoteli","Usuń filtr"],
 it:["Aggiungi un servizio","Tutti i servizi scelti devono essere indicati","Ordina per","Nome A–Z","Stelle pubblicate: decrescente","Indicato","Nessun hotel selezionato","Rimuovi filtro"],
 es:["Añadir un servicio","Todos los servicios elegidos deben estar indicados","Ordenar por","Nombre A–Z","Estrellas publicadas: descendente","Indicado","Aún no hay hoteles seleccionados","Quitar filtro"],
 ar:["أضف ميزة","يجب أن تكون جميع المزايا المختارة مذكورة","الترتيب حسب","الاسم أبجديًا","التصنيف المنشور: الأعلى أولًا","مذكورة","لم تختر فنادق بعد","إزالة الفلتر"],
 cs:["Přidat vybavení","Všechno vybrané vybavení musí být uvedeno","Řadit podle","Název A–Z","Hvězdy: sestupně","Uvedeno","Zatím nejsou vybrány hotely","Odebrat filtr"],
 tr:["Özellik ekle","Seçili tüm özellikler belirtilmiş olmalıdır","Sırala","Ad A–Z","Yayımlanmış yıldız: azalan","Belirtilmiş","Henüz otel seçilmedi","Filtreyi kaldır"]
};
const SHARE={
 en:["Copy comparison link","Link copied","Choose a hotel to compare","Source"],
 de:["Vergleichslink kopieren","Link kopiert","Hotel zum Vergleich auswählen","Quelle"],
 ru:["Скопировать ссылку сравнения","Ссылка скопирована","Выберите отель для сравнения","Источник"],
 fr:["Copier le lien de comparaison","Lien copié","Choisir un hôtel à comparer","Source"],
 pl:["Kopiuj link do porównania","Link skopiowany","Wybierz hotel do porównania","Źródło"],
 it:["Copia il link del confronto","Link copiato","Scegli un hotel da confrontare","Fonte"],
 es:["Copiar enlace de comparación","Enlace copiado","Elige un hotel para comparar","Fuente"],
 ar:["انسخ رابط المقارنة","تم نسخ الرابط","اختار فندق للمقارنة","المصدر"],
 cs:["Zkopírovat odkaz na srovnání","Odkaz zkopírován","Vyberte hotel k porovnání","Zdroj"],
 tr:["Karşılaştırma bağlantısını kopyala","Bağlantı kopyalandı","Karşılaştırmak için otel seçin","Kaynak"]
};
function sharedComparison(url) {
 const value=new URL(url).searchParams.get("compare");
 return value===null?null:list(value.split(","),LIMIT);
}
function comparisonURL(dataURL,ids) {
 const url=new URL("../hotels/index.html",dataURL);
 url.searchParams.set("compare",list(ids,LIMIT).join(","));
 url.hash="ht-comparison";
 return url.href;
}
function matches(h,filters){return (!filters.query||normalize(h.search).includes(normalize(filters.query)))&&(!filters.area||h.area===filters.area)&&(!filters.district||h.district===filters.district)&&(!filters.stars||String(h.stars)===filters.stars)&&(!filters.feature||h.features.includes(filters.feature))&&(!filters.features||filters.features.every(f=>h.features.includes(f)))&&(!filters.savedOnly||filters.saved.includes(h.id));}
function districtOptions(hotels,area,collator){
 return [...new Set(hotels.filter(h=>!area||h.area===area).map(h=>h.district).filter(Boolean))].sort(collator.compare);
}
function compareHotels(x,y,mode,collator){return (mode==="stars"?y.stars-x.stars:0)||collator.compare(x.name,y.name);}
function list(x,max){return Array.isArray(x)?[...new Set(x.filter(v=>typeof v==="string"&&/^[a-z0-9-]+$/.test(v)))].slice(0,max):[];}
function dates(a,b){if(!/^\d{4}-\d{2}-\d{2}$/.test(a)||!/^\d{4}-\d{2}-\d{2}$/.test(b))return 0;const x=new Date(a+"T00:00:00Z"),y=new Date(b+"T00:00:00Z");if(!Number.isFinite(+x)||!Number.isFinite(+y)||x.toISOString().slice(0,10)!==a||y.toISOString().slice(0,10)!==b)return 0;return Math.max(0,(y-x)/86400000);}
function valid(p){return !!p&&dates(p.arrival,p.departure)>0&&Number.isInteger(p.adults)&&p.adults>=1&&p.adults<=20&&Number.isInteger(p.children)&&p.children>=0&&p.children<=8&&Number.isInteger(p.rooms)&&p.rooms>=1&&p.rooms<=10&&Array.isArray(p.ages)&&p.ages.length===p.children&&p.ages.every(n=>Number.isInteger(n)&&n>=0&&n<=17)&&CURRENCIES.includes(p.currency);}
function sanitize(o){o=o&&typeof o==="object"?o:{};const hotel=typeof o.hotel==="string"&&/^[a-z0-9-]+$/.test(o.hotel)?o.hotel:"";return {saved:list(o.saved,500),compare:list(o.compare,LIMIT),hotel,plan:valid(o.plan)?o.plan:null};}
function bookingURL(query,p){const u=new URL("https://www.booking.com/searchresults.html");u.searchParams.set("ss",query);if(valid(p)){for(const [k,v] of Object.entries({checkin:p.arrival,checkout:p.departure,group_adults:p.adults,group_children:p.children,no_rooms:p.rooms,selected_currency:p.currency}))u.searchParams.set(k,String(v));p.ages.forEach(age=>u.searchParams.append("age",String(age)));}return u.href;}
function boot(doc,store,fetcher){
 const root=doc.getElementById("hotel-explorer"),config=doc.getElementById("ht-config");if(!root||!config)return;
 const c=JSON.parse(config.textContent),t=c.labels,$=id=>doc.getElementById(id);
 const ui=UI[c.lang]||UI.en, share=SHARE[c.lang]||SHARE.en;
 let state=sanitize(null),db=new Map(),visible=24,savedOnly=false,storageError=false;
 const selectedFeatures=new Set();
 const cardData=new Map();
 let sortMode="name",chips,compareJump,districtSelect,hotelSelect,copyButton,copyField;
 const collator=new Intl.Collator(c.lang||"en",{sensitivity:"base",numeric:true});
 const notice=doc.createElement("p");notice.className="ht-notice";notice.setAttribute("role","status");notice.hidden=true;root.prepend(notice);
 function message(str){notice.hidden=false;notice.textContent=str;}
 try{state=sanitize(JSON.parse(store.getItem(KEY)||"{}"));}catch(_){storageError=true;message(t.storage);}
 function persist(){try{store.setItem(KEY,JSON.stringify(state));}catch(_){storageError=true;message(t.storage);}}
 const cards=Array.from(root.querySelectorAll("[data-hotel]"));
 function fromCard(card){return {id:card.dataset.hotel,area:card.dataset.area,stars:+card.dataset.stars,features:card.dataset.features.split(",").filter(Boolean),district:card.dataset.district||"",search:card.dataset.search,name:card.querySelector("h3").textContent.trim()};}
 cards.forEach(card=>{let h=fromCard(card);db.set(h.id,h);cardData.set(card,h);});
 const requested=$("ht-comparison")?sharedComparison(doc.location.href):null;
 if(requested?.length){const available=requested.filter(id=>db.has(id));if(available.length)state.compare=available;}
 if(c.hotel){const h=root.querySelector("h1");if(h)db.set(c.hotel,{id:c.hotel,name:h.textContent.trim(),area:"",stars:0,features:[]});}
 const href=id=>c.prefix+"hotels/"+id+".html";
 function make(tag,s,cls){const el=doc.createElement(tag);if(s!==undefined)el.textContent=s;if(cls)el.className=cls;return el;}
 function anchor(id,label){const a=make("a",label,"ht-btn");a.href=href(id);return a;}
 function choiceButton(id){const b=make("button",t.selecthotel,"ht-btn ht-choose");b.type="button";b.dataset.choose=id;return b;}
 function renderFeatureChips(){
  if(!chips)return;
  chips.replaceChildren();
  for(const f of selectedFeatures){const b=make("button",c.features[f]+" ×","ht-btn ht-filter-chip");b.type="button";b.dataset.removeFeature=f;b.setAttribute("aria-label",ui[7]+": "+c.features[f]);chips.append(b);}
  const select=$("ht-feature");for(const o of select.options)if(o.value)o.disabled=selectedFeatures.has(o.value);
 }
 function option(value,label){const el=make("option",label);el.value=value;return el;}
 function comparisonControls(){
  const box=$("ht-compare-content");
  if(!box)return;
  const fields=make("div",undefined,"ht-fields"),label=make("label",share[2]);
  hotelSelect=make("select");label.append(hotelSelect);fields.append(label);
  hotelSelect.addEventListener("change",()=>{
   if(!hotelSelect.value||!db.has(hotelSelect.value)||state.compare.length>=LIMIT)return;
   state.compare.push(hotelSelect.value);persist();refresh();
  });
  const actions=make("div",undefined,"ht-actions");
  copyButton=make("button",share[0],"ht-btn");copyButton.type="button";actions.append(copyButton);
  copyField=make("input");copyField.type="url";copyField.readOnly=true;copyField.hidden=true;copyField.dir="ltr";
  copyField.setAttribute("aria-label",share[0]);fields.append(copyField);
  copyButton.addEventListener("click",async()=>{
   const url=comparisonURL(new URL(c.dataPath,doc.location.href),state.compare);
   try{await doc.defaultView.navigator.clipboard.writeText(url);message(share[1]);}
   catch(_){copyField.value=url;copyField.hidden=false;copyField.focus();copyField.select();}
  });
  box.before(fields,actions);
 }
 function updateDistricts(){
  if(!districtSelect)return;
  const selected=districtSelect.value;
  const districts=districtOptions([...cardData.values()],$("ht-area")?.value||"",collator);
  districtSelect.replaceChildren(option("",t.all),...districts.map(d=>option(d,d)));
  districtSelect.value=districts.includes(selected)?selected:"";
  districtSelect.disabled=!districts.length;
 }
 function enhanceDirectory(){
  const filter=$("ht-filter"),feature=$("ht-feature");if(!filter||!feature||!$("ht-grid"))return;
  feature.options[0].textContent=ui[0];
  const featureLabel=feature.closest("label");
  const hint=make("small",ui[1],"ht-filter-hint");hint.id="ht-feature-hint";feature.setAttribute("aria-describedby",hint.id);
  featureLabel.append(hint);
  chips=make("div",undefined,"ht-filter-chips");chips.setAttribute("role","group");chips.setAttribute("aria-label",t.features);featureLabel.parentElement.after(chips);
  const sortLabel=make("label",ui[2]),sort=make("select");sort.id="ht-sort";
  for(const [value,label] of [["name",ui[3]],["stars",ui[4]]]){const option=make("option",label);option.value=value;sort.append(option);}
  sortLabel.append(sort);featureLabel.parentElement.append(sortLabel);
  if([...cardData.values()].some(h=>h.district)){
   const label=make("label",t.district);districtSelect=make("select");districtSelect.id="ht-district";
   label.append(districtSelect);featureLabel.parentElement.append(label);
   updateDistricts();
   districtSelect.addEventListener("change",()=>refreshCards(true));
  }
  compareJump=make("a",t.compare,"ht-btn ht-compare-jump");compareJump.href="#ht-comparison";compareJump.hidden=true;filter.querySelector(".ht-actions").append(compareJump);
  for(const card of cards){const actions=card.querySelector(".ht-actions");if(!actions)continue;actions.append(choiceButton(card.dataset.hotel));const link=make("a",t.compare,"ht-btn ht-card-compare-link");link.href="#ht-comparison";link.hidden=true;actions.append(link);}
  feature.addEventListener("change",()=>{if(feature.value&&c.features[feature.value])selectedFeatures.add(feature.value);feature.value="";renderFeatureChips();refreshCards(true);});
  sort.addEventListener("change",()=>{sortMode=sort.value;refreshCards(true);});
 }
 function refreshCards(reset){
  if(reset)visible=24;
  const grid=$("ht-grid");if(!grid)return;
  const list=cards.filter(card=>matches(cardData.get(card),{query:$("ht-search")?.value||"",area:$("ht-area")?.value||"",district:districtSelect?.value||"",stars:$("ht-stars")?.value||"",features:[...selectedFeatures],savedOnly,saved:state.saved}));
  const compare=(a,b)=>compareHotels(cardData.get(a),cardData.get(b),sortMode,collator);
  list.sort(compare);
  // Move only when the visible ordering actually changes.
  const shown=list.slice(0,visible),show=new Set(shown);
  cards.forEach(card=>{card.hidden=!show.has(card);});
  const current=Array.from(grid.children).filter(el=>show.has(el));
  if(current.some((card,i)=>card!==shown[i])){const fragment=doc.createDocumentFragment();shown.forEach(card=>fragment.append(card));grid.append(fragment);}
  $("ht-count").textContent=String(list.length);$("ht-empty").hidden=list.length!==0;$("ht-more").hidden=list.length<=visible;
 }
 function renderCompare(){const box=$("ht-compare-content");if(!box)return;box.replaceChildren();if(!state.compare.length){box.append(make("p",ui[6]));return;}
 const wrap=make("div",undefined,"ht-table-wrap"),table=make("table",undefined,"ht-table"),thead=make("thead"),header=make("tr");header.append(make("th",t.facts));
 wrap.tabIndex=0;wrap.setAttribute("role","region");wrap.setAttribute("aria-label",t.compare);
 table.dataset.columns=String(state.compare.length);
 state.compare.forEach(id=>{const h=db.get(id);const th=make("th");th.append(anchor(id,h?.name||id));header.append(th);});thead.append(header);table.append(thead);
 const tbody=make("tbody"), hotels=state.compare.map(id=>db.get(id)||{});
 const rows=[[t.area,h=>c.areas[h.area]||t.unknown]];
 const facts=[[t.district,"district",String],[t.stars,"stars",v=>v+" ★"],[t.airport,"airport",v=>v+" km"],[t.roomcount,"rooms",String]];
 for(const [label,key,format] of facts)if(hotels.some(h=>h[key]))rows.push([label,h=>h[key]?format(h[key]):t.unknown]);
 const features=Object.keys(c.features).filter(f=>hotels.some(h=>h.features?.includes(f)));
 const count=f=>hotels.filter(h=>h.features?.includes(f)).length;
 features.sort((a,b)=>Number(selectedFeatures.has(b))-Number(selectedFeatures.has(a))||count(a)-count(b));
 for(const f of features)rows.push([c.features[f],h=>h.features?.includes(f)?"✓ "+ui[5]:t.unknown]);
 for(const [label,fn] of rows){const tr=make("tr");const th=make("th",label);th.scope="row";tr.append(th);state.compare.forEach(id=>tr.append(make("td",fn(db.get(id)||{}))));tbody.append(tr);}
 if(hotels.some(h=>h.source)){
  const tr=make("tr"),th=make("th",share[3]);th.scope="row";tr.append(th);
  for(const h of hotels){
   const td=make("td");
   if(typeof h.source==="string"&&h.source.startsWith("https://")){
    const a=make("a",share[3]);a.href=h.source;a.target="_blank";a.rel="noopener noreferrer";td.append(a);
   }else td.textContent=t.unknown;
   tr.append(td);
  }
  tbody.append(tr);
 }
 const choose=make("tr");choose.append(make("th",t.plan));state.compare.forEach(id=>{const td=make("td");td.append(choiceButton(id));choose.append(td);});tbody.append(choose);
 const tr=make("tr");tr.append(make("th",t.remove));state.compare.forEach(id=>{const td=make("td"),b=make("button",t.remove,"ht-btn");b.type="button";b.dataset.compare=id;td.append(b);tr.append(td);});tbody.append(tr);table.append(tbody);wrap.append(table);box.append(wrap);
 }
 function refresh(){
 if(hotelSelect){
  const available=[...db.values()].filter(h=>!state.compare.includes(h.id)).sort((a,b)=>collator.compare(a.name,b.name));
  hotelSelect.replaceChildren(option("",share[2]),...available.map(h=>option(h.id,h.name+" · "+(c.areas[h.area]||""))));
  hotelSelect.disabled=state.compare.length>=LIMIT;
  copyButton.hidden=state.compare.length<2;
  copyField.hidden=true;
 }
 renderCompare();root.querySelectorAll("[data-save]").forEach(b=>{const on=state.saved.includes(b.dataset.save);b.textContent=on?t.saved:t.save;b.setAttribute("aria-pressed",String(on));});
 root.querySelectorAll("[data-compare]").forEach(b=>{const on=state.compare.includes(b.dataset.compare);b.setAttribute("aria-pressed",String(on));});
 root.querySelectorAll("[data-choose]").forEach(b=>{const on=state.hotel===b.dataset.choose;b.textContent=on?t.chosen:t.selecthotel;b.setAttribute("aria-pressed",String(on));});
 if(compareJump){compareJump.hidden=!state.compare.length;compareJump.textContent=t.compare+" ("+state.compare.length+"/"+LIMIT+")";}
 for(const card of cards){const a=card.querySelector(".ht-card-compare-link");if(a){a.hidden=!state.compare.includes(card.dataset.hotel);a.textContent=t.compare+" ("+state.compare.length+"/"+LIMIT+")";}}
 const selected=$("ht-chosen");if(selected){selected.replaceChildren();if(state.hotel)selected.append(anchor(state.hotel,db.get(state.hotel)?.name||state.hotel));else selected.textContent=t.none;}
 const search=$("ht-plan-search");if(search){const h=db.get(state.hotel);search.hidden=!(h&&state.plan);if(!search.hidden)search.href=bookingURL(h.name+" "+(c.areas[h.area]||"")+" Egypt",state.plan);else search.removeAttribute("href");}
 if($("ht-detail-dates"))$("ht-detail-dates").textContent=state.plan?state.plan.arrival+" – "+state.plan.departure+" · "+String(dates(state.plan.arrival,state.plan.departure))+" "+t.nights:"";
 if($("ht-booking"))$("ht-booking").href=bookingURL($("ht-booking").dataset.booking,state.plan);
 refreshCards(false);
 }
 function ageInputs(values){const target=$("ht-ages");if(!target)return;const amount=Math.min(8,Math.max(0,Math.floor(Number($("ht-children").value)||0)));const old=values||Array.from(target.querySelectorAll("input")).map(x=>x.value);
 target.replaceChildren();for(let i=0;i<amount;i++){const label=make("label",t.age+" "+String(i+1));const inp=make("input");inp.type="number";inp.min="0";inp.max="17";inp.required=true;inp.inputMode="numeric";inp.value=old[i]??"";label.append(inp);target.append(label);}
 }
 function restorePlan(){if(!$("ht-form"))return;const p=state.plan;$("ht-in").value=p?.arrival||"";$("ht-out").value=p?.departure||"";$("ht-adults").value=p?.adults??2;$("ht-children").value=p?.children??0;$("ht-rooms").value=p?.rooms??1;$("ht-currency").value=p?.currency||"EUR";ageInputs(p?.ages||[]);$("ht-nights").textContent=p?String(dates(p.arrival,p.departure))+" "+t.nights:"";}
 root.addEventListener("click",event=>{const b=event.target.closest("button");if(!b)return;
  if(b.dataset.removeFeature){selectedFeatures.delete(b.dataset.removeFeature);renderFeatureChips();refreshCards(true);$("ht-feature")?.focus();return;}
  const id=b.dataset.save||b.dataset.compare||b.dataset.choose;if(id&&!db.has(id)&&!state.compare.includes(id)&&!state.saved.includes(id))return;
  if(b.dataset.save){state.saved=state.saved.includes(id)?state.saved.filter(x=>x!==id):[...state.saved,id].slice(0,500);persist();refresh();}
  if(b.dataset.compare){if(state.compare.includes(id))state.compare=state.compare.filter(x=>x!==id);else if(state.compare.length<LIMIT)state.compare.push(id);else{message(t.comparelimit);return;}persist();refresh();if(c.hotel&&!storageError)message(t.saved+" · "+t.compare);}
  if(b.dataset.choose){state.hotel=id;persist();refresh();if(!storageError)message(t.chosen+" · "+t.plan);const plan=$("ht-plan");if(plan){plan.tabIndex=-1;plan.focus({preventScroll:true});plan.scrollIntoView({block:"start"});}}
 });
 for(const id of ["ht-search","ht-stars"])$(id)?.addEventListener(id==="ht-search"?"input":"change",()=>refreshCards(true));
 $("ht-area")?.addEventListener("change",()=>{updateDistricts();refreshCards(true);});
 $("ht-more")?.addEventListener("click",()=>{visible+=24;refreshCards(false);});
 $("ht-saved-only")?.addEventListener("click",()=>{savedOnly=!savedOnly;$("ht-saved-only").setAttribute("aria-pressed",String(savedOnly));refreshCards(true);});
 $("ht-reset")?.addEventListener("click",()=>{for(const id of ["ht-search","ht-area","ht-stars","ht-feature","ht-district"])if($(id)&&!$(id).disabled)$(id).value="";savedOnly=false;selectedFeatures.clear();renderFeatureChips();updateDistricts();sortMode="name";if($("ht-sort"))$("ht-sort").value="name";$("ht-saved-only").setAttribute("aria-pressed","false");refreshCards(true);});
 $("ht-clear-compare")?.addEventListener("click",()=>{state.compare=[];persist();refresh();});
 $("ht-children")?.addEventListener("change",()=>ageInputs());
 $("ht-clear-plan")?.addEventListener("click",()=>{state.plan=null;state.hotel="";persist();restorePlan();refresh();$("ht-plan-status").textContent=t.clear;});
 $("ht-form")?.addEventListener("submit",event=>{event.preventDefault();const p={arrival:$("ht-in").value,departure:$("ht-out").value,adults:+$("ht-adults").value,children:+$("ht-children").value,rooms:+$("ht-rooms").value,currency:$("ht-currency").value,ages:Array.from($("ht-ages").querySelectorAll("input")).map(x=>x.value===""?NaN:+x.value)};
 if(!valid(p)){$("ht-plan-status").textContent=t.invalid;return;}state.plan=p;persist();refresh();$("ht-plan-status").textContent=storageError?t.storage:t.saved;$("ht-nights").textContent=String(dates(p.arrival,p.departure))+" "+t.nights;});
 enhanceDirectory();comparisonControls();restorePlan();refresh();
 // Only hotel pages fetch the compact directory; no API credentials or rate requests are made.
 if(fetcher)fetcher(c.dataPath).then(r=>{if(!r.ok)throw Error();return r.json();}).then(data=>{if(data.version!==1||!Array.isArray(data.hotels))throw Error();for(const h of data.hotels)if(h&&typeof h.id==="string"&&typeof h.name==="string")db.set(h.id,h);state.saved=state.saved.filter(id=>db.has(id));state.compare=state.compare.filter(id=>db.has(id));if(state.hotel&&!db.has(state.hotel))state.hotel="";refresh();}).catch(()=>{});
}
if(typeof module!=="undefined"&&module.exports)module.exports={normalize,matches,dates,valid,sanitize,bookingURL,compareHotels,districtOptions,sharedComparison,comparisonURL,UI};
if(typeof document!=="undefined"){let storage;try{storage=window.localStorage;}catch(_){}boot(document,storage,window.fetch?.bind(window));}
})();
