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
  return slug ? `${slug}@crewdex.com` : '';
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
  iconColor = 'var(--brand)',
  defaultRank,
  defaultNationality = 'Indian',
  cdc = '',
  passport = '',
  seaman = '',
  imo = '9876543',
  flag = 'Marshall Islands',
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

  return (
    <div
      className={`screen${portalHandlers.activeScreen === 's-myprofile' ? ' active' : ''}`}
      id="s-myprofile"
    >
      <div className="card">
        <div className="ch">
          <h3>
            <i className="fa-solid fa-user" style={{ color: iconColor }} aria-hidden />
            My Profile
          </h3>
        </div>
        <div className="portal-profile-shell">
          <div className="portal-profile-side">
            <div className="portal-profile-ava">{initials}</div>
            <h4>{displayName}</h4>
            {name ? <div className="portal-profile-rank">{rank}</div> : null}
            <span className="status status-good">Active — On Board</span>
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
              <button
                type="button"
                className={`tb${activeTab === 2 ? ' active' : ''}`}
                data-tabindex="2"
                onClick={() => portalHandlers.onTab('myp', 2)}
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
                  <label>RBAC Role</label>
                  <input type="text" value={rank} readOnly />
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
            <div className={`tp${activeTab === 2 ? ' active' : ''}`} id="myp-2">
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
                  <tr>
                    <td>
                      <strong>Joined Vessel</strong>
                    </td>
                    <td>01 Mar 2026</td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Contract End</strong>
                    </td>
                    <td>01 Sep 2026</td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Months On Board</strong>
                    </td>
                    <td>3.5</td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Relief Due</strong>
                    </td>
                    <td>Not scheduled</td>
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
