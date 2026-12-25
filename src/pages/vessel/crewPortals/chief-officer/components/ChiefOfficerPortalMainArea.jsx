import React from 'react';
import PortalInboxScreen from '../../shared/PortalInboxScreen';
import ShipRecordScreens from '../../shared/ShipRecordScreens';
import { isExample } from '../../shared/shipRecords';
import { PortalScreen } from '../../shared';
import ChiefOfficerPortalModals from './ChiefOfficerPortalModals';
import FamiliarizationScreen from '../../shared/VesselTrainingScreen';
import {
  PmsScreen,
  DeckCrewScreen,
  WatchScheduleScreen,
  CrewChangeScreen,
  MusterListScreen,
  CabinsScreen,
  CargoScreen,
  LoadDischScreen,
  StabilityScreen,
  DangerousGoodsScreen,
  DeckMaintScreen,
  MooringScreen,
  StoresScreen,
  PscScreen,
  SireScreen,
  EmergencyScreen,
  VoyageScreen,
  PortOpsScreen,
  ShipCertsScreen,
  OrdersScreen,
  MedicalScreen,
  WelfareScreen,
  GrievanceScreen,
  ShoreCommScreen,
  SuptLinkScreen,
  DpaChannelScreen,
  MonthlyReportScreen,
  VoyageReportScreen,
  SettingsScreen,
  MyProfileScreen,
  AuditLogScreen,
} from '../pages';

const SCREEN_MAP = {
  's-pms': PmsScreen,
  's-deckcrew': DeckCrewScreen,
  's-watchschedule': WatchScheduleScreen,
  's-crewchange': CrewChangeScreen,
  's-familiarization': FamiliarizationScreen,
  's-musterlist': MusterListScreen,
  's-cabins': CabinsScreen,
  's-cargo': CargoScreen,
  's-loaddisch': LoadDischScreen,
  's-stability': StabilityScreen,
  's-dg': DangerousGoodsScreen,
  's-deckmaint': DeckMaintScreen,
  's-mooring': MooringScreen,
  's-stores': StoresScreen,
  's-psc': PscScreen,
  's-sire': SireScreen,
  's-emergency': EmergencyScreen,
  's-voyage': VoyageScreen,
  's-portops': PortOpsScreen,
  's-shipcerts': ShipCertsScreen,
  's-orders': OrdersScreen,
  's-medical': MedicalScreen,
  's-welfare': WelfareScreen,
  's-grievance': GrievanceScreen,
  's-shorecomm': ShoreCommScreen,
  's-suptlink': SuptLinkScreen,
  's-dpachannel': DpaChannelScreen,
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
        {Object.entries(SCREEN_MAP).filter(([screenId]) => portalHandlers.canOpen(screenId)).map(([screenId, ScreenComponent]) => (
          <PortalScreen key={screenId} id={screenId} screenId={screenId} activeScreen={activeScreen} example={isExample('chief-officer', screenId)}>
            {SCREENS_WITH_HANDLERS.has(screenId) ? (
              <ScreenComponent portalHandlers={portalHandlers} />
            ) : (
              <ScreenComponent />
            )}
          </PortalScreen>
        ))}

        <PortalInboxScreen activeScreen={activeScreen} />
        <ShipRecordScreens portal="chief-officer" activeScreen={activeScreen} />
      </div>

      <div className="modal-overlay" id="modal-overlay" />
      <ChiefOfficerPortalModals activeModal={activeModal} />
    </div>
  );
};

export default ChiefOfficerPortalMainArea;

