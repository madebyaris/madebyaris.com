import { HeroArtifact } from '@/components/visuals/hero-artifact'
import type { ReactNode } from 'react'

interface PageHeroProps {
  eyebrow?: { icon?: ReactNode; label: string }
  title: ReactNode
  accent?: ReactNode
  children?: ReactNode
  visual?: ReactNode
  artworkClassName?: string
  actions?: ReactNode
  variant?: 'card' | 'cobalt' | 'obsidian'
  breadcrumb?: ReactNode
  bottomStrip?: ReactNode
}

export function PageHero({
  eyebrow,
  title,
  accent,
  children,
  visual,
  artworkClassName,
  actions,
  variant = 'card',
  breadcrumb,
  bottomStrip,
}: PageHeroProps) {
  const isObsidian = variant === 'obsidian'
  // Long titles beside artwork would run to five lines at the full size.
  const titleLength = [title, accent].reduce<number>((n, part) => n + (typeof part === 'string' ? part.length : 0), 0)
  const titleSize = titleLength > 44 ? 'text-[clamp(1.875rem,3.7vw,3.1rem)]' : 'text-[clamp(2.125rem,4.6vw,3.8rem)]'
  const isRailBreakout = variant === 'card'

  const artwork = visual ?? (actions && eyebrow?.icon && (<HeroArtifact label={eyebrow.label} title={typeof title === 'string' ? title : undefined} icon={eyebrow.icon} />))

  return (
    <section
      className={`page-hero-band relative ${artworkClassName ? 'overflow-visible' : 'overflow-hidden'} text-white ${
        isObsidian ? 'bg-[#07080C]' : 'bg-[#3A57FC]'
      } ${
        isRailBreakout
          ? 'page-hero-breakout w-[100vw] left-1/2 -translate-x-1/2 mb-14 md:mb-16'
          : 'w-full'
      }`}
    >
      <div className="page-hero-inner max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-10 pt-10 sm:pt-14 pb-12 md:pb-18">
        {breadcrumb && <div className="mb-8">{breadcrumb}</div>}
        <div className={artwork ? 'grid items-center gap-8 lg:grid-cols-[1.55fr_1fr] lg:gap-12' : 'max-w-4xl'}>
          <div className="min-w-0">
            {eyebrow && (
              <div className="flex items-center gap-3 mb-5 text-sm font-medium">
                {eyebrow.icon && (!actions || visual) ? (
                  <span aria-hidden="true" className="text-[#FFCA85]">{eyebrow.icon}</span>
                ) : (
                  <span className="w-7 h-0.5 bg-[#FFAC51] shrink-0" />
                )}
                {eyebrow.label}
              </div>
            )}
            <h1 className={`${titleSize} text-balance leading-[1.04] font-bold tracking-[-0.045em] [overflow-wrap:anywhere]`}>
              {title}
              {accent && (
                <>
                  {' '}
                  <span className={isObsidian ? 'text-[#A6BCFF]' : 'text-[#E1E9FF]'}>{accent}</span>
                </>
              )}
            </h1>
            {children && (
              <div className="mt-6 max-w-2xl sm:text-lg leading-relaxed [&_a]:text-white [&_a]:underline [&_a]:underline-offset-4 [&_a:hover]:decoration-orange-300">
                {children}
              </div>
            )}
            {actions && <div className="mt-7 flex flex-wrap items-center gap-3">{actions}</div>}
          </div>
          {artwork && <div className={`min-w-0 ${artworkClassName ?? ''}`}>{artwork}</div>}
        </div>
      </div>

      {bottomStrip && (
        <div
          className={`relative z-10 border-t ${
            isObsidian
              ? 'border-white/10 bg-white/[0.03]'
              : 'border-white/15 bg-[#2944E0]/55'
          }`}
        >
          <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-10 py-4">
            {bottomStrip}
          </div>
        </div>
      )}
    </section>
  )
}
