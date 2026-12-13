-- Apply to the Supabase database used by /quanly/ before releasing the frontend.
-- New installations start disabled. Reapplying this migration preserves existing wheel data.
begin;

create schema if not exists store_wheel;
revoke all on schema store_wheel from public, anon, authenticated;

create table if not exists store_wheel.settings (
  singleton boolean primary key default true check (singleton),
  enabled boolean not null default false
);
insert into store_wheel.settings (singleton) values (true) on conflict do nothing;

create table if not exists store_wheel.prizes (
  id uuid primary key,
  title text not null check (char_length(title) between 1 and 100),
  remaining integer not null check (remaining between 0 and 1000000),
  created_at timestamptz not null default now()
);

create table if not exists store_wheel.spins (
  token uuid primary key,
  prize_id uuid not null references store_wheel.prizes (id),
  title text not null,
  expires_at timestamptz not null default (now() + interval '15 minutes'),
  contact_method text,
  contact text,
  promo_code text unique,
  claimed_at timestamptz,
  unique (contact_method, contact),
  check ((contact_method is null and contact is null and promo_code is null and claimed_at is null)
      or (contact_method in ('zalo', 'telegram', 'email') and contact_method is not null
        and contact is not null and promo_code is not null and claimed_at is not null))
);

alter table store_wheel.prizes
  add column if not exists revision integer not null default 0,
  add column if not exists archived_at timestamptz;

alter table store_wheel.settings enable row level security;
alter table store_wheel.prizes enable row level security;
alter table store_wheel.spins enable row level security;

create index if not exists wheel_pending_expiry on store_wheel.spins (expires_at) where claimed_at is null;
create index if not exists wheel_recent_claims on store_wheel.spins (claimed_at desc) where claimed_at is not null;

-- Only RPCs expose wheel data. A receipt is accessible by its unguessable browser token.
create or replace function store_wheel.result(s store_wheel.spins)
returns jsonb language sql stable set search_path = '' as $$
  select case
    when s.claimed_at is not null then jsonb_build_object(
      'status', 'claimed', 'prize_id', s.prize_id, 'title', s.title,
      'method', s.contact_method, 'contact', s.contact, 'code', s.promo_code
    )
    when s.token is not null and s.expires_at > now() then jsonb_build_object(
      'status', 'pending', 'prize_id', s.prize_id, 'title', s.title, 'expires_at', s.expires_at
    )
  end;
$$;

create or replace function public.store_wheel_status(p_token uuid default null)
returns jsonb language sql stable security definer set search_path = '' as $$
  select jsonb_build_object(
    'enabled', config.enabled,
    'prizes', coalesce((
      select jsonb_agg(jsonb_build_object('id', p.id, 'title', p.title, 'remaining', p.remaining)
        order by p.created_at, p.id)
      from store_wheel.prizes p
      where config.enabled and p.remaining > 0 and p.archived_at is null
    ), '[]'::jsonb),
    'result', (select store_wheel.result(s) from store_wheel.spins s where s.token = p_token)
  )
  from store_wheel.settings config
  where config.singleton;
$$;

create or replace function public.store_wheel_spin(p_token uuid)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  entry store_wheel.spins;
  prize store_wheel.prizes;
  enabled boolean;
begin
  if p_token is null then
    return jsonb_build_object('status', 'invalid_session');
  end if;

  select * into entry from store_wheel.spins where token = p_token;
  if store_wheel.result(entry) is not null then
    return store_wheel.result(entry);
  end if;

  select config.enabled into enabled from store_wheel.settings config where singleton for share;
  if not enabled then
    return jsonb_build_object('status', 'disabled');
  end if;

  if entry.token is not null then
    return jsonb_build_object('status', 'expired');
  end if;

  delete from store_wheel.spins where token in (
    select token from store_wheel.spins where claimed_at is null and expires_at <= now()
    order by expires_at limit 100 for update skip locked
  );

  select * into prize from store_wheel.prizes
    where remaining > 0 and archived_at is null order by random() limit 1;
  if not found then
    return jsonb_build_object('status', 'empty');
  end if;

  insert into store_wheel.spins (token, prize_id, title)
    values (p_token, prize.id, prize.title) on conflict (token) do nothing;
  select * into entry from store_wheel.spins where token = p_token;
  return store_wheel.result(entry);
end;
$$;

create or replace function public.store_wheel_claim(p_token uuid, p_method text, p_contact text)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  entry store_wheel.spins;
  contact_value text;
  stock integer;
