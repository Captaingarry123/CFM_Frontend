import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useCrewPortalShell, useFontAwesomeCdn } from '../shared/useCrewPortalShell';
import { PortalSidebarNav } from '../shared/PortalSidebar';
import MasterPortalMainArea from './components/MasterPortalMainArea';
import PortalSidebarLogo from '../../../../components/PortalSidebarLogo';
import PortalLogoutButton from '../../../../components/PortalLogoutButton';
import { enhanceMpCustomSelects } from '../shared/seCustomSelects';
import './MasterPortal.css';

/**
 * MasterPortal
 *
 * Single source of truth for the Vessel Master Portal UI. The body markup is
 * embedded as a string; the sidebar is then re-extracted from that string and
 * rebuilt in JSX so it can host the shared <PortalSidebarLogo />, the
 * floating collapse toggle, and the common <PortalLogoutButton />, while the
 * rest of the portal continues to render via dangerouslySetInnerHTML. A
 * single click delegate handles nav, tab, modal, and sign-out actions via
 * data-* attributes. The active screen / tab selection is persisted in
 * localStorage so a page refresh restores the previous view.
 */

const SCREEN_TITLES = {
  's-dashboard': 'Dashboard',
  's-inbox': 'Live Inbox',
  's-crewonboard': 'Crew On Board',
  's-crewprofile': 'Crew Profile',
  's-watchschedule': 'Watch Schedule',
  's-resthours': 'Rest Hours (MLC)',
  's-musterlist': 'Muster List',
  's-cabins': 'Cabin Assignment',
  's-crewchange': 'Crew Change Planning',
  's-shoreaccommodation': 'Shore Accommodation',
  's-familiarization': 'Familiarization',
  's-appraisal': 'Crew Appraisal',
  's-emergency': 'Emergency Plan',
  's-ism': 'ISM / SMS',
  's-drills': 'Drills & Exercises',
  's-ptw': 'Permit to Work',
  's-risk': 'Risk Assessment',
  's-incidents': 'Incidents & Near Miss',
  's-psc': 'PSC Readiness',
  's-sire': 'SIRE / CDI / Vetting',
  's-deficiency': 'Deficiency Tracker',
  's-voyage': 'Voyage Planning',
  's-portops': 'Port Operations',
  's-noon': 'Noon Reports',
  's-shipcerts': 'Ship Certificates',
  's-crewdocs': 'Crew Documents',
  's-officiallog': 'Official Log Book',
  's-orders': 'Standing Orders',
  's-marpol': 'MARPOL / Env Logs',
  's-medical': 'Medical Log',
  's-welfare': 'Crew Welfare',
  's-grievance': 'Grievance',
  's-shorecomm': 'Shore Comm Hub',
  's-suptlink': 'Superintendent Link',
  's-dpalink': 'DPA Channel',
  's-crewinglink': 'Crewing Office Link',
  's-circulars': 'Company Circulars',
  's-pms': 'PMS Overview',
  's-stores': 'Stores & Provisions',
  's-budget': 'Vessel Budget',
  's-monthlyreport': 'Monthly Report',
  's-voyagereport': 'Voyage Reports',
  's-aialerts': 'AI Smart Alerts',
  's-aiassist': 'AI Assistant',
  's-settings': 'Settings',
  's-auditlog': 'Audit Log',
  's-pmsloginhistory': 'PMS Login History'
};

