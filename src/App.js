import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation, useNavigate, useNavigationType } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import FormDialogHost from './features/forms/FormDialogHost';
/* Fixed order avoids mini-css-extract-plugin "Conflicting order" warnings in production build */
import './components/common/clientTableTheme.css';
import './components/hierarchy/portalHierarchyTheme.css';
import './components/common/dateInputs.css';
import './components/common/Modal.css';
import './components/PortalLogoutButton.css';
import './components/PortalSidebar.css';
import './pages/CmFleetVesselsDatabaseScreen.css';
import './components/portal/PortalCrewProfileDetail.css';
import './pages/hr-crewing/crewing-officer/CrewingOfficerPortal.css';
import './pages/technical/port-engineer/PortEngineerPortal.css';
import './components/shared/screenTabs.css';
import './components/shared/sharedLiveScreens.css';
import './components/shared/sharedPortalForm.css';
import './components/shared/PortalApprovalActions.css';
import './components/shared/portalModalLight.css';
import './components/shared/PortalCrewCombobox.css';
import './components/shared/portalStyledSelect.css';
import './components/kpi/kpiDashboard.css';
import './components/budget/BudgetCostExpensesScreen.css';
import './components/grievances/GrievancesHubScreen.css';
import './components/certificates/certificateModals.css';
import './components/crewchanges/CrewChangePlanningScreen.css';
import './components/onboarding/joiningFormalities.css';
import './components/messages/CommunicationsInboxScreen.css';
import './components/reports/ReportsAnalyticsScreen.css';
import './components/notifications/EscalationNotificationsScreen.css';
import './components/agents/AgentDirectoryScreen.css';
import './components/compliance/ComplianceReadinessScreen.css';
import './components/assignments/AssignmentsContractsScreen.css';
import './components/accommodation/ShoreAccommodationScreen.css';
import './components/UnifiedProfileCard.css';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { getAuthToken, readAuthSession } from './utils/authStorage';
import { SidebarProvider } from './contexts/SidebarContext';
import { UrgentCrewProvider } from './contexts/UrgentCrewContext';
import { NotificationProvider } from './contexts/NotificationContext';
import ScrollToTop from './components/common/ScrollToTop';
import DateInputEnhancer from './components/common/DateInputEnhancer';
import ConfirmProvider from './components/common/ConfirmProvider';
import ClientMaintenanceGuard from './components/ClientMaintenanceGuard';
import AppErrorBoundary from './components/common/AppErrorBoundary';
import { setCrashUser } from './observability/sentry';
import { PortalProvider } from './contexts/PortalContext';
import OperationSidebar from './components/OperationSidebar';
import { canAccessTechnicalHub } from './pages/technical/TechnicalHubDashboard';
import { isTechnicalHubUser } from './utils/technicalHubAuth';
import { RankPortalClientRoutes } from './pages/shared/rankPortalRouting';
import { useMaintenanceStatus, isSuperAdminUser, usePortalSectionPermission } from './utils/portalConfigHelper';
// Starter portal for developers. Only routed in `npm start` (development), never in production builds.
const TemplatePortal = lazy(() => import('./portals/_template'));
const RiskCompliancePortal = lazy(() => import('./portals/risk'));
const FinancePortal = lazy(() => import('./portals/finance'));
const PurchasingPortal = lazy(() => import('./portals/purchasing'));
// Written as constants so that the sample data is left out of the production build.
const RiskPreview = process.env.NODE_ENV === 'development' ? lazy(() => import('./portals/risk/preview')) : null;
const FinancePreview = process.env.NODE_ENV === 'development' ? lazy(() => import('./portals/finance/preview')) : null;
const OnboardPreview = process.env.NODE_ENV === 'development' ? lazy(() => import('./portals/onboard/preview')) : null;
// New client admin panel on the v2 backend, with its own sign-in. The old admin panel
// (/admin) stays until this one is proven in the pilot; then the old one is removed.
const ClientAdminPortal = lazy(() => import('./portals/admin/client-admin'));
// Forms hub on the v2 backend, for every role, until each department portal is rebuilt and adds it to its own nav.
const FormsPortal = lazy(() => import('./portals/forms'));
const MaintenanceModeScreen = lazy(() => import('./pages/MaintenanceModeScreen'));

