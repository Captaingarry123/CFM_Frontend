import React, { useEffect, useMemo, useRef, useState } from 'react';
import './SecondOfficerPortal.css';
import { useCrewPortalShell, useFontAwesomeCdn, buildSessionInfo } from './components/useCrewPortalShell';
import { PortalShellLayout, PortalSidebarNav } from './components/PortalSidebar';
import SecondOfficerPortalMainArea from './components/SecondOfficerPortal/SecondOfficerPortalMainArea';
import { enhanceSoCustomSelects } from './seCustomSelects';

/**
 * SecondOfficerPortal — vessel portal (React components, no HTML template strings).
 */

const SCREEN_TITLES = {
  's-dash': {
    'icon': 'fa-gauge-high',
    'label': 'Dashboard'
  },
  's-pms': {
    'icon': 'fa-gears',
    'label': 'TechDex PMS'
  },
  's-charts': {
    'icon': 'fa-map',
    'label': 'Chart Management'
  },
  's-voyage': {
    'icon': 'fa-route',
    'label': 'Voyage Planning'
  },
  's-navequip': {
    'icon': 'fa-satellite-dish',
    'label': 'Navigation Equipment'
  },
  's-bridgeequip': {
    'icon': 'fa-desktop',
    'label': 'Bridge Equipment'
  },
  's-nautpubs': {
    'icon': 'fa-book-atlas',
    'label': 'Nautical Publications'
  },
  's-weather': {
    'icon': 'fa-cloud-sun',
    'label': 'Weather & Routing'
  },
  's-watchsched': {
    'icon': 'fa-clock',
    'label': 'Watch Schedule'
  },
  's-bridgelog': {
    'icon': 'fa-book',
    'label': 'Bridge Log'
  },
  's-nightorders': {
    'icon': 'fa-moon',
    'label': 'Night Orders'
  },
  's-medlocker': {
    'icon': 'fa-kit-medical',
    'label': 'Medical Locker'
  },
  's-medlog': {
    'icon': 'fa-notes-medical',
    'label': 'Medical Log'
  },
  's-medequip': {
    'icon': 'fa-stethoscope',
    'label': 'Medical Equipment'
  },
  's-lsa': {
    'icon': 'fa-life-ring',
    'label': 'LSA Equipment'
  },
  's-ffa': {
    'icon': 'fa-fire-extinguisher',
    'label': 'Fire Fighting (FFA)'
  },
  's-drills': {
    'icon': 'fa-person-running',
    'label': 'Safety Drills'
  },
  's-resthours': {
    'icon': 'fa-bed',
    'label': 'Hours of Rest'
  },
  's-marpol': {
    'icon': 'fa-leaf',
    'label': 'MARPOL Compliance'
  },
  's-crewmove': {
    'icon': 'fa-people-arrows',
    'label': 'Crew Movement'
  },
  's-cabins': {
    'icon': 'fa-door-open',
    'label': 'Cabin Assignment'
  },
  's-emergency': {
    'icon': 'fa-bell-concierge',
    'label': 'Emergency Situations'
  },
  's-certs': {
    'icon': 'fa-certificate',
    'label': 'My Certificates'
  },
  's-familiarization': {
    'icon': 'fa-chalkboard-user',
    'label': 'Familiarization'
  },
  's-appraisal': {
    'icon': 'fa-star',
    'label': 'Appraisal'
  },
  's-deficiency': {
    'icon': 'fa-clipboard-list',
    'label': 'Deficiency Log'
  },
  's-incidents': {
    'icon': 'fa-triangle-exclamation',
    'label': 'Incident Reporting'
  },
  's-dailyreport': {
    'icon': 'fa-file-lines',
    'label': 'Daily Report (2/O)'
  },
  's-shorecomm': {
    'icon': 'fa-satellite',
    'label': 'Shore Communication'
  },
  's-myprofile': {
    'icon': 'fa-user',
    'label': 'My Profile'
  },
  's-settings': {
    'icon': 'fa-cog',
    'label': 'Settings'
  }
};

