import React from 'react';
import { PortalTopbar } from '../../shared/PortalSidebar';
import PortalInboxScreen from '../../shared/PortalInboxScreen';
import PortalRestHoursScreen from '../../shared/PortalRestHoursScreen';
import PortalMyProfileScreen from '../../shared/PortalMyProfileScreen';
import { PortalScreen, PortalSuccessModal } from '../../shared';
import { ABOS_USER, ABOS_PROFILE_CERTIFICATES } from '../shared/data/abosPortalData';
import ABOSPortalModals from './ABOSPortalModals';
import {
  DashboardScreen,
  MyTasksScreen,
  TaskReportScreen,
  DeficiencyReportScreen,
  IncidentReportScreen,
  CertificatesScreen,
  EmergencyScreen,
} from '../pages';

const SCREEN_MAP = {
  's-dash': DashboardScreen,
  's-mytasks': MyTasksScreen,
  's-taskreport': TaskReportScreen,
  's-defreport': DeficiencyReportScreen,
  's-incident': IncidentReportScreen,
  's-certs': CertificatesScreen,
  's-emergency': EmergencyScreen,
};

const SCREENS_WITH_HANDLERS = new Set([
  's-taskreport',
  's-defreport',
  's-incident',
]);

const ABOSPortalMainArea = ({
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
        topbarUserId="abos-topbar-user"
        sessionInfo={sessionInfo}
        rankPrefix="AB"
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

        <PortalInboxScreen activeScreen={activeScreen} />
        <PortalRestHoursScreen portalHandlers={portalHandlers} />

        <PortalMyProfileScreen
          portalHandlers={portalHandlers}
          sessionInfo={sessionInfo}
          prefix="abos"
          screenId="s-myprofile"
          title="My Profile"
          defaultRank={ABOS_USER.rank}
          defaultNationality={ABOS_USER.nationality}
          employeeId={ABOS_USER.employeeId}
          cdc="KR-AB-2020-0456"
          passport="P20200456"
          seaman="SB-KR-2020-0456"
          imo="9876543"
          flag="Panama"
          vesselClass="Lloyd's Register"
          joinedVessel="01-Mar-2026"
          contractEnd="01-Sep-2026"
          monthsOnBoard="3.5"
          dutyInfo={{
            watchHours: 'Day Work 0600–1800',
            responsibility: 'Deck tasks, mooring, lookout under Bosun',
            reportsTo: ABOS_USER.bosun,
            joinedVessel: '01-Mar-2026',
          }}
          certificates={ABOS_PROFILE_CERTIFICATES}
        />
      </div>

      <ABOSPortalModals activeModal={activeModal} onCloseModal={onCloseModal} />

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
