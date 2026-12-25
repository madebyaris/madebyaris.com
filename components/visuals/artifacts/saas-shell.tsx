import { ArtifactFrame, Chip, type VisualLocale } from '../artifact-frame'
type P = { locale?: VisualLocale; subject?: string }
const bars = [38, 55, 42, 68, 50, 80, 64]
export function SaasShellHero({ locale = 'en', subject }: P) {
  const id = locale === 'id'
  return (
    <ArtifactFrame title={subject ?? 'app-dashboard'} locale={locale}>
      <div className="flex gap-3">
        <div className="hidden w-16 shrink-0 space-y-2 sm:block" aria-hidden="true">
          <div className="h-6 rounded-md bg-[#3A57FC]" /><div className="h-2.5 rounded bg-black/10" /><div className="h-2.5 rounded bg-black/10" /><div className="h-2.5 rounded bg-black/10" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="font-display text-sm font-bold">{id ? 'Ringkasan minggu ini' : 'This week at a glance'}</p>
          <div className="mt-3 flex h-20 items-end gap-1.5" aria-hidden="true">
            {bars.map((h, i) => <span key={i} className={i === 5 ? 'flex-1 rounded-t bg-[#FF8800]' : 'flex-1 rounded-t bg-[#3A57FC]'} style={{ height: `${h}%` }} />)}
          </div>
          <div className="mt-3 flex flex-wrap gap-2"><Chip>{id ? 'Paket Tim' : 'Team plan'}</Chip><Chip tone="orange">3 {id ? 'kursi' : 'seats'}</Chip></div>
        </div>
      </div>
    </ArtifactFrame>
  )
}
export function SaasShellDetail({ locale = 'en', subject }: P) {
  const id = locale === 'id'
  return (
    <ArtifactFrame title={subject ?? 'tenants-billing'} locale={locale}>
      {[['acme.com', id ? 'Aktif · 12 kursi' : 'Active · 12 seats'], ['studio.id', id ? 'Coba · berakhir Jumat' : 'Trial · ends Friday'], ['shop.co', id ? 'Aktif · 4 kursi' : 'Active · 4 seats']].map(([n, s]) => (
        <div key={n} className="flex items-center justify-between border-b border-black/[0.07] py-2.5 text-xs last:border-0"><span className="font-mono font-bold">{n}</span><span className="opacity-75">{s}</span></div>
      ))}
      <p className="mt-3 font-mono text-xs opacity-70">webhook · invoice.paid → {id ? 'akses diperbarui' : 'entitlements refreshed'}</p>
    </ArtifactFrame>
  )
}
