import React, { useMemo, useState } from 'react';
import './OilerWiperPortal.css';
import { useCrewPortalShell, useFontAwesomeCdn, buildSessionInfo } from './components/useCrewPortalShell';
import { PortalShellLayout, PortalSidebarNav } from './components/PortalSidebar';
import OilerWiperPortalMainArea from './components/OilerWiperPortal/OilerWiperPortalMainArea';

/**
 * OilerWiperPortal — vessel portal (React components, no HTML template strings).
 */

const SCREEN_TITLES = {
  's-dash': 'Dashboard',
  's-pms': 'TechDex PMS',
  's-mytasks': 'My Tasks Today',
  's-taskreport': 'Task Completion Report',
  's-roundslog': 'Engine Room Rounds',
  's-defreport': 'Deficiency Report',
  's-incident': 'Incident / Near Miss',
  's-resthours': 'Hours of Rest',
  's-certs': 'My Certificates',
  's-emergency': 'Emergency Procedures',
  's-aialerts': 'AI Alerts',
  's-settings': 'Settings'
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
      },
      {
        "id": "s-roundslog",
        "icon": "fa-solid fa-route",
        "label": "Engine Room Rounds",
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
    "label": "System",
    "items": [
      {
        "id": "s-aialerts",
        "icon": "fa-solid fa-robot",
        "label": "AI Alerts",
        "defaultActive": false
      },
      {
        "id": "s-settings",
        "icon": "fa-solid fa-cog",
        "label": "Settings",
        "defaultActive": false
      }
    ]
  }
];

const PREFIX = 'ow';

const OilerWiperPortal = ({ onSignOut, session }) => {
  const [isMinimized, setIsMinimized] = useState(false);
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
    prefix: PREFIX,
    screenTitles: SCREEN_TITLES,
    defaultScreen: 's-dash',
    onSignOut,
    session
  });

  return (
    <PortalShellLayout
      prefix={PREFIX}
      isMinimized={isMinimized}
      toggleSidebar={toggleSidebar}
      sessionInfo={sessionInfo}
      departmentLabel="Engine Department • Oiler/Wiper Portal"
      topbarUserId={`${PREFIX}-topbar-user`}
      onSignOut={handleSignOut}
      overlay={pmsLaunchOverlay}
      sidebarNav={
        <PortalSidebarNav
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
