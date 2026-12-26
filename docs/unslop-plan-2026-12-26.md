# Unslop plan: real type, fewer decorations, one halftone signature

Planned 2026-12-26 by Opus 5.6 for Muse Ember 1.1 max to implement. Work on branch `feat/ui-density-visuals`. This file is self-contained. Where it conflicts with `docs/ui-density-plan-2026-12-26.md` or `docs/design-system.md`, this file wins.

## What the owner asked for

1. Some of the design feels like AI slop. He pointed at the home `eval-gate.ts` card, the Fastify 422 card, the "Live global studio hours" block, the two tilted windows in the home hero, and the footer availability card.
2. He wants art like two references he attached: large single-colour halftone dot images (a reaching hand, a cropped face) on a flat ground with a lot of open space.
3. "Start a project" in the header must be more visible, through its background colour.

He likes the cobalt Ahrefs-style identity and the poster cards, and he dislikes empty pages. Keep all three in mind: remove decoration, then fill the space with something specific to him.

## Direction

![Halftone direction](unslop/halftone-direction.png)

Made from `public/aris.png`: Aris in a batik blangkon with a gold brooch. No template has this picture, which is why it is the signature. The three treatments are white on cobalt, cobalt on cream, and obsidian on hero orange.

The references set the technique only. Do not copy, trace, or download those two artworks.

## Before you start

- Read `AGENTS.md`, `.cursor/rules/site-copy.mdc`, and the relevant guides in `node_modules/next/dist/docs/` (fonts, images).
- `docs/b2b-pivot-research-2026-11-08.md` belongs to the owner. Do not touch, stage, or commit it.
- `pnpm build` rewrites `lib/published-blog-slugs.generated.ts`. Restore it with git before each commit.
- Do not change H1 text, titles, descriptions, canonicals, or JSON-LD. The home H1 is a small label by an earlier SEO choice. Leave it.
- Record a baseline first: Lighthouse mobile LCP and total JS for `/`, `/services/fastify-development`, and `/contact` on a production build. Save the numbers in the PR or final report.
- Commit once per phase. Do not push.

## Measured problems

Production build, 58 routes, headless Chrome.

| Finding | Number |
|---|---|
| Brand fonts rendering | None. All text falls back to the system font, on the live site too |
| Fake windows visible at 1440 | 94 |
| Numbered or small section labels (`section-index`) in `main` | 235 |
| Artifact bodies reused on more than one page | 21 of 49 |
| Routes that scroll sideways at 390 | 5: `/ai-implementation`, `/jasa-implementasi-ai`, `/jasa-pengembangan-produk`, `/product-engineering`, `/services/vibe-code-friend` |
| Routes with a clipped artifact at 390 | 10 more |
| White text on `#FF8800` | 2.39:1, fails |
| Obsidian on `#FF8800` / `#FFAC51` | 8.18:1 / 10.5:1 |
| Poster second line (`opacity-55`) | Fails on five of six backgrounds: 2.66 to 4.14:1 |

---

## Phase 1: fixes with no taste involved

### 1.1 Fonts

`globals.css` builds `--font-sans`, `--font-display`, and `--font-mono` on `:root` from the next/font variables, but those variables are set by classes on `<body>`. At `:root` they do not exist, so all three tokens become invalid. This is a main reason the terminals and code look fake.

- In `components/document-shell.tsx`, split out `documentFontClassName()` with the three `.variable` classes and put it on `<html>`.
- Apply it to every `<html>`: `app/d/[docLang]/layout.tsx`, the one in `document-shell.tsx`, and `app/global-not-found.tsx`. Keep the other classes on `<body>`.
- Verify through DevTools or CDP `CSS.getPlatformFontsForNode`: headings use Space Grotesk, body uses Plus Jakarta Sans, code uses JetBrains Mono.
- The real fonts are wider, and the monospaced text makes the overflow in 1.4 worse (168px instead of 114px on `/services/vibe-code-friend`). Recheck header, buttons, and labels for wrapping at 390, 1024, and 1440.

### 1.2 "Start a project"

`components/header.tsx`, about line 270.

