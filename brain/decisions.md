# Decisions

Newest first. Format: date — decision — why — status.

### 2026-11-30 — Orders saved via a `place_order` database function, not a direct insert
- Why: the browser can't be trusted with prices. The function reads prices and the free-cookie flag from `items`, so a tampered request can't change the total. Anon has no insert right on `orders`.
- WhatsApp still opens if the save fails, so no order is ever lost.

### 2026-11-30 — Site keeps a built-in menu as fallback
- Why: the public site must work when the backend is down (rule in `rules.md`). Costs one copy of the menu in `shop.js` that may drift. Remove it, or regenerate it from the database, once the dashboard is live.

### 2026-11-30 — Local Supabase on 553xx ports, analytics + edge functions off
- Why: another local Supabase project uses 543xx, and the 8 GB machine can't run both stacks, or one with analytics on.

### 2026-11-30 — Backend: Supabase
- Chosen over Firebase and PocketBase: no server to run, row-level security for admin-only writes, plain Postgres (easy to leave), free tier fits one café, Mumbai region.
- Runs locally in Docker for the client demo first; hosted project at launch.

### Before 2026-11-30 — Plain HTML/CSS/JS, no build step
- Why: four pages, one developer, cheap hosting anywhere. A framework would add more than it saves.
- Revisit if the admin dashboard grows past ~5 screens.

### Before 2026-11-30 — Orders go through WhatsApp
- Why: that's how the café already takes orders; no payment gateway or backend needed.
- With the dashboard, orders will also be saved to the database first, then WhatsApp opens as today.

### Before 2026-11-30 — Cart in localStorage
- Why: survives page changes with no backend. Failures are caught so private mode still works (cart just doesn't persist).

### Before 2026-11-30 — Shared header/footer injected by shop.js
- Why: one place to change navigation across all pages without a templating step.

### Before 2026-11-30 — GSAP only on the story page, from cdnjs
- Why: the scroll story needs pinning/scrubbing; other pages use CSS + IntersectionObserver only.
