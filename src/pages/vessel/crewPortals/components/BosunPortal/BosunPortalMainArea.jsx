import React from 'react';
import { PortalTopbar } from '../PortalSidebar';
import PortalRestHoursScreen from '../PortalRestHoursScreen';
import PortalMyProfileScreen from '../PortalMyProfileScreen';
import { PortalScreen } from '../shared';
import BosunPortalModals from './BosunPortalModals';
import { BOSUN_USER, BOSUN_PROFILE_CERTIFICATES } from './data/bosunPortalData';
import {
  DashboardScreen,
  PmsScreen,
  WorkPlanScreen,
  CrewAssignScreen,
  ToolboxScreen,
  WeatherScreen,
  PermitsScreen,
  RiskAssessScreen,
  DeficiencyScreen,
  IncidentsScreen,
  CertificatesScreen,
  EmergencyScreen,
  SettingsScreen,
} from './screens';

const SCREEN_MAP = {
  's-dash': DashboardScreen,
  's-pms': PmsScreen,
  's-workplan': WorkPlanScreen,
  's-crewassign': CrewAssignScreen,
  's-toolbox': ToolboxScreen,
  's-weather': WeatherScreen,
  's-permits': PermitsScreen,
  's-riskassess': RiskAssessScreen,
  's-deficiency': DeficiencyScreen,
  's-incidents': IncidentsScreen,
  's-certs': CertificatesScreen,
  's-emergency': EmergencyScreen,
  's-settings': SettingsScreen,
};

const SCREENS_WITH_HANDLERS = new Set([
  's-pms', 's-toolbox', 's-permits', 's-riskassess', 's-deficiency', 's-incidents',
]);

const BosunPortalMainArea = ({
  portalHandlers,
  contentRef,
  pageTitle,
  sessionInfo,
  handleRootClick,
  onProfileClick,
}) => {
  const { activeScreen, activeModal, onCloseModal } = portalHandlers;

  return (
    <div className="main" onClick={handleRootClick}>
      <PortalTopbar
        pageTitle={pageTitle}
        topbarUserId="bosun-topbar-user"
        sessionInfo={sessionInfo}
        rankPrefix="Bosun"
        onProfileClick={onProfileClick}
      />

      <div className="content" ref={contentRef}>
        {Object.entries(SCREEN_MAP).map(([screenId, ScreenComponent]) => (
          <PortalScreen
            key={screenId}
            id={screenId}
            screenId={screenId}
            activeScreen={activeScreen}
          >
            {SCREENS_WITH_HANDLERS.has(screenId) ? (
              <ScreenComponent portalHandlers={portalHandlers} />
            ) : (
              <ScreenComponent />
            )}
          </PortalScreen>
        ))}

        <PortalRestHoursScreen portalHandlers={portalHandlers} />

        <PortalMyProfileScreen
          portalHandlers={portalHandlers}
          sessionInfo={sessionInfo}
          prefix="bosun"
          screenId="s-myprofile"
          title="My Profile"
          defaultRank={BOSUN_USER.rank}
          defaultNationality={BOSUN_USER.nationality}
          employeeId={BOSUN_USER.employeeId}
          cdc="KR-BS-2018-0234"
          passport="P20180234"
          seaman="SB-KR-2018-0234"
          imo="9876543"
          flag="Panama"
          vesselClass="Lloyd's Register"
          joinedVessel="01-Mar-2026"
          contractEnd="01-Sep-2026"
          monthsOnBoard="3.5"
          dutyInfo={{
            watchHours: 'Day Work 0600–1800',
            responsibility: 'Deck Crew Supervision, Mooring, TechDex PMS',
            reportsTo: 'C/O — Chief Officer',
            joinedVessel: '01-Mar-2026',
          }}
          certificates={BOSUN_PROFILE_CERTIFICATES}
        />
      </div>

      <BosunPortalModals activeModal={activeModal} onCloseModal={onCloseModal} />
    </div>
  );
};

export default BosunPortalMainArea;