begin
  select * into entry from store_wheel.spins where token = p_token for update;
  if not found or (entry.claimed_at is null and entry.expires_at <= now()) then
    return jsonb_build_object('status', 'expired');
  end if;
  if entry.claimed_at is not null then
    return store_wheel.result(entry);
  end if;

  if p_contact is null or char_length(p_contact) > 254 then
    return jsonb_build_object('status', 'invalid_contact');
  end if;

  contact_value := lower(btrim(p_contact));
  case p_method
    when 'zalo' then
      contact_value := regexp_replace(contact_value, '[[:space:]().-]', '', 'g');
      contact_value := regexp_replace(contact_value, '^(\+84|0084|84)', '0');
      if contact_value !~ '^0[35789][0-9]{8}$' then
        return jsonb_build_object('status', 'invalid_contact');
      end if;
    when 'telegram' then
      contact_value := regexp_replace(contact_value, '^(https?://)?(t\.me|telegram\.me)/|^@', '');
      contact_value := regexp_replace(contact_value, '/$', '');
      if contact_value !~ '^[a-z][a-z0-9_]{3,31}$' then
        return jsonb_build_object('status', 'invalid_contact');
      end if;
      contact_value := '@' || contact_value;
    when 'email' then
      if contact_value !~ '^[^@[:space:][:cntrl:]]+@[a-z0-9][a-z0-9.-]*\.[a-z]{2,}$' then
        return jsonb_build_object('status', 'invalid_contact');
      end if;
    else
      return jsonb_build_object('status', 'invalid_contact');
  end case;

  if exists (
    select 1 from store_wheel.spins where contact_method = p_method and contact = contact_value
  ) then
    return jsonb_build_object('status', 'duplicate');
  end if;

  select remaining into stock from store_wheel.prizes
    where id = entry.prize_id and archived_at is null for update;
  if not found or stock <= 0 then
    delete from store_wheel.spins where token = p_token;
    return jsonb_build_object('status', 'sold_out');
  end if;

  begin
    update store_wheel.spins
      set contact_method = p_method, contact = contact_value, claimed_at = now(),
          promo_code = 'KM-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 16))
      where token = p_token returning * into entry;
    update store_wheel.prizes set remaining = remaining - 1, revision = revision + 1 where id = entry.prize_id;
  exception when unique_violation then
    if exists (
      select 1 from store_wheel.spins where contact_method = p_method and contact = contact_value
    ) then
      return jsonb_build_object('status', 'duplicate');
    end if;
    raise;
  end;
  return store_wheel.result(entry);
end;
$$;

create or replace function public.store_wheel_admin(
  p_action text default 'read', p_enabled boolean default null, p_id uuid default null,
  p_title text default null, p_quantity integer default null, p_expected integer default null,
  p_code text default null
)
returns jsonb language plpgsql security definer set search_path = '' as $$
begin
  if (auth.jwt() -> 'app_metadata' ->> 'store_role') is distinct from 'storefront_admin' then
    raise exception 'Forbidden' using errcode = '42501';
  end if;

  case p_action
    when 'read' then null;
    when 'toggle' then
      if p_enabled is null then
        return jsonb_build_object('status', 'invalid');
      end if;
      update store_wheel.settings set enabled = p_enabled where singleton;
    when 'add' then
      p_title := nullif(btrim(p_title), '');
      if p_id is null or p_title is null or char_length(p_title) > 100
        or p_quantity is null or p_quantity not between 1 and 1000000 then
        return jsonb_build_object('status', 'invalid');
      end if;
      insert into store_wheel.prizes (id, title, remaining)
      values (p_id, p_title, p_quantity) on conflict (id) do nothing;
    when 'stock' then
      if p_id is null or p_expected is null or p_quantity is null or p_quantity not between 0 and 1000000 then
        return jsonb_build_object('status', 'invalid');
      end if;
      update store_wheel.prizes set remaining = p_quantity, revision = revision + 1
        where id = p_id and remaining = p_expected and archived_at is null;
      if not found then
        return jsonb_build_object('status', 'conflict');
      end if;
    when 'edit' then
      p_title := nullif(btrim(p_title), '');
      if p_id is null or p_expected is null or p_title is null or char_length(p_title) > 100
        or p_quantity is null or p_quantity not between 0 and 1000000 then
        return jsonb_build_object('status', 'invalid');
      end if;
      update store_wheel.prizes set title = p_title, remaining = p_quantity, revision = revision + 1
        where id = p_id and revision = p_expected and archived_at is null;
      if not found then
        return jsonb_build_object('status', 'conflict');
      end if;
    when 'remove' then
      if p_id is null or p_expected is null then
        return jsonb_build_object('status', 'invalid');
      end if;
      update store_wheel.prizes set archived_at = now(), revision = revision + 1
        where id = p_id and revision = p_expected and archived_at is null;
      if not found and not exists (
        select 1 from store_wheel.prizes where id = p_id and archived_at is not null
      ) then
        return jsonb_build_object('status', 'conflict');
      end if;
    else
      return jsonb_build_object('status', 'invalid');
  end case;

  return jsonb_build_object(
    'status', 'ok',
    'enabled', (select enabled from store_wheel.settings where singleton),
    'prizes', coalesce((
      select jsonb_agg(jsonb_build_object(
          'id', p.id, 'title', p.title, 'remaining', p.remaining, 'revision', p.revision
        ) order by p.created_at, p.id)
      from store_wheel.prizes p
      where p.archived_at is null
    ), '[]'::jsonb),
    'claims', coalesce((
      select jsonb_agg(to_jsonb(recent) order by recent.claimed_at desc)
      from (
        select promo_code as code, title, contact_method as method, contact, claimed_at
        from store_wheel.spins
        where claimed_at is not null and (nullif(btrim(p_code), '') is null or promo_code = upper(btrim(p_code)))
        order by claimed_at desc limit 30
      ) recent
    ), '[]'::jsonb)
  );
end;
$$;

revoke all on function public.store_wheel_status(uuid), public.store_wheel_spin(uuid),
  public.store_wheel_claim(uuid, text, text), public.store_wheel_admin(text, boolean, uuid, text, integer, integer, text)
  from public, anon, authenticated;
grant execute on function public.store_wheel_status(uuid), public.store_wheel_spin(uuid),
  public.store_wheel_claim(uuid, text, text) to anon, authenticated;
grant execute on function public.store_wheel_admin(text, boolean, uuid, text, integer, integer, text) to authenticated;

notify pgrst, 'reload schema';
commit;
