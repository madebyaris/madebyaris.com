# UI density plan: fill the empty space with relevant visuals

Audited at commit `637cd0a` on 2026-12-26. Written for an implementing agent that has not seen the original conversation.

## Goal

Aris likes the current cobalt, Ahrefs-style design. Keep it. The problem is that almost every page feels empty. Fill the space with visuals that show what each page sells, so a visitor understands the service before reading the paragraph.

This is not a redesign. Do not change the palette, fonts, header, footer, URLs, metadata, H1 text or JSON-LD.

## What the audit found

58 routes were rendered at 1440x900 (every static marketing route plus `/blog`).

1. **Content is invisible with Reduce Motion on, locally and in production.** Blocks stay at `opacity: 0` even after scrolling: 15 on `/`, 15 on `/about`, 8 on `/projects`, 7 on `/ai-implementation`, 4 on `/services`. Other pages that use `OpenSourceProjects` are probably affected too.
2. **The home hero is empty on the right.** The copy sits in `max-w-4xl` with no second column.
3. **56 of 58 routes have no large visual below the hero.** Only `/` and `/blog` do. The count covers `img`, `svg`, `canvas` and `video` of at least 160x90, so HTML-built panels such as `GeoDiagnosticShowcase` are missed. Nearly everything else is text, small icons and hairlines.
4. **Hero visuals are generic.** Most service heroes use the same `StackDrawing` with a different icon, so Vite, database and Cursor pages look alike. All seven WordPress pages that have an image share `wordpress.jpg`.
5. **`/projects` lists dead client sites as live.** Mary Jardin and Picastock redirect to GoDaddy for-sale pages, Ortensia Village does not resolve, and Bacakomik looks like a parked link directory. The page still says "16 live client web apps".
6. **`docs/design-system.md` is wrong.** It describes an older zinc and orange glass design. Do not follow it. Phase 5 rewrites it.

## Rules

- Read `AGENTS.md`, `.cursor/rules/site-copy.mdc` and `.cursor/skills/site-copywriting/SKILL.md` first. Read the relevant guide in `node_modules/next/dist/docs/` before writing Next.js code.
- **Show the work.** Every visual must be an artifact of that service: a build log, a query plan, a pull request, a search result. No abstract blobs, stock 3D art or decorative icons. Poster cards (Phase 4) may be playful illustrations, but the drawing must still show the service.
- **No invented proof.** Artifact values are examples, so show a visible "Example" label (`Contoh` on Indonesian pages). Never put a client name or a claimed result inside an artifact. Real numbers must already be on the site.
- **Tokens only.** Cobalt `#3A57FC`, dark cobalt `#2944E0`, orange `#FF8800`, hero orange `#FFAC51`, midnight `#111830`, obsidian `#0B0C0E`, hairline `#E5E7EB`, subtle `#F8FAFC`. Use the existing display and mono fonts. Reuse the gradient bezel from `AgencyHeroVisual` on the home page only.
- **Server components by default.** Build artifacts from HTML and inline SVG. No new dependencies, no new images for artifacts, no client JS unless a control really works. Do not draw buttons that do nothing.
- Artifacts are illustrative: put `aria-hidden="true"` on the drawing, and keep any information the reader needs in the page text.
- Text inside an artifact is at least 12px at every breakpoint.
- References are for layout only. Do not copy another company's branding, copy or screenshots.

## References (Uizze)

