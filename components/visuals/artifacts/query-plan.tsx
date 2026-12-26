import type { VisualLocale } from '../types'
type P = { locale?: VisualLocale; subject?: string }

export function QueryPlanHero({ locale = 'en', subject }: P) {
  const id = locale === 'id'
  const mysql = /mysql/i.test(subject ?? '')

  return (
    <div data-visual aria-hidden="true">
      <div className="rounded-lg bg-white p-5 ring-1 ring-black/10">
        <p className="font-mono text-[13px] font-bold text-[#374151]">EXPLAIN ANALYZE</p>
        {mysql ? (
          <pre className="mt-3 whitespace-pre-wrap break-words font-mono text-[13px] leading-relaxed text-[#1F2937]">{`EXPLAIN SELECT * FROM users
WHERE email = 'budi@contoh.id'

+----+-------------+-------+------+---------------+------+---------+------+-------+------+-------------+
| id | select_type | table | type | possible_keys | key  | key_len | ref  | rows  | Extra       |
+----+-------------+-------+------+---------------+------+---------+------+-------+------+-------------+
|  1 | SIMPLE      | users | ALL  | NULL          | NULL | NULL    | NULL | 48210 | Using where |
+----+-------------+-------+------+---------------+------+---------+------+-------+------+-------------+

Execution time: 0.412 s`}</pre>
        ) : (
          <pre className="mt-3 whitespace-pre-wrap break-words font-mono text-[13px] leading-relaxed text-[#1F2937]">{`Seq Scan on orders  (1,284,002 rows)
  Filter: status = 'paid'
    AND created_at > now() - interval '30 days'
  Rows Removed by Filter: 1,283,788

Execution time: 1.842 s`}</pre>
        )}
        <p className="mt-4 border-t border-[#E5E7EB] pt-3 text-xs text-[#6B7280]">
          {id ? 'Contoh keluaran' : 'Example output'}
        </p>
      </div>
    </div>
  )
}