- On cobalt and obsidian headers: solid `#FFAC51`, text `#0B0C0E`, hover `#FFC689`. No border, no translucent white.
- On the white header: solid `#FF8800`, text `#0B0C0E`, hover `#FFAC51`.
- Size: 40px high, `px-5`, `text-sm font-semibold`, `whitespace-nowrap`. Focus ring: 2px white on dark headers, 2px cobalt on the white one, 2px offset.
- Delete the "UTC+7 · EU/SG/ID" label and its green dot beside it.
- The black top bar has a yellow "Book a call" button competing with this one. Make it a plain white underlined text link, same href.
- Give the mobile menu CTA the same colours. Keep the `contactHref` target.

### 1.3 All orange buttons

In `globals.css`, change `.btn-primary` text and its hover text from white to `#0B0C0E`, and drop the orange glow shadows. Check every place that overrides it.

### 1.4 Mobile

- The sideways scroll comes from the inserted "Example" sections: their grid children lack `min-w-0`. Phase 2 deletes those sections. Any two-column grid holding code still needs `min-w-0` on its children.
- The home `eval-gate.ts` card touches the console below it with a 0px gap. Phase 3 replaces the card. Whatever takes its place needs at least 32px below it.

### 1.5 Poster contrast

In `poster-card.tsx`, replace `opacity-55` with a solid colour per background that passes 4.5:1. If a background cannot support a second tone at that ratio, use one tone.

---

## Phase 2: subtract

For each item ask what the reader loses if it goes. If the answer is nothing, delete it.

| Element | Action |
|---|---|
| "Example" / "Contoh" section after the hero, 35 pages | Delete the whole section and unused imports. Find them with `rg -l "section-index[^>]*>\s*(Example\|Contoh)" app -g '*.tsx'` |
| Detail artifact beside offers in `specialist-landing.tsx` | Delete. Offers take the full width |
| Three coloured window dots in `artifact-frame.tsx` | Delete |
| "Example" pill | Replace with one plain caption under the artifact: "Example output" / "Contoh keluaran". It stays visible, because the values are not real |
| Tinted panel behind frames (`artifact-panel.tsx`) | Delete once unused |
| Tilted, overlapping windows in the home hero | Delete |
| Chips such as "Fallback model ready" and "Stops at the cap" | Delete |
| Green status dots and pulsing pills, sitewide | Delete unless driven by live data |
| Numbered labels ("01 / Diagnosis", "02 / Scope & Deliverables") | Delete the label where the heading says the same thing. Keep numbers only for real ordered steps |
| Uppercase, letterspaced mono labels | Mono is for code, commands, and data. Everything else becomes sentence-case sans, `text-sm` |

### Timezone block (`components/interactive/timezone-overlap.tsx`, home and contact)

Replace the globe box, status pill, and four clock cards with one component:

- Heading: "When we can talk". One sentence: "I work from Sidoarjo, Indonesia (UTC+7)."
- One 24-hour rail with my working hours as a solid bar and a now marker, plus the visitor's own local time worked out in the browser. Render a stable server state first so hydration does not shift the layout.
- On mobile the rail must fit 390px without scrolling.
- Take the working hours from the existing component. Do not invent any.
- Fix the stated overlap. 14:00 to 17:00 WIB is 08:00 to 11:00 in central Europe in winter and 09:00 to 12:00 in summer. The site says 08:00 to 12:00. Compute it with `Intl` in the component. In the FAQ on the home page and `/services`, use: "14:00 to 17:00 WIB, which is 08:00 to 11:00 CET in winter and 09:00 to 12:00 CEST in summer". This text feeds the FAQ schema, so the visible answer and JSON-LD must stay identical. It is the only allowed schema change.

### Footer (`components/footer.tsx`, about lines 60 to 118)

Remove the glass card, the pulsing "Available for new builds" pill, the live clock, and the uppercase labels. Replace them with one large line, "Tell me what you are building.", a "Start a project" button in the 1.2 dark style, and "I reply within 24 hours." Delete `live-clock.tsx` if nothing else imports it.

---

## Phase 3: the halftone signature

### Asset pipeline

