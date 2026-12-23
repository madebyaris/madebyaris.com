# madebyaris.com design system

This describes the Ahrefs-language redesign. Source of truth: `app/globals.css`, `components/document-shell.tsx`, and the shared components in `components/page/`. If this file and the code disagree, the code wins. Fix this file.

## Look

Flat cobalt heroes, crisp white pages, cool gray surfaces, and one orange action color. Pages are left-aligned, with hairline rules and quiet space. Near-black is reserved for the footer and proof bands.

## Layout shell

- Page background: `#FFFFFF`.
- Content rail: max width 1120px, padding `px-5 sm:px-6 lg:px-10`.
- Header is cobalt `#3A57FC` on every route. It stays sticky.
- Footer is near-black `#0B0C0E`.

## Color

| Use | Value |
|---|---|
| Headings and body ink | `#0B0C0E` |
| Secondary text | `#525660` |
| Hairline | `#E5E7EB` |
| Raised surface | `#F8FAFC` |
| Hero / header cobalt | `#3A57FC` |
| Action fill | `#FF8800` |
| Action label | `#0B0C0E` |
| Dark band / footer | `#0B0C0E` |

White text on `#FF8800` is 2.39:1, so primary buttons use ink labels. White on cobalt is 5.32:1.

## Typography

- Body: Plus Jakarta Sans.
- Display: Space Grotesk, medium weight, about `-0.03em` tracking.
- Labels: JetBrains Mono, small, uppercase tracking.
- One H1 per page.

## Buttons

- Primary: `.btn-primary`, orange fill `#FF8800`, ink text, press scale `0.97`.
- Secondary on white: `.btn-secondary`, cool fill `#F8FAFC`, hairline border `#E5E7EB`.
- Secondary on cobalt: transparent fill, white border, white text.
- Labels name the next step.

## Shared components

| Component | Use |
|---|---|
| `components/page/hero.tsx` | Cobalt hero with H1, lead, optional visual |
| `components/page/faq.tsx` | Native details FAQ |
| `components/page/cta-band.tsx` | Closing action row |
| `components/related-post-card.tsx` | Archive and related posts |

## Motion

CSS transitions use `--ease-out` (`cubic-bezier(0.23, 1, 0.32, 1)`). Shared Framer Motion reveals keep content visible and move it a short distance into place. Hover is a short color change. Reduced motion keeps opacity and color, and drops movement and press scale.