// Lazy-loaded pages (code splitting for smaller initial bundle)
const WebsiteHome = lazy(() => import('./website/pages/HomePage'));
const WebsiteModules = lazy(() => import('./website/pages/ModulesPage'));
const WebsitePlatform = lazy(() => import('./website/pages/PlatformPage'));
const WebsitePricing = lazy(() => import('./website/pages/PricingPage'));
const DexCentralLogin = lazy(() => import('./landing_page/pages/DexCentralLogin'));
const AdminLogin = lazy(() => import('./pages/AdminLogin'));
const ClientLogin = lazy(() => import('./pages/ClientLogin'));
const OperationLogin = lazy(() => import('./pages/OperationLogin'));
const ExternalPartnerLogin = lazy(() => import('./pages/ExternalPartnerLogin'));
const ExternalPartnerDashboard = lazy(() => import('./pages/ExternalPartnerDashboard'));
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'));
const ClientPortal = lazy(() => import('./pages/ClientPortal'));
const StaffChangePassword = lazy(() => import('./pages/StaffChangePassword'));
const ClientDashboard = lazy(() => import('./pages/ClientDashboard'));
const FleetSafetyOfficerPortal = lazy(() => import('./pages/qhse/fleet-safety-officer/FleetSafetyOfficerPortal'));
const SafetyAssistantPortal = lazy(() => import('./pages/qhse/safety-asst/SafetyAssistantPortal'));
const SafetySuperintendentPortal = lazy(() => import('./pages/qhse/safety-supt/SafetySuperintendentPortal'));
const SafetyManagerPortal = lazy(() => import('./pages/qhse/safety-manager/SafetyManagerPortal'));
const DPAPortal = lazy(() => import('./pages/qhse/dpa/DPAPortal'));
const QhseManagerPortal = lazy(() => import('./pages/qhse/qhse-manager/QhseManagerPortal'));
const VettingCoordinatorPortal = lazy(() => import('./pages/qhse/vetting-coordinator/VettingCoordinatorPortal'));
const PscCoordinatorPortal = lazy(() => import('./pages/qhse/psc-coordinator/PscCoordinatorPortal'));
const EnvComplianceOfficerPortal = lazy(() => import('./pages/qhse/env-compliance-officer/EnvComplianceOfficerPortal'));
const HRDirectorPortal = lazy(() => import('./pages/hr-crewing/hr-director/HRDirectorPortal'));
const MDDirectorPortal = lazy(() => import('./pages/hr-crewing/md-director/MDDirectorPortal'));
const FleetDirectorPortal = lazy(() => import('./pages/hr-crewing/fleet-director/FleetDirectorPortal'));
const CrewingManagerPortalDashboard = lazy(() => import('./pages/hr-crewing/crewing-manager/CrewingManagerPortalDashboard'));
const CrewSuperintendentPortal = lazy(() => import('./pages/hr-crewing/crew-supt/CrewSuperintendentPortal'));
const CrewingOfficerPortal = lazy(() => import('./pages/hr-crewing/crewing-officer/CrewingOfficerPortal'));
const CrewingAssistantPortal = lazy(() => import('./pages/hr-crewing/crewing-asst/CrewingAssistantPortal'));
const TechDirectorPortal = lazy(() => import('./pages/technical/tech-director/TechDirectorPortal'));
const TechSuperintendentPortal = lazy(() => import('./pages/technical/tech-superintendent/TechSuperintendentPortal'));
const PortCaptainPortal = lazy(() => import('./pages/technical/port-captain/PortCaptainPortal'));
const PortEngineerPortal = lazy(() => import('./pages/technical/port-engineer/PortEngineerPortal'));
const MarineSuperintendentPortal = lazy(() => import('./pages/technical/marine-superintendent/MarineSuperintendentPortal'));
const DexCentralRbacPortal = lazy(() => import('./pages/technical/dexcentral-rbac/DexCentralRbacPortal'));
const ClientManagement = lazy(() => import('./pages/ClientManagement'));
const ClientRequests = lazy(() => import('./pages/ClientRequests'));
const ClientUnlockRequests = lazy(() => import('./pages/ClientUnlockRequests'));
const AdminUnlockRequests = lazy(() => import('./pages/AdminUnlockRequests'));
const RemindersManagement = lazy(() => import('./pages/RemindersManagement'));
const AdminProductPreview = lazy(() => import('./pages/AdminProductPreview'));
const AdminManagement = lazy(() => import('./pages/AdminManagement'));
const Settings = lazy(() => import('./pages/Settings'));
const AdminNotifications = lazy(() => import('./pages/AdminNotifications'));
const AdminConsultations = lazy(() => import('./pages/AdminConsultations'));
const ClientNotifications = lazy(() => import('./pages/ClientNotifications'));
const CrewFlightRequest = lazy(() => import('./pages/CrewFlightRequest'));
const FlightRequestsList = lazy(() => import('./pages/FlightRequestsList'));
const MyFleet = lazy(() => import('./pages/MyFleet'));
const CrewVisualPlanner = lazy(() => import('./pages/CrewVisualPlanner'));
const CrewSchedule = lazy(() => import('./pages/CrewSchedule'));
const VesselCrewList = lazy(() => import('./pages/VesselCrewList'));
const ClientCrewRegistration = lazy(() => import('./pages/ClientCrewRegistration'));
const SuperintendentPortal = lazy(() => import('./pages/SuperintendentPortal'));
const TrackApplication = lazy(() => import('./pages/TrackApplication'));
const StaffMonitor = lazy(() => import('./pages/StaffMonitor'));
const RestHours = lazy(() => import('./pages/RestHours'));
const CrewPortal = lazy(() => import('./pages/CrewPortal'));
const ClientCrewProfile = lazy(() => import('./pages/ClientCrewProfile'));
const ClientCrewProfileList = lazy(() => import('./pages/ClientCrewProfileList'));
const StaffVesselOutboundData = lazy(() => import('./pages/StaffVesselOutboundData'));
const VesselLogin = lazy(() => import('./pages/VesselLogin'));
const VesselDashboard = lazy(() => import('./pages/VesselDashboard'));
const VesselEquipmentPMSStandalone = lazy(() => import('./pages/vessel/VesselEquipmentPMSStandalone'));
const VesselEquipmentPMS = lazy(() => import('./pages/vessel/VesselEquipmentPMS'));
const TechDexPms = lazy(() => import('./pages/vessel/techdexPms/TechDexPms'));
const VesselLocations = lazy(() => import('./pages/VesselLocations'));
const PayrollDashboard = lazy(() => import('./modules/payroll/pages/PayrollDashboard'));
const EmployeePayrollProfiles = lazy(() => import('./modules/payroll/pages/EmployeePayrollProfiles'));
const PayrollRuns = lazy(() => import('./modules/payroll/pages/PayrollRuns'));
const PayrollRunDetail = lazy(() => import('./modules/payroll/pages/PayrollRunDetail'));
const Payslips = lazy(() => import('./modules/payroll/pages/Payslips'));
const PayrollReports = lazy(() => import('./modules/payroll/pages/PayrollReports'));
const PayrollSettings = lazy(() => import('./modules/payroll/pages/PayrollSettings'));
const PayrollCountryManagement = lazy(() => import('./modules/payroll/pages/PayrollCountryManagement'));
const SalaryStructures = lazy(() => import('./modules/payroll/pages/SalaryStructures'));
const PayrollAdvancedAnalysis = lazy(() => import('./modules/payroll/pages/PayrollAdvancedAnalysis'));
const EmployeeSelfService = lazy(() => import('./modules/payroll/pages/EmployeeSelfService'));

// Maintenance Placeholders
// Maintenance Components
const WorkOrders = lazy(() => import('./pages/maintenance/WorkOrders'));
const EngineLogs = lazy(() => import('./pages/maintenance/EngineLogs'));
const IncidentReports = lazy(() => import('./pages/maintenance/IncidentReports'));
const EquipmentTree = lazy(() => import('./pages/maintenance/EquipmentTree'));
const MaintenanceScheduler = lazy(() => import('./pages/maintenance/MaintenanceScheduler'));
const SpareParts = lazy(() => import('./pages/maintenance/SpareParts'));
const ComplianceTracker = lazy(() => import('./pages/maintenance/ComplianceTracker'));
const ClientMaintenanceDashboard = lazy(() => import('./pages/maintenance/ClientMaintenanceDashboard'));
const ComplianceScoreDetail = lazy(() => import('./pages/maintenance/ComplianceScoreDetail'));
const SafetyScoreDetail = lazy(() => import('./pages/maintenance/SafetyScoreDetail'));
const ReportsDownload = lazy(() => import('./pages/maintenance/ReportsDownload'));
const ClientWorkOrderApprovals = lazy(() => import('./pages/maintenance/ClientWorkOrderApprovals'));
const AdminMaintenanceOverview = lazy(() => import('./pages/maintenance/AdminMaintenanceOverview'));
const AdminComplianceCenter = lazy(() => import('./pages/maintenance/AdminComplianceCenter'));
const ClientProfile = lazy(() => import('./pages/ClientProfile'));
const AdminProfile = lazy(() => import('./pages/AdminProfile'));
const AdminClientDetails = lazy(() => import('./pages/AdminClientDetails'));
const AdminHrCrewingStaffDetails = lazy(() => import('./pages/AdminHrCrewingStaffDetails'));
const OpsManagerPortal = lazy(() => import('./pages/technical/ops-manager/OpsManagerPortal'));
const TechnicalHubDashboard = lazy(() => import('./pages/technical/TechnicalHubDashboard'));
const SuperAdminApp = lazy(() => import('./pages/superadmin/SuperAdminApp'));

