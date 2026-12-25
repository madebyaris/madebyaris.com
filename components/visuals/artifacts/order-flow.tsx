import { ArtifactFrame, Chip, Ok, type VisualLocale } from '../artifact-frame'
type P = { locale?: VisualLocale; subject?: string }
export function OrderFlowHero({ locale = 'en', subject }: P) {
  const id = locale === 'id'
  return (
    <ArtifactFrame title={subject ?? 'checkout'} locale={locale}>
      <div className="flex gap-3">
        <div className="w-24 shrink-0 rounded-lg bg-[#EEF2FF] p-3 text-center" aria-hidden="true"><div className="mx-auto size-10 rounded-lg bg-[#3A57FC]" /><div className="mx-auto mt-2 h-2 w-3/4 rounded bg-black/15" /><div className="mx-auto mt-1.5 h-2 w-1/2 rounded bg-black/15" /></div>
        <div className="min-w-0 flex-1 space-y-2 font-mono text-xs">
          <p className="opacity-70">email ········</p><p className="opacity-70">address ······</p>
          <p className="inline-block rounded-md bg-[#FF8800] px-3 py-1.5 font-bold text-white">{id ? 'Bayar Rp149.000' : 'Pay $29.00'}</p>
        </div>
      </div>
      <div className="mt-3"><Chip tone="orange">{id ? 'Checkout tanpa plugin tambahan' : 'Checkout, no extra plugins'}</Chip></div>
    </ArtifactFrame>
  )
}
export function OrderFlowDetail({ locale = 'en', subject }: P) {
  const id = locale === 'id'
  const rows = id ? ['Pesanan dibuat', 'Pembayaran terkonfirmasi', 'Stok tersinkron'] : ['Order created', 'Payment confirmed', 'Stock synced']
  return (
    <ArtifactFrame title={subject ?? 'order-events'} locale={locale}>
      {rows.map((t, i) => <div key={t} className="flex items-center gap-2.5 border-b border-black/[0.07] py-2.5 text-xs font-medium last:border-0"><Ok />{t}<span className="ml-auto font-mono opacity-50">0{i + 1}</span></div>)}
    </ArtifactFrame>
  )
}
