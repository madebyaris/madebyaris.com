import { ArtifactFrame, Ok, type VisualLocale } from '../artifact-frame'
type P = { locale?: VisualLocale; subject?: string }
export function DeployPipelineHero({ locale = 'en', subject }: P) {
  const id = locale === 'id'
  const nodes = id ? ['Commit', 'Preview', 'Production'] : ['Commit', 'Preview', 'Production']
  return (
    <ArtifactFrame title={subject ?? 'deploy-pipeline'} locale={locale}>
      <div className="flex items-center gap-2">
        {nodes.map((n, i) => (
          <div key={n} className="flex flex-1 items-center gap-2 last:flex-none">
            <div className="flex flex-col items-center gap-1.5 text-center"><span className="flex size-9 items-center justify-center rounded-full bg-[#3A57FC] text-white"><Ok /></span><span className="font-mono text-xs font-bold">{n}</span></div>
            {i < nodes.length - 1 && <span aria-hidden="true" className="mb-5 h-0.5 flex-1 rounded bg-[#DDE4FF]" />}
          </div>
        ))}
      </div>
      <p className="mt-3 font-mono text-xs opacity-70">git push main → vercel · {id ? 'selesai dalam 42 detik' : 'done in 42s'}</p>
    </ArtifactFrame>
  )
}
export function DeployPipelineDetail({ locale = 'en', subject }: P) {
  const id = locale === 'id'
  return (
    <ArtifactFrame title={subject ?? 'route-cache'} locale={locale}>
      {[['/', id ? 'Statis' : 'Static'], ['/blog', id ? 'ISR · 1 jam' : 'ISR · 1h'], ['/api/search', id ? 'Dinamis' : 'Dynamic']].map(([r, m]) => (
        <div key={r} className="flex items-center justify-between border-b border-black/[0.07] py-2.5 font-mono text-xs last:border-0"><span className="font-bold">{r}</span><span className="rounded bg-[#EEF2FF] px-2 py-0.5 font-semibold text-[#2944E0]">{m}</span></div>
      ))}
    </ArtifactFrame>
  )
}
