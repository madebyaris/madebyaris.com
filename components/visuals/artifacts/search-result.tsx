import type { VisualLocale } from '../types'
type P = { locale?: VisualLocale; subject?: string }

export function SearchResultHero({ locale = 'en' }: P) {
  const id = locale === 'id'
  return (
    <div data-visual aria-hidden="true">
      <div className="rounded-lg bg-white p-5 ring-1 ring-black/10">
        <p className="font-mono text-[13px] text-[#6B7280]">example.com › pricing</p>
        <p className="mt-1.5 font-mono text-xl font-bold text-[#2944E0]">
          {id ? 'Jasa SEO teknis dan riset keyword' : 'Technical SEO services, fixed in code'}
        </p>
        <p className="mt-1.5 text-sm leading-relaxed text-[#4B5563]">
          {id
            ? 'Audit teknis, riset keyword, dan perbaikan langsung di kode untuk bisnis Indonesia.'
            : 'Technical SEO audit, keyword research, and fixes shipped directly in your codebase.'}
        </p>
        <p className="mt-4 border-t border-[#E5E7EB] pt-3 text-xs text-[#6B7280]">
          {id ? 'Contoh keluaran' : 'Example output'}
        </p>
      </div>
    </div>
  )
}
