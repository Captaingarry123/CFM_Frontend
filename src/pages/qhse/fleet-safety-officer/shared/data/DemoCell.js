import Badge from '../../components/Badge/Badge'

const TONE = {
  green: 'var(--success)',
  red: 'var(--danger)',
  gold: 'var(--gold)',
  brand: 'var(--brand-light)',
}

// Renders one cell from the UI-reference demo data: plain text, a status
// badge, a muted second line, an action label, or a progress bar.
export default function DemoCell({ value }) {
  if (value == null || value === '') return null
  if (typeof value === 'string' || typeof value === 'number') return value
  const parts = Array.isArray(value) ? value : [value]
  return (
    <>
      {parts.map((part, i) => {
        if (part.bar != null) {
          return (
            <span key={i} className="cell-bar" title={`${part.bar}%`}>
              <span
                className={`cell-bar__fill cell-bar__fill--${part.tone || 'green'}`}
                style={{ width: `${part.bar}%` }}
              />
            </span>
          )
        }
        if (part.badge) {
          return (
            <Badge key={i} color={part.badge}>
              {part.text}
            </Badge>
          )
        }
        if (part.action) {
          return (
            <span key={i} className="btn btn--sm">
              {part.text}
            </span>
          )
        }
        if (part.muted) {
          return (
            <div key={i} className="cell-note">
              {part.text}
            </div>
          )
        }
        if (part.color) {
          return (
            <span key={i} style={{ color: TONE[part.color], fontWeight: 700 }}>
              {part.text}
            </span>
          )
        }
        return <span key={i}>{part.text}</span>
      })}
    </>
  )
}
