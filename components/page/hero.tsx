import { StackDrawing } from './stack-drawing'
import type { ReactNode } from 'react'

interface PageHeroProps {
  eyebrow?: { icon?: ReactNode; label: string }
  title: ReactNode
  accent?: ReactNode
  children?: ReactNode
  visual?: ReactNode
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
  actions,
  variant = 'card',
  breadcrumb,
  bottomStrip,
}: PageHeroProps) {
  const isRailBreakout = variant === 'card'

  const artwork = visual ?? (actions && eyebrow?.icon && <StackDrawing icon={eyebrow.icon} />)

  return (
    <section
      className={`page-hero-band relative overflow-hidden bg-[#F4F0E7] text-[#1A1814] ${
        isRailBreakout
          ? 'page-hero-breakout w-[100vw] left-1/2 -translate-x-1/2 mb-14 md:mb-16'
          : 'w-full'
      }`}
    >
      <div className="page-hero-inner max-w-[1120px] mx-auto px-5 sm:px-6 lg:px-10 pt-12 sm:pt-16 pb-12 md:pb-16">
        {breadcrumb && <div className="mb-8">{breadcrumb}</div>}
        <div className={artwork ? 'grid items-end gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16' : 'max-w-3xl'}>
          <div className="min-w-0">
            {eyebrow && (
              <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#5C574E]">
                {eyebrow.label}
              </p>
            )}
            <h1 className="font-display text-[clamp(2.25rem,5vw,4.15rem)] text-balance leading-[1.02] font-medium tracking-[-0.035em] [overflow-wrap:anywhere]">
              {title}
              {accent && (
                <>
                  {' '}
                  <span className="text-[#5C574E]">{accent}</span>
                </>
              )}
            </h1>
            {children && (
              <div className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-[#5C574E] [&_a]:text-[#1A1814] [&_a]:underline [&_a]:underline-offset-4 [&_a:hover]:text-[#C2410C]">
                {children}
              </div>
            )}
            {actions && <div className="mt-8 flex flex-wrap items-center gap-3">{actions}</div>}
          </div>
          {artwork && <div className="min-w-0 text-[#1A1814]">{artwork}</div>}
        </div>
      </div>

      {bottomStrip && (
        <div className="relative z-10 border-t border-[#DDD6C8]">
          <div className="max-w-[1120px] mx-auto px-5 sm:px-6 lg:px-10 py-4">
            {bottomStrip}
          </div>
        </div>
      )}
    </section>
  )
}
