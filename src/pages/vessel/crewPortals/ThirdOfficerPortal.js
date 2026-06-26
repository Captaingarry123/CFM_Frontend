import React, { useMemo, useState } from 'react';
import './ThirdOfficerPortal.css';
import { useCrewPortalShell, useFontAwesomeCdn, buildSessionInfo } from './components/useCrewPortalShell';
import { PortalShellLayout, PortalSidebarNav } from './components/PortalSidebar';
import ThirdOfficerPortalMainArea from './components/ThirdOfficerPortal/ThirdOfficerPortalMainArea';

/**
 * ThirdOfficerPortal — vessel portal (React components, no HTML template strings).
 */

const SCREEN_TITLES = {
  's-dash': 'Dashboard',
  's-pms': 'TechDex PMS',
  's-lsa': 'LSA Equipment',
  's-ffa': 'Fire Fighting (FFA)',
  's-pyrotechnics': 'Pyrotechnics',
  's-eebd': 'EEBD & BA Sets',
  's-drills': 'Safety Drills',
  's-riskassess': 'Risk Assessment',
  's-ppe': 'PPE Management',
  's-permits': 'Permit to Work',
  's-isps': 'ISPS Security',
  's-securitylog': 'Security Log',
  's-watchsched': 'Watch Schedule',
  's-bridgelog': 'Bridge Log',
  's-nightorders': 'Night Orders',
  's-marpol': 'MARPOL Compliance',
  's-resthours': 'Hours of Rest',
  's-enclosedspace': 'Enclosed Space Entry',
  's-certs': 'My Certificates',
  's-familiarization': 'Familiarization',
  's-appraisal': 'Appraisal',
  's-deficiency': 'Deficiency Log',
  's-incidents': 'Incident Reporting',
  's-dailyreport': 'Daily Report (3/O)',
  's-shorecomm': 'Shore Communication',
  's-emergency': 'Emergency Situations',
  's-musterlist': 'Muster List',
  's-aialerts': 'AI Alerts',
  's-settings': 'Settings'
};

const SIDEBAR_SECTIONS = [
  {
    "label": "Overview",
    "items": [
      {
        "id": "s-dash",
        "icon": "fa-solid fa-gauge-high",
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
    "label": "Safety Equipment",
    "items": [
      {
        "id": "s-lsa",
        "icon": "fa-solid fa-life-ring",
        "label": "LSA Equipment",
        "defaultActive": false
      },
      {
        "id": "s-ffa",
        "icon": "fa-solid fa-fire-extinguisher",
        "label": "Fire Fighting (FFA)",
        "defaultActive": false
      },
      {
        "id": "s-pyrotechnics",
        "icon": "fa-solid fa-burst",
        "label": "Pyrotechnics",
        "defaultActive": false
      },
      {
        "id": "s-eebd",
        "icon": "fa-solid fa-mask-ventilator",
        "label": "EEBD & BA Sets",
        "defaultActive": false
      }
    ]
  },
  {
    "label": "Safety Management",
    "items": [
      {
        "id": "s-drills",
        "icon": "fa-solid fa-person-running",
        "label": "Safety Drills",
        "defaultActive": false
      },
      {
        "id": "s-riskassess",
        "icon": "fa-solid fa-clipboard-check",
        "label": "Risk Assessment",
        "defaultActive": false
      },
      {
        "id": "s-ppe",
        "icon": "fa-solid fa-hard-hat",
        "label": "PPE Management",
        "defaultActive": false
      },
      {
        "id": "s-permits",
        "icon": "fa-solid fa-file-shield",
        "label": "Permit to Work",
        "defaultActive": false
      }
    ]
  },
  {
    "label": "Security (ISPS)",
    "items": [
      {
        "id": "s-isps",
        "icon": "fa-solid fa-lock",
        "label": "ISPS Security",
        "defaultActive": false
      },
      {
        "id": "s-securitylog",
        "icon": "fa-solid fa-shield",
        "label": "Security Log",
        "defaultActive": false
      }
    ]
  },
  {
    "label": "Watch-Keeping",
    "items": [
      {
        "id": "s-watchsched",
        "icon": "fa-solid fa-clock",
        "label": "Watch Schedule",
        "defaultActive": false
      },
      {
        "id": "s-bridgelog",
        "icon": "fa-solid fa-book",
        "label": "Bridge Log",
        "defaultActive": false
      },
      {
        "id": "s-nightorders",
        "icon": "fa-solid fa-moon",
        "label": "Night Orders",
        "defaultActive": false
      }
    ]
  },
  {
    "label": "Compliance",
    "items": [
      {
        "id": "s-marpol",
        "icon": "fa-solid fa-leaf",
        "label": "MARPOL Compliance",
        "defaultActive": false
      },
      {
        "id": "s-resthours",
        "icon": "fa-solid fa-bed",
        "label": "Hours of Rest",
        "defaultActive": false
      },
      {
        "id": "s-enclosedspace",
        "icon": "fa-solid fa-door-closed",
        "label": "Enclosed Space Entry",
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
      },
      {
        "id": "s-appraisal",
        "icon": "fa-solid fa-star",
        "label": "Appraisal",
        "defaultActive": false
      }
    ]
  },
  {
    "label": "Reporting & Communication",
    "items": [
      {
        "id": "s-deficiency",
        "icon": "fa-solid fa-clipboard-list",
        "label": "Deficiency Log",
        "defaultActive": false
      },
      {
        "id": "s-incidents",
        "icon": "fa-solid fa-triangle-exclamation",
        "label": "Incident Reporting",
        "defaultActive": false
      },
      {
        "id": "s-dailyreport",
        "icon": "fa-solid fa-file-lines",
        "label": "Daily Report (3/O)",
        "defaultActive": false
      },
      {
        "id": "s-shorecomm",
        "icon": "fa-solid fa-satellite",
        "label": "Shore Communication",
        "defaultActive": false
      }
    ]
  },
  {
    "label": "Emergency",
    "items": [
      {
        "id": "s-emergency",
        "icon": "fa-solid fa-exclamation-triangle",
        "label": "Emergency Situations",
        "defaultActive": false
      },
      {
        "id": "s-musterlist",
        "icon": "fa-solid fa-users-rectangle",
        "label": "Muster List",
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

const PREFIX = 'to';

const ThirdOfficerPortal = ({ onSignOut, session }) => {
  const [isMinimized, setIsMinimized] = useState(false);
  const toggleSidebar = () => setIsMinimized((v) => !v);

  const sessionInfo = useMemo(
    () => buildSessionInfo(session, '3/O', 'MV Pacific Voyager', '3rd Officer Portal'),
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
      departmentLabel="Deck Department • 3rd Officer Portal"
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
      <ThirdOfficerPortalMainArea
        portalHandlers={portalHandlers}
        contentRef={contentRef}
        pageTitle={pageTitle}
        sessionInfo={sessionInfo}
        handleRootClick={handleRootClick}
      />
    </PortalShellLayout>
  );
};

export default ThirdOfficerPortal;
