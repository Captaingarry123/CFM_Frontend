import React from 'react';
import PortalRestHoursScreen from '../PortalRestHoursScreen';
import { PortalScreen } from '../shared';
import ThirdOfficerPortalModals from './ThirdOfficerPortalModals';
import {
  DashboardScreen,
  PmsScreen,
  DrillsScreen,
  RiskAssessScreen,
  PpeScreen,
  PermitsScreen,
  IspsScreen,
  SecurityLogScreen,
  WatchScheduleScreen,
  BridgeLogScreen,
  NightOrdersScreen,
  MarpolScreen,
  EnclosedSpaceScreen,
  CertificatesScreen,
  FamiliarizationScreen,
  AppraisalScreen,
  DeficiencyScreen,
  IncidentsScreen,
  DailyReportScreen,
  ShoreCommScreen,
  EmergencyScreen,
  MusterListScreen,
  AiAlertsScreen,
  SettingsScreen,
} from './screens';

const SCREEN_MAP = {
  's-dash': DashboardScreen,
  's-pms': PmsScreen,
  's-drills': DrillsScreen,
  's-riskassess': RiskAssessScreen,
  's-ppe': PpeScreen,
  's-permits': PermitsScreen,
  's-isps': IspsScreen,
  's-securitylog': SecurityLogScreen,
  's-watchsched': WatchScheduleScreen,
  's-bridgelog': BridgeLogScreen,
  's-nightorders': NightOrdersScreen,
  's-marpol': MarpolScreen,
  's-enclosedspace': EnclosedSpaceScreen,
  's-certs': CertificatesScreen,
  's-familiarization': FamiliarizationScreen,
  's-appraisal': AppraisalScreen,
  's-deficiency': DeficiencyScreen,
  's-incidents': IncidentsScreen,
  's-dailyreport': DailyReportScreen,
  's-shorecomm': ShoreCommScreen,
  's-emergency': EmergencyScreen,
  's-musterlist': MusterListScreen,
  's-aialerts': AiAlertsScreen,
  's-settings': SettingsScreen,
};

const SCREENS_WITH_HANDLERS = new Set([
  's-dash', 's-drills', 's-riskassess', 's-ppe', 's-permits', 's-isps', 's-securitylog',
  's-watchsched', 's-bridgelog', 's-marpol', 's-enclosedspace', 's-familiarization',
  's-deficiency', 's-incidents', 's-dailyreport', 's-shorecomm', 's-emergency',
]);

const ThirdOfficerPortalMainArea = ({
  portalHandlers,
  contentRef,
  pageTitle,
  handleRootClick,
}) => {
  const { activeScreen, activeModal, onCloseModal } = portalHandlers;

  return (
    <div className="main" onClick={handleRootClick}>
      <div className="topbar">
        <h2 id="page-title">{pageTitle}</h2>
        <div className="topbar-actions">
          <div className="topbar-r">
            <div className="topbar-notify">
              <i
                className="fa-solid fa-bell"
                style={{ fontSize: '18px', color: 'var(--text2)', cursor: 'pointer' }}
                aria-hidden
              />
              <span className="badge">5</span>
            </div>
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
              <ScreenComponent portalHandlers={portalHandlers} />
            ) : (
              <ScreenComponent />
            )}
          </PortalScreen>
        ))}

        <PortalRestHoursScreen portalHandlers={portalHandlers} />
      </div>

      <ThirdOfficerPortalModals activeModal={activeModal} onCloseModal={onCloseModal} />
    </div>
  );
};

export default ThirdOfficerPortalMainArea;
