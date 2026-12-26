import Link from 'next/link'
import Image from 'next/image'
import { contactHref } from '@/lib/contact-services'
import { ArrowUpRight } from 'lucide-react'
import logoMark from '@/public/images/logo-mark.png'

const navigationLinks = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Projects', href: '/projects' },
  { name: 'Services', href: '/services' },
  { name: 'Guides', href: '/guides/cursor' },
  { name: 'Blog', href: '/blog' },
  { name: 'Contact', href: '/contact' },
]

const serviceLinks = [
  { name: 'AI Engineering', href: '/ai-implementation' },
  { name: 'AI Integration', href: '/services/ai-development/ai-integration' },
  { name: 'AI MVP Development', href: '/services/ai-development/ai-mvp' },
  { name: 'Product Engineering', href: '/product-engineering' },
  { name: 'Cursor & AI Workflows', href: '/services/vibe-code-friend' },
  { name: 'Next.js Development', href: '/services/nextjs-development' },
  { name: 'SaaS Development', href: '/services/saas-development' },
  { name: 'AI Search (GEO & AEO)', href: '/services/ai-search-geo-aeo' },
  { name: 'Technical SEO', href: '/services/seo' },
  { name: 'WordPress & Headless', href: '/services/wordpress' },
  { name: 'Jasa Implementasi AI', href: '/jasa-implementasi-ai' },
  { name: 'Jasa Pengembangan Produk', href: '/jasa-pengembangan-produk' },
]

const socialLinks = [
  { name: 'GitHub', href: 'https://github.com/madebyaris' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/arissetia/' },
  { name: 'Upwork', href: 'https://www.upwork.com/freelancers/~0117c4a4c888d9e9fe' },
  { name: 'RankMySEO', href: 'https://rankmyseo.com' },
]

const legalLinks = [
  { name: 'Privacy Policy', href: '/privacy-policy' },
  { name: 'Terms of Service', href: '/terms-of-service' },
  { name: 'llms.txt', href: '/llms.txt' },
  { name: 'Sitemap', href: '/sitemap.xml' },
]

const headingClass = 'text-sm font-semibold text-white mb-3'
const linkClass = 'text-sm text-zinc-300 hover:text-white transition-colors w-fit'

export function Footer() {
  return (
    <footer className="relative w-full overflow-hidden bg-[#07080C] text-white">
      <div className="relative z-10 mx-auto max-w-[1200px] px-5 py-16 sm:px-6 md:py-20 lg:px-10">
        {/* Closing row */}
        <div className="mb-12 flex flex-col items-start gap-5 border-b border-white/10 pb-12">
          <h2 className="font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Tell me what you are building.
          </h2>
          <p className="text-base text-zinc-400">I reply within 24 hours.</p>
          <Link
            href={contactHref('ai-implementation')}
            className="inline-flex h-11 items-center gap-2 rounded-md bg-[#FFAC51] px-6 text-sm font-semibold whitespace-nowrap text-[#0B0C0E] transition-colors hover:bg-[#FFC689] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <span>Send me your project</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Brand + link columns */}
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 pb-12 lg:grid-cols-12">
          <div className="col-span-2 flex flex-col gap-4 lg:col-span-4">
            <div className="flex items-center gap-4">
              <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-white ring-1 ring-white/25 md:h-14 md:w-14">
                <Image
                  src={logoMark}
                  alt="MadeByAris astronaut logo"
                  fill
                  sizes="56px"
                  className="object-contain p-1"
                />
              </div>
              <div>
                <p className="font-display text-2xl font-bold tracking-tighter text-white sm:text-3xl">
                  madebyaris
                </p>
                <p className="mt-1 text-xs text-zinc-400">
                  Production AI · Full-Stack · GEO &amp; SEO
                </p>
              </div>
            </div>
            <p className="max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
              Owned and led by Aris Setiawan, partnering with European, UK, Singaporean, and
              Indonesian teams on custom AI agents, full-stack products, and AI search engineering.
            </p>
            <p className="text-sm text-zinc-400">Founder-led. Based in Sidoarjo, Indonesia (UTC+7).</p>
          </div>

          <nav aria-label="Footer" className="flex flex-col gap-2.5 lg:col-span-2">
            <h3 className={headingClass}>Navigation</h3>
            {navigationLinks.map((link) => (
              <Link key={link.name} href={link.href} className={linkClass}>
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="flex flex-col gap-2.5 lg:col-span-4">
            <h3 className={headingClass}>Services</h3>
            <div className="grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
              {serviceLinks.map((link) => (
                <Link key={link.name} href={link.href} className={linkClass}>
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-2.5 lg:col-span-2">
            <h3 className={headingClass}>Profiles</h3>
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex w-fit items-center gap-1.5 text-sm text-zinc-300 transition-colors hover:text-white"
              >
                <span>{link.name}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FFAC51]" />
              </a>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-xs text-zinc-400">
            &copy; {new Date().getFullYear()} MadeByAris · Aris Setiawan · Sidoarjo, Indonesia
          </p>
          <nav
            className="flex flex-wrap items-center gap-6"
            aria-label="Footer legal and machine-readable links"
          >
            {legalLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-xs text-zinc-400 transition-colors hover:text-white"
              >
                {link.name}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  )
}
