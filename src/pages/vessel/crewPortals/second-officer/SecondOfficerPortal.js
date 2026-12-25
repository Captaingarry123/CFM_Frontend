import React, { useEffect, useMemo, useRef, useState } from 'react';
import './SecondOfficerPortal.css';
import '../shared/portalModalClickGuard.css';
import '../shared/crewPortalSelects.css';
import { useCrewPortalShell, useFontAwesomeCdn, buildSessionInfo } from '../shared/useCrewPortalShell';
import { PortalShellLayout, PortalSidebarNav } from '../shared/PortalSidebar';
import SecondOfficerPortalMainArea from './components/SecondOfficerPortalMainArea';
import { enhanceSoCustomSelects } from '../shared/seCustomSelects';

/**
 * SecondOfficerPortal — vessel portal (React components, no HTML template strings).
 */

const SCREEN_TITLES = {
  's-dash': {
    'icon': 'fa-gauge-high',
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
  's-charts': {
    'icon': 'fa-map',
    'label': 'Chart Management'
  },
  's-voyage': {
    'icon': 'fa-route',
    'label': 'Voyage Planning'
  },
  's-portops': {
    'icon': 'fa-anchor',
    'label': 'Port Operations'
  },
  's-cargo': {
    'icon': 'fa-boxes-stacked',
    'label': 'Cargo Operations'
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
    'label': 'Emergency'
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
      { id: 's-inbox', icon: 'fa-solid fa-inbox', label: 'Live Inbox' },
      { id: 's-pms', icon: 'fa-solid fa-gears', label: 'TechDex PMS' }
    ]
  },
  {
    label: 'Navigation',
    items: [
      { id: 's-charts', icon: 'fa-solid fa-map', label: 'Chart Management' },
      { id: 's-voyage', icon: 'fa-solid fa-route', label: 'Voyage Planning' },
      { id: 's-portops', icon: 'fa-solid fa-anchor', label: 'Port Operations' },
      { id: 's-cargo', icon: 'fa-solid fa-boxes-stacked', label: 'Cargo Operations' },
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
      { id: 's-emergency', icon: 'fa-solid fa-bell-concierge', label: 'Emergency' }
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
    activeModal,
    pageTitle,
    portalHandlers,
    onNav,
    onTab,
    handleSignOut,
    handleRootClick,
    pmsLaunchOverlay
  } = useCrewPortalShell({
    portal: 'second-officer',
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
    if (contentRef.current) contentRef.current.scrollTop = 0;
  }, [activeScreen, contentRef]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const cleanup = enhanceSoCustomSelects(root);
    return cleanup;
  }, [activeScreen, activeModal, portalHandlers.activeTabs]);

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
      onProfileClick={portalHandlers.canOpen('s-myprofile') ? handleProfileClick : undefined}
      overlay={pmsLaunchOverlay}
      sidebarNav={
        <PortalSidebarNav
          portal="second-officer"
          session={session}
          sections={SIDEBAR_SECTIONS}
          activeScreen={activeScreen}
          onNav={onNav}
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
