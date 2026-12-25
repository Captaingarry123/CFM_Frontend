import React from 'react';
import { CHIEF_ENGINEER } from '../../../../../components/onboard/roles';
import PermitsToSign from '../../../../../portals/onboard/PermitsToSign';
import PortalInboxScreen from '../../shared/PortalInboxScreen';
import ShipRecordScreens from '../../shared/ShipRecordScreens';
import { isExample } from '../../shared/shipRecords';
import { PortalScreen } from '../../shared';
import ChiefEngineerPortalModals from './ChiefEngineerPortalModals';
import {
  PmsScreen,
  EmergencyScreen,
  EngineRoomScreen,
  ConditionScreen,
  MainEngScreen,
  AuxSysScreen,
  BunkerScreen,
  OpsReportScreen,
  ShoreCommScreen,
  SuptLinkScreen,
  DpaChannelScreen,
  CompetencyScreen,
  KpiScreen,
  AiAssistScreen,
  SettingsScreen,
  MyProfileScreen,
  AuditLogScreen,
} from '../pages';

const SCREEN_MAP = {
  's-pms': PmsScreen,
  's-emergency': EmergencyScreen,
  's-engine': EngineRoomScreen,
  's-condition': ConditionScreen,
  's-maineng': MainEngScreen,
  's-auxsys': AuxSysScreen,
  's-bunker': BunkerScreen,
  's-opsreport': OpsReportScreen,
  's-shorecomm': ShoreCommScreen,
  's-suptlink': SuptLinkScreen,
  's-dpachannel': DpaChannelScreen,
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
        {Object.entries(SCREEN_MAP).filter(([screenId]) => portalHandlers.canOpen(screenId)).map(([screenId, ScreenComponent]) => (
          <PortalScreen key={screenId} id={screenId} screenId={screenId} activeScreen={activeScreen} example={isExample('chief-engineer', screenId)}>
            {SCREENS_WITH_HANDLERS.has(screenId) ? (
              <ScreenComponent portalHandlers={portalHandlers} />
            ) : (
              <ScreenComponent />
            )}
          </PortalScreen>
        ))}

        <PortalInboxScreen activeScreen={activeScreen} />
        <ShipRecordScreens portal="chief-engineer" activeScreen={activeScreen}>
          {/* Signing with a PIN is on sample data only; real permits are accepted in the records below. */}
          {activeScreen === 's-ptw' && session?.demoLogin ? <PermitsToSign session={session} role={CHIEF_ENGINEER} /> : null}
        </ShipRecordScreens>
      </div>

      <ChiefEngineerPortalModals activeModal={activeModal} onCloseModal={onCloseModal} />
    </div>
  );
};

export default ChiefEngineerPortalMainArea;
