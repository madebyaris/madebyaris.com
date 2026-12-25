import { ArtifactFrame, Chip, Ok, type VisualLocale } from '../artifact-frame'
type P = { locale?: VisualLocale; subject?: string }
export function SiteChecklistHero({ locale = 'en', subject }: P) {
  const host = subject ?? 'example.com'
  return (
    <ArtifactFrame title={subject ?? 'redirect-map'} locale={locale}>
      <div className="space-y-2 font-mono text-xs">
        {[['/old-services', '/services'], ['/blog/post-1', '/journal/post-1'], ['/tentang', '/about']].map(([a, b]) => (
          <p key={a} className="flex flex-wrap items-center gap-2 rounded-md bg-[#F8FAFC] border border-[#E5E7EB] px-3 py-2"><span className="opacity-60 line-through">{host}{a}</span><span aria-hidden="true" className="font-bold text-[#3A57FC]">→</span><span className="font-bold">{host}{b}</span></p>
        ))}
      </div>
      <div className="mt-3"><Chip>301</Chip></div>
    </ArtifactFrame>
  )
}
export function SiteChecklistDetail({ locale = 'en', subject }: P) {
  const id = locale === 'id'
  const items = id ? ['Backup lengkap', 'Staging', 'Redirect terpetakan', 'Tes sebelum launch'] : ['Full backup', 'Staging copy', 'Redirects mapped', 'Pre-launch checks']
  return (
    <ArtifactFrame title={subject ?? 'launch-checklist'} locale={locale}>
      {items.map((t) => <div key={t} className="flex items-center gap-2.5 border-b border-black/[0.07] py-2.5 text-xs font-medium last:border-0"><Ok />{t}<span className="ml-auto font-mono font-bold text-emerald-700">{id ? 'siap' : 'ready'}</span></div>)}
    </ArtifactFrame>
  )
}
