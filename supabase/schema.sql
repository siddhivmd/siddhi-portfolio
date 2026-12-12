-- ════════════════════════════════════════════════════════════════
--  Portfolio backend schema
--  Run this whole file once in Supabase → SQL Editor → New query → Run.
--  It is safe to re-run: every statement is idempotent.
-- ════════════════════════════════════════════════════════════════


-- ── 1. Contact messages ──────────────────────────────────────────
create table if not exists public.messages (
  id          uuid primary key default gen_random_uuid(),
  name        text not null
              check (char_length(btrim(name)) between 2 and 100),
  email       text not null
              check (char_length(email) <= 254
                     and email ~* '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$'),
  message     text not null
              check (char_length(btrim(message)) between 10 and 5000),
  is_read     boolean not null default false,
  -- Salted SHA-256 of the sender's IP, used only for rate limiting.
  -- The raw IP address is never stored.
  ip_hash     text check (ip_hash is null or char_length(ip_hash) = 64),
  created_at  timestamptz not null default now()
);

create index if not exists messages_created_at_idx on public.messages (created_at desc);
create index if not exists messages_ip_hash_idx    on public.messages (ip_hash, created_at desc);


-- ── 2. Admins (only accounts listed here can use /admin) ─────────
create table if not exists public.admin_users (
  user_id uuid primary key references auth.users (id) on delete cascade
);

-- RLS on with no policies = nobody can read or change this table through the API.
alter table public.admin_users enable row level security;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.admin_users where user_id = (select auth.uid())
  );
$$;

revoke all on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated;


-- ── 3. Row Level Security on messages ───────────────────────────
alter table public.messages enable row level security;

drop policy if exists "Public can submit messages" on public.messages;
create policy "Public can submit messages"
  on public.messages for insert
  to anon, authenticated
  with check (is_read = false);

drop policy if exists "Admin can read messages" on public.messages;
create policy "Admin can read messages"
  on public.messages for select
  to authenticated
  using ((select public.is_admin()));

drop policy if exists "Admin can update messages" on public.messages;
create policy "Admin can update messages"
  on public.messages for update
  to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));

drop policy if exists "Admin can delete messages" on public.messages;
create policy "Admin can delete messages"
  on public.messages for delete
  to authenticated
  using ((select public.is_admin()));

-- Column-level privileges as a second layer behind RLS:
-- visitors may only write these four columns, and the admin may only change is_read.
revoke all on public.messages from anon, authenticated;
grant insert (name, email, message, ip_hash) on public.messages to anon, authenticated;
grant select, delete on public.messages to authenticated;
grant update (is_read) on public.messages to authenticated;


-- ── 4. Rate limiting ────────────────────────────────────────────
-- Used by the /api/contact function: how many messages has this (hashed) IP
-- sent in the last N minutes? Returns only a number, never message data.
create or replace function public.recent_message_count(p_ip_hash text, p_minutes integer default 10)
returns integer
language sql
stable
security definer
set search_path = ''
as $$
  select count(*)::integer
  from public.messages
  where ip_hash = p_ip_hash
    and created_at > now() - make_interval(mins => least(greatest(p_minutes, 1), 1440));
$$;

revoke all on function public.recent_message_count(text, integer) from public;
grant execute on function public.recent_message_count(text, integer) to anon, authenticated;

-- Backstop for anyone who skips the website and inserts directly with the public key:
-- caps total volume and repeated messages from one email address.
create or replace function public.messages_flood_guard()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if (select count(*) from public.messages
      where created_at > now() - interval '10 minutes') >= 30 then
    raise exception 'Too many messages right now. Please try again later.'
      using errcode = 'P0001';
  end if;

  if (select count(*) from public.messages
      where lower(email) = lower(new.email)
        and created_at > now() - interval '1 hour') >= 5 then
    raise exception 'Too many messages from this email address. Please try again later.'
      using errcode = 'P0001';
  end if;

  return new;
end;
$$;

revoke all on function public.messages_flood_guard() from public, anon, authenticated;

drop trigger if exists messages_flood_guard on public.messages;
create trigger messages_flood_guard
  before insert on public.messages
  for each row execute function public.messages_flood_guard();


-- ════════════════════════════════════════════════════════════════
--  5. Make YOUR account the admin  (run AFTER creating your user)
--  Supabase → Authentication → Users → Add user → Create new user
--  (use your email + a strong password, tick "Auto Confirm User").
--  Then run this, with your email:
-- ════════════════════════════════════════════════════════════════
-- insert into public.admin_users (user_id)
-- select id from auth.users where email = 'deshpandesiddhi13@gmail.com'
-- on conflict do nothing;
