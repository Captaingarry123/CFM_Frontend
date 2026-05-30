import React from 'react';
import './PortalCrewProfileDetail.css';

const PortalCrewProfileDirectory = ({
  screenId = 'portal-crew-profile',
  title = 'Crew Profile',
  subtitle = 'Browse crew directory and open full profiles',
  stats = {},
  rows = [],
  detailScreenId,
  onViewProfile,
  onViewHistory,
  notice,
}) => {
  const {
    total = rows.length,
    onBoard = 0,
    onLeave = 0,
    inPool = 0,
  } = stats;

  return (
    <div className="screen active portal-crew-profile-directory" id={screenId}>
      <div className="card co-screen-card">
        <div className="co-screen-header">
          <div className="sh">
            <div>
              <h2>
                <i className="fa-solid fa-user" style={{ color: 'var(--brand)' }} aria-hidden="true" />
                {title}
              </h2>
              {subtitle ? <div className="sub">{subtitle}</div> : null}
            </div>
            <div className="sh-actions">
              <button type="button" className="tbtn green">
                <i className="fa-solid fa-file-export" aria-hidden="true" /> Export
              </button>
            </div>
          </div>
        </div>

        <div className="co-screen-body">
          {notice ? <div className="info-bar">{notice}</div> : null}

          <div className="fg co-crew-profile-stats">
            <div className="sc" style={{ borderLeft: '3px solid var(--brand)' }}>
              <div className="sl">Total Crew</div>
              <div className="sv">{total}</div>
              <div className="ss">Active records</div>
            </div>
            <div className="sc" style={{ borderLeft: '3px solid #1a8fe3' }}>
              <div className="sl">On Board</div>
              <div className="sv">{onBoard}</div>
              <div className="ss">Currently assigned</div>
            </div>
            <div className="sc" style={{ borderLeft: '3px solid var(--gold)' }}>
              <div className="sl">On Leave</div>
              <div className="sv">{onLeave}</div>
              <div className="ss">Away from vessel</div>
            </div>
            <div className="sc" style={{ borderLeft: '3px solid var(--purple)' }}>
              <div className="sl">In Pool</div>
              <div className="sv">{inPool}</div>
              <div className="ss">Available / standby</div>
            </div>
          </div>

          <div className="fbar">
            <div className="sb2">
              <i className="fa-solid fa-search" aria-hidden="true" />
              <input placeholder="Search by name, rank, CDC, vessel..." />
            </div>
            <select className="fsel">
              <option>All Ranks</option>
            </select>
            <select className="fsel">
              <option>All Status</option>
            </select>
          </div>

          <div className="card" style={{ padding: 0, background: 'transparent', border: 'none', boxShadow: 'none' }}>
            <div className="ch" style={{ padding: '0 0 12px' }}>
              <h3>Crew Directory</h3>
            </div>
            <div className="tw">
              <table>
                <thead>
                  <tr>
                    <th>Crew ID</th>
                    <th>Name</th>
                    <th>Rank</th>
                    <th>Nationality</th>
                    <th>Vessel</th>
                    <th>Status</th>
                    <th>Contract End</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row) => (
                    <tr key={row.id}>
                      <td style={{ fontWeight: 600, color: 'var(--brand)' }}>{row.id}</td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          {row.initials ? (
                            <div
                              className="ava"
                              style={{
                                width: 24,
                                height: 24,
                                fontSize: 9,
                                background: row.initBg || 'var(--brand)',
                                color: '#fff',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                              }}
                            >
                              {row.initials}
                            </div>
                          ) : null}
                          <strong>{row.name}</strong>
                        </div>
                      </td>
                      <td>{row.rank}</td>
                      <td>{row.nationality}</td>
                      <td>{row.vessel || '—'}</td>
                      <td>
                        <span className={`b ${row.statusClass || 'gray'}`}>{row.status}</span>
                      </td>
                      <td>{row.contractEnd || '—'}</td>
                      <td>
                        <div style={{ display: 'inline-flex', gap: 6, flexWrap: 'wrap' }}>
                          <button
                            type="button"
                            className="tbtn pri"
                            data-nav-screen={detailScreenId}
                            data-crew-id={row.id}
                            onClick={() => onViewProfile?.(row.id, row)}
                          >
                            <i className="fa-solid fa-eye" aria-hidden="true" /> View Profile
                          </button>
                          <button
                            type="button"
                            className="tbtn blue"
                            onClick={() => onViewHistory?.(row.id, row)}
                          >
                            <i className="fa-solid fa-clock-rotate-left" aria-hidden="true" /> History
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PortalCrewProfileDirectory;
