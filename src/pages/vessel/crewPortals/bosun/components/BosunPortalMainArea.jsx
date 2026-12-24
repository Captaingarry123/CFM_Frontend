import React from 'react';
import { PortalTopbar } from '../../shared/PortalSidebar';
import PortalInboxScreen from '../../shared/PortalInboxScreen';
import PortalRestHoursScreen from '../../shared/PortalRestHoursScreen';
import { PortalScreen } from '../../shared';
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
} from '../pages';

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
};

const SCREENS_WITH_HANDLERS = new Set([
  's-pms', 's-workplan', 's-crewassign', 's-toolbox', 's-permits', 's-riskassess', 's-deficiency', 's-incidents',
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

        <PortalInboxScreen activeScreen={activeScreen} />
        <PortalRestHoursScreen portalHandlers={portalHandlers} />
      </div>

      <BosunPortalModals activeModal={activeModal} onCloseModal={onCloseModal} />
    </div>
  );
};

export default BosunPortalMainArea;
