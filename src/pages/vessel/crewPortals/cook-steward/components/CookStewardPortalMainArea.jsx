import React from 'react';
import { PortalTopbar } from '../../shared/PortalSidebar';
import PortalInboxScreen from '../../shared/PortalInboxScreen';
import PortalRestHoursScreen from '../../shared/PortalRestHoursScreen';
import PortalMyProfileScreen from '../../shared/PortalMyProfileScreen';
import { PortalScreen } from '../../shared';
import CookStewardPortalModals from './CookStewardPortalModals';
import { COOK_USER, COOK_PROFILE_CERTIFICATES } from '../shared/data/cookStewardPortalData';
import {
  DashboardScreen,
  MenuScreen,
  MealLogScreen,
  InventoryScreen,
  ProvisionRequestScreen,
  HaccpScreen,
  WasteScreen,
  StaffScreen,
  IncidentScreen,
  CertificatesScreen,
  EmergencyScreen,
} from '../pages';

const SCREEN_MAP = {
  's-dash': DashboardScreen,
  's-menu': MenuScreen,
  's-meallog': MealLogScreen,
  's-inventory': InventoryScreen,
  's-request': ProvisionRequestScreen,
  's-haccp': HaccpScreen,
  's-waste': WasteScreen,
  's-staff': StaffScreen,
  's-incident': IncidentScreen,
  's-certs': CertificatesScreen,
  's-emergency': EmergencyScreen,
};

const SCREENS_WITH_HANDLERS = new Set([
  's-menu', 's-meallog', 's-inventory', 's-request', 's-haccp', 's-waste',
  's-staff', 's-incident',
]);

const CookStewardPortalMainArea = ({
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
        topbarUserId="cook-topbar-user"
        sessionInfo={sessionInfo}
        rankPrefix="Cook"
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

      <CookStewardPortalModals activeModal={activeModal} onCloseModal={onCloseModal} />
    </div>
  );
};

export default CookStewardPortalMainArea;
