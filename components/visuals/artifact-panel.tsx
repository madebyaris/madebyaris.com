import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export function ArtifactPanel({ tone = 'cobalt', children, className }: {
  tone?: 'cobalt' | 'amber' | 'midnight'; children: ReactNode; className?: string
}) {
  return (
    <div className={cn('relative', className)}>
      <div aria-hidden="true" className={cn('absolute inset-x-0 top-10 bottom-0 rounded-2xl',
        tone === 'cobalt' && 'bg-[#EEF2FF]', tone === 'amber' && 'bg-[#FFF3E0]', tone === 'midnight' && 'bg-[#111830]')} />
      <div className="relative px-3 pb-5 pt-0 sm:px-6">{children}</div>
    </div>
  )
}
