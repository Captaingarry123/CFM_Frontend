import React, { useEffect, useMemo, useRef, useState } from 'react';
import './ETOPortal.css';
import '../shared/portalModalClickGuard.css';
import '../shared/crewPortalSelects.css';
import { useCrewPortalShell, useFontAwesomeCdn, buildSessionInfo } from '../shared/useCrewPortalShell';
import { PortalShellLayout, PortalSidebarNav } from '../shared/PortalSidebar';
import ETOPortalMainArea from './components/ETOPortalMainArea';
import { enhanceEtoCustomSelects } from '../shared/seCustomSelects';

/**
 * ETOPortal — vessel portal (React components, no HTML template strings).
 */

const SCREEN_TITLES = {
  's-dash': 'Dashboard',
  's-inbox': 'Live Inbox',
  's-pms': 'TechDex PMS',
  's-elecoverview': 'Electrical Systems Overview',
  's-mainswitch': 'Main Switchboard',
  's-emergswitch': 'Emergency Switchboard & Generator',
  's-powermgmt': 'Power Management System',
  's-shorepower': 'Shore Power Connection',
  's-ups': 'UPS & Battery Systems',
  's-lighting': 'Lighting Systems',
  's-motors': 'Motor Control & Starters',
  's-automation': 'Automation / PLC Systems',
  's-alarms': 'Alarm & Monitoring System',
  's-navelectronics': 'Navigation Electronics',
  's-comms': 'Communication Systems',
  's-itnetwork': 'IT Network & Cyber Security',
  's-crewit': 'Crew IT / Entertainment',
  's-cctv': 'CCTV & Access Control',
  's-workorders': 'Work Orders / Job Cards',
  's-maintschedule': 'Maintenance Schedule',
  's-workshop': 'Workshop (Electrical)',
  's-calibration': 'Calibration Register',
  's-spareparts': 'Spare Parts (Electrical)',
  's-requisitions': 'Requisitions',
  's-resthours': 'Hours of Rest',
  's-familiarization': 'Familiarization & Training',
  's-appraisal': 'Appraisal',
  's-ism': 'ISM / SMS',
  's-ptw': 'PTW / LOTO',
  's-risk': 'Risk Assessment',
  's-emergency': 'Emergency',
  's-incidents': 'Incident Reporting',
  's-deficiency': 'Deficiency Tracking',
  's-shorecomm': 'Shore Communication',
  's-suptlink': 'Superintendent Link',
  's-aialerts': 'AI Smart Alerts',
  's-settings': 'Settings & Audit Log',
  's-myprofile': 'My Profile',
  's-dailyreport': 'ETO Daily Report',
  's-escalation': 'Escalation to Shore'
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
    label: 'Electronics & IT',
    items: [
      { id: 's-navelectronics', icon: 'fa-solid fa-compass', label: 'Navigation Electronics' },
      { id: 's-comms', icon: 'fa-solid fa-tower-cell', label: 'Communication Systems' },
      { id: 's-itnetwork', icon: 'fa-solid fa-network-wired', label: 'IT Network & Cyber Security' },
      { id: 's-crewit', icon: 'fa-solid fa-wifi', label: 'Crew IT / Entertainment' },
      { id: 's-cctv', icon: 'fa-solid fa-video', label: 'CCTV & Access Control' }
    ]
  },
  {
    label: 'Electrical',
    items: [
      { id: 's-elecoverview', icon: 'fa-solid fa-bolt', label: 'Electrical Readings' },
      { id: 's-mainswitch', icon: 'fa-solid fa-table-cells', label: 'Main Switchboard' },
      { id: 's-emergswitch', icon: 'fa-solid fa-plug-circle-exclamation', label: 'Emergency Generator' },
      { id: 's-powermgmt', icon: 'fa-solid fa-chart-pie', label: 'Power Management' },
      { id: 's-shorepower', icon: 'fa-solid fa-plug', label: 'Shore Power' },
      { id: 's-ups', icon: 'fa-solid fa-car-battery', label: 'UPS & Batteries' },
      { id: 's-lighting', icon: 'fa-solid fa-lightbulb', label: 'Lighting' },
      { id: 's-motors', icon: 'fa-solid fa-fan', label: 'Motors & Starters' },
      { id: 's-automation', icon: 'fa-solid fa-microchip', label: 'Alarms & Automation' }
    ]
  },
  {
    label: 'Maintenance',
    items: [
      { id: 's-workshop', icon: 'fa-solid fa-screwdriver-wrench', label: 'Workshop & Calibration' },
      { id: 's-workorders', icon: 'fa-solid fa-clipboard-list', label: 'Work Orders' },
      { id: 's-spareparts', icon: 'fa-solid fa-puzzle-piece', label: 'Spare Parts (Electrical)' },
      { id: 's-requisitions', icon: 'fa-solid fa-file-invoice', label: 'Requisitions' }
    ]
  },
  {
    label: 'Safety & Compliance',
    items: [
      { id: 's-emergency', icon: 'fa-solid fa-bell', label: 'Emergency' },
      { id: 's-resthours', icon: 'fa-solid fa-bed', label: 'Hours of Rest' },
      { id: 's-familiarization', icon: 'fa-solid fa-chalkboard-user', label: 'Familiarization & Training' },
      { id: 's-appraisal', icon: 'fa-solid fa-star', label: 'Appraisal' },
      { id: 's-ism', icon: 'fa-solid fa-shield-halved', label: 'ISM / SMS' },
      { id: 's-ptw', icon: 'fa-solid fa-lock', label: 'PTW / LOTO' },
      { id: 's-risk', icon: 'fa-solid fa-scale-balanced', label: 'Risk Assessment' },
      { id: 's-incidents', icon: 'fa-solid fa-burst', label: 'Incident Reporting' },
      { id: 's-deficiency', icon: 'fa-solid fa-triangle-exclamation', label: 'Deficiency Tracking' }
    ]
  },
  {
    label: 'Reporting',
    items: [
      { id: 's-dailyreport', icon: 'fa-solid fa-file-lines', label: 'ETO Daily Report' },
      { id: 's-escalation', icon: 'fa-solid fa-arrow-up-right-dots', label: 'Escalation to Shore' }
    ]
  },
  {
    label: 'System',
    items: [
      { id: 's-settings', icon: 'fa-solid fa-sliders', label: 'Settings & Audit Log' }
    ]
  }
];

