// Flat text of a demo cell, used by the record search and the status filter.
export function cellText(value) {
  if (value == null) return ''
  if (typeof value === 'string' || typeof value === 'number') return String(value)
  if (Array.isArray(value)) return value.map(cellText).filter(Boolean).join(' ')
  if (typeof value === 'object') {
    if (value.bar != null) return `${value.bar}%`
    return value.text || ''
  }
  return String(value)
}