// Admin Routes Component
// Admin Redirect Handler to land on the first permitted active section
const AdminRedirectHandler = () => {
  const { user } = useAuth();
  const isDashboardPermitted = usePortalSectionPermission('admin', 'dashboard', user);
  const isClientsPermitted = usePortalSectionPermission('admin', 'clients', user);
  const isVesselLocPermitted = usePortalSectionPermission('admin', 'vessel-locations', user);
  const isSettingsPermitted = usePortalSectionPermission('admin', 'settings', user);

  if (isDashboardPermitted) return <Navigate to="/admin/dashboard" replace />;
  if (isClientsPermitted) return <Navigate to="/admin/clients" replace />;
  if (isVesselLocPermitted) return <Navigate to="/admin/vessel-locations" replace />;
  if (isSettingsPermitted) return <Navigate to="/admin/settings" replace />;
  return <Navigate to="/admin/profile" replace />;
};

const AdminRoutes = () => {
  return (
    <Routes>
      <Route index element={<AdminRedirectHandler />} />
      <Route path="dashboard" element={<AdminDashboard />} />
      <Route path="clients" element={<ClientManagement />} />
      <Route path="clients/:clientId/details" element={<AdminClientDetails />} />
      <Route path="clients/:clientId/hr-crewing" element={<AdminHrCrewingStaffDetails />} />
      <Route path="vessel-locations" element={<VesselLocations />} />
      <Route path="unlock-requests" element={<AdminUnlockRequests />} />
      <Route path="flight-requests" element={<FlightRequestsList />} />
      <Route path="flight-request" element={<CrewFlightRequest />} />
      <Route path="consultations" element={<AdminConsultations />} />
      <Route path="notifications" element={<AdminNotifications />} />
      <Route path="reminders" element={<RemindersManagement />} />
      <Route path="product-preview" element={<AdminProductPreview />} />
      <Route path="admin-management" element={<AdminManagement />} />
      <Route path="settings" element={<Settings />} />
      {/* Maintenance Routes */}
      <Route path="maintenance" element={<AdminMaintenanceOverview />} />
      <Route path="compliance" element={<AdminComplianceCenter />} />
      {/* MOMS detail routes for admin */}
      <Route path="moms/work-orders" element={<WorkOrders />} />
      <Route path="moms/engine-logs" element={<EngineLogs />} />
      <Route path="moms/incident-reports" element={<IncidentReports />} />
      {/* PMS detail routes for admin */}
      <Route path="pms/equipment-tree" element={<EquipmentTree />} />
      <Route path="pms/maintenance-scheduler" element={<MaintenanceScheduler />} />
      <Route path="pms/spare-parts" element={<SpareParts />} />
      <Route path="pms/compliance-tracker" element={<ComplianceTracker />} />
      {/* Payroll Routes */}
      <Route path="payroll" element={<PayrollDashboard />} />
      <Route path="payroll/dashboard" element={<PayrollDashboard />} />
      <Route path="payroll/profiles" element={<EmployeePayrollProfiles />} />
      <Route path="payroll/runs" element={<PayrollRuns />} />
      <Route path="payroll/runs/:id" element={<PayrollRunDetail />} />
      <Route path="payroll/payslips" element={<Payslips />} />
      <Route path="payroll/reports" element={<PayrollReports />} />
      <Route path="payroll/countries" element={<PayrollCountryManagement />} />
      <Route path="payroll/salary-structures" element={<SalaryStructures />} />
      <Route path="payroll/analysis" element={<PayrollAdvancedAnalysis />} />
      <Route path="payroll/employee" element={<EmployeeSelfService />} />
      <Route path="profile" element={<AdminProfile />} />
      <Route path="*" element={<AdminRedirectHandler />} />
    </Routes>
  );
};

// Client Routes Component for the /client/* route segment
const normalizeRoleText = (text = '') =>
  String(text).toLowerCase().trim().replace(/[_-]/g, ' ').replace(/\s+/g, ' ');

const isHrCrewingStaffRole = (user) => {
  const roleText = normalizeRoleText(user?.staffDesignation || user?.designation);
  if (!roleText) return false;
  return (
    roleText.includes('crew manager') ||
    roleText.includes('crewing officer') ||
    roleText.includes('crew officer') ||
    roleText.includes('hr staff') ||
    roleText.includes('hr manager') ||
    roleText.includes('hr crewing') ||
    roleText.includes('hr (crewing)') ||
    roleText.includes('crewing hr officer')
  );
};

const ClientEquipmentRoute = () => {
  const { user } = useAuth();
  const shouldUseVesselPms = Boolean(user?.isStaff) && isHrCrewingStaffRole(user);

  if (!shouldUseVesselPms) {
    return <EquipmentTree />;
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
      <Suspense
        fallback={
          <div className="flex flex-1 items-center justify-center p-8 text-center text-sm text-slate-600">
            Loading equipment tree...
          </div>
        }
      >
        <VesselEquipmentPMS />
      </Suspense>
    </div>
  );
};

const isMarineSuperintendentUser = (user) => {
  const roleText = normalizeRoleText(user?.staffDesignation || user?.designation);
  return (
    user?.loginRole === 'marine-superintendent' ||
    (roleText.includes('marine superintendent') && !roleText.includes('crew'))
  );
};

const isTechSuperintendentUser = (user) => {
  const roleText = normalizeRoleText(user?.staffDesignation || user?.designation);
  if (isMarineSuperintendentUser(user)) return false;
  return user?.loginRole === 'tech-superintendent' || roleText.includes('tech superintendent');
};

const isPortCaptainUser = (user) => {
  const roleText = normalizeRoleText(user?.staffDesignation || user?.designation);
  return user?.loginRole === 'port-captain' || roleText.includes('port captain');
};

const isPortEngineerUser = (user) => {
  const roleText = normalizeRoleText(user?.staffDesignation || user?.designation);
  return (
    user?.loginRole === 'port-engineer' ||
    roleText.includes('port engineer') ||
    roleText.includes('tech officer') ||
    roleText.includes('technical officer')
  );
};

const isDexCentralRbacUser = (user) => {
  const roleText = normalizeRoleText(user?.staffDesignation || user?.designation);
  return user?.loginRole === 'dexcentral-rbac' || roleText.includes('dexcentral rbac');
};

