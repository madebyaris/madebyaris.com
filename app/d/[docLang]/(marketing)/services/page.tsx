import type { Metadata } from 'next'
import {
  ArrowRight,
  ArrowUpRight,
} from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { contactHref } from '@/lib/contact-services'
import { buildPageGraph, buildPageMetadata } from '@/lib/seo'
import { JsonLd } from '@/components/seo/json-ld'
import { CtaBand } from '@/components/page/cta-band'
import { Faq } from '@/components/page/faq'
import { PageHero } from '@/components/page/hero'
import { ServicePosters } from '@/components/visuals/service-posters'
import { Reveal } from '@/components/motion/architectural-motion'

export const revalidate = 86400

const buildServices = [
  {
    title: 'AI engineering and implementation',
    description:
      'Take an AI pilot to production, or ship agents, chatbots, and MCP tools in your repo, with evals, logging, and spend caps.',
    icon: '/icons/3d/service-ai-engineering.webp',
    href: '/ai-implementation',
  },
  {
    title: 'AI integration services',
    description:
      'Add search over your own docs, reply drafts, document extraction, or an in-app assistant to the product you already run.',
    icon: '/icons/3d/service-ai-integration.webp',
    href: '/services/ai-development/ai-integration',
  },
  {
    title: 'AI MVP development',
    description:
      'Turn an AI product idea into a launch-ready product with sign-up, payments, the core AI workflow tested on real inputs, and usage caps.',
    icon: '/icons/3d/service-ai-mvp.webp',
    href: '/services/ai-development/ai-mvp',
  },
  {
    title: 'Product engineering',
    description:
      'SaaS, mobile apps, Rust software, commerce, and go-to-market apps, led by me with AI agents and trusted partners on the build.',
    icon: '/icons/3d/service-product-engineering.webp',
    href: '/product-engineering',
  },
  {
    title: 'Next.js development',
    description:
      'I build Next.js apps and move WordPress sites to Next.js, checking mobile speed, redirects, and search metadata.',
    icon: '/icons/3d/service-nextjs.webp',
    href: '/services/nextjs-development',
  },
  {
    title: 'SaaS development',
    description:
      'A SaaS or web app built to cost little to run, starting on scale-from-zero hosting, with the expected monthly bill in the plan.',
    icon: '/icons/3d/service-saas.webp',
    href: '/services/saas-development',
  },
  {
    title: 'AI search (GEO & AEO)',
    description:
      'I check whether AI assistants cite your pages and fix problems that keep them from reading your content.',
    icon: '/icons/3d/service-ai-search.webp',
    href: '/services/ai-search-geo-aeo',
  },
  {
    title: 'Technical SEO',
    description:
      'An SEO audit, keyword and competitor research, and the fixes made directly in your code. Monthly SEO comes with rank tracking.',
    icon: '/icons/3d/service-technical-seo.webp',
    href: '/services/seo',
  },
  {
    title: 'WordPress and headless WordPress',
    description:
      'Keep the WordPress editor your team knows, with custom themes, plugins, maintenance, or a headless Next.js front end.',
    icon: '/icons/3d/service-wordpress.webp',
    href: '/services/wordpress',
  },
  {
    title: 'PHP and legacy modernization',
    description:
      'Keep a legacy PHP app running, add a clean API or AI layer to it, or plan its migration to a newer stack.',
    icon: '/icons/3d/service-php-legacy.webp',
    href: '/services/php-development',
  },
]

