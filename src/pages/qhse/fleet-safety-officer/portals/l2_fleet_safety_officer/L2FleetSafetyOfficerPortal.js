import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useEffect, useRef, useState, useCallback } from 'react'
import Sidebar from '../../components/layout/Sidebar/Sidebar'
import TopBar from '../../components/layout/TopBar/TopBar'
import { useTheme } from '../../../shared/hooks/useTheme'
import { FormProvider } from '../../stores/FormContext'
import { RecordViewProvider } from '../../stores/RecordViewContext'
import { useAuth } from '../../../../../contexts/AuthContext'
import { isSectionPermitted } from '../../../../../utils/portalConfigHelper'
import navigation from '../../shared/constants/navigation'

const ALL_FSO_SCREENS = [
  ...navigation.flatMap((s) => s.items.map((i) => i.id)),
  'profile',
]

export default function L2FleetSafetyOfficerPortal() {
  const { theme, toggleTheme } = useTheme('dexcentral-fso-theme')
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const content = useRef(null)
  const { pathname } = useLocation()
  const [, setConfigVersion] = useState(0)

  useEffect(() => {
    const handleUpdate = () => setConfigVersion((v) => v + 1)
    window.addEventListener('portal_config_updated', handleUpdate)
    return () => window.removeEventListener('portal_config_updated', handleUpdate)
  }, [])

  const isPermitted = useCallback(
    (screenId) => isSectionPermitted('fleet-safety-officer', screenId, user),
    [user]
  )

  useEffect(() => {
    const segments = pathname.split('/').filter(Boolean)
    const idx = segments.indexOf('fleet-safety-officer')
    const currentScreen = idx !== -1 && segments[idx + 1] ? segments[idx + 1] : 'dash'

    if (currentScreen && !isPermitted(currentScreen)) {
      const fallback = ALL_FSO_SCREENS.find((id) => isPermitted(id)) || 'dash'
      navigate(`/client/fleet-safety-officer/${fallback}`, { replace: true })
    }
  }, [pathname, isPermitted, navigate])

  useEffect(() => {
    content.current?.scrollTo(0, 0)
  }, [pathname])

  // Keep the portal at one viewport. Parent app chrome uses min-h-screen and
  // would otherwise let the window scroll into empty gray space below the table.
  useEffect(() => {
    const html = document.documentElement
    const body = document.body
    const prev = {
      htmlOverflow: html.style.overflow,
      bodyOverflow: body.style.overflow,
      htmlHeight: html.style.height,
      bodyHeight: body.style.height,
    }
    html.style.overflow = 'hidden'
    body.style.overflow = 'hidden'
    html.style.height = '100%'
    body.style.height = '100%'
    window.scrollTo(0, 0)
    return () => {
      html.style.overflow = prev.htmlOverflow
      body.style.overflow = prev.bodyOverflow
      html.style.height = prev.htmlHeight
      body.style.height = prev.bodyHeight
    }
  }, [])

  const handleLogout = () => {
    logout()
    navigate('/client/login', { replace: true })
  }

  return (
    <div className="fso-portal" data-theme={theme}>
      <FormProvider>
        <RecordViewProvider>
          <div className="layout">
            <Sidebar onLogout={handleLogout} />
            <div className="layout__main">
              <TopBar theme={theme} onToggleTheme={toggleTheme} />
              <main className="layout__content" ref={content}>
                <Outlet />
              </main>
            </div>
          </div>
        </RecordViewProvider>
      </FormProvider>
    </div>
  )
}
