// Helpers shared by FormModal and FormField (kept out of the component files).

// Field key: explicit `k` from the form definition, else a slug of the label.
export const fieldKey = (f) =>
  f.k || f.l.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '')

// Starting value for each field type (used when the form opens).
export function initialValue(f) {
  switch (f.t) {
    case 'check':
      return []
    case 'file':
    case 'photo':
      return []
    case 'checklist':
      return f.o.map(() => ({ result: 'Yes', remarks: '' }))
    case 'rows':
      return Array.from({ length: f.n || 1 }, () => blankRow(f.cols))
    case 'select':
      // a required select starts on "— Select —"; an optional one on its first option
      return f.req || f.reqOn ? '' : (f.o && f.o[0]) || ''
    default:
      return f.v != null ? String(f.v) : ''
  }
}

export const blankRow = (cols) => cols.map((c) => (c.t === 'select' ? c.o[0] : ''))

