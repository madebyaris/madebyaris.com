import { ArtifactFrame, type VisualLocale } from '../artifact-frame'
type P = { locale?: VisualLocale; subject?: string }
export function ApiExchangeHero({ locale = 'en', subject }: P) {
  return (
    <ArtifactFrame title={subject ?? 'POST /v1/invoices'} locale={locale}>
      <div className="grid gap-3 font-mono text-xs sm:grid-cols-2">
        <div className="rounded-lg bg-[#F8FAFC] border border-[#E5E7EB] p-3 leading-relaxed">
          <p className="font-bold text-[#2944E0]">POST /v1/invoices</p>
          <p className="mt-2 opacity-75">{'{ "customer_id": 42,'}</p><p className="opacity-75">{'  "items": [{ "sku": "pro", "qty": 3 }] }'}</p>
        </div>
        <div className="rounded-lg bg-[#0B0C0E] p-3 leading-relaxed text-zinc-200">
          <p className="font-bold text-emerald-400">201 Created</p>
          <p className="mt-2 text-zinc-400">{'{ "id": "inv_9f2", "total": 29700,'}</p><p className="text-zinc-400">{'  "status": "open" }'}</p>
        </div>
      </div>
    </ArtifactFrame>
  )
}
export function ApiExchangeDetail({ locale = 'en', subject }: P) {
  const id = locale === 'id'
  return (
    <ArtifactFrame title={subject ?? '422 validation'} locale={locale}>
      <div className="font-mono text-xs leading-relaxed">
        <p className="font-bold text-[#9A4A00]">422 Unprocessable Content</p>
        <p className="mt-2 rounded-md bg-[#FFF3E0] border border-[#FFD9B3] px-3 py-2">{'errors.items[0].qty — '}{id ? 'harus bilangan bulat positif' : 'must be a positive integer'}</p>
        <p className="mt-2 opacity-70">{id ? 'Response yang sama di semua endpoint.' : 'The same shape on every endpoint.'}</p>
      </div>
    </ArtifactFrame>
  )
}
