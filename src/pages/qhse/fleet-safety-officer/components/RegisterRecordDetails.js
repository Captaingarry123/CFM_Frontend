import { useEffect } from 'react'
import DemoCell from './DemoCell'
import Alert from './Alert/Alert'

export default function RegisterRecordDetails({ row, columns, historical, onClose, children }) {
  useEffect(() => {
    const onKeyDown = (event) => { if (event.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [onClose])

  return (
    <div className="modal-overlay open" onClick={onClose}>
      <section className="modal" role="dialog" aria-modal="true" aria-labelledby="register-details-title" onClick={(event) => event.stopPropagation()}>
        <div className="modal__head">
          <h3 id="register-details-title"><i className="fa-solid fa-file-lines" aria-hidden="true" /> {row.ref} — Record Details</h3>
          <button type="button" className="btn modal__close" aria-label="Close record details" onClick={onClose}>
            <i className="fa-solid fa-xmark" aria-hidden="true" />
          </button>
        </div>
        <div className="modal__body modal__body--scroll">
          <div className="table-wrap">
            <table className="table">
              <tbody>
                {columns.map(({ key, label, render }) => (
                  <tr key={key}>
                    <th scope="row" style={{ width: 170, color: 'var(--text2)' }}>{label}</th>
                    <td>{render ? render(row) : <DemoCell value={row[key]} />}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {children}
          {historical && (
            <div style={{ marginTop: 12 }}>
              <Alert icon="fa-circle-info">
                This historical record has no audit trail. In production, this action opens the full record.
              </Alert>
            </div>
          )}
        </div>
        <div className="modal__foot">
          <div className="modal__route"><i className="fa-solid fa-eye" aria-hidden="true" /> Read only</div>
          <button autoFocus type="button" className="btn" onClick={onClose}>Close</button>
        </div>
      </section>
    </div>
  )
}
