'use client'

import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Check } from 'lucide-react'

const EASE = [0.22, 1, 0.36, 1] as const

interface PipelineStage {
  step: string
  headline: string
  detail: string
  metricValue: string
  deliverables: string[]
}

const STAGES: PipelineStage[] = [
  {
    step: '01',
    headline: 'Written system plan before any code is billed',
    detail:
      'Model trade-offs, latency targets, data boundaries, and expected monthly cloud or API spend documented in 48 hours.',
    metricValue: '48 hours',
    deliverables: [
      'System architecture & model routing diagram',
      'Written milestone scope with clear risks & trade-offs',
      'Projected token & hosting budget before kickoff',
    ],
  },
  {
    step: '02',
    headline: 'Production AI shipped directly inside your repo',
    detail:
      'Typed tool calling, custom MCP servers, RAG search, and full-stack Next.js or Rust workflows built to your code standards.',
    metricValue: 'TS · Rust · Next.js',
    deliverables: [
      'Custom AI agents with deterministic tool schemas',
      'MCP servers connecting your internal APIs & data',
      'Zero-bloat Next.js, Fastify, or Rust backend wiring',
    ],
  },
  {
    step: '03',
    headline: 'Accuracy tests in CI and hard LLM cost ceilings',
    detail:
      'Golden evaluation suites catch prompt regressions before merge while per-tenant rate limits keep token bills predictable.',
    metricValue: 'CI enforced',
    deliverables: [
      'Golden eval suite running automatically on every PR',
      'Structured trace logging & fallback model routing',
      'Per-tenant daily/monthly API budget ceilings',
    ],
  },
  {
    step: '04',
    headline: 'Zero-downtime deploy, GEO schema, and 100% ownership',
    detail:
      'Deployed to your own cloud or VPS with Core Web Vitals tuning, AI search (GEO/AEO) schema, runbooks, and full IP transfer.',
    metricValue: '100% Client IP',
    deliverables: [
      '100% repository, cloud, and IP ownership from day one',
      'JSON-LD entity schema, llms.txt & speed optimization',
      'Live staging demos plus full engineering runbooks',
    ],
  },
]

export function HeroStagger({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode
  delay?: number
  className?: string
}) {
  const reduced = useReducedMotion()
  if (reduced) return <div className={className}>{children}</div>

  return (
    <motion.div
      initial={{ opacity: 0.99, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

/**
 * The four delivery stages as a plain ordered list on white: number, headline,
 * one sentence, the concrete outcome, and the deliverables. No console chrome,
 * no fake command line, no auto-rotation.
 */
export function AgencyHeroVisual() {
  return (
    <div className="w-full rounded-lg bg-white p-6 text-[#0B0C0E] sm:p-8">
      <h2 className="font-display text-lg font-bold tracking-tight">
        Agency Delivery Control Center
      </h2>
      <p className="mt-1 max-w-2xl text-sm leading-relaxed text-[#4B5563]">
        Inspect how Aris Setiawan and MadeByAris take AI products from scoping call to production.
      </p>
      <ol className="mt-7 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
        {STAGES.map((stage, index) => (
          <li key={stage.step} className="border-t-2 border-[#111830] pt-4">
            <p className="text-sm font-bold text-[#3A57FC]">{index + 1}</p>
            <h3 className="mt-1.5 font-display text-base font-bold tracking-tight">
              {stage.headline}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#4B5563]">{stage.detail}</p>
            <p className="mt-3 text-sm font-semibold">{stage.metricValue}</p>
            <ul className="mt-2 space-y-1.5">
              {stage.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-[#1F2937]">
                  <Check strokeWidth={2.5} className="mt-0.5 h-4 w-4 shrink-0 text-[#FF8800]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  )
}
