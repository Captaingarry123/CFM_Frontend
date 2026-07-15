import React, { useEffect, useMemo, useRef, useState } from 'react';
import './BosunPortal.css';
import { useCrewPortalShell, useFontAwesomeCdn, buildSessionInfo } from './components/useCrewPortalShell';
import { PortalShellLayout, PortalSidebarNav } from './components/PortalSidebar';
import BosunPortalMainArea from './components/BosunPortal/BosunPortalMainArea';
import { enhanceBosunCustomSelects } from './seCustomSelects';

/**
 * BosunPortal — vessel portal (React components, no HTML template strings).
 */

const SCREEN_TITLES = {
  's-dash': 'Dashboard',
  's-pms': 'DeckDex PMS',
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
        "label": "DeckDex PMS",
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

const CLICKABLE_NAV_IDS = ['s-dash', 's-pms', 's-workplan', 's-crewassign', 's-toolbox'];

const DISABLED_NAV_IDS = SIDEBAR_SECTIONS.flatMap((section) =>
  section.items.map((item) => item.id).filter((id) => !CLICKABLE_NAV_IDS.includes(id))
);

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
          sections={SIDEBAR_SECTIONS}
          activeScreen={activeScreen}
          onNav={onNav}
          disabledIds={DISABLED_NAV_IDS}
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
