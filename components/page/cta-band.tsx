import Link from 'next/link'
import Image from 'next/image'
import { ArrowUpRight, ArrowRight } from 'lucide-react'
import kawungArt from '@/public/halftone/kawung.webp'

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
  badge = 'I reply within 24 hours',
  className = 'mb-8',
}: CtaBandProps) {
  return (
    <section className={`relative grid items-center gap-7 overflow-hidden rounded-lg bg-[#121A36] text-white px-6 py-10 md:p-14 lg:grid-cols-[1fr_auto] lg:gap-16 ${className}`}>
      <div
        aria-hidden="true"
        data-visual
        className="pointer-events-none absolute top-1/2 -right-16 hidden h-[430px] w-[430px] -translate-y-1/2 opacity-70 lg:block"
      >
        <Image src={kawungArt} alt="" width={1200} height={1200} sizes="430px" className="h-full w-full" />
      </div>
      <div className="relative z-10">
        <p className="text-sm font-semibold text-[#FFBC72] mb-4">{badge}</p>
        <h2 className="text-3xl md:text-4xl font-bold leading-tight tracking-tight text-balance">{title}</h2>
        <p className="mt-4 max-w-xl leading-relaxed text-[#DEE4FC]">{body}</p>
      </div>
      <div className="relative z-10 flex min-w-0 flex-col items-start gap-5 lg:max-w-xs [overflow-wrap:anywhere]">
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
