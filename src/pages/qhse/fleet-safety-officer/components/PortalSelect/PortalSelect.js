import { useEffect, useRef, useState } from 'react'
import './PortalSelect.css'

// Custom list menu used the same way the DPA portal replaces native selects:
// a trigger, a floating menu, and one choice that narrows the table.
function PortalSelect({ label, value, options, onChange }) {
  const [open, setOpen] = useState(false)
  const root = useRef(null)

  useEffect(() => {
    if (!open) return undefined
    const onPointer = (event) => {
      if (!root.current?.contains(event.target)) setOpen(false)
    }
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div className={`portal-select-shell compact${open ? ' open' : ''}`} ref={root}>
      <button
        type="button"
        className="portal-select-trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={label}
        onClick={() => setOpen((current) => !current)}
      >
        <span className="portal-select-trigger-label">{value}</span>
        <i className="fa-solid fa-chevron-down portal-select-trigger-icon" />
      </button>
      {open && (
        <div className="portal-select-menu" role="listbox" aria-label={label}>
          {options.map((option) => (
            <button
              key={option}
              type="button"
              role="option"
              aria-selected={option === value}
              className={`portal-select-option${option === value ? ' selected' : ''}`}
              onClick={() => {
                onChange(option)
                setOpen(false)
              }}
            >
              {option}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default PortalSelect
