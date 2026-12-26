import type { ReactNode } from 'react'
import { StackDrawing } from '@/components/page/stack-drawing'
import type { VisualLocale } from './types'
import { KawungHero } from './kawung-hero'
import { BuildLogHero } from './artifacts/build-log'
import { QueryPlanHero } from './artifacts/query-plan'
import { ApiExchangeHero } from './artifacts/api-exchange'
import { PrDiffHero } from './artifacts/pr-diff'
import { RulesFileHero } from './artifacts/rules-file'
import { SearchResultHero } from './artifacts/search-result'
import { DeployPipelineHero } from './artifacts/deploy-pipeline'

export type VisualKind =
  | 'agent' | 'saas' | 'build' | 'query' | 'api' | 'render' | 'diff'
  | 'rules' | 'search' | 'deploy' | 'cms' | 'checklist' | 'order'

export function detectLocale(text: string): VisualLocale {
  return /\b(jasa|untuk|dengan|anda|tim|kami|optimalkan|pengembangan)\b/i.test(text) ? 'id' : 'en'
}

/**
 * Kept kinds render the work itself in its natural form. Every other kind
 * (saas, cms, order, checklist, agent, render) falls back to the kawung:
 * a dashboard mock would be decoration, and the same mock on several pages
 * is exactly the repeated-window pattern this replaced.
 */
export function HeroByKind({ kind, locale, subject }: { kind: VisualKind; locale: VisualLocale; subject?: string }) {
  switch (kind) {
    case 'build': return <BuildLogHero locale={locale} subject={subject} />
    case 'query': return <QueryPlanHero locale={locale} subject={subject} />
    case 'api': return <ApiExchangeHero locale={locale} subject={subject} />
    case 'diff': return <PrDiffHero locale={locale} subject={subject} />
    case 'rules': return <RulesFileHero locale={locale} subject={subject} />
    case 'search': return <SearchResultHero locale={locale} subject={subject} />
    case 'deploy': return <DeployPipelineHero locale={locale} subject={subject} />
    default: return <KawungHero />
  }
}

/** Explicit kind per SpecialistLanding path. Unlisted paths get the kawung. */
const PATH_KINDS: Record<string, VisualKind> = {
  '/services/vite-development': 'build',
  '/services/jasa-vite': 'build',
  '/services/fastify-development': 'api',
  '/services/jasa-fastify': 'api',
  '/services/database-optimization': 'query',
  '/services/jasa-optimasi-database': 'query',
  '/services/clean-code-for-teams-and-ai': 'diff',
  '/services/jasa-clean-code': 'diff',
}

export function visualsForPath(path: string, locale: VisualLocale, subject?: string) {
  const kind = PATH_KINDS[path]
  return {
    kind,
    hero: kind ? <HeroByKind kind={kind} locale={locale} subject={subject} /> : <KawungHero />,
  }
}

/**
 * Explicit kind per PageHero eyebrow label (the fallback artwork). Labels not
 * listed here get the kawung, so a new page never inherits a guessed visual.
 * Each listed kind appears at most once per locale, because pages sharing a
 * kind would otherwise show the same example twice.
 */
const LABEL_KINDS: Record<string, VisualKind> = {
  'Level up · Cursor · Also known as Vibe Code Friend': 'rules',
  'First Cursor Ambassador in Indonesia': 'rules',
  'Level up · Code fixing': 'diff',
  'Next.js developer, remote, taking projects': 'deploy',
  'Jasa Next.js developer Indonesia': 'deploy',
  'MySQL for PHP apps': 'query',
}

export function HeroArtifact({ label, title, icon }: { label: string; title?: string; icon?: ReactNode }) {
  if (/spacexai|minimax/i.test(label) && icon) return <StackDrawing icon={icon} />
  const kind = LABEL_KINDS[label]
  if (!kind) return <KawungHero />
  const locale = detectLocale(`${label} ${title ?? ''}`)
  return <HeroByKind kind={kind} locale={locale} subject={label} />
}
