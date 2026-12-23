import Link from 'next/link'
import { Suspense } from 'react'
import { getPosts } from '@/lib/wordpress'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
} from 'lucide-react'
import type { Metadata } from 'next'
import { buildPageGraph, buildPageMetadata, type FaqItem } from '@/lib/seo'
import { JsonLd } from '@/components/seo/json-ld'
import { HomeContent } from '@/components/home-content'
import { OpenSourceProjects } from '@/components/page/open-source-projects'
import { Faq } from '@/components/page/faq'
import { CtaBand } from '@/components/page/cta-band'
import { contactHref } from '@/lib/contact-services'
import {
  Reveal,
  StaggerGroup,
  StaggerItem,
} from '@/components/motion/architectural-motion'
import { TimezoneOverlap } from '@/components/interactive/timezone-overlap'
import { AgencyHeroVisual } from '@/components/interactive/agency-hero-visual'
import { AgencyCapabilityShowcase } from '@/components/interactive/agency-capability-showcase'

export const revalidate = 86400 // 24 hours

const PostsFallback = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    {[1, 2, 3].map((i) => (
      <div key={i} className="animate-pulse bg-[#F3F4F6] border border-[#DDD6C8] h-80 rounded-xl" />
    ))}
  </div>
)

const pageTitle = 'AI Development Agency & Engineering | MadeByAris'
const pageDescription =
  'Founder-led AI development agency in Indonesia for EU, UK, Singapore, and local teams. Custom AI agents, LLM systems, Next.js, Rust, and GEO/SEO engineering.'

const faqs: (FaqItem & { link?: { href: string; label: string } })[] = [
  {
    question: 'How is MadeByAris different from a traditional software agency?',
    answer:
      'Most agencies pitch you with a senior partner and hand the code to junior developers. MadeByAris is founder-led: Aris Setiawan (13+ years shipping software, First Cursor Ambassador in Indonesia) designs the architecture, leads every repository, and reviews every pull request alongside vetted senior specialists when a project needs parallel tracks.',
    link: { href: '/about', label: 'Meet the founder and review track record' },
  },
  {
    question: 'What does an AI project cost, and how fast can we start?',
    answer:
      'Focused AI production sprints (taking an AI pilot live, shipping an agent, RAG pipeline, or MCP tool with evals and spend caps) start from $2,000 and run 2 to 4 weeks. Full AI SaaS or product builds run 4 to 12 weeks with fixed written milestones. After a 20-minute scoping call, you receive a written architecture plan and quote within 48 hours.',
    link: { href: '/services/saas-development#saas-cost', label: 'Compare SaaS build and running costs' },
  },
  {
    question: 'How do you keep AI features accurate, secure, and within API budget?',
    answer:
      'Every production AI system ships with golden eval test cases running in CI, structured trace logging, fallback model routing, and hard per-tenant or daily token spend ceilings. We work under NDA, use zero-data-retention API configurations where required, and transfer 100% of IP and repository ownership to your team from day one.',
    link: { href: '/ai-implementation', label: 'See our production AI engineering process' },
  },
  {
    question: 'Can your agency work smoothly with European, UK, Singapore, and Indonesian teams?',
    answer:
      'Yes. We operate from Indonesia (WIB / UTC+7), giving full-day overlap with Singapore and Indonesia plus direct morning overlap (08:00 to 12:00 CET / 07:00 to 11:00 UK) with European engineering teams. We join your Slack, Linear, and GitHub workflows directly in English or Bahasa Indonesia.',
  },
]

const structuredData = buildPageGraph({
  path: '/',
  name: pageTitle,
  description: pageDescription,
})

export const metadata: Metadata = buildPageMetadata({
  title: pageTitle,
  description: pageDescription,
  path: '/',
  brand: false,
  keywords: [
    'AI development agency',
    'AI software development company',
    'custom AI development services',
    'hire AI developer',
    'hire AI engineer',
    'AI agent development agency',
    'AI implementation partner',
    'AI consultant Europe',
    'AI SEO agency GEO AEO',
    'Next.js agency Indonesia',
    'Cursor team training',
  ],
})

