import React, { useEffect, useMemo, useRef, useState } from 'react';
import './BosunPortal.css';
import '../shared/portalModalClickGuard.css';
import '../shared/crewPortalSelects.css';
import { useCrewPortalShell, useFontAwesomeCdn, buildSessionInfo } from '../shared/useCrewPortalShell';
import { PortalShellLayout, PortalSidebarNav } from '../shared/PortalSidebar';
import BosunPortalMainArea from './components/BosunPortalMainArea';
import { enhanceBosunCustomSelects } from '../shared/seCustomSelects';

/**
 * BosunPortal — vessel portal (React components, no HTML template strings).
 */

const SCREEN_TITLES = {
  's-dash': 'Dashboard',
  's-inbox': 'Live Inbox',
  's-pms': 'TechDex PMS',
  's-workplan': 'Daily Work Plan',
  's-crewassign': 'AB/OS Work Assignment',
  's-toolbox': 'Toolbox Talks',
  's-weather': 'Weather & Sea State',
  's-permits': 'Permit to Work',
  's-riskassess': 'Risk Assessment',
  's-resthours': 'Hours of Rest',
  's-deficiency': 'Deficiency Log',
  's-incidents': 'Incident Reporting',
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
    "label": "Daily Operations",
    "items": [
      {
        "id": "s-workplan",
        "icon": "fa-solid fa-clipboard-list",
        "label": "Daily Work Plan",
        "defaultActive": false
      },
      {
        "id": "s-crewassign",
        "icon": "fa-solid fa-users",
        "label": "AB/OS Work Assignment",
        "defaultActive": false
      },
      {
        "id": "s-toolbox",
        "icon": "fa-solid fa-comments",
        "label": "Toolbox Talks",
        "defaultActive": false
      },
      {
        "id": "s-weather",
        "icon": "fa-solid fa-cloud-sun",
        "label": "Weather & Sea State",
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
    "label": "Reporting",
    "items": [
      {
        "id": "s-deficiency",
        "icon": "fa-solid fa-triangle-exclamation",
        "label": "Deficiency Log",
        "defaultActive": false
      },
      {
        "id": "s-incidents",
        "icon": "fa-solid fa-burst",
        "label": "Incident Reporting",
        "defaultActive": false
      }
    ]
  },
  {
    "label": "Personal",
    "items": [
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

const PREFIX = 'bosun';

const BosunPortal = ({ onSignOut, session }) => {
  const [isMinimized, setIsMinimized] = useState(false);
  const rootRef = useRef(null);
  const toggleSidebar = () => setIsMinimized((v) => !v);

  const sessionInfo = useMemo(
    () => buildSessionInfo(session, 'Bosun', 'MV Pacific Voyager', 'Bosun Portal'),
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
    portal: 'bosun',
    prefix: PREFIX,
    screenTitles: SCREEN_TITLES,
    defaultScreen: 's-dash',
    onSignOut,
    session
  });

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    return enhanceBosunCustomSelects(root);
  }, [activeScreen, portalHandlers.activeModal]);

  return (
    <PortalShellLayout
      prefix={PREFIX}
      shellRef={rootRef}
      isMinimized={isMinimized}
      toggleSidebar={toggleSidebar}
      sessionInfo={sessionInfo}
      departmentLabel="Deck Department • Bosun Portal"
      topbarUserId={`${PREFIX}-topbar-user`}
      onSignOut={handleSignOut}
      overlay={pmsLaunchOverlay}
      sidebarNav={
        <PortalSidebarNav
          portal="bosun"
          session={session}
          sections={SIDEBAR_SECTIONS}
          activeScreen={activeScreen}
          onNav={onNav}
        />
      }
    >
      <BosunPortalMainArea
        portalHandlers={portalHandlers}
        contentRef={contentRef}
        pageTitle={pageTitle}
        sessionInfo={sessionInfo}
        handleRootClick={handleRootClick}
      />
    </PortalShellLayout>
  );
};

export default BosunPortal;
