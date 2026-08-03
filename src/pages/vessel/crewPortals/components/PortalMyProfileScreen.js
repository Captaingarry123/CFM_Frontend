import React from 'react';
import './PortalMyProfileScreen.css';

export function buildProfileEmail(name) {
  if (!name) return '';
  const slug = name
    .toLowerCase()
    .replace(/[^a-z\s]/g, '')
    .trim()
    .split(/\s+/)
    .map((p) => p[0])
    .join('');
  return slug ? `${slug}@dexcentral.net` : '';
}

export function buildProfileInitials(name, rank, fallback = '') {
  const src = name || rank || fallback;
  const parts = src.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return fallback.slice(0, 2).toUpperCase();
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

const PortalMyProfileScreen = ({
  portalHandlers,
  sessionInfo = {},
  prefix,
  screenId = 's-myprofile',
  title = 'My Profile',
  bannerSubtitle = 'Crew member profile & assignment details',
  statusLabel = 'Active — On Board',
  iconColor = 'var(--brand)',
  defaultRank,
  defaultNationality = 'Indian',
  employeeId = '',
  cdc = '',
  passport = '',
  seaman = '',
  imo = '9876543',
  flag = 'Marshall Islands',
  vesselClass = '',
  joinedVessel = '01 Mar 2026',
  contractEnd = '01 Sep 2026',
  monthsOnBoard = '3.5',
  reliefDue = 'Not scheduled',
  dutyInfo = null,
  certificates = []
}) => {
  const activeTab = portalHandlers.activeTabs.myp ?? 0;
  const name = sessionInfo.name || '';
  const rank = sessionInfo.rank || defaultRank;
  const vessel = sessionInfo.vessel || '';
  const initials =
    sessionInfo.initials ||
    buildProfileInitials(name, rank, prefix.toUpperCase().slice(0, 2));
  const email = buildProfileEmail(name);
  const displayName = name || rank;
  const hasDutyTab = Boolean(dutyInfo);
  const contractTabIndex = hasDutyTab ? 3 : 2;

  return (
    <div
      className={`screen${portalHandlers.activeScreen === screenId ? ' active' : ''}`}
      id={screenId}
    >
      <div className="card portal-profile-card">
        <div className="portal-profile-banner">
          <h3>
            <i className="fa-solid fa-user" style={{ color: iconColor === 'var(--brand)' ? '#fff' : iconColor }} aria-hidden />
            {title}
          </h3>
          <p>{bannerSubtitle}</p>
        </div>
        <div className="portal-profile-shell">
          <div className="portal-profile-side">
            <div className="portal-profile-ava">{initials}</div>
            <h4>{displayName}</h4>
            <div className="portal-profile-rank">{rank}</div>
            <span className="status status-good">{statusLabel}</span>
            <div className="portal-profile-chips">
              {vessel ? (
                <div className="portal-profile-chip">
                  <i className="fa-solid fa-ship" aria-hidden />
                  <span>{vessel}</span>
                </div>
              ) : null}
              {employeeId ? (
                <div className="portal-profile-chip">
                  <i className="fa-solid fa-id-badge" aria-hidden />
                  <span>{employeeId}</span>
                </div>
              ) : null}
              {dutyInfo?.watchHours ? (
                <div className="portal-profile-chip">
                  <i className="fa-solid fa-clock" aria-hidden />
                  <span>{dutyInfo.watchHours}</span>
                </div>
              ) : null}
            </div>
          </div>
          <div className="portal-profile-main">
            <div className="tabs">
              <button
                type="button"
                className={`tb${activeTab === 0 ? ' active' : ''}`}
                data-tabindex="0"
                onClick={() => portalHandlers.onTab('myp', 0)}
              >
                Personal
              </button>
              <button
                type="button"
                className={`tb${activeTab === 1 ? ' active' : ''}`}
                data-tabindex="1"
                onClick={() => portalHandlers.onTab('myp', 1)}
              >
                Certificates
              </button>
              {hasDutyTab ? (
                <button
                  type="button"
                  className={`tb${activeTab === 2 ? ' active' : ''}`}
                  data-tabindex="2"
                  onClick={() => portalHandlers.onTab('myp', 2)}
                >
                  Watch &amp; Duty
                </button>
              ) : null}
              <button
                type="button"
                className={`tb${activeTab === contractTabIndex ? ' active' : ''}`}
                data-tabindex={String(contractTabIndex)}
                onClick={() => portalHandlers.onTab('myp', contractTabIndex)}
              >
                Contract
              </button>
            </div>
            <div className={`tp${activeTab === 0 ? ' active' : ''}`} id="myp-0">
              <div className="portal-profile-form-row">
                <div className="portal-profile-field">
                  <label>Full Name</label>
                  <input type="text" value={name} readOnly />
                </div>
                <div className="portal-profile-field">
                  <label>Rank</label>
                  <input type="text" value={rank} readOnly />
                </div>
                <div className="portal-profile-field">
                  <label>Nationality</label>
                  <input type="text" value={defaultNationality} readOnly />
                </div>
                <div className="portal-profile-field">
                  <label>Email</label>
                  <input type="email" value={email} readOnly />
                </div>
              </div>
              <div className="portal-profile-form-row">
                <div className="portal-profile-field">
                  <label>CDC Number</label>
                  <input type="text" value={cdc} readOnly />
                </div>
                <div className="portal-profile-field">
                  <label>Passport No.</label>
                  <input type="text" value={passport} readOnly />
                </div>
                <div className="portal-profile-field">
                  <label>Seaman Book</label>
                  <input type="text" value={seaman} readOnly />
                </div>
                <div className="portal-profile-field">
                  <label>{employeeId ? 'Employee ID' : 'RBAC Role'}</label>
                  <input type="text" value={employeeId || rank} readOnly />
                </div>
              </div>
            </div>
            <div className={`tp${activeTab === 1 ? ' active' : ''}`} id="myp-1">
              <table>
                <thead>
                  <tr>
                    <th>Certificate</th>
                    <th>Number</th>
                    <th>Issued</th>
                    <th>Expiry</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {certificates.map((cert) => (
                    <tr key={cert.number}>
                      <td>{cert.name}</td>
                      <td>{cert.number}</td>
                      <td>{cert.issued}</td>
                      <td>{cert.expiry}</td>
                      <td>
                        <span className="status status-good">{cert.status || 'Valid'}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {hasDutyTab ? (
              <div className={`tp${activeTab === 2 ? ' active' : ''}`} id="myp-2">
                <div className="portal-profile-duty-grid">
                  <div className="portal-profile-duty-card">
                    <label>Watch Hours</label>
                    <span>
                      <i className="fa-solid fa-clock" aria-hidden />
                      {dutyInfo.watchHours}
                    </span>
                  </div>
                  <div className="portal-profile-duty-card">
                    <label>Responsibility</label>
                    <span>
                      <i className="fa-solid fa-gears" aria-hidden />
                      {dutyInfo.responsibility}
                    </span>
                  </div>
                  <div className="portal-profile-duty-card">
                    <label>Reports To</label>
                    <span>
                      <i className="fa-solid fa-user-tie" aria-hidden />
                      {dutyInfo.reportsTo}
                    </span>
                  </div>
                  <div className="portal-profile-duty-card">
                    <label>Joined Vessel</label>
                    <span>
                      <i className="fa-solid fa-calendar-check" aria-hidden />
                      {dutyInfo.joinedVessel || joinedVessel}
                    </span>
                  </div>
                </div>
              </div>
            ) : null}
            <div className={`tp${activeTab === contractTabIndex ? ' active' : ''}`} id="myp-3">
              <table>
                <tbody>
                  <tr>
                    <td>
                      <strong>Vessel</strong>
                    </td>
                    <td>{vessel}</td>
                  </tr>
                  <tr>
                    <td>
                      <strong>IMO</strong>
                    </td>
                    <td>{imo}</td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Flag</strong>
                    </td>
                    <td>{flag}</td>
                  </tr>
                  {vesselClass ? (
                    <tr>
                      <td>
                        <strong>Class</strong>
                      </td>
                      <td>{vesselClass}</td>
                    </tr>
                  ) : null}
                  <tr>
                    <td>
                      <strong>Joined Vessel</strong>
                    </td>
                    <td>{joinedVessel}</td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Contract End</strong>
                    </td>
                    <td>{contractEnd}</td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Months On Board</strong>
                    </td>
                    <td>{monthsOnBoard}</td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Relief Due</strong>
                    </td>
                    <td>{reliefDue}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PortalMyProfileScreen;
