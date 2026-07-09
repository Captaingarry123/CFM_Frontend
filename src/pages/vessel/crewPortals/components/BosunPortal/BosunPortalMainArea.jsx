import React from 'react';
import { PortalTopbar } from '../PortalSidebar';
import PortalRestHoursScreen from '../PortalRestHoursScreen';
import { PortalScreen } from '../shared';
import BosunPortalModals from './BosunPortalModals';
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
  AiAlertsScreen,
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
  's-aialerts': AiAlertsScreen,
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
}) => {
  const { activeScreen, activeModal, onCloseModal } = portalHandlers;

  return (
    <div className="main" onClick={handleRootClick}>
      <PortalTopbar
        pageTitle={pageTitle}
        topbarUserId="bosun-topbar-user"
        sessionInfo={sessionInfo}
        rankPrefix="Bosun"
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
      </div>

      <BosunPortalModals activeModal={activeModal} onCloseModal={onCloseModal} />
    </div>
  );
};

export default BosunPortalMainArea;
