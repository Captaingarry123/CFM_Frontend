import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useForms } from '../../../stores/FormContext'
import { useRecordViewStore } from '../../../stores/RecordViewContext'
import { PORTAL_BASE, findNavItem, portalPath } from '../../../shared/config/nav/fleetSafetyOfficer'
import { demoData } from '../../../shared/data/demoData'
import './TopBar.css'

// Why: top bar shared by every page. Left: page title and build status.
// Right: shortcuts, notifications, signed-out state and the light/dark switch.
// Title and icon come from the nav config for the active route (Doc 00 §7.1),
// so pages never type their own top-bar title.
function TopBar({ theme, onToggleTheme }) {
  const { openForm } = useForms()
  const { pathname } = useLocation()
  const query = useRecordViewStore((state) => state.query)
  const setQuery = useRecordViewStore((state) => state.setQuery)
  const [notesOpen, setNotesOpen] = useState(false)
  const notes = demoData.notifications
  const isDark = theme === 'dark'
  const screenId = pathname.slice(PORTAL_BASE.length).split('/').filter(Boolean)[0]
  const active = findNavItem(screenId)
  const title = active ? active.label : 'Page not found'
  const icon = active ? active.icon : 'fa-triangle-exclamation'

  useEffect(() => {
    setQuery('')
  }, [pathname, setQuery])

  return (
    <header className="header">
      <div className="header__title">
        <i className={`fa-solid ${icon}`} />
        <span>{title}</span>
      </div>

      <label className="sb2 dpa-topbar-search">
        <i className="fa-solid fa-search" />
        <input
          type="search"
          value={query}
          placeholder="Search fleet, safety, approvals..."
          aria-label="Search fleet, safety, approvals"
          onChange={(event) => setQuery(event.target.value)}
        />
      </label>

      <div className="header__actions">
        <Link to={portalPath('create')} className="btn btn--primary">
          <i className="fa-solid fa-plus" /> Create Record
        </Link>
        <button type="button" className="btn btn--orange" onClick={() => openForm('m-escalate')}>
          <i className="fa-solid fa-arrow-up-right-from-square" /> Escalate
        </button>
        <button
          type="button"
          className="btn header__bell"
          title="Notifications"
          onClick={() => setNotesOpen((open) => !open)}
        >
          <i className="fa-solid fa-bell" />
          {notes.length > 0 && <span className="header__count">{notes.length}</span>}
        </button>
        {notesOpen && (
          <div className="header__notes">
            {notes.map((note) => (
              <div key={note.ref} className="header__note">
                <strong>{note.ref}</strong> — {note.text}
                <div className="cell-note">{note.time}</div>
              </div>
            ))}
          </div>
        )}

        <button
          type="button"
          className="btn header__theme"
          onClick={onToggleTheme}
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          <i className={`fa-solid ${isDark ? 'fa-sun' : 'fa-moon'}`} />
        </button>
      </div>
    </header>
  )
}

export default TopBar