const isFleetSafetyOfficerUser = (user) => {
  const roleText = normalizeRoleText(user?.staffDesignation || user?.designation);
  const loginRole = String(user?.loginRole || '').toLowerCase();
  return (
    loginRole === 'fleet-safety-officer' ||
    roleText.includes('fleet safety officer') ||
    (
      roleText.includes('safety') &&
      roleText.includes('officer') &&
      !roleText.includes('environment') &&
      !roleText.includes('compliance') &&
      !roleText.includes('superintendent') &&
      !roleText.includes('assistant')
    )
  );
};

const isSafetyAssistantUser = (user) => {
  const roleText = normalizeRoleText(user?.staffDesignation || user?.designation);
  const loginRole = String(user?.loginRole || '').toLowerCase();
  return loginRole === 'safety-asst' || roleText.includes('safety assistant') || roleText.includes('safety asst');
};

const isSafetySuperintendentUser = (user) => {
  const roleText = normalizeRoleText(user?.staffDesignation || user?.designation);
  const loginRole = String(user?.loginRole || '').toLowerCase();
  return loginRole === 'safety-supt' || roleText.includes('safety superintendent') || roleText.includes('safety supt');
};

const isSafetyManagerUser = (user) => {
  const roleText = normalizeRoleText(user?.staffDesignation || user?.designation);
  const loginRole = String(user?.loginRole || '').toLowerCase();
  return loginRole === 'safety-manager' || roleText.includes('safety manager');
};

const isDpaUser = (user) => {
  const roleText = normalizeRoleText(user?.staffDesignation || user?.designation);
  const loginRole = String(user?.loginRole || '').toLowerCase();
  return loginRole === 'dpa' || roleText === 'dpa' || roleText.includes('designated person ashore');
};

const isQhseManagerUser = (user) => {
  const roleText = normalizeRoleText(user?.staffDesignation || user?.designation);
  const loginRole = String(user?.loginRole || '').toLowerCase();
  return loginRole === 'qhse-manager' || roleText.includes('qhse manager');
};

const isVettingCoordinatorUser = (user) => {
  const roleText = normalizeRoleText(user?.staffDesignation || user?.designation);
  const loginRole = String(user?.loginRole || '').toLowerCase();
  return loginRole === 'vetting-coordinator' || roleText.includes('vetting');
};

const isPscCoordinatorUser = (user) => {
  const roleText = normalizeRoleText(user?.staffDesignation || user?.designation);
  const loginRole = String(user?.loginRole || '').toLowerCase();
  return loginRole === 'psc-coordinator' || roleText.includes('psc coordinator') || (roleText.includes('psc') && roleText.includes('coordinator'));
};

const isEnvComplianceOfficerUser = (user) => {
  const roleText = normalizeRoleText(user?.staffDesignation || user?.designation);
  const loginRole = String(user?.loginRole || '').toLowerCase();
  return loginRole === 'env-compliance-officer' || roleText.includes('environment compliance') || (roleText.includes('environment') && roleText.includes('officer'));
};

const isHrDirectorUser = (user) => {
  const roleText = normalizeRoleText(user?.staffDesignation || user?.designation);
  const loginRole = String(user?.loginRole || '').toLowerCase();
  return loginRole === 'hr-director' || roleText === 'hr director' || roleText.includes('hr director');
};

const isFleetDirectorUser = (user) => {
  const roleText = normalizeRoleText(user?.staffDesignation || user?.designation);
  const loginRole = String(user?.loginRole || '').toLowerCase();
  return loginRole === 'fleet-director' || roleText === 'fleet director' || roleText.includes('fleet director');
};

const isMdDirectorUser = (user) => {
  const roleText = normalizeRoleText(user?.staffDesignation || user?.designation);
  const loginRole = String(user?.loginRole || '').toLowerCase();
  if (isHrDirectorUser(user) || isFleetDirectorUser(user) || isTechDirectorUser(user)) return false;
  return (
    loginRole === 'md-director' ||
    roleText === 'md' ||
    roleText.includes('managing director') ||
    (roleText.includes('director') && !roleText.includes('fleet') && !roleText.includes('hr')) ||
    roleText === 'ceo'
  );
};

const isCrewingManagerUser = (user) => {
  const roleText = normalizeRoleText(user?.staffDesignation || user?.designation);
  const loginRole = String(user?.loginRole || '').toLowerCase();
  return loginRole === 'crewing-manager' || roleText.includes('crewing manager') || roleText.includes('crew manager');
};

const isCrewSuperintendentUser = (user) => {
  const roleText = normalizeRoleText(user?.staffDesignation || user?.designation);
  const loginRole = String(user?.loginRole || '').toLowerCase();
  if (isTechSuperintendentUser(user) || isMarineSuperintendentUser(user)) return false;
  return loginRole === 'crew-supt' || roleText.includes('crew superintendent') || roleText.includes('crew supt');
};

const isCrewingOfficerUser = (user) => {
  const roleText = normalizeRoleText(user?.staffDesignation || user?.designation);
  const loginRole = String(user?.loginRole || '').toLowerCase();
  return (
    loginRole === 'crewing-officer' ||
    roleText.includes('crewing officer') ||
    roleText.includes('crew officer') ||
    roleText.includes('senior officer') ||
    roleText.includes('senior crewing')
  );
};

const isCrewingAssistantUser = (user) => {
  const roleText = normalizeRoleText(user?.staffDesignation || user?.designation);
  const loginRole = String(user?.loginRole || '').toLowerCase();
  const currentName = normalizeRoleText(user?.staffName || user?.fullName || '');
  return (
    loginRole === 'crewing-asst' ||
    roleText.includes('crewing assistant') ||
    roleText.includes('crewing asst') ||
    roleText.includes('crew assistant') ||
    roleText.includes('crew asst') ||
    currentName.includes('crewing asst') ||
    currentName.includes('crewing assistant')
  );
};

const isOpsManagerUser = (user) => {
  const roleText = normalizeRoleText(user?.staffDesignation || user?.designation);
  return user?.loginRole === 'ops-manager' || roleText.includes('ops manager');
};

const isTechDirectorUser = (user) => {
  const roleText = normalizeRoleText(user?.staffDesignation || user?.designation);
  if (isOpsManagerUser(user)) return false;
  return user?.loginRole === 'tech-director' || roleText.includes('tech director');
};

