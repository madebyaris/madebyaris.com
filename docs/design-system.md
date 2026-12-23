# madebyaris.com design system

This describes the studio paper redesign. Source of truth: `app/globals.css`, `components/document-shell.tsx`, and the shared components in `components/page/`. If this file and the code disagree, the code wins. Fix this file.

## Look

Warm paper, ink type, one burnt-orange action color. Pages are left-aligned, with hairline rules and quiet space. Dark ink is reserved for the footer and a few proof bands.

## Layout shell

- Page background: `#F4F0E7`.
- Content rail: max width 1120px, padding `px-5 sm:px-6 lg:px-10`.
- Header is paper on every route. It stays sticky and gains a hairline after scroll.
- Footer is ink `#161410`.

## Color

| Use | Value |
|---|---|
| Headings and body ink | `#1A1814` |
| Secondary text | `#5C574E` |
| Hairline | `#DDD6C8` |
| Raised surface | `#FBF8F2` |
| Action | `#C2410C` |
| Dark band / footer | `#161410` |

## Typography

- Body: Plus Jakarta Sans.
- Display: Space Grotesk, medium weight, about `-0.03em` tracking.
- Labels: JetBrains Mono, small, uppercase tracking.
- One H1 per page.

## Buttons

- Primary: `.btn-primary`, burnt orange, white text, press scale `0.97`.
- Secondary: `.btn-secondary`, raised paper fill `#FBF8F2`, hairline border `#DDD6C8`.
- Labels name the next step.

## Shared components

| Component | Use |
|---|---|
| `components/page/hero.tsx` | Paper hero with H1, lead, optional visual |
| `components/page/faq.tsx` | Native details FAQ |
| `components/page/cta-band.tsx` | Closing action row |
| `components/related-post-card.tsx` | Archive and related posts |

## Motion

CSS transitions use `--ease-out` (`cubic-bezier(0.23, 1, 0.32, 1)`). Shared Framer Motion reveals currently render content immediately, without an opacity fade. Hover is a short color change. Reduced motion keeps opacity and color, and drops movement and press scale.
