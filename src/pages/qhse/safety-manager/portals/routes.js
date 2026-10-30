import { Routes, Route, Navigate, useOutletContext } from "react-router-dom";
import PortalLayout from "../components/PortalLayout";
import NotFoundPage from "../pages/NotFoundPage";
import ProfilePage from "../pages/ProfilePage";
import { NAV_ITEMS, DEFAULT_PAGE } from "../shared/nav";
import DashPage from "../pages/DashPage";
import ApprovalsPage from "../pages/ApprovalsPage";
import EscalationPage from "../pages/EscalationPage";
import IncidentsPage from "../pages/IncidentsPage";
import NearMissPage from "../pages/NearMissPage";
import ObservationsPage from "../pages/ObservationsPage";
import RiskPage from "../pages/RiskPage";
import PtwPage from "../pages/PtwPage";
import DrillsPage from "../pages/DrillsPage";
import EmergencyPage from "../pages/EmergencyPage";
import InspectionsPage from "../pages/InspectionsPage";
import PscReadyPage from "../pages/PscReadyPage";
import NcrCapaPage from "../pages/NcrCapaPage";
import EquipmentPage from "../pages/EquipmentPage";
import TrainingPage from "../pages/TrainingPage";
import BulletinsPage from "../pages/BulletinsPage";
import TeamPage from "../pages/TeamPage";
import KpiPage from "../pages/KpiPage";
import ReportsPage from "../pages/ReportsPage";
import BudgetPage from "../pages/BudgetPage";
import SettingsPage from "../pages/SettingsPage";
import InboxPage from "../pages/InboxPage";
import WorkflowsPage from "../pages/WorkflowsPage";
import EscmatrixPage from "../pages/EscmatrixPage";

const PAGES = {
  dash: DashPage,
  approvals: ApprovalsPage,
  escalation: EscalationPage,
  inbox: InboxPage,
  workflows: WorkflowsPage,
  escmatrix: EscmatrixPage,
  incidents: IncidentsPage,
  "near-miss": NearMissPage,
  observations: ObservationsPage,
  risk: RiskPage,
  ptw: PtwPage,
  drills: DrillsPage,
  emergency: EmergencyPage,
  inspections: InspectionsPage,
  "psc-ready": PscReadyPage,
  "ncr-capa": NcrCapaPage,
  equipment: EquipmentPage,
  training: TrainingPage,
  bulletins: BulletinsPage,
  team: TeamPage,
  kpi: KpiPage,
  reports: ReportsPage,
  budget: BudgetPage,
  settings: SettingsPage,
};

function PageRoute({ id }) {
  const Page = PAGES[id];
  return <Page {...useOutletContext()} page={id} />;
}

export default function AppRoutes({ shell }) {
  return (
    <Routes>
      <Route element={<PortalLayout shell={shell} />}>
        <Route index element={<Navigate to={DEFAULT_PAGE} replace />} />
        {NAV_ITEMS.filter((item) => PAGES[item.id]).map((item) => (
          <Route key={item.id} path={item.id} element={<PageRoute id={item.id} />} />
        ))}
        <Route path="profile" element={<ProfilePage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
