import React, { useEffect, useRef, useState } from 'react';
import { populateRankSelects } from '../../constants/crewRanks';
import { populateVesselSelects } from '../../constants/clientFleet';

const TAB_STATE_STORAGE_KEY = 'co-portal-tab-state';

const decodeHtml = (value = '') =>
  String(value)
    .replace(/&amp;/g, '&')
    .replace(/&mdash;/g, '—')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');

const getStoredTabIndex = (screenId, fallback = 0) => {
  try {
    const raw = localStorage.getItem(TAB_STATE_STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return typeof parsed?.[screenId] === 'number' ? parsed[screenId] : fallback;
  } catch {
    return fallback;
  }
};

const storeTabIndex = (screenId, index) => {
  try {
    const raw = localStorage.getItem(TAB_STATE_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    parsed[screenId] = index;
    localStorage.setItem(TAB_STATE_STORAGE_KEY, JSON.stringify(parsed));
  } catch {
    // ignore
  }
};

const activateNestedTab = (tabBtn) => {
  const tabsEl = tabBtn.closest('.tabs');
  if (!tabsEl) return false;

  const screenRoot = tabBtn.closest('.screen.active');
  if (tabsEl.parentElement === screenRoot) return false;

  const container = tabsEl.parentElement;
  if (!container) return false;

  const tabButtons = Array.from(tabsEl.querySelectorAll('.tb'));
  const idx = tabButtons.indexOf(tabBtn);
  if (idx < 0) return false;

  tabButtons.forEach((btn) => btn.classList.remove('active'));
  tabBtn.classList.add('active');

  const panels = Array.from(container.children).filter((el) => el.classList.contains('tp'));
  panels.forEach((panel, panelIdx) => {
    panel.classList.toggle('active', panelIdx === idx);
  });

  return true;
};

/** Screens that use the same tab layout as the Crewing Superintendent portal (no co-screen-card wrapper). */
const SUPT_LAYOUT_SCREEN_IDS = new Set(['s-rotation']);

const CrewingOfficerPortalScreen = ({ screenId, structure, onNavigate, onOpenModal }) => {
  const panelRef = useRef(null);
  const tabCount = structure?.tabs?.length ?? 0;
  const clampTabIndex = (idx) => {
    if (tabCount <= 0) return 0;
    if (idx < 0) return 0;
    if (idx >= tabCount) return Math.max(0, tabCount - 1);
    return idx;
  };
  const [activeTabIndex, setActiveTabIndex] = useState(() =>
    clampTabIndex(getStoredTabIndex(screenId, structure?.defaultTabIndex ?? 0))
  );

  useEffect(() => {
    setActiveTabIndex(
      clampTabIndex(getStoredTabIndex(screenId, structure?.defaultTabIndex ?? 0))
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [screenId, structure?.defaultTabIndex, tabCount]);

  useEffect(() => {
    if (!structure?.hasTabs) return;
    storeTabIndex(screenId, activeTabIndex);
  }, [screenId, activeTabIndex, structure?.hasTabs]);

  useEffect(() => {
    const root = panelRef.current;
    if (!root) return;
    const targets = root.querySelectorAll('[data-show-on-tab]');
    targets.forEach((el) => {
      const allowed = String(el.getAttribute('data-show-on-tab') || '')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      const visible = allowed.includes(String(activeTabIndex));
      el.style.display = visible ? '' : 'none';
    });
  }, [activeTabIndex, structure]);

  useEffect(() => {
    const root = panelRef.current;
    if (!root) return;
    populateRankSelects(root);
    populateVesselSelects(root);
  }, [structure, activeTabIndex, screenId]);

  useEffect(() => {
    const root = panelRef.current;
    if (!root) return undefined;

    const handleClick = (event) => {
      const switchTabBtn = event.target.closest('[data-switch-tab]');
      if (switchTabBtn) {
        const idx = Number.parseInt(switchTabBtn.getAttribute('data-switch-tab'), 10);
        if (!Number.isNaN(idx)) {
          event.preventDefault();
          setActiveTabIndex(idx);
        }
        return;
      }

      const tabBtn = event.target.closest('.tb');
      if (tabBtn && activateNestedTab(tabBtn)) {
        event.preventDefault();
        return;
      }

      const navTarget = event.target.closest('[data-nav-screen]');
      if (navTarget) {
        const nextScreen = navTarget.getAttribute('data-nav-screen');
        const crewId = navTarget.getAttribute('data-crew-id') || '';
        if (nextScreen && onNavigate) {
          event.preventDefault();
          onNavigate(nextScreen, crewId);
        }
        return;
      }

      const modalBtn = event.target.closest('[data-open-modal]');
      if (modalBtn && onOpenModal) {
        event.preventDefault();
        onOpenModal(modalBtn.getAttribute('data-open-modal'));
      }
    };

    root.addEventListener('click', handleClick);
    return () => root.removeEventListener('click', handleClick);
  }, [onNavigate, onOpenModal, screenId, activeTabIndex, setActiveTabIndex]);

  if (!structure) {
    return (
      <div className="screen active" id={screenId}>
        <div className="info-bar">Screen content unavailable.</div>
      </div>
    );
  }

  if (!structure.hasTabs) {
    if (structure.header) {
      return (
        <div className="screen active" id={screenId} ref={panelRef}>
          <div className="card co-screen-card">
            <div
              className="co-screen-header"
              dangerouslySetInnerHTML={{ __html: structure.header }}
            />
            <div className="co-screen-body">
              <div dangerouslySetInnerHTML={{ __html: structure.content || '' }} />
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="screen active" id={screenId} ref={panelRef}>
        <div dangerouslySetInnerHTML={{ __html: structure.content || '' }} />
      </div>
    );
  }

  const { tabs = [], panels = [] } = structure;
  const useSuptLayout = SUPT_LAYOUT_SCREEN_IDS.has(screenId);

  if (useSuptLayout) {
    return (
      <div className="screen active" id={screenId} ref={panelRef}>
        {structure.header ? (
          <div dangerouslySetInnerHTML={{ __html: structure.header }} />
        ) : null}

        <div className="tabs">
          {tabs.map((tab) => (
            <button
              key={`${tab.group}-${tab.index}`}
              type="button"
              className={`tb${activeTabIndex === tab.index ? ' active' : ''}`}
              onClick={() => setActiveTabIndex(tab.index)}
            >
              {decodeHtml(tab.label)}
            </button>
          ))}
        </div>

        {panels.map((panel) => (
          <div
            key={panel.id}
            className={`tp${activeTabIndex === panel.index ? ' active' : ''}`}
            data-tg={panel.group}
            id={panel.id}
            dangerouslySetInnerHTML={{ __html: panel.html }}
          />
        ))}
      </div>
    );
  }

  return (
    <div className="screen active" id={screenId} ref={panelRef}>
      <div className="card co-screen-card">
        {structure.header ? (
          <div
            className="co-screen-header"
            dangerouslySetInnerHTML={{ __html: structure.header }}
          />
        ) : null}

        <div className="co-screen-tabs tabs">
          {tabs.map((tab) => (
            <button
              key={`${tab.group}-${tab.index}`}
              type="button"
              className={`tb${activeTabIndex === tab.index ? ' active' : ''}`}
              onClick={() => setActiveTabIndex(tab.index)}
            >
              {decodeHtml(tab.label)}
            </button>
          ))}
        </div>

        <div className="co-screen-body">
          {panels.map((panel) => (
            <div
              key={panel.id}
              className={`tp${activeTabIndex === panel.index ? ' active' : ''}`}
              id={panel.id}
              dangerouslySetInnerHTML={{ __html: panel.html }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default CrewingOfficerPortalScreen;
