import { Navigate, Route, Routes } from 'react-router-dom'
import L2FleetSafetyOfficerPortal from './L2FleetSafetyOfficerPortal'
import NotFoundPage from '../../pages/NotFoundPage'
import { DEFAULT_SCREEN } from '../../shared/constants/navigation'
import { fleetSafetyOfficerRoutes } from './routes'

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<L2FleetSafetyOfficerPortal />}>
        {fleetSafetyOfficerRoutes()}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
      <Route path="*" element={<Navigate to={DEFAULT_SCREEN} replace />} />
    </Routes>
  )
}
