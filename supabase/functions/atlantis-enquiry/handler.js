/* Public intake MVP, deploy only after migration, secrets and Turnstile setup.
 * No bookings, payment, client prices or logs containing contact details. */
export const EXPERIENCES=new Set(["Hotel enquiry","Nile cruise enquiry","Tailor-made itinerary enquiry","orange-bay","mahmya-island","abu-dabbab-bay","hula-hula-island","eden-island","paradise-island","quad-bike-safari","cairo-day-trip","airport-and-private-transfers","aswan-trip","bedouin-village-experience","dolphin-watching-boat-trip","hurghada-city-tour","jeep-desert-safari","kitesurfing","kitesurfing-and-windsurfing","luxor-day-trip","magawish-island","parasailing","private-boat---yacht-trips","semi-submarine-and-glass-bottom-boat","spider-buggy-safari","bubble-maker","discover-scuba","scuba-diver","open-water-referral","open-water","open-water-upgrade","adventure-diver","advanced-open-water","emergency-first-response","rescue-diver","divemaster","nitrox","drift-diver","buoyancy","deep-diver","night-diver","wreck-diver","daily-diving","intro-diving","wreck-trips","special-dives","reef-snorkeling","marsaalam-shark-diving","abu-simbel","alexandria-city-tour","giza-pyramids","cairo-museums","Dolphin House Snorkeling","Windsurfing","Banana Boat & Sofa Ride","Jet Ski Adventure","Stand-Up Paddleboarding & Kayaking","Desert Sunset & Stargazing","Horse Riding Experience","Hurghada Marina & Waterfront","El Dahar Old Town & Local Markets","El Halaqa Fish Market Visit","West Bank of Luxor","Dendera & Abydos Temples","Other / Help me choose"]);
const LOCALES=new Set(["en","ar","de","fr","it","es","pl","ru","cs","tr"]);
const UUID=/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const trim=(v,max)=>typeof v==="string"&&v.length<=max&&!/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(v)?v.trim():null;
const todayInCairo=()=>{const parts=Object.fromEntries(new Intl.DateTimeFormat("en",{timeZone:"Africa/Cairo",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date()).map(x=>[x.type,x.value]));return parts.year+"-"+parts.month+"-"+parts.day;};
export function validate(input,today=todayInCairo()){
 if(!input||typeof input!=="object"||Array.isArray(input)||input.consent!==true)return null;
 const experience=trim(input.experience,120),name=trim(input.name,100),contact=trim(input.contact,180),property=trim(input.property??"",150),notes=trim(input.notes??"",1000),date=trim(input.date??"",10),token=trim(input.token,2048);
 if(!EXPERIENCES.has(experience)||!name||!contact||property===null||notes===null||date===null||!token||!UUID.test(input.requestId||"")||!LOCALES.has(input.locale)||!["WhatsApp","Email"].includes(input.method)||!Number.isInteger(input.guests)||input.guests<1||input.guests>100)return null;
 if(date){if(!/^\d{4}-\d{2}-\d{2}$/.test(date)||date<today)return null;const parsed=new Date(date+"T00:00:00Z");if(!Number.isFinite(parsed.getTime())||parsed.toISOString().slice(0,10)!==date)return null;}
 let normalizedContact;
 if(input.method==="Email"){if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact))return null;normalizedContact=contact.toLowerCase();}
 else {if(!/^\+?[0-9 ()-]{7,25}$/.test(contact))return null;normalizedContact=contact.replace(/\D/g,"");if(normalizedContact.length<7||normalizedContact.length>15)return null;}
 return {requestId:input.requestId.toLowerCase(),token,hashInput:input.method+":"+normalizedContact,payload:{experience,date,guests:input.guests,name,method:input.method,contact,property,notes,locale:input.locale}};
}
async function hmacContact(secret,value){const encoder=new TextEncoder(),key=await crypto.subtle.importKey("raw",encoder.encode(secret),{name:"HMAC",hash:"SHA-256"},false,["sign"]);return Array.from(new Uint8Array(await crypto.subtle.sign("HMAC",key,encoder.encode(value))),b=>b.toString(16).padStart(2,"0")).join("");}
async function boundedBody(request,max=12000){if(!request.body)throw Error("body");const reader=request.body.getReader();let size=0,chunks=[];try{for(;;){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>max){await reader.cancel();throw Error("size");}chunks.push(value);}}finally{reader.releaseLock();}let bytes=new Uint8Array(size),offset=0;for(const c of chunks){bytes.set(c,offset);offset+=c.byteLength;}return JSON.parse(new TextDecoder("utf-8",{fatal:true}).decode(bytes));}
export function createHandler({env,fetchImpl=fetch,hashContact=hmacContact,readBody=boundedBody,ResponseClass=Response,today=todayInCairo}){
 return async function handler(request){
  const origin=request.headers.get("origin"), allowed=env("ATLANTIS_ENQUIRY_ORIGIN")||"https://atlantistoursegypt.com";
  const headers={"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store","Vary":"Origin","X-Content-Type-Options":"nosniff","Access-Control-Allow-Origin":allowed,"Access-Control-Allow-Methods":"POST, OPTIONS","Access-Control-Allow-Headers":"Content-Type"};
  const reply=(status,code)=>new ResponseClass(JSON.stringify({ok:status===200,code}),{status,headers});
  if(origin!==allowed)return reply(403,"origin");
  if(request.method==="OPTIONS")return new ResponseClass(null,{status:204,headers});
  if(request.method!=="POST")return reply(405,"method");
  if(!/^application\/json(?:\s*;|$)/i.test(request.headers.get("content-type")||""))return reply(415,"content_type");
  const owner=env("ATLANTIS_ENQUIRY_OWNER_ID"),secret=env("ATLANTIS_TURNSTILE_SECRET"),hashSecret=env("ATLANTIS_ENQUIRY_HMAC_SECRET"),base=env("SUPABASE_URL"),service=env("SUPABASE_SERVICE_ROLE_KEY"),hostname=env("ATLANTIS_ENQUIRY_HOSTNAME")||"atlantistoursegypt.com";
  if(!UUID.test(owner||"")||!secret||!hashSecret||hashSecret.length<32||!base||!service)return reply(503,"unavailable");
  let validated;try{validated=validate(await readBody(request),today())}catch(_){return reply(400,"invalid");}
  if(!validated)return reply(400,"invalid");
  try{
   const ct=await fetchImpl("https://challenges.cloudflare.com/turnstile/v0/siteverify",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({secret,response:validated.token,idempotency_key:validated.requestId})});
   if(!ct.ok)return reply(503,"unavailable");const proof=await ct.json();
   if(proof.success!==true||proof.hostname!==hostname||proof.action!=="atl_enquiry")return reply(403,"verification");
   const hash=await hashContact(hashSecret,validated.hashInput);
   const res=await fetchImpl(base.replace(/\/$/,"")+"/rest/v1/rpc/atl_accept_enquiry",{method:"POST",headers:{"Content-Type":"application/json",apikey:service,Authorization:"Bearer "+service},body:JSON.stringify({p_owner:owner,p_request:validated.requestId,p_contact_hash:hash,p_payload:validated.payload})});
   if(!res.ok)return reply(503,"unavailable");const result=await res.json();
   if(result==="created"||result==="duplicate")return reply(200,"received");
   if(result==="limited")return reply(429,"rate_limited");
   if(result==="conflict")return reply(409,"conflict");
   return reply(503,"unavailable");
  }catch(_){return reply(503,"unavailable");}
 };
}
