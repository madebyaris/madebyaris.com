import { ArtifactFrame, Bar, Chip, Ok, type VisualLocale } from '../artifact-frame'
type P = { locale?: VisualLocale; subject?: string }
export function AgentRunHero({ locale = 'en', subject }: P) {
  const id = locale === 'id'
  return (
    <ArtifactFrame title={subject ?? 'agent-run.ts'} locale={locale}>
      <p className="mb-3 rounded-lg bg-[#F8FAFC] border border-[#E5E7EB] px-3 py-2 text-xs leading-relaxed">
        <span className="font-mono font-bold text-[#2944E0]">{id ? 'Pengguna' : 'User'}:</span> {id ? 'Ringkas 40 tiket, sertakan sumbernya' : 'Summarize 40 tickets, cite your sources'}
      </p>
      <Row label="tool · search_docs" value="0.4s" />
      <Row label="tool · drafts_reply" value="1.1s" />
      <div className="mt-3 flex flex-wrap items-center gap-2"><Ok /><Chip>{id ? 'Jawaban siap, 6 sumber' : 'Answer ready, 6 citations'}</Chip></div>
    </ArtifactFrame>
  )
}
function Row({ label, value }: { label: string; value: string }) {
  return <div className="flex items-center justify-between gap-3 border-b border-black/[0.07] py-2 font-mono text-xs last:border-0"><span className="flex items-center gap-2 font-medium opacity-80"><Ok />{label}</span><span className="font-bold">{value}</span></div>
}
export function AgentRunDetail({ locale = 'en', subject }: P) {
  const id = locale === 'id'
  return (
    <ArtifactFrame title={subject ?? 'eval-gate.ts'} locale={locale} tone="dark">
      <div className="mb-1 flex items-center justify-between text-xs"><span className="font-semibold">{id ? 'Tes eval emas' : 'Golden evals'}</span><span className="font-mono font-bold text-[#FFB866]">48/50 {id ? 'lulus' : 'passed'}</span></div>
      <Bar value={96} className="bg-white/10 [&>span]:bg-emerald-400" />
      <p className="mt-4 mb-1 text-xs font-semibold">{id ? 'Batas biaya per run' : 'Spend cap per run'}</p>
      <Bar value={72} className="bg-white/10 [&>span]:bg-[#FF8800]" />
      <div className="mt-4 flex flex-wrap gap-2"><Chip tone="dark">{id ? 'Berhenti di batas' : 'Stops at the cap'}</Chip><Chip tone="dark">{id ? 'Model cadangan siap' : 'Fallback model ready'}</Chip></div>
    </ArtifactFrame>
  )
}