const PREFIX = 'eto';

const enhancePortalForms = (root, session) => {
  if (!root) return;

  if (session) {
    const name = session.crewMember || session.fullName || session.loginName || '';
    const rank = session.rank || 'Electro-Technical Officer';
    const vessel = session.vessel || 'MV Pacific Voyager';

    const setVal = (id, val) => {
      const el = root.querySelector('#' + id);
      if (el && val) el.value = val;
    };

    setVal('eto-profile-name', name);
    setVal('eto-profile-rank', rank);
    setVal('eto-profile-vessel', vessel);

    const emailEl = root.querySelector('#eto-profile-email');
    if (emailEl && !emailEl.value && name) {
      const slug = name
        .toLowerCase()
        .replace(/[^a-z\s]/g, '')
        .trim()
        .split(/\s+/)
        .map((p) => p[0])
        .join('');
      if (slug) emailEl.placeholder = slug + '@dexcentral.net';
    }

    const badge = root.querySelector('.badge-role');
    if (badge) {
      badge.textContent = name ? `ETO — ${name}` : `ETO — ${rank}`;
    }
  }
};

const ETOPortal = ({ onSignOut, session }) => {
  const rootRef = useRef(null);
  const [isMinimized, setIsMinimized] = useState(false);
  const toggleSidebar = () => setIsMinimized((v) => !v);

  const sessionInfo = useMemo(
    () => buildSessionInfo(session, 'ETO', 'MV Pacific Voyager', 'ETO Portal'),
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
    portal: 'eto',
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
  }, [activeScreen]);

  useEffect(() => {
    enhancePortalForms(rootRef.current, session);
  }, [session, activeScreen]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    return enhanceEtoCustomSelects(root);
  }, [activeScreen, portalHandlers.activeModal, portalHandlers.activeTabs]);

  return (
    <PortalShellLayout
      shellRef={rootRef}
      prefix={PREFIX}
      isMinimized={isMinimized}
      toggleSidebar={toggleSidebar}
      sessionInfo={sessionInfo}
      departmentLabel="Engine Department • ETO Portal"
      topbarUserId={`${PREFIX}-topbar-user`}
      onSignOut={handleSignOut}
      onProfileClick={portalHandlers.canOpen('s-myprofile') ? handleProfileClick : undefined}
      overlay={pmsLaunchOverlay}
      sidebarNav={
        <PortalSidebarNav
          portal="eto"
          session={session}
          sections={SIDEBAR_SECTIONS}
          activeScreen={activeScreen}
          onNav={onNav}
        />
      }
    >
      <ETOPortalMainArea
        portalHandlers={portalHandlers}
        contentRef={contentRef}
        pageTitle={pageTitle}
        sessionInfo={sessionInfo}
        handleRootClick={handleRootClick}
      />
    </PortalShellLayout>
  );
};

export default ETOPortal;
