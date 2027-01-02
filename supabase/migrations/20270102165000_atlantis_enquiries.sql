-- Staging only. Apply only to the verified Atlantis Supabase project.
-- A public enquiry is not a confirmed booking. No changes to public.bookings.
create table if not exists public.atlantis_enquiries (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  request_id uuid not null,
  contact_hash text not null check (contact_hash ~ '^[0-9a-f]{64}$'),
  experience_key text not null check (length(experience_key) between 1 and 120),
  preferred_date date,
  guests integer not null check (guests between 1 and 100),
  customer_name text not null check (length(customer_name) between 1 and 100),
  contact_method text not null check (contact_method in ('WhatsApp','Email')),
  customer_contact text not null check (length(customer_contact) between 3 and 180),
  property_name text not null default '' check (length(property_name)<=150),
  notes text not null default '' check (length(notes)<=1000),
  locale text not null check (locale in ('en','ar','de','fr','it','es','pl','ru','cs','tr')),
  consent_at timestamptz not null default now(),
  status text not null default 'new' check (status in ('new','reviewed','closed')),
  created_at timestamptz not null default now(),
  unique(owner_id,request_id)
);
alter table public.atlantis_enquiries enable row level security;
revoke all on public.atlantis_enquiries from public,anon,authenticated;
grant select,delete on public.atlantis_enquiries to authenticated;
grant update(status) on public.atlantis_enquiries to authenticated;
drop policy if exists atl_enquiry_owner_select on public.atlantis_enquiries;
create policy atl_enquiry_owner_select on public.atlantis_enquiries for select to authenticated using (owner_id=(select auth.uid()));
drop policy if exists atl_enquiry_owner_update on public.atlantis_enquiries;
create policy atl_enquiry_owner_update on public.atlantis_enquiries for update to authenticated using (owner_id=(select auth.uid())) with check(owner_id=(select auth.uid()));
drop policy if exists atl_enquiry_owner_delete on public.atlantis_enquiries;
create policy atl_enquiry_owner_delete on public.atlantis_enquiries for delete to authenticated using (owner_id=(select auth.uid()));
create index if not exists atl_enquiry_owner_time on public.atlantis_enquiries(owner_id,created_at desc);
create index if not exists atl_enquiry_contact_time on public.atlantis_enquiries(owner_id,contact_hash,created_at desc);

-- One server-only entry point. Atomic per-owner limits and idempotency.
-- The owner and hash are server-derived; never accept them from the public body.
create or replace function public.atl_accept_enquiry(
  p_owner uuid, p_request uuid, p_contact_hash text, p_payload jsonb
) returns text language plpgsql security definer set search_path='' as $$
declare existing public.atlantis_enquiries%rowtype;
begin
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(p_owner::text,0));
  select * into existing from public.atlantis_enquiries where owner_id=p_owner and request_id=p_request;
  if found then
    if existing.contact_hash=p_contact_hash and existing.experience_key=p_payload->>'experience' and existing.preferred_date is not distinct from nullif(p_payload->>'date','')::date
      and existing.guests=(p_payload->>'guests')::integer and existing.customer_name=p_payload->>'name'
      and existing.contact_method=p_payload->>'method' and existing.customer_contact=p_payload->>'contact'
      and existing.property_name=coalesce(p_payload->>'property','') and existing.notes=coalesce(p_payload->>'notes','') and existing.locale=p_payload->>'locale' then
      return 'duplicate';
    end if;
    return 'conflict';
  end if;
  if (select count(*) from public.atlantis_enquiries where owner_id=p_owner and created_at>=now()-interval '5 minutes')>=30
     or (select count(*) from public.atlantis_enquiries where owner_id=p_owner and contact_hash=p_contact_hash and created_at>=now()-interval '10 minutes')>=3 then
    return 'limited';
  end if;
  insert into public.atlantis_enquiries(owner_id,request_id,contact_hash,experience_key,preferred_date,guests,customer_name,contact_method,customer_contact,property_name,notes,locale)
  values(p_owner,p_request,p_contact_hash,p_payload->>'experience',nullif(p_payload->>'date','')::date,(p_payload->>'guests')::integer,p_payload->>'name',p_payload->>'method',p_payload->>'contact',coalesce(p_payload->>'property',''),coalesce(p_payload->>'notes',''),p_payload->>'locale');
  return 'created';
end $$;
revoke all on function public.atl_accept_enquiry(uuid,uuid,text,jsonb) from public,anon,authenticated;
grant execute on function public.atl_accept_enquiry(uuid,uuid,text,jsonb) to service_role;
