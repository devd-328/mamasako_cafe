# Roadmap

## Now
- [ ] Client demo on local Supabase (site + `/admin`), get approval
- [x] `git init` and push to github.com/devd-328/mamasako_cafe (2026-11-30)
- [x] Move to Next.js 16 + TypeScript (2026-11-30)
- [x] Admin dashboard v1: staff login, live orders board, menu editor (2026-11-30)

## Next (after approval)
- [ ] Create the hosted Supabase project (Mumbai), `supabase db push`, turn off sign-ups there, add the owner as staff
- [ ] Deploy to Vercel with `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
- [ ] Image upload in the menu editor (Supabase Storage); move all images off mamasako.pk
- [ ] Drag to reorder categories and items (the `sort` column exists)
- [ ] Staff management screen (invite, remove), if staff other than the owner will use it
- [ ] Sound or push notification for new orders on the staff phone

## Public site gaps (block launch, not the demo)
- [ ] Footer shows "Address and hours: to confirm". Needs client data (question 3)
- [ ] No favicon or Open Graph image
- [ ] Images hot-linked from mamasako.pk
- [ ] Not yet tested on a real phone (only the emulator)

## Later
- Online payment (JazzCash / Easypaisa / card)
- Delivery fee by area
- Loyalty / coupons
- Sales charts and reports in the dashboard
- Multiple branches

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
- [ ] Keyboard and screen-reader pass on checkout and admin
- [ ] Hosted project: sign-ups off, RLS on every table, only real staff in `staff`, test account NOT created
- [ ] Favicon, meta descriptions, Open Graph image
