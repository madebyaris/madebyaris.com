import type { VisualLocale } from '../types'
type P = { locale?: VisualLocale; subject?: string }

export function RulesFileHero({ locale = 'en', subject }: P) {
  const id = locale === 'id'
  const ambassador = /ambassador/i.test(subject ?? '')
  const file = ambassador ? '.cursor/rules/reviews.mdc' : '.cursor/rules/project.mdc'
  const lines = ambassador
    ? [
        id ? '# Aturan review' : '# Review rules',
        id
          ? '- Sebutkan file dan baris untuk setiap temuan'
          : '- Cite the file and line for every finding',
        id ? '- Jangan gabungkan perubahan tanpa tes' : '- No merge without a test',
      ]
    : [
        id ? '# Aturan untuk repo ini' : '# Rules for this repo',
        id ? '- Selalu jalankan tes sebelum commit' : '- Always run tests before commit',
        id ? '- Tidak ada secret di kode' : '- No secrets in code',
      ]

  return (
    <div data-visual aria-hidden="true">
      <div className="rounded-lg bg-white p-5 ring-1 ring-black/10">
        <p className="font-mono text-[13px] font-bold text-[#374151]">{file}</p>
        <div className="mt-3 space-y-1.5 font-mono text-[13px] leading-relaxed text-[#4B5563]">
          <p className="text-[#2944E0]">---</p>
          {lines.map((line, i) => (
            <p key={line} className={i === 0 ? 'font-bold text-[#0B0C0E]' : ''}>
              {line}
            </p>
          ))}
        </div>
        <p className="mt-4 border-t border-[#E5E7EB] pt-3 text-xs text-[#6B7280]">
          {id ? 'Contoh keluaran' : 'Example output'}
        </p>
      </div>
    </div>
  )
}
