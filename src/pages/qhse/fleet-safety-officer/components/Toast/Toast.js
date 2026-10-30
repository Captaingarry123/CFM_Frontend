import { createPortal } from 'react-dom'
import './Toast.css'

// Why: short message at the bottom-right after a form action.
// kind = 'ok' | 'err'
function Toast({ message, kind }) {
  if (!message) return null
  const host = document.querySelector('.fso-portal') || document.body
  return createPortal(
    <div className={`toast toast--${kind}`} role="status">
      <i className={`fa-solid ${kind === 'err' ? 'fa-circle-exclamation' : 'fa-circle-check'}`} />
      <span>{message}</span>
    </div>,
    host,
  )
}

export default Toast
