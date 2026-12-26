import type { VisualLocale } from '../types'
type P = { locale?: VisualLocale; subject?: string }

export function DeployPipelineHero({ locale = 'en' }: P) {
  const id = locale === 'id'
  return (
    <div data-visual aria-hidden="true">
      <div className="rounded-lg bg-[#0B0C0E] p-5 font-mono text-[13px] leading-relaxed text-zinc-300 ring-1 ring-white/15">
        <p>
          <span className="text-zinc-500">$</span> git push main → vercel
        </p>
        <p className="mt-2">
          <span className="text-emerald-300">✓</span>{' '}
          {id ? 'Preview siap · 38 detik' : 'Preview ready · 38s'}
        </p>
        <p className="mt-2">
          <span className="text-emerald-300">✓</span>{' '}
          {id ? 'Production live · 42 detik' : 'Production live · 42s'}
        </p>
        <p className="mt-5 border-t border-white/10 pt-3 font-sans text-xs text-zinc-500">
          {id ? 'Contoh keluaran' : 'Example output'}
        </p>
      </div>
    </div>
  )
}
