import { ArtifactFrame, Chip, Ok, type VisualLocale } from '../artifact-frame'
type P = { locale?: VisualLocale; subject?: string }
export function PrDiffHero({ locale = 'en', subject }: P) {
  const id = locale === 'id'
  return (
    <ArtifactFrame title={subject ?? 'pull request #214'} locale={locale}>
      <div className="space-y-1.5 font-mono text-xs">
        <p className="rounded bg-red-50 border border-red-100 px-2.5 py-1.5 text-red-800 line-through">- const data = await fetchAllTheThings()</p>
        <p className="rounded bg-emerald-50 border border-emerald-100 px-2.5 py-1.5 text-emerald-800">+ const page = await fetchPage(cursor)</p>
      </div>
      <div className="mt-3 rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] px-3 py-2 text-xs leading-relaxed">
        <span className="font-bold">{id ? 'Reviewer:' : 'Reviewer:'}</span> {id ? 'Ini juga memperbaiki batas 100 item di endpoint lama.' : 'This also fixes the 100-item cap on the old endpoint.'}
      </div>
      <div className="mt-3"><Chip>{id ? 'Perubahan kecil, alasan jelas' : 'Small change, clear reason'}</Chip></div>
    </ArtifactFrame>
  )
}
export function PrDiffDetail({ locale = 'en', subject }: P) {
  const id = locale === 'id'
  return (
    <ArtifactFrame title={subject ?? 'checks'} locale={locale}>
      {[id ? 'Tes unit' : 'Unit tests', 'Typecheck', 'Lint', id ? 'Tes eval AI' : 'AI eval suite'].map((c) => (
        <div key={c} className="flex items-center gap-2.5 border-b border-black/[0.07] py-2.5 text-xs font-medium last:border-0"><Ok />{c}<span className="ml-auto font-mono font-bold text-emerald-700">{id ? 'lulus' : 'passed'}</span></div>
      ))}
    </ArtifactFrame>
  )
}
