# Changelog

Newest first. One line per change; group by date.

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
