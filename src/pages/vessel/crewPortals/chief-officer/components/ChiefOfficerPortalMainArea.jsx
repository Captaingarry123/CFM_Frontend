import React from 'react';
import PortalInboxScreen from '../../shared/PortalInboxScreen';
import PortalRestHoursScreen from '../../shared/PortalRestHoursScreen';
import { PortalScreen } from '../../shared';
import ChiefOfficerPortalModals from './ChiefOfficerPortalModals';
import FamiliarizationScreen from '../../shared/VesselTrainingScreen';
import {
  DashboardScreen,
  PmsScreen,
  DeckCrewScreen,
  WatchScheduleScreen,
  CrewChangeScreen,
  AppraisalScreen,
  MusterListScreen,
  CabinsScreen,
  CargoScreen,
  LoadDischScreen,
  StabilityScreen,
  DangerousGoodsScreen,
  DeckMaintScreen,
  MooringScreen,
  StoresScreen,
  LsaFfaScreen,
  IsmScreen,
  DrillsScreen,
  PtwScreen,
  RiskScreen,
  IncidentsScreen,
  PscScreen,
  SireScreen,
  DeficiencyScreen,
  EmergencyScreen,
  MarpolScreen,
  VoyageScreen,
  PortOpsScreen,
  NoonScreen,
  ShipCertsScreen,
  OfficialLogScreen,
  OrdersScreen,
  MedicalScreen,
  WelfareScreen,
  GrievanceScreen,
  ShoreCommScreen,
  SuptLinkScreen,
  DpaChannelScreen,
  CircularsScreen,
  MonthlyReportScreen,
  VoyageReportScreen,
  SettingsScreen,
  MyProfileScreen,
  AuditLogScreen,
} from '../pages';

const SCREEN_MAP = {
  's-dash': DashboardScreen,
  's-pms': PmsScreen,
  's-deckcrew': DeckCrewScreen,
  's-watchschedule': WatchScheduleScreen,
  's-crewchange': CrewChangeScreen,
  's-familiarization': FamiliarizationScreen,
  's-appraisal': AppraisalScreen,
  's-musterlist': MusterListScreen,
  's-cabins': CabinsScreen,
  's-cargo': CargoScreen,
  's-loaddisch': LoadDischScreen,
  's-stability': StabilityScreen,
  's-dg': DangerousGoodsScreen,
  's-deckmaint': DeckMaintScreen,
  's-mooring': MooringScreen,
  's-stores': StoresScreen,
  's-lsaffa': LsaFfaScreen,
  's-ism': IsmScreen,
  's-drills': DrillsScreen,
  's-ptw': PtwScreen,
  's-risk': RiskScreen,
  's-incidents': IncidentsScreen,
  's-psc': PscScreen,
  's-sire': SireScreen,
  's-deficiency': DeficiencyScreen,
  's-emergency': EmergencyScreen,
  's-marpol': MarpolScreen,
  's-voyage': VoyageScreen,
  's-portops': PortOpsScreen,
  's-noon': NoonScreen,
  's-shipcerts': ShipCertsScreen,
  's-officiallog': OfficialLogScreen,
  's-orders': OrdersScreen,
  's-medical': MedicalScreen,
  's-welfare': WelfareScreen,
  's-grievance': GrievanceScreen,
  's-shorecomm': ShoreCommScreen,
  's-suptlink': SuptLinkScreen,
  's-dpachannel': DpaChannelScreen,
  's-circulars': CircularsScreen,
  's-monthlyreport': MonthlyReportScreen,
  's-voyagereport': VoyageReportScreen,
  's-settings': SettingsScreen,
  's-myprofile': MyProfileScreen,
  's-auditlog': AuditLogScreen,
};

const SCREENS_WITH_HANDLERS = new Set(Object.keys(SCREEN_MAP));

const ChiefOfficerPortalMainArea = ({
  portalHandlers,
  contentRef,
  pageTitle,
  handleRootClick,
}) => {
  const { activeScreen, activeModal } = portalHandlers;

  return (
    <div className="main" onClick={handleRootClick}>
      <div className="topbar">
        <h2 id="page-title">{pageTitle}</h2>
        <div className="topbar-actions">
          <span className="badge-role">C/O — Chief Officer</span>
          <span>
            <i className="fa-solid fa-bell" style={{ color: 'var(--text2)', cursor: 'pointer' }} aria-hidden />
          </span>
          <span className="tbadge">9</span>
          <span>
            <i className="fa-solid fa-circle-user" style={{ fontSize: '22px', color: 'var(--brand)', cursor: 'pointer' }} aria-hidden />
          </span>
          <button type="button" className="co-logout-btn" title="Sign out">
            <i className="fa-solid fa-right-from-bracket" aria-hidden />
            Logout
          </button>
        </div>
      </div>

      <div className="content" ref={contentRef}>
        {Object.entries(SCREEN_MAP).map(([screenId, ScreenComponent]) => (
          <PortalScreen key={screenId} id={screenId} screenId={screenId} activeScreen={activeScreen}>
            {SCREENS_WITH_HANDLERS.has(screenId) ? (
              <ScreenComponent portalHandlers={portalHandlers} />
            ) : (
              <ScreenComponent />
            )}
          </PortalScreen>
        ))}

        <PortalInboxScreen activeScreen={activeScreen} />
        <PortalRestHoursScreen portalHandlers={portalHandlers} />
      </div>

      <div className="modal-overlay" id="modal-overlay" />
      <ChiefOfficerPortalModals activeModal={activeModal} />
    </div>
  );
};

export default ChiefOfficerPortalMainArea;

