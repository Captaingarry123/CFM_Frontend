import React, { useEffect, useMemo, useRef, useState } from 'react';
import './ABOSPortal.css';
import '../shared/portalModalClickGuard.css';
import '../shared/crewPortalSelects.css';
import { useCrewPortalShell, useFontAwesomeCdn, buildSessionInfo } from '../shared/useCrewPortalShell';
import { PortalShellLayout, PortalSidebarNav } from '../shared/PortalSidebar';
import ABOSPortalMainArea from './components/ABOSPortalMainArea';
import { enhanceAbosCustomSelects } from '../shared/seCustomSelects';

/**
 * ABOSPortal — vessel portal (React components, no HTML template strings).
 */

const SCREEN_TITLES = {
  's-dash': 'Dashboard',
  's-inbox': 'Live Inbox',
  's-mytasks': 'My Tasks Today',
  's-taskreport': 'Task Completion Report',
  's-defreport': 'Deficiency Report',
  's-incident': 'Incident / Near Miss',
  's-resthours': 'Hours of Rest',
  's-certs': 'My Certificates',
  's-emergency': 'Emergency Procedures',
  's-myprofile': 'My Profile'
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
  },
  {
    "label": "Account",
    "items": [
      {
        "id": "s-myprofile",
        "icon": "fa-solid fa-user",
        "label": "My Profile",
        "defaultActive": false
      }
    ]
  }
];

const PREFIX = 'abos';

const ABOSPortal = ({ onSignOut, session }) => {
  const [isMinimized, setIsMinimized] = useState(false);
  const rootRef = useRef(null);
  const toggleSidebar = () => setIsMinimized((v) => !v);

  const sessionInfo = useMemo(
    () => buildSessionInfo(session, 'AB/OS', 'MV Pacific Voyager', 'AB/OS Portal'),
    [session]
  );

  useFontAwesomeCdn(`${PREFIX}-fontawesome-cdn`);

  const {
    contentRef,
    activeScreen,
    pageTitle,
    portalHandlers,
    onNav,
    onTab,
    handleSignOut,
    handleRootClick,
    pmsLaunchOverlay
  } = useCrewPortalShell({
    portal: 'ab-os',
    prefix: PREFIX,
    screenTitles: SCREEN_TITLES,
    defaultScreen: 's-dash',
    onSignOut,
    session
  });

  const handleProfileClick = () => {
    onNav('s-myprofile');
    onTab('myp', 0);
  };

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    return enhanceAbosCustomSelects(root);
  }, [activeScreen, portalHandlers.activeModal]);

  return (
    <PortalShellLayout
      prefix={PREFIX}
      shellRef={rootRef}
      isMinimized={isMinimized}
      toggleSidebar={toggleSidebar}
      sessionInfo={sessionInfo}
      departmentLabel="Deck Department • AB/OS Portal"
      topbarUserId={`${PREFIX}-topbar-user`}
      onSignOut={handleSignOut}
      onProfileClick={portalHandlers.canOpen('s-myprofile') ? handleProfileClick : undefined}
      overlay={pmsLaunchOverlay}
      sidebarNav={
        <PortalSidebarNav
          portal="ab-os"
          session={session}
          sections={SIDEBAR_SECTIONS}
          activeScreen={activeScreen}
          onNav={onNav}
        />
      }
    >
      <ABOSPortalMainArea
        portalHandlers={portalHandlers}
        contentRef={contentRef}
        pageTitle={pageTitle}
        sessionInfo={sessionInfo}
        handleRootClick={handleRootClick}
        onProfileClick={portalHandlers.canOpen('s-myprofile') ? handleProfileClick : undefined}
      />
    </PortalShellLayout>
  );
};

export default ABOSPortal;
