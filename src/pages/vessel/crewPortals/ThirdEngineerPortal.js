import React, { useMemo, useState } from 'react';
import './ThirdEngineerPortal.css';
import { useCrewPortalShell, useFontAwesomeCdn, buildSessionInfo } from './components/useCrewPortalShell';
import { PortalShellLayout, PortalSidebarNav } from './components/PortalSidebar';
import ThirdEngineerPortalMainArea from './components/ThirdEngineerPortal/ThirdEngineerPortalMainArea';

/**
 * ThirdEngineerPortal — vessel portal (React components, no HTML template strings).
 */

const SCREEN_TITLES = {
  's-dash': {
    'icon': 'fa-chart-line',
    'label': 'Dashboard'
  },
  's-pms': {
    'icon': 'fa-gears',
    'label': 'TechDex PMS'
  },
  's-generators': {
    'icon': 'fa-bolt',
    'label': 'Generators'
  },
  's-boilers': {
    'icon': 'fa-fire',
    'label': 'Boilers'
  },
  's-purifiers': {
    'icon': 'fa-filter',
    'label': 'Purifiers (FO/LO)'
  },
  's-compressors': {
    'icon': 'fa-wind',
    'label': 'Compressors'
  },
  's-fwg': {
    'icon': 'fa-droplet',
    'label': 'Fresh Water Generator'
  },
  's-stp': {
    'icon': 'fa-recycle',
    'label': 'Sewage Treatment'
  },
  's-incinerator': {
    'icon': 'fa-fire-flame-curved',
    'label': 'Incinerator'
  },
  's-ows': {
    'icon': 'fa-oil-can',
    'label': 'Oily Water Separator'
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
  's-spares': {
    'icon': 'fa-warehouse',
    'label': 'Spare Parts'
  },
  's-consumables': {
    'icon': 'fa-boxes-stacked',
    'label': 'Consumables'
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
  's-familiarization': {
    'icon': 'fa-chalkboard-user',
    'label': 'Familiarization'
  },
  's-deficiency': {
    'icon': 'fa-triangle-exclamation',
    'label': 'Deficiency Log'
  },
  's-incidents': {
    'icon': 'fa-burst',
    'label': 'Incident Reporting'
  },
  's-dailyreport': {
    'icon': 'fa-file-lines',
    'label': 'Daily Report (3/E)'
  },
  's-shorecomm': {
    'icon': 'fa-satellite-dish',
    'label': 'Shore Communication'
  },
  's-emergency': {
    'icon': 'fa-bell',
    'label': 'Emergency Situations'
  },
  's-aialerts': {
    'icon': 'fa-robot',
    'label': 'AI Alerts'
  },
  's-settings': {
    'icon': 'fa-cog',
    'label': 'Settings'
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
        "id": "s-pms",
        "icon": "fa-solid fa-gears",
        "label": "TechDex PMS",
        "defaultActive": false
      }
    ]
  },
  {
    "label": "Auxiliary Machinery",
    "items": [
      {
        "id": "s-generators",
        "icon": "fa-solid fa-bolt",
        "label": "Generators",
        "defaultActive": false
      },
      {
        "id": "s-boilers",
        "icon": "fa-solid fa-fire",
        "label": "Boilers",
        "defaultActive": false
      },
      {
        "id": "s-purifiers",
        "icon": "fa-solid fa-filter",
        "label": "Purifiers (FO/LO)",
        "defaultActive": false
      },
      {
        "id": "s-compressors",
        "icon": "fa-solid fa-wind",
        "label": "Compressors",
        "defaultActive": false
      }
    ]
  },
  {
    "label": "Systems",
    "items": [
      {
        "id": "s-fwg",
        "icon": "fa-solid fa-droplet",
        "label": "Fresh Water Generator",
        "defaultActive": false
      },
      {
        "id": "s-stp",
        "icon": "fa-solid fa-recycle",
        "label": "Sewage Treatment",
        "defaultActive": false
      },
      {
        "id": "s-incinerator",
        "icon": "fa-solid fa-fire-flame-curved",
        "label": "Incinerator",
        "defaultActive": false
      },
      {
        "id": "s-ows",
        "icon": "fa-solid fa-oil-can",
        "label": "Oily Water Separator",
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
      }
    ]
  },
  {
    "label": "Stores & Spares",
    "items": [
      {
        "id": "s-spares",
        "icon": "fa-solid fa-warehouse",
        "label": "Spare Parts",
        "defaultActive": false
      },
      {
        "id": "s-consumables",
        "icon": "fa-solid fa-boxes-stacked",
        "label": "Consumables",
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
      },
      {
        "id": "s-familiarization",
        "icon": "fa-solid fa-chalkboard-user",
        "label": "Familiarization",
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
        "id": "s-shorecomm",
        "icon": "fa-solid fa-satellite-dish",
        "label": "Shore Communication",
        "defaultActive": false
      },
      {
        "id": "s-emergency",
        "icon": "fa-solid fa-bell",
        "label": "Emergency Situations",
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

const PREFIX = 'te';

const ThirdEngineerPortal = ({ onSignOut, session }) => {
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
    handleRootClick
  } = useCrewPortalShell({
    prefix: PREFIX,
    screenTitles: SCREEN_TITLES,
    defaultScreen: 's-dash',
    navLockScreen: 's-dash',
    onSignOut
  });

  return (
    <PortalShellLayout
      prefix={PREFIX}
      isMinimized={isMinimized}
      toggleSidebar={toggleSidebar}
      sessionInfo={sessionInfo}
      departmentLabel="Engine Department • 3rd Engineer Portal"
      topbarUserId={`${PREFIX}-topbar-user`}
      onSignOut={handleSignOut}
      sidebarNav={
        <PortalSidebarNav
          sections={SIDEBAR_SECTIONS}
          activeScreen={activeScreen}
          onNav={onNav}
          onlyNavScreen="s-dash"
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
