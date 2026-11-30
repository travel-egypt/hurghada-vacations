'use strict';
(()=>{
const f=document.getElementById('tr-form');if(!f)return;
const photo=document.getElementById('tr-airport-image');if(photo){const fallback=()=>{photo.src='/hurghada-vacations/assets/images/atlantis-transfer-airport-illustration.svg';document.getElementById('tr-photo-credit').hidden=true;};photo.addEventListener('error',fallback,{once:true});if(photo.complete&&!photo.naturalWidth)fallback();}
const data=JSON.parse(document.getElementById('tr-data').textContent);
const t=data.ui, routes=data.routes, $=id=>document.getElementById(id);
const route=$('tr-route'), dir=$('tr-dir'), vehicle=$('tr-vehicle'), pax=$('tr-pax'), trip=$('tr-trip'), result=$('tr-total');
const search=$('tr-search'), group=$('tr-group'), rows=[...document.querySelectorAll('[data-tr-route]')];
const fmt=n=>String(n);
const price=(r,v,m=1)=>{const a=r?.range?.[v];return !a?t.askPrice:a[0]===a[1]?'€'+fmt(a[0]*m):'€'+fmt(a[0]*m)+'–'+fmt(a[1]*m)};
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
 result.textContent=(!r||r.origin==='custom'||dir.value==='reverse'||n>15)?t.askPrice:price(r,Number(vehicle.value),trip.value==='return'?2:1);
}
function filter(){
 let q=search.value.trim().toLocaleLowerCase(),i=0;
 rows.forEach(row=>{const visible=(group.value==='all'||row.dataset.group===group.value)&&(!q||row.textContent.toLocaleLowerCase().includes(q));row.hidden=!visible;if(visible)i++;});
 $('tr-count').textContent=String(i)+' / '+String(rows.length);
}
search.addEventListener('input',filter);group.addEventListener('change',filter);
[route,dir,vehicle,pax,trip].forEach(el=>el.addEventListener('change',refresh));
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
 t.vehicleGuide+': '+vehicle.options[vehicle.selectedIndex].text,
 t.pax+': '+pax.value,t.date+': '+date.value,t.time+': '+$('tr-time').value,
 t.flight+': '+($('tr-flight').value||'—'),t.address+': '+$('tr-address').value,
 t.notes+': '+($('tr-notes').value||'—'),t.returnTrip+': '+trip.options[trip.selectedIndex].text+(trip.value==='return'?' · '+$('tr-back-date').value+' '+$('tr-back-time').value:''),
 t.market+': '+result.textContent,t.note].join('\n');
 window.location.href='https://wa.me/201557745501?text='+encodeURIComponent(msg);
});
refresh();filter();
})();
