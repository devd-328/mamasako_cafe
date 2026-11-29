# Business

**Mamasako Coffee & Cookie** — a coffee shop in Karachi, Pakistan. Current live site: mamasako.pk (WordPress). This project replaces it.

## Story (source of truth for copy)

1920s Sicily: a kind old woman in a stone house among olive groves served coffee to anyone who knocked. She started putting cookies beside the cups. Customers called her "Mamasako". The idea travelled Sicily → London → Karachi.

## Offer and rules

- **Free cookie with every cup of coffee.** In code, every item in a category with `coffee: true` (Hot Coffee, Cold Coffee, Frappes) earns one cookie per unit. Hot Chocolate and Iced Chocolate count too, because they sit in those categories — *unconfirmed with client* (see roadmap).
- **In-store only** categories: Sicilian Specials, Moroccan Tea. Shown with an "In store only" note and "Order at the café" in place of the add button, so they can't go in the cart.
- Signature item: **Mamasako Signature Frappe** ("made nowhere else").
- Prices are PKR, whole rupees, shown as `₨ 1,200`.

## Ordering

- No online payment. The cart builds a WhatsApp message to the shop and opens `wa.me`.
- Order types: Delivery (needs address) or Pick-up.
- Delivery fee: confirmed on WhatsApp, not computed on the site.

## Contacts

- WhatsApp: `923369306306` (in `lib/site.ts` as `WHATSAPP`)
- Address, hours, socials: *not yet collected* (see roadmap).

## Menu

Lives in the Supabase `categories` and `items` tables (7 categories, 57 items, seeded from mamasako.pk/menu). `lib/fallback-menu.ts` keeps a copy as an offline fallback. The database is the source of truth.
