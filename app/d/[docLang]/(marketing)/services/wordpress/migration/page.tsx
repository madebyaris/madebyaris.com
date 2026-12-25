import type { Metadata } from 'next'
import Link from 'next/link'
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  FileInput,
  Globe,
  Link2,
  Rocket,
  Server,
  Truck,
  XCircle,
} from 'lucide-react'
import { PageHero } from '@/components/page/hero'
import { HeroImage } from '@/components/page/hero-image'
import { Faq } from '@/components/page/faq'
import { CtaBand } from '@/components/page/cta-band'
import { buildPageGraph, buildPageMetadata, type FaqItem } from '@/lib/seo'
import { JsonLd } from '@/components/seo/json-ld'
import { contactHref } from '@/lib/contact-services'
import { DetailByKind, HeroByKind } from '@/components/visuals/hero-artifact'
import { ArtifactPanel } from '@/components/visuals/artifact-panel'

export const revalidate = 86400 // Revalidate daily

const pagePath = '/services/wordpress/migration'
const pageTitle = 'WordPress migration service without losing SEO'
const pageDescription =
  'WordPress migration service for new hosts, new domains, and moves from other CMSs. Redirect maps, staging tests, and Search Console checks after the switch.'

export const metadata: Metadata = buildPageMetadata({
  title: pageTitle,
  description: pageDescription,
  path: pagePath,
  image: '/images/services/wordpress.jpg',
  keywords: [
    'WordPress migration service',
    'migrate WordPress to a new host',
    'move WordPress site without losing SEO',
    'WordPress to Next.js migration',
    'migrate to WordPress',
    'WordPress domain change',
  ],
})

const migrationTypes = [
  {
    title: 'Host to host',
    description:
      'Your host is slow, expensive, or ending your plan. The domain and URLs stay the same, so the risk sits in the database copy and the DNS switch.',
    icon: Server,
  },
  {
    title: 'Domain change',
    description:
      'A rebrand or a new domain. Every old URL gets a 301 redirect to its new address, and I file the change of address in Search Console.',
    icon: Globe,
  },
  {
    title: 'HTTPS or URL structure change',
    description:
      'Moving from HTTP to HTTPS, changing permalinks, or merging sections. The site stays put while the URLs change, so the redirect map is most of the job.',
    icon: Link2,
  },
  {
    title: 'Another CMS into WordPress',
    description:
      'Your site runs on Wix, Squarespace, Blogger, or custom PHP and you want WordPress. I import the posts, pages, and media, and redirect the old URLs.',
    icon: FileInput,
  },
  {
    title: 'WordPress to headless or Next.js',
    description:
      'Keep wp-admin for your editors and serve the pages from Next.js. The SEO checks are the same, with a new front end built on top.',
    icon: Rocket,
  },
]

const checklist = [
  'A full crawl of the old site and an inventory of every URL that gets traffic or links',
  'A 301 redirect map for every URL that changes, tested on staging before launch',
  'Titles, meta descriptions, canonicals, and schema carried over page by page',
  'Database search-replace for the old domain, including serialized plugin data',
  'Every image and file checked so nothing points at the old server',
  'Forms, order and contact emails, logins, and checkout tested on staging',
  'The search engine visibility setting and robots.txt checked, so staging rules stay on staging',
  'DNS switched in a quiet hour, with the old site still running until the new one is checked',
  'XML sitemap submitted in Search Console, then the 404 and indexing reports watched in the weeks after',
  'Your keywords tracked in RankMySEO before and after the move, so a drop is caught early',
]

const goodFit = [
  'Your host is slow, raising prices, or ending your plan, and you want to move',
  'You are changing domains or permalinks and search traffic matters to you',
  'Your site is on Wix, Squarespace, Blogger, or custom PHP and you want WordPress',
  'A previous move went badly and Search Console is full of 404s',
]

const poorFit = [
  'The site is small, gets little search traffic, and your new host offers a free migration plugin',
  'You need a promise that rankings will not move at all',
  'You want your email hosting moved and managed for you (that stays with your email provider)',
]

const processSteps = [
  { step: 1, title: 'Send the site', desc: 'The URL, where it is going, and what has to change' },
  { step: 2, title: 'Inventory', desc: 'A crawl, a URL list, a backup, and a written scope' },
  { step: 3, title: 'Move on staging', desc: 'Database, media, redirects, and tests on the new host' },
  { step: 4, title: 'Switch and watch', desc: 'DNS in a quiet hour, then Search Console and rank checks' },
]

