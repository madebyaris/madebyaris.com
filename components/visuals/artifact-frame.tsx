import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export type VisualLocale = 'en' | 'id'
export const exampleLabel = (l: VisualLocale) => (l === 'id' ? 'Contoh' : 'Example')

export function ArtifactFrame({ title, tone = 'light', locale = 'en', children, className }: {
  title: string; tone?: 'light' | 'dark'; locale?: VisualLocale; children: ReactNode; className?: string
}) {
  const dark = tone === 'dark'
  return (
    <div data-visual aria-hidden="true" className={cn('overflow-hidden rounded-xl border text-left shadow-[0_24px_50px_-24px_rgba(11,12,14,0.45)]',
      dark ? 'border-white/15 bg-[#0B0C0E] text-white' : 'border-[#E5E7EB] bg-white text-[#0B0C0E]', className)}>
      <div className={cn('flex items-center gap-2 border-b px-3.5 py-2.5', dark ? 'border-white/10 bg-white/[0.04]' : 'border-[#E5E7EB] bg-[#F8FAFC]')}>
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-[#FF8800]" /><span className="size-2.5 rounded-full bg-[#FFAC51]" /><span className="size-2.5 rounded-full bg-[#3A57FC]" />
        </span>
        <span className={cn('min-w-0 flex-1 truncate font-mono text-xs font-semibold', dark ? 'text-zinc-200' : 'text-[#374151]')}>{title}</span>
        <span className={cn('shrink-0 rounded-full border px-2 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wide',
          dark ? 'border-white/20 text-[#FFB866]' : 'border-[#FFD9B3] bg-[#FFF3E0] text-[#9A4A00]')}>{exampleLabel(locale)}</span>
      </div>
      <div className="p-4">{children}</div>
    </div>
  )
}

export function Bar({ value, className }: { value: number; className?: string }) {
  return <span className={cn('block h-2 overflow-hidden rounded-full bg-black/10', className)}><span className="block h-full rounded-full" style={{ width: `${Math.min(100, Math.max(0, value))}%` }} /></span>
}
export function Row({ label, value, accent }: { label: string; value?: string; accent?: boolean }) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-black/[0.07] py-2 text-xs last:border-0">
      <span className="min-w-0 truncate font-medium opacity-80">{label}</span>
      {value && <span className={cn('shrink-0 font-mono font-bold', accent ? 'text-[#FF8800]' : 'opacity-90')}>{value}</span>}
    </div>
  )
}
export function Chip({ children, tone = 'cobalt' }: { children: ReactNode; tone?: 'cobalt' | 'orange' | 'dark' }) {
  return <span className={cn('inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-semibold',
    tone === 'orange' ? 'border-[#FFD9B3] bg-[#FFF3E0] text-[#9A4A00]' : tone === 'dark' ? 'border-white/15 bg-white/10 text-white' : 'border-[#DDE4FF] bg-[#EEF2FF] text-[#2944E0]')}>{children}</span>
}
export function Ok() { return <span className="inline-block size-2 shrink-0 rounded-full bg-emerald-500" /> }
