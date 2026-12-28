'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { ArrowRight, Plus } from 'lucide-react'
import { BrandMarks, type BrandMarkId } from '@/components/icons/brand-marks'

interface CapabilityTrack {
  id: string
  title: string
  mobileTitle: string
  mobileIntro: string
  summary: string
  primaryLink: { href: string; label: string }
  secondaryLink: { href: string; label: string }
  linkLabel: string
  panelTitle: string
  metrics: { label: string; value: string }[]
  marks: BrandMarkId[]
}

const CAPABILITIES: CapabilityTrack[] = [
  {
    id: 'ai-agents',
    title: 'Custom AI & Agents',
    mobileTitle: 'Custom AI agents',
    mobileIntro: 'I connect agents to your tools and data, test their answers, and set a limit on what each customer can spend.',
    summary:
      'Take an AI pilot to production, or ship custom agents, RAG search, and MCP tools directly inside your repo.',
    primaryLink: { href: '/ai-implementation', label: 'AI Engineering' },
    secondaryLink: { href: '/services/ai-development/ai-integration', label: 'AI Integration' },
    linkLabel: 'See AI engineering',
    panelTitle: 'Agents with tests and spend caps',
    metrics: [
      { label: 'Records per run', value: '1,000+ / run' },
      { label: 'Release check', value: 'CI Evals' },
      { label: 'API budget', value: 'Hard Cap' },
    ],
    marks: ['openai', 'anthropic', 'mcp', 'postgresql'],
  },
  {
    id: 'geo-seo',
    title: 'AI Search (GEO & AEO) & SEO',
    mobileTitle: 'AI search and SEO',
    mobileIntro: 'I check where AI assistants mention your brand, fix pages that search engines miss, and track changes in Search Console.',
    summary:
      'Get your brand cited in ChatGPT, Gemini, Perplexity, and Google AI Overviews with schema and code fixes.',
    primaryLink: { href: '/services/ai-search-geo-aeo', label: 'AI Search (GEO & AEO)' },
    secondaryLink: { href: '/services/seo', label: 'Technical SEO' },
    linkLabel: 'See AI search work',
    panelTitle: 'Pages that AI assistants can cite',
    metrics: [
      { label: 'Client impressions', value: '700K → 1.8M' },
      { label: 'Measured over', value: '28 days' },
      { label: 'Tracked in', value: 'RankMySEO' },
    ],
    marks: ['nextjs', 'rankmyseo'],
  },
  {
    id: 'product-saas',
    title: 'AI SaaS & Product Builds',
    mobileTitle: 'SaaS and Rust apps',
    mobileIntro: 'I build subscription apps with sign-in and billing, plus desktop tools in Rust. You get a written plan before I start.',
    summary:
      'End-to-end SaaS platforms, AI MVPs, and Rust CLI or Tauri desktop tools with clean architecture and clear bills.',
    primaryLink: { href: '/product-engineering', label: 'Product Engineering' },
    secondaryLink: { href: '/services/saas-development', label: 'SaaS Development' },
    linkLabel: 'See product engineering',
    panelTitle: 'SaaS, billing, and Rust tools',
    metrics: [
      { label: 'Timeline', value: '4 to 12 weeks' },
      { label: 'Live demos', value: 'Weekly' },
      { label: 'Code ownership', value: '100% yours' },
    ],
    marks: ['nextjs', 'rust', 'tauri', 'fastify', 'postgresql'],
  },
  {
    id: 'web-cursor',
    title: 'Next.js, Headless WP & Cursor',
    mobileTitle: 'Next.js and Cursor',
    mobileIntro: 'I move your site to Next.js while your editors keep using WordPress. I also coach teams on reviewing code written with Cursor.',
    summary:
      'High-speed Next.js App Router sites, headless WordPress migrations, and Cursor workflows for in-house teams.',
    primaryLink: { href: '/services/nextjs-development', label: 'Next.js Development' },
    secondaryLink: { href: '/services/vibe-code-friend', label: 'Cursor Team Mentoring' },
    linkLabel: 'See Next.js development',
    panelTitle: 'Next.js with WordPress editing',
    metrics: [
      { label: 'Ranking', value: '#1 Next.js ID' },
      { label: 'Open Source', value: '515+ ★' },
      { label: 'Languages', value: 'EN & ID' },
    ],
    marks: ['nextjs', 'cursor'],
  },
]

