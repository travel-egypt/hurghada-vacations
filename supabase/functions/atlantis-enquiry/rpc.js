// Server-only configuration and typed RPC adapter. Never load in the browser.
const REF=/^[a-z0-9]{20}$/;
const ROLE="atl_enquiry_ingress_login";
const UUID=/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
export function intakeConfig(env){
  // No dummy/test-mode escape hatch in this deployed handler.
  if(env("ATLANTIS_ENQUIRY_DEPLOYMENT")!=="production")return null;
  const ref=env("ATLANTIS_ENQUIRY_PROJECT_REF"),owner=env("ATLANTIS_ENQUIRY_OWNER_ID"),raw=env("ATLANTIS_ENQUIRY_DATABASE_URL");
  if(!REF.test(ref||"")||!UUID.test(owner||"")||env("SUPABASE_URL")!=="https://"+ref+".supabase.co"||!raw)return null;
  let url;try{url=new URL(raw)}catch{return null;}
  const direct=url.hostname==="db."+ref+".supabase.co"&&url.username===ROLE&&(url.port===""||url.port==="5432");
  const pool=/^[a-z0-9.-]+\.pooler\.supabase\.com$/.test(url.hostname)&&url.username===ROLE+"."+ref&&url.port==="6543";
  if(!["postgres:","postgresql:"].includes(url.protocol)||(!direct&&!pool)||url.pathname!=="/postgres"||!url.password||url.search||url.hash)return null;
  return {ref,owner:owner.toLowerCase(),url:raw,role:ROLE,ca:env("ATLANTIS_ENQUIRY_DB_CA")||null};
}
export function createIntakeStore({config,postgres}){
  if(!config)return null;
  // Pin verified TLS. If the provider CA is required, provision it securely;
  // never fall back to unverified TLS.
  const ssl=config.ca?{ca:config.ca,rejectUnauthorized:true}:"verify-full";
  const sql=postgres(config.url,{ssl,prepare:false,max:1,connect_timeout:10,idle_timeout:5,max_lifetime:60});
  return async ({owner,requestId,contactHash,payload})=>{
    if(owner.toLowerCase()!==config.owner)throw Error("owner mismatch");
    const identity=await sql`select current_user as role,
      has_table_privilege(current_user,'public.atlantis_enquiries','SELECT,INSERT,UPDATE,DELETE') as table_access,
      has_function_privilege(current_user,'public.atl_accept_enquiry(uuid,uuid,text,jsonb)','EXECUTE') as unbound_rpc,
      has_function_privilege(current_user,'public.atl_accept_enquiry_bound(uuid,uuid,text,jsonb)','EXECUTE') as bound_rpc`;
    if(identity[0]?.role!==config.role||identity[0]?.table_access!==false||identity[0]?.unbound_rpc!==false||identity[0]?.bound_rpc!==true)throw Error("role mismatch");
    // sql.json preserves an object rather than a double-encoded JSON string.
    const r=await sql`select public.atl_accept_enquiry_bound(${config.owner}::uuid,${requestId}::uuid,${contactHash}::text,${sql.json(payload)}::jsonb) as result`;
    return r[0]?.result;
  };
}
