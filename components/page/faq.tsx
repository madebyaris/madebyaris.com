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
    <div className="border-t-2 border-[#111830] divide-y divide-[#CED4E0] border-b border-b-[#CED4E0]">
      {faqs.map((faq, index) => (
        <details
          key={faq.question}
          className="group py-5 md:py-6"
        >
          <summary className="cursor-pointer list-none sm:text-lg font-semibold hover:text-[#2944E0] group-open:text-[#2944E0] text-[#0B0C0E] flex items-center justify-between gap-4">
            <span className="flex items-baseline gap-3">
              <span className="font-mono text-xs font-bold text-[#3A57FC]">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span>{faq.question}</span>
            </span>
            <span aria-hidden="true" className="text-[#3A57FC] transition-transform duration-200 group-open:rotate-45 text-xl leading-none shrink-0">
              +
            </span>
          </summary>
          <div className="mt-4 pl-7 max-w-prose text-base text-[#4B5563] leading-relaxed">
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
          <span className="section-index block mb-2">FAQ</span>
          <h2
            id={id}
            className="font-display text-2xl md:text-3xl font-bold text-[#0B0C0E] tracking-tight"
          >
            {title}
          </h2>
          {subtitle && (
            <p className="mt-2 text-sm sm:text-base text-[#4B5563] leading-relaxed">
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
          <span className="section-index block mb-2">FAQ</span>
          <h2
            id={id}
            className="font-display text-2xl sm:text-3xl font-bold text-[#0B0C0E] tracking-tight mb-3"
          >
            {title}
          </h2>
          {subtitle && (
            <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed">
              {subtitle}
            </p>
          )}
        </div>
        <div className="lg:col-span-8">{accordion}</div>
      </div>
    </section>
  )
}