const SIDEBAR_SECTIONS = [
  {
    label: 'Overview',
    items: [
      { id: 's-dash', icon: 'fa-solid fa-gauge-high', label: 'Dashboard' },
      { id: 's-pms', icon: 'fa-solid fa-gears', label: 'TechDex PMS' }
    ]
  },
  {
    label: 'Navigation',
    items: [
      { id: 's-charts', icon: 'fa-solid fa-map', label: 'Chart Management' },
      { id: 's-voyage', icon: 'fa-solid fa-route', label: 'Voyage Planning' },
      { id: 's-navequip', icon: 'fa-solid fa-satellite-dish', label: 'Navigation Equipment' },
      { id: 's-bridgeequip', icon: 'fa-solid fa-desktop', label: 'Bridge Equipment' },
      { id: 's-nautpubs', icon: 'fa-solid fa-book-atlas', label: 'Nautical Publications' },
      { id: 's-weather', icon: 'fa-solid fa-cloud-sun', label: 'Weather & Routing' }
    ]
  },
  {
    label: 'Watchkeeping',
    items: [
      { id: 's-watchsched', icon: 'fa-solid fa-clock', label: 'Watch Schedule' },
      { id: 's-bridgelog', icon: 'fa-solid fa-book', label: 'Bridge Log' },
      { id: 's-nightorders', icon: 'fa-solid fa-moon', label: 'Night Orders' }
    ]
  },
  {
    label: 'Medical',
    items: [
      { id: 's-medlocker', icon: 'fa-solid fa-kit-medical', label: 'Medical Locker' },
      { id: 's-medlog', icon: 'fa-solid fa-notes-medical', label: 'Medical Log' },
      { id: 's-medequip', icon: 'fa-solid fa-stethoscope', label: 'Medical Equipment' }
    ]
  },
  {
    label: 'Safety',
    items: [
      { id: 's-lsa', icon: 'fa-solid fa-life-ring', label: 'LSA Equipment' },
      { id: 's-ffa', icon: 'fa-solid fa-fire-extinguisher', label: 'Fire Fighting (FFA)' },
      { id: 's-drills', icon: 'fa-solid fa-person-running', label: 'Safety Drills' },
      { id: 's-marpol', icon: 'fa-solid fa-leaf', label: 'MARPOL Compliance' },
      { id: 's-emergency', icon: 'fa-solid fa-bell-concierge', label: 'Emergency Situations' }
    ]
  },
  {
    label: 'Crew',
    items: [
      { id: 's-crewmove', icon: 'fa-solid fa-people-arrows', label: 'Crew Movement' },
      { id: 's-cabins', icon: 'fa-solid fa-door-open', label: 'Cabin Assignment' },
      { id: 's-resthours', icon: 'fa-solid fa-bed', label: 'Hours of Rest' },
      { id: 's-certs', icon: 'fa-solid fa-certificate', label: 'My Certificates' },
      { id: 's-familiarization', icon: 'fa-solid fa-chalkboard-user', label: 'Familiarization' },
      { id: 's-appraisal', icon: 'fa-solid fa-star', label: 'Appraisal' }
    ]
  },
  {
    label: 'Reporting',
    items: [
      { id: 's-deficiency', icon: 'fa-solid fa-clipboard-list', label: 'Deficiency Log' },
      { id: 's-incidents', icon: 'fa-solid fa-triangle-exclamation', label: 'Incident Reporting' },
      { id: 's-dailyreport', icon: 'fa-solid fa-file-lines', label: 'Daily Report (2/O)' },
      { id: 's-shorecomm', icon: 'fa-solid fa-satellite', label: 'Shore Communication' }
    ]
  },
  {
    label: 'System',
    items: [{ id: 's-settings', icon: 'fa-solid fa-cog', label: 'Settings' }]
  }
];

const NON_CLICKABLE_SECTIONS = ['Reporting'];

const DISABLED_NAV_IDS = [
  ...SIDEBAR_SECTIONS.filter((section) =>
    NON_CLICKABLE_SECTIONS.includes(section.label)
  ).flatMap((section) => section.items.map((item) => item.id)),
  's-resthours',
  's-certs',
  's-familiarization',
  's-appraisal'
];

const PREFIX = 'so';

const SecondOfficerPortal = ({ onSignOut, session }) => {
  const [isMinimized, setIsMinimized] = useState(false);
  const toggleSidebar = () => setIsMinimized((v) => !v);
  const rootRef = useRef(null);

  const sessionInfo = useMemo(
    () => buildSessionInfo(session, '2/O', 'MV Pacific Voyager', '2nd Officer Portal'),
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
    onSignOut
  });

  useEffect(() => {
    if (contentRef.current) contentRef.current.scrollTop = 0;
  }, [activeScreen, contentRef]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const cleanup = enhanceSoCustomSelects(root);
    return cleanup;
  }, [activeScreen]);

  return (
    <PortalShellLayout
      prefix={PREFIX}
      shellRef={rootRef}
      isMinimized={isMinimized}
      toggleSidebar={toggleSidebar}
      sessionInfo={sessionInfo}
      departmentLabel="Deck Department • 2nd Officer Portal"
      topbarUserId={`${PREFIX}-topbar-user`}
      onSignOut={handleSignOut}
      sidebarNav={
        <PortalSidebarNav
          sections={SIDEBAR_SECTIONS}
          activeScreen={activeScreen}
          onNav={onNav}
          disabledIds={DISABLED_NAV_IDS}
        />
      }
    >
      <SecondOfficerPortalMainArea
        portalHandlers={portalHandlers}
        contentRef={contentRef}
        pageTitle={pageTitle}
        sessionInfo={sessionInfo}
        handleRootClick={handleRootClick}
      />
    </PortalShellLayout>
  );
};

export default SecondOfficerPortal;
