# Architecture

## Today: static site

```
index.html   Home: banner slider, popular row, category tiles, story teaser
menu.html    Menu: sticky category tabs, search, item grid
story.html   Our Story: 5 scroll-animated chapters (GSAP + ScrollTrigger from cdnjs)
cart.html    Cart + checkout form → WhatsApp
shop.js      Data + shared layout + cart + per-page logic (switches on <body data-page>)
main.js      Story-page-only scroll animation
styles.css   All styles, tokens on :root
.claude/launch.json   Dev server: python -m http.server 5173
```

### shop.js layout

1. Constants: image base URL (`pic()`), `LOGO`, `HERO`, `COOKIE_IMG`, `WHATSAPP`.
2. `MENU`: array of categories `{ id, name, coffee?, instore?, items: [[name, desc, price, imageFile]] }`.
3. `POPULAR`: list of item ids shown on home.
4. `ITEMS`: Map built from `MENU`, keyed `"<categoryId>:<itemName>"`.
5. Cart: `Map<id, qty>` saved to `localStorage['mamasako-cart']`; unknown ids are dropped on load.
6. Shared chrome injected at `<body>` start: SVG icon sprite, header, mobile tab bar, footer, toast.
7. Page blocks: `home`, `menu`, `cart`.
8. Checkout: validates name / phone / address, builds a text message, opens `wa.me/<WHATSAPP>?text=…`.

### Data flow

```
Supabase categories+items ─┐
  (fallback: MENU in code) ─┴→ ITEMS map → cards → cart (localStorage)
                                              → rpc place_order (saves order, prices from DB) → WhatsApp message "order #N"
```

- `shop.js` is an ES module (`<script type="module">`) so it can `await` the menu before rendering. On the story page it skips the fetch; GSAP and `main.js` load with `defer` so they keep their order.
- Any fetch failure (5s timeout) → built-in `MENU`, `ONLINE = false`, and orders go to WhatsApp only.
- If saving the order fails, WhatsApp still opens (no order number), so the order is never lost.
- Cart keys are still `category:name`; the database uuid rides along as `dbId` for `place_order`.

### Known limits

- Cart key = category + name, so renaming an item empties it from existing carts.
- Images hot-linked from mamasako.pk.
- No admin UI yet; Supabase Studio is the stand-in.

## Local Supabase (Docker), for the client demo

`supabase/` is a Supabase CLI project (CLI run with `npx supabase@latest`, v3.4 at setup). It uses ports **553xx** because another local project uses the 543xx defaults. Analytics and edge functions are switched off in `config.jsonc` to save RAM (8 GB machine).

| What | URL |
|------|-----|
| Site (python http.server) | http://localhost:5175 |
| API | http://127.0.0.1:55321 |
| Studio (stand-in admin: edit menu, see orders) | http://127.0.0.1:55323 |
| Postgres | `postgresql://postgres:postgres@127.0.0.1:55322/postgres` |

Commands (run in the project root):
- `npx supabase@latest start`: start the stack (Docker must be running).
- `npx supabase@latest stop`: stop it; data is kept.
- `npx supabase@latest db reset`: wipe the data, re-run migrations and `seed.sql`.
- Only one local stack fits in RAM: stop the other one first with `npx supabase@latest stop --project-id <id>`.

Schema lives in `supabase/migrations/20261130000000_init.sql`:
- `categories` (slug id), `items` (uuid id), `orders` (status `new → confirmed → ready → delivered / cancelled`).
- RLS: anon can only **read visible categories and available items** and **execute `place_order`**. Authenticated users (staff) can do everything.
- `place_order(...)` is `security definer`. It validates the input, looks up prices and the coffee flag from the database, snapshots the lines and returns the order number. Anon has no direct insert on `orders`.

The publishable key in `shop.js` is the local default key. It's safe in a browser and gets replaced by the hosted project's key at launch.

## Next: admin dashboard (proposed; tables above are built, UI is not)

Goal: the owner edits the menu and sees orders without touching code.

### Proposed shape (smallest that works)

```
Public site (static)  ──reads──▶  menu.json / API
Admin (/admin)        ──writes─▶  API ──▶ database
Checkout              ──posts──▶  API (saves order) ──then──▶ WhatsApp link as today
```

- **Backend:** Supabase (decided 2026-11-30). Local Docker now, hosted project (Mumbai region) at launch.
- **Admin UI:** plain HTML/JS pages under `/admin`, same `styles.css` tokens, so no build step is needed.
- **Menu model:**
  - `categories`: id, name, sort, coffee (bool), instore (bool), visible (bool)
  - `items`: id (stable uuid), category_id, name, description, price, image_url, sort, available (bool), popular (bool)
- **Order model:** id, created_at, mode, name, phone, address, note, lines (item id, name, price, qty), subtotal, free_cookies, status (`new → confirmed → ready → delivered / cancelled`).
- **Stable item ids** replace `category:name` so renames don't break carts.

### Dashboard v1 scope

1. Sign in (owner + staff).
2. Menu: add / edit / hide items and categories, upload image, reorder, mark popular, mark sold out.
3. Orders: list newest first, change status, filter by day.
4. Settings: WhatsApp number, banner slides text, free-cookie rule on/off.

Out of v1: payments, coupons, loyalty, multi-branch, analytics charts.
