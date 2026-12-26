import type { VisualLocale } from '../types'
type P = { locale?: VisualLocale; subject?: string }

export function ApiExchangeHero({ locale = 'en' }: P) {
  const id = locale === 'id'
  return (
    <div data-visual aria-hidden="true">
      <div className="rounded-lg bg-[#0B0C0E] p-5 font-mono text-[13px] leading-relaxed text-zinc-300 ring-1 ring-white/15">
        <p className="font-sans text-[13px] font-semibold text-[#FFB866]">Request</p>
        <p className="mt-2 font-bold text-white">POST /v1/invoices</p>
        <pre className="mt-2 whitespace-pre-wrap break-words text-zinc-400">{`{
  "customer_id": 42,
  "items": [{ "sku": "pro", "qty": 3 }]
}`}</pre>

        <p className="mt-5 font-sans text-[13px] font-semibold text-emerald-300">Response</p>
        <p className="mt-2 font-bold text-emerald-300">201 Created</p>
        <pre className="mt-2 whitespace-pre-wrap break-words text-zinc-400">{`{
  "id": "inv_9f2",
  "total": 29700,
  "status": "open"
}`}</pre>

        <div className="mt-5 border-t border-white/10 pt-4">
          <p className="font-sans text-[13px] font-semibold text-[#FFB866]">Validation</p>
          <p className="mt-2 text-zinc-400">
            {id
              ? 'Untuk qty selain bilangan bulat positif, responsnya 422 dengan bentuk yang sama di semua endpoint:'
              : 'If qty is not a positive integer, the response is 422 in the same shape on every endpoint:'}
          </p>
          <pre className="mt-2 whitespace-pre-wrap break-words text-zinc-400">{`422 {
  "errors": [{
    "field": "items[0].qty",
    "message": "${id ? 'harus bilangan bulat positif' : 'must be a positive integer'}"
  }]
}`}</pre>
        </div>

        <p className="mt-5 border-t border-white/10 pt-3 font-sans text-[13px] text-zinc-400">
          {id ? 'Contoh keluaran' : 'Example output'}
        </p>
      </div>
    </div>
  )
}

