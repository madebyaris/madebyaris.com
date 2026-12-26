import type { VisualLocale } from '../types'
type P = { locale?: VisualLocale; subject?: string }

export function BuildLogHero({ locale = 'en' }: P) {
  const id = locale === 'id'
  return (
    <div data-visual aria-hidden="true">
      <div className="rounded-lg bg-[#0B0C0E] p-5 font-mono text-[13px] leading-relaxed text-zinc-300 ring-1 ring-white/15">
        <p>
          <span className="text-zinc-400">$</span> npm run build{' '}
          <span className="text-zinc-400">· {id ? 'pengaturan lama' : 'old setup'}</span>
        </p>
        <p className="mt-2 text-[#FFB866]">✗ {id ? 'gagal setelah' : 'failed after'} 3m 12s</p>
        <p className="mt-4">
          <span className="text-zinc-400">$</span> vite build
        </p>
        <p className="mt-2 text-emerald-300">✓ {id ? 'selesai dalam' : 'built in'} 9.4s</p>
        <p className="mt-2 text-zinc-400">dist/assets/index-*.js · 248 kB</p>
        <p className="mt-5 border-t border-white/10 pt-3 font-sans text-xs text-zinc-400">
          {id ? 'Contoh keluaran' : 'Example output'}
        </p>
      </div>
    </div>
  )
}
