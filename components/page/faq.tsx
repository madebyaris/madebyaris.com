import type { ReactNode } from 'react'

interface FaqProps {
  id: string
  title: string
  faqs: ReadonlyArray<{ question: string; answer: ReactNode }>
  className?: string
  layout?: 'stacked' | 'split'
  subtitle?: string
}

export function Faq({
  id,
  title,
  faqs,
  className = 'mb-16',
  layout = 'split',
  subtitle,
}: FaqProps) {
  const accordion = (
    <div className="border-t border-[#0B0C0E] divide-y divide-[#E5E7EB] border-b border-[#E5E7EB]">
      {faqs.map((faq, index) => (
        <details
          key={faq.question}
          className="faq-item py-5 md:py-6"
        >
          <summary className="cursor-pointer list-none text-base sm:text-lg font-medium hover:text-[#3A57FC] text-[#0B0C0E] flex items-center justify-between gap-4">
            <span className="flex items-baseline gap-3">
              <span className="font-mono text-xs text-[#525660] tabular-nums">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span>{faq.question}</span>
            </span>
            <span aria-hidden="true" className="faq-toggle text-[#0B0C0E] text-xl leading-none shrink-0 transition-transform duration-200">
              +
            </span>
          </summary>
          <div className="mt-4 pl-7 max-w-prose text-base text-[#525660] leading-relaxed">
            {faq.answer}
          </div>
        </details>
      ))}
    </div>
  )

  if (layout === 'stacked') {
    return (
      <section className={`${className} max-w-3xl mx-auto`} aria-labelledby={id}>
        <div className="mb-8">
          <h2
            id={id}
            className="font-display text-2xl md:text-3xl font-medium text-[#0B0C0E] tracking-[-0.03em]"
          >
            {title}
          </h2>
          {subtitle && (
            <p className="mt-2 text-sm sm:text-base text-[#525660] leading-relaxed">
              {subtitle}
            </p>
          )}
        </div>
        {accordion}
      </section>
    )
  }

  return (
    <section className={className} aria-labelledby={id}>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-4 lg:sticky lg:top-24">
          <h2
            id={id}
            className="font-display text-2xl sm:text-3xl font-medium text-[#0B0C0E] tracking-[-0.03em] mb-3"
          >
            {title}
          </h2>
          {subtitle && (
            <p className="text-sm sm:text-base text-[#525660] leading-relaxed">
              {subtitle}
            </p>
          )}
        </div>
        <div className="lg:col-span-8">{accordion}</div>
      </div>
    </section>
  )
}