const topics = [
  {
    title: 'How to pick a VPS for WordPress',
    description: 'What to compare before you pay for the new host.',
    href: '/blog/how-to-pick-vps-for-wordpress',
  },
  {
    title: 'Technical SEO audit checklist',
    description: 'The checks I run on a site before and after a move.',
    href: '/blog/technical-seo-audit-checklist',
  },
  {
    title: 'Technical SEO services',
    description: 'Redirect cleanup and Search Console work when a past migration already cost you traffic.',
    href: '/services/seo',
  },
  {
    title: 'Headless WordPress with Next.js',
    description: 'How this site keeps WordPress as the editor and serves pages from Next.js.',
    href: '/blog/headless-wordpress-with-nextjs',
  },
  {
    title: 'Migrasi WordPress ke Next.js untuk bisnis',
    description: 'Kapan pindah ke Next.js masuk akal, dalam Bahasa Indonesia.',
    href: '/blog/migrasi-wordpress-ke-nextjs-bisnis',
  },
  {
    title: 'WordPress maintenance',
    description: 'Updates, backups, and checks after the new site is live.',
    href: '/services/wordpress/maintenance',
  },
]

const linkClass = 'text-[#3A57FC] underline decoration-[#3A57FC]/35 underline-offset-4 hover:text-[#2944E0] hover:decoration-[#3A57FC] transition-colors'

const faqs: FaqItem[] = [
  {
    question: 'How much does a WordPress migration service cost?',
    answer:
      'I price each move after a first look. A host move for a small blog and a domain change for a large store are different jobs. Send me the URL, where it is going, and what has to change. I reply with the risks I see and a price for the move.',
  },
  {
    question: 'Will I lose my Google rankings after a migration?',
    answer:
      'When the URLs stay the same, a host move carries little SEO risk. Domain and URL changes carry more, and rankings can shift while Google recrawls. Nobody can promise zero movement. I redirect every changed URL, keep titles and schema intact, and track your keywords so a drop gets fixed early.',
  },
  {
    question: 'Will my site go down during the move?',
    answer:
      'I plan the DNS switch for a quiet hour, and the old site stays up until the new one is checked. DNS changes take a while to reach every visitor, so for a short time some people reach the old server. I ask you to pause content edits during that window, and for stores we agree on how to handle orders.',
  },
  {
    question: 'Can you move my email too?',
    answer:
      'Email hosting is your email provider’s job, and that account stays with them. When I move DNS, I copy the MX and other mail records exactly, so email keeps working after the switch. If your email lives on the old web host, I tell you before the move so you can set up a new provider first.',
  },
  {
    question: 'What do you need from me to migrate my site?',
    answer:
      'Logins for the old host, the new host, and wherever your DNS is managed. A recent backup if you have one, though I take my own before I touch anything. And a list of what must keep working, like forms, payments, or member logins.',
  },
  {
    question: 'What if my old host is slow or locks me out?',
    answer:
      'A slow host makes the copy take longer, and I can still pull files and the database over SFTP or SSH. If the host blocks access entirely, ask their support for a full backup and I restore it on the new server. I tell you early if the old host is what is holding the move up.',
  },
]

const structuredData = buildPageGraph({
  path: pagePath,
  name: pageTitle,
  description: pageDescription,
  breadcrumbs: [
    { name: 'Services', path: '/services' },
    { name: 'WordPress', path: '/services/wordpress' },
    { name: 'Migration', path: pagePath },
  ],
  service: {
    name: 'WordPress migration service',
    description: pageDescription,
    serviceType: 'WordPress Migration',
    offers: [
      { name: 'WordPress host to host migration' },
      { name: 'WordPress domain change' },
      { name: 'HTTPS and URL structure migration' },
      { name: 'Migration to WordPress from another CMS' },
      { name: 'WordPress to Next.js migration' },
      { name: 'Post-migration SEO monitoring' },
    ],
  },
})

