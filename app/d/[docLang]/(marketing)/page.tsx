import Link from 'next/link'
import Image from 'next/image'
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
import { AgencyHeroVisual, HeroStagger } from '@/components/interactive/agency-hero-visual'
import { AgencyCapabilityShowcase } from '@/components/interactive/agency-capability-showcase'
import { BrandMarks, type BrandMarkId } from '@/components/icons/brand-marks'
import portraitHalftone from '@/public/halftone/portrait.webp'
import { ServicePosters } from '@/components/visuals/service-posters'

export const revalidate = 86400 // 24 hours

const PostsFallback = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    {[1, 2, 3].map((i) => (
      <div key={i} className="animate-pulse bg-[#F3F4F6] border border-[#E5E7EB] h-80 rounded-xl" />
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
      'Yes. We operate from Indonesia (WIB / UTC+7), giving full-day overlap with Singapore and Indonesia. The shared window with Europe is 14:00 to 17:00 WIB, which is 08:00 to 11:00 CET in winter and 09:00 to 12:00 CEST in summer. For UK teams that is 07:00 to 10:00 GMT in winter and 08:00 to 11:00 BST in summer. We join your Slack, Linear, and GitHub workflows directly in English or Bahasa Indonesia.',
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

const caseOutcomes: {
  code: string
  tag: string
  metric: string
  metricNote: string
  title: string
  summary: string
  stack: BrandMarkId[]
  href: string
}[] = [
  {
    code: 'CASE 01',
    tag: 'SEO and GEO engineering',
    metric: '700K → 1.8M',
    metricNote: 'Google impressions / 28 days',
    title: 'Technical SEO rebuild',
    summary: 'I rebuilt the site structure, schema, and page speed in code.',
    stack: ['nextjs', 'rankmyseo'],
    href: '/services/ai-search-geo-aeo',
  },
  {
    code: 'CASE 02',
    tag: 'High-volume AI harness',
    metric: '1,000+ / run',
    metricNote: 'Parallel LLM records processed',
    title: 'Batch AI pipeline (NDA)',
    summary:
      'The prototype stalled at 20 items. The rebuild has a queue, retries, and a cost limit per run.',
    stack: ['fastify', 'postgresql'],
    href: '/ai-implementation',
  },
  {
    code: 'CASE 03',
    tag: 'My own AI and Rust tools',
    metric: '515+ Stars',
    metricNote: 'Public GitHub repositories',
    title: 'Open-source agents and RankMySEO',
    summary: 'Read the Rust agent CLI, the MCP server, and the security scanner on GitHub.',
    stack: ['rust', 'mcp'],
    href: '/projects',
  },
]

const engagementModels = [
  {
    code: '01',
    name: 'AI production sprint',
    price: 'From $2,000',
    timeline: '2 to 4 weeks · Fixed scope',
    summary: 'Take a stalled pilot live, or ship one agent, RAG search, or MCP integration.',
    deliverables: [
      'Written plan in 48 hours',
      'Feature merged into your repo',
      'Evals, spend caps, and a runbook',
    ],
    ctaLabel: 'Scope an AI sprint',
    href: contactHref('ai-implementation'),
  },
  {
    code: '02',
    name: 'AI and product build',
    price: 'Custom milestone quote',
    timeline: '4 to 12 weeks · Founder-led',
    summary: 'AI SaaS, web or Rust apps, and Next.js rebuilds, led by me with vetted specialists.',
    deliverables: [
      'Auth, billing, and the AI layer',
      'Weekly demos on a staging link',
      'Technical SEO and Core Web Vitals',
    ],
    ctaLabel: 'Start a product build',
    href: contactHref('product'),
  },
  {
    code: '03',
    name: 'Embedded partner and Cursor coaching',
    price: 'Monthly retainer',
    timeline: 'Ongoing · EU / UK / SG / ID',
    summary: 'Senior AI help inside your Slack and GitHub, or Cursor coaching for your team.',
    deliverables: [
      'Work inside your weekly sprints',
      'Cursor rules and Spec Kit setup',
      'AI PR review standards',
    ],
    ctaLabel: 'Discuss a retainer',
    href: contactHref('cursor-mentoring'),
  },
]

export default function HomePage() {
  return (
    <>
      <JsonLd data={structuredData} />

      {/* ================================================================
          BAND 1: SIGNATURE FULL-BLEED ELECTRIC COBALT HERO (Ahrefs Style)
          ================================================================ */}
      <section className="w-full bg-[#3A57FC] text-white pt-12 sm:pt-16 pb-16 md:pb-24 overflow-x-clip">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-10">
          {/* Editorial Hero Copy Block + AgentRun visual */}
          <div className="grid items-start gap-10 lg:grid-cols-[1.6fr_1fr] lg:gap-12">
          <div className="min-w-0">
            <HeroStagger delay={0}>
              <div className="mb-6 flex flex-wrap items-baseline gap-x-2">
                <h1 className="text-sm font-semibold text-white">
                  AI Developer Agency Indonesia
                </h1>
                <span className="text-sm font-medium text-white">· EU · UK · SG</span>
              </div>
            </HeroStagger>

            <HeroStagger delay={0.05}>
              <p className="font-display text-[clamp(1.5rem,7.7vw,3rem)] lg:text-[2.875rem] xl:text-[3.5rem] font-bold leading-[1.08] tracking-[-0.03em] text-white mb-6">
                AI Development Agency{' '}
                <br />
                for production software,{' '}
                <br />
                agents, and AI search
              </p>
            </HeroStagger>

            <HeroStagger delay={0.1}>
              <p className="text-base sm:text-xl text-white/90 leading-relaxed max-w-2xl mb-8">
                MadeByAris is an AI software development agency owned by{' '}
                <strong className="text-white font-semibold">Aris Setiawan</strong> (13+ years shipping software, First Cursor Ambassador in Indonesia). We build custom AI agents, LLM systems, Next.js &amp; Rust products, and GEO/SEO engineering directly with senior engineers from scoping to launch.
              </p>
            </HeroStagger>

            {/* Action row: orange primary, ghost secondary, owner proof */}
            <HeroStagger delay={0.15}>
              <div className="flex flex-wrap items-center gap-3.5 mb-10 md:mb-12">
                <Link
                  href={contactHref('ai-implementation')}
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-[#FF8800] hover:bg-[#FFAC51] text-[#0B0C0E] font-bold text-sm sm:text-[15px] px-5 sm:px-6 py-3.5 transition-all hover:-translate-y-0.5 group"
                >
                  <span>Request a scoping call</span>
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </Link>
                <Link
                  href="/services/ai-search-geo-aeo"
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-white/50 hover:border-white bg-white/8 hover:bg-white/15 text-white font-bold text-sm sm:text-[15px] px-5 sm:px-6 py-3.5 transition-all"
                >
                  <span>See the free AI visibility snapshot</span>
                </Link>

                <div className="text-sm leading-snug text-white/85">
                  <p className="font-semibold text-white">I reply within 24 hours</p>
                  <p className="text-white">515+ GitHub stars · You own the code</p>
                </div>
              </div>
            </HeroStagger>
            <div className="mt-10 flex justify-end lg:hidden">
              <Image
                src={portraitHalftone}
                alt="Aris Setiawan"
                width={750}
                height={1100}
                sizes="60vw"
                className="h-auto w-[60%]"
              />
            </div>
          </div>

          <aside className="relative hidden min-w-0 lg:block" aria-label="Aris Setiawan">
            <div className="translate-y-16" data-visual>
              <Image
                src={portraitHalftone}
                alt="Aris Setiawan"
                width={750}
                height={1100}
                priority
                sizes="(min-width: 1024px) 412px, 60vw"
                className="h-auto w-full"
              />
            </div>
          </aside>
          </div>

          {/* Delivery ledger */}
          <div className="mt-14 lg:mt-24">
            <AgencyHeroVisual />
          </div>

          {/* Brand-mark strip on cobalt */}
          <div className="mt-12 lg:mt-16">
            <p id="hero-brand-marks" className="mb-6 text-base font-semibold text-white">
              What I build with
            </p>
            <BrandMarks
              ids={['nextjs', 'rust', 'tauri', 'fastify', 'postgresql', 'openai', 'anthropic', 'mcp', 'cursor', 'rankmyseo']}
              layout="grid"
              tone="cobalt"
              labelledBy="hero-brand-marks"
            />
          </div>
        </div>
      </section>

      <section
        className="w-full bg-white py-12 lg:bg-[#050608] lg:py-20"
        aria-labelledby="home-capabilities"
      >
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-10">
          <div className="bg-white text-[#0B0C0E] lg:rounded-2xl lg:p-12 lg:shadow-2xl">
            <Reveal>
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 lg:mb-12 pb-6 lg:pb-8 border-b border-[#E5E7EB]">
                <div className="max-w-2xl">
                  <span className="section-index hidden lg:block mb-2">Agency Capabilities</span>
                  <h2
                    id="home-capabilities"
                    className="font-display text-3xl sm:text-4xl md:text-[2.75rem] font-bold leading-[1.08] tracking-tight text-[#0B0C0E]"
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
                  className="group hidden lg:inline-flex items-center gap-2 text-sm font-bold text-[#3A57FC] hover:text-[#FF8800] transition-colors shrink-0"
                >
                  <span>Compare all services</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </Reveal>

            <AgencyCapabilityShowcase />
            <Link href="/services" className="mt-6 inline-flex min-h-11 items-center gap-2 font-semibold text-[#2944E0] lg:hidden">
              Compare all services <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ================================================================
          BAND 3: DEEP MIDNIGHT-TO-COBALT OUTCOMES & TIMEZONE OVERLAP
          ================================================================ */}
      <section
        className="w-full ahrefs-dark-band text-white py-16 md:py-24"
        aria-labelledby="home-outcomes"
      >
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-10">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-12">
              <div className="max-w-2xl">
                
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
                <span>See client sites and code</span>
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
                      <span className="text-xs text-[#FFB866]">
                        {item.tag}
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-zinc-400 group-hover:text-[#FF8800] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                    </div>

                    <div className="pb-4 mb-4 border-b border-white/10">
                      <p className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white tabular-nums">
                        {item.metric}
                      </p>
                      <p className="font-mono text-xs text-zinc-400 mt-1">
                        {item.metricNote}
                      </p>
                    </div>

                    <h3 className="font-display text-lg font-bold text-white mb-2 group-hover:text-[#93A8FF] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-zinc-300 leading-relaxed mb-6">
                      {item.summary}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/10">
                    <BrandMarks ids={item.stack} layout="inline" tone="dark" label={`${item.title} stack`} />
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGroup>

          {/* Live Timezone Sync (Native dark glass card integrated into the dark gradient band) */}
          <Reveal delay={0.04}>
            <TimezoneOverlap theme="dark" />
          </Reveal>
        </div>
      </section>

      <section className="w-full bg-[#F8FAFC] border-b border-[#E5E7EB] py-14 md:py-20" aria-labelledby="home-service-posters">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-10">
          <h2 id="home-service-posters" className="sr-only">Services</h2>
          <Reveal>
            <ServicePosters ids={['nextjs', 'wordpress', 'seo']} />
          </Reveal>
        </div>
      </section>

      {/* ================================================================
          BAND 4: CRISP WHITE ENGAGEMENT MODELS & ENGINEERING STANDARD
          ================================================================ */}
      <section
        className="w-full bg-white py-16 md:py-24"
        aria-labelledby="home-engagement"
      >
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-10">
          <Reveal>
            <div className="max-w-2xl mb-10 md:mb-12">
              <span className="section-index block mb-2">How We Engage</span>
              <h2
                id="home-engagement"
                className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-[#0B0C0E] tracking-tight mb-3"
              >
                How much does a project cost?
              </h2>
              <p className="leading-relaxed text-base text-[#4B5563]">
                I send you a written plan with the scope and deliverables before I bill for code.
              </p>
            </div>
          </Reveal>
          <div className="divide-y divide-slate-300 border-t-2 border-slate-900">
            {engagementModels.map(model => (
              <section key={model.code} className="grid gap-6 lg:grid-cols-[1fr_1.2fr_1fr] lg:gap-12 py-9">
                <div>
                  <h3 className="font-bold text-2xl leading-tight tracking-tight mb-3">{model.name}</h3>
                  <p className="text-slate-600">{model.summary}</p>
                </div>
                <ul className="space-y-2">
                  {model.deliverables.map(item => (
                    <li key={item} className="flex gap-3">
                      <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-[#2944E0]" />
                      {item}
                    </li>
                  ))}
                </ul>
                <div>
                  <p className="text-xl font-bold">{model.price}</p>
                  <p className="text-slate-600 text-sm">{model.timeline}</p>
                  <Link href={model.href} className="mt-4 inline-flex gap-2 items-center text-[#2944E0] font-semibold hover:underline">
                    {model.ctaLabel} <ArrowUpRight className="size-4 shrink-0" />
                  </Link>
                </div>
              </section>
            ))}
          </div>

        </div>
      </section>

      {/* ================================================================
          LEVEL UP: CURSOR MENTORING AND BOOTCAMP
          ================================================================ */}
      <section
        className="relative w-full overflow-hidden bg-[#050608] text-white"
        aria-labelledby="home-level-up"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none relative h-64 overflow-hidden sm:h-80 lg:absolute lg:inset-y-0 lg:left-0 lg:right-[calc(50%+24px)] lg:h-auto"
        >
          <Image
            src="/images/levelup/helmet.webp"
            alt=""
            fill
            sizes="(min-width: 1024px) 820px, 100vw"
            className="object-cover object-right-bottom mix-blend-lighten"
          />
        </div>
        <div className="relative max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-10">
          <Reveal>
            <div className="py-12 lg:ml-[50%] lg:py-24 lg:pl-10">
              <span className="text-sm font-semibold text-[#FFB866] block mb-2.5">Level Up</span>
              <h2
                id="home-level-up"
                className="font-display text-3xl sm:text-4xl font-bold leading-[1.08] tracking-tight text-white"
              >
                Cursor mentoring <span className="text-[#93A8FF]">and bootcamp</span>
              </h2>
              <p className="mt-4 max-w-lg text-base leading-relaxed text-zinc-300">
                Want to build it yourself? Learn with Indonesia&apos;s first Cursor Ambassador.
              </p>

              <div className="mt-8 border-t border-white/15 py-7">
                <h3 className="font-display text-xl font-bold text-white">Cursor mentoring</h3>
                <p className="mt-2 max-w-lg text-base leading-relaxed text-zinc-300">
                  One-on-one or with your whole team. I set up project rules and a review habit on one
                  real repo, then help everyone adopt it.
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
                  <Link
                    href="/services/vibe-code-friend"
                    className="btn-primary rounded-md inline-flex items-center gap-3 px-5 py-3"
                  >
                    <span>See Cursor mentoring</span>
                    <ArrowRight aria-hidden="true" className="size-4" />
                  </Link>
                  <a
                    href="https://bootcamp.madebyaris.com/corporate-training"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3 text-sm font-semibold text-white underline decoration-white/40 underline-offset-4 transition-colors duration-200 hover:text-[#FFB866]"
                  >
                    See corporate training
                  </a>
                </div>
              </div>

              <div className="border-t border-white/15 pt-7">
                <h3 className="font-display text-xl font-bold text-white">Bootcamp</h3>
                <p className="mt-2 max-w-lg text-base leading-relaxed text-zinc-300">
                  Build and launch your own product over 8 weeks of live classes, with up to 4 people
                  per class. The next class opens April to June 2027.
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
                  <a
                    href="https://bootcamp.madebyaris.com/en/daftar"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary rounded-md inline-flex items-center gap-3 px-5 py-3"
                  >
                    <span>Join the 2027 waitlist</span>
                    <ArrowUpRight aria-hidden="true" className="size-4" />
                  </a>
                  <a
                    href="https://bootcamp.madebyaris.com/en"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3 text-sm font-semibold text-white underline decoration-white/40 underline-offset-4 transition-colors duration-200 hover:text-[#FFB866]"
                  >
                    See the bootcamp
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================================================================
          BAND 5: PUBLIC OPEN-SOURCE CODE
          ================================================================ */}
      <section className="w-full bg-[#F8FAFC] border-y border-[#E5E7EB] py-16 md:py-24">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-10">
          <OpenSourceProjects
            id="home-open-source"
            title="Open-source AI and developer tools"
            intro="Client work stays under NDA, so our public proof is real production code you can audit on GitHub before booking a scoping call."
            className="mb-0"
          />
        </div>
      </section>

      {/* ================================================================
          BAND 6: BUYER FAQ (12-COLUMN BALANCED LAYOUT)
          ================================================================ */}
      <Faq
        id="home-faq"
        title="Questions CTOs and founders ask before hiring"
        className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-10 py-16 md:py-24"
        faqs={faqs.map(({ question, answer, link }) => ({
          question,
          answer: (
            <>
              <p>{answer}</p>
              {link && <Link href={link.href} className="mt-3 inline-block text-[#2944E0] underline underline-offset-4">{link.label}</Link>}
            </>
          ),
        }))}
      />

      {/* ================================================================
          BAND 7: FINAL COBALT CTA BAND
          ================================================================ */}
      <section className="w-full bg-[#F8FAFC] border-y border-[#E5E7EB] py-16 md:py-24">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-10">
          <CtaBand
            className="mb-0"
            title="Ready to take your AI system or product to production?"
            body="Send a URL, a stalled AI pilot, or two sentences about your stack. Aris reads every inquiry directly, replies within 24 hours, and sends a written architecture plan before any code."
            primary={{ href: contactHref('ai-implementation'), label: 'Request a scoping call' }}
            secondary={{ href: '/services/ai-search-geo-aeo', label: 'See the free AI visibility snapshot' }}
          />
        </div>
      </section>

      {/* ================================================================
          BAND 8: ENGINEERING JOURNAL
          ================================================================ */}
      <section className="w-full bg-white py-16 md:py-24 cv-auto">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-12">
            <div className="max-w-2xl">
              <span className="section-index block mb-2">Engineering Journal</span>
              <h2 className="font-display md:text-4xl text-3xl font-bold text-[#0B0C0E] tracking-tight mb-3">
                Latest <span className="gradient-text">engineering notes</span>
              </h2>
              <p className="leading-relaxed text-base text-[#4B5563]">
                AI agents, Cursor workflows, Next.js, headless WordPress, and technical SEO, written from production systems we ship.
              </p>
            </div>
            <Link
              href="/blog"
              className="group inline-flex items-center gap-2 text-sm font-bold text-[#3A57FC] hover:text-[#FF8800] transition-colors shrink-0"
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
