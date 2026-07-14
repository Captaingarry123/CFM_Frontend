import React, { useEffect, useMemo, useRef, useState } from 'react';
import './ThirdOfficerPortal.css';
import { useCrewPortalShell, useFontAwesomeCdn, buildSessionInfo } from './components/useCrewPortalShell';
import { PortalShellLayout, PortalSidebarNav } from './components/PortalSidebar';
import ThirdOfficerPortalMainArea from './components/ThirdOfficerPortal/ThirdOfficerPortalMainArea';
import { enhanceToCustomSelects } from './seCustomSelects';

/**
 * ThirdOfficerPortal — vessel portal (React components, no HTML template strings).
 */

const SCREEN_TITLES = {
  's-dash': 'Dashboard',
  's-pms': 'TechDex PMS',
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
  's-emergency': 'Emergency Situations',
  's-musterlist': 'Muster List',
  's-aialerts': 'AI Alerts',
  's-settings': 'Settings',
  's-myprofile': 'My Profile',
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

const CLICKABLE_NAV_IDS = [
  's-dash', 's-pms', 's-drills', 's-riskassess', 's-ppe', 's-permits', 's-isps', 's-securitylog',
  's-watchsched', 's-bridgelog', 's-nightorders', 's-marpol', 's-resthours', 's-enclosedspace', 's-certs',
  's-familiarization', 's-appraisal', 's-deficiency', 's-incidents', 's-dailyreport',
  's-emergency', 's-musterlist', 's-myprofile',
];

const DISABLED_NAV_IDS = SIDEBAR_SECTIONS.flatMap((section) =>
  section.items.map((item) => item.id).filter((id) => !CLICKABLE_NAV_IDS.includes(id))
);

const PREFIX = 'to';

const ThirdOfficerPortal = ({ onSignOut, session }) => {
  const [isMinimized, setIsMinimized] = useState(false);
  const rootRef = useRef(null);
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
    onTab,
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

  const handleProfileClick = () => {
    onNav('s-myprofile');
    onTab('myp', 0);
  };

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    return enhanceToCustomSelects(root);
  }, [activeScreen, portalHandlers.activeModal]);

  return (
    <PortalShellLayout
      prefix={PREFIX}
      shellRef={rootRef}
      isMinimized={isMinimized}
      toggleSidebar={toggleSidebar}
      sessionInfo={sessionInfo}
      departmentLabel="Deck Department • 3rd Officer Portal"
      topbarUserId={`${PREFIX}-topbar-user`}
      onSignOut={handleSignOut}
      onProfileClick={handleProfileClick}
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
