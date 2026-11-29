-- Menu + orders for Mamasako. Public (anon) can read the visible menu and place orders via place_order();
-- signed-in staff (authenticated) can do everything.

create table categories (
  id text primary key,                       -- slug, used in URLs: menu.html#hot
  name text not null,
  sort int not null default 0,
  coffee boolean not null default false,     -- items here earn a free cookie
  instore boolean not null default false,
  visible boolean not null default true
);

create table items (
  id uuid primary key default gen_random_uuid(),
  category_id text not null references categories(id) on update cascade,
  name text not null,
  description text not null default '',
  price int not null check (price > 0),      -- whole PKR
  image_url text not null default '',
  sort int not null default 0,
  available boolean not null default true,
  popular boolean not null default false,
  unique (category_id, name)
);

create table orders (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  mode text not null check (mode in ('Delivery', 'Pick-up')),
  name text not null,
  phone text not null,
  address text not null default '',
  note text not null default '',
  lines jsonb not null,                      -- [{item_id, name, price, qty}] snapshot at order time
  subtotal int not null,
  free_cookies int not null default 0,
  status text not null default 'new' check (status in ('new', 'confirmed', 'ready', 'delivered', 'cancelled'))
);

alter table categories enable row level security;
alter table items enable row level security;
alter table orders enable row level security;

grant select on categories, items to anon;
grant all on categories, items, orders to authenticated;

create policy "public reads visible categories" on categories for select to anon using (visible);
create policy "public reads available items" on items for select to anon
  using (available and exists (select 1 from categories c where c.id = category_id and c.visible));
create policy "staff manage categories" on categories for all to authenticated using (true) with check (true);
create policy "staff manage items" on items for all to authenticated using (true) with check (true);
create policy "staff manage orders" on orders for all to authenticated using (true) with check (true);

-- Prices come from the items table, never from the browser.
create function place_order(p_mode text, p_name text, p_phone text, p_address text, p_note text, p_lines jsonb)
returns bigint language plpgsql security definer set search_path = public as $$
declare
  v_lines jsonb := '[]';
  v_subtotal int := 0;
  v_cookies int := 0;
  v_id bigint;
  l jsonb;
  it record;
  q int;
begin
  if p_mode not in ('Delivery', 'Pick-up') then raise exception 'bad mode'; end if;
  if coalesce(trim(p_name), '') = '' or length(p_name) > 100 then raise exception 'bad name'; end if;
  if p_phone !~ '^\+?[0-9 -]{10,15}$' then raise exception 'bad phone'; end if;
  if p_mode = 'Delivery' and coalesce(trim(p_address), '') = '' then raise exception 'address required'; end if;
  if length(coalesce(p_address, '')) > 300 or length(coalesce(p_note, '')) > 300 then raise exception 'too long'; end if;
  if jsonb_typeof(p_lines) <> 'array' or jsonb_array_length(p_lines) = 0 or jsonb_array_length(p_lines) > 50 then
    raise exception 'bad lines';
  end if;

  for l in select * from jsonb_array_elements(p_lines) loop
    q := (l->>'qty')::int;
    if q is null or q < 1 or q > 50 then raise exception 'bad qty'; end if;
    select i.id, i.name, i.price, c.coffee into it
      from items i join categories c on c.id = i.category_id
      where i.id = (l->>'item_id')::uuid and i.available and c.visible;
    if not found then raise exception 'item unavailable'; end if;
    v_lines := v_lines || jsonb_build_object('item_id', it.id, 'name', it.name, 'price', it.price, 'qty', q);
    v_subtotal := v_subtotal + it.price * q;
    if it.coffee then v_cookies := v_cookies + q; end if;
  end loop;

  insert into orders (mode, name, phone, address, note, lines, subtotal, free_cookies)
    values (p_mode, trim(p_name), trim(p_phone), trim(coalesce(p_address, '')), trim(coalesce(p_note, '')), v_lines, v_subtotal, v_cookies)
    returning id into v_id;
  return v_id;
end $$;

revoke execute on function place_order from public;
grant execute on function place_order to anon, authenticated;
