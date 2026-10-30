import { Navigate, Route } from 'react-router-dom'
import { DEFAULT_SCREEN } from '../shared/config/nav/fleetSafetyOfficer'

// Shared screens (same component in every portal) live in src/features/.
import InboxPage from './inbox/InboxPage'
import TasksPage from './tasks/TasksPage'
import WorkflowsPage from './workflows/WorkflowsPage'
import EscalationMatrixPage from './escalation/EscalationMatrixPage'

// Portal-specific screens (Doc 03 §4: one page component per screen).
import DashboardPage from '../pages/DashboardPage'
import CreateRecordPage from '../pages/CreateRecordPage'
import MyRecordsPage from '../pages/MyRecordsPage'
import IncidentsPage from '../pages/IncidentsPage'
import NearMissPage from '../pages/NearMissPage'
import RiskPage from '../pages/RiskPage'
import PermitToWorkPage from '../pages/PermitToWorkPage'
import DrillsPage from '../pages/DrillsPage'
import CapaPage from '../pages/CapaPage'
import InspectionsPage from '../pages/InspectionsPage'
import InvestigationsPage from '../pages/InvestigationsPage'
import ObservationsPage from '../pages/ObservationsPage'
import EquipmentPage from '../pages/EquipmentPage'
import TrainingPage from '../pages/TrainingPage'
import MeetingsPage from '../pages/MeetingsPage'
import PpeRegisterPage from '../pages/PpeRegisterPage'
import BulletinsPage from '../pages/BulletinsPage'
import NcrRequestsPage from '../pages/NcrRequestsPage'
import SpendPage from '../pages/SpendPage'
import EscalationPage from '../pages/EscalationPage'
import ReportsPage from '../pages/ReportsPage'
import SettingsPage from '../pages/SettingsPage'
import ProfilePage from '../pages/ProfilePage'

// Route table: screen id (the :id segment in /fleet-safety-officer/:id) -> page.
// Ids must match config/nav/fleetSafetyOfficer.js and the Doc 03 §4 table.
const screens = [
  ['dash', DashboardPage],
  ['inbox', InboxPage],
  ['tasks', TasksPage],
  ['create', CreateRecordPage],
  ['myrec', MyRecordsPage],
  ['workflows', WorkflowsPage],
  ['escmatrix', EscalationMatrixPage],
  ['incidents', IncidentsPage],
  ['near-miss', NearMissPage],
  ['risk', RiskPage],
  ['ptw', PermitToWorkPage],
  ['drills', DrillsPage],
  ['capa', CapaPage],
  ['inspections', InspectionsPage],
  ['investigations', InvestigationsPage],
  ['observations', ObservationsPage],
  ['equipment', EquipmentPage],
  ['training', TrainingPage],
  ['meetings', MeetingsPage],
  ['ppe', PpeRegisterPage],
  ['bulletins', BulletinsPage],
  ['ncr', NcrRequestsPage],
  ['spend', SpendPage],
  ['escalation', EscalationPage],
  ['reports', ReportsPage],
  ['settings', SettingsPage],
  ['profile', ProfilePage],
]

// Returns the child <Route>s for the portal layout route (rendered inside the
// shared AppShell through <Outlet />). Index redirects to the dashboard.
// A plain function (not a component) because <Routes> only accepts <Route>
// elements as direct children.
export function fleetSafetyOfficerRoutes() {
  return [
    <Route key="index" index element={<Navigate to={DEFAULT_SCREEN} replace />} />,
    ...screens.map(([id, Page]) => <Route key={id} path={id} element={<Page />} />),
  ]
}
