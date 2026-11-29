# Decisions

Newest first. Format: date — decision — why — status.

### 2026-11-30 — Move to Next.js 16 + TypeScript, admin with Tailwind + shadcn/ui
- Why: the client plans to grow the site (payments, more admin screens, maybe branches). Server rendering puts the menu in the HTML for search engines. Server code is needed for payment gateways. React components scale better than hand-written DOM code.
- The public site keeps its original CSS (own root layout) so the design didn't change. Tailwind and shadcn are admin-only.
- Replaces the earlier "plain HTML/CSS/JS, no build step" decision.

### 2026-11-30 — Admin talks to Supabase from the browser; no `@supabase/ssr` or proxy
- Why: RLS + `is_staff()` already enforce access on every query, so a server session layer would add cookies, a proxy and per-request rendering for no extra safety. The only server step is `refreshMenu`, which verifies the token itself.
- Revisit if an admin page ever needs server-rendered private data.

### 2026-11-30 — Staff = listed in the `staff` table, sign-ups disabled
- Why: hosted Supabase allows sign-ups by default, so "authenticated" alone would let anyone who signs up edit prices. Two locks: sign-ups off, and policies check `is_staff()`.

### 2026-11-30 — Public menu cached with `use cache` + tag, refreshed on admin save
- Why: fast prerendered pages without stale prices. `cacheLife("minutes")` is the safety net; `updateTag("menu")` after each edit gives instant updates.

### 2026-11-30 — Orders saved via a `place_order` database function, not a direct insert
- Why: the browser can't be trusted with prices. The function reads prices and the free-cookie flag from `items`, so a tampered request can't change the total. Anon has no insert right on `orders`.
- WhatsApp still opens if the save fails, so no order is ever lost.

### 2026-11-30 — Site keeps a built-in menu as fallback
- Why: the public site must work when the backend is down (rule in `rules.md`). Costs one copy of the menu (`lib/fallback-menu.ts`) that may drift. Remove it, or regenerate it from the database, once the dashboard is live.

### 2026-11-30 — Local Supabase on 553xx ports, analytics + edge functions off
- Why: another local Supabase project uses 543xx, and the 8 GB machine can't run both stacks, or one with analytics on.

### 2026-11-30 — Backend: Supabase
- Chosen over Firebase and PocketBase: no server to run, row-level security for admin-only writes, plain Postgres (easy to leave), free tier fits one café, Mumbai region.
- Runs locally in Docker for the client demo first; hosted project at launch.

### Before 2026-11-30 — Plain HTML/CSS/JS, no build step (superseded 2026-11-30 by Next.js)
- Why: four pages, one developer, cheap hosting anywhere.

### Before 2026-11-30 — Orders go through WhatsApp
- Why: that's how the café already takes orders; no payment gateway or backend needed.
- With the dashboard, orders will also be saved to the database first, then WhatsApp opens as today.

### Before 2026-11-30 — Cart in localStorage
- Why: survives page changes with no backend. Failures are caught so private mode still works (cart just doesn't persist).

### Before 2026-11-30 — GSAP only on the story page
- Why: the scroll story needs pinning/scrubbing. Other pages use CSS (card reveal is a scroll-driven CSS animation) and IntersectionObserver only. Now loaded from npm and lazy-imported on the story page.
