import React from 'react';
import PortalInboxScreen from '../../shared/PortalInboxScreen';
import PortalRestHoursScreen from '../../shared/PortalRestHoursScreen';
import { PortalScreen } from '../../shared';
import SecondOfficerPortalModals from './SecondOfficerPortalModals';
import {
  DashboardScreen,
  PmsScreen,
  ChartsScreen,
  VoyageScreen,
  NavEquipScreen,
  BridgeEquipScreen,
  NautPubsScreen,
  WeatherScreen,
  WatchScheduleScreen,
  BridgeLogScreen,
  NightOrdersScreen,
  MedLockerScreen,
  MedLogScreen,
  MedEquipScreen,
  LsaScreen,
  FfaScreen,
  DrillsScreen,
  MarpolScreen,
  CertificatesScreen,
  FamiliarizationScreen,
  AppraisalScreen,
  DeficiencyScreen,
  IncidentsScreen,
  DailyReportScreen,
  ShoreCommScreen,
  AiAlertsScreen,
  SettingsScreen,
  CrewMoveScreen,
  CabinsScreen,
  EmergencyScreen,
  MyProfileScreen,
} from '../pages';

const SCREEN_MAP = {
  's-dash': DashboardScreen,
  's-pms': PmsScreen,
  's-charts': ChartsScreen,
  's-voyage': VoyageScreen,
  's-navequip': NavEquipScreen,
  's-bridgeequip': BridgeEquipScreen,
  's-nautpubs': NautPubsScreen,
  's-weather': WeatherScreen,
  's-watchsched': WatchScheduleScreen,
  's-bridgelog': BridgeLogScreen,
  's-nightorders': NightOrdersScreen,
  's-medlocker': MedLockerScreen,
  's-medlog': MedLogScreen,
  's-medequip': MedEquipScreen,
  's-lsa': LsaScreen,
  's-ffa': FfaScreen,
  's-drills': DrillsScreen,
  's-marpol': MarpolScreen,
  's-certs': CertificatesScreen,
  's-familiarization': FamiliarizationScreen,
  's-appraisal': AppraisalScreen,
  's-deficiency': DeficiencyScreen,
  's-incidents': IncidentsScreen,
  's-dailyreport': DailyReportScreen,
  's-shorecomm': ShoreCommScreen,
  's-aialerts': AiAlertsScreen,
  's-settings': SettingsScreen,
  's-crewmove': CrewMoveScreen,
  's-cabins': CabinsScreen,
  's-emergency': EmergencyScreen,
  's-myprofile': MyProfileScreen,
};

const SCREENS_WITH_HANDLERS = new Set(
  Object.keys(SCREEN_MAP).filter((id) => id !== 's-dash')
);

const SecondOfficerPortalMainArea = ({
  portalHandlers,
  contentRef,
  pageTitle,
  sessionInfo,
  handleRootClick,
}) => {
  const { activeScreen, activeModal, onCloseModal } = portalHandlers;

  return (
    <div className="main" onClick={handleRootClick}>
      <div className="topbar">
        <h2 id="page-title">{pageTitle}</h2>
        <div className="topbar-actions">
          <div className="topbar-r">
            <i
              className="fa-solid fa-bell"
              style={{ fontSize: '18px', color: 'var(--text2)', cursor: 'pointer' }}
              aria-hidden
            />
            <span className="badge">3</span>
            <i
              className="fa-solid fa-circle-user"
              style={{ fontSize: '28px', color: 'var(--brand)', cursor: 'pointer' }}
              aria-hidden
            />
          </div>
        </div>
      </div>

      <div className="content" ref={contentRef}>
        {Object.entries(SCREEN_MAP).map(([screenId, ScreenComponent]) => (
          <PortalScreen key={screenId} id={screenId} screenId={screenId} activeScreen={activeScreen}>
            {SCREENS_WITH_HANDLERS.has(screenId) ? (
              <ScreenComponent
                portalHandlers={portalHandlers}
                sessionInfo={screenId === 's-myprofile' ? sessionInfo : undefined}
              />
            ) : (
              <ScreenComponent />
            )}
          </PortalScreen>
        ))}

        <PortalInboxScreen activeScreen={activeScreen} />
        <PortalRestHoursScreen portalHandlers={portalHandlers} />
      </div>

      <SecondOfficerPortalModals activeModal={activeModal} onCloseModal={onCloseModal} />
    </div>
  );
};

export default SecondOfficerPortalMainArea;
