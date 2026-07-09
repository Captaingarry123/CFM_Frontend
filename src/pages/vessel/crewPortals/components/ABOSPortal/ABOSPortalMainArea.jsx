import React from 'react';
import { PortalTopbar } from '../PortalSidebar';
import PortalRestHoursScreen from '../PortalRestHoursScreen';
import { PortalScreen, PortalSuccessModal } from '../shared';
import {
  DashboardScreen,
  MyTasksScreen,
  TaskReportScreen,
  DeficiencyReportScreen,
  IncidentReportScreen,
  CertificatesScreen,
  EmergencyScreen,
  AiAlertsScreen,
  SettingsScreen,
} from './screens';

const SCREEN_MAP = {
  's-dash': DashboardScreen,
  's-mytasks': MyTasksScreen,
  's-taskreport': TaskReportScreen,
  's-defreport': DeficiencyReportScreen,
  's-incident': IncidentReportScreen,
  's-certs': CertificatesScreen,
  's-emergency': EmergencyScreen,
  's-aialerts': AiAlertsScreen,
  's-settings': SettingsScreen,
};

const ABOSPortalMainArea = ({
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
        topbarUserId="abos-topbar-user"
        sessionInfo={sessionInfo}
        rankPrefix="AB"
      />

      <div className="content" ref={contentRef}>
        {Object.entries(SCREEN_MAP).map(([screenId, ScreenComponent]) => (
          <PortalScreen
            key={screenId}
            id={screenId}
            screenId={screenId}
            activeScreen={activeScreen}
          >
            <ScreenComponent />
          </PortalScreen>
        ))}

        <PortalRestHoursScreen portalHandlers={portalHandlers} />
      </div>

      <PortalSuccessModal
        activeModal={activeModal}
        modalId="m-success"
        onClose={onCloseModal}
        title="Report Submitted"
        message="Your report has been submitted to the Bosun. You will be notified when it is acknowledged."
      />
    </div>
  );
};

export default ABOSPortalMainArea;
