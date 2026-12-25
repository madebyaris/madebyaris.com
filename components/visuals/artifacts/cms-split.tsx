import { ArtifactFrame, Chip, type VisualLocale } from '../artifact-frame'
type P = { locale?: VisualLocale; subject?: string }
export function CmsSplitHero({ locale = 'en', subject }: P) {
  const id = locale === 'id'
  return (
    <ArtifactFrame title={subject ?? 'wp-admin → next.js'} locale={locale}>
      <div className="flex items-stretch gap-3">
        <div className="flex-1 rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] p-3">
          <p className="font-mono text-xs font-bold">WP Admin</p>
          <div className="mt-2 space-y-1.5" aria-hidden="true"><div className="h-2 rounded bg-black/15" style={{ width: '85%' }} /><div className="h-2 rounded bg-black/15" style={{ width: '65%' }} /><div className="h-2 rounded bg-[#FF8800]" style={{ width: '40%' }} /></div>
          <p className="mt-2.5 font-mono text-xs font-bold text-[#9A4A00]">Publish ↑</p>
        </div>
        <div aria-hidden="true" className="flex items-center font-display text-xl font-bold text-[#3A57FC]">→</div>
        <div className="flex-1 rounded-lg border border-[#DDE4FF] bg-white p-3">
          <p className="font-mono text-xs font-bold text-[#2944E0]">example.com</p>
          <div className="mt-2 space-y-1.5" aria-hidden="true"><div className="h-2.5 rounded bg-[#3A57FC]" style={{ width: '70%' }} /><div className="h-2 rounded bg-black/10" style={{ width: '92%' }} /><div className="h-2 rounded bg-black/10" style={{ width: '55%' }} /></div>
        </div>
      </div>
      <div className="mt-3"><Chip>{id ? 'Tim menulis, situs tampil baru' : 'Team writes, site updates'}</Chip></div>
    </ArtifactFrame>
  )
}
export function CmsSplitDetail({ locale = 'en', subject }: P) {
  const id = locale === 'id'
  return (
    <ArtifactFrame title={subject ?? 'publish-event'} locale={locale}>
      {[id ? 'Post diterbitkan di WordPress' : 'Post published in WordPress', id ? 'Webhook memanggil revalidasi' : 'Webhook triggers revalidation', id ? 'Halaman live diperbarui' : 'Live page refreshed'].map((t, i) => (
        <div key={t} className="flex items-center gap-3 border-b border-black/[0.07] py-2.5 text-xs last:border-0"><span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-[#EEF2FF] font-mono font-bold text-[#2944E0]">{i + 1}</span><span className="font-medium">{t}</span></div>
      ))}
    </ArtifactFrame>
  )
}
