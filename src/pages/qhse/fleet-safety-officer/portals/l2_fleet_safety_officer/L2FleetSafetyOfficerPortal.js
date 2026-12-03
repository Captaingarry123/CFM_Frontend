import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useEffect, useRef } from 'react'
import Sidebar from '../../components/layout/Sidebar/Sidebar'
import TopBar from '../../components/layout/TopBar/TopBar'
import { useTheme } from '../../../shared/hooks/useTheme'
import { FormProvider } from '../../stores/FormContext'
import { RecordViewProvider } from '../../stores/RecordViewContext'
import { useAuth } from '../../../../../contexts/AuthContext'

export default function L2FleetSafetyOfficerPortal() {
  const { theme, toggleTheme } = useTheme('dexcentral-fso-theme')
  const { logout } = useAuth()
  const navigate = useNavigate()
  const content = useRef(null)
  const { pathname } = useLocation()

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
