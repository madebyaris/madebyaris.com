import { ArtifactFrame, Chip, type VisualLocale } from '../artifact-frame'
type P = { locale?: VisualLocale; subject?: string }
export function RenderProfileHero({ locale = 'en', subject }: P) {
  const id = locale === 'id'
  return (
    <ArtifactFrame title={subject ?? 'react profiler'} locale={locale}>
      <div className="space-y-1.5 font-mono text-xs" aria-hidden="true">
        <div className="rounded bg-[#3A57FC] px-2.5 py-1.5 font-bold text-white" style={{ width: '100%' }}>App · 480ms</div>
        <div className="ml-4 rounded bg-[#6278FF] px-2.5 py-1.5 font-bold text-white" style={{ width: '82%' }}>ProductPage · 455ms</div>
        <div className="ml-8 rounded bg-[#FF8800] px-2.5 py-1.5 font-bold text-white" style={{ width: '64%' }}>ProductList · 412ms</div>
        <div className="ml-12 rounded bg-black/10 px-2.5 py-1.5" style={{ width: '30%' }}>Footer · 9ms</div>
      </div>
      <div className="mt-3"><Chip tone="orange">{id ? 'Satu komponen mendominasi render' : 'One component owns the render'}</Chip></div>
    </ArtifactFrame>
  )
}
export function RenderProfileDetail({ locale = 'en', subject }: P) {
  const id = locale === 'id'
  return (
    <ArtifactFrame title={subject ?? 'react profiler · after'} locale={locale}>
      {[['ProductList', id ? 'memo · 18ms' : 'memo · 18ms'], ['PriceBadge', id ? 'tidak berubah' : 'unchanged'], ['Gallery', id ? 'lazy · di luar layar' : 'lazy · off-screen']].map(([n, s]) => (
        <div key={n} className="flex items-center justify-between border-b border-black/[0.07] py-2.5 font-mono text-xs last:border-0"><span className="font-bold">{n}</span><span className="text-emerald-700">{s}</span></div>
      ))}
    </ArtifactFrame>
  )
}
