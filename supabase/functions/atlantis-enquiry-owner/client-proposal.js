/* UI proposal, not linked to production admin. No localStorage/cache/analytics.
 * Existing admin auth lifecycle must call clear() on logout/identity change.
 */
export function createInboxClient({fetchImpl=fetch,endpoint,getSession,renderRows=()=>{},clearRows=()=>{}}){
 let generation=0, controller=null;
 function clear(){generation++;controller?.abort();controller=null;clearRows();}
 async function run(body){
   if(controller)controller.abort();
   const mine=++generation;controller=new AbortController();const signal=controller.signal;
   const session=await getSession();
   if(mine!==generation)return null;
   if(!session?.access_token){clear();return null;}
   try{
     const r=await fetchImpl(endpoint,{method:"POST",headers:{Authorization:"Bearer "+session.access_token,"Content-Type":"application/json"},body:JSON.stringify(body),signal,cache:"no-store",credentials:"omit"});
     if(mine!==generation)return null;
     if(r.status===401||r.status===403){clear();return null;}
     if(!r.ok)throw Error("inbox request failed");
     const data=await r.json();if(mine!==generation)return null;
     // Integrating admin must use textContent, never innerHTML, for guest data.
     if(body.action==="list"){if(data.code!=="listed"||!Array.isArray(data.rows))throw Error("invalid response");renderRows(data.rows,data.nextCursor);}
     else if(!(body.action==="status"&&data.code==="updated")&&!(body.action==="delete"&&data.code==="deleted"))throw Error("invalid response");
     return data;
   }catch(e){if(mine!==generation||signal.aborted)return null;throw e;}
 }
 return {list:(limit=25,cursor=null)=>run({action:"list",limit,cursor}),status:(id,status)=>run({action:"status",id,status}),remove:(id,confirmed)=>confirmed===true?run({action:"delete",id,confirm:true}):Promise.resolve(null),clear};
}
