import { ArtifactFrame, Chip, type VisualLocale } from '../artifact-frame'
type P = { locale?: VisualLocale; subject?: string }
export function QueryPlanHero({ locale = 'en', subject }: P) {
  const id = locale === 'id'
  return (
    <ArtifactFrame title={subject ?? 'EXPLAIN ANALYZE'} locale={locale}>
      <div className="space-y-2 font-mono text-xs">
        <p className="rounded-md border-l-4 border-[#FF8800] bg-[#FFF3E0] px-3 py-2 font-bold">Seq Scan on orders <span className="font-normal opacity-70">(1,284,002 rows)</span></p>
        <p className="px-3 py-1 opacity-80">Filter: status = &apos;paid&apos; AND created_at &gt; now() - interval &apos;30 days&apos;</p>
        <p className="px-3 py-1 font-bold text-[#9A4A00]">{id ? 'Waktu: 1.842 detik' : 'Execution time: 1.842 s'}</p>
      </div>
      <div className="mt-3"><Chip tone="orange">{id ? 'Scan penuh di setiap request' : 'Full scan on every request'}</Chip></div>
    </ArtifactFrame>
  )
}
export function QueryPlanDetail({ locale = 'en', subject }: P) {
  const id = locale === 'id'
  return (
    <ArtifactFrame title={subject ?? 'EXPLAIN ANALYZE · after'} locale={locale}>
      <div className="space-y-2 font-mono text-xs">
        <p className="rounded-md border-l-4 border-emerald-500 bg-emerald-50 px-3 py-2 font-bold">Index Scan using idx_orders_status_paid</p>
        <p className="px-3 py-1 opacity-80">Rows: 214 · {id ? 'perkiraan akurat' : 'estimate matched'}</p>
        <p className="px-3 py-1 font-bold text-emerald-700">{id ? 'Waktu: 6 ms' : 'Execution time: 6 ms'}</p>
      </div>
      <div className="mt-3"><Chip>{id ? 'Index sesuai pola query' : 'Index matched to the query shape'}</Chip></div>
    </ArtifactFrame>
  )
}
