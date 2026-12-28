'use client'

import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

const EASE = [0.22, 1, 0.36, 1] as const

interface PipelineStage {
  headline: string
  detail: string
  tag: string
}

const STAGES: PipelineStage[] = [
  {
    headline: 'Plan in writing',
    detail: 'Scope, risks, and running costs before you pay for code.',
    tag: '48h',
  },
  {
    headline: 'Build in your repo',
    detail: 'Agents, MCP servers, and apps to your code standards.',
    tag: 'TS · Rust',
  },
  {
    headline: 'Test every change',
    detail: 'Evals catch regressions. Spend caps limit the bill.',
    tag: 'CI evals',
  },
  {
    headline: 'Launch and hand over',
    detail: 'Live on your cloud, with runbooks for your team.',
    tag: '100% IP',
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
 * The four delivery stages as a ruled ledger on the cobalt hero: step number,
 * short title, one scannable line, and one proof tag. No card, no bullets.
 */
export function AgencyHeroVisual() {
  return (
    <div className="w-full text-white">
      <h2 className="text-base font-semibold text-white">From scoping call to production</h2>
      <ol role="list" className="mt-5 border-b border-white/35">
        {STAGES.map((stage, index) => (
          <li
            key={stage.headline}
            className="grid grid-cols-[40px_minmax(0,1fr)_auto] items-baseline border-t border-white/35 py-6 md:grid-cols-[56px_minmax(0,1fr)_auto] md:py-7 lg:grid-cols-[64px_340px_minmax(0,1fr)_auto] xl:grid-cols-[72px_420px_minmax(0,1fr)_auto]"
          >
            <span
              aria-hidden="true"
              className="font-display text-[22px] leading-[1.2] font-bold tracking-[-0.025em] text-white md:text-[28px] lg:text-[32px] lg:leading-[1.1] xl:text-[36px]"
            >
              {index + 1}
            </span>
            <h3 className="font-display text-[22px] leading-[1.2] font-bold tracking-[-0.025em] text-white md:text-[28px] lg:text-[32px] lg:leading-[1.1] xl:text-[36px]">
              {stage.headline}
            </h3>
            <p className="col-span-2 col-start-2 row-start-2 mt-2 text-base leading-normal text-white lg:col-span-1 lg:col-start-3 lg:row-start-1 lg:mt-0">
              {stage.detail}
            </p>
            <span className="col-start-3 row-start-1 pl-2 text-right font-mono text-sm font-medium whitespace-nowrap text-white md:text-base lg:col-start-4 xl:text-lg">
              {stage.tag}
            </span>
          </li>
        ))}
      </ol>
    </div>
  )
}