- Write `scripts/generate-halftone.mjs` with `sharp`, which is already a dependency. Port the method in `docs/unslop/halftone-prototype.py`: crop, mask, resize to a dot grid, then one circle per cell with the radius from the square root of tone. Commit the script and its output.
- Tone rule: on a dark ground, bright areas make big dots. On a light ground, dark areas make big dots. Getting this wrong produces a photo negative.
- Mask out the ceiling and the lamp. The prototype polygon has visibly straight edges along the hat and jaw, so refine it until the outline looks natural at full size.
- Output to `public/halftone/`. Compare one SVG path per image against lossless WebP or PNG at 2x and ship the smaller. Target under 60 KB each.
- Never put thousands of circles in the DOM. Use `next/image` or a CSS background with fixed dimensions, so nothing shifts.
- Grid: 70 to 80 columns for the portrait, 45 to 50 for the tight crop. Dots should read as dots at the displayed size, on mobile too.

### Subjects

1. `portrait`: head, collar, and brooch.
2. `face`: tight crop of the face and hat.
3. `brooch`: the gold brooch and chain, very large, cropped off an edge.
4. `kawung`: the traditional batik motif of four ovals around a centre, drawn from geometry in the script. It needs no source photo and links to the blangkon.
5. `hand`: optional. Only if Aris supplies his own photo of his hand. Ship without it and leave no placeholder.

No stock photos, no AI-generated people, no third-party artwork.

### Rules

- One ink on one flat ground, chosen from cobalt, white, obsidian, `#FFAC51`, and cream `#FFF8EE`. Cream is new. Add it as a token and use it only behind halftone art.
- The image is large and runs off at least one edge. No card, border, radius, shadow, caption chip, or gradient around it.
- At most one halftone in view at a time and two on a page.
- Text never sits on top of dots.
- No parallax, no animated dots, no fade-in.
- Decorative uses get `alt=""`. The portrait on home and about gets `alt="Aris Setiawan"`.

### Placement

| Place | Art |
|---|---|
| Home hero, right column | `portrait`, white on cobalt, running off the bottom of the hero copy area. On mobile it sits below the buttons at about 60% width, right-aligned |
| Home "Agency Delivery Control Center" | It already shows the same photo. Remove its photo column and let the stage details take the width. Remove the purple and orange gradient bezel and the status dot |
| `/about` | `face`, cobalt on cream, replacing the visual added in the density work. Keep one real photo on the page |
| `/contact` | `brooch`, obsidian on `#FFAC51`, as a side panel by the form. On mobile, a short band below the form |
| Closing CTA band on service pages | `kawung`, a lighter cobalt on the dark band, filling the right third. Hidden below `md` |
| 404 | `face`, cropped to the eyes |

Posters stay on `/services` and home. To keep one illustration language, they stay flat shapes with no halftone inside, and no halftone appears next to the poster row.

### Layout references (Uizze, checked 2026-12-26)

Each reference settles one layout decision. Take the arrangement only. Colours, fonts, copy, and art stay ours. Open the image before building the section.