function MobileServices() {
  return (
    <div className="lg:hidden">
      {CAPABILITIES.map(item => (
        <details key={item.id} className="border-b border-slate-200 [&[open]>summary]:text-[#2944E0] [&[open]>summary>svg]:rotate-45">
          <summary className="flex cursor-pointer list-none items-center gap-4 py-5 text-xl font-semibold leading-tight tracking-tight [&::-webkit-details-marker]:hidden">
            <span className="flex-1">{item.mobileTitle}</span>
            <Plus aria-hidden="true" className="size-5 shrink-0 text-[#2944E0]" />
          </summary>
          <div className="pb-5 max-w-prose">
            <p className="leading-relaxed text-slate-600">{item.mobileIntro}</p>
            <dl className="my-4 divide-y divide-slate-100">
              {item.metrics.map(metric => (
                <div key={metric.label} className="flex flex-wrap justify-between gap-x-4 gap-y-1 py-2.5">
                  <dt className="text-slate-600">{metric.label}</dt>
                  <dd className="font-semibold tabular-nums">{metric.value}</dd>
                </div>
              ))}
            </dl>
            <BrandMarks ids={item.marks} layout="inline" tone="light" label={`${item.mobileTitle} stack`} className="mb-3" />
            <div className="flex flex-col items-start">
              {[item.primaryLink, item.secondaryLink].map(link => (
                <Link key={link.href} href={link.href} className="inline-flex min-h-11 items-center gap-2 font-semibold text-[#2944E0] hover:underline">
                  {link.label}
                  <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
                </Link>
              ))}
            </div>
          </div>
        </details>
      ))}
    </div>
  )
}

export function AgencyCapabilityShowcase() {
  return (
    <>
      <MobileServices />
      <DesktopServices />
    </>
  )
}

function DesktopServices() {
  const [activeId, setActiveId] = useState(CAPABILITIES[0].id)
  const reduced = useReducedMotion()
  const active = CAPABILITIES.find((c) => c.id === activeId) ?? CAPABILITIES[0]

  return (
    <div className="hidden lg:grid grid-cols-12 gap-10 items-stretch">
      {/* Left 5 cols: Ahrefs-style vertical capability selector */}
      <div className="lg:col-span-5 flex flex-col divide-y divide-[#E5E7EB]">
        {CAPABILITIES.map((item) => {
          const isActive = item.id === activeId
          return (
            <div
              key={item.id}
              className={`relative transition-colors ${
                isActive ? 'bg-white' : 'hover:bg-[#F9FAFB]'
              }`}
            >
              {/* Signature Ahrefs Orange Active Vertical Left Bar */}
              {isActive && (
                <motion.span
                  layoutId="ahrefs-capability-indicator"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  className="absolute left-0 top-3 bottom-3 w-[3px] rounded-full bg-[#FF8800]"
                />
              )}

              <h3>
                <button
                  type="button"
                  id={`service-${item.id}`}
                  aria-expanded={isActive}
                  aria-disabled={isActive}
                  aria-controls={`summary-${item.id}`}
                  onClick={isActive ? undefined : () => setActiveId(item.id)}
                  className={`block w-full pl-5 pt-5 text-left font-display text-lg sm:text-xl font-bold tracking-tight transition-colors ${
                    isActive ? 'cursor-default text-[#0B0C0E]' : 'cursor-pointer pb-5 text-[#6B7280] hover:text-[#0B0C0E]'
                  }`}
                >
                  {item.title}
                </button>
              </h3>

              <div id={`summary-${item.id}`} hidden={!isActive} className="pl-5 pb-5">
                <motion.div
                  initial={false}
                  animate={isActive || reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 4 }}
                  transition={{ duration: 0.22 }}
                  className="mt-2.5"
                >
                  <p className="text-sm text-[#4B5563] leading-relaxed mb-3.5">
                    {item.summary}
                  </p>
                  <div className="flex flex-col gap-1.5">
                    <Link
                      href={item.primaryLink.href}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#3A57FC] hover:text-[#2944E0] w-fit group"
                    >
                      <span>{item.primaryLink.label}</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                    <Link
                      href={item.secondaryLink.href}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#3A57FC] hover:text-[#2944E0] w-fit group"
                    >
                      <span>{item.secondaryLink.label}</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                  </div>
                </motion.div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Right 7 cols: flat dark showcase stage */}
      <div role="region" aria-labelledby={`service-${active.id}`} className="lg:col-span-7 flex">
        <div className="w-full rounded-lg bg-[#111830] p-5 text-white flex flex-col justify-between sm:p-7">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={reduced ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="flex flex-1 flex-col"
            >
              <div>
                <h4 className="font-display text-[28px] leading-tight font-bold tracking-tight text-white">
                  {active.panelTitle}
                </h4>

                <dl className="mt-5 mb-6 divide-y divide-white/15 border-y border-white/15">
                  {active.metrics.map((m) => (
                    <div key={m.label} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3">
                      <dt className="text-sm text-zinc-300">{m.label}</dt>
                      <dd className="font-display text-xl font-bold text-white tabular-nums">{m.value}</dd>
                    </div>
                  ))}
                </dl>

                <BrandMarks ids={active.marks} layout="inline" tone="dark" label={`${active.panelTitle} stack`} />
              </div>

              <div className="mt-auto pt-6">
                <Link
                  href={active.primaryLink.href}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#FFB866] hover:text-white transition-colors"
                >
                  <span>{active.linkLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
