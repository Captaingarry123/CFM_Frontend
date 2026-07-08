import React, { useMemo, useState } from 'react';
import './CookStewardPortal.css';
import { useCrewPortalShell, useFontAwesomeCdn, buildSessionInfo } from './components/useCrewPortalShell';
import { PortalShellLayout, PortalSidebarNav } from './components/PortalSidebar';
import CookStewardPortalMainArea from './components/CookStewardPortal/CookStewardPortalMainArea';

/**
 * CookStewardPortal — vessel portal (React components, no HTML template strings).
 */

const SCREEN_TITLES = {
  's-dash': 'Dashboard',
  's-menu': 'Menu Planning',
  's-meallog': 'Meal Service Log',
  's-dietary': 'Crew Dietary Profile',
  's-inventory': 'Provisions Inventory',
  's-request': 'Provisions Request',
  's-haccp': 'Galley Hygiene / HACCP',
  's-waste': 'Food Waste / MARPOL',
  's-staff': 'Messman Assignment',
  's-defreport': 'Deficiency Report',
  's-incident': 'Incident Report',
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
      },
      {
        "id": "s-dietary",
        "icon": "fa-solid fa-heart-pulse",
        "label": "Crew Dietary Profile",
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
        "id": "s-defreport",
        "icon": "fa-solid fa-triangle-exclamation",
        "label": "Deficiency Report",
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

const PREFIX = 'cook';

const CookStewardPortal = ({ onSignOut, session }) => {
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
      departmentLabel="Catering • Cook/Steward Portal"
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
      <CookStewardPortalMainArea
        portalHandlers={portalHandlers}
        contentRef={contentRef}
        pageTitle={pageTitle}
        sessionInfo={sessionInfo}
        handleRootClick={handleRootClick}
      />
    </PortalShellLayout>
  );
};

export default CookStewardPortal;
