import type { ReactNode } from 'react'
import { StackDrawing } from '@/components/page/stack-drawing'
import type { VisualLocale } from './artifact-frame'
import { AgentRunHero, AgentRunDetail } from './artifacts/agent-run'
import { SaasShellHero, SaasShellDetail } from './artifacts/saas-shell'
import { BuildLogHero, BuildLogDetail } from './artifacts/build-log'
import { QueryPlanHero, QueryPlanDetail } from './artifacts/query-plan'
import { ApiExchangeHero, ApiExchangeDetail } from './artifacts/api-exchange'
import { RenderProfileHero, RenderProfileDetail } from './artifacts/render-profile'
import { PrDiffHero, PrDiffDetail } from './artifacts/pr-diff'
import { RulesFileHero, RulesFileDetail } from './artifacts/rules-file'
import { SearchResultHero, SearchResultDetail } from './artifacts/search-result'
import { DeployPipelineHero, DeployPipelineDetail } from './artifacts/deploy-pipeline'
import { CmsSplitHero, CmsSplitDetail } from './artifacts/cms-split'
import { SiteChecklistHero, SiteChecklistDetail } from './artifacts/site-checklist'
import { OrderFlowHero, OrderFlowDetail } from './artifacts/order-flow'

export type VisualKind = 'agent' | 'saas' | 'build' | 'query' | 'api' | 'render' | 'diff' | 'rules' | 'search' | 'deploy' | 'cms' | 'checklist' | 'order'

export function detectLocale(text: string): VisualLocale {
  return /\b(jasa|untuk|dengan|anda|tim|kami|optimalkan|pengembangan)\b/i.test(text) ? 'id' : 'en'
}

export function pickKind(text: string): VisualKind {
  const t = text.toLowerCase()
  if (/migration|migrasi|redesign|maintenance|modernization|modernisasi|legacy|slow wordpress|speed.*wordpress|perawatan/.test(t)) return 'checklist'
  if (/woocommerce/.test(t)) return 'order'
  if (/wordpress|headless|theme|plugin/.test(t)) return 'cms'
  if (/vite/.test(t)) return 'build'
  if (/database|query plan/.test(t)) return 'query'
  if (/code fixing|clean code/.test(t)) return 'diff'
  if (/react/.test(t)) return 'render'
  if (/fastify/.test(t)) return 'api'
  if (/^mysql|mysql for/.test(t)) return 'query'
  if (/custom php/.test(t)) return 'saas'
  if (/\bphp\b|api development|rest api/.test(t)) return 'api'
  if (/cursor|vibe code|tutoring|mentor/.test(t)) return 'rules'
  if (/seo|geo|aeo/.test(t)) return 'search'
  if (/next\.js|vercel/.test(t)) return 'deploy'
  if (/ai integration|implementasi ai|ai development|ai implementation|ai features|llm|agent/.test(t)) return 'agent'
  if (/saas|product|aplikasi|custom app|pembuatan/.test(t)) return 'saas'
  if (/\bai\b/.test(t)) return 'agent'
  return 'agent'
}

export function HeroByKind({ kind, locale, subject }: { kind: VisualKind; locale: VisualLocale; subject?: string }) {
  switch (kind) {
    case 'saas': return <SaasShellHero locale={locale} subject={subject} />
    case 'build': return <BuildLogHero locale={locale} subject={subject} />
    case 'query': return <QueryPlanHero locale={locale} subject={subject} />
    case 'api': return <ApiExchangeHero locale={locale} subject={subject} />
    case 'render': return <RenderProfileHero locale={locale} subject={subject} />
    case 'diff': return <PrDiffHero locale={locale} subject={subject} />
    case 'rules': return <RulesFileHero locale={locale} subject={subject} />
    case 'search': return <SearchResultHero locale={locale} subject={subject} />
    case 'deploy': return <DeployPipelineHero locale={locale} subject={subject} />
    case 'cms': return <CmsSplitHero locale={locale} subject={subject} />
    case 'checklist': return <SiteChecklistHero locale={locale} subject={subject} />
    case 'order': return <OrderFlowHero locale={locale} subject={subject} />
    default: return <AgentRunHero locale={locale} subject={subject} />
  }
}

export function DetailByKind({ kind, locale, subject }: { kind: VisualKind; locale: VisualLocale; subject?: string }) {
  switch (kind) {
    case 'saas': return <SaasShellDetail locale={locale} subject={subject} />
    case 'build': return <BuildLogDetail locale={locale} subject={subject} />
    case 'query': return <QueryPlanDetail locale={locale} subject={subject} />
    case 'api': return <ApiExchangeDetail locale={locale} subject={subject} />
    case 'render': return <RenderProfileDetail locale={locale} subject={subject} />
    case 'diff': return <PrDiffDetail locale={locale} subject={subject} />
    case 'rules': return <RulesFileDetail locale={locale} subject={subject} />
    case 'search': return <SearchResultDetail locale={locale} subject={subject} />
    case 'deploy': return <DeployPipelineDetail locale={locale} subject={subject} />
    case 'cms': return <CmsSplitDetail locale={locale} subject={subject} />
    case 'checklist': return <SiteChecklistDetail locale={locale} subject={subject} />
    case 'order': return <OrderFlowDetail locale={locale} subject={subject} />
    default: return <AgentRunDetail locale={locale} subject={subject} />
  }
}

const tones: Record<VisualKind, 'cobalt' | 'amber' | 'midnight'> = {
  agent: 'midnight', saas: 'cobalt', build: 'midnight', query: 'amber', api: 'cobalt', render: 'amber',
  diff: 'cobalt', rules: 'midnight', search: 'amber', deploy: 'cobalt', cms: 'amber', checklist: 'cobalt', order: 'amber',
}

export function visualsForPath(path: string, locale: VisualLocale, subject?: string) {
  const kind = pickKind(`${path} ${subject ?? ''}`)
  return {
    kind,
    tone: tones[kind],
    hero: <HeroByKind kind={kind} locale={locale} subject={subject} />,
    detail: <DetailByKind kind={kind} locale={locale} subject={subject} />,
  }
}

export function HeroArtifact({ label, title, icon }: { label: string; title?: string; icon?: ReactNode }) {
  if (/spacexai|minimax/i.test(label) && icon) return <StackDrawing icon={icon} />
  const text = `${label} ${title ?? ''}`
  const locale = detectLocale(text)
  return <HeroByKind kind={pickKind(text)} locale={locale} subject={label} />
}