const isQhseStaffUser = (user) => {
  const roleText = normalizeRoleText(user?.staffDesignation || user?.designation);
  const loginRole = String(user?.loginRole || '').toLowerCase();
  const departmentCategory = String(user?.departmentCategory || user?.category || '').toLowerCase();
  if (
    isFleetSafetyOfficerUser(user) ||
    isSafetyAssistantUser(user) ||
    isSafetySuperintendentUser(user) ||
    isSafetyManagerUser(user) ||
    isDpaUser(user) ||
    isQhseManagerUser(user) ||
    isVettingCoordinatorUser(user) ||
    isPscCoordinatorUser(user) ||
    isEnvComplianceOfficerUser(user)
  ) return false;
  return (
    [
      'dpa',
      'qhse-manager',
      'vetting-coordinator',
      'psc-coordinator',
      'env-compliance-officer',
    ].includes(loginRole) ||
    roleText.includes('dpa') ||
    roleText.includes('designated person ashore') ||
    roleText.includes('safety') ||
    roleText.includes('qhse') ||
    roleText.includes('vetting') ||
    roleText.includes('psc') ||
    roleText.includes('compliance officer') ||
    departmentCategory === 'administration' ||
    departmentCategory === 'qhse'
  );
};

const ClientRoutes = () => {
  const { user } = useAuth();

  if (isFleetSafetyOfficerUser(user)) {
    return (
      <Routes>
        <Route path="change-password" element={<StaffChangePassword />} />
        <Route path="fleet-safety-officer/*" element={<FleetSafetyOfficerPortal />} />
        <Route path="dashboard" element={<Navigate to="/client/fleet-safety-officer/dash" replace />} />
        <Route path="*" element={<Navigate to="/client/fleet-safety-officer/dash" replace />} />
      </Routes>
    );
  }

  if (isSafetyAssistantUser(user)) {
    return (
      <Routes>
        <Route path="change-password" element={<StaffChangePassword />} />
        <Route path="safety-assistant/*" element={<SafetyAssistantPortal />} />
        <Route path="dashboard" element={<Navigate to="/client/safety-assistant/dash" replace />} />
        <Route path="*" element={<Navigate to="/client/safety-assistant/dash" replace />} />
      </Routes>
    );
  }

  if (isSafetySuperintendentUser(user)) {
    return (
      <Routes>
        <Route path="change-password" element={<StaffChangePassword />} />
        <Route path="safety-superintendent/*" element={<SafetySuperintendentPortal />} />
        <Route path="dashboard" element={<Navigate to="/client/safety-superintendent/dash" replace />} />
        <Route path="*" element={<Navigate to="/client/safety-superintendent/dash" replace />} />
      </Routes>
    );
  }

  if (isSafetyManagerUser(user)) {
    return (
      <Routes>
        <Route path="change-password" element={<StaffChangePassword />} />
        <Route path="safety-manager/*" element={<SafetyManagerPortal />} />
        <Route path="dashboard" element={<Navigate to="/client/safety-manager/dash" replace />} />
        <Route path="*" element={<Navigate to="/client/safety-manager/dash" replace />} />
      </Routes>
    );
  }

  if (isDpaUser(user)) {
    return <RankPortalClientRoutes slug="dpa" defaultScreen="dash" Portal={DPAPortal} ChangePassword={StaffChangePassword} />;
  }
  if (isQhseManagerUser(user)) {
    return <RankPortalClientRoutes slug="qhse-manager" defaultScreen="qm-overview" Portal={QhseManagerPortal} ChangePassword={StaffChangePassword} />;
  }
  if (isVettingCoordinatorUser(user)) {
    return <RankPortalClientRoutes slug="vetting-coordinator" defaultScreen="vc-overview" Portal={VettingCoordinatorPortal} ChangePassword={StaffChangePassword} />;
  }
  if (isPscCoordinatorUser(user)) {
    return <RankPortalClientRoutes slug="psc-coordinator" defaultScreen="psc-overview" Portal={PscCoordinatorPortal} ChangePassword={StaffChangePassword} />;
  }
  if (isEnvComplianceOfficerUser(user)) {
    return <RankPortalClientRoutes slug="env-compliance-officer" defaultScreen="eco-overview" Portal={EnvComplianceOfficerPortal} ChangePassword={StaffChangePassword} />;
  }

  if (isHrDirectorUser(user)) {
    return <RankPortalClientRoutes slug="hr-director" defaultScreen="dashboard" Portal={HRDirectorPortal} ChangePassword={StaffChangePassword} />;
  }
  if (isFleetDirectorUser(user)) {
    return <RankPortalClientRoutes slug="fleet-director" defaultScreen="dashboard" Portal={FleetDirectorPortal} ChangePassword={StaffChangePassword} />;
  }
  if (isMdDirectorUser(user)) {
    return <RankPortalClientRoutes slug="md-director" defaultScreen="dashboard" Portal={MDDirectorPortal} ChangePassword={StaffChangePassword} />;
  }
  if (isCrewingManagerUser(user)) {
    return <RankPortalClientRoutes slug="crewing-manager" defaultScreen="s-dash" Portal={CrewingManagerPortalDashboard} ChangePassword={StaffChangePassword} />;
  }
  if (isCrewSuperintendentUser(user)) {
    return <RankPortalClientRoutes slug="crew-supt" defaultScreen="s-dash" Portal={CrewSuperintendentPortal} ChangePassword={StaffChangePassword} />;
  }
  if (isCrewingOfficerUser(user)) {
    return <RankPortalClientRoutes slug="crewing-officer" defaultScreen="s-dash" Portal={CrewingOfficerPortal} ChangePassword={StaffChangePassword} />;
  }
  if (isCrewingAssistantUser(user)) {
    return <RankPortalClientRoutes slug="crewing-asst" defaultScreen="s-dashboard" Portal={CrewingAssistantPortal} ChangePassword={StaffChangePassword} />;
  }
  if (isOpsManagerUser(user)) {
    return <RankPortalClientRoutes slug="ops-manager" defaultScreen="ops-portal" Portal={OpsManagerPortal} ChangePassword={StaffChangePassword} />;
  }
  if (isTechDirectorUser(user)) {
    return <RankPortalClientRoutes slug="tech-director" defaultScreen="td-portal" Portal={TechDirectorPortal} ChangePassword={StaffChangePassword} />;
  }

  if (isQhseStaffUser(user)) {
    return (
      <Routes>
        <Route path="change-password" element={<StaffChangePassword />} />
        <Route path="dashboard" element={<ClientDashboard />} />
        <Route path="*" element={<Navigate to="/client/dashboard" replace />} />
      </Routes>
    );
  }

  if (isMarineSuperintendentUser(user)) {
    return <RankPortalClientRoutes slug="marine-superintendent" defaultScreen="ms-portal" Portal={MarineSuperintendentPortal} ChangePassword={StaffChangePassword} />;
  }

  if (isTechSuperintendentUser(user)) {
    return <RankPortalClientRoutes slug="tech-superintendent" defaultScreen="ts-portal" Portal={TechSuperintendentPortal} ChangePassword={StaffChangePassword} />;
  }

  if (isPortCaptainUser(user)) {
    return <RankPortalClientRoutes slug="port-captain" defaultScreen="pc-portal" Portal={PortCaptainPortal} ChangePassword={StaffChangePassword} />;
  }

  if (isPortEngineerUser(user)) {
    return <RankPortalClientRoutes slug="port-engineer" defaultScreen="to-portal" Portal={PortEngineerPortal} ChangePassword={StaffChangePassword} />;
  }

  if (isDexCentralRbacUser(user)) {
    return <RankPortalClientRoutes slug="dexcentral-rbac" defaultScreen="dashboard" Portal={DexCentralRbacPortal} ChangePassword={StaffChangePassword} />;
  }

  return (
    <Routes>
      <Route path="change-password" element={<StaffChangePassword />} />
      <Route path="portal" element={<ClientPortal />} />
      <Route path="dashboard" element={<ClientDashboard />} />
      <Route path="staff-monitor" element={<StaffMonitor />} />
      <Route path="vessel-outbound-data" element={<StaffVesselOutboundData />} />
      <Route path="vessel-locations" element={<VesselLocations />} />
      <Route path="my-fleet" element={<MyFleet />} />
      <Route path="my-fleet/planner" element={<CrewVisualPlanner />} />
      <Route path="my-fleet/notifications" element={<ClientNotifications />} />
      <Route path="my-fleet/vessel/:vesselId" element={<VesselCrewList />} />
      <Route path="crew/schedule" element={<CrewSchedule />} />
      <Route path="crew/rest-hours" element={<RestHours />} />
      <Route path="crew/portal" element={<CrewPortal />} />
      <Route path="crew/profile" element={<ClientCrewProfileList />} />
      <Route path="crew/profile/view/:crewId" element={<ClientCrewProfile />} />
      <Route path="crew/register" element={<ClientCrewRegistration />} />
      <Route path="crew/crewing" element={<SuperintendentPortal />} />
      <Route path="requests" element={<ClientRequests />} />
      <Route path="unlock-requests" element={<ClientUnlockRequests />} />
      <Route path="flight-requests" element={<FlightRequestsList />} />
      <Route path="flight-request" element={<CrewFlightRequest />} />
      <Route path="notifications" element={<ClientNotifications />} />
      <Route path="maintenance" element={<ClientMaintenanceGuard><ClientMaintenanceDashboard /></ClientMaintenanceGuard>} />
      {/* Client Payroll Routes */}
      <Route path="payroll" element={<PayrollDashboard />} />
      <Route path="payroll/dashboard" element={<PayrollDashboard />} />
      <Route path="payroll/profiles" element={<EmployeePayrollProfiles />} />
      <Route path="payroll/runs" element={<PayrollRuns />} />
      <Route path="payroll/runs/:id" element={<PayrollRunDetail />} />
      <Route path="payroll/payslips" element={<Payslips />} />
      <Route path="payroll/reports" element={<PayrollReports />} />
      <Route path="payroll/settings" element={<PayrollSettings />} />
      <Route path="payroll/salary-structures" element={<SalaryStructures />} />
      <Route path="payroll/employee" element={<EmployeeSelfService />} />
      {/* Maintenance Routes - guarded by Maintenance (MOMS & PMS) permissions */}
      <Route path="maintenance/dashboard" element={<ClientMaintenanceGuard><ClientMaintenanceDashboard /></ClientMaintenanceGuard>} />
      <Route path="maintenance/work-orders" element={<ClientMaintenanceGuard><WorkOrders /></ClientMaintenanceGuard>} />
      <Route path="maintenance/engine-logs" element={<ClientMaintenanceGuard><EngineLogs /></ClientMaintenanceGuard>} />
      <Route path="maintenance/incidents" element={<ClientMaintenanceGuard><IncidentReports /></ClientMaintenanceGuard>} />
      <Route path="maintenance/equipment" element={<ClientMaintenanceGuard><ClientEquipmentRoute /></ClientMaintenanceGuard>} />
      <Route path="maintenance/scheduler" element={<ClientMaintenanceGuard><MaintenanceScheduler /></ClientMaintenanceGuard>} />
      <Route path="maintenance/inventory" element={<ClientMaintenanceGuard><SpareParts /></ClientMaintenanceGuard>} />
      <Route path="maintenance/compliance" element={<ClientMaintenanceGuard><ComplianceTracker /></ClientMaintenanceGuard>} />
      <Route path="maintenance/compliance-detail" element={<ClientMaintenanceGuard><ComplianceScoreDetail /></ClientMaintenanceGuard>} />
      <Route path="maintenance/safety-detail" element={<ClientMaintenanceGuard><SafetyScoreDetail /></ClientMaintenanceGuard>} />
      <Route path="maintenance/reports" element={<ClientMaintenanceGuard><ClientMaintenanceDashboard /></ClientMaintenanceGuard>} />
      <Route path="maintenance/reports-download" element={<ClientMaintenanceGuard requireDownloadReports><ReportsDownload /></ClientMaintenanceGuard>} />
      <Route path="maintenance/client-approvals" element={<ClientMaintenanceGuard><ClientWorkOrderApprovals /></ClientMaintenanceGuard>} />
      <Route path="profile" element={<ClientProfile />} />
      <Route path="*" element={<Navigate to="/client/portal" replace />} />
    </Routes>
  );
};

