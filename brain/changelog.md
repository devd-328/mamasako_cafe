# Changelog

Newest first. One line per change; group by date.

## 2026-11-30 (Vercel build fix)
- Menu fallback now caches for "minutes" instead of "seconds". A cache under 5 min is excluded from prerender, which failed the Vercel build when Supabase env vars were missing.

## 2026-11-30 (Next.js + admin dashboard)
- Rebuilt the site in Next.js 16 / React 19 / TypeScript. Home, Menu, Story and Cart keep the same design and CSS. Pages are server-rendered with the menu from Supabase (cached, refreshed on admin edits). URLs are now `/menu`, `/story`, `/cart`.
- Cart rewritten as a React store over localStorage (`mamasako-cart-v2`, keyed by item uuid, synced across tabs). After a saved order the cart clears and shows "Order #N received".
- Card reveal on scroll is now a CSS scroll-driven animation (no JS).
- New admin dashboard at `/admin`: staff sign-in, live orders board (stats, filters, status changes, realtime new-order toast, call/WhatsApp the customer), menu editor (add/edit items, hide/show items and categories, mark popular).
- Database: `staff` table + `is_staff()`, staff-only policies, sign-ups disabled, name checks, realtime on `orders`. Local test staff account in `seed.sql`.
- Tailwind 4 + shadcn/ui (admin only), brand colours mapped to shadcn tokens.
- Removed the static `index.html`, `menu.html`, `story.html`, `cart.html`, `shop.js` and `main.js`. `styles.css` moved to `app/(site)/site.css`.

## 2026-11-30
- Git initialised on top of the GitHub repo's initial commit (README + MIT license) and pushed to `main`. Added `.gitignore`.
- Roadmap: listed the public-site gaps that block launch.
- Local Supabase (Docker) in `supabase/`: tables for categories, items and orders, RLS, `place_order` function, seed of 7 categories / 57 items generated from `shop.js`.
- Site reads the menu from Supabase and falls back to the built-in menu when it's offline. Checkout saves the order and adds "order #N" to the WhatsApp message.
- `shop.js` loads as an ES module; story page scripts use `defer`.
- Escaped image URLs and category names in rendered HTML (they're editable data now).
- Dev server port 5173 → 5175 (5173 is used by another project).
- Added `brain/` folder: business, rules, architecture, design, decisions, roadmap, changelog.
- Added `CLAUDE.md` pointing to `brain/`.

## Before 2026-11-30 (existing site)
- Home: banner slider (3 slides), popular row, category tiles, story teaser.
- Menu: 7 categories from mamasako.pk/menu, sticky tabs with scroll-spy, search.
- Our Story: 5 GSAP scroll chapters.
- Cart: localStorage cart, free-cookie counter, delivery/pick-up checkout that opens WhatsApp.
- Mobile bottom tab bar; reduced-motion support.