async function Posts() {
  let posts: Awaited<ReturnType<typeof getPosts>> = []
  try {
    posts = await getPosts({ per_page: 3 })
  } catch (error) {
    console.error('Error fetching posts:', error)
  }
  return <HomeContent type="posts" initialData={posts} />
}

const heroTrustStack = [
  'Next.js 16',
  'Rust & Tauri',
  'OpenAI & Anthropic',
  'MCP Servers',
  'Fastify & Postgres',
  'RankMySEO',
  'Cursor Rules',
]

const proofMetrics = [
  {
    value: '13+ yrs',
    label: 'Production engineering',
    note: 'Founder-led studio since 2015',
  },
  {
    value: '515+ ★',
    label: 'Public AI, Rust & SEO code',
    note: 'nca, Spec Kit, rankmyseo/skills',
  },
  {
    value: '700K → 1.8M',
    label: 'Client search impressions',
    note: 'Per 28 days + RankMySEO in-house',
  },
  {
    value: '100% IP',
    label: 'Client code ownership',
    note: 'NDA, evals & spend caps built in',
  },
]

const caseOutcomes = [
  {
    code: 'CASE 01',
    tag: 'SEO & GEO ENGINEERING',
    metric: '700K → 1.8M',
    metricNote: 'Google impressions / 28 days',
    title: 'Technical SEO & AI Search Overhaul',
    summary:
      'Rebuilt site architecture, structured entity schema, and page performance directly in code, lifting organic search visibility by 2.5x and preparing pages for AI citation.',
    stack: ['Next.js', 'JSON-LD', 'rankmyseo/skills'],
    href: '/services/ai-search-geo-aeo',
  },
  {
    code: 'CASE 02',
    tag: 'HIGH-VOLUME AI HARNESS',
    metric: '1,000+ / run',
    metricNote: 'Parallel LLM records processed',
    title: 'Production Batch AI Pipeline (NDA)',
    summary:
      'Replaced a fragile prototype that stalled at 20 items with a resilient queue, retry harness, VPS topology, and per-run token ceilings built for real client load.',
    stack: ['LLM Harness', 'Fastify', 'PostgreSQL'],
    href: '/ai-implementation',
  },
  {
    code: 'CASE 03',
    tag: 'PROPRIETARY AI & RUST SUITE',
    metric: '515+ Stars',
    metricNote: 'Public GitHub repositories',
    title: 'Open-Source AI Agents & RankMySEO',
    summary:
      'Because client builds sit under NDA, inspect our production engineering directly in our Rust agent CLI (nca), multi-agent MCP server, security scanner, and live SaaS.',
    stack: ['Rust', 'MCP', 'TypeScript'],
    href: '/projects',
  },
]

const engagementModels = [
  {
    code: '01',
    name: 'AI Production Sprint',
    price: 'From $2,000',
    timeline: '2 to 4 weeks · Fixed scope',
    summary:
      'Best for taking a stalled AI pilot live or shipping one high-impact AI agent, RAG search, or MCP integration into an existing product.',
    deliverables: [
      'Written architecture spec & model trade-offs in 48h',
      'Production feature merged directly into your repo',
      'Golden eval suite in CI + token spend caps',
      'Full team handoff & runbook documentation',
    ],
    ctaLabel: 'Scope an AI sprint',
    href: contactHref('ai-implementation'),
  },
  {
    code: '02',
    name: 'Dedicated AI & Product Build',
    price: 'Custom milestone quote',
    timeline: '4 to 12 weeks · Founder-led',
    summary:
      'End-to-end engineering for AI SaaS platforms, custom web or Rust apps, and Next.js + GEO/SEO rebuilds led directly by Aris plus vetted specialists.',
    deliverables: [
      'Complete system architecture, auth, billing & AI layer',
      'Weekly production demos on live staging links',
      'Technical SEO, JSON-LD schema & Core Web Vitals',
      '100% client IP ownership & zero vendor lock-in',
    ],
    ctaLabel: 'Start a product build',
    href: contactHref('product'),
  },
  {
    code: '03',
    name: 'Embedded Partner & Cursor Enablement',
    price: 'Monthly retainer',
    timeline: 'Ongoing · EU / UK / SG / ID',
    summary:
      'Add senior AI architecture capacity directly inside your Slack and GitHub, or level up your engineers with repo-specific Cursor rules and AI PR review.',
    deliverables: [
      'Direct senior engineering inside your weekly sprints',
      'Custom .cursor/rules/*.mdc & Spec Kit setup',
      'AI PR review standards that prevent regressions',
      'Coaching available in English or Bahasa Indonesia',
    ],
    ctaLabel: 'Discuss a retainer',
    href: contactHref('cursor-mentoring'),
  },
]

