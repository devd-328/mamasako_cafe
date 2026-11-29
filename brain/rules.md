# Rules

## Building

1. **Smallest thing that works.** No new dependency for a few lines. The stack is in `architecture.md`.
2. **Next.js 16 is new.** Check `node_modules/next/dist/docs/` before using an API you aren't sure of. Pages that depend on the signed-in user export `instant = false`.
3. **Reuse before writing.** Site: existing CSS classes in `site.css` and the components in `components/site`. Admin: shadcn components in `components/ui`. Helpers live in `lib/site.ts` (`pkr`, `waNumber`, constants).
4. **One source of truth.** The menu lives in Supabase. `lib/fallback-menu.ts` is only the offline copy. The site's header, footer and tab bar live in `components/site/chrome.tsx`.
5. **Never use `dangerouslySetInnerHTML` with data.** React escapes text; keep it that way for anything staff or customers type.
6. **Server Components by default.** Add `"use client"` only for interactivity. Admin data is fetched in the browser with the user's session (RLS), never cached on the server.
7. **Shortcuts are labelled** with `// shortcut: <limit>, <when to upgrade>`. List them with a grep before launch.
8. Comments explain *why*, not *what*.
9. Before pushing: `npx tsc --noEmit`, `npx eslint app components lib`, and `npx next build` (stop the dev server first on this PC).

## Accessibility (non-negotiable)

- Every interactive element is a real `<a>` or `<button>`, reachable by keyboard, with a visible focus ring.
- Images have `alt` (empty `alt=""` when decorative).
- Respect `prefers-reduced-motion`: animations only run under `no-preference`; the page must look finished without JS/GSAP.
- Forms: labels on every field, errors next to the field with `aria-invalid`, focus the first error.
- Colour contrast: espresso on mustard/cream, mustard/cream on espresso. Don't put mustard text on cream.

## Layout

- Works from 320px wide up. 16px side gutter (`.wrap`). No horizontal scroll.
- Mobile (≤760px): top nav hides, bottom tab bar shows.

## Content

- Copy is warm, short, plain English. No "elevate", "indulge", "experience".
- Prices always via `pkr()`.
- Don't invent facts about the business (hours, branches, awards). Ask.

## Admin dashboard

- Every write is enforced by RLS + `is_staff()` in the database. The UI sign-in check is only for UX.
- Validate every write on the server (database constraints, `place_order` checks). Validate in the UI too, for friendly errors.
- A new table gets RLS on and staff-only policies in the same migration.
- Sign-ups stay disabled. Staff are added by the owner.
- No destructive action without confirm; prefer "hide/archive" over delete for menu items and orders.
- The public site must keep working if the admin backend is down (read from cached/static menu).

## Git and changes

- Repo: github.com/devd-328/mamasako_cafe, branch `main`.
- Each change updates `brain/changelog.md`.
- Never commit secrets (`.env`, API keys). Keep a `.env.example`.

## Before launch

- Copy all images off mamasako.pk into the project (they're hot-linked today).
- Grep `shortcut:` and resolve or accept each one.
- Test on a real Android phone in Chrome + WhatsApp installed.
