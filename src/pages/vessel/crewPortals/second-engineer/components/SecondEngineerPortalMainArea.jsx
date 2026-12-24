import React from 'react';
import PortalInboxScreen from '../../shared/PortalInboxScreen';
import PortalRestHoursScreen from '../../shared/PortalRestHoursScreen';
import PortalMyProfileScreen from '../../shared/PortalMyProfileScreen';
import { PortalScreen } from '../../shared';
import SecondEngineerAiAlertsScreen from './SecondEngineerAiAlertsScreen';
import SecondEngineerPortalModals from './SecondEngineerPortalModals';
import { SE_PROFILE_CERTIFICATES } from '../shared/data/secondEngineerPortalData';
import {
  DashboardScreen,
  PmsScreen,
  WorkOrdersScreen,
  MaintScheduleScreen,
  WorkshopScreen,
  DryDockScreen,
  DeficiencyScreen,
  ConditionScreen,
  SparePartsScreen,
  EngStoresScreen,
  RequisitionsScreen,
  RobScreen,
  EngCrewScreen,
  WatchScheduleScreen,
  FamiliarizationScreen,
  AppraisalScreen,
  IsmScreen,
  PtwScreen,
  RiskScreen,
  IncidentsScreen,
  PscScreen,
  EmergencyScreen,
  MarpolScreen,
  BunkerScreen,
  NoonScreen,
  OfficialLogScreen,
  MonthlyReportScreen,
  ShoreCommScreen,
  SuptLinkScreen,
  DpaChannelScreen,
  CircularsScreen,
  SettingsScreen,
} from '../pages';

const SCREEN_MAP = {
  's-dash': DashboardScreen,
  's-pms': PmsScreen,
  's-workorders': WorkOrdersScreen,
  's-maintschedule': MaintScheduleScreen,
  's-workshop': WorkshopScreen,
  's-drydock': DryDockScreen,
  's-deficiency': DeficiencyScreen,
  's-condition': ConditionScreen,
  's-spareparts': SparePartsScreen,
  's-engstores': EngStoresScreen,
  's-requisitions': RequisitionsScreen,
  's-rob': RobScreen,
  's-engcrew': EngCrewScreen,
  's-watchschedule': WatchScheduleScreen,
  's-familiarization': FamiliarizationScreen,
  's-appraisal': AppraisalScreen,
  's-ism': IsmScreen,
  's-ptw': PtwScreen,
  's-risk': RiskScreen,
  's-incidents': IncidentsScreen,
  's-psc': PscScreen,
  's-emergency': EmergencyScreen,
  's-marpol': MarpolScreen,
  's-bunker': BunkerScreen,
  's-noon': NoonScreen,
  's-officiallog': OfficialLogScreen,
  's-monthlyreport': MonthlyReportScreen,
  's-shorecomm': ShoreCommScreen,
  's-suptlink': SuptLinkScreen,
  's-dpachannel': DpaChannelScreen,
  's-circulars': CircularsScreen,
  's-settings': SettingsScreen,
};

const SCREENS_WITH_HANDLERS = new Set(
  Object.keys(SCREEN_MAP).filter((id) => id !== 's-dash')
);

const SecondEngineerPortalMainArea = ({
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
          <span className="badge-role">2/E — Second Engineer</span>
          <span>
            <i
              className="fa-solid fa-bell"
              style={{ color: 'var(--text2)', cursor: 'pointer' }}
              aria-hidden
            />
          </span>
          <span>
            <i
              className="fa-solid fa-circle-user"
              style={{ fontSize: '22px', color: 'var(--brand)', cursor: 'pointer' }}
              aria-hidden
            />
          </span>
          <button type="button" className="se-logout-btn" title="Sign out">
            <i className="fa-solid fa-right-from-bracket" aria-hidden />
            Logout
          </button>
        </div>
      </div>

      <div className="content" ref={contentRef}>
        {Object.entries(SCREEN_MAP).map(([screenId, ScreenComponent]) => (
          <PortalScreen key={screenId} id={screenId} screenId={screenId} activeScreen={activeScreen}>
            {SCREENS_WITH_HANDLERS.has(screenId) ? (
              <ScreenComponent portalHandlers={portalHandlers} />
            ) : (
              <ScreenComponent />
            )}
          </PortalScreen>
        ))}

        <PortalInboxScreen activeScreen={activeScreen} />
        <PortalRestHoursScreen portalHandlers={portalHandlers} />

        <SecondEngineerAiAlertsScreen
          portalHandlers={portalHandlers}
          activeScreen={activeScreen}
        />

        <PortalMyProfileScreen
          portalHandlers={portalHandlers}
          sessionInfo={sessionInfo}
          prefix="se"
          defaultRank="2nd Engineer"
          defaultNationality="Indian"
          cdc="IND-MEO-44210"
          passport="P7654321"
          seaman="SB-IN-2020-8834"
          imo="9887654"
          flag="Panama"
          certificates={SE_PROFILE_CERTIFICATES}
        />
      </div>

      <SecondEngineerPortalModals activeModal={activeModal} onCloseModal={onCloseModal} />
      <div
        className={`modal-overlay${activeModal ? ' active' : ''}`}
        id="modal-overlay"
        onClick={onCloseModal}
        aria-hidden={!activeModal}
      />
    </div>
  );
};

export default SecondEngineerPortalMainArea;
