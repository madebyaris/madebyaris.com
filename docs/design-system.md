# Design system

Source of truth for madebyaris.com visuals. Rewritten 2026-12-26 with the UI density work (`docs/ui-density-plan-2026-12-26.md`). If this file and `app/globals.css` disagree, `globals.css` wins.

## Identity

Ahrefs-inspired, flat and editorial. Cobalt heroes, white body sections, one dark band type, orange only for action and highlights. No glassmorphism, no purple gradients, no stock 3D art. The one gradient bezel lives on the home `AgencyHeroVisual` console only.

## Colour tokens

Defined as CSS variables in `app/globals.css` (`:root`) and used as arbitrary values in JSX.

| Token | Value | Job |
|---|---|---|
| `--cobalt` | `#3A57FC` | Primary brand, hero bands, links, focus |
| `--cobalt-hover` | `#2944E0` | Hover states on cobalt |
| `--signal` | `#FF8800` | Primary buttons, highlights, poster accent |
| `--signal-hover` | `#E67600` | Button hover |
| hero orange | `#FFAC51` | Buttons and accents on cobalt |
| `--obsidian` / `--ink` | `#0B0C0E` | Text, dark sections |
| dark band | `#111830` | Dark feature bands, poster background |
| CTA band | `#121A36` | Closing CTA band |
| `--hairline` | `#E5E7EB` | Borders and dividers |
| `--surface-subtle` | `#F8FAFC` | Alternate section background |
| cobalt tint | `#EEF2FF` bg, `#DDE4FF` border | Chips and soft panels |
| amber tint | `#FFF3E0` bg, `#FFD9B3` border | Warning and example highlights |

Poster cards may use tints of the above (`#E1E9FF`, `#FFAC51`). Neighbouring posters never share a background.

## Type

- Sans: `--font-jakarta` (`--font-sans`).
- Display: `--font-space` (`--font-display`), used for headings through the `font-display` class.
- Mono: `--font-jetbrains` (`--font-mono`), used for labels, eyebrows, artifact text.

## Layout

- Content width: `max-w-[1200px]` with `px-5 sm:px-6 lg:px-10`.
- Sections: `py-16 md:py-24` for full bands; `mb-16` rhythm inside contained templates such as `SpecialistLanding`.
- Radius: 12px base (`--radius`), cards `rounded-2xl`, small elements `rounded-md`.
- Page hero (`components/page/hero.tsx`, `PageHero`): cobalt band by default, `obsidian` variant `#07080C`. With artwork the grid is `lg:grid-cols-[1.55fr_1fr]`. `bottomStrip` renders the darker strip under the hero copy.

## Motion

- Reveal animations live in `components/motion/architectural-motion.tsx` (`Reveal`, `StaggerGroup`, `StaggerItem`), easing `[0.22, 1, 0.36, 1]`, about 0.42 to 0.45s.
- Reduced motion: these components always render the same `motion.div` on server and client and carry `data-motion-reveal`. The `@media (prefers-reduced-motion: reduce)` block in `globals.css` forces `[data-motion-reveal]` to `opacity: 1; transform: none`. Never branch the rendered element type on `useReducedMotion()` for content wrappers: the server sends `opacity: 0` inline and React does not patch it during hydration, which left content permanently invisible. (Fixed 2026-12-26.)
- Poster hover motion is CSS only (`.poster-move`, `.poster-move-down` in `globals.css`), 0.6s, `transform-box: fill-box`.

## Visuals system

All service visuals are "artifacts": HTML and inline SVG drawings of the actual work (a build log, a query plan, a pull request), never abstract decoration.

### Primitives (`components/visuals/`)

