import Badge from '../Badge/Badge'
import Alert from '../Alert/Alert'
import { blankRow } from './formUtils'

// Field types that take the full width of the form grid.
const WIDE = ['textarea', 'checklist', 'rows', 'check', 'table-ro', 'rotext', 'chips', 'photo']

// Risk score for a 5 x 5 matrix row: Low < 6, Medium 6-11, High >= 12.
function riskBadge(row, [a, b]) {
  const score = (parseInt(row[a]) || 0) * (parseInt(row[b]) || 0)
  if (!score) return <Badge>—</Badge>
  if (score >= 12) return <Badge color="red">High {score}</Badge>
  if (score >= 6) return <Badge color="gold">Medium {score}</Badge>
  return <Badge color="green">Low {score}</Badge>
}

// Renders one field of a form. `value` / `onChange` are controlled by FormModal.
function FormField({ field: f, value, onChange, onFiles, invalid, required }) {
  if (f.t === 'info') {
    return (
      <div className="form-field form-field--full">
        <Alert icon="fa-circle-info">{f.l}</Alert>
      </div>
    )
  }

  const cls = `form-input${invalid ? ' form-input--err' : ''}`
  const wide = f.full || WIDE.includes(f.t)
  let input

  switch (f.t) {
    case 'select':
      input = (
        <select className={cls} value={value} onChange={(e) => onChange(e.target.value)}>
          {(f.req || f.reqOn) && <option value="">— Select —</option>}
          {(f.o || []).map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      )
      break

    case 'textarea':
      input = (
        <textarea
          className={cls}
          value={value}
          placeholder={f.p || ''}
          onChange={(e) => onChange(e.target.value)}
        />
      )
      break

    case 'ro':
      input = <input className="form-input form-input--ro" value={value} readOnly />
      break

    case 'rotext':
      input = <textarea className="form-input form-input--ro" value={value} readOnly />
      break

    case 'chips':
      input = Array.isArray(value) && value.length
        ? <div className="form-file-names">{value.map((name, index) => <span key={index}>{name}</span>)}</div>
        : <Badge color="red">None received</Badge>
      break

    case 'table-ro':
      input = (
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                {f.cols.map((c) => (
                  <th key={c}>{c}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {Array.isArray(value) && value.length ? value.map((row, index) => (
                <tr key={index}>{f.cols.map((column, col) => <td key={column}>{row[col]}</td>)}</tr>
              )) : <tr>
                <td className="table__empty" colSpan={f.cols.length}>
                  None reported
                </td>
              </tr>}
            </tbody>
          </table>
        </div>
      )
      break

    case 'file':
    case 'photo':
      input = (
        <input
          className={cls}
          type="file"
          multiple
          accept={f.t === 'photo' ? 'image/*' : undefined}
          onChange={(e) => {
            const files = [...e.target.files]
            onChange(files.map((file) => file.name))
            onFiles?.(files)
          }}
        />
      )
      break

    case 'check':
      input = (
        <div className="form-checks">
          {f.o.map((o) => (
            <label key={o}>
              <input
                type="checkbox"
                checked={value.includes(o)}
                onChange={(e) =>
                  onChange(e.target.checked ? [...value, o] : value.filter((x) => x !== o))
                }
              />
              {o}
            </label>
          ))}
        </div>
      )
      break

    case 'checklist':
      input = (
        <div className="table-wrap">
          <table className="table table--form">
            <thead>
              <tr>
                <th>Check item</th>
                <th style={{ width: 96 }}>Result</th>
                <th>Remarks</th>
              </tr>
            </thead>
            <tbody>
              {f.o.map((item, i) => (
                <tr key={item}>
                  <td>{item}</td>
                  <td>
                    <select
                      className="form-input form-input--sm"
                      value={value[i].result}
                      onChange={(e) =>
                        onChange(value.map((v, j) => (j === i ? { ...v, result: e.target.value } : v)))
                      }
                    >
                      <option>Yes</option>
                      <option>No</option>
                      <option>N/A</option>
                    </select>
                  </td>
                  <td>
                    <input
                      className="form-input form-input--sm"
                      value={value[i].remarks}
                      onChange={(e) =>
                        onChange(value.map((v, j) => (j === i ? { ...v, remarks: e.target.value } : v)))
                      }
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )
      break

    case 'rows': {
      const setCell = (r, c, val) =>
        onChange(value.map((row, i) => (i === r ? row.map((x, j) => (j === c ? val : x)) : row)))
      input = (
        <div className="table-wrap">
          <table className="table table--form">
            <thead>
              <tr>
                {f.cols.map((c) => (
                  <th key={c.l}>{c.l}</th>
                ))}
                <th />
              </tr>
            </thead>
            <tbody>
              {value.map((row, r) => (
                <tr key={r}>
                  {f.cols.map((col, c) => {
                    const calc = (f.calc || []).find(([, , out]) => out === c)
                    if (col.t === 'calc') return <td key={c}>{calc ? riskBadge(row, calc) : '—'}</td>
                    if (col.t === 'select')
                      return (
                        <td key={c}>
                          <select
                            className="form-input form-input--sm"
                            value={row[c]}
                            onChange={(e) => setCell(r, c, e.target.value)}
                          >
                            {col.o.map((o) => (
                              <option key={o}>{o}</option>
                            ))}
                          </select>
                        </td>
                      )
                    return (
                      <td key={c}>
                        <input
                          className="form-input form-input--sm"
                          type={col.t || 'text'}
                          style={col.w ? { minWidth: col.w } : undefined}
                          value={row[c]}
                          onChange={(e) => setCell(r, c, e.target.value)}
                        />
                      </td>
                    )
                  })}
                  <td>
                    <button
                      type="button"
                      className="btn btn--sm"
                      title="Remove row"
                      onClick={() => value.length > 1 && onChange(value.filter((_, i) => i !== r))}
                    >
                      <i className="fa-solid fa-xmark" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <button
            type="button"
            className="btn btn--sm form-addrow"
            onClick={() => onChange([...value, blankRow(f.cols)])}
          >
            <i className="fa-solid fa-plus" /> Add row
          </button>
        </div>
      )
      break
    }

    default:
      input = (
        <input
          className={cls}
          type={f.t || 'text'}
          value={value}
          placeholder={f.p || ''}
          onChange={(e) => onChange(e.target.value)}
        />
      )
  }

  const hint =
    f.h || (f.reqOn ? 'Required for some actions — kept in the audit trail' : '')

  return (
    <div className={`form-field${wide ? ' form-field--full' : ''}`}>
      <label>
        {f.l}
        {required && <span className="form-req"> *</span>}
      </label>
      {input}
      {onFiles && Array.isArray(value) && value.length > 0 && (
        <div className="form-file-names">{value.map((name, index) => (
          <span key={index}><i className="fa-solid fa-file" aria-hidden="true" /> {name}</span>
        ))}</div>
      )}
      {hint && <div className="form-hint">{hint}</div>}
    </div>
  )
}

export default FormField
