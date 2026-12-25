import React from 'react';
import { PortalTopbar } from '../../shared/PortalSidebar';
import PortalInboxScreen from '../../shared/PortalInboxScreen';
import ShipRecordScreens from '../../shared/ShipRecordScreens';
import PortalMyProfileScreen from '../../shared/PortalMyProfileScreen';
import { COOK_USER, COOK_PROFILE_CERTIFICATES } from '../shared/data/cookStewardPortalData';

const CookStewardPortalMainArea = ({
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
        topbarUserId="cook-topbar-user"
        sessionInfo={sessionInfo}
        rankPrefix="Cook"
        onProfileClick={onProfileClick}
      />

      <div className="content" ref={contentRef}>
        <PortalInboxScreen activeScreen={activeScreen} />
        <ShipRecordScreens portal="cook-steward" activeScreen={activeScreen} />

        <PortalMyProfileScreen
          portalHandlers={portalHandlers}
          sessionInfo={sessionInfo}
          prefix="cook"
          screenId="s-myprofile"
          title="My Profile"
          defaultRank={COOK_USER.rank}
          defaultNationality={COOK_USER.nationality}
          employeeId={COOK_USER.employeeId}
          cdc="PHL-CDC-2018-0234"
          passport="P20180234"
          seaman="SB-PHL-2018-0234"
          imo="9876543"
          flag="Panama"
          vesselClass="Lloyd's Register"
          joinedVessel="01-Mar-2026"
          contractEnd="01-Sep-2026"
          monthsOnBoard="3.5"
          dutyInfo={{
            watchHours: 'Galley hours 0530–1930',
            responsibility: 'Menu, provisions, HACCP and mess service',
            reportsTo: 'Master — Capt. Anderson',
            joinedVessel: '01-Mar-2026',
          }}
          certificates={COOK_PROFILE_CERTIFICATES}
        />
      </div>
    </div>
  );
};

export default CookStewardPortalMainArea;
