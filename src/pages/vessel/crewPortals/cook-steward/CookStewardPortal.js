import React, { useEffect, useMemo, useRef, useState } from 'react';
import './CookStewardPortal.css';
import '../shared/portalModalClickGuard.css';
import '../shared/crewPortalSelects.css';
import { enhanceCookCustomSelects } from '../shared/seCustomSelects';
import { useCrewPortalShell, useFontAwesomeCdn, buildSessionInfo } from '../shared/useCrewPortalShell';
import { PortalShellLayout, PortalSidebarNav } from '../shared/PortalSidebar';
import CookStewardPortalMainArea from './components/CookStewardPortalMainArea';

/**
 * CookStewardPortal — vessel portal (React components, no HTML template strings).
 */

const SCREEN_TITLES = {
  's-dash': 'Dashboard',
  's-inbox': 'Live Inbox',
  's-menu': 'Menu Planning',
  's-meallog': 'Meal Service Log',
  's-inventory': 'Provisions Inventory',
  's-request': 'Provisions Request',
  's-haccp': 'Galley Hygiene / HACCP',
  's-waste': 'Food Waste / MARPOL',
  's-staff': 'Messman Assignment',
  's-incident': 'Incident Report',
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
    "label": "Meal Management",
    "items": [
      {
        "id": "s-menu",
        "icon": "fa-solid fa-book-open",
        "label": "Menu Planning",
        "defaultActive": false
      },
      {
        "id": "s-meallog",
        "icon": "fa-solid fa-clipboard-list",
        "label": "Meal Service Log",
        "defaultActive": false
      }
    ]
  },
  {
    "label": "Provisions & Stores",
    "items": [
      {
        "id": "s-inventory",
        "icon": "fa-solid fa-boxes-stacked",
        "label": "Provisions Inventory",
        "defaultActive": false
      },
      {
        "id": "s-request",
        "icon": "fa-solid fa-cart-shopping",
        "label": "Provisions Request",
        "defaultActive": false
      }
    ]
  },
  {
    "label": "Hygiene & Compliance",
    "items": [
      {
        "id": "s-haccp",
        "icon": "fa-solid fa-shield-virus",
        "label": "Galley Hygiene / HACCP",
        "defaultActive": false
      },
      {
        "id": "s-waste",
        "icon": "fa-solid fa-recycle",
        "label": "Food Waste / MARPOL",
        "defaultActive": false
      }
    ]
  },
  {
    "label": "Staff & Reporting",
    "items": [
      {
        "id": "s-staff",
        "icon": "fa-solid fa-users",
        "label": "Messman Assignment",
        "defaultActive": false
      },
      {
        "id": "s-incident",
        "icon": "fa-solid fa-burst",
        "label": "Incident Report",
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

const PREFIX = 'cook';

const CookStewardPortal = ({ onSignOut, session }) => {
  const rootRef = useRef(null);
  const [isMinimized, setIsMinimized] = useState(false);
  const toggleSidebar = () => setIsMinimized((v) => !v);

  const sessionInfo = useMemo(
    () => buildSessionInfo(session, 'Cook/Steward', 'MV Pacific Voyager', 'Cook/Steward Portal'),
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
    portal: 'cook-steward',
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
    return enhanceCookCustomSelects(root);
  }, [activeScreen, portalHandlers.activeModal, portalHandlers.activeTabs]);

  return (
    <PortalShellLayout
      prefix={PREFIX}
      shellRef={rootRef}
      isMinimized={isMinimized}
      toggleSidebar={toggleSidebar}
      sessionInfo={sessionInfo}
      departmentLabel="Catering • Cook/Steward Portal"
      topbarUserId={`${PREFIX}-topbar-user`}
      onSignOut={handleSignOut}
      onProfileClick={portalHandlers.canOpen('s-myprofile') ? handleProfileClick : undefined}
      overlay={pmsLaunchOverlay}
      sidebarNav={
        <PortalSidebarNav
          portal="cook-steward"
          session={session}
          sections={SIDEBAR_SECTIONS}
          activeScreen={activeScreen}
          onNav={onNav}
        />
      }
    >
      <CookStewardPortalMainArea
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

export default CookStewardPortal;
