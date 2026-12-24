import React from 'react';
import { CHIEF_ENGINEER } from '../../../../../components/onboard/roles';
import PermitsToSign from '../../../../../portals/onboard/PermitsToSign';
import PortalInboxScreen from '../../shared/PortalInboxScreen';
import PortalRestHoursScreen from '../../shared/PortalRestHoursScreen';
import { PortalScreen } from '../../shared';
import ChiefEngineerPortalModals from './ChiefEngineerPortalModals';
import {
  DashboardScreen,
  PmsScreen,
  EmergencyScreen,
  EngineRoomScreen,
  ConditionScreen,
  MainEngScreen,
  AuxSysScreen,
  MarpolScreen,
  BunkerScreen,
  PtwScreen,
  SafetyScreen,
  MeetingsScreen,
  LogbookScreen,
  ProcureScreen,
  OpsReportScreen,
  ShoreCommScreen,
  SuptLinkScreen,
  DpaChannelScreen,
  CircularsScreen,
  CompetencyScreen,
  KpiScreen,
  AiAssistScreen,
  SettingsScreen,
  MyProfileScreen,
  AuditLogScreen,
} from '../pages';

const SCREEN_MAP = {
  's-dash': DashboardScreen,
  's-pms': PmsScreen,
  's-emergency': EmergencyScreen,
  's-engine': EngineRoomScreen,
  's-condition': ConditionScreen,
  's-maineng': MainEngScreen,
  's-auxsys': AuxSysScreen,
  's-marpol': MarpolScreen,
  's-bunker': BunkerScreen,
  's-ptw': PtwScreen,
  's-safety': SafetyScreen,
  's-meetings': MeetingsScreen,
  's-logbook': LogbookScreen,
  's-procure': ProcureScreen,
  's-opsreport': OpsReportScreen,
  's-shorecomm': ShoreCommScreen,
  's-suptlink': SuptLinkScreen,
  's-dpachannel': DpaChannelScreen,
  's-circulars': CircularsScreen,
  's-competency': CompetencyScreen,
  's-kpi': KpiScreen,
  's-aiassist': AiAssistScreen,
  's-settings': SettingsScreen,
  's-myprofile': MyProfileScreen,
  's-auditlog': AuditLogScreen,
};

const SCREENS_WITH_HANDLERS = new Set(Object.keys(SCREEN_MAP));

const ChiefEngineerPortalMainArea = ({
  session,
  portalHandlers,
  contentRef,
  pageTitle,
  handleRootClick,
}) => {
  const { activeScreen, activeModal, onCloseModal } = portalHandlers;

  return (
    <div className="main" onClick={handleRootClick}>
      <div className="topbar">
        <h2 id="page-title">{pageTitle}</h2>
      </div>

      <div className="content" ref={contentRef}>
        {Object.entries(SCREEN_MAP).map(([screenId, ScreenComponent]) => (
          <PortalScreen key={screenId} id={screenId} screenId={screenId} activeScreen={activeScreen}>
            {/* Only while open: every screen stays mounted, and this one asks the server for news. */}
            {screenId === 's-ptw' && activeScreen === 's-ptw' ? <PermitsToSign session={session} role={CHIEF_ENGINEER} /> : null}
            {SCREENS_WITH_HANDLERS.has(screenId) ? (
              <ScreenComponent portalHandlers={portalHandlers} />
            ) : (
              <ScreenComponent />
            )}
          </PortalScreen>
        ))}

        <PortalInboxScreen activeScreen={activeScreen} />
        <PortalRestHoursScreen portalHandlers={portalHandlers} />
      </div>

      <ChiefEngineerPortalModals activeModal={activeModal} onCloseModal={onCloseModal} />
    </div>
  );
};

export default ChiefEngineerPortalMainArea;
