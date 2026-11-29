# Rules

## Building

1. **Smallest thing that works.** No framework, build step or dependency until a real need forces it. Today: plain HTML + one CSS file + vanilla JS.
2. **Reuse before writing.** Use existing helpers (`$`, `$$`, `pkr`, `esc`, `pic`, `card`, `toast`) and the existing CSS classes before adding new ones.
3. **One source of truth.** Menu data in one place (`MENU` now, the database later). Header/footer/tab bar are injected by `shop.js`; never copy them into pages.
4. **Escape anything user- or admin-entered** before putting it in HTML (`esc()`). Admin-entered menu text counts.
5. **Shortcuts are labelled** with `// shortcut: <limit>, <when to upgrade>`. List them with a grep before launch.
6. Comments explain *why*, not *what*.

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

- Every admin route is behind auth, checked on the server, not just hidden in the UI.
- Validate every write on the server (types, price > 0, required fields).
- No destructive action without confirm; prefer "hide/archive" over delete for menu items and orders.
- The public site must keep working if the admin backend is down (read from cached/static menu).

## Git and changes

- Not a git repo yet — `git init` before the dashboard work starts.
- Each change updates `brain/changelog.md`.
- Never commit secrets (`.env`, API keys). Keep a `.env.example`.

## Before launch

- Copy all images off mamasako.pk into the project (they're hot-linked today).
- Grep `shortcut:` and resolve or accept each one.
- Test on a real Android phone in Chrome + WhatsApp installed.