const SIDEBAR_SECTIONS = [
  {
    "label": "Bridge Overview",
    "items": [
      {
        "id": "s-dashboard",
        "icon": "fa-solid fa-gauge-high",
        "label": "Dashboard",
        "itemClass": "ni"
      },
      {
        "id": "s-inbox",
        "icon": "fa-solid fa-inbox",
        "label": "Live Inbox",
        "itemClass": "ni"
      },
      {
        "id": "s-crewonboard",
        "icon": "fa-solid fa-users",
        "label": "Crew On Board",
        "itemClass": "ni"
      },
      {
        "id": "s-crewprofile",
        "icon": "fa-solid fa-id-card",
        "label": "Crew Profile",
        "itemClass": "ni"
      }
    ]
  },
  {
    "label": "Crew Management",
    "items": [
      {
        "id": "s-watchschedule",
        "icon": "fa-solid fa-clock-rotate-left",
        "label": "Watch Schedule",
        "itemClass": "ni"
      },
      {
        "id": "s-resthours",
        "icon": "fa-solid fa-bed",
        "label": "Rest Hours (MLC)",
        "itemClass": "ni"
      },
      {
        "id": "s-musterlist",
        "icon": "fa-solid fa-list-ol",
        "label": "Muster List",
        "itemClass": "ni"
      },
      {
        "id": "s-cabins",
        "icon": "fa-solid fa-door-open",
        "label": "Cabin Assignment",
        "itemClass": "ni"
      },
      {
        "id": "s-crewchange",
        "icon": "fa-solid fa-people-arrows",
        "label": "Crew Change Planning",
        "itemClass": "ni"
      },
      {
        "id": "s-shoreaccommodation",
        "icon": "fa-solid fa-building",
        "label": "Shore Accommodation",
        "itemClass": "ni"
      },
      {
        "id": "s-familiarization",
        "icon": "fa-solid fa-chalkboard-user",
        "label": "Familiarization",
        "itemClass": "ni"
      },
      {
        "id": "s-appraisal",
        "icon": "fa-solid fa-star-half-stroke",
        "label": "Crew Appraisal",
        "itemClass": "ni"
      }
    ]
  },
  {
    "label": "Safety & Compliance",
    "items": [
      {
        "id": "s-emergency",
        "icon": "fa-solid fa-bell",
        "label": "Emergency Plan",
        "itemClass": "ni"
      },
      {
        "id": "s-ism",
        "icon": "fa-solid fa-shield-halved",
        "label": "ISM / SMS",
        "itemClass": "ni"
      },
      {
        "id": "s-drills",
        "icon": "fa-solid fa-fire-extinguisher",
        "label": "Drills & Exercises",
        "itemClass": "ni"
      },
      {
        "id": "s-ptw",
        "icon": "fa-solid fa-helmet-safety",
        "label": "Permit to Work",
        "itemClass": "ni"
      },
      {
        "id": "s-risk",
        "icon": "fa-solid fa-triangle-exclamation",
        "label": "Risk Assessment",
        "itemClass": "ni"
      },
      {
        "id": "s-incidents",
        "icon": "fa-solid fa-burst",
        "label": "Incidents & Near Miss",
        "itemClass": "ni"
      },
      {
        "id": "s-psc",
        "icon": "fa-solid fa-clipboard-check",
        "label": "PSC Readiness",
        "itemClass": "ni"
      },
      {
        "id": "s-sire",
        "icon": "fa-solid fa-magnifying-glass-chart",
        "label": "SIRE / CDI / Vetting",
        "itemClass": "ni"
      },
      {
        "id": "s-deficiency",
        "icon": "fa-solid fa-list-check",
        "label": "Deficiency Tracker",
        "itemClass": "ni"
      }
    ]
  },
  {
    "label": "Navigation & Voyage",
    "items": [
      {
        "id": "s-voyage",
        "icon": "fa-solid fa-route",
        "label": "Voyage Planning",
        "itemClass": "ni"
      },
      {
        "id": "s-portops",
        "icon": "fa-solid fa-anchor",
        "label": "Port Operations",
        "itemClass": "ni"
      },
      {
        "id": "s-noon",
        "icon": "fa-solid fa-sun",
        "label": "Noon Reports",
        "itemClass": "ni"
      }
    ]
  },
  {
    "label": "Documents",
    "items": [
      {
        "id": "s-shipcerts",
        "icon": "fa-solid fa-certificate",
        "label": "Ship Certificates",
        "itemClass": "ni"
      },
      {
        "id": "s-crewdocs",
        "icon": "fa-solid fa-folder-open",
        "label": "Crew Documents",
        "itemClass": "ni"
      },
      {
        "id": "s-officiallog",
        "icon": "fa-solid fa-book",
        "label": "Official Log Book",
        "itemClass": "ni"
      },
      {
        "id": "s-orders",
        "icon": "fa-solid fa-scroll",
        "label": "Standing Orders",
        "itemClass": "ni"
      },
      {
        "id": "s-marpol",
        "icon": "fa-solid fa-leaf",
        "label": "MARPOL / Env Logs",
        "itemClass": "ni"
      }
    ]
  },
  {
    "label": "Medical & Welfare",
    "items": [
      {
        "id": "s-medical",
        "icon": "fa-solid fa-kit-medical",
        "label": "Medical Log",
        "itemClass": "ni"
      },
      {
        "id": "s-welfare",
        "icon": "fa-solid fa-heart",
        "label": "Crew Welfare",
        "itemClass": "ni"
      },
      {
        "id": "s-grievance",
        "icon": "fa-solid fa-comments",
        "label": "Grievance",
        "itemClass": "ni"
      }
    ]
  },
  {
    "label": "Communication",
    "items": [
      {
        "id": "s-shorecomm",
        "icon": "fa-solid fa-satellite-dish",
        "label": "Shore Comm Hub",
        "itemClass": "ni"
      },
      {
        "id": "s-suptlink",
        "icon": "fa-solid fa-link",
        "label": "Superintendent Link",
        "itemClass": "ni"
      },
      {
        "id": "s-circulars",
        "icon": "fa-solid fa-bullhorn",
        "label": "Company Circulars",
        "itemClass": "ni"
      }
    ]
  },
  {
    "label": "Reports",
    "items": [
      {
        "id": "s-monthlyreport",
        "icon": "fa-solid fa-file-lines",
        "label": "Monthly Report",
        "itemClass": "ni"
      },
      {
        "id": "s-voyagereport",
        "icon": "fa-solid fa-file-export",
        "label": "Voyage Reports",
        "itemClass": "ni"
      }
    ]
  },
  {
    "label": "System",
    "items": [
      {
        "id": "s-settings",
        "icon": "fa-solid fa-gear",
        "label": "Settings",
        "itemClass": "ni"
      },
      {
        "id": "s-auditlog",
        "icon": "fa-solid fa-clock-rotate-left",
        "label": "Audit Log",
        "itemClass": "ni"
      },
      {
        "id": "s-pmsloginhistory",
        "icon": "fa-solid fa-right-to-bracket",
        "label": "PMS Login History",
        "itemClass": "ni"
      }
    ]
  }
];