| Use for | Reference | What to take |
|---|---|---|
| Home and service heroes | [Doppler](https://uizze.com/packs/8933564b-5748-4c2d-8bdd-12a5a6fce5c6) | Copy left, one large product frame right, thin lines behind it tying it to the background |
| Service page body | [Steel](https://uizze.com/packs/6343ee01-1ba0-4234-a7db-e43842900ebf) | Text beside a flat colour panel, with a code window overlapping the panel edge |
| `/projects` cards | [tldraw](https://uizze.com/packs/7de88188-6bba-4960-9eb8-bbaafb18c64d) | Cropped product screenshot next to a short description and one link |
| Poster cards | Two video stills Aris sent (paths in Phase 4) | One flat colour per card, short two-tone headline at the top, one big lively drawing filling the lower half |
| `/contact` | [Intercom](https://uizze.com/packs/1cd03ad8-f14d-4289-a454-a30204887f2c) | Proof and a face on one side, form on the other |

## Phase 0: fix bugs first

1. **Reduce Motion.** File: `components/motion/architectural-motion.tsx`. `Reveal`, `StaggerGroup` and `StaggerItem` return a plain `<div>` when `useReducedMotion()` is true. The server has already sent `opacity: 0`, and React does not patch that attribute during hydration, so the block stays hidden. Render the same element on server and client. Suggested fix: remove the `if (reduced)` branches and wrap the output in `<MotionConfig reducedMotion="user">`. This fix has not been tested yet.
   - Done when: with Reduce Motion emulated, no block in `main` stays below 0.1 opacity after a full scroll on `/`, `/about`, `/projects`, `/services`, `/ai-implementation` and `/product-engineering`, and the hydration warning is gone.
2. **Dead client sites.** File: `app/d/[docLang]/(marketing)/projects/server-page.tsx`. Follow decision A below. The "16 live" text in the metadata description is hardcoded, so update it with the list.
3. **Home journal section.** It rendered blank in full-page captures. It uses `cv-auto`, so this may only be a capture artefact. Scroll to it in a real browser and fix it only if it is really blank.

## Phase 1: primitives and the home hero

Stop after this phase and show Aris the home page and the WordPress poster card (see Phase 4) at 1440 and 390 before continuing. Build that one poster as the style sample for the rest. Preview it on a temporary local route and do not commit the route.

Create `components/visuals/`:

- `artifact-frame.tsx`: window frame with title bar, "Example" label, `tone` (`light` or `dark`), and `data-visual` on the root so coverage can be counted.
- `artifact-panel.tsx`: flat colour panel (cobalt tint, amber tint or midnight) with an artifact overlapping one edge. Used in page bodies.
- `artifacts/*.tsx`: one file per artifact in the table below. Each exports a `Hero` and a `Detail` view that show different moments of the same job, and takes `locale: 'en' | 'id'`.

Home hero, in `app/d/[docLang]/(marketing)/page.tsx`:

- Change the copy block to a grid at `lg`: about `1.6fr / 1fr` with a 48px gap. Keep all copy and both CTAs.
- The headline is about 716px wide at a 1440 viewport, which leaves too little room. Reduce it to about `3.25rem` at `lg` and `3.9rem` at `xl`. It must stay on three lines.
- Right column: `AgentRun` hero, two overlapping frames. Back frame: a run trace (request, tool call, answer). Front frame: an eval gate and a spend cap bar. Extend thin lines behind it into the cobalt background.
- Let the right column align with the top of the headline and end near the CTA row.
- Keep `AgencyHeroVisual` below. Remove anything the new visual repeats. Do not add a second portrait.
- Below `lg`, place the visual after the CTAs, showing the front frame only, at most 260px tall.

## Phase 2: artifacts and page mapping

| Artifact | Hero view | Detail view | Routes |
|---|---|---|---|
| `AgentRun` | Trace with tool calls | Eval gate and spend cap | `/`, `/ai-implementation`, `/jasa-implementasi-ai`, `/services/ai-development/ai-integration` |
| `SaasShell` | Small app dashboard | Plan, tenant and billing state | `/product-engineering`, `/jasa-pengembangan-produk`, `/services/ai-development/ai-mvp`, `/services/saas-development`, `/services/saas-development/jasa-pembuatan-aplikasi-web`, `/services/php-development/custom-applications` |
| `BuildLog` | Terminal with old and new build | Dev server update after a save | `/services/vite-development`, `/services/jasa-vite` |
| `QueryPlan` | Slow query plan with the scan marked | Same query after an index | `/services/database-optimization`, `/services/jasa-optimasi-database`, `/services/php-development/database-solutions` |
| `ApiExchange` | Request and typed response | Schema validation error | `/services/fastify-development`, `/services/jasa-fastify`, `/services/php-development/api-development`, `/services/php-development` |
| `RenderProfile` | Flame chart with one hot component | Same tree after the fix | `/services/react-app-improvement`, `/services/jasa-optimasi-react` |
| `PrDiff` | Diff with a review comment | CI checks on the pull request | `/services/clean-code-for-teams-and-ai`, `/services/jasa-clean-code`, `/services/vibe-code-friend/code-fixing` |
| `RulesFile` | `.cursor/rules` file beside the editor tree | Prompt, plan, diff, review loop | `/services/vibe-code-friend`, `/services/vibe-code-friend/ai-ide-tutoring`, `/guides/cursor`, `/cursor-ambassador` |
| `SearchResult` | Search result with parts labelled | Schema markup and its rich result | `/services/seo`, `/services/seo/jasa-seo`, `/services/nextjs-development/nextjs-seo`, `/services/ai-search-geo-aeo` (hero only, it already has `GeoDiagnosticShowcase`) |
| `DeployPipeline` | Commit, preview, production | Route list by static, cached, dynamic | `/services/nextjs-development`, and its `vercel`, `nextjs-indonesia` and `agency-indonesia` pages |
| `CmsSplit` | WordPress editor beside the live page | Publish event refreshing the page | `/services/wordpress`, and its `headless-development`, `theme-development`, `plugin-development` and `jasa-wordpress` pages |
| `SiteChecklist` | Old URL to new URL map | Backup, staging, launch checks | `/services/wordpress/migration`, `redesign`, `maintenance`, `optimization`, `/services/php-development/modernization` |
| `OrderFlow` | Product page and checkout | Order, payment, stock sync | `/services/wordpress/woocommerce`, `/services/wordpress/jasa-woocommerce` |

Pages that share an artifact must pass different content (file names, queries, URLs) through props, so no two pages show the same picture.

Leave these alone: `/spacexai-ambassador`, `/minimax-ambassador` and its child page (keep `StackDrawing`), `/privacy-policy`, `/terms-of-service`, `/blog` and blog posts.

## Phase 3: put them on the pages

1. Start with `components/page/specialist-landing.tsx`. Add a required `visual` prop holding the hero and detail views. This covers ten pages:
   - Hero: pass the hero view to `PageHero` through its existing `visual` prop.
   - Offers section: heading and offers on one side, `ArtifactPanel` with the detail view on the other. It stacks below `lg`.
   - Reduce the gap between sections by about a quarter where both neighbours are text only.
2. Apply the same pattern to the other mapped pages: hero view in `PageHero`, detail view beside the section that lists what the buyer gets.
3. Replace `HeroImage` on mapped pages. Keep the JPGs, because metadata uses them as social images.
4. Limit: one hero and one or two body visuals per page. Do not put a visual in every section.

## Phase 4: pages that need their own layout

- **`/projects`**: replace the logo list with cards in the tldraw layout. Feature RankMySEO first with a real screenshot, since Aris owns it. For client sites follow decision B. Draw a small architecture diagram for each of the three NDA projects from its existing text.
- **`/services`**: the ten Build rows are text only. Put the six poster cards below at the top of the Build section, then keep all ten rows as a compact list under them so no link or description is lost.
- **`/contact`**: keep the form first on mobile. On desktop, add the founder portrait (`public/aris.png`) and existing proof beside the form. Do not change form fields, validation or submit behaviour.
- **`/about`**: the hero is already strong. Add one visual to the stack section, and make the long timeline more compact.

### Poster cards

Aris wants colourful, lively cards like the ones in these stills:

- `/Users/aris/.grok/agent-host-daemon/projects/Users-aris-local-document-madebyaris-com-madebyaris-com/assets/image-cb8d7895-b63e-4742-9fc7-223b8fc66424.png`
- `/Users/aris/.grok/agent-host-daemon/projects/Users-aris-local-document-madebyaris-com-madebyaris-com/assets/image-1ec4ddc0-6b63-4835-a450-5d3be0730d49.png`

Take the composition: a poster with one idea. Do not copy the Stripe, Figma or bookshop artwork, logos or headlines.

Build `components/visuals/poster-card.tsx` and one SVG scene per file in `components/visuals/posters/`.

- Portrait card, about 4:5. The top 40% holds the service name (small), the headline and an arrow. The scene fills the rest and runs off at least one edge.
- One flat background per card. White text on cobalt and midnight, obsidian text on orange and pale tints. Neighbouring cards never share a colour.
- Draw with a few large, simple shapes and repeat them. Use palette colours and tints of them. No gradients, no small UI text, no third-party logos.
- The whole card is one link with a visible focus ring. Headline and service name are real HTML text. The scene is `aria-hidden` and carries `data-visual`.
- Motion: on hover and keyboard focus, one part of the scene moves once, 400 to 700ms, using CSS `transform` only. The still state must already look lively, because touch and Reduce Motion users see only that. No loops and no autoplay carousel.

| Card | Links to | Draft headline | Scene | Moves |
|---|---|---|---|---|
| AI agents | `/ai-implementation` | An agent that stops at its budget. | A round agent on a track of tool tiles, held by a gate | Agent rolls up to the gate |
| Product engineering | `/product-engineering` | From sketch to working product. | Outlined wireframe blocks turning into solid coloured ones | Last blocks drop into place |
| Next.js | `/services/nextjs-development` | Push a commit. See it live. | Rows of page tiles, changing from outline to filled | A wave runs across the tiles |
| WordPress | `/services/wordpress` | Your team writes. The site keeps up. | Content blocks flying out of an editor into a page | Blocks travel along their arc |
| Technical SEO | `/services/seo` | Help Google find the right page. | A tall stack of result cards with one pulled forward | That card slides out further |
| Cursor workflows | `/services/vibe-code-friend` | Teach your editor your rules. | A large pointer sorting loose rule cards into a neat pile | Cards snap into the pile |

Headlines are drafts. Check them against the copy rules.

Where they go:

- `/services`: all six, three columns at `lg`, two at `sm`, one below that.
- Home: a row of three between the outcomes band and the pricing section. Use Next.js, WordPress and Technical SEO, and swap out any that `AgencyCapabilityShowcase` already covers.
- Nowhere else for now. Service pages keep the artifacts, which show more detail.

## Phase 5: checks and docs

- Rewrite `docs/design-system.md` to match `app/globals.css` and the new visuals.
- Remove `StackDrawing` as the automatic fallback in `components/page/hero.tsx` so new pages have to choose a visual. Pass it explicitly on the ambassador pages, and on `/blog/category/[slug]` if it uses it today.
- Run `pnpm lint`, `pnpm copy:check`, `pnpm build`, `pnpm seo:check` and `pnpm test:jasa-woocommerce-page`.
- `next dev` may rewrite a heading in `AGENTS.md`. Keep that out of feature commits.

Acceptance:

- [ ] Every mapped route has at least one `[data-visual]` below the hero, except `/services/ai-search-geo-aeo`.
- [ ] No two routes show identical artifact content. Posters may repeat between home and `/services`.
- [ ] Each poster's subject is clear with its text covered, and its text passes 4.5:1 contrast.
- [ ] No horizontal scroll at 390, 768, 1024 and 1440.
- [ ] Nothing is hidden with Reduce Motion on.
- [ ] H1, title, description, canonical and JSON-LD are unchanged, except the `/projects` project count.
- [ ] Home page LCP and total JS are no worse than before. Record both before Phase 1.
- [ ] Indonesian pages have Indonesian text in artifacts.
- [ ] A separate agent compares the finished screenshots with the references and names the biggest remaining gap. Fix it, for at most three rounds.

Make one commit per phase on a branch. Do not push to `main`.

## Decisions for Aris

- **A. Dead client sites.** Default: remove Mary Jardin, Picastock, Ortensia Village and Bacakomik, and change 16 to 12. Alternative: keep them in a "past work" list without links. Eton House, Learn Islam and Aalii blocked the automated check, so open them by hand.
- **B. Client screenshots.** Default: use screenshots only for clients Aris approves, and logos for the rest. Some live sites may have been redesigned since his work, so he should confirm each one still shows it.
