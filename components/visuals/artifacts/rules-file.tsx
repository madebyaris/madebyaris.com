import { ArtifactFrame, Chip, type VisualLocale } from '../artifact-frame'
type P = { locale?: VisualLocale; subject?: string }
export function RulesFileHero({ locale = 'en', subject }: P) {
  const id = locale === 'id'
  return (
    <ArtifactFrame title={subject ?? '.cursor/rules/project.mdc'} locale={locale}>
      <div className="flex gap-3 font-mono text-xs leading-relaxed">
        <div className="hidden w-28 shrink-0 space-y-1.5 sm:block" aria-hidden="true">
          <p className="font-bold">.cursor/rules</p><p className="rounded bg-[#EEF2FF] px-2 py-1 font-bold text-[#2944E0]">project.mdc</p><p className="px-2 opacity-60">reviews.mdc</p><p className="px-2 opacity-60">git.mdc</p>
        </div>
        <div className="min-w-0 flex-1 space-y-1.5">
          <p><span className="text-[#2944E0]">---</span></p>
          <p className="opacity-80">{id ? '# Aturan untuk repo ini' : '# Rules for this repo'}</p>
          <p className="opacity-80">- {id ? 'Selalu jalankan tes sebelum commit' : 'Always run tests before commit'}</p>
          <p className="opacity-80">- {id ? 'Tidak ada secret di kode' : 'No secrets in code'}</p>
        </div>
      </div>
      <div className="mt-3"><Chip>{id ? 'Aturan yang sama untuk semua editor AI' : 'Same rules for every AI editor'}</Chip></div>
    </ArtifactFrame>
  )
}
export function RulesFileDetail({ locale = 'en', subject }: P) {
  const id = locale === 'id'
  const steps = id ? ['Prompt', 'Rencana', 'Diff', 'Review', 'Gabung'] : ['Prompt', 'Plan', 'Diff', 'Review', 'Merge']
  return (
    <ArtifactFrame title={subject ?? 'cursor-workflow'} locale={locale}>
      <ol className="space-y-2">
        {steps.map((s, i) => (
          <li key={s} className="flex items-center gap-3 text-xs"><span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-[#3A57FC] font-mono font-bold text-white">{i + 1}</span><span className="font-semibold">{s}</span>{i < steps.length - 1 && <span aria-hidden="true" className="h-px flex-1 bg-[#DDE4FF]" />}</li>
        ))}
      </ol>
    </ArtifactFrame>
  )
}