// Operation Routes (limited: Dashboard, Vessel Location, Browse Crew, My Fleet view-only, My Request, Flight Request, Maintenance all tabs)
const OperationRoutes = () => (
  <Routes>
    <Route path="change-password" element={<StaffChangePassword />} />
    <Route path="dashboard" element={<ClientDashboard />} />
    <Route path="vessel-locations" element={<VesselLocations />} />
    <Route path="portal" element={<ClientPortal />} />
    <Route path="my-fleet" element={<MyFleet />} />
    <Route path="my-fleet/planner" element={<CrewVisualPlanner />} />
    <Route path="my-fleet/vessel/:vesselId" element={<VesselCrewList />} />
    <Route path="crew/schedule" element={<CrewSchedule />} />
    <Route path="crew/profile" element={<ClientCrewProfileList />} />
    <Route path="crew/profile/view/:crewId" element={<ClientCrewProfile />} />
    <Route path="requests" element={<ClientRequests />} />
    <Route path="flight-requests" element={<FlightRequestsList />} />
    <Route path="flight-request" element={<CrewFlightRequest />} />
    <Route path="maintenance" element={<ClientMaintenanceGuard><ClientMaintenanceDashboard /></ClientMaintenanceGuard>} />
    <Route path="maintenance/dashboard" element={<ClientMaintenanceGuard><ClientMaintenanceDashboard /></ClientMaintenanceGuard>} />
    <Route path="maintenance/work-orders" element={<ClientMaintenanceGuard><WorkOrders /></ClientMaintenanceGuard>} />
    <Route path="maintenance/engine-logs" element={<ClientMaintenanceGuard><EngineLogs /></ClientMaintenanceGuard>} />
    <Route path="maintenance/incidents" element={<ClientMaintenanceGuard><IncidentReports /></ClientMaintenanceGuard>} />
    <Route path="maintenance/equipment" element={<ClientMaintenanceGuard><EquipmentTree /></ClientMaintenanceGuard>} />
    <Route path="maintenance/scheduler" element={<ClientMaintenanceGuard><MaintenanceScheduler /></ClientMaintenanceGuard>} />
    <Route path="maintenance/inventory" element={<ClientMaintenanceGuard><SpareParts /></ClientMaintenanceGuard>} />
    <Route path="maintenance/compliance" element={<ClientMaintenanceGuard><ComplianceTracker /></ClientMaintenanceGuard>} />
    <Route path="maintenance/compliance-detail" element={<ClientMaintenanceGuard><ComplianceScoreDetail /></ClientMaintenanceGuard>} />
    <Route path="maintenance/safety-detail" element={<ClientMaintenanceGuard><SafetyScoreDetail /></ClientMaintenanceGuard>} />
    <Route path="maintenance/reports" element={<ClientMaintenanceGuard><ClientMaintenanceDashboard /></ClientMaintenanceGuard>} />
    <Route path="maintenance/reports-download" element={<ClientMaintenanceGuard requireDownloadReports><ReportsDownload /></ClientMaintenanceGuard>} />
    <Route path="maintenance/client-approvals" element={<ClientMaintenanceGuard><ClientWorkOrderApprovals /></ClientMaintenanceGuard>} />
    <Route path="profile" element={<ClientProfile />} />
    <Route path="*" element={<Navigate to="/operation/dashboard" replace />} />
  </Routes>
);

