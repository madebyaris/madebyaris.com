import { ArtifactFrame, Chip, type VisualLocale } from '../artifact-frame'
type P = { locale?: VisualLocale; subject?: string }
export function SearchResultHero({ locale = 'en', subject }: P) {
  const id = locale === 'id'
  return (
    <ArtifactFrame title={subject ?? 'google.com/search'} locale={locale}>
      <div className="rounded-lg border border-[#E5E7EB] p-3.5">
        <p className="font-mono text-xs opacity-60">example.com › pricing</p>
        <p className="mt-1 font-display text-base font-bold text-[#2944E0] underline-offset-2">Pricing, without the surprises</p>
        <p className="mt-1 text-xs leading-relaxed opacity-75">{id ? 'Harga jelas untuk setiap paket, diperbarui bulan ini.' : 'Clear pricing for every plan, updated this month.'}</p>
      </div>
      <div className="mt-3 flex flex-wrap gap-2"><Chip>{id ? 'Judul jelas' : 'Clear title'}</Chip><Chip>{id ? 'Deskripsi cocok' : 'Matching description'}</Chip><Chip tone="orange">{id ? 'Schema terbaca' : 'Readable schema'}</Chip></div>
    </ArtifactFrame>
  )
}
export function SearchResultDetail({ locale = 'en', subject }: P) {
  return (
    <ArtifactFrame title={subject ?? 'schema.jsonld'} locale={locale}>
      <div className="font-mono text-xs leading-relaxed">
        <p><span className="text-[#2944E0]">&quot;@type&quot;</span>: <span className="text-[#9A4A00]">&quot;Product&quot;</span>,</p>
        <p><span className="text-[#2944E0]">&quot;name&quot;</span>: <span className="text-[#9A4A00]">&quot;Example plan&quot;</span>,</p>
        <p><span className="text-[#2944E0]">&quot;offers&quot;</span>: {'{ "price": "29" }'}</p>
      </div>
      <p className="mt-3 text-xs font-semibold">★ ★ ★ ★ ★ <span className="opacity-70">(rich result)</span></p>
    </ArtifactFrame>
  )
}