export default function WordPressMigrationPage() {
  return (
    <>
      <JsonLd data={structuredData} />

      <nav className="mb-6" aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-1.5 text-sm text-[#4B5563]">
          <li><Link href="/services" className="hover:text-[#3A57FC] transition-colors">Services</Link></li>
          <li aria-hidden="true" className="text-[#9CA3AF]">/</li>
          <li><Link href="/services/wordpress" className="hover:text-[#3A57FC] transition-colors">WordPress</Link></li>
          <li aria-hidden="true" className="text-[#9CA3AF]">/</li>
          <li className="font-medium text-[#0B0C0E]" aria-current="page">Migration</li>
        </ol>
      </nav>

      <PageHero
        visual={<HeroByKind kind="checklist" locale="en" subject="Moving a WordPress site" />}
        eyebrow={{ icon: <Truck className="w-3.5 h-3.5" />, label: 'Moving a WordPress site' }}
        title="WordPress migration service"
        accent="planned around your SEO"
        actions={
          <>
            <Link
              href={contactHref('wordpress')}
              className="btn-primary inline-flex items-center gap-2.5 rounded-md py-3.5 px-6 text-sm font-bold group"
            >
              <span>Send me the site you want to move</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
            <a
              href="#checklist"
              className="btn-secondary inline-flex items-center gap-2 rounded-md py-3.5 px-6 text-sm font-semibold group"
            >
              <span>See the migration checklist</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </a>
          </>
        }
      >
        <p className="mb-4">
          For site owners moving to a new host, a new domain, or into WordPress from another CMS. I copy the site to
          staging, map every URL, and switch over only after the new site checks out.
        </p>
        <p className="text-sm text-white/80">
          13+ years building WordPress sites, themes, and plugins. I also do technical SEO and built RankMySEO, a rank tracker with daily Google ranking history.
        </p>
      </PageHero>

      <section className="w-full bg-white py-12 md:py-16" aria-label="Example">
        <div className="mx-auto grid max-w-[1200px] items-center gap-8 px-5 sm:px-6 lg:grid-cols-2 lg:px-10">
          <div>
            <p className="section-index mb-2">Example</p>
            <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-[#0B0C0E]">Nothing breaks on launch day</h2>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-[#4B5563]">Backups, a staging copy, redirects mapped, and checks passed before the new site goes live.</p>
          </div>
          <ArtifactPanel tone="cobalt">
            <DetailByKind kind="checklist" locale="en" subject="Moving a WordPress site" />
          </ArtifactPanel>
        </div>
      </section>


      <section className="mb-16 scope-intro">
        <h2 className="font-display text-2xl md:text-3xl font-bold text-[#0B0C0E] tracking-tight mb-4">
          What my WordPress migration service covers
        </h2>
        <p className="text-[#4B5563] leading-relaxed mb-4">
          A WordPress migration service moves your files, database, and media to a new home and keeps every URL Google
          knows working. I copy the site to staging first and build a redirect map for anything that changes. Forms,
          email, and checkout get tested before the switch, and the old site stays up until the new one is checked.
        </p>
        <p className="text-[#4B5563] leading-relaxed">
          I check hardest for two mistakes: URLs that change without a redirect, and a staging setting that hides the
          site from search engines. Both are easy to prevent and slow to recover from. After the switch I watch Search
          Console and your rankings, so a problem shows up while it is still small.
        </p>
      </section>

      <section className="mb-16" aria-labelledby="types">
        <div className="text-center mb-10">
          <h2 id="types" className="font-display text-2xl md:text-3xl font-bold text-[#0B0C0E] tracking-tight mb-3">
            Migrate WordPress to a new host, <span className="gradient-text">domain, or stack</span>
          </h2>
          <p className="text-sm text-[#4B5563] max-w-xl mx-auto">
            Each kind of move breaks in a different place. Tell me which one you have and I will tell you where the risk is.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {migrationTypes.map((item) => (
            <div
              key={item.title}
              className="scope-entry group"
            >
              <div className="p-3 bg-[#EEF2FF] text-[#3A57FC] rounded-xl w-fit mb-4 group-hover:bg-[#3A57FC] group-hover:text-white transition-colors">
                <item.icon className="w-5 h-5" />
              </div>
              <h3 className="font-display font-semibold text-[#0B0C0E] mb-2">{item.title}</h3>
              <p className="text-sm text-[#4B5563] leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
        <p className="text-sm text-[#4B5563] text-center mt-6 max-w-2xl mx-auto">
          Still choosing the new host? Read{' '}
          <Link href="/blog/how-to-pick-vps-for-wordpress" className={linkClass}>
            how to pick a VPS for WordPress
          </Link>{' '}
          first, because a slow server on the new side defeats the point of moving.
        </p>
      </section>

      <div className="w-full h-px bg-[#E5E7EB] mb-16" />

      <section id="checklist" className="mb-16 max-w-3xl mx-auto scroll-mt-32">
        <h2 className="font-display text-2xl md:text-3xl font-bold text-[#0B0C0E] tracking-tight mb-4">
          How I move a WordPress site without losing SEO
        </h2>
        <p className="text-[#4B5563] leading-relaxed mb-6">
          Every move follows this checklist, whatever the size of the site. The crawl comes first, because I cannot
          redirect a URL I do not know exists. The audit side of it is in my{' '}
          <Link href="/blog/technical-seo-audit-checklist" className={linkClass}>
            technical SEO audit checklist
          </Link>
          .
        </p>
        <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 md:p-7">
          <ul className="space-y-3">
            {checklist.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-[#4B5563]">
                <CheckCircle2 className="w-5 h-5 text-[#3A57FC] shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mb-16 scope-intro" aria-labelledby="nextjs">
        <h2 id="nextjs" className="font-display text-2xl md:text-3xl font-bold text-[#0B0C0E] tracking-tight mb-4">
          WordPress to Next.js migration
        </h2>
        <p className="text-[#4B5563] leading-relaxed mb-4">
          Some moves change the front end. With{' '}
          <Link href="/services/wordpress/headless-development" className={linkClass}>
            headless WordPress
          </Link>
          , your editors keep wp-admin and the pages are served from Next.js. This site runs that way, on Vercel. The
          redirect map and SEO checks above still apply, with a new front end built on top.
        </p>
        <p className="text-[#4B5563] leading-relaxed">
          It is a bigger job than a host move, so read{' '}
          <Link href="/blog/wordpress-vs-nextjs-when-worth-it" className={linkClass}>
            WordPress vs Next.js: when it’s worth it
          </Link>{' '}
          before you commit. If speed is the real complaint, a{' '}
          <Link href="/services/wordpress/optimization" className={linkClass}>
            speed fix on your current site
          </Link>{' '}
          may cost less and get you most of the way.
        </p>
      </section>

      <div className="w-full h-px bg-[#E5E7EB] mb-16" />

      <section className="mb-16" aria-labelledby="fit">
        <div className="text-center mb-10">
          <h2 id="fit" className="font-display text-2xl md:text-3xl font-bold text-[#0B0C0E] tracking-tight mb-3">
            Do you need a <span className="gradient-text">migration service?</span>
          </h2>
          <p className="text-sm text-[#4B5563] max-w-xl mx-auto">
            If a free plugin can move your site safely, I will say so.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 md:p-7">
            <h3 className="font-display font-semibold text-[#0B0C0E] mb-4">Good fit</h3>
            <ul className="space-y-3">
              {goodFit.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-[#4B5563]">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 md:p-7">
            <h3 className="font-display font-semibold text-[#0B0C0E] mb-4">Look elsewhere</h3>
            <ul className="space-y-3">
              {poorFit.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-[#4B5563]">
                  <XCircle className="w-5 h-5 text-[#9CA3AF] shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="mb-16" aria-labelledby="process">
        <div className="text-center mb-10">
          <h2 id="process" className="font-display text-2xl md:text-3xl font-bold text-[#0B0C0E] tracking-tight mb-3">
            How a WordPress migration <span className="gradient-text">runs</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {processSteps.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl border border-[#E5E7EB] bg-[#F8FAFC] hover:border-[#3A57FC] transition-colors p-6 text-center"
            >
              <div className="w-10 h-10 rounded-xl bg-[#EEF2FF] border border-[#DDE4FF] text-[#3A57FC] font-mono font-bold text-sm flex items-center justify-center mx-auto mb-4">
                {String(item.step).padStart(2, '0')}
              </div>
              <h3 className="font-display font-semibold text-[#0B0C0E] mb-1.5">{item.title}</h3>
              <p className="text-sm text-[#4B5563] leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="w-full h-px bg-[#E5E7EB] mb-16" />

      <section className="mb-16" aria-labelledby="topics">
        <div className="text-center mb-10">
          <h2 id="topics" className="font-display text-2xl md:text-3xl font-bold text-[#0B0C0E] tracking-tight mb-3">
            Migration guides <span className="gradient-text">and related services</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {topics.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="block scope-entry group"
            >
              <h3 className="font-display font-semibold text-[#0B0C0E] group-hover:text-[#3A57FC] transition-colors mb-1.5 flex items-center justify-between gap-3">
                {item.title}
                <ArrowRight className="w-4 h-4 text-[#9CA3AF] group-hover:text-[#3A57FC] group-hover:translate-x-0.5 transition-all shrink-0" />
              </h3>
              <p className="text-sm text-[#4B5563] leading-relaxed">{item.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <Faq id="migration-faq" title="WordPress migration FAQ" faqs={faqs} />

      <CtaBand
        title="Planning to move your WordPress site?"
        body="Send me the URL and where it is going. I reply with what could break, what I would check first, and a price for the move. If a free plugin can do it safely, I will tell you."
        primary={{ href: contactHref('wordpress'), label: 'Send me the site you want to move' }}
        secondary={{ href: '/services/wordpress', label: 'Other WordPress services' }}
      />
    </>
  )
}
