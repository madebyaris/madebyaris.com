"use client"

import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { useState, useEffect, useRef, useCallback } from "react"
import { cn } from "@/lib/utils"
import { contactHref } from "@/lib/contact-services"
import { Menu, ArrowUpRight } from "lucide-react"
import dynamic from "next/dynamic"
import { HeaderNavDropdown } from "@/components/header-nav-dropdown"
import { normalizePathname } from "@/lib/chrome-routes"
import logoMark from "@/public/images/logo-mark.png"

const MobileMenu = dynamic(() => import("./mobile-menu"), { ssr: false })

interface NavigationItem {
  href: string
  label: string
  children?: NavigationItem[]
  external?: boolean
}

const navigationItems: NavigationItem[] = [
  { href: '/about', label: 'About' },
  { href: '/projects', label: 'Projects' },
  {
    href: '/services',
    label: 'Services',
    children: [
      { href: '/ai-implementation', label: 'AI Engineering' },
      { href: '/services/ai-development/ai-integration', label: 'AI Integration' },
      { href: '/services/ai-development/ai-mvp', label: 'AI MVP' },
      { href: '/product-engineering', label: 'Product Engineering' },
      { href: '/services/vibe-code-friend', label: 'Cursor & AI Workflows' },
      { href: '/services/nextjs-development', label: 'Next.js Development' },
      { href: '/services/ai-search-geo-aeo', label: 'AI Search (GEO & AEO)' },
      { href: '/services/seo', label: 'Technical SEO' },
      { href: '/services/wordpress', label: 'WordPress & Headless' },
    ],
  },
  { href: '/guides/cursor', label: 'Guides' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
]

export function Header() {
  const pathname = normalizePathname(usePathname())
  const [isOpen, setIsOpen] = useState(false)
  const [expandedItems, setExpandedItems] = useState<Record<string, boolean>>({})
  const [mounted, setMounted] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const hoverTimeout = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const openDropdown = useCallback((href: string) => {
    if (hoverTimeout.current) clearTimeout(hoverTimeout.current)
    setActiveDropdown(href)
  }, [])

  const closeDropdown = useCallback(() => {
    if (hoverTimeout.current) clearTimeout(hoverTimeout.current)
    hoverTimeout.current = setTimeout(() => setActiveDropdown(null), 180)
  }, [])

  const closeDropdownImmediate = useCallback(() => {
    if (hoverTimeout.current) clearTimeout(hoverTimeout.current)
    setActiveDropdown(null)
  }, [])

  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true))
    return () => cancelAnimationFrame(id)
  }, [])

  const toggleSubmenu = (href: string) => {
    setExpandedItems((prev) => ({
      ...prev,
      [href]: !prev[href],
    }))
  }

  useEffect(() => {
    if (!isOpen) return
    const previousOverflow = document.body.style.overflow
    const desktop = window.matchMedia('(min-width: 64rem)')
    const closeOnDesktop = () => {
      if (desktop.matches) setIsOpen(false)
    }
    desktop.addEventListener('change', closeOnDesktop)
    document.body.style.overflow = 'hidden'
    return () => {
      desktop.removeEventListener('change', closeOnDesktop)
      document.body.style.overflow = previousOverflow
    }
  }, [isOpen])

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full border-b bg-[#F4F0E7]/95 text-[#1A1814] backdrop-blur-md',
        scrolled ? 'border-[#DDD6C8]' : 'border-transparent'
      )}
    >
      <div className="max-w-[1120px] mx-auto px-5 sm:px-6 lg:px-10 h-16 flex items-center justify-between gap-6">
        <Link href="/" className="shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="relative h-8 w-8 overflow-hidden shrink-0">
              <Image
                src={logoMark}
                alt="MadeByAris astronaut logo"
                fill
                loading="eager"
                fetchPriority="high"
                sizes="32px"
                className="object-contain"
              />
            </div>
            <span className="font-display text-[15px] font-medium tracking-tight text-[#1A1814]">
              madebyaris
            </span>
          </div>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-x-7 text-[13.5px] font-medium text-[#5C574E]"
        >
          {navigationItems.map((item) => {
            const isActive =
              pathname === item.href || pathname.startsWith(item.href + '/')
            return item.children ? (
              <HeaderNavDropdown
                key={item.href}
                href={item.href}
                label={item.label}
                items={item.children}
                pathname={pathname}
                isOpen={activeDropdown === item.href}
                onOpen={() => openDropdown(item.href)}
                onClose={closeDropdown}
                onCloseImmediate={closeDropdownImmediate}
                variant="light"
              />
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'relative py-2 transition-colors duration-150',
                  isActive ? 'text-[#1A1814]' : 'hover:text-[#1A1814]'
                )}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-[1px] h-px bg-[#1A1814]"
                  />
                )}
              </Link>
            )
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-4 shrink-0">
          <Link
            href={contactHref('ai-implementation')}
            className="btn-primary inline-flex items-center gap-1.5 rounded-md py-2 px-4 text-xs font-semibold"
          >
            <span>Start a project</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <button
          className="lg:hidden p-2 rounded-md border border-[#DDD6C8] bg-[#FBF8F2] text-[#1A1814]"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
          aria-expanded={isOpen}
        >
          <Menu className="h-5 w-5" />
        </button>

        {mounted && (
          <MobileMenu
            isOpen={isOpen}
            onClose={() => setIsOpen(false)}
            pathname={pathname}
            navigationItems={navigationItems}
            expandedItems={expandedItems}
            toggleSubmenu={toggleSubmenu}
          />
        )}
      </div>
    </header>
  )
}
