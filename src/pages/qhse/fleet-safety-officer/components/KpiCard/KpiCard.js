import './KpiCard.css'

function readPercent(value, note) {
  const match = `${value ?? ''} ${note ?? ''}`.match(/(\d+(?:\.\d+)?)\s*%/)
  if (!match) return null
  const amount = Number(match[1])
  if (Number.isNaN(amount)) return null
  return Math.max(0, Math.min(100, amount))
}

// Summary tile in the Safety Officer green, laid out like the reference KPI cards:
// accent edge, uppercase label, large figure, optional meter, supporting line.
function KpiCard({ label, value = '—', note }) {
  const percent = readPercent(value, note)
  const urgent = /past|overdue|missing|breach|query/i.test(note || '')

  return (
    <article className="relative min-w-[170px] flex-1 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--card)] px-4 py-3.5 shadow-sm">
      <span className="absolute inset-y-0 left-0 w-1 bg-[var(--brand)]" aria-hidden="true" />
      <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-[var(--text2)]">{label}</p>
      <p className="mt-1.5 text-[30px] font-extrabold leading-none tracking-tight text-[var(--heading)]">{value}</p>
      {percent != null && (
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[var(--border)]" aria-hidden="true">
          <div className="h-full rounded-full bg-[var(--brand)]" style={{ width: `${percent}%` }} />
        </div>
      )}
      {note ? (
        <p className={`mt-2 text-[12px] font-medium ${urgent ? 'text-[var(--danger)]' : 'text-[var(--text2)]'}`}>
          {note}
        </p>
      ) : null}
    </article>
  )
}

export default KpiCard
