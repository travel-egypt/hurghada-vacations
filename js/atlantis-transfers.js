'use strict';
(()=>{
const f=document.getElementById('tr-form');if(!f)return;
const photo=document.getElementById('tr-airport-image');if(photo){const fallback=()=>{photo.src='/assets/images/atlantis-transfer-airport-illustration.svg';document.getElementById('tr-photo-credit').hidden=true;};photo.addEventListener('error',fallback,{once:true});if(photo.complete&&!photo.naturalWidth)fallback();}
const data=JSON.parse(document.getElementById('tr-data').textContent);
const t=data.ui, routes=data.routes, $=id=>document.getElementById(id);
const route=$('tr-route'), dir=$('tr-dir'), vehicle=$('tr-vehicle'), pax=$('tr-pax'), trip=$('tr-trip'), result=$('tr-total'), tier=$('tr-tier');
const search=$('tr-search'), group=$('tr-group'), rows=[...document.querySelectorAll('[data-tr-route]')];
const fmt=n=>String(n);
const price=(r,v,m=1,extra=0)=>{const a=r?.range?.[v];return !a?t.askPrice:a[0]===a[1]?'€'+fmt((a[0]+extra)*m):'€'+fmt((a[0]+extra)*m)+'–'+fmt((a[1]+extra)*m)};
const chosen=()=>routes.find(r=>r.id===route.value);
function refresh(){
 const n=Number(pax.value)||1; const minimum=n<=3?0:n<=8?1:2;
 for(let i=0;i<3;i++)vehicle.options[i].disabled=i<minimum;
 if(Number(vehicle.value)<minimum)vehicle.value=String(minimum);
 const r=chosen();
 const back=trip.value==='return';$('tr-back-date-wrap').hidden=!back;$('tr-back-time-wrap').hidden=!back;$('tr-back-date').required=back;$('tr-back-time').required=back;$('tr-back-date').min=$('tr-date').value||$('tr-date').min;
 // Custom and reverse/non-airport trips are quoted individually.
 if(r?.origin==='custom')dir.value='custom';
 else if(r?.origin==='city')dir.value='out';
 else if(dir.value==='custom')dir.value='out';
 dir.options[1].disabled=r?.origin!=='airport';
 dir.options[2].disabled=r?.origin!=='custom';
 const vipEligible=!!r&&n<=6&&Number(vehicle.value)<2;
 if(tier){tier.options[1].disabled=!vipEligible;if(!vipEligible)tier.value='standard';}
 const extra=tier?.value==='vip'?r.vip:0, multiplier=trip.value==='return'?2:1;
 if(!r||n>15){result.textContent=t.askPrice;}
 else {const estimate=price(r,Number(vehicle.value),multiplier,extra);
 result.textContent=(r.origin==='custom'||dir.value==='reverse'?t.from+' ':'')+estimate;
 if(extra)result.textContent+=' ('+t.vip+' +€'+extra*multiplier+')';}
}
function filter(){
 let q=search.value.trim().toLocaleLowerCase(),i=0;
 rows.forEach(row=>{const visible=(group.value==='all'||row.dataset.group===group.value)&&(!q||row.textContent.toLocaleLowerCase().includes(q));row.hidden=!visible;if(visible)i++;});
 $('tr-count').textContent=String(i)+' / '+String(rows.length);
}
search.addEventListener('input',filter);group.addEventListener('change',filter);
[route,dir,vehicle,pax,trip,tier].filter(Boolean).forEach(el=>el.addEventListener('change',refresh));
pax.addEventListener('input',refresh);$('tr-date').addEventListener('change',refresh);
document.querySelectorAll('[data-tr-select]').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();
 route.value=b.dataset.trSelect;dir.value='out';refresh();route.focus({preventScroll:true});$('tr-planner').scrollIntoView({block:'start',behavior:'auto'});
}));
const date=$('tr-date');const now=new Date();const y=now.getFullYear(),m=String(now.getMonth()+1).padStart(2,'0'),d=String(now.getDate()).padStart(2,'0');date.min=y+'-'+m+'-'+d;
f.addEventListener('submit',e=>{
 e.preventDefault();if(!f.reportValidity())return;
 const r=chosen();if(!r)return;
 const reversed=dir.value==='reverse', custom=r.origin==='custom';
 const msg=['Atlantis Tours & Experiences — '+t.title,t.quote,
 t.departure+': '+(custom?t.custom:reversed?r.name:r.originName),
 t.destination+': '+(custom?t.custom:reversed?r.originName:r.name),
 t.vehicleGuide+': '+vehicle.options[vehicle.selectedIndex].text, t.service+': '+(tier?.value==='vip'?t.vip:t.standard),
 t.pax+': '+pax.value,t.date+': '+date.value,t.time+': '+$('tr-time').value,
 t.flight+': '+($('tr-flight').value||'—'),t.address+': '+$('tr-address').value,
 t.notes+': '+($('tr-notes').value||'—'),t.returnTrip+': '+trip.options[trip.selectedIndex].text+(trip.value==='return'?' · '+$('tr-back-date').value+' '+$('tr-back-time').value:''),
 t.market+': '+result.textContent,t.note].join('\n');
 window.location.href='https://wa.me/201557745501?text='+encodeURIComponent(msg);
});
refresh();filter();
})();
