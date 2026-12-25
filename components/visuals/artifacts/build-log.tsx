import { ArtifactFrame, type VisualLocale } from '../artifact-frame'
type P = { locale?: VisualLocale; subject?: string }
export function BuildLogHero({ locale = 'en', subject }: P) {
  const id = locale === 'id'
  return (
    <ArtifactFrame title={subject ?? 'terminal · npm run build'} locale={locale} tone="dark">
      <div className="space-y-2 font-mono text-xs leading-relaxed">
        <p className="text-zinc-400">$ npm run build <span className="text-zinc-500">· {id ? 'pengaturan lama' : 'old setup'}</span></p>
        <p className="text-[#FFB866]">✗ {id ? 'build selesai dalam' : 'built in'} 3m 12s</p>
        <p className="pt-1 text-zinc-400">$ vite build</p>
        <p className="text-emerald-400">✓ {id ? 'build selesai dalam' : 'built in'} 9.4s</p>
        <p className="text-zinc-400">dist/assets/index-*.js · 248 kB</p>
      </div>
    </ArtifactFrame>
  )
}
export function BuildLogDetail({ locale = 'en', subject }: P) {
  const id = locale === 'id'
  return (
    <ArtifactFrame title={subject ?? 'vite dev server'} locale={locale} tone="dark">
      <div className="space-y-2 font-mono text-xs leading-relaxed">
        <p className="text-zinc-300">src/pages/Pricing.tsx {id ? 'berubah' : 'changed'}</p>
        <p className="text-emerald-400">✓ hmr update · 38ms</p>
        <p className="text-zinc-400">{id ? 'Siap untuk perubahan berikutnya.' : 'Ready for the next change.'}</p>
      </div>
    </ArtifactFrame>
  )
}