const wordPressServices = [
  {
    title: 'Custom theme development',
    description: 'A theme built from your design that loads fast on phones and stays easy for editors to update.',
    href: '/services/wordpress/theme-development',
    benefits: ['Your design', 'Mobile first', 'SEO ready'],
  },
  {
    title: 'Plugin development',
    description: 'A plugin for the feature no off-the-shelf plugin does, or for connecting WordPress to your other tools.',
    href: '/services/wordpress/plugin-development',
    benefits: ['Custom features', 'Integrations', 'Maintainable code'],
  },
  {
    title: 'Headless WordPress',
    description: 'Editors keep wp-admin. Visitors get a fast Next.js front end. This site runs that way.',
    href: '/services/wordpress/headless-development',
    benefits: ['Next.js front end', 'SEO carried over', 'Publish-to-live refresh'],
  },
  {
    title: 'WordPress speed and security',
    description: 'Find what makes the site slow or exposed, fix it, and keep plugins from undoing the work.',
    href: '/services/wordpress/optimization',
    benefits: ['Speed', 'Security hardening', 'CDN setup'],
  },
  {
    title: 'Maintenance and support',
    description: 'Updates tested on staging, off-site backups, monitoring, and malware cleanup when a site gets hacked.',
    href: '/services/wordpress/maintenance',
    benefits: ['Monthly plan', 'Backups', 'Malware removal'],
  },
  {
    title: 'Website redesign',
    description: 'A new design and a fast custom theme, with URLs kept or redirected so rankings survive the launch.',
    href: '/services/wordpress/redesign',
    benefits: ['Custom theme', 'SEO kept', 'Staging first'],
  },
  {
    title: 'Migration',
    description: 'Move to a new host, a new domain, or into WordPress from another CMS, with a redirect map for every URL.',
    href: '/services/wordpress/migration',
    benefits: ['New host', 'Redirect map', 'Search Console checks'],
  },
  {
    title: 'WooCommerce',
    description: 'Custom checkout, payment gateways, and fixes for slow stores, tested with real orders on staging.',
    href: '/services/wordpress/woocommerce',
    benefits: ['Custom plugins', 'Payments', 'Store speed'],
  },
]

const serviceAnchors = [
  { href: '#build', code: '01', label: 'Build services' },
  { href: '#level-up', code: '02', label: 'Cursor mentoring' },
  { href: '#wordpress', code: '03', label: 'WordPress' },
  { href: '#process', code: '04', label: 'Process' },
  { href: '#services-faq', code: '05', label: 'FAQ' },
]

const serviceFaqs = [
  {
    question: 'How do we pick the right service track if we are unsure?',
    answer:
      'Send a short note with your URL, repo context, or the problem you want solved. I reply within 24 hours and tell you which track fits, or whether a smaller sprint makes more sense first.',
  },
  {
    question: 'What does a typical AI sprint or product build cost?',
    answer:
      'Focused AI production sprints start from $2,000 and usually take 2 to 4 weeks. Full AI SaaS or product builds run 4 to 12 weeks with written milestones and trade-offs agreed before any code starts.',
  },
  {
    question: 'Do we keep full ownership of the code and infrastructure?',
    answer:
      'Yes. Work happens directly in your repository and cloud accounts under NDA. You keep 100% of the code, eval suites, and runbooks from day one.',
  },
  {
    question: 'Can you work with teams across Europe, Singapore, and Indonesia?',
    answer:
      'Yes. I work from Indonesia (UTC+7), with full-day overlap for Singapore and Indonesia. The shared window with European and UK teams is 14:00 to 17:00 WIB, which is 08:00 to 11:00 CET in winter and 09:00 to 12:00 CEST in summer, or 07:00 to 10:00 GMT in winter and 08:00 to 11:00 BST in summer for UK teams. Calls and mentoring run in English or Indonesian.',
  },
]

const pageTitle = 'AI Engineering, Product & Cursor Services'
const pageDescription =
  'Work with Aris Setiawan: production AI engineering, AI integrations, AI MVPs, full-stack product builds, technical SEO, and Cursor mentoring for teams.'

export const metadata: Metadata = buildPageMetadata({
  title: pageTitle,
  description: pageDescription,
  path: '/services',
  keywords: [
    'AI engineering services',
    'AI implementation partner',
    'AI integration services',
    'AI MVP development',
    'Product engineering',
    'Cursor mentoring',
    'Next.js developer',
    'Technical SEO services',
  ],
})

