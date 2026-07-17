import React from 'react';
import { PortalTopbar } from '../PortalSidebar';
import PortalRestHoursScreen from '../PortalRestHoursScreen';
import PortalMyProfileScreen from '../PortalMyProfileScreen';
import { PortalScreen, PortalSuccessModal } from '../shared';
import { OW_USER, OW_PROFILE_CERTIFICATES } from './data/oilerWiperPortalData';
import {
  DashboardScreen,
  PmsScreen,
  MyTasksScreen,
  TaskReportScreen,
  DeficiencyReportScreen,
  IncidentReportScreen,
  CertificatesScreen,
  EmergencyScreen,
} from './screens';

const SCREEN_MAP = {
  's-dash': DashboardScreen,
  's-pms': PmsScreen,
  's-mytasks': MyTasksScreen,
  's-taskreport': TaskReportScreen,
  's-defreport': DeficiencyReportScreen,
  's-incident': IncidentReportScreen,
  's-certs': CertificatesScreen,
  's-emergency': EmergencyScreen,
};

const SCREENS_WITH_HANDLERS = new Set([
  's-pms', 's-taskreport', 's-defreport', 's-incident',
]);

const OilerWiperPortalMainArea = ({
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
        topbarUserId="oiler-topbar-user"
        sessionInfo={sessionInfo}
        rankPrefix="Oiler"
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
          prefix="ow"
          screenId="s-myprofile"
          title="My Profile"
          defaultRank={OW_USER.rank}
          defaultNationality={OW_USER.nationality}
          employeeId={OW_USER.employeeId}
          cdc="IND-ER-2019-0789"
          passport="P20190789"
          seaman="SB-IND-2019-0789"
          imo="9876543"
          flag="Panama"
          vesselClass="Lloyd's Register"
          joinedVessel="01-Mar-2026"
          contractEnd="01-Sep-2026"
          monthsOnBoard="3.5"
          dutyInfo={{
            watchHours: '0800–1200 Engine Room Watch',
            responsibility: 'Engine room rounds, machinery assistance, TechDex PMS',
            reportsTo: OW_USER.thirdEngineer,
            joinedVessel: '01-Mar-2026',
          }}
          certificates={OW_PROFILE_CERTIFICATES}
        />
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