// Protected Route Component
const ProtectedRoute = ({ children, userType }) => {
  const { user, userType: currentUserType, loading } = useAuth();
  const location = useLocation();

  // Show loading spinner while checking authentication
  if (loading) {
    return (

      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    if (getAuthToken() || readAuthSession()?.user) {
      return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Restoring session...</p>
          </div>
        </div>
      );
    }
    if (userType === 'client') return <Navigate to="/client/login" />;
    if (userType === 'vessel') return <Navigate to="/vessel/login" />;
    if (userType === 'operation') return <Navigate to="/operation/login" />;
    return <Navigate to="/admin/login" />;
  }

  const isSuperAdminUser = (u) =>
    u && (u.role === 'super_admin' || u.role === 'Super Admin' || u.email === 'superadmin@gmail.com');

  if (userType && currentUserType !== userType && !isSuperAdminUser(user)) {
    return <Navigate to="/" />;
  }

  if (
    user &&
    (currentUserType === 'client' || currentUserType === 'operation') &&
    user.isStaff &&
    user.mustChangePassword &&
    location.pathname !== '/client/change-password' &&
    location.pathname !== '/operation/change-password'
  ) {
    return (
      <Navigate
        to={currentUserType === 'operation' ? '/operation/change-password' : '/client/change-password'}
        replace
      />
    );
  }

  return children;
};

