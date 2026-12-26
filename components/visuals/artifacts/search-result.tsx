import type { VisualLocale } from '../types'
type P = { locale?: VisualLocale; subject?: string }

export function SearchResultHero({ locale = 'en' }: P) {
  const id = locale === 'id'
  return (
    <div data-visual aria-hidden="true">
      <div className="rounded-lg bg-white p-5 ring-1 ring-black/10">
        <p className="font-mono text-[13px] text-[#6B7280]">example.com › pricing</p>
        <p className="mt-1.5 font-display text-xl font-bold text-[#2944E0]">
          Pricing, without the surprises
        </p>
        <p className="mt-1.5 text-sm leading-relaxed text-[#4B5563]">
          {id
            ? 'Harga jelas untuk setiap paket, diperbarui bulan ini.'
            : 'Clear pricing for every plan, updated this month.'}
        </p>
        <p className="mt-4 border-t border-[#E5E7EB] pt-3 text-xs text-[#6B7280]">
          {id ? 'Contoh keluaran' : 'Example output'}
        </p>
      </div>
    </div>
  )
}
