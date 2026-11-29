# Architecture

## Stack

| Layer | Choice |
|-------|--------|
| App | **Next.js 16** (App Router, Turbopack, Cache Components + Partial Prefetching on), **React 19**, **TypeScript** |
| Public site styling | Original hand-written CSS: `app/(site)/site.css` (brand tokens on `:root`) |
| Admin styling | **Tailwind CSS 4** + **shadcn/ui** ("base-nova" style, built on Base UI), brand colours in `app/globals.css` |
| Data, auth, realtime | **Supabase** via `@supabase/supabase-js` (no `@supabase/ssr`; see decisions) |
| Animation | **GSAP** + ScrollTrigger (story page only) |
| Fonts | `next/font/google`: Fraunces, Poppins, Caveat (site); Fraunces, Poppins (admin) |
| Hosting (planned) | Vercel + hosted Supabase (Mumbai) |

Next.js 16 differs from older versions. Read `node_modules/next/dist/docs/` before using an API you're unsure of (see `AGENTS.md`).

## Layout

```
app/
  (site)/                 public website, own root layout (<html>) + site.css
    layout.tsx            fonts, getMenu(), CartProvider, header/footer/tab bar
    page.tsx              home
    menu/ story/ cart/    pages
  admin/                  dashboard, own root layout + globals.css (Tailwind), noindex
    layout.tsx
    actions.ts            server action refreshMenu(token): checks is_staff, then updateTag("menu")
    login/page.tsx        email + password sign-in, refuses non-staff
    (panel)/layout.tsx    wraps pages in <StaffShell> (sidebar, sign-in check)
    (panel)/page.tsx      → <OrdersBoard>   (export const instant = false)
    (panel)/menu/page.tsx → <MenuEditor>    (export const instant = false)
components/
  site/                   cart.tsx (context), chrome.tsx (header/footer/tab bar/sprite), item-card, banner,
                          menu-browser, cart-view (checkout), story-motion (GSAP)
  admin/                  staff-shell, orders-board, menu-editor
  ui/                     shadcn components (generated; edit sparingly)
lib/
  supabase.ts             publicClient (server, cacheable), browserClient (session), clientForToken (server action)
  menu.ts                 getMenu(): "use cache", cacheTag("menu"), cacheLife("minutes"); fallback on error
  menu-types.ts, fallback-menu.ts, site.ts (constants, pkr, waNumber), utils.ts (cn)
supabase/                 migrations, seed.sql, config.jsonc (local Docker stack)
```

Two route groups have **separate root layouts**, so the site's CSS and the admin's Tailwind never load together. Moving between them is a full page load.

## Data flow

```
Supabase ──getMenu() ("use cache", tag "menu")──▶ public pages, prerendered (SEO sees real HTML)
   ▲                                                    │
   │ staff edit (browser, RLS)                          ▼
Admin MenuEditor ──refreshMenu(token)──▶ updateTag("menu") → next request gets fresh menu
                                                       CartProvider (localStorage "mamasako-cart-v2", keyed by item uuid)
Checkout ──rpc place_order (anon)──▶ orders ──realtime──▶ Admin OrdersBoard (toast + live list)
        └─▶ WhatsApp message "order #N" (opens even if the save failed)
```

- **Menu cache:** 1 minute, plus immediate refresh after admin edits. If Supabase is down, `getMenu()` returns `FALLBACK_MENU` for a few seconds, then retries. Fallback item ids aren't database ids, so orders from it go to WhatsApp only.
- **Cart:** a `useSyncExternalStore` over localStorage (in-memory if storage is blocked). It syncs across tabs, and hidden or deleted items drop out automatically.
- **Checkout:** validates in the browser, then `place_order` validates again and prices from the database. On success the cart clears and the page shows "Order #N received", so a second tap can't send a duplicate.

## Security model

- **RLS is the security boundary.** The admin UI's sign-in check (`StaffShell`) is only for UX.
- **anon:** read visible categories and available items; execute `place_order`. Nothing else.
- **authenticated + listed in `staff`** (`is_staff()`): full access to categories, items and orders. Signed in but not in `staff`: nothing.
- **Sign-ups are disabled** (`config.jsonc` → `auth.enable_signup: false`). Turn them off on the hosted project too. Staff are added by the owner (Studio → Auth → Add user, then insert into `staff`).
- **Admin data never touches the server cache.** It's fetched in the browser with the staff member's token.
- **`refreshMenu`** re-checks `is_staff` with the caller's token before invalidating the cache.

## Database (supabase/migrations)

- `20261130000000_init.sql`: `categories` (slug id), `items` (uuid), `orders`, RLS, `place_order()`.
- `20261130010000_staff.sql`: `staff` table, `is_staff()`, staff-only policies, non-empty name checks, `orders` added to realtime.

`orders.status`: `new → confirmed → ready → delivered | cancelled`.

## Local development

| What | Where |
|------|-------|
| App (`npm run dev -- -p 5175`, also `.claude/launch.json`) | http://localhost:5175 and /admin |
| Supabase API | http://127.0.0.1:55321 |
| Supabase Studio | http://127.0.0.1:55323 |
| Postgres | `postgresql://postgres:postgres@127.0.0.1:55322/postgres` |

- Env: `.env.local` (copy `.env.example`): `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`.
- Supabase: `npx supabase@latest start | stop | db reset`. It uses 553xx ports because another local project uses 543xx. Analytics and edge functions are off to save RAM.
- Local test staff login: in `supabase/seed.sql` (seeded by `db reset`; never create it on the hosted project).
- **RAM:** this 8 GB PC can't run `tsc`/`next build` alongside the dev server, Docker and a browser. Stop the dev server before building.

## Known limits

- Images hot-linked from mamasako.pk. The admin takes an image URL; uploads to Supabase Storage come next.
- No reordering of categories/items in the admin yet (the `sort` column exists).
- No staff management UI; staff are added in Studio.
