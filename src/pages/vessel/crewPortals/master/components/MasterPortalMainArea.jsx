import React from 'react';
import { MASTER } from '../../../../../components/onboard/roles';
import PermitsToSign from '../../../../../portals/onboard/PermitsToSign';
import PortalInboxScreen from '../../shared/PortalInboxScreen';
import ShipRecordScreens from '../../shared/ShipRecordScreens';
import { isExample } from '../../shared/shipRecords';
import PortalVesselChip from '../../shared/PortalVesselChip';
import { PortalScreen } from '../../shared';
import MasterPortalModals from './MasterPortalModals';
import FamiliarizationScreen from '../../shared/VesselTrainingScreen';
import MedicalProvisionsScreen from '../../../../../components/medical/MedicalProvisionsScreen';
import {
  CrewOnBoardScreen,
  CrewProfileScreen,
  WatchScheduleScreen,
  MusterListScreen,
  CabinsScreen,
  CrewChangeScreen,
  MasterShoreAccommodationScreen,
  EmergencyScreen,
  PscScreen,
  SireScreen,
  VoyageScreen,
  PortOpsScreen,
  ShipCertsScreen,
  CrewDocsScreen,
  OrdersScreen,
  MarpolScreen,
  WelfareScreen,
  GrievanceScreen,
  ShoreCommScreen,
  SuptLinkScreen,
  DpaLinkScreen,
  CrewingLinkScreen,
  CircularsScreen,
  PmsOverviewScreen,
  StoresScreen,
  BudgetScreen,
  MonthlyReportScreen,
  VoyageReportScreen,
  AiAlertsScreen,
  AiAssistScreen,
  SettingsScreen,
  AuditLogScreen,
  PmsLoginHistoryScreen,
} from '../pages';

const MasterMedicalScreen = () => (
  <MedicalProvisionsScreen
    portalRole="master"
    canWrite={true}
    title="Onboard Medical & Crew Execution"
    subtitle="Own vessel records (server-side scoped) — Execute completion with automatic cascade"
    defaultTab="overview"
  />
);

const SCREEN_MAP = {
  's-crewonboard': CrewOnBoardScreen,
  's-crewprofile': CrewProfileScreen,
  's-watchschedule': WatchScheduleScreen,
  's-musterlist': MusterListScreen,
  's-cabins': CabinsScreen,
  's-crewchange': CrewChangeScreen,
  's-shoreaccommodation': MasterShoreAccommodationScreen,
  's-familiarization': FamiliarizationScreen,
  's-emergency': EmergencyScreen,
  's-psc': PscScreen,
  's-sire': SireScreen,
  's-voyage': VoyageScreen,
  's-portops': PortOpsScreen,
  's-shipcerts': ShipCertsScreen,
  's-crewdocs': CrewDocsScreen,
  's-orders': OrdersScreen,
  's-marpol': MarpolScreen,
  's-medical': MasterMedicalScreen,
  's-welfare': WelfareScreen,
  's-grievance': GrievanceScreen,
  's-shorecomm': ShoreCommScreen,
  's-suptlink': SuptLinkScreen,
  's-dpalink': DpaLinkScreen,
  's-crewinglink': CrewingLinkScreen,
  's-circulars': CircularsScreen,
  's-pms': PmsOverviewScreen,
  's-stores': StoresScreen,
  's-budget': BudgetScreen,
  's-monthlyreport': MonthlyReportScreen,
  's-voyagereport': VoyageReportScreen,
  's-aialerts': AiAlertsScreen,
  's-aiassist': AiAssistScreen,
  's-settings': SettingsScreen,
  's-auditlog': AuditLogScreen,
  's-pmsloginhistory': PmsLoginHistoryScreen,
};

const SCREENS_WITH_HANDLERS = new Set(Object.keys(SCREEN_MAP));

const MasterPortalMainArea = ({
  session,
  portalHandlers,
  contentRef,
  pageTitle,
  sessionInfo,
  handleRootClick,
}) => {
  const { activeScreen, activeModal, onCloseModal, onNav } = portalHandlers;

  return (
    <div className="main" onClick={handleRootClick}>
      <div className="topbar">
        <h2 id="page-title">{pageTitle}</h2>
        <div className="topbar-actions">
          <button
            type="button"
            className="pms-history-topbar-btn"
            onClick={() => onNav('s-pmsloginhistory')}
            title="View PMS login and logout history"
          >
            <span className="pms-history-topbar-btn-icon" aria-hidden>
              <i className="fa-solid fa-clock-rotate-left" />
            </span>
            <span className="pms-history-topbar-btn-label">PMS Login History</span>
          </button>
          <div className="tright" id="topbar-user">
            <PortalVesselChip vessel={sessionInfo.vessel} compact />
            <i className="fa-solid fa-bell" style={{ fontSize: '18px', color: 'var(--text2)', cursor: 'pointer' }} aria-hidden />
            <i className="fa-solid fa-circle-user" style={{ fontSize: '28px', color: 'var(--brand)', cursor: 'pointer' }} aria-hidden />
          </div>
        </div>
      </div>

      <div className="content" ref={contentRef}>
        {Object.entries(SCREEN_MAP).filter(([screenId]) => portalHandlers.canOpen(screenId)).map(([screenId, ScreenComponent]) => (
          <PortalScreen key={screenId} id={screenId} screenId={screenId} activeScreen={activeScreen} example={isExample('master', screenId)}>
            {SCREENS_WITH_HANDLERS.has(screenId) ? (
              <ScreenComponent portalHandlers={portalHandlers} />
            ) : (
              <ScreenComponent />
            )}
          </PortalScreen>
        ))}

        <PortalInboxScreen activeScreen={activeScreen} />
        <ShipRecordScreens portal="master" activeScreen={activeScreen}>
          {/* Signing with a PIN is on sample data only; real permits are accepted in the records below. */}
          {activeScreen === 's-ptw' && session?.demoLogin ? <PermitsToSign session={session} role={MASTER} /> : null}
        </ShipRecordScreens>
      </div>

      <MasterPortalModals activeModal={activeModal} onCloseModal={onCloseModal} />
    </div>
  );
};

export default MasterPortalMainArea;