const TechnicalHubRoute = ({ children }) => {
  const { user, userType, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (canAccessTechnicalHub({ user, userType })) {
    return children;
  }

  return <Navigate to="/client/login" replace />;
};

// Redirect authenticated users away from auth pages,
// unless explicitly forcing a fresh login with ?force=1.
const PublicAuthRoute = ({ children }) => {
  const { user, userType, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  const params = new URLSearchParams(location.search || '');
  const forceFreshLogin = params.get('force') === '1';
  if (!user || forceFreshLogin) return children;

  if (userType === 'client' && isTechnicalHubUser(user)) {
    return <Navigate to="/technical/hub" replace />;
  }
  if (userType === 'client') return <Navigate to="/client/dashboard" replace />;
  if (userType === 'vessel') return <Navigate to="/vessel/dashboard" replace />;
  if (userType === 'operation') return <Navigate to="/technical/hub" replace />;
  return <Navigate to="/admin/dashboard" replace />;
};

const LAST_PORTAL_TAB_KEY = 'DexCentral:lastPortalTab';

const isPortalPath = (pathname = '') =>
  pathname.startsWith('/admin') ||
  pathname.startsWith('/client') ||
  pathname.startsWith('/operation') ||
  pathname.startsWith('/technical') ||
  pathname.startsWith('/vessel') ||
  pathname.startsWith('/superadmin');

const BackToLastPortalTabGuard = () => {
  const { user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const navigationType = useNavigationType();

  useEffect(() => {
    if (!user) {
      sessionStorage.removeItem(LAST_PORTAL_TAB_KEY);
      return;
    }

    if (!isPortalPath(location.pathname)) return;

    const fullPath = `${location.pathname}${location.search || ''}${location.hash || ''}`;
    sessionStorage.setItem(LAST_PORTAL_TAB_KEY, fullPath);
  }, [user, location.pathname, location.search, location.hash]);

  useEffect(() => {
    if (!user) return;
    if (location.pathname !== '/') return;
    if (navigationType !== 'POP') return;

    const previousTab = sessionStorage.getItem(LAST_PORTAL_TAB_KEY);
    if (!previousTab || previousTab === '/') return;

    navigate(previousTab, { replace: true });
  }, [user, location.pathname, navigationType, navigate]);

  return null;
};


const GlobalMaintenanceGuard = ({ children }) => {
  const { user } = useAuth();
  const location = useLocation();
  const { isMaintenanceActive, maintenanceMessage } = useMaintenanceStatus(user);

  // 1. Recovery gateway /superadmin is NEVER blocked
  if (location.pathname.startsWith('/superadmin')) {
    return children;
  }

  // 2. Super Admin user is NEVER blocked
  if (isSuperAdminUser(user)) {
    return children;
  }

  // 3. Normal users/visitors see HTTP 503 MaintenanceModeScreen
  if (isMaintenanceActive) {
    return <MaintenanceModeScreen customMessage={maintenanceMessage} />;
  }

  return children;
};

// Keeps the crash reporter's user (ID and role only) in step with the login.
const CrashReportingUserSync = () => {
  const { user } = useAuth();
  useEffect(() => {
    setCrashUser(user);
  }, [user]);
  return null;
};

function App() {
  return (
    <AuthProvider>
      <Router
        future={{
          v7_startTransition: true,
          v7_relativeSplatPath: true
        }}
      >
        <ConfirmProvider>
        <CrashReportingUserSync />
        <BackToLastPortalTabGuard />
        <ScrollToTop />
        <DateInputEnhancer />
        <div className="min-h-screen bg-gray-50">
          <FormDialogHost />
          <Toaster
            position="top-right"
            containerStyle={{
              zIndex: 10001,
              position: 'fixed',
            }}
            toastOptions={{
              duration: 5000,
              style: {
                background: '#363636',
                color: '#fff',
                zIndex: 10001,
                position: 'relative',
              },
              error: {
                duration: 6000,
                style: {
                  background: '#dc2626',
                  color: '#fff',
                  zIndex: 10001,
                  position: 'relative',
                },
              },
              success: {
                duration: 4000,
                style: {
                  background: '#10b981',
                  color: '#fff',
                  zIndex: 10001,
                  position: 'relative',
                },
              },
            }}
          />

          <Suspense fallback={
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
              <div className="text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
                <p className="mt-4 text-gray-600">Loading...</p>
              </div>
            </div>
          }>
            <GlobalMaintenanceGuard>
            <AppErrorBoundary>
            <Routes>
              {process.env.NODE_ENV === 'development' && (
                <Route path="/dev/portal-template/*" element={<TemplatePortal />} />
              )}
              <Route path="/risk-compliance/*" element={<RiskCompliancePortal />} />
              {RiskPreview && <Route path="/dev/risk/*" element={<RiskPreview />} />}
              <Route path="/finance/*" element={<FinancePortal />} />
              <Route path="/purchasing/*" element={<PurchasingPortal />} />
              {FinancePreview && <Route path="/dev/finance/*" element={<FinancePreview />} />}
              {OnboardPreview && <Route path="/dev/onboard/*" element={<OnboardPreview />} />}
              <Route path="/client-admin/*" element={<ClientAdminPortal />} />
              <Route path="/forms/*" element={<FormsPortal />} />
              {/* Public Routes */}
              <Route path="/" element={<WebsiteHome />} />
              <Route path="/index.html" element={<Navigate to="/" replace />} />
              <Route path="/modules" element={<WebsiteModules />} />
              <Route path="/modules.html" element={<Navigate to="/modules" replace />} />
              <Route path="/platform" element={<WebsitePlatform />} />
              <Route path="/platform.html" element={<Navigate to="/platform" replace />} />
              <Route path="/pricing" element={<WebsitePricing />} />
              <Route path="/pricing.html" element={<Navigate to="/pricing" replace />} />
              <Route
                path="/login"
                element={
                  <PublicAuthRoute>
                    <DexCentralLogin />
                  </PublicAuthRoute>
                }
              />
              <Route path="/track-application" element={<TrackApplication />} />
              <Route
                path="/admin/login"
                element={
                  <PublicAuthRoute>
                    <AdminLogin />
                  </PublicAuthRoute>
                }
              />
              <Route
                path="/client/login"
                element={
                  <PublicAuthRoute>
                    <ClientLogin />
                  </PublicAuthRoute>
                }
              />
              <Route
                path="/vessel/login"
                element={
                  <PublicAuthRoute>
                    <VesselLogin />
                  </PublicAuthRoute>
                }
              />
              <Route
                path="/operation/login"
                element={
                  <PublicAuthRoute>
                    <OperationLogin />
                  </PublicAuthRoute>
                }
              />
              <Route
                path="/partner/login"
                element={
                  <PublicAuthRoute>
                    <ExternalPartnerLogin />
                  </PublicAuthRoute>
                }
              />
              <Route path="/partner/dashboard" element={<ExternalPartnerDashboard />} />

              {/* Super Admin Control Panel Route - Accessible only at /superadmin */}
              <Route path="/superadmin/*" element={<SuperAdminApp />} />

              {/* Admin Routes */}
              <Route
                path="/admin/*"
                element={
                  <ProtectedRoute userType="admin">
                    <NotificationProvider>
                      <SidebarProvider type="admin">
                        <UrgentCrewProvider>
                          <AdminRoutes />
                        </UrgentCrewProvider>
                      </SidebarProvider>
                    </NotificationProvider>
                  </ProtectedRoute>
                }
              />

              {/* Client Routes */}
              <Route
                path="/client/*"
                element={
                  <ProtectedRoute userType="client">
                    <NotificationProvider>
                      <SidebarProvider type="client">
                        <ClientRoutes />
                      </SidebarProvider>
                    </NotificationProvider>
                  </ProtectedRoute>
                }
              />

              {/* Vessel: TechDex PMS full viewport — must be before /vessel/* */}
              <Route
                path="/vessel/techdex-pms"
                element={
                  <ProtectedRoute userType="vessel">
                    <Suspense fallback={null}>
                      <TechDexPms />
                    </Suspense>
                  </ProtectedRoute>
                }
              />

              {/* Vessel: equipment tree full viewport (no sidebar) — must be before /vessel/* */}
              <Route
                path="/vessel/pms/equipment-tree/standalone"
                element={
                  <ProtectedRoute userType="vessel">
                    <SidebarProvider type="vessel">
                      <VesselEquipmentPMSStandalone />
                    </SidebarProvider>
                  </ProtectedRoute>
                }
              />

              {/* Vessel Routes - provide SidebarProvider so vessel pages using useSidebar work */}
              <Route
                path="/vessel/*"
                element={
                  <ProtectedRoute userType="vessel">
                    <SidebarProvider type="vessel">
                      <VesselDashboard />
                    </SidebarProvider>
                  </ProtectedRoute>
                }
              />

              {/* Operations & Technical Hub — separate vessel-like landing */}
              <Route
                path="/technical/hub"
                element={
                  <TechnicalHubRoute>
                    <Suspense fallback={null}>
                      <TechnicalHubDashboard />
                    </Suspense>
                  </TechnicalHubRoute>
                }
              />

              {/* Operation Routes - same client APIs, limited sidebar (view-only My Fleet, all Maintenance) */}
              <Route
                path="/operation/*"
                element={
                  <ProtectedRoute userType="operation">
                    <PortalProvider basePath="/operation" Sidebar={OperationSidebar}>
                      <NotificationProvider>
                        <SidebarProvider type="client">
                          <OperationRoutes />
                        </SidebarProvider>
                      </NotificationProvider>
                    </PortalProvider>
                  </ProtectedRoute>
                }
              />

              {/* Operations Manager Portal — standalone self-contained portal */}
              <Route
                path="/operation/ops-manager-portal"
                element={
                  <ProtectedRoute userType="operation">
                    <Suspense fallback={null}>
                      <OpsManagerPortal />
                    </Suspense>
                  </ProtectedRoute>
                }
              />

              {/* Catch all route */}
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
            </AppErrorBoundary>
          </GlobalMaintenanceGuard>
          </Suspense>
        </div>
        </ConfirmProvider>
      </Router>
    </AuthProvider>
  );
}

export default App;


