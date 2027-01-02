-- Follow-up draft: tested core RPC remains unchanged; this additional binding needs staging SQL validation.
-- Do not populate the owner binding or grant login membership in production without approval.
create schema if not exists atlantis_private;
revoke all on schema atlantis_private from public,anon,authenticated,service_role;
create table if not exists atlantis_private.enquiry_owner_binding (
  singleton boolean primary key default true check (singleton),
  owner_id uuid not null references auth.users(id) on delete cascade
);
revoke all on atlantis_private.enquiry_owner_binding from public,anon,authenticated,service_role;
alter table atlantis_private.enquiry_owner_binding enable row level security;

do $$ begin
  if not exists (select 1 from pg_catalog.pg_roles where rolname='atl_enquiry_ingress') then
    create role atl_enquiry_ingress nologin nosuperuser nocreatedb nocreaterole noreplication nobypassrls;
  end if;
end $$;
grant usage on schema public to atl_enquiry_ingress;
revoke all on public.atlantis_enquiries from atl_enquiry_ingress;
revoke execute on function public.atl_accept_enquiry(uuid,uuid,text,jsonb) from public,anon,authenticated,service_role,atl_enquiry_ingress;
-- SECURITY DEFINER functions are not anonymous; the private binding must match the verified owner.
create or replace function public.atl_accept_enquiry_bound(
  p_owner uuid,p_request uuid,p_contact_hash text,p_payload jsonb
) returns text language plpgsql security definer set search_path='' as $$
declare bound_owner uuid;
begin
  select owner_id into bound_owner from atlantis_private.enquiry_owner_binding where singleton=true;
  if bound_owner is null or bound_owner is distinct from p_owner then return 'unavailable'; end if;
  return public.atl_accept_enquiry(bound_owner,p_request,p_contact_hash,p_payload);
end $$;
revoke all on function public.atl_accept_enquiry_bound(uuid,uuid,text,jsonb) from public,anon,authenticated,service_role;
grant execute on function public.atl_accept_enquiry_bound(uuid,uuid,text,jsonb) to atl_enquiry_ingress;
-- The owner config row is deliberately empty until the operator binds an independently verified auth.users owner.
-- Create the login via secure provider-managed UI; grant ONLY atl_enquiry_ingress to atl_enquiry_ingress_login.
-- Never grant the new login to another role and never grant it table access, admin membership, or raw RPC execution.
