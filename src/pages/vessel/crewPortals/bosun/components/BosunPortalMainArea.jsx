import React from 'react';
import { PortalTopbar } from '../../shared/PortalSidebar';
import PortalInboxScreen from '../../shared/PortalInboxScreen';
import ShipRecordScreens from '../../shared/ShipRecordScreens';
import { isExample } from '../../shared/shipRecords';
import { PortalScreen } from '../../shared';
import BosunPortalModals from './BosunPortalModals';
import {
  PmsScreen,
  WorkPlanScreen,
  CrewAssignScreen,
  WeatherScreen,
  EmergencyScreen,
} from '../pages';

const SCREEN_MAP = {
  's-pms': PmsScreen,
  's-workplan': WorkPlanScreen,
  's-crewassign': CrewAssignScreen,
  's-weather': WeatherScreen,
  's-emergency': EmergencyScreen,
};

const SCREENS_WITH_HANDLERS = new Set([
  's-pms', 's-workplan', 's-crewassign',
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
        {Object.entries(SCREEN_MAP).filter(([screenId]) => portalHandlers.canOpen(screenId)).map(([screenId, ScreenComponent]) => (
          <PortalScreen
            key={screenId}
            id={screenId}
            screenId={screenId}
            activeScreen={activeScreen}
            example={isExample('bosun', screenId)}
          >
            {SCREENS_WITH_HANDLERS.has(screenId) ? (
              <ScreenComponent portalHandlers={portalHandlers} />
            ) : (
              <ScreenComponent />
            )}
          </PortalScreen>
        ))}

        <PortalInboxScreen activeScreen={activeScreen} />
        <ShipRecordScreens portal="bosun" activeScreen={activeScreen} />
      </div>

      <BosunPortalModals activeModal={activeModal} onCloseModal={onCloseModal} />
    </div>
  );
};

export default BosunPortalMainArea;
