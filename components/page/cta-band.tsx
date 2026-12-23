import Link from 'next/link'
import { ArrowUpRight, ArrowRight } from 'lucide-react'

interface CtaLink {
  href: string
  label: string
}

interface CtaBandProps {
  title: string
  body: string
  primary: CtaLink
  secondary?: CtaLink
  badge?: string
  className?: string
}

export function CtaBand({
  title,
  body,
  primary,
  secondary,
  badge = 'Direct founder inquiry · 24h reply',
  className = 'mb-8',
}: CtaBandProps) {
  return (
    <section className={`grid items-end gap-8 border-t border-[#1A1814] pt-10 md:pt-14 lg:grid-cols-[1fr_auto] lg:gap-16 ${className}`}>
      <div>
        <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.16em] text-[#5C574E]">{badge}</p>
        <h2 className="font-display text-3xl md:text-4xl font-medium leading-tight tracking-[-0.03em] text-balance text-[#1A1814]">{title}</h2>
        <p className="mt-4 max-w-xl leading-relaxed text-[#5C574E]">{body}</p>
      </div>
      <div className="flex min-w-0 flex-col items-start gap-4 lg:max-w-xs [overflow-wrap:anywhere]">
        <Link href={primary.href} className="btn-primary inline-flex max-w-full items-center gap-3 rounded-md px-5 py-3.5 text-sm font-semibold">
          {primary.label}
          <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
        </Link>
        {secondary && (
          <Link href={secondary.href} className="inline-flex max-w-full items-center gap-2 text-sm font-medium text-[#1A1814] underline-offset-4 hover:underline">
            {secondary.label}
            <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
          </Link>
        )}
      </div>
    </section>
  )
}