| Section | Reference | Take this | Leave this |
|---|---|---|---|
| Home hero | [Stripe](https://uizze.com/packs/51946660-f763-427c-bc17-7784c1fbe255) ([image](https://media.uizze.com/web-captures/stripe/20261021T013800101Z/image-53f2a3e22dea325b835bd236.webp)) | One large artwork running off the right edge with no frame, plain left-aligned text, two buttons, and a solid header CTA | The gradient, and the text overlapping the art |
| Service hero with code (`/services/fastify-development`) | [Meteosource](https://uizze.com/packs/f355bdf3-0ebe-4026-8e81-ec4d0a8fdfb4) ([image](https://media.uizze.com/web-captures/athena-v2-f355bdf3/20261207T211140904Z/image-3f0468cceb9986f600b1ebc8.webp)) | One tall code panel holding request then response, starting in the coloured hero and running down past its bottom edge into the white section. Text in that section stays in the left column beside it | The photo background, the tabs, the icon row. On mobile the panel sits below the buttons, fully inside the hero |
| Contact | [Mixpanel](https://uizze.com/packs/9370cf44-83ec-4c90-9e43-43fbd5e33f8d) ([image](https://media.uizze.com/web-captures/athena-v2-9370cf44/20261118T182253320Z/image-c9729853418a50272fdf759b.webp)) | Form on the left without a card around it, one large artwork filling the right half, nothing else competing | The illustration style and pill-shaped inputs |
| Footer | [Glue](https://uizze.com/packs/6369871a-ec67-4696-9ef2-f8d7768ab9b8) ([image](https://media.uizze.com/web-captures/athena-v2-6369871a/20261205T055731918Z/image-9f4077ea3ffcf1238e14ad8e.webp)) | Closing line, one sentence, and one button in their own row, then a hairline, then plain link columns with sentence-case headings | The glow, the centred text (ours is left-aligned), and the second button in the columns |

Uizze had no direct match for halftone art or for a hero led by one person's portrait. Those come from the owner's two reference images and the prototype.

---

## Gate: stop here for approval

Do Phases 1 to 3 on these surfaces only: header, footer, home, `/services/fastify-development`, and `/contact`. Also redraw the `api` artifact for the Fastify hero now, using its Phase 4 rules and the Meteosource layout, so the gate shows one finished service page. The font, button, and token changes are global by nature. Leave the remaining deletions for Phase 4.

Then stop. Show Aris full-page screenshots at 1440 and 390 for all three pages, next to the current versions, and wait for his answer. Do not continue on your own approval.

---

## Phase 4: rollout

### Artifacts that stay

One per service page, in the hero, and only when it shows something the reader would check. Give each its natural form, not the same window:

| Kind | Form |
|---|---|
| build | Bare terminal on obsidian with a real command and output |
| diff | Diff with line numbers and a file path |
| query | `EXPLAIN` output as plain preformatted text |
| api | Request, rule, response. No nested cards |
| rules | File contents with the real path as a heading |
| search | A search result on white, with no window |
| deploy | Three lines of deploy log |
| cms, saas, order, checklist, agent, render | Keep only if the redraw looks like the real tool. Otherwise the hero uses `kawung` |

- Title each artifact with a real file, command, or URL. Page labels such as "Fastify development" are never titles.
- Text is at least 13px, in JetBrains Mono, and wraps or fits at 390px.
- No two pages share the same artifact body. When a child page has nothing specific to show, use `kawung` in the hero.
- Indonesian pages use Indonesian text. `/services/nextjs-development/agency-indonesia` currently gets an English one. Check its body language and match it.
- `/services/wordpress/optimization` is about speed, but shows a launch checklist. Give it a speed example or none.
- `pickKind()` guesses the kind from label text. Replace it with an explicit choice per page.
- Delete artifact, panel, and helper files that nothing imports.

### Everything else

- Apply the Phase 2 table to the remaining pages.
- Radius: 6px for buttons and inputs, 12px for real containers. Remove `rounded-2xl` from anything that is only a text group, and remove the group's border and background too.
- Rewrite `docs/design-system.md`: fonts on `<html>`, button colours, halftone rules, artifact forms, and the list of removed patterns. Remove its claim that pages sharing a kind show different content.

Legal pages and blog post bodies stay as they are, apart from the fonts, header, and footer.

## Phase 5: acceptance checks

Run against a production build and report actual results, including failures.

1. At 390, 768, 1024, and 1440, on all 58 routes: no sideways scroll, and no visual clipped except halftones meant to run off an edge.
2. Rendered fonts confirmed on five routes, including a 404 and an Indonesian page.
3. Contrast: every button, poster line, and caption at 4.5:1 or better.
4. Zero sitewide: window dots, pulsing pills, inserted Example sections, and artifact bodies used on two pages.
5. Reduce Motion on all 58 routes: no hidden content.
6. Full-page mobile screenshots, read from top to bottom, for ten routes across all templates.
7. H1, title, description, canonical, and JSON-LD diffed against `637cd0a`. The only accepted differences are the timezone FAQ answer and the already approved `/projects` count.
8. LCP and total JS no worse than the baseline.
9. `pnpm lint`, `pnpm copy:check`, `pnpm build`, and the existing SEO and WooCommerce checks pass.
10. A separate agent that did not write the code gets this plan and the screenshots, and names the single worst remaining problem. Fix it and repeat, for at most three rounds.

## Decisions already made

- The portrait is the main signature. A hand waits for Aris's own photo.
- Orange buttons use dark text everywhere, because white fails contrast.
- The 35 inserted sections are deleted, not redesigned. They repeat what the pages already say.

Aris can overrule any of these at the gate.
