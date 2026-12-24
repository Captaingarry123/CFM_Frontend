import React from 'react';
import PortalInboxScreen from '../../shared/PortalInboxScreen';
import PortalRestHoursScreen from '../../shared/PortalRestHoursScreen';
import PortalMyProfileScreen from '../../shared/PortalMyProfileScreen';
import { PortalScreen } from '../../shared';
import ETOPortalModals from './ETOPortalModals';
import { ETO_PROFILE_CERTIFICATES, ETO_REST_HOURS_JUN14 } from '../shared/data/etoPortalData';
import {
  DashboardScreen,
  PmsScreen,
  ElecOverviewScreen,
  MainSwitchboardScreen,
  EmergSwitchboardScreen,
  PowerMgmtScreen,
  ShorePowerScreen,
  UpsScreen,
  LightingScreen,
  MotorsScreen,
  AutomationScreen,
  AlarmsScreen,
  NavElectronicsScreen,
  CommsScreen,
  ItNetworkScreen,
  CrewItScreen,
  CctvScreen,
  WorkOrdersScreen,
  MaintScheduleScreen,
  WorkshopScreen,
  CalibrationScreen,
  SparePartsScreen,
  RequisitionsScreen,
  FamiliarizationScreen,
  AppraisalScreen,
  IsmScreen,
  PtwScreen,
  RiskScreen,
  IncidentsScreen,
  DeficiencyScreen,
  ShoreCommScreen,
  SuptLinkScreen,
  AiAlertsScreen,
  SettingsScreen,
  DailyReportScreen,
  EscalationScreen,
} from '../pages';

const SCREEN_MAP = {
  's-dash': DashboardScreen,
  's-pms': PmsScreen,
  's-elecoverview': ElecOverviewScreen,
  's-mainswitch': MainSwitchboardScreen,
  's-emergswitch': EmergSwitchboardScreen,
  's-powermgmt': PowerMgmtScreen,
  's-shorepower': ShorePowerScreen,
  's-ups': UpsScreen,
  's-lighting': LightingScreen,
  's-motors': MotorsScreen,
  's-automation': AutomationScreen,
  's-alarms': AlarmsScreen,
  's-navelectronics': NavElectronicsScreen,
  's-comms': CommsScreen,
  's-itnetwork': ItNetworkScreen,
  's-crewit': CrewItScreen,
  's-cctv': CctvScreen,
  's-workorders': WorkOrdersScreen,
  's-maintschedule': MaintScheduleScreen,
  's-workshop': WorkshopScreen,
  's-calibration': CalibrationScreen,
  's-spareparts': SparePartsScreen,
  's-requisitions': RequisitionsScreen,
  's-familiarization': FamiliarizationScreen,
  's-appraisal': AppraisalScreen,
  's-ism': IsmScreen,
  's-ptw': PtwScreen,
  's-risk': RiskScreen,
  's-incidents': IncidentsScreen,
  's-deficiency': DeficiencyScreen,
  's-shorecomm': ShoreCommScreen,
  's-suptlink': SuptLinkScreen,
  's-aialerts': AiAlertsScreen,
  's-settings': SettingsScreen,
  's-dailyreport': DailyReportScreen,
  's-escalation': EscalationScreen,
};

const SCREENS_WITH_HANDLERS = new Set(Object.keys(SCREEN_MAP).filter((id) => id !== 's-dash'));

const ETOPortalMainArea = ({
  portalHandlers,
  contentRef,
  pageTitle,
  sessionInfo,
  handleRootClick,
}) => {
  const { activeScreen, activeModal, onCloseModal } = portalHandlers;

  return (
    <div className="main" onClick={handleRootClick}>
      <div className="topbar">
        <h2 id="page-title">{pageTitle}</h2>
        <div className="topbar-actions">
          <span className="badge-role">ETO</span>
          <span>
            <i className="fa-solid fa-bell" style={{ color: 'var(--text2)', cursor: 'pointer' }} aria-hidden />
          </span>
          <span>
            <i className="fa-solid fa-circle-user" style={{ fontSize: '22px', color: 'var(--brand)', cursor: 'pointer' }} aria-hidden />
          </span>
        </div>
      </div>

      <div className="content" ref={contentRef}>
        {Object.entries(SCREEN_MAP).map(([screenId, ScreenComponent]) => (
          <PortalScreen key={screenId} id={screenId} screenId={screenId} activeScreen={activeScreen}>
            {SCREENS_WITH_HANDLERS.has(screenId) ? (
              <ScreenComponent
                portalHandlers={portalHandlers}
                sessionInfo={screenId === 's-dailyreport' ? sessionInfo : undefined}
              />
            ) : (
              <ScreenComponent />
            )}
          </PortalScreen>
        ))}

        <PortalInboxScreen activeScreen={activeScreen} />
        <PortalRestHoursScreen
          portalHandlers={portalHandlers}
          defaultDate="2026-06-14"
          defaultPattern={ETO_REST_HOURS_JUN14}
        />

        <PortalMyProfileScreen
          portalHandlers={portalHandlers}
          sessionInfo={sessionInfo}
          prefix="eto"
          defaultRank="Electro-Technical Officer"
          defaultNationality="Filipino"
          cdc="PH-ETO-44210"
          passport="P5521890"
          seaman="SB-PH-2021-8834"
          imo="9887654"
          flag="Marshall Islands"
          certificates={ETO_PROFILE_CERTIFICATES}
        />
      </div>

      <ETOPortalModals activeModal={activeModal} onCloseModal={onCloseModal} sessionInfo={sessionInfo} />
      <div
        className={`modal-overlay${activeModal ? ' active' : ''}`}
        id="modal-overlay"
        onClick={onCloseModal}
        aria-hidden={!activeModal}
      />
    </div>
  );
};

export default ETOPortalMainArea;