const PORTAL_PREFIX = 'mp';

const FONT_AWESOME_HREF = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css';

const MasterPortal = ({ onSignOut, session }) => {
  const {
    contentRef,
    activeScreen,
    pageTitle,
    portalHandlers,
    onNav,
    handleRootClick,
    pmsLaunchOverlay
  } = useCrewPortalShell({
    prefix: PORTAL_PREFIX,
    screenTitles: SCREEN_TITLES,
    defaultScreen: 's-dashboard',
    onSignOut,
    session
  });

  const rootRef = useRef(null);
  const [isMinimized, setIsMinimized] = useState(false);
  const toggleSidebar = () => setIsMinimized((v) => !v);

  // Load Font Awesome once (icons used throughout the mockup)
  useEffect(() => {
    const id = 'mp-fontawesome-cdn';
    if (!document.getElementById(id)) {
      const link = document.createElement('link');
      link.id = id;
      link.rel = 'stylesheet';
      link.href = FONT_AWESOME_HREF;
      document.head.appendChild(link);
    }
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    return enhanceMpCustomSelects(root);
  }, [activeScreen, portalHandlers.activeModal, portalHandlers.activeTabs]);

  // Drive nav / tabs / modals via a single click delegate
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const SCREEN_KEY = 'mp:activeScreen';
    const TABS_KEY = 'mp:activeTabs';

    const readTabsState = () => {
      try {
        const raw = window.localStorage.getItem(TABS_KEY);
        return raw ? JSON.parse(raw) : {};
      } catch (_) {
        return {};
      }
    };

    const writeTabsState = (state) => {
      try {
        window.localStorage.setItem(TABS_KEY, JSON.stringify(state));
      } catch (_) {
        /* ignore quota / privacy errors */
      }
    };

    const setActiveScreen = (id, { persist = true } = {}) => {
      root.querySelectorAll('.screen').forEach((el) => el.classList.remove('active'));
      const target = root.querySelector('#' + CSS.escape(id));
      if (target) target.classList.add('active');

      root.querySelectorAll('.ni').forEach((el) => el.classList.remove('active'));
      const navItem = root.querySelector('.ni[data-target="' + id + '"]');
      if (navItem) navItem.classList.add('active');

      const titleEl = root.querySelector('#page-title');
      if (titleEl && SCREEN_TITLES[id]) {
        titleEl.textContent = SCREEN_TITLES[id];
      }
      const main = root.querySelector('.main');
      if (main) main.scrollTop = 0;

      if (persist) {
        try {
          window.localStorage.setItem(SCREEN_KEY, id);
        } catch (_) {
          /* ignore */
        }
      }
    };

    const applyTab = (prefix, idx) => {
      const panels = root.querySelectorAll('.tp[id^="' + prefix + '-"]');
      if (!panels.length) return false;
      let found = false;
      let tabsContainer = null;
      panels.forEach((p) => {
        p.classList.remove('active');
        const card = p.closest('.card');
        if (card && !tabsContainer) tabsContainer = card.querySelector('.tabs');
      });
      const targetPanel = root.querySelector('#' + CSS.escape(prefix + '-' + idx));
      if (targetPanel) {
        targetPanel.classList.add('active');
        found = true;
      }
      if (tabsContainer) {
        const tabButtons = Array.from(tabsContainer.children).filter(
          (c) => c.classList && c.classList.contains('tb')
        );
        tabButtons.forEach((t) => t.classList.remove('active'));
        if (tabButtons[idx]) tabButtons[idx].classList.add('active');
      }
      return found;
    };

    const switchTab = (btn, prefix, { persist = true } = {}) => {
      const tabs = btn.parentElement;
      if (!tabs) return;
      tabs.querySelectorAll('.tb').forEach((t) => t.classList.remove('active'));
      btn.classList.add('active');
      const idx = Array.from(tabs.children)
        .filter((c) => c.classList && c.classList.contains('tb'))
        .indexOf(btn);
      const card = tabs.closest('.card') || tabs.parentElement;
      if (!card) return;
      card.querySelectorAll('.tp').forEach((p) => {
        if (p.id && p.id.startsWith(prefix + '-')) p.classList.remove('active');
      });
      const panel = card.querySelector('#' + CSS.escape(prefix + '-' + idx));
      if (panel) panel.classList.add('active');

      if (persist) {
        const state = readTabsState();
        state[prefix] = idx;
        writeTabsState(state);
      }
    };

    // Restore screen + tabs from previous session
    try {
      const savedScreen = window.localStorage.getItem(SCREEN_KEY);
      if (savedScreen && root.querySelector('#' + CSS.escape(savedScreen))) {
        setActiveScreen(savedScreen, { persist: false });
      }
    } catch (_) {
      /* ignore */
    }
    const savedTabs = readTabsState();
    Object.keys(savedTabs).forEach((prefix) => {
      const idx = savedTabs[prefix];
      if (typeof idx === 'number') applyTab(prefix, idx);
    });

    const setModal = (id, open) => {
      const overlay = root.querySelector('#' + CSS.escape(id));
      if (overlay) overlay.classList.toggle('active', open);
    };

    const handleClick = (e) => {
      // Close modal when clicking on backdrop
      const backdrop =
        e.target.classList &&
        (e.target.classList.contains('mp-modal-overlay') ||
          e.target.classList.contains('modal-overlay'));
      if (backdrop) {
        e.target.classList.remove('active');
        return;
      }
      const el = e.target.closest('[data-action]');
      if (!el || !root.contains(el)) return;
      const action = el.getAttribute('data-action');
      if (action === 'signOut') {
        if (typeof onSignOut === 'function') onSignOut();
      }
    };

    root.addEventListener('click', handleClick);
    return () => root.removeEventListener('click', handleClick);
  }, [onSignOut]);

  const sessionInfo = useMemo(
    () => ({
      rank: 'Master',
      name: (session && (session.fullName || session.crewMember)) || '',
      vessel: (session && session.vessel) || 'MV DexCentral Pioneer',
      initials: 'M'
    }),
    [session]
  );

  return (
    <div
      ref={rootRef}
      className={`crew-portal mp-shell${isMinimized ? ' minimized' : ''}`}
      style={{
        position: 'fixed',
        inset: 0,
        background: '#F5F7FA',
        overflow: 'hidden',
        zIndex: 50
      }}
    >
      <nav id="sb" className="sb">
        <button
          type="button"
          className="sb-toggle"
          onClick={toggleSidebar}
          title={isMinimized ? 'Expand Sidebar' : 'Collapse Sidebar'}
          aria-label={isMinimized ? 'Expand Sidebar' : 'Collapse Sidebar'}
        >
          <i
            className={`fa-solid ${
              isMinimized ? 'fa-chevron-right' : 'fa-chevron-left'
            }`}
          />
        </button>

        <PortalSidebarLogo
          isLightMode={false}
          portalTitle="Vessel Master Portal"
          collapsed={isMinimized}
        />

        <div className="vessel-badge-wrap">
          {!isMinimized && (
            <div className="vessel-badge vessel-badge--profile">
              <span className="vessel-badge-avatar" aria-hidden>
                <i className="fa-solid fa-ship" />
              </span>
              <div className="vessel-badge-text">
                <strong>{sessionInfo.vessel}</strong>
                <span className="vessel-sub">Assigned vessel</span>
              </div>
            </div>
          )}
        </div>

        <div className="sb-content">
          <PortalSidebarNav
            sections={SIDEBAR_SECTIONS}
            activeScreen={activeScreen}
            onNav={onNav}
            variant="master"
          />
        </div>

        <div className="user-block">
          <div className="user-ava" aria-hidden>
            M
          </div>
          {!isMinimized && (
            <div className="user-info">
              <div className="un">Master</div>
              <div className="ur">Vessel Command</div>
            </div>
          )}
          <PortalLogoutButton onClick={onSignOut} />
        </div>
      </nav>

      <div className="mp-main-host">
        <MasterPortalMainArea
          session={session}
          portalHandlers={portalHandlers}
          contentRef={contentRef}
          pageTitle={pageTitle}
          sessionInfo={sessionInfo || {}}
          handleRootClick={handleRootClick}
        />
      </div>
      {pmsLaunchOverlay}
    </div>
  );
};

export default MasterPortal;
