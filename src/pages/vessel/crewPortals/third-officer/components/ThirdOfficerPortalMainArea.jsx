import React from 'react';
import PortalInboxScreen from '../../shared/PortalInboxScreen';
import PortalRestHoursScreen from '../../shared/PortalRestHoursScreen';
import PortalMyProfileScreen from '../../shared/PortalMyProfileScreen';
import { PortalScreen } from '../../shared';
import ThirdOfficerPortalModals from './ThirdOfficerPortalModals';
import { TO_PROFILE_CERTIFICATES } from '../shared/data/thirdOfficerPortalData';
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
  EmergencyScreen,
  MusterListScreen,
  AiAlertsScreen,
  SettingsScreen,
} from '../pages';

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
  's-emergency': EmergencyScreen,
  's-musterlist': MusterListScreen,
  's-aialerts': AiAlertsScreen,
  's-settings': SettingsScreen,
};

const SCREENS_WITH_HANDLERS = new Set([
  's-dash', 's-drills', 's-riskassess', 's-ppe', 's-permits', 's-isps', 's-securitylog',
  's-watchsched', 's-bridgelog', 's-marpol', 's-enclosedspace', 's-familiarization',
  's-deficiency', 's-incidents', 's-dailyreport', 's-emergency',
]);

const ThirdOfficerPortalMainArea = ({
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
              onClick={() => onNav('s-myprofile')}
              title="My Profile"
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

        <PortalInboxScreen activeScreen={activeScreen} />
        <PortalRestHoursScreen portalHandlers={portalHandlers} />

        <PortalMyProfileScreen
          portalHandlers={portalHandlers}
          sessionInfo={sessionInfo}
          prefix="to"
          screenId="s-myprofile"
          title="My Profile"
          defaultRank="3rd Officer"
          defaultNationality="Korean"
          employeeId="EMP-KR-2023-0914"
          cdc="KR-NO-55210"
          passport="P5521098"
          seaman="SB-KR-2021-3310"
          imo="9876543"
          flag="Panama"
          vesselClass="Lloyd's Register"
          joinedVessel="01-Mar-2026"
          contractEnd="01-Sep-2026"
          monthsOnBoard="3.5"
          dutyInfo={{
            watchHours: '0800–1200 & 2000–2400',
            responsibility: 'Bridge Watch / ISPS / Safety Equipment',
            reportsTo: 'C/O — Mr. Williams',
            joinedVessel: '01-Mar-2026',
          }}
          certificates={TO_PROFILE_CERTIFICATES}
        />
      </div>

      <ThirdOfficerPortalModals activeModal={activeModal} onCloseModal={onCloseModal} />
    </div>
  );
};

export default ThirdOfficerPortalMainArea;
