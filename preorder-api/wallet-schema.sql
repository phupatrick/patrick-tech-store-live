create table if not exists preorder_wallet (
  customer_id text primary key,
  balance bigint not null default 0 check (balance >= 0)
);

create table if not exists preorder_payment (
  request_id uuid primary key,
  customer_id text not null,
  kind text not null check (kind in ('purchase', 'topup')),
  method text not null check (method in ('payos', 'balance')),
  amount integer not null check (amount > 0),
  product_id text,
  product_name text,
  quantity integer,
  provider_code bigint generated always as identity (start with 900000000001),
  link_id text unique,
  checkout_url text,
  paid_at timestamptz,
  provider_reference text,
  unique (provider_code),
  check ((kind = 'topup' and method = 'payos' and product_id is null and product_name is null and quantity is null)
    or (kind = 'purchase' and product_id is not null and product_name is not null and quantity is not null and quantity > 0))
);

create table if not exists preorder_wallet_entry (
  request_id uuid primary key references preorder_payment(request_id),
  customer_id text not null references preorder_wallet(customer_id),
  change_amount integer not null check (change_amount <> 0),
  created_at timestamptz not null default now()
);

create or replace function preorder_settle_payos(p_code bigint, p_link text, p_amount integer, p_reference text)
returns boolean language plpgsql as $$
declare payment preorder_payment%rowtype;
begin
  select * into payment from preorder_payment
    where provider_code = p_code and method = 'payos' and link_id = p_link and amount = p_amount
    for update;
  if not found then return false; end if;
  if payment.paid_at is not null then return true; end if;

  if payment.kind = 'topup' then
    insert into preorder_wallet(customer_id, balance) values (payment.customer_id, payment.amount)
      on conflict (customer_id) do update set balance = preorder_wallet.balance + excluded.balance;
    insert into preorder_wallet_entry(request_id, customer_id, change_amount)
      values (payment.request_id, payment.customer_id, payment.amount);
  end if;
  update preorder_payment set paid_at = now(), provider_reference = p_reference
    where request_id = payment.request_id;
  return true;
end;
$$;

create or replace function preorder_spend_balance(p_request uuid, p_customer text)
returns boolean language plpgsql as $$
declare payment preorder_payment%rowtype;
begin
  select * into payment from preorder_payment
    where request_id = p_request and customer_id = p_customer and kind = 'purchase' and method = 'balance'
    for update;
  if not found then return false; end if;
  if payment.paid_at is not null then return true; end if;

  update preorder_wallet set balance = balance - payment.amount
    where customer_id = p_customer and balance >= payment.amount;
  if not found then return false; end if;
  insert into preorder_wallet_entry(request_id, customer_id, change_amount)
    values (payment.request_id, p_customer, -payment.amount);
  update preorder_payment set paid_at = now() where request_id = payment.request_id;
  return true;
end;
$$;
