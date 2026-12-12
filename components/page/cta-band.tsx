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
    <section className={`grid items-center gap-7 rounded-lg bg-[#121A36] text-white px-6 py-10 md:p-14 lg:grid-cols-[1fr_auto] lg:gap-16 ${className}`}>
      <div>
        <p className="text-sm font-semibold text-[#FFBC72] mb-4">{badge}</p>
        <h2 className="text-3xl md:text-4xl font-bold leading-tight tracking-tight text-balance">{title}</h2>
        <p className="mt-4 max-w-xl leading-relaxed text-[#DEE4FC]">{body}</p>
      </div>
      <div className="flex min-w-0 flex-col items-start gap-5 lg:max-w-xs [overflow-wrap:anywhere]">
        <Link href={primary.href} className="inline-flex max-w-full items-center gap-3 rounded-md px-5 py-3.5 bg-[#FF9B38] hover:bg-[#FFBB76] text-[#111830] font-bold">
          {primary.label}
          <ArrowUpRight aria-hidden="true" className="size-5 shrink-0" />
        </Link>
        {secondary && (
          <Link href={secondary.href} className="inline-flex max-w-full items-center gap-2 text-sm font-semibold hover:underline underline-offset-4">
            {secondary.label}
            <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
          </Link>
        )}
      </div>
    </section>
  )
}
