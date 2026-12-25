import React from 'react';
import { PortalTopbar } from '../../shared/PortalSidebar';
import PortalInboxScreen from '../../shared/PortalInboxScreen';
import ShipRecordScreens from '../../shared/ShipRecordScreens';
import { isExample } from '../../shared/shipRecords';
import PortalMyProfileScreen from '../../shared/PortalMyProfileScreen';
import { PortalScreen } from '../../shared';
import { ABOS_USER, ABOS_PROFILE_CERTIFICATES } from '../shared/data/abosPortalData';
import ABOSPortalModals from './ABOSPortalModals';
import {
  MyTasksScreen,
  EmergencyScreen,
} from '../pages';

const SCREEN_MAP = {
  's-mytasks': MyTasksScreen,
  's-emergency': EmergencyScreen,
};

const SCREENS_WITH_HANDLERS = new Set([
 
 
 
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
        {Object.entries(SCREEN_MAP).filter(([screenId]) => portalHandlers.canOpen(screenId)).map(([screenId, ScreenComponent]) => (
          <PortalScreen
            key={screenId}
            id={screenId}
            screenId={screenId}
            activeScreen={activeScreen}
            example={isExample('ab-os', screenId)}
          >
            {SCREENS_WITH_HANDLERS.has(screenId) ? (
              <ScreenComponent portalHandlers={portalHandlers} />
            ) : (
              <ScreenComponent />
            )}
          </PortalScreen>
        ))}

        <PortalInboxScreen activeScreen={activeScreen} />
        <ShipRecordScreens portal="ab-os" activeScreen={activeScreen} />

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
    </div>
  );
};

export default ABOSPortalMainArea;
