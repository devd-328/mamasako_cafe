# Roadmap

## Public site gaps (pages are built; these block launch, not the demo)
- [ ] Footer shows "Address and hours: to confirm". Needs client data (question 3)
- [ ] No favicon or Open Graph image; `cart.html` has no meta description
- [ ] Images hot-linked from mamasako.pk
- [ ] Not yet tested on a real phone (only the 375px emulator: no horizontal scroll on any page, 2026-11-30)

## Now
- [ ] Client demo on local Supabase (site + Studio), get approval
- [x] `git init` and push to github.com/devd-328/mamasako_cafe (2026-11-30)
- [ ] Build admin dashboard v1 (scope in `architecture.md`): staff login, menu editor, orders list

## Next
- [x] Move menu to the database; public site reads it (2026-11-30)
- [x] Save orders to the database before opening WhatsApp (2026-11-30)
- [ ] Create the hosted Supabase project (Mumbai), push migrations, swap URL + key in `shop.js`
- [ ] Stable cart keys (use item uuid instead of `category:name`)
- [ ] Copy images off mamasako.pk into the project / storage
- [ ] "Sold out" state on menu cards

## Later (not in v1)
- Online payment (JazzCash / Easypaisa / card)
- Delivery fee by area
- Loyalty / coupons
- Sales charts in the dashboard

## Open questions for the client
1. Does the free cookie apply to Hot Chocolate, Iced Chocolate and Strawberry Frappe (non-coffee drinks in coffee categories)?
2. In-store-only items (Sicilian Specials, Moroccan Tea) can't be ordered online today. Is that right, or should pick-up be allowed?
3. Shop address, opening hours, Google Maps link, Instagram/Facebook handles.
4. Delivery area and fee rules.
5. Who uses the dashboard (owner only, or staff too)? Do staff need limited permissions?
6. Domain and hosting: keep mamasako.pk and switch it over at launch?

## Launch checklist
- [ ] All images self-hosted
- [ ] Every `shortcut:` comment resolved or accepted
- [ ] Tested on Android + iPhone, WhatsApp hand-off works
- [ ] Keyboard and screen-reader pass on checkout
- [ ] Admin routes refuse unauthenticated requests (tested server-side)
- [ ] Favicon, meta descriptions, Open Graph image
