import React, { useEffect, useMemo, useRef, useState } from 'react';
import './OilerWiperPortal.css';
import '../shared/portalModalClickGuard.css';
import '../shared/crewPortalSelects.css';
import { useCrewPortalShell, useFontAwesomeCdn, buildSessionInfo } from '../shared/useCrewPortalShell';
import { PortalShellLayout, PortalSidebarNav } from '../shared/PortalSidebar';
import OilerWiperPortalMainArea from './components/OilerWiperPortalMainArea';
import { enhanceOwCustomSelects } from '../shared/seCustomSelects';

/**
 * OilerWiperPortal — vessel portal (React components, no HTML template strings).
 */

const SCREEN_TITLES = {
  's-dash': 'Dashboard',
  's-inbox': 'Live Inbox',
  's-pms': 'TechDex PMS',
  's-mytasks': 'My Tasks Today',
  's-taskreport': 'Task Completion Report',
  's-defreport': 'Deficiency Report',
  's-incident': 'Incident / Near Miss',
  's-resthours': 'Hours of Rest',
  's-certs': 'My Certificates',
  's-emergency': 'Emergency Procedures'
};

const SIDEBAR_SECTIONS = [
  {
    "label": "Overview",
    "items": [
      {
        "id": "s-dash",
        "icon": "fa-solid fa-chart-line",
        "label": "Dashboard",
        "defaultActive": true
      },
      {
        "id": "s-inbox",
        "icon": "fa-solid fa-inbox",
        "label": "Live Inbox",
        "defaultActive": false
      },
      {
        "id": "s-pms",
        "icon": "fa-solid fa-gears",
        "label": "TechDex PMS",
        "defaultActive": false
      }
    ]
  },
  {
    "label": "My Work",
    "items": [
      {
        "id": "s-mytasks",
        "icon": "fa-solid fa-list-check",
        "label": "My Tasks Today",
        "defaultActive": false
      },
      {
        "id": "s-taskreport",
        "icon": "fa-solid fa-clipboard-check",
        "label": "Task Completion Report",
        "defaultActive": false
      }
    ]
  },
  {
    "label": "Reporting",
    "items": [
      {
        "id": "s-defreport",
        "icon": "fa-solid fa-triangle-exclamation",
        "label": "Deficiency Report",
        "defaultActive": false
      },
      {
        "id": "s-incident",
        "icon": "fa-solid fa-burst",
        "label": "Incident / Near Miss",
        "defaultActive": false
      }
    ]
  },
  {
    "label": "Personal",
    "items": [
      {
        "id": "s-resthours",
        "icon": "fa-solid fa-bed",
        "label": "Hours of Rest",
        "defaultActive": false
      },
      {
        "id": "s-certs",
        "icon": "fa-solid fa-certificate",
        "label": "My Certificates",
        "defaultActive": false
      },
      {
        "id": "s-emergency",
        "icon": "fa-solid fa-bell",
        "label": "Emergency Procedures",
        "defaultActive": false
      }
    ]
  }
];

const PREFIX = 'ow';

const OilerWiperPortal = ({ onSignOut, session }) => {
  const [isMinimized, setIsMinimized] = useState(false);
  const rootRef = useRef(null);
  const toggleSidebar = () => setIsMinimized((v) => !v);

  const sessionInfo = useMemo(
    () => buildSessionInfo(session, 'Oiler/Wiper', 'MV Pacific Voyager', 'Oiler/Wiper Portal'),
    [session]
  );

  useFontAwesomeCdn(`${PREFIX}-fontawesome-cdn`);

  const {
    contentRef,
    activeScreen,
    pageTitle,
    portalHandlers,
    onNav,
    handleSignOut,
    handleRootClick,
    pmsLaunchOverlay
  } = useCrewPortalShell({
    portal: 'oiler-wiper',
    prefix: PREFIX,
    screenTitles: SCREEN_TITLES,
    defaultScreen: 's-dash',
    onSignOut,
    session
  });

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    return enhanceOwCustomSelects(root);
  }, [activeScreen, portalHandlers.activeModal]);

  return (
    <PortalShellLayout
      prefix={PREFIX}
      shellRef={rootRef}
      isMinimized={isMinimized}
      toggleSidebar={toggleSidebar}
      sessionInfo={sessionInfo}
      departmentLabel="Engine Department • Oiler/Wiper Portal"
      topbarUserId={`${PREFIX}-topbar-user`}
      onSignOut={handleSignOut}
      overlay={pmsLaunchOverlay}
      sidebarNav={
        <PortalSidebarNav
          portal="oiler-wiper"
          session={session}
          sections={SIDEBAR_SECTIONS}
          activeScreen={activeScreen}
          onNav={onNav}
        />
      }
    >
      <OilerWiperPortalMainArea
        portalHandlers={portalHandlers}
        contentRef={contentRef}
        pageTitle={pageTitle}
        sessionInfo={sessionInfo}
        handleRootClick={handleRootClick}
      />
    </PortalShellLayout>
  );
};

export default OilerWiperPortal;
