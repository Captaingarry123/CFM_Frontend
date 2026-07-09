import React from 'react';
import { PortalTopbar } from '../PortalSidebar';
import PortalRestHoursScreen from '../PortalRestHoursScreen';
import { PortalScreen } from '../shared';
import CookStewardPortalModals from './CookStewardPortalModals';
import {
  DashboardScreen,
  MenuScreen,
  MealLogScreen,
  DietaryScreen,
  InventoryScreen,
  ProvisionRequestScreen,
  HaccpScreen,
  WasteScreen,
  StaffScreen,
  DeficiencyScreen,
  IncidentScreen,
  CertificatesScreen,
  EmergencyScreen,
  AiAlertsScreen,
  SettingsScreen,
} from './screens';

const SCREEN_MAP = {
  's-dash': DashboardScreen,
  's-menu': MenuScreen,
  's-meallog': MealLogScreen,
  's-dietary': DietaryScreen,
  's-inventory': InventoryScreen,
  's-request': ProvisionRequestScreen,
  's-haccp': HaccpScreen,
  's-waste': WasteScreen,
  's-staff': StaffScreen,
  's-defreport': DeficiencyScreen,
  's-incident': IncidentScreen,
  's-certs': CertificatesScreen,
  's-emergency': EmergencyScreen,
  's-aialerts': AiAlertsScreen,
  's-settings': SettingsScreen,
};

const SCREENS_WITH_HANDLERS = new Set([
  's-menu', 's-meallog', 's-inventory', 's-request', 's-haccp', 's-waste',
  's-staff', 's-defreport', 's-incident',
]);

const CookStewardPortalMainArea = ({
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
        topbarUserId="cook-topbar-user"
        sessionInfo={sessionInfo}
        rankPrefix="Cook"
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

      <CookStewardPortalModals activeModal={activeModal} onCloseModal={onCloseModal} />
    </div>
  );
};

export default CookStewardPortalMainArea;
