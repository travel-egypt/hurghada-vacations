"use strict";
(() => {
 const currencies=["EGP","EUR","USD"], categories=["food","transport","tours","shopping","hotel","other"];
 const amount=(v,max=1e9)=>v!=="" && v!==null && Number.isFinite(Number(v)) && Number(v)>=0 && Number(v)<=max ? Number(v):null;
 const whole=(v,max)=>{const n=amount(v,max);return n!==null&&n>=1&&Number.isInteger(n)?n:null};
 const currency=v=>currencies.includes(v);
 const factor=(cur,fx)=>cur==="EGP"?1:currency(cur)&&Number.isFinite(fx?.rates?.[cur])&&fx.rates[cur]>0&&/^\d{4}-\d{2}-\d{2}$/.test(fx?.dates?.[cur]||"")?fx.rates[cur]:null;
 function convert(n,from,to,fx={}){
  if(amount(n)===null||!currency(from)||!currency(to))return null;
  if(from===to)return Number(n);
  const a=factor(from,fx),b=factor(to,fx);return a&&b?Number(n)*a/b:null;
 }
 function calculate(budget,entries,fx){
  const total={EGP:0,EUR:0,USD:0};
  let spent=0,partial=false;
  for(const e of entries){total[e.currency]+=e.amount;const v=convert(e.amount,e.currency,budget.currency,fx);if(v===null)partial=true;else spent+=v}
  const n=amount(budget.amount),d=whole(budget.days,366),p=whole(budget.people,100);
  return {total,spent:partial?null:spent,remaining:partial||n===null?null:n-spent,daily:n===null||d===null?null:n/d,perperson:n===null||d===null||p===null?null:n/d/p,partial};
 }
 function split(n,tip,people){n=amount(n);tip=amount(tip,100);people=whole(people,100);if(n===null||tip===null||people===null)return null;const total=n*(1+tip/100);return {total,each:total/people}}
 function currencyTotals(entries,date=null){
  const total={EGP:0,EUR:0,USD:0};for(const e of entries)if(!date||e.date===date)total[e.currency]+=e.amount;return total;
 }
 function totalText(entries,date,fmt,empty){
  const totals=currencyTotals(entries,date);return currencies.filter(c=>totals[c]>0).map(c=>fmt(totals[c],c)).join(" · ")||empty;
 }
 function report(entries,t,fmt,today){
  const lines=["ATLANTIS TOURS & EXPERIENCES",t.summary,"",t.today+": "+totalText(entries,today,fmt,t.emptyTotal),t.tripTotal+": "+totalText(entries,null,fmt,t.emptyTotal),"",t.entries+":"];
  if(!entries.length)lines.push(t.empty);
  else for(const e of [...entries].sort((a,b)=>b.date.localeCompare(a.date))){
   lines.push(e.date+" — "+t[e.category]+" — "+fmt(e.amount,e.currency)+(e.note?" — "+e.note:""));
  }
  return lines.join("\n");
 }
 function csvCell(v){let s=String(v);if(/^[\s\uFEFF]*[=+\-@\t\r]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"'}
 const validDate=v=>typeof v==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(v)&&!Number.isNaN(Date.parse(v))&&new Date(v).toISOString().slice(0,10)===v;
 const validExpense=e=>e&&typeof e.id==="string"&&currency(e.currency)&&categories.includes(e.category)&&typeof e.amount==="number"&&amount(e.amount)!==null&&e.amount>0&&validDate(e.date)&&typeof e.note==="string"&&e.note.length<=160;
 if(typeof module==="object"&&module.exports){module.exports={convert,calculate,split,csvCell,validDate,validExpense,currencyTotals,totalText,report};return}
 const $=id=>document.getElementById(id);
 const t=JSON.parse($("wallet-translations").textContent);
 const locale=document.documentElement.lang;
 const fx=window.ATLANTIS_FX||{};
 const storageKey="atlantis-travel-wallet-v1";
 const initial=()=>({budget:{amount:"",currency:"EUR",days:7,people:2},expenses:[],preferredCurrency:"EGP"});
 let state=initial(),editId=null,storageOK=true;
 try{
  const saved=JSON.parse(localStorage.getItem(storageKey)||"null");
  if(saved&&typeof saved==="object"){
   const b=saved.budget||{};
   if(currency(b.currency)&&whole(b.days,366)!==null&&whole(b.people,100)!==null&&(b.amount===""||amount(b.amount)!==null))state.budget=b;
   if(Array.isArray(saved.expenses))state.expenses=saved.expenses.filter(validExpense).slice(0,2000);
   state.preferredCurrency=currency(saved.preferredCurrency)?saved.preferredCurrency:state.expenses.at(-1)?.currency||"EGP";
  }
 }catch(_){storageOK=false}
 function persist(){
  try{localStorage.setItem(storageKey,JSON.stringify(state));storageOK=true}catch(_){storageOK=false}
  $("saved").textContent=storageOK?t.saved:t.storageError;
 }
 const fmt=(n,cur)=>n===null||!Number.isFinite(n)?"—":new Intl.NumberFormat(locale,{style:"currency",currency:cur,currencyDisplay:"code",numberingSystem:"latn",maximumFractionDigits:2}).format(n);
 const today=()=>{const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-")};
 function renderRates(){
  const el=$("rates-list");el.replaceChildren();let stale=false;
  for(const cur of ["EUR","USD"]){const row=document.createElement("div"),r=factor(cur,fx);row.textContent=r===null?"1 "+cur+" · "+t.unavailable:"1 "+cur+" = "+fmt(r,"EGP")+" · "+fx.dates[cur];el.append(row);
   if(r!==null&&(Date.now()-Date.parse(fx.dates[cur]))>4*86400000)stale=true;
  }
  $("rate-warning").textContent=[navigator.onLine===false&&["EUR","USD"].some(c=>factor(c,fx)!==null)?t.offlineRates:"",stale?t.stale:""].filter(Boolean).join(" ");
 }
 function renderBudget(){
  const b=state.budget,v=calculate(b,state.expenses,fx);
  for(const k of ["daily","perperson","spent","remaining"])$("out-"+k).textContent=fmt(v[k],b.currency);
  $("budget-status").textContent=v.partial?t.partial:v.remaining!==null&&v.remaining<0?t.over:"";
  $("out-remaining").classList.toggle("danger",v.remaining!==null&&v.remaining<0);
  const progress=$("budget-progress"),limit=amount(b.amount);
  progress.value=limit>0&&v.spent!==null?Math.min(100,v.spent/limit*100):0;
  progress.hidden=!(limit>0&&v.spent!==null);
  $("expense-totals").textContent=totalText(state.expenses,null,fmt,t.emptyTotal);
  $("today-totals").textContent=totalText(state.expenses,today(),fmt,t.emptyTotal);
  $("entry-count").textContent=String(state.expenses.length);
 }
 function renderConverter(){
  const n=amount($("conv-amount").value),from=$("conv-from").value,to=$("conv-to").value;
  const v=n===null?null:convert(n,from,to,fx);
  $("conv-result").textContent=v===null?(n===null?"—":t.unavailable):fmt(v,to);
 }
 function renderBill(){
  const result=split($("bill-amount").value,$("bill-tip").value,$("bill-people").value),cur=$("bill-currency").value;
  $("bill-total").textContent=fmt(result?result.total:null,cur);
  $("bill-each").textContent=fmt(result?result.each:null,cur);
 }
 function resetEntry(){
  editId=null;$("expense-form").reset();$("expense-currency").value=state.preferredCurrency;$("expense-category").value="other";$("expense-date").value=today();$("expense-details").open=false;$("expense-submit").textContent=t.add;$("expense-cancel").hidden=true;$("entry-status").textContent="";
 }
 function renderEntries(){
  const list=$("expense-list");list.replaceChildren();
  $("expense-empty").hidden=state.expenses.length!==0;
  $("export").disabled=state.expenses.length===0;
  for(const id of ["summary-copy","summary-share","summary-txt"])$(id).disabled=state.expenses.length===0;
  $("summary-text").textContent=report(state.expenses,t,fmt,today());
  for(const e of [...state.expenses].sort((a,b)=>b.date.localeCompare(a.date))){
   const li=document.createElement("li"),detail=document.createElement("div"),heading=document.createElement("strong"),sub=document.createElement("span"),actions=document.createElement("div");
   heading.textContent=t[e.category]+" · "+fmt(e.amount,e.currency);
   sub.textContent=e.date+(e.note?" · "+e.note:"");detail.append(heading,sub);actions.className="entry-actions";
   const edit=document.createElement("button"),del=document.createElement("button");
   edit.type=del.type="button";edit.textContent=t.edit;del.textContent=t.remove;
   edit.addEventListener("click",()=>{editId=e.id;for(const k of ["amount","currency","category","date","note"])$("expense-"+k).value=e[k];$("expense-submit").textContent=t.update;$("expense-cancel").hidden=false;$("expense-details").open=true;$("expenses").scrollIntoView({block:"start"});$("expense-amount").focus()});
   del.addEventListener("click",()=>{if(!confirm(t.confirmDelete))return;state.expenses=state.expenses.filter(x=>x.id!==e.id);if(editId===e.id)resetEntry();persist();renderEntries();renderBudget()});
   actions.append(edit,del);li.append(detail,actions);list.append(li);
  }
 }
 for(const k of ["amount","currency","days","people"])$("budget-"+k).value=state.budget[k];
 $("budget-form").addEventListener("submit",e=>e.preventDefault());
 $("budget-form").addEventListener("input",()=>{
  const b={amount:$("budget-amount").value,currency:$("budget-currency").value,days:whole($("budget-days").value,366),people:whole($("budget-people").value,100)};
  if((b.amount!==""&&amount(b.amount)===null)||b.days===null||b.people===null){$("budget-status").textContent=t.invalid;return}
  state.budget=b;persist();renderBudget();
 });
 $("converter-form").addEventListener("submit",e=>e.preventDefault());
 $("converter-form").addEventListener("input",renderConverter);
 $("bill-form").addEventListener("submit",e=>e.preventDefault());
 $("bill-form").addEventListener("input",renderBill);
 $("expense-form").addEventListener("submit",e=>{
  e.preventDefault();
  const entry={id:editId||((globalThis.crypto&&crypto.randomUUID)?crypto.randomUUID():Date.now()+"-"+Math.random()),amount:amount($("expense-amount").value),currency:$("expense-currency").value,category:$("expense-category").value,date:$("expense-date").value||today(),note:$("expense-note").value.trim()};
  if(!validExpense(entry)){ $("entry-status").textContent=t.invalid;return }
  const editing=!!editId;
  if(editId)state.expenses=state.expenses.map(old=>old.id===editId?entry:old);
  else{if(state.expenses.length>=2000){$("entry-status").textContent=t.storageError;return}state.expenses.push(entry)}
  state.preferredCurrency=entry.currency;resetEntry();persist();renderEntries();renderBudget();$("entry-status").textContent=storageOK?(editing?t.updated:t.added):t.storageError;
 });
 $("expense-cancel").addEventListener("click",resetEntry);
 $("expense-form").addEventListener("input",()=>{$("entry-status").textContent=""});
 function downloadText(filename,body,type){
  const url=URL.createObjectURL(new Blob(["\uFEFF"+body],{type}));
  const a=document.createElement("a");a.href=url;a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
 }
 const reportNow=()=>report(state.expenses,t,fmt,today());
 async function copySummary(){
  try{await navigator.clipboard.writeText(reportNow());$("summary-status").textContent=t.copied}
  catch(_){$("summary-status").textContent=t.copyFail}
 }
 $("summary-copy").addEventListener("click",copySummary);
 $("summary-share").addEventListener("click",async()=>{
  if(typeof navigator.share==="function"){
   try{await navigator.share({title:"Atlantis · "+t.summary,text:reportNow()});return}catch(err){if(err?.name==="AbortError")return}
  }
  await copySummary();
 });
 $("summary-txt").addEventListener("click",()=>downloadText("Atlantis-expenses.txt",reportNow(),"text/plain;charset=utf-8"));
 $("export").addEventListener("click",()=>{
  const rows=[[t.date,t.category,t.amount,t.currency,t.note],...state.expenses.map(e=>[e.date,t[e.category],e.amount.toFixed(2),e.currency,e.note])];
  downloadText("Atlantis-expenses.csv",rows.map(r=>r.map(csvCell).join(",")).join("\r\n"),"text/csv;charset=utf-8");
 });
 window.addEventListener("online",renderRates);window.addEventListener("offline",renderRates);
 // If the page stays open over midnight, reflect today's totals.
 window.addEventListener("pageshow",()=>{renderBudget();renderEntries()});
 resetEntry();renderRates();renderBudget();renderEntries();renderConverter();renderBill();$("saved").textContent=storageOK?t.saved:t.storageError;
})();
