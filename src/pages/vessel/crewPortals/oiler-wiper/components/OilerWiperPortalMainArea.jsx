import React from 'react';
import { PortalTopbar } from '../../shared/PortalSidebar';
import PortalInboxScreen from '../../shared/PortalInboxScreen';
import ShipRecordScreens from '../../shared/ShipRecordScreens';
import { isExample } from '../../shared/shipRecords';
import { PortalScreen } from '../../shared';
import {
  PmsScreen,
  MyTasksScreen,
  EmergencyScreen,
} from '../pages';

const SCREEN_MAP = {
  's-pms': PmsScreen,
  's-mytasks': MyTasksScreen,
  's-emergency': EmergencyScreen,
};

const SCREENS_WITH_HANDLERS = new Set([
  's-pms',
]);

const OilerWiperPortalMainArea = ({
  portalHandlers,
  contentRef,
  pageTitle,
  sessionInfo,
  handleRootClick,
}) => {
  const { activeScreen } = portalHandlers;

  return (
    <div className="main" onClick={handleRootClick}>
      <PortalTopbar
        pageTitle={pageTitle}
        topbarUserId="oiler-topbar-user"
        sessionInfo={sessionInfo}
        rankPrefix="Oiler"
      />

      <div className="content" ref={contentRef}>
        {Object.entries(SCREEN_MAP).filter(([screenId]) => portalHandlers.canOpen(screenId)).map(([screenId, ScreenComponent]) => (
          <PortalScreen
            key={screenId}
            id={screenId}
            screenId={screenId}
            activeScreen={activeScreen}
            example={isExample('oiler-wiper', screenId)}
          >
            {SCREENS_WITH_HANDLERS.has(screenId) ? (
              <ScreenComponent portalHandlers={portalHandlers} />
            ) : (
              <ScreenComponent />
            )}
          </PortalScreen>
        ))}

        <PortalInboxScreen activeScreen={activeScreen} />
        <ShipRecordScreens portal="oiler-wiper" activeScreen={activeScreen} />
      </div>
    </div>
  );
};

export default OilerWiperPortalMainArea;
