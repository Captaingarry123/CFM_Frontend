import React, { useEffect, useMemo, useRef, useState } from 'react';
import './ThirdEngineerPortal.css';
import '../shared/portalModalClickGuard.css';
import '../shared/crewPortalSelects.css';
import { useCrewPortalShell, useFontAwesomeCdn, buildSessionInfo } from '../shared/useCrewPortalShell';
import { PortalShellLayout, PortalSidebarNav } from '../shared/PortalSidebar';
import ThirdEngineerPortalMainArea from './components/ThirdEngineerPortalMainArea';
import { enhanceTeCustomSelects } from '../shared/seCustomSelects';

/**
 * ThirdEngineerPortal — vessel portal (React components, no HTML template strings).
 */

const SCREEN_TITLES = {
  's-dash': {
    'icon': 'fa-chart-line',
    'label': 'Dashboard'
  },
  's-inbox': {
    'icon': 'fa-inbox',
    'label': 'Live Inbox'
  },
  's-pms': {
    'icon': 'fa-gears',
    'label': 'TechDex PMS'
  },
  's-watchsched': {
    'icon': 'fa-clock',
    'label': 'Watch Schedule'
  },
  's-enginelog': {
    'icon': 'fa-book',
    'label': 'Engine Log'
  },
  's-readings': {
    'icon': 'fa-temperature-half',
    'label': 'Machinery Readings'
  },
  's-maineng': {
    'icon': 'fa-gear',
    'label': 'Main Engine'
  },
  's-auxsys': {
    'icon': 'fa-gears',
    'label': 'Auxiliary Machinery'
  },
  's-permits': {
    'icon': 'fa-file-shield',
    'label': 'Permit to Work'
  },
  's-riskassess': {
    'icon': 'fa-clipboard-check',
    'label': 'Risk Assessment'
  },
  's-resthours': {
    'icon': 'fa-bed',
    'label': 'Hours of Rest'
  },
  's-certs': {
    'icon': 'fa-certificate',
    'label': 'My Certificates'
  },
  's-incidents': {
    'icon': 'fa-burst',
    'label': 'Incident Reporting'
  },
  's-dailyreport': {
    'icon': 'fa-file-lines',
    'label': 'Daily Report (3/E)'
  },
  's-emergency': {
    'icon': 'fa-bell',
    'label': 'Emergency'
  },
  's-myprofile': {
    'icon': 'fa-user',
    'label': 'Profile'
  }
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
    "label": "Watchkeeping",
    "items": [
      {
        "id": "s-watchsched",
        "icon": "fa-solid fa-clock",
        "label": "Watch Schedule",
        "defaultActive": false
      },
      {
        "id": "s-enginelog",
        "icon": "fa-solid fa-book",
        "label": "Engine Log",
        "defaultActive": false
      },
      {
        "id": "s-readings",
        "icon": "fa-solid fa-temperature-half",
        "label": "Machinery Readings",
        "defaultActive": false
      },
      {
        "id": "s-maineng",
        "icon": "fa-solid fa-gear",
        "label": "Main Engine",
        "defaultActive": false
      },
      {
        "id": "s-auxsys",
        "icon": "fa-solid fa-gears",
        "label": "Auxiliary Machinery",
        "defaultActive": false
      }
    ]
  },
  {
    "label": "Safety & Compliance",
    "items": [
      {
        "id": "s-permits",
        "icon": "fa-solid fa-file-shield",
        "label": "Permit to Work",
        "defaultActive": false
      },
      {
        "id": "s-riskassess",
        "icon": "fa-solid fa-clipboard-check",
        "label": "Risk Assessment",
        "defaultActive": false
      },
      {
        "id": "s-resthours",
        "icon": "fa-solid fa-bed",
        "label": "Hours of Rest",
        "defaultActive": false
      }
    ]
  },
  {
    "label": "Crew & Training",
    "items": [
      {
        "id": "s-certs",
        "icon": "fa-solid fa-certificate",
        "label": "My Certificates",
        "defaultActive": false
      }
    ]
  },
  {
    "label": "Reporting",
    "items": [
      {
        "id": "s-incidents",
        "icon": "fa-solid fa-burst",
        "label": "Incident Reporting",
        "defaultActive": false
      },
      {
        "id": "s-dailyreport",
        "icon": "fa-solid fa-file-lines",
        "label": "Daily Report (3/E)",
        "defaultActive": false
      }
    ]
  },
  {
    "label": "Communication",
    "items": [
      {
        "id": "s-emergency",
        "icon": "fa-solid fa-bell",
        "label": "Emergency",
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
        "label": "Profile",
        "defaultActive": false
      }
    ]
  }
];

const PREFIX = 'te';

const ThirdEngineerPortal = ({ onSignOut, session }) => {
  const rootRef = useRef(null);
  const [isMinimized, setIsMinimized] = useState(false);
  const toggleSidebar = () => setIsMinimized((v) => !v);

  const sessionInfo = useMemo(
    () => buildSessionInfo(session, '3/E', 'MV Pacific Voyager', '3rd Engineer Portal'),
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
    portal: 'third-engineer',
    prefix: PREFIX,
    screenTitles: SCREEN_TITLES,
    defaultScreen: 's-dash',
    onSignOut,
    session
  });

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    return enhanceTeCustomSelects(root);
  }, [activeScreen, portalHandlers.activeModal, portalHandlers.activeTabs]);

  return (
    <PortalShellLayout
      prefix={PREFIX}
      shellRef={rootRef}
      isMinimized={isMinimized}
      toggleSidebar={toggleSidebar}
      sessionInfo={sessionInfo}
      departmentLabel="Engine Department • 3rd Engineer Portal"
      topbarUserId={`${PREFIX}-topbar-user`}
      onSignOut={handleSignOut}
      overlay={pmsLaunchOverlay}
      sidebarNav={
        <PortalSidebarNav
          portal="third-engineer"
          session={session}
          sections={SIDEBAR_SECTIONS}
          activeScreen={activeScreen}
          onNav={onNav}
        />
      }
    >
      <ThirdEngineerPortalMainArea
        portalHandlers={portalHandlers}
        contentRef={contentRef}
        pageTitle={pageTitle}
        sessionInfo={sessionInfo}
        handleRootClick={handleRootClick}
      />
    </PortalShellLayout>
  );
};

export default ThirdEngineerPortal;
