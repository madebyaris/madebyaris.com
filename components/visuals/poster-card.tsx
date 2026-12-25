import Link from 'next/link'
import type { ReactNode } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { cn } from '@/lib/utils'

export function PosterCard({ href, service, headline, className, children }: {
  href: string; service: string; headline: ReactNode; className?: string; children: ReactNode
}) {
  return (
    <Link href={href} data-visual
      className={cn('poster-card group relative flex aspect-[4/5] flex-col overflow-hidden rounded-2xl p-6 shadow-[0_24px_50px_-28px_rgba(11,12,14,0.5)] transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FF8800] focus-visible:ring-offset-2', className)}>
      <span className="font-mono text-xs font-bold uppercase tracking-[0.14em] opacity-80">{service}</span>
      <span className="mt-2.5 flex items-start justify-between gap-3">
        <span className="font-display text-2xl font-bold leading-[1.12] tracking-tight sm:text-[1.65rem]">{headline}</span>
        <span aria-hidden="true" className="mt-1 inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-current transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
          <ArrowUpRight className="size-4" />
        </span>
      </span>
      <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 top-[46%] block">{children}</span>
    </Link>
  )
}
