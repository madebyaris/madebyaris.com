import Link from 'next/link'
import Image from 'next/image'
import { contactHref } from '@/lib/contact-services'
import { ArrowUpRight } from 'lucide-react'
import { LiveClock } from './live-clock'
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

export function Footer() {
  return (
    <footer className="relative w-full bg-[#0B0C0E] text-[#FFFFFF] overflow-hidden">
      <div className="relative z-10 max-w-[1120px] mx-auto px-5 sm:px-6 lg:px-10 py-16 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 mb-12 border-b border-white/10 items-start">
          <div className="lg:col-span-7 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="relative h-9 w-9 overflow-hidden shrink-0">
                <Image
                  src={logoMark}
                  alt="MadeByAris astronaut logo"
                  fill
                  sizes="36px"
                  className="object-contain"
                />
              </div>
              <p className="font-display text-2xl font-medium tracking-tight">madebyaris</p>
            </div>
            <p className="text-sm sm:text-base text-[#CBD5E1] max-w-xl leading-relaxed">
              Owned and led by Aris Setiawan, partnering with European, UK, Singaporean, and Indonesian teams on custom AI agents, full-stack products, and AI search engineering.
            </p>
          </div>

          <div className="lg:col-span-5 lg:justify-self-end w-full lg:max-w-sm">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#CBD5E1] mb-2">
              Studio local time · WIB (UTC+7)
            </p>
            <LiveClock className="text-2xl sm:text-3xl text-[#FFFFFF]" />
            <p className="mt-3 text-sm text-[#CBD5E1]">Available for new builds. Reply within 24 hours.</p>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-12 gap-x-8 gap-y-10 pb-12">
          <div className="lg:col-span-2 flex flex-col gap-2.5">
            <h2 className="font-mono text-[11px] font-medium text-[#CBD5E1] uppercase tracking-[0.16em] mb-1">
              Pages
            </h2>
            {navigationLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm text-[#E8E1D4] hover:text-white transition-colors w-fit"
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="lg:col-span-4 flex flex-col gap-2.5">
            <h2 className="font-mono text-[11px] font-medium text-[#CBD5E1] uppercase tracking-[0.16em] mb-1">
              Services
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
              {serviceLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-sm text-[#E8E1D4] hover:text-white transition-colors w-fit"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2 flex flex-col gap-2.5">
            <h2 className="font-mono text-[11px] font-medium text-[#CBD5E1] uppercase tracking-[0.16em] mb-1">
              Profiles
            </h2>
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-[#E8E1D4] hover:text-white transition-colors inline-flex items-center gap-1.5 w-fit"
              >
                <span>{link.name}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#CBD5E1]" />
              </a>
            ))}
          </div>

          <div className="col-span-2 lg:col-span-4">
            <h2 className="font-mono text-[11px] font-medium text-[#CBD5E1] uppercase tracking-[0.16em] mb-3">
              Start a conversation
            </h2>
            <p className="text-sm text-[#E8E1D4] leading-relaxed mb-5">
              Send a URL, a stalled AI pilot, or your team setup. Aris reads every message directly and replies within 24 hours.
            </p>
            <Link
              href={contactHref('ai-implementation')}
              className="btn-primary inline-flex items-center justify-center gap-2 rounded-md px-5 py-2.5 text-sm font-semibold"
            >
              <span>Book a scoping call</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="font-mono text-xs text-[#CBD5E1]">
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
                className="font-mono text-xs text-[#CBD5E1] hover:text-white transition-colors"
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
