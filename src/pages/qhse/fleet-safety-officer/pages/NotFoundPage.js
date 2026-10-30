import { Link, useLocation } from 'react-router-dom'
import { portalPath, DEFAULT_SCREEN } from '../shared/config/nav/fleetSafetyOfficer'
import './NotFoundPage.css'

// Why: fallback for any unknown URL under the portal base path. It renders
// inside AppShell so the sidebar stays usable.
function NotFoundPage() {
  const { pathname } = useLocation()
  return (
    <div className="not-found">
      <i className="fa-solid fa-triangle-exclamation" />
      <h2>Page not found</h2>
      <p>
        There is no screen at <code>{pathname}</code>.
      </p>
      <Link to={portalPath(DEFAULT_SCREEN)} className="btn btn--primary">
        <i className="fa-solid fa-gauge-high" /> Back to Dashboard
      </Link>
    </div>
  )
}

export default NotFoundPage
