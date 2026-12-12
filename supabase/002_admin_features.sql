-- ════════════════════════════════════════════════════════════════
--  Admin features (run AFTER schema.sql)
--  Supabase → SQL Editor → New query → paste this file → Run.
--  Safe to re-run.
-- ════════════════════════════════════════════════════════════════


-- ── 1. Inbox: "replied" status and private notes ─────────────────
alter table public.messages add column if not exists replied boolean not null default false;
alter table public.messages add column if not exists notes text
  check (notes is null or char_length(notes) <= 2000);

-- Visitors still may only insert name/email/message/ip_hash (granted in schema.sql).
-- The admin may change only these three columns.
revoke update on public.messages from authenticated;
grant update (is_read, replied, notes) on public.messages to authenticated;


-- ── 2. Site settings: "Open to work" + current resume ───────────
create table if not exists public.site_settings (
  id                 smallint primary key default 1 check (id = 1),  -- exactly one row
  open_to_work       boolean not null default false,
  open_to_work_text  text not null default 'Open to new opportunities'
                     check (char_length(btrim(open_to_work_text)) between 1 and 80),
  resume_url         text check (resume_url is null or resume_url ~ '^https://'),
  resume_updated_at  timestamptz,
  updated_at         timestamptz not null default now()
);
insert into public.site_settings (id) values (1) on conflict do nothing;

alter table public.site_settings enable row level security;

drop policy if exists "Anyone can read site settings" on public.site_settings;
create policy "Anyone can read site settings"
  on public.site_settings for select to anon, authenticated using (true);

drop policy if exists "Admin can update site settings" on public.site_settings;
create policy "Admin can update site settings"
  on public.site_settings for update to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));

revoke all on public.site_settings from anon, authenticated;
grant select on public.site_settings to anon, authenticated;
grant update (open_to_work, open_to_work_text, resume_url, resume_updated_at, updated_at)
  on public.site_settings to authenticated;


-- ── 3. Editable site content (overrides src/data/content.js) ────
create table if not exists public.site_content (
  key         text primary key
              check (key in ('hero', 'about', 'skillGroups', 'experience', 'projects', 'education', 'leadership')),
  value       jsonb not null check (pg_column_size(value) < 200000),
  updated_at  timestamptz not null default now()
);

alter table public.site_content enable row level security;

drop policy if exists "Anyone can read site content" on public.site_content;
create policy "Anyone can read site content"
  on public.site_content for select to anon, authenticated using (true);

drop policy if exists "Admin can insert site content" on public.site_content;
create policy "Admin can insert site content"
  on public.site_content for insert to authenticated with check ((select public.is_admin()));

drop policy if exists "Admin can update site content" on public.site_content;
create policy "Admin can update site content"
  on public.site_content for update to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));

drop policy if exists "Admin can delete site content" on public.site_content;
create policy "Admin can delete site content"
  on public.site_content for delete to authenticated using ((select public.is_admin()));

revoke all on public.site_content from anon, authenticated;
grant select on public.site_content to anon, authenticated;
grant insert, update, delete on public.site_content to authenticated;


-- ── 4. Click / download tracking ────────────────────────────────
create table if not exists public.events (
  id          uuid primary key default gen_random_uuid(),
  type        text not null check (type in ('resume_download', 'project_click', 'link_click')),
  target      text check (target is null or char_length(target) <= 120),
  created_at  timestamptz not null default now()
);
create index if not exists events_type_created_idx on public.events (type, created_at desc);

alter table public.events enable row level security;

drop policy if exists "Public can record events" on public.events;
create policy "Public can record events"
  on public.events for insert to anon, authenticated with check (true);

drop policy if exists "Admin can read events" on public.events;
create policy "Admin can read events"
  on public.events for select to authenticated using ((select public.is_admin()));

drop policy if exists "Admin can delete events" on public.events;
create policy "Admin can delete events"
  on public.events for delete to authenticated using ((select public.is_admin()));

revoke all on public.events from anon, authenticated;
grant insert (type, target) on public.events to anon, authenticated;
grant select, delete on public.events to authenticated;

-- Cap volume so nobody can fill the table with junk.
create or replace function public.events_flood_guard()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if (select count(*) from public.events where created_at > now() - interval '10 minutes') >= 500 then
    raise exception 'Too many events' using errcode = 'P0001';
  end if;
  return new;
end;
$$;
revoke all on function public.events_flood_guard() from public, anon, authenticated;

drop trigger if exists events_flood_guard on public.events;
create trigger events_flood_guard before insert on public.events
  for each row execute function public.events_flood_guard();

-- Aggregated counts for the admin dashboard (returns nothing for non-admins).
create or replace function public.admin_event_summary(p_days integer default 30)
returns table (event_type text, event_target text, recent bigint, total bigint)
language sql stable security definer set search_path = '' as $$
  select e.type,
         coalesce(e.target, ''),
         count(*) filter (where e.created_at > now() - make_interval(days => greatest(p_days, 1))),
         count(*)
  from public.events e
  where (select public.is_admin())
  group by e.type, coalesce(e.target, '')
  order by 3 desc, 4 desc;
$$;
revoke all on function public.admin_event_summary(integer) from public, anon;
grant execute on function public.admin_event_summary(integer) to authenticated;


-- ── 5. Resume file storage ──────────────────────────────────────
-- Public bucket: anyone can download; only the admin can upload/replace/delete.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('resume', 'resume', true, 5242880, array['application/pdf'])
on conflict (id) do update
  set public = true,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Admin can read resume files" on storage.objects;
create policy "Admin can read resume files"
  on storage.objects for select to authenticated
  using (bucket_id = 'resume' and (select public.is_admin()));

drop policy if exists "Admin can upload resume files" on storage.objects;
create policy "Admin can upload resume files"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'resume' and (select public.is_admin()));

drop policy if exists "Admin can replace resume files" on storage.objects;
create policy "Admin can replace resume files"
  on storage.objects for update to authenticated
  using (bucket_id = 'resume' and (select public.is_admin()))
  with check (bucket_id = 'resume' and (select public.is_admin()));

drop policy if exists "Admin can delete resume files" on storage.objects;
create policy "Admin can delete resume files"
  on storage.objects for delete to authenticated
  using (bucket_id = 'resume' and (select public.is_admin()));
