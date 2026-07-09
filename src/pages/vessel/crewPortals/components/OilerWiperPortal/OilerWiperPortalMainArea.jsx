import React from 'react';
import { PortalTopbar } from '../PortalSidebar';
import PortalRestHoursScreen from '../PortalRestHoursScreen';
import { PortalScreen, PortalSuccessModal } from '../shared';
import {
  DashboardScreen,
  PmsScreen,
  MyTasksScreen,
  TaskReportScreen,
  RoundsLogScreen,
  DeficiencyReportScreen,
  IncidentReportScreen,
  CertificatesScreen,
  EmergencyScreen,
  AiAlertsScreen,
  SettingsScreen,
} from './screens';

const SCREEN_MAP = {
  's-dash': DashboardScreen,
  's-pms': PmsScreen,
  's-mytasks': MyTasksScreen,
  's-taskreport': TaskReportScreen,
  's-roundslog': RoundsLogScreen,
  's-defreport': DeficiencyReportScreen,
  's-incident': IncidentReportScreen,
  's-certs': CertificatesScreen,
  's-emergency': EmergencyScreen,
  's-aialerts': AiAlertsScreen,
  's-settings': SettingsScreen,
};

const SCREENS_WITH_HANDLERS = new Set([
  's-pms', 's-taskreport', 's-roundslog', 's-defreport', 's-incident',
]);

const OilerWiperPortalMainArea = ({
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
        topbarUserId="oiler-topbar-user"
        sessionInfo={sessionInfo}
        rankPrefix="Oiler"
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

      <PortalSuccessModal
        activeModal={activeModal}
        modalId="m-success"
        onClose={onCloseModal}
        title="Submitted Successfully"
        message="Your report has been submitted. You will be notified when it is reviewed by the Engineer."
      />
    </div>
  );
};

export default OilerWiperPortalMainArea;
