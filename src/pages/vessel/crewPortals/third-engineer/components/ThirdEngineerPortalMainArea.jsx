import React from 'react';
import { PortalTopbar } from '../../shared/PortalSidebar';
import PortalInboxScreen from '../../shared/PortalInboxScreen';
import PortalRestHoursScreen from '../../shared/PortalRestHoursScreen';
import PortalMyProfileScreen from '../../shared/PortalMyProfileScreen';
import { PortalScreen } from '../../shared';
import ThirdEngineerPortalModals from './ThirdEngineerPortalModals';
import { TE_PROFILE_CERTIFICATES } from '../shared/data/thirdEngineerPortalData';
import {
  DashboardScreen,
  PmsScreen,
  WatchScheduleScreen,
  EngineLogScreen,
  ReadingsScreen,
  PermitsScreen,
  RiskAssessScreen,
  CertificatesScreen,
  IncidentsScreen,
  DailyReportScreen,
  EmergencyScreen,
} from '../pages';

const SCREEN_MAP = {
  's-dash': DashboardScreen,
  's-pms': PmsScreen,
  's-watchsched': WatchScheduleScreen,
  's-enginelog': EngineLogScreen,
  's-readings': ReadingsScreen,
  's-permits': PermitsScreen,
  's-riskassess': RiskAssessScreen,
  's-certs': CertificatesScreen,
  's-incidents': IncidentsScreen,
  's-dailyreport': DailyReportScreen,
  's-emergency': EmergencyScreen,
};

const SCREENS_WITH_HANDLERS = new Set([
  's-pms', 's-watchsched', 's-enginelog', 's-readings', 's-permits', 's-riskassess', 's-certs', 's-incidents',
]);

const ThirdEngineerPortalMainArea = ({
  portalHandlers,
  contentRef,
  pageTitle,
  sessionInfo,
  handleRootClick,
}) => {
  const { activeScreen, activeModal, onCloseModal } = portalHandlers;

  return (
    <div className="main" onClick={handleRootClick}>
      <PortalTopbar
        pageTitle={pageTitle}
        topbarUserId="te-topbar-user"
        sessionInfo={sessionInfo}
        rankPrefix="3/E"
      />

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
          prefix="te"
          screenId="s-myprofile"
          title="Profile"
          defaultRank="3rd Engineer"
          defaultNationality="Indian"
          employeeId="EMP-IND-2024-0842"
          cdc="IND-MEO-88420"
          passport="P8842103"
          seaman="SB-IN-2021-4420"
          imo="9876543"
          flag="Panama"
          vesselClass="Lloyd's Register"
          joinedVessel="11-Jun-2026"
          contractEnd="11-Dec-2026"
          monthsOnBoard="1.0"
          dutyInfo={{
            watchHours: '0400–0800 & 1600–2000',
            responsibility: 'Auxiliary Machinery',
            reportsTo: '2/E — Mr. Chen Wei',
            joinedVessel: '11-Jun-2026',
          }}
          certificates={TE_PROFILE_CERTIFICATES}
        />
      </div>

      <ThirdEngineerPortalModals activeModal={activeModal} onCloseModal={onCloseModal} />
    </div>
  );
};

export default ThirdEngineerPortalMainArea;
