import React from 'react';
import { PortalTopbar } from '../../shared/PortalSidebar';
import PortalInboxScreen from '../../shared/PortalInboxScreen';
import ShipRecordScreens from '../../shared/ShipRecordScreens';
import PortalMyProfileScreen from '../../shared/PortalMyProfileScreen';
import { ABOS_USER, ABOS_PROFILE_CERTIFICATES } from '../shared/data/abosPortalData';

const ABOSPortalMainArea = ({
  portalHandlers,
  contentRef,
  pageTitle,
  sessionInfo,
  handleRootClick,
  onProfileClick,
}) => {
  const { activeScreen } = portalHandlers;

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
    </div>
  );
};

export default ABOSPortalMainArea;