const structuredData = buildPageGraph({
  path: '/services',
  name: pageTitle,
  description: pageDescription,
  breadcrumbs: [{ name: 'Services', path: '/services' }],
})

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={structuredData} />

      <PageHero
        variant="cobalt"
        title="AI engineering and full-stack services"
        visual={
          <nav aria-label="Service tracks" className="border-t border-white/50">
            {serviceAnchors.map(item => (
              <a key={item.href} href={item.href} className="flex items-center gap-5 border-b border-white/35 py-4 text-lg font-semibold hover:underline underline-offset-4">
                <span className="font-mono text-sm text-white/85">{item.code}</span>
                {item.label}
                <ArrowRight aria-hidden="true" className="ml-auto size-5 rotate-45" />
              </a>
            ))}
          </nav>
        }
        actions={
          <Link href={contactHref('ai-implementation')} className="btn-primary rounded-md inline-flex items-center gap-3 px-5 py-3">
            Send me your project <ArrowUpRight className="size-4" />
          </Link>
        }
      >
        I build AI features and web apps in your codebase. If your team already
        uses Cursor, I can help you set rules and review the code it writes.
      </PageHero>

      <section id="build" className="w-full bg-white py-16 md:py-24 scroll-mt-24">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-10">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-12">
              <div className="max-w-2xl">
                <span className="section-index block mb-2">Build</span>
                <h2 className="font-display text-3xl md:text-4xl font-bold text-[#0B0C0E] tracking-tight mb-3">
                  Hire me to <span className="gradient-text">ship AI and software</span>
                </h2>
                <p className="text-base text-[#4B5563] leading-relaxed max-w-xl">
                  You work with me directly, from the first call to launch. I work with startups and
                  engineering teams in Europe, Asia, the US, and the Middle East, and with Indonesian
                  companies in Bahasa Indonesia.
                </p>
              </div>
              <Link
                href={contactHref('ai-implementation')}
                className="group inline-flex items-center gap-2 text-sm font-bold text-[#3A57FC] hover:text-[#FF8800] transition-colors shrink-0"
              >
                <span>Send me your project</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </Reveal>

          <Reveal className="mb-10 md:mb-12">
            <ServicePosters ids={['agent', 'product', 'nextjs', 'wordpress', 'seo', 'cursor']} />
          </Reveal>

          <ul className="grid grid-cols-1 gap-x-10 md:grid-cols-2">
            {buildServices.map(service => (
              <li key={service.href}>
                <Link href={service.href} className="scope-entry group flex h-full flex-col">
                  <div className="mb-3 flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <Image src={service.icon} alt="" width={112} height={112} className="size-14 shrink-0 rounded-xl border border-[#DDE4FF] object-cover" />
                      <h3 className="font-display text-lg font-bold leading-snug tracking-tight text-[#0B0C0E] transition-colors group-hover:text-[#2944E0]">
                        {service.title}
                      </h3>
                    </div>
                    <ArrowUpRight aria-hidden="true" className="mt-1 size-5 shrink-0 text-[#6B7280] transition-colors group-hover:text-[#FF8800]" />
                  </div>
                  <p className="text-sm leading-relaxed text-[#41495B]">
                    {service.description}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ================================================================
          BAND 3: 02 / LEVEL UP (OBSIDIAN DARK BAND)
          ================================================================ */}
      <section
        id="level-up"
        className="relative w-full overflow-hidden ahrefs-dark-band text-white pb-8 md:pb-14 scroll-mt-24"
      >
        <div className="relative border-b border-white/15">
          <div
            aria-hidden="true"
            className="pointer-events-none relative h-64 overflow-hidden sm:h-80 lg:absolute lg:inset-y-0 lg:left-0 lg:right-1/2 lg:h-auto"
          >
            <Image
              src="/halftone/helmet.webp"
              alt=""
              width={1176}
              height={1022}
              sizes="(min-width: 1024px) 700px, 420px"
              className="absolute -left-10 bottom-0 h-auto w-[420px] max-w-none sm:w-[520px] lg:left-auto lg:right-6 lg:w-[700px]"
            />
          </div>
          <div className="relative max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-10">
            <Reveal>
              <div className="py-10 lg:ml-[50%] lg:flex lg:min-h-[500px] lg:flex-col lg:justify-center lg:py-20 lg:pl-10">
                <span className="text-sm font-semibold text-[#FFB866] block mb-2.5">Level Up</span>
                <h2 className="font-display text-3xl md:text-4xl font-bold text-white tracking-tight">
                  Cursor mentoring <span className="text-[#93A8FF]">and bootcamp</span>
                </h2>
                <p className="mt-5 max-w-lg text-base text-zinc-300 leading-relaxed">
                  Two ways to level up with Cursor. Coaching for developers who already ship, one-on-one or as
                  corporate training for your team: you keep writing the code, and I help you and your
                  team get reliable results from it. Or join the bootcamp and build your own product
                  from scratch. Taught by Indonesia&apos;s first Cursor Ambassador.
                </p>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="relative max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 lg:divide-x lg:divide-white/15">
            <div className="flex flex-col py-8 lg:py-10 lg:pr-10">
              <p className="text-sm font-semibold text-[#FFB866]">Cursor mentoring</p>
              <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-white">
                Cursor &amp; AI workflows
              </h3>
              <p className="mt-3 max-w-md text-base leading-relaxed text-zinc-300">
                Your team bought Cursor seats and the PRs got messier. I set up project rules and a
                review habit on one real repo, then help the rest of the team adopt it. Run it
                one-on-one, or bring the same setup to your whole team.
              </p>
              <div className="mt-auto pt-8">
                <Link
                  href="/services/vibe-code-friend"
                  className="group flex items-center justify-between gap-4 border-t border-white/15 py-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#FF8800]"
                >
                  <span>
                    <span className="block font-semibold text-white transition-colors duration-200 group-hover:text-[#93A8FF]">One-on-one coaching</span>
                    <span className="mt-1 block text-sm text-zinc-400">Set project rules and a review habit on one real repo.</span>
                  </span>
                  <ArrowRight aria-hidden="true" className="size-5 shrink-0 text-zinc-400 transition-[transform,color] duration-200 group-hover:translate-x-1 group-hover:text-[#FFB866]" />
                </Link>
                <a
                  href="https://bootcamp.madebyaris.com/corporate-training"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 border-t border-white/15 py-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#FF8800]"
                >
                  <span>
                    <span className="block font-semibold text-white transition-colors duration-200 group-hover:text-[#93A8FF]">Corporate training</span>
                    <span className="mt-1 block text-sm text-zinc-400">On-site in Jabodetabek or live online, tailored to your stack. From $20,000 per program.</span>
                  </span>
                  <ArrowUpRight aria-hidden="true" className="size-5 shrink-0 text-zinc-400 transition-[transform,color] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FFB866]" />
                </a>
              </div>
            </div>

            <div className="flex flex-col border-t border-white/15 py-8 lg:border-t-0 lg:py-10 lg:pl-10">
              <p className="text-sm font-semibold text-[#FFB866]">bootcamp.madebyaris.com</p>
              <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-white">Bootcamp</h3>
              <p className="mt-3 max-w-md text-base leading-relaxed text-zinc-300">
                Learn AI coding live with me. Pick your own product, test the demand, then build and
                launch it. The current class is full, and the next one opens April to June 2027.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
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
              <dl className="mt-auto pt-8">
                <div className="border-t border-white/15 py-4">
                  <dt className="font-semibold text-white">8 weeks, 48 live hours</dt>
                  <dd className="mt-1 text-sm text-zinc-400">Online, every Tuesday and Saturday.</dd>
                </div>
                <div className="border-t border-white/15 py-4">
                  <dt className="font-semibold text-white">Up to 4 people per class</dt>
                  <dd className="mt-1 text-sm text-zinc-400">$2,500 per person.</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          BAND 4: 03 / WORDPRESS SPECIALTIES (SLATE)
          ================================================================ */}
      <section
        id="wordpress"
        className="w-full bg-[#F8FAFC] border-y border-[#E5E7EB] py-16 md:py-24 scroll-mt-24"
      >
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-10">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-12">
              <div className="max-w-2xl">
                <span className="section-index block mb-2">CMS &amp; Headless</span>
                <h2 className="font-display text-3xl md:text-4xl font-bold text-[#0B0C0E] tracking-tight mb-3">
                  WordPress <span className="gradient-text">specialties</span>
                </h2>
                <p className="text-base text-[#4B5563] leading-relaxed">
                  Themes, plugins, headless setups, speed, maintenance, migrations, and WooCommerce, all part of the Build offer.
                </p>
              </div>
              <Link
                href="/services/wordpress"
                className="group inline-flex items-center gap-2 text-sm font-bold text-[#3A57FC] hover:text-[#FF8800] transition-colors shrink-0"
              >
                <span>See all WordPress services</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {wordPressServices.map((service) => (
              <Link
                key={service.href}
                href={service.href}
                className="scope-entry group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2.5">
                    <h3 className="font-display text-base font-bold text-[#0B0C0E] group-hover:text-[#3A57FC] transition-colors">
                      {service.title}
                    </h3>
                    <ArrowUpRight className="w-4 h-4 text-[#6B7280] shrink-0 group-hover:text-[#FF8800] transition-colors" />
                  </div>
                  <p className="text-sm text-[#4B5563] leading-relaxed mb-5">
                    {service.description}
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-3.5 border-t border-[#E5E7EB]">
                  {service.benefits.map((benefit) => (
                    <span
                      key={benefit}
                      className="px-2 py-0.5 rounded bg-[#F8FAFC] border border-[#E5E7EB] font-mono text-xs text-[#4B5563]"
                    >
                      {benefit}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          BAND 5: 04 / PROCESS (CRISP WHITE)
          ================================================================ */}
      <section id="process" className="w-full bg-white py-16 md:py-24 scroll-mt-24">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-10">
          <Reveal>
            <div className="max-w-2xl mb-10 md:mb-12">
              <span className="section-index block mb-2">Process</span>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-[#0B0C0E] tracking-tight mb-3">
                How I <span className="gradient-text">work</span>
              </h2>
              <p className="text-base text-[#4B5563] leading-relaxed">
                The same four steps whether I’m building for you or coaching your team. You see progress
                every week.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#E5E7EB] rounded-2xl bg-[#F8FAFC] divide-y lg:divide-y-0 lg:divide-x divide-[#E5E7EB] overflow-hidden">
            {[
              { step: '01', title: 'Scoping call', desc: 'What you need, what must not break, and what done looks like' },
              { step: '02', title: 'Written plan', desc: 'Milestones and the trade-offs I’d make, before any code' },
              { step: '03', title: 'Weekly progress', desc: 'A working demo or a coaching session every week' },
              { step: '04', title: 'Handoff', desc: 'Docs your team can use, and support if you want it' },
            ].map((item) => (
              <div key={item.step} className="p-6 md:p-7 hover:bg-white transition-colors">
                <span className="inline-block font-mono text-xs font-bold text-[#3A57FC] bg-[#EEF2FF] border border-[#DDE4FF] rounded-md px-2 py-0.5 mb-4">
                  Step {item.step}
                </span>
                <h3 className="font-display text-base font-bold text-[#0B0C0E] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-[#4B5563] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          BAND 6: 05 / FAQ (SLATE)
          ================================================================ */}
      <section className="w-full bg-[#F8FAFC] border-y border-[#E5E7EB] py-16 md:py-24">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-10">
          <Faq
            id="services-faq"
            className="mb-0"
            title="Questions before picking a service"
            subtitle="Direct answers on scope, ownership, pricing, and working hours before we book a call."
            faqs={serviceFaqs}
          />
        </div>
      </section>

      {/* ================================================================
          BAND 7: FINAL CTA BAND (WHITE)
          ================================================================ */}
      <section className="w-full bg-white py-16 md:py-24">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-10">
          <CtaBand
            className="mb-0"
            title="Tell me what you’re building"
            body="Send a few lines about the project or your team. I’ll reply within 24 hours and tell you plainly whether I’m the right fit."
            primary={{ href: contactHref('ai-implementation'), label: 'Send me your project' }}
            secondary={{ href: '/projects', label: 'See open source and client work' }}
          />
        </div>
      </section>
    </>
  )
}
