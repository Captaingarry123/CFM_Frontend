import { Navigate, Route, Routes } from 'react-router-dom'
import AppShell from '../components/layout/AppShell'
import NotFoundPage from '../pages/NotFoundPage'
import { DEFAULT_SCREEN } from '../shared/config/nav/fleetSafetyOfficer'
import { fleetSafetyOfficerRoutes } from './routes'

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        {fleetSafetyOfficerRoutes()}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
      <Route path="*" element={<Navigate to={DEFAULT_SCREEN} replace />} />
    </Routes>
  )
}
