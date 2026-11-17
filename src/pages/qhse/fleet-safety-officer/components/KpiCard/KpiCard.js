import './KpiCard.css'

function readPercent(value) {
  const match = String(value ?? '').match(/(\d+(?:\.\d+)?)\s*%/)
  if (!match) return null
  const amount = Number(match[1])
  if (Number.isNaN(amount)) return null
  return Math.max(0, Math.min(100, amount))
}

function valueColor(value, note) {
  const text = `${value ?? ''} ${note ?? ''}`.toLowerCase()
  if (/past|overdue|missing|breach|critical/.test(text)) return 'var(--danger)'
  if (/query|due|waiting|verify/.test(text)) return 'var(--gold)'
  if (/valid|compliant|on schedule|closed|zero|complete/.test(text)) return 'var(--success)'
  if (readPercent(value) != null) return 'var(--brand-light)'
  return 'var(--heading)'
}

// Same tile as the DPA portal: uppercase label, large figure, supporting line.
function KpiCard({ label, value = '—', note }) {
  const percent = readPercent(value)
  const color = valueColor(value, note)
  const urgent = /past|overdue|missing|breach|critical|query/.test(`${note ?? ''}`.toLowerCase())

  return (
    <article className="kpi">
      <div className="kl">{label}</div>
      <div className="kv" style={{ color: 'var(--heading)' }}>{value}</div>
      {percent != null && (
        <div className="kpi__meter" aria-hidden="true">
          <span style={{ width: `${percent}%`, background: color }} />
        </div>
      )}
      {note ? <div className="kd" style={{ color: urgent ? 'var(--danger)' : 'var(--text2)' }}>{note}</div> : null}
    </article>
  )
}

export default KpiCard