- `artifact-frame.tsx`: window frame with title bar, language-aware "Example" / "Contoh" badge, `tone="light" | "dark"`, `data-visual` on the root, `aria-hidden="true"` on the whole drawing. Also exports `Bar`, `Row`, `Chip`, `Ok` helpers. Text inside artifacts is at least 12px.
- `artifact-panel.tsx`: flat tint panel (cobalt, amber, or midnight) with the artifact overlapping its top edge. Used in page bodies.
- `artifacts/*.tsx`: one file per artifact kind, each exporting a `Hero` and a `Detail` view and accepting `locale` and `subject` props so pages sharing a kind show different content.
- `hero-artifact.tsx`: the registry. `pickKind(text)` maps eyebrow label plus page title to a kind (`agent`, `saas`, `build`, `query`, `api`, `render`, `diff`, `rules`, `search`, `deploy`, `cms`, `checklist`, `order`). `HeroArtifact` is the `PageHero` fallback when a page passes no `visual` but has actions and an eyebrow icon. `visualsForPath(path, locale, subject)` returns hero, detail, and panel tone for `SpecialistLanding`.
- `StackDrawing` (`components/page/stack-drawing.tsx`) remains only for the SpaceXAI and MiniMax ambassador pages, handled inside `HeroArtifact`.

### Artifact kinds

| Kind | File | Shows |
|---|---|---|
| agent | `agent-run.tsx` | Run trace with tool calls; eval gate and spend cap |
| saas | `saas-shell.tsx` | App dashboard; tenants, plans, billing events |
| build | `build-log.tsx` | Terminal build before and after; dev server HMR update |
| query | `query-plan.tsx` | `EXPLAIN ANALYZE` full scan; same query on an index |
| api | `api-exchange.tsx` | Request and typed response; validation error shape |
| render | `render-profile.tsx` | Profiler flame bars; tree after the fix |
| diff | `pr-diff.tsx` | Diff with review comment; CI checks |
| rules | `rules-file.tsx` | `.cursor/rules` file in an editor; prompt to merge loop |
| search | `search-result.tsx` | Labelled search result; schema and rich result |
| deploy | `deploy-pipeline.tsx` | Commit, preview, production; route cache modes |
| cms | `cms-split.tsx` | WP admin beside the live page; publish to revalidate flow |
| checklist | `site-checklist.tsx` | Redirect map; backup, staging, launch checks |
| order | `order-flow.tsx` | Product and checkout; order, payment, stock events |

Rules for artifacts:

- Values are examples. The Example badge is always visible. Never put a client name or a claimed result inside an artifact. Real numbers must already exist on the site.
- Server components only, no new dependencies, no fake buttons.
- Indonesian pages get Indonesian artifact text (`locale="id"`).
- Pages that share a kind must pass different `subject` content (file names, queries, URLs).

### Poster cards (`components/visuals/`)

`poster-card.tsx` plus one scene per file in `posters/`, composed by `service-posters.tsx` (`ServicePosters`).

- Portrait card, about 4:5. Top: service name (mono, uppercase), two-tone headline, circular arrow chip. Bottom: one SVG scene that runs off an edge.
- One flat background per card from the palette or its tints. White text on cobalt and midnight, obsidian on orange and pale tints. Headline text must pass 4.5:1 contrast.
- Scenes use a few large repeated shapes, palette colours only, no gradients, no small UI text, no third-party logos.
- The whole card is one link with a visible focus ring. Headline and service name are real text. The scene is `aria-hidden` and carries `data-visual`.
- Motion: one element moves once on hover or keyboard focus (CSS `transform` only). The still state must look lively on its own. No loops, no autoplay carousel.
- Placement: all six on `/services` above the service list, and three (Next.js, WordPress, Technical SEO) on the home page between the outcomes band and pricing.

### Where visuals go

- One hero visual plus one or two body visuals per page. Not a visual in every section.
- `SpecialistLanding` shows the detail artifact in an `ArtifactPanel` beside the offers grid (stacks below `lg`).
- Custom service pages show the detail artifact in an "Example" section right after the hero: caption text left, panel right.
- Legal pages, blog posts, and the ambassador pages stay as they are.

## Copy and SEO guardrails

These constrain visuals too. Full rules: `.cursor/rules/site-copy.mdc`.

- Do not change H1 text, titles, descriptions, canonical URLs, or JSON-LD for visual work. The one allowed exception was the `/projects` count when dead client sites were removed.
- First person, sentence case, no em or en dashes, no not-X-but-Y constructions, no invented clients or numbers.
- CTAs name the next step. FAQ schema must match the visible FAQ.
- `pnpm copy:check` must pass. Artifact and poster headlines are copy.
