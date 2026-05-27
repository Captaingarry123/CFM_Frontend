import React, { useEffect, useMemo, useRef, useState } from 'react';
import profileStructure from './portalCrewProfileStructure.json';
import { getPortalCrewProfile, personalizeProfileHtml } from './portalCrewProfiles';
import './PortalCrewProfileDetail.css';

const decodeHtml = (value = '') =>
  String(value)
    .replace(/&amp;/g, '&')
    .replace(/&mdash;/g, '—')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');

const getStoredTabIndex = (storageKey, screenId, fallback = 0) => {
  try {
    const raw = localStorage.getItem(storageKey);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return typeof parsed?.[screenId] === 'number' ? parsed[screenId] : fallback;
  } catch {
    return fallback;
  }
};

const storeTabIndex = (storageKey, screenId, index) => {
  try {
    const raw = localStorage.getItem(storageKey);
    const parsed = raw ? JSON.parse(raw) : {};
    parsed[screenId] = index;
    localStorage.setItem(storageKey, JSON.stringify(parsed));
  } catch {
    // ignore
  }
};

const ProfileRow = ({ label, children }) => (
  <tr>
    <td className="co-profile-label">{label}</td>
    <td className="co-profile-field">{children}</td>
  </tr>
);

const PortalCrewProfileDetail = ({
  crewId,
  profileRow,
  backScreenId,
  screenId = 'portal-crew-profile-detail',
  tabStorageKey = 'portal-crew-profile-tab-state',
  structure = profileStructure,
  viewOnly = false,
  onNavigate,
  onOpenModal,
}) => {
  const panelRef = useRef(null);
  const crew = useMemo(() => getPortalCrewProfile(crewId, profileRow), [crewId, profileRow]);
  const [activeTabIndex, setActiveTabIndex] = useState(() =>
    getStoredTabIndex(tabStorageKey, screenId, structure?.defaultTabIndex ?? 0)
  );

  useEffect(() => {
    setActiveTabIndex(getStoredTabIndex(tabStorageKey, screenId, structure?.defaultTabIndex ?? 0));
  }, [crewId, screenId, structure?.defaultTabIndex, tabStorageKey]);

  useEffect(() => {
    storeTabIndex(tabStorageKey, screenId, activeTabIndex);
  }, [activeTabIndex, screenId, tabStorageKey]);

  useEffect(() => {
    const root = panelRef.current;
    if (!root) return undefined;

    const handleClick = (event) => {
      const navTarget = event.target.closest('[data-nav-screen]');
      if (navTarget) {
        const nextScreen = navTarget.getAttribute('data-nav-screen');
        if (nextScreen && onNavigate) {
          event.preventDefault();
          onNavigate(nextScreen);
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
  }, [onNavigate, onOpenModal]);

  const vesselDisplay = crew.vessel === '—' ? '—' : crew.vessel;
  const roleLine = crew.vessel === '—' ? crew.rank : `${crew.rank} — ${crew.vessel}`;

  const generalInfoRowsLeft = [
    { label: 'Full Name:', content: <span className="co-profile-value co-profile-value-strong">{crew.fullName}</span> },
    { label: 'Rank:', content: <span className="co-profile-value">{crew.rank}</span> },
    { label: 'CDC / Seaman Book:', content: <span className="co-profile-value">{crew.cdc}</span> },
    { label: 'Nationality:', content: <span className="co-profile-value">{crew.nationality}</span> },
    {
      label: 'Date of Birth:',
      content: (
        <span className="co-profile-value">
          {crew.dob} (Age: {crew.age})
        </span>
      ),
    },
    {
      label: 'Passport:',
      content: (
        <span className="co-profile-value">
          {crew.passport} (Exp: {crew.passportExp})
        </span>
      ),
    },
    { label: 'Phone:', content: <span className="co-profile-value">{crew.phone}</span> },
  ];

  const generalInfoRowsRight = [
    { label: 'Email:', content: <span className="co-profile-value">{crew.email}</span> },
    {
      label: 'Current Vessel:',
      content: <span className="co-profile-value co-profile-value-accent">{vesselDisplay}</span>,
    },
    {
      label: 'Status:',
      content: <span className={`b ${crew.statusClass}`}>{crew.status}</span>,
    },
    { label: 'Contract Period:', content: <span className="co-profile-value">{crew.contractPeriod}</span> },
    { label: 'Sea Experience:', content: <span className="co-profile-value">{crew.seaExperience}</span> },
    {
      label: 'Oil Major Approvals:',
      content: crew.approvals.length ? (
        crew.approvals.map((item) => (
          <span key={item.label} className={`b ${item.className}`} style={{ marginRight: '6px' }}>
            {item.label}
          </span>
        ))
      ) : (
        <span className="co-profile-value">—</span>
      ),
    },
    { label: 'Manning Agent:', content: <span className="co-profile-value">{crew.manningAgent}</span> },
  ];

  const renderProfileTable = (rows) => (
    <table className="co-profile-details-table">
      <tbody>
        {rows.map((row) => (
          <ProfileRow key={row.label} label={row.label}>
            {row.content}
          </ProfileRow>
        ))}
      </tbody>
    </table>
  );

  const generalInfoPanel = (
    <div className="co-profile-layout">
      <div className="co-profile-details-panel card">
        <div className="co-profile-details-grid">
          {renderProfileTable(generalInfoRowsLeft)}
          {renderProfileTable(generalInfoRowsRight)}
        </div>
      </div>
      <div className="card co-profile-summary">
        <div className="co-profile-ava">{crew.initials}</div>
        <h3 className="co-profile-name" style={{ color: '#fff' }}>
          {crew.displayName}
        </h3>
        <p className="co-profile-role" style={{ color: 'var(--brand-light)' }}>
          {roleLine}
        </p>
        <p className="co-profile-updated" style={{ color: 'var(--text2)' }}>
          Last Updated: {crew.lastUpdated}
        </p>
        {!viewOnly && (
          <div className="co-profile-actions">
            <button type="button" className="tbtn pri">
              Edit Profile
            </button>
            <button type="button" className="tbtn blue">
              Print Card
            </button>
          </div>
        )}
      </div>
    </div>
  );

  const tabs = structure?.tabs || [];
  const panels = structure?.panels || [];

  return (
    <div className="screen active portal-crew-profile-detail" id={screenId} ref={panelRef}>
      <div className="card co-screen-card">
        <div className="co-screen-header">
          <div className="sh co-profile-detail-header">
            <div className="co-profile-detail-header-content">
              <button
                type="button"
                className="tbtn co-profile-back-btn"
                data-nav-screen={backScreenId}
              >
                <i className="fa-solid fa-arrow-left" aria-hidden="true" />
                Back
              </button>
              <h2>
                <i className="fa-solid fa-user" style={{ color: 'var(--brand)' }} aria-hidden="true" />
                Crew Profile — {crew.displayName}
              </h2>
            </div>
            {!viewOnly && (
              <div className="sh-actions">
                <button type="button" className="tbtn pri">
                  Edit Profile
                </button>
                <button type="button" className="tbtn blue">
                  Print Card
                </button>
              </div>
            )}
          </div>
        </div>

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
            >
              {panel.index === 0 ? (
                generalInfoPanel
              ) : (
                <div
                  dangerouslySetInnerHTML={{
                    __html: personalizeProfileHtml(panel.html, crew),
                  }}
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PortalCrewProfileDetail;
