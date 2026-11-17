import { useEffect, useState } from 'react'
import { NavLink, useLocation, useNavigate } from 'react-router-dom'
import navigation, { portalPath } from '../../../shared/config/nav/fleetSafetyOfficer'
import { useAuth } from '../../../../../../contexts/AuthContext'
import { resolveProfileMediaUrl } from '../../../../../../utils/profileImage'
import './Sidebar.css'

const COLLAPSE_KEY = 'dexcentral-fso-sidebar'

const getInitials = (name) => {
  const parts = String(name || 'FSO').trim().split(/\s+/).filter(Boolean)
  if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase()
  return (parts[0]?.slice(0, 2) || 'FS').toUpperCase()
}

// Why: persistent left navigation. Each item is a NavLink to its route
// (Doc 03 §4), so the active highlight, back/forward and deep links all come
// from the URL — there is no selected-item state here.
function Sidebar({ onLogout }) {
  const { user } = useAuth()
  const displayName = user?.staffName || user?.fullName || user?.contactPerson || user?.email || 'Fleet Safety Officer'
  const displayRole = user?.staffDesignation || user?.designation || 'Fleet Safety Officer · L2'
  const initials = getInitials(displayName)
  const photo = resolveProfileMediaUrl(user?.profileImageUrl || user?.photoUrl || '')
  const [collapsed, setCollapsed] = useState(() => localStorage.getItem(COLLAPSE_KEY) === '1')
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const onProfile = pathname === portalPath('profile')

  useEffect(() => {
    localStorage.setItem(COLLAPSE_KEY, collapsed ? '1' : '0')
  }, [collapsed])

  return (
    <nav className={`sidebar${collapsed ? ' sidebar--collapsed' : ''}`} aria-label="Main navigation">
      <button
        type="button"
        className="sidebar__collapse"
        onClick={() => setCollapsed((value) => !value)}
        aria-expanded={!collapsed}
        aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
      >
        <i className={`fa-solid ${collapsed ? 'fa-chevron-right' : 'fa-chevron-left'}`} />
      </button>

      <div className="sidebar__logo">
        <div className="sidebar__logo-icon">
          <i className="fa-solid fa-user-shield" />
        </div>
        <div className="sidebar__logo-text">
          Dex<span>Central</span>
          <small>Fleet Safety Officer Portal</small>
        </div>
      </div>

      <div className="sidebar__dept" title="QHSE Dept · Safety Division · L2">
        <i className="fa-solid fa-shield-halved" />
        <span className="sidebar__dept-label">QHSE Dept · Safety Division · L2</span>
      </div>

      <div className="sidebar__menu">
      {navigation.map((section) => (
        <div key={section.group}>
          <div className="sidebar__group">{section.group}</div>
          {section.items.map((item) => (
            <NavLink
              key={item.id}
              to={portalPath(item.id)}
              title={item.label}
              aria-label={collapsed ? item.label : undefined}
              className={({ isActive }) =>
                `sidebar__item${isActive ? ' sidebar__item--active' : ''}`
              }
            >
              <i className={`fa-solid ${item.icon}`} />
              <span className="sidebar__label">{item.label}</span>
              {item.badge && (
                <span className={`sidebar__badge sidebar__badge--${item.badge.tone || 'danger'}`}>
                  {item.badge.text}
                </span>
              )}
            </NavLink>
          ))}
        </div>
      ))}
      </div>

      <div className="sidebar__user">
        <button
          type="button"
          className={`sidebar__user-link user-profile-trigger${onProfile ? ' sidebar__user-link--active' : ''}`}
          title={`${displayName} — open profile`}
          aria-label={`${displayName}, open profile`}
          onClick={() => navigate(portalPath('profile'))}
        >
          <div className="sidebar__avatar">
            {photo ? <img src={photo} alt="" /> : initials}
          </div>
          <div className="sidebar__user-copy">
            <div className="sidebar__user-name">{displayName}</div>
            <div className="sidebar__user-role">{displayRole}</div>
          </div>
        </button>
        <button
          type="button"
          className="sidebar__logout"
          onClick={onLogout}
          title="Log out"
        >
          <i className="fa-solid fa-right-from-bracket" />
          <span className="sidebar__logout-label">Log out</span>
        </button>
      </div>
    </nav>
  )
}

export default Sidebar
