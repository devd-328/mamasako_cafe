# Design

Feel: a warm Sicilian kitchen in Karachi. Mustard cups, dark espresso, cream paper, handwritten accents.

## Colour tokens (`styles.css :root`)

| Token | Hex | Use |
|-------|-----|-----|
| `--mustard` | `#F7CB30` | Brand. Header, accents, buttons on dark |
| `--mustard-soft` | `#FCE9A4` | Soft fills, highlights |
| `--mustard-deep` | `#E0B21A` | Button hover shadow |
| `--espresso` | `#381B08` | Text, primary buttons, tab bar |
| `--espresso-2` | `#4A2410` | Dark slide / dark sections |
| `--cream` | `#FFF6E0` | Page background |
| `--cream-2` | `#F1E3C2` | Panels, borders |
| `--danger` | `#B3261E` | Form errors |

Pairs that pass contrast: espresso on mustard, espresso on cream, mustard on espresso, cream on espresso. Avoid mustard on cream.

The site is light-only by design (brand colours). The admin dashboard uses the same tokens; a dark mode is optional there.

## Type (Google Fonts)

- **Fraunces** (serif, 500–800) — `h1–h3`.
- **Poppins** (400–700) — body, UI.
- **Caveat** (700) — handwritten display, banner headlines only. Don't use for body text.
- Eyebrow: 0.75rem, uppercase, 0.2em tracking, 600.

## Shape and spacing

- Pills everywhere: buttons and chips use `border-radius: 999px`.
- Cards / slides: large radius (28px on the banner).
- Content width: `.wrap` = `min(1180px, 100% - 32px)`.
- Product photos: circles or rounded squares with a cream border.

## Components (reuse these)

`.btn` (espresso) / `.btn.alt` (mustard) / `.btn.block` · `.pill` · `.cart-btn` + `.badge-count` · `.tabbar` · `.eyebrow` · `.ribbon` · `.block-head` · `.tile` · `.item` card · `.qty` stepper · `.panel` · `.field` · `.seg` (radio segmented control) · `.toast` · `.free` (free-cookie notice) · `.link-arrow`

## Logo

Round cream badge centred over the mustard header, overlapping the content below. Rotates slightly on hover.

## Motion

- Home banner: crossfade + Ken Burns, auto-advance every 5.5s, pauses on hover/focus/hidden tab.
- Cards rise in on scroll (below-the-fold only).
- Story page: GSAP scroll chapters (shutters open, coffee pours, tray slides, name spells, route draws).
- All motion off under `prefers-reduced-motion: reduce`.

## Voice

Warm, short, a little storybook. "A free cookie is waiting for your first coffee." Not salesy.

## Admin dashboard look

Same palette and fonts, calmer: cream background, white cards, espresso text, mustard for the active nav item and "new" order highlights. Touch targets ≥44px (`min-h-11`) because staff will use it on phones. On mobile the sidebar becomes a top bar.

Built with Tailwind + shadcn/ui. Brand colours are mapped onto shadcn tokens in `app/globals.css`: `--primary` espresso, `--primary-foreground` mustard, `--background` cream, `--sidebar` espresso, `--chart-1` mustard. Use the token classes (`bg-primary`, `text-muted-foreground`…), not hex values. Light only.

## Fonts in code

`next/font` exposes them as CSS variables: `--font-fraunces`, `--font-poppins`, `--font-caveat`. `site.css` uses `var(--font-…)`. In the admin, Tailwind's `font-heading` is Fraunces and `font-sans` is Poppins.