const engineeringStandards = [
  {
    code: '01',
    title: 'Written spec before code',
    detail: 'Milestones, risks, and expected cloud bills agreed upfront.',
  },
  {
    code: '02',
    title: 'Evals & spend caps built in',
    detail: 'CI regression gates and hard token budgets on every LLM feature.',
  },
  {
    code: '03',
    title: '100% IP & NDA ready',
    detail: 'Your repo, your cloud account, zero proprietary lock-in.',
  },
  {
    code: '04',
    title: 'Founder-led engineering',
    detail: 'Direct architecture and code review from scoping call to production deploy.',
  },
]

export default function HomePage() {
  return (
    <>
      <JsonLd data={structuredData} />

      <section className="w-full bg-[#F4F0E7] text-[#1A1814] pt-12 sm:pt-16 pb-14 md:pb-16 overflow-x-clip">
        <div className="max-w-[1120px] mx-auto px-5 sm:px-6 lg:px-10">
          <div className="max-w-3xl">
            <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#5C574E]">
              MadeByAris · Indonesia · EU · UK · SG
            </p>
            <h1 className="font-display text-[2.4rem] sm:text-5xl lg:text-[4.15rem] font-medium leading-[1.02] tracking-[-0.035em] text-[#1A1814] mb-6 text-balance">
              AI Development Agency for production software, agents, and AI search
            </h1>
            <p className="text-base sm:text-lg text-[#5C574E] leading-relaxed max-w-2xl mb-8">
              MadeByAris is an AI software development agency owned by{' '}
              <strong className="text-[#1A1814] font-semibold">Aris Setiawan</strong> (13+ years shipping software, First Cursor Ambassador in Indonesia). We build custom AI agents, LLM systems, Next.js &amp; Rust products, and GEO/SEO engineering directly with senior engineers from scoping to launch.
            </p>
            <div className="flex flex-wrap items-center gap-3.5">
              <Link
                href={contactHref('ai-implementation')}
                className="btn-primary inline-flex items-center justify-center gap-2 rounded-md text-sm px-5 sm:px-6 py-3.5"
              >
                <span>Book a project scoping call</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                href="/services/ai-search-geo-aeo"
                className="btn-secondary inline-flex items-center justify-center gap-2 rounded-md text-sm px-5 sm:px-6 py-3.5"
              >
                <span>Get a free AI &amp; GEO audit</span>
              </Link>
            </div>
            <p className="mt-5 text-sm text-[#5C574E]">
              Direct owner reply in 24h · 515+ GitHub stars · 100% client IP
            </p>
          </div>

          <div className="mt-12 pt-6 border-t border-[#DDD6C8]">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mb-3">
              {heroTrustStack.map((item) => (
                <span key={item} className="font-mono text-xs tracking-tight text-[#5C574E]">
                  {item}
                </span>
              ))}
            </div>
            <p className="text-sm text-[#5C574E]">
              Partnering with engineering leaders across Europe (EU &amp; UK), Singapore, and Indonesia.
            </p>
          </div>
        </div>
      </section>

      <section className="w-full bg-[#FBF8F2] border-y border-[#DDD6C8] py-12 md:py-16" aria-labelledby="home-delivery">
        <div className="max-w-[1120px] mx-auto px-5 sm:px-6 lg:px-10">
          <h2 id="home-delivery" className="sr-only">
            Agency delivery process
          </h2>
          <AgencyHeroVisual />
        </div>
      </section>

      <section
        className="w-full bg-[#FBF8F2] py-16 md:py-20 border-y border-[#DDD6C8]"
        aria-labelledby="home-capabilities"
      >
        <div className="max-w-[1120px] mx-auto px-5 sm:px-6 lg:px-10">
          <div className="text-[#1A1814]">
            <Reveal>
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 lg:mb-12 pb-6 lg:pb-8 border-b border-[#DDD6C8]">
                <div className="max-w-2xl">
                  <span className="section-index hidden lg:block mb-2">01 / Agency Capabilities</span>
                  <h2
                    id="home-capabilities"
                    className="font-display text-3xl sm:text-4xl md:text-[2.75rem] font-bold leading-[1.08] tracking-tight text-[#1A1814]"
                  >
                    <span className="lg:hidden">What I can help with</span>
                    <span className="hidden lg:block">
                      Your AI engineering agency
                      <br />
                      built for production and search
                    </span>
                  </h2>
                </div>
                <Link
                  href="/services"
                  className="group hidden lg:inline-flex items-center gap-2 text-sm font-bold text-[#1A1814] hover:text-[#C2410C] transition-colors shrink-0"
                >
                  <span>Compare all services</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </Reveal>

            <AgencyCapabilityShowcase />
            <Link href="/services" className="mt-6 inline-flex min-h-11 items-center gap-2 font-semibold text-[#1A1814] lg:hidden">
              Compare all services <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ================================================================
          BAND 3: DEEP MIDNIGHT-TO-COBALT OUTCOMES & TIMEZONE OVERLAP
          ================================================================ */}
      <section
        className="w-full bg-[#161410] text-[#F4F0E7] py-16 md:py-24"
        aria-labelledby="home-outcomes"
      >
        <div className="max-w-[1120px] mx-auto px-5 sm:px-6 lg:px-10">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-12">
              <div className="max-w-2xl">
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#FFB866] block mb-2.5">
                  02 / Proven Delivery
                </span>
                <h2
                  id="home-outcomes"
                  className="font-display text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.08] tracking-tight text-white mb-4"
                >
                  What changed after launch
                </h2>
                <p className="text-base text-zinc-300 leading-relaxed">
                  See the numbers behind the work and inspect the code for my public projects.
                </p>
              </div>
              <Link
                href="/projects"
                className="group inline-flex items-center gap-2 text-sm font-bold text-[#FFB866] hover:text-white transition-colors shrink-0"
              >
                <span>View portfolio &amp; GitHub</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </Reveal>

          {/* 3 Case Outcome Cards */}
          <StaggerGroup className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {caseOutcomes.map((item) => (
              <StaggerItem key={item.code} className="h-full">
                <Link
                  href={item.href}
                  className="group flex flex-col justify-between h-full border-t border-white/40 hover:border-[#FFB866] py-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#FFB866]">
                        {item.code} · {item.tag}
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-zinc-400 group-hover:text-[#C2410C] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                    </div>

                    <div className="pb-4 mb-4 border-b border-white/10">
                      <p className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white tabular-nums">
                        {item.metric}
                      </p>
                      <p className="font-mono text-xs text-zinc-400 mt-1">
                        {item.metricNote}
                      </p>
                    </div>

                    <h3 className="font-display text-lg font-bold text-white mb-2 group-hover:text-[#C45C12] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-zinc-300 leading-relaxed mb-6">
                      {item.summary}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/10">
                    {item.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-0.5 rounded bg-white/10 font-mono text-xs text-zinc-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGroup>

          {/* 4-Column Proof Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 rounded-2xl border border-white/12 bg-white/[0.04] divide-y lg:divide-y-0 divide-x divide-white/10 overflow-hidden mb-8">
            {proofMetrics.map((item) => (
              <div key={item.label} className="p-5 md:p-6">
                <p className="font-display text-2xl md:text-3xl font-bold tracking-tight text-white mb-1 tabular-nums">
                  {item.value}
                </p>
                <p className="text-xs font-semibold text-[#C45C12] mb-1">{item.label}</p>
                <p className="font-mono text-xs text-zinc-400">{item.note}</p>
              </div>
            ))}
          </div>

          {/* Live Timezone Sync (Native dark glass card integrated into the dark gradient band) */}
          <Reveal delay={0.04}>
            <TimezoneOverlap theme="dark" />
          </Reveal>
        </div>
      </section>

      {/* ================================================================
          BAND 4: CRISP WHITE ENGAGEMENT MODELS & ENGINEERING STANDARD
          ================================================================ */}
      <section
        className="w-full bg-[#F4F0E7] py-16 md:py-24"
        aria-labelledby="home-engagement"
      >
        <div className="max-w-[1120px] mx-auto px-5 sm:px-6 lg:px-10">
          <Reveal>
            <div className="max-w-2xl mb-10 md:mb-12">
              <span className="section-index block mb-2">03 / How We Engage</span>
              <h2
                id="home-engagement"
                className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-[#1A1814] tracking-tight mb-3"
              >
                How much does a project cost?
              </h2>
              <p className="leading-relaxed text-base text-[#5C574E]">
                I send you a written plan with the scope and deliverables before I bill for code.
              </p>
            </div>
          </Reveal>
          <div className="divide-y divide-slate-300 border-t-2 border-slate-900 mb-8">
            {engagementModels.map(model => (
              <section key={model.code} className="grid gap-6 lg:grid-cols-[1fr_1.2fr_1fr] lg:gap-12 py-9">
                <div>
                  <h3 className="font-bold text-2xl leading-tight tracking-tight mb-3">{model.name}</h3>
                  <p className="text-slate-600">{model.summary}</p>
                </div>
                <ul className="space-y-2">
                  {model.deliverables.map(item => (
                    <li key={item} className="flex gap-3">
                      <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-[#1A1814]" />
                      {item}
                    </li>
                  ))}
                </ul>
                <div>
                  <p className="text-xl font-bold">{model.price}</p>
                  <p className="text-slate-600 text-sm">{model.timeline}</p>
                  <Link href={model.href} className="mt-4 inline-flex gap-2 items-center text-[#1A1814] font-semibold hover:underline">
                    {model.ctaLabel} <ArrowUpRight className="size-4 shrink-0" />
                  </Link>
                </div>
              </section>
            ))}
          </div>

          {/* 4-Pillar Engineering Standard Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 rounded-2xl border border-[#DDD6C8] bg-[#FBF8F2] divide-y sm:divide-y-0 sm:divide-x divide-[#DDD6C8] overflow-hidden">
            {engineeringStandards.map((item) => (
              <div key={item.title} className="p-5 md:p-6 flex items-start gap-3.5">
                <span className="font-mono text-xs font-bold text-[#1A1814] bg-[#EFEBE3] border border-[#E4DFD4] rounded-md px-2 py-1 shrink-0">
                  {item.code}
                </span>
                <div>
                  <p className="font-display text-sm font-bold text-[#1A1814]">
                    {item.title}
                  </p>
                  <p className="text-xs text-[#5C574E] leading-relaxed mt-0.5">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          BAND 5: PUBLIC OPEN-SOURCE CODE & CURSOR TEAM ENABLEMENT
          ================================================================ */}
      <section className="w-full bg-[#FBF8F2] border-y border-[#DDD6C8] py-16 md:py-24">
        <div className="max-w-[1120px] mx-auto px-5 sm:px-6 lg:px-10">
          <OpenSourceProjects
            id="home-open-source"
            title="Open-source AI and developer tools"
            intro="Client work stays under NDA, so our public proof is real production code you can audit on GitHub before booking a scoping call."
            className="mb-0"
          />

          {/* Team Training Highlight Card */}
          <Reveal className="mt-12 md:mt-16">
            <div className="relative overflow-hidden rounded-lg border border-[#DDD6C8] bg-[#161410] text-white p-6 sm:p-8 md:p-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
              <div className="relative z-10 max-w-2xl">
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#FFB866] block mb-2.5">
                  04 / Team Enablement
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight mb-3">
                  Level up: Cursor mentoring{' '}
                  <span className="text-[#C45C12]">for your engineering team</span>
                </h2>
                <p className="leading-relaxed text-sm sm:text-base text-zinc-300">
                  Your team bought Cursor seats and the PRs got messier. We set up project rules and an AI review habit on one real repo, then help your engineers adopt it. English or Indonesian.
                </p>
              </div>
              <div className="relative z-10 flex flex-col gap-3 items-start lg:items-end shrink-0">
                <Link
                  href="/services/vibe-code-friend"
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-[#C2410C] hover:bg-[#9A3412] text-white font-semibold text-sm py-3 px-6 shadow-lg shadow-black/25 transition-all hover:-translate-y-0.5 group"
                >
                  <span>See how Cursor mentoring works</span>
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </Link>
                <Link
                  href="https://bootcamp.madebyaris.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1 font-mono text-xs text-zinc-400 hover:text-white transition-colors"
                >
                  Prefer a structured course? Try the bootcamp
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================================================================
          BAND 6: BUYER FAQ (12-COLUMN BALANCED LAYOUT)
          ================================================================ */}
      <Faq
        id="home-faq"
        title="Questions CTOs and founders ask before hiring"
        className="max-w-[1120px] mx-auto px-5 sm:px-6 lg:px-10 py-16 md:py-24"
        faqs={faqs.map(({ question, answer, link }) => ({
          question,
          answer: (
            <>
              <p>{answer}</p>
              {link && <Link href={link.href} className="mt-3 inline-block text-[#1A1814] underline underline-offset-4">{link.label}</Link>}
            </>
          ),
        }))}
      />

      {/* ================================================================
          BAND 7: FINAL COBALT CTA BAND
          ================================================================ */}
      <section className="w-full bg-[#F4F0E7] py-16 md:py-24">
        <div className="max-w-[1120px] mx-auto px-5 sm:px-6 lg:px-10">
          <CtaBand
            className="mb-0"
            title="Ready to take your AI system or product to production?"
            body="Send a URL, a stalled AI pilot, or two sentences about your stack. Aris reads every inquiry directly, replies within 24 hours, and sends a written architecture plan before any code."
            primary={{ href: contactHref('ai-implementation'), label: 'Book a scoping call' }}
            secondary={{ href: '/services/ai-search-geo-aeo', label: 'Or request a free AI & GEO audit' }}
          />
        </div>
      </section>

      {/* ================================================================
          BAND 8: ENGINEERING JOURNAL
          ================================================================ */}
      <section className="w-full bg-[#FBF8F2] py-16 md:py-24 cv-auto border-t border-[#DDD6C8]">
        <div className="max-w-[1120px] mx-auto px-5 sm:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-12">
            <div className="max-w-2xl">
              <span className="section-index block mb-2">06 / Engineering Journal</span>
              <h2 className="font-display md:text-4xl text-3xl font-bold text-[#1A1814] tracking-tight mb-3">
                Latest engineering notes
              </h2>
              <p className="leading-relaxed text-base text-[#5C574E]">
                AI agents, Cursor workflows, Next.js, headless WordPress, and technical SEO, written from production systems we ship.
              </p>
            </div>
            <Link
              href="/blog"
              className="group inline-flex items-center gap-2 text-sm font-bold text-[#1A1814] hover:text-[#C2410C] transition-colors shrink-0"
            >
              <span>Read all guides</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <Suspense fallback={<PostsFallback />}>
            <Posts />
          </Suspense>
        </div>
      </section>
    </>
  )
}
