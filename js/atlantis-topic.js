/* Search within the actual static guide rows. All content exists without JavaScript. */
(() => {
 "use strict";
 const main=document.querySelector("main[data-atl-topic]");
 if(!main)return;
 const lang=document.documentElement.lang||"en";
 const fmt=new Intl.NumberFormat(lang,{numberingSystem:"latn",maximumFractionDigits:2});
 const nf=new Intl.NumberFormat("en-GB",{numberingSystem:"latn",minimumFractionDigits:2,maximumFractionDigits:2});
 const fx=window.ATLANTIS_FX;
 const valid=x=>typeof x==="number"&&Number.isFinite(x)&&x>0&&x<1e5;
 const date=x=>typeof x==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(x)&&Number.isFinite(Date.parse(x+"T00:00:00Z"));
 const ok=fx?.source==="Frankfurter"&&["EUR","USD"].every(c=>valid(fx.rates?.[c])&&date(fx.dates?.[c]));
 if(main.dataset.atlTopic==="price"){
  const rates=ok?{EGP:1,EUR:fx.rates.EUR,USD:fx.rates.USD}:{EGP:1};
  const stat=document.getElementById("topicRateStatus");
  if(ok){
    for(const c of ["EUR","USD"]){
      document.getElementById("topic"+c).textContent=nf.format(rates[c])+" EGP";
      const d=document.getElementById("topic"+c+"Date");d.textContent=fx.dates[c];d.dateTime=fx.dates[c];
    }
    const stale=["EUR","USD"].some(c=>Date.now()-Date.parse(fx.dates[c]+"T00:00:00Z")>3*864e5);
    stat.hidden=!stale;stat.textContent=stale?stat.dataset.stale:"";
  }else{stat.hidden=false;stat.textContent=stat.dataset.unavailable;}
  const symbol={EGP:"",EUR:"€",USD:"$"};
  for(const cell of main.querySelectorAll("td[data-base][data-target]")){
    const {base,target,min,max,approx}=cell.dataset;
    if(base===target)continue;
    const factor=valid(rates[base])&&valid(rates[target])?rates[base]/rates[target]:null;
    const el=cell.querySelector(".price-value");
    if(!factor||!el)continue;
    const a=fmt.format(Number(min)*factor),b=fmt.format(Number(max)*factor),s=symbol[target];
    el.textContent=(approx==="1"?"≈ ":"")+(a===b?s+a:s+a+"–"+s+b)+(target==="EGP"?" EGP":"");
  }
 }
 const input=document.getElementById("topicSearch"),empty=document.getElementById("topicEmpty");
 const norm=x=>String(x).toLocaleLowerCase(lang).normalize("NFD").replace(/\p{M}/gu,"").replace(/[أإآ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").replace(/ł/g,"l").replace(/ı/g,"i").replace(/ß/g,"ss");
 const sections=[...main.querySelectorAll(".topic-section")].map(s=>({s,rows:[...s.querySelectorAll("tbody tr")].map(r=>({r,q:norm(r.textContent+" "+(r.dataset.search||""))}))}));
 if(input){
   const filter=()=>{const words=norm(input.value.trim()).split(/\s+/).filter(Boolean);let found=0;
     for(const {s,rows} of sections){let n=0;for(const {r,q} of rows){r.hidden=!words.every(w=>q.includes(w));if(!r.hidden)n++}s.hidden=n===0;found+=n;}
     empty.hidden=found!==0;
   };
   input.addEventListener("input",filter);
 }
})();
