-- Only users listed in `staff` can manage the menu and orders. Being signed in is not enough,
-- so a stray sign-up (hosted projects allow sign-ups by default) gets no access.

create table staff (
  user_id uuid primary key references auth.users(id) on delete cascade,
  name text not null default '',
  created_at timestamptz not null default now()
);
alter table staff enable row level security;
grant select on staff to authenticated;
create policy "staff see themselves" on staff for select to authenticated using (user_id = auth.uid());

create function is_staff() returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from staff where user_id = auth.uid())
$$;
revoke execute on function is_staff from public;
grant execute on function is_staff to authenticated;

drop policy "staff manage categories" on categories;
drop policy "staff manage items" on items;
drop policy "staff manage orders" on orders;
create policy "staff manage categories" on categories for all to authenticated using (is_staff()) with check (is_staff());
create policy "staff manage items" on items for all to authenticated using (is_staff()) with check (is_staff());
create policy "staff manage orders" on orders for all to authenticated using (is_staff()) with check (is_staff());

alter table categories add constraint categories_name_present check (length(trim(name)) > 0);
alter table items add constraint items_name_present check (length(trim(name)) > 0);

-- Dashboard gets new orders pushed live.
alter publication supabase_realtime add table orders;
