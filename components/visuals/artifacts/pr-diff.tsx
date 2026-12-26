import type { VisualLocale } from '../types'
type P = { locale?: VisualLocale; subject?: string }

export function PrDiffHero({ locale = 'en', subject }: P) {
  const id = locale === 'id'
  const fixing = /code fixing/i.test(subject ?? '')
  const file = fixing ? 'src/lib/pagination.ts' : 'src/server/orders.ts'
  const minus = fixing
    ? 'const data = await fetchAllTheThings()'
    : 'const orders = await db.allOrders()'
  const plus = fixing
    ? 'const page = await fetchPage(cursor)'
    : 'const orders = await ordersSince(lastSync)'
  const review = fixing
    ? id
      ? 'Ini juga memperbaiki batas 100 item di endpoint lama.'
      : 'This also fixes the 100-item cap on the old endpoint.'
    : id
      ? 'Ini juga menghapus query tanpa batas di setiap request.'
      : 'This also removes the unbounded query on every request.'

  return (
    <div data-visual aria-hidden="true">
      <div className="rounded-lg bg-white p-5 ring-1 ring-black/10">
        <p className="font-mono text-[13px] font-bold text-[#374151]">{file}</p>
        <div className="mt-3 space-y-1.5 font-mono text-[13px] leading-relaxed">
          <p className="rounded bg-red-50 px-2.5 py-1.5 text-red-800">
            <span className="mr-2 text-red-300">41</span>
            <span className="mr-2 text-red-400">−</span>
            <span className="line-through">{minus}</span>
          </p>
          <p className="rounded bg-emerald-50 px-2.5 py-1.5 text-emerald-800">
            <span className="mr-2 text-emerald-300">41</span>
            <span className="mr-2 text-emerald-500">+</span>
            {plus}
          </p>
        </div>
        <p className="mt-4 border-t border-[#E5E7EB] pt-3 text-[13px] leading-relaxed text-[#4B5563]">
          <span className="font-semibold text-[#0B0C0E]">Reviewer:</span> {review}
        </p>
        <p className="mt-4 border-t border-[#E5E7EB] pt-3 text-xs text-[#6B7280]">
          {id ? 'Contoh keluaran' : 'Example output'}
        </p>
      </div>
    </div>
  )
}
