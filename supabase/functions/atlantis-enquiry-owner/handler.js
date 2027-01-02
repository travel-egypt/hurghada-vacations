/* Contract prototype only. No index.ts/deployment or DB grant in this draft.
 * Inject verified Supabase Auth getUser(token) and narrowly scoped owner RPC adapters.
 */
const ORIGIN="https://atlantistoursegypt.com";
const UUID=/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const STATUSES=new Set(["new","reviewed","closed"]);
const FIELDS=["id","experience_key","preferred_date","guests","customer_name","contact_method","customer_contact","property_name","notes","locale","status","created_at","consent_at"];
export function createOwnerInboxHandler({owner,verifyUser,readBody,list,changeStatus,remove}){
 return async request=>{
  const headers={"Cache-Control":"no-store","Content-Type":"application/json; charset=utf-8","Vary":"Origin","X-Content-Type-Options":"nosniff","Access-Control-Allow-Origin":ORIGIN,"Access-Control-Allow-Methods":"POST, OPTIONS","Access-Control-Allow-Headers":"Authorization, Content-Type"};
  const reply=(status,data)=>new Response(JSON.stringify(data),{status,headers});
  if(request.headers.get("origin")!==ORIGIN)return reply(403,{code:"origin"});
  if(request.method==="OPTIONS")return new Response(null,{status:204,headers});
  if(request.method!=="POST")return reply(405,{code:"method"});
  if(!UUID.test(owner||"")||typeof verifyUser!=="function"||typeof readBody!=="function")return reply(503,{code:"unavailable"});
  const bearer=request.headers.get("authorization")||"";
  if(!/^Bearer [A-Za-z0-9._-]{20,8192}$/.test(bearer))return reply(401,{code:"unauthenticated"});
  let user;try{user=await verifyUser(bearer.slice(7));}catch{return reply(401,{code:"unauthenticated"});}
  if(!user?.id||!UUID.test(user.id))return reply(401,{code:"unauthenticated"});
  if(user.id.toLowerCase()!==owner.toLowerCase())return reply(403,{code:"forbidden"});
  if(!/^application\/json(?:\s*;|$)/i.test(request.headers.get("content-type")||""))return reply(415,{code:"content_type"});
  let body;try{body=await readBody(request,2048)}catch{return reply(400,{code:"invalid"});}
  if(!body||typeof body!=="object"||Array.isArray(body))return reply(400,{code:"invalid"});
  try{
    if(body.action==="list"){
      const limit=body.limit??25,cursor=body.cursor??null;
      if(!Number.isInteger(limit)||limit<1||limit>50||(cursor!==null&&(typeof cursor!=="string"||cursor.length>256||!/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.\d{1,6})?Z\|[a-f0-9-]{36}$/i.test(cursor))))return reply(400,{code:"invalid"});
      const data=await list({owner,limit,cursor});
      if(!Array.isArray(data?.rows)||data.rows.length>limit)return reply(503,{code:"unavailable"});
      const rows=data.rows.map(row=>Object.fromEntries(FIELDS.map(key=>[key,row[key]??null])));
      return reply(200,{code:"listed",rows,nextCursor:typeof data.nextCursor==="string"?data.nextCursor:null});
    }
    if(!UUID.test(body.id||""))return reply(400,{code:"invalid"});
    if(body.action==="status"&&STATUSES.has(body.status))return (await changeStatus({owner,id:body.id,status:body.status}))?reply(200,{code:"updated"}):reply(404,{code:"not_found"});
    if(body.action==="delete"&&body.confirm===true)return (await remove({owner,id:body.id}))?reply(200,{code:"deleted"}):reply(404,{code:"not_found"});
    return reply(400,{code:"invalid"});
  }catch{return reply(503,{code:"unavailable"});}
 };
}
