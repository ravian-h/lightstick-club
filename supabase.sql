-- Lightstick club: plak dit hele bestand in Supabase > SQL Editor en klik op Run.
-- Eenmalig uitvoeren in een nieuw, leeg project.
begin;

create table public.clubs (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 40),
  code text not null unique,
  created_by uuid
);
create table public.fans (
  id uuid primary key references auth.users on delete cascade,
  club_id uuid references public.clubs on delete set null,
  nick text not null check (char_length(nick) between 1 and 24),
  bias text not null default '' check (char_length(bias) <= 40),
  song text not null default '' check (char_length(song) <= 80),
  color text not null default '#ff8fb8' check (color ~ '^#[0-9a-f]{6}$'),
  groups text[] not null default '{}' check (cardinality(groups) <= 60 and octet_length(groups::text) <= 4000),
  have text[] not null default '{}' check (cardinality(have) <= 300 and octet_length(have::text) <= 60000),
  want text[] not null default '{}' check (cardinality(want) <= 300 and octet_length(want::text) <= 60000)
);
create table public.chat (
  id uuid primary key default gen_random_uuid(),
  club_id uuid not null references public.clubs on delete cascade,
  uid uuid not null references public.fans on delete cascade,
  to_uid uuid references public.fans on delete cascade,
  text text check (char_length(text) between 1 and 600),
  at timestamptz not null default now(),
  check ((to_uid is null) <> (text is null))
);
create index on public.fans (club_id);
create index on public.chat (club_id, at desc);

-- Hulpfuncties
create function public.my_club() returns uuid
language sql stable security definer set search_path = ''
as $$ select club_id from public.fans where id = auth.uid() $$;

create function public.is_boss() returns boolean
language sql stable security definer set search_path = ''
as $$ select exists (select 1 from public.clubs c join public.fans f on f.club_id = c.id
  where f.id = auth.uid() and c.created_by = f.id) $$;

create function public.make_code() returns text
language sql volatile set search_path = ''
as $$ select upper(right(replace(gen_random_uuid()::text, '-', ''), 10)) $$;

-- Rechten: standaard niets, daarna alleen wat de app nodig heeft
alter table public.clubs enable row level security;
alter table public.fans enable row level security;
alter table public.chat enable row level security;
revoke all on public.clubs, public.fans, public.chat from anon, authenticated;
grant select on public.clubs, public.fans, public.chat to authenticated;
grant insert (id, nick, bias, song, color, groups), update (nick, bias, song, color, groups, have, want) on public.fans to authenticated;
grant insert (club_id, uid, to_uid, text), delete on public.chat to authenticated;

create policy "eigen club zien" on public.clubs for select to authenticated using (id = (select public.my_club()));
create policy "clubgenoten zien" on public.fans for select to authenticated using (id = (select auth.uid()) or club_id = (select public.my_club()));
create policy "eigen profiel maken" on public.fans for insert to authenticated with check (id = (select auth.uid()));
create policy "eigen profiel wijzigen" on public.fans for update to authenticated using (id = (select auth.uid())) with check (id = (select auth.uid()));
create policy "clubchat lezen" on public.chat for select to authenticated using (club_id = (select public.my_club()));
create policy "in eigen club schrijven" on public.chat for insert to authenticated with check (
  uid = (select auth.uid()) and club_id = (select public.my_club())
  and (to_uid is null or exists (select 1 from public.fans f where f.id = to_uid and f.club_id = (select public.my_club()))));
create policy "bericht verwijderen" on public.chat for delete to authenticated using (
  club_id = (select public.my_club()) and (uid = (select auth.uid()) or (select public.is_boss())));

-- Acties op clubs lopen alleen via deze functies
create function public.create_club(club_name text) returns void
language plpgsql security definer set search_path = '' as $$
declare c uuid;
begin
  perform 1 from public.fans where id = auth.uid() and club_id is null for update;
  if not found then raise exception 'AL_IN_CLUB'; end if;
  insert into public.clubs (name, code, created_by) values (trim(club_name), public.make_code(), auth.uid()) returning id into c;
  update public.fans set club_id = c where id = auth.uid();
end $$;

create function public.join_club(club_code text) returns void
language plpgsql security definer set search_path = '' as $$
declare c uuid;
begin
  perform 1 from public.fans where id = auth.uid() and club_id is null for update;
  if not found then raise exception 'AL_IN_CLUB'; end if;
  select id into c from public.clubs where code = upper(trim(club_code)) for update;
  if c is null then raise exception 'CODE_ONBEKEND'; end if;
  if (select count(*) from public.fans where club_id = c) >= 50 then raise exception 'CLUB_VOL'; end if;
  update public.fans set club_id = c where id = auth.uid();
end $$;

create function public.leave_club() returns void
language plpgsql security definer set search_path = '' as $$
declare c uuid := public.my_club(); heir uuid;
begin
  if c is null then return; end if;
  perform 1 from public.clubs where id = c for update;
  update public.fans set club_id = null where id = auth.uid();
  select id into heir from public.fans where club_id = c limit 1;
  if heir is null then delete from public.clubs where id = c;
  else update public.clubs set created_by = heir where id = c and created_by = auth.uid();
  end if;
end $$;

create function public.new_code() returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not public.is_boss() then raise exception 'NIET_TOEGESTAAN'; end if;
  update public.clubs set code = public.make_code() where id = public.my_club();
end $$;

create function public.remove_member(member uuid) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not public.is_boss() or member = auth.uid() then raise exception 'NIET_TOEGESTAAN'; end if;
  update public.fans set club_id = null where id = member and club_id = public.my_club();
  perform public.new_code();
end $$;

create function public.delete_account() returns void
language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'NIET_TOEGESTAAN'; end if;
  perform public.leave_club();
  delete from auth.users where id = auth.uid();
end $$;

revoke execute on all functions in schema public from public, anon, authenticated;
grant execute on function public.my_club(), public.is_boss(), public.create_club(text), public.join_club(text),
  public.leave_club(), public.new_code(), public.remove_member(uuid), public.delete_account() to authenticated;

-- Live updates
alter publication supabase_realtime add table public.fans, public.chat;
commit;
