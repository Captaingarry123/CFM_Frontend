import React from 'react';
/* CSS loaded once via App.js (fixed order) to avoid mini-css-extract conflicts */

const VESSEL_OPTIONS = [
  'All Vessels',
  'MV Pacific Star',
  'MV Atlas',
  'MV Voyager',
  'MT Horizon',
  'MV Nordic Spirit',
  'MV Coral Voyager',
  'MV Sea Falcon',
];

const RANK_OPTIONS = [
  'All Ranks', 'Master', 'C/O', '2/O', '3/O', 'C/E', '2/E', '3/E', 'ETO',
  'Bosun', 'AB', 'OS', 'Oiler', 'Wiper', 'Cook', 'Steward', 'Messman', 'Fitter', 'Cadet',
];

const STATUS_OPTIONS = ['All Status', 'On Board', 'On Leave', 'In Pool', 'Standby', 'Training'];

const PortalCrewProfileDirectory = ({
  screenId = 'portal-crew-profile',
  title = 'Crew Profile',
  subtitle = 'Browse crew directory and open individual profiles',
  stats = {},
  rows = [],
  detailScreenId,
  onViewProfile,
  onViewHistory,
  onAddCrew,
  onBulkImport,
  onPrintList,
  showAddCrew = false,
  showBulkImport = true,
  showPrintList = true,
  notice,
}) => {
  const {
    total = 1248,
    onBoard = 1186,
    onLeave = 42,
    inPool = 186,
  } = stats;

  return (
    <div className="screen active portal-crew-profile-directory" id={screenId}>
      <div className="sh">
        <div>
          <h2>
            <i className="fa-solid fa-users" style={{ color: 'var(--brand)' }} aria-hidden="true" />{' '}
            {title}
          </h2>
          {subtitle ? <div className="sub">{subtitle}</div> : null}
        </div>
      </div>

      {notice ? <div className="info-bar">{notice}</div> : null}

      <div className="fg co-crew-profile-stats">
        <div className="sc">
          <div className="si" style={{ background: 'rgba(26,143,227,.14)', color: '#1a8fe3' }}>
            <i className="fa-solid fa-users" aria-hidden="true" />
          </div>
          <div className="sl">Total Crew</div>
          <div className="sv" style={{ color: '#1a8fe3' }}>{total.toLocaleString()}</div>
          <div className="ss">Active on fleet</div>
        </div>
        <div className="sc">
          <div className="si" style={{ background: 'rgba(46,125,50,.14)', color: 'var(--brand-light)' }}>
            <i className="fa-solid fa-ship" aria-hidden="true" />
          </div>
          <div className="sl">On Board</div>
          <div className="sv" style={{ color: 'var(--brand-light)' }}>{onBoard.toLocaleString()}</div>
          <div className="ss">Currently sailing</div>
        </div>
        <div className="sc">
          <div className="si" style={{ background: 'rgba(244,185,66,.14)', color: 'var(--gold)' }}>
            <i className="fa-solid fa-house" aria-hidden="true" />
          </div>
          <div className="sl">On Leave</div>
          <div className="sv" style={{ color: 'var(--gold)' }}>{onLeave.toLocaleString()}</div>
          <div className="ss">Shore leave</div>
        </div>
        <div className="sc">
          <div className="si" style={{ background: 'rgba(142,68,173,.14)', color: '#a855f7' }}>
            <i className="fa-solid fa-database" aria-hidden="true" />
          </div>
          <div className="sl">In Pool</div>
          <div className="sv" style={{ color: '#a855f7' }}>{inPool.toLocaleString()}</div>
          <div className="ss">Available for deploy</div>
        </div>
      </div>

      <div className="card">
        <div className="ch">
          <h3>Crew Directory</h3>
          <div className="ca">
            {showAddCrew ? (
              <button type="button" className="tbtn pri" onClick={() => onAddCrew?.()}>
                <i className="fa-solid fa-user-plus" aria-hidden="true" /> Add New Crew
              </button>
            ) : null}
            {showBulkImport ? (
              <button type="button" className="tbtn blue" onClick={() => onBulkImport?.()}>
                <i className="fa-solid fa-file-import" aria-hidden="true" /> Bulk Import
              </button>
            ) : null}
            {showPrintList ? (
              <button type="button" className="tbtn" onClick={() => onPrintList?.()}>
                <i className="fa-solid fa-print" aria-hidden="true" /> Print List
              </button>
            ) : null}
          </div>
        </div>

        <div className="form-row co-crew-directory-filters">
          <div className="fg">
            <label className="fl">Search</label>
            <input
              type="text"
              className="fi"
              placeholder="Search by name, ID, CDC, rank, vessel..."
            />
          </div>
          <div className="fg">
            <label className="fl">Rank</label>
            <select className="fi" defaultValue="All Ranks">
              {RANK_OPTIONS.map((r) => (
                <option key={r}>{r}</option>
              ))}
            </select>
          </div>
          <div className="fg">
            <label className="fl">Vessel</label>
            <select className="fi" defaultValue="All Vessels">
              {VESSEL_OPTIONS.map((v) => (
                <option key={v}>{v}</option>
              ))}
            </select>
          </div>
          <div className="fg">
            <label className="fl">Status</label>
            <select className="fi" defaultValue="All Status">
              {STATUS_OPTIONS.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="tw">
          <table>
            <thead>
              <tr>
                <th>Photo</th>
                <th>ID</th>
                <th>Name</th>
                <th>Rank</th>
                <th>Vessel</th>
                <th>Nationality</th>
                <th>Age</th>
                <th>Contract End</th>
                <th>Cert Status</th>
                <th>Performance</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.id}>
                  <td>
                    <div
                      className="staff-ava"
                      style={{
                        background: row.initBg || 'linear-gradient(135deg,#00695C,#004D40)',
                        width: 32,
                        height: 32,
                        fontSize: 11,
                      }}
                    >
                      {row.initials}
                    </div>
                  </td>
                  <td>{row.id}</td>
                  <td>{row.name}</td>
                  <td>{row.rank}</td>
                  <td>{row.vessel || '—'}</td>
                  <td>{row.nationality}</td>
                  <td>{row.age || '—'}</td>
                  <td>{row.contractEnd || '—'}</td>
                  <td>
                    <span className={`b b-${row.certStatusClass || 'green'}`}>
                      {row.certStatus || 'Valid'}
                    </span>
                  </td>
                  <td>{row.performance || '—'}</td>
                  <td>
                    <span className={`b b-${row.statusClass || 'gray'}`}>{row.status}</span>
                  </td>
                  <td>
                    <div style={{ display: 'inline-flex', gap: 6, flexWrap: 'wrap' }}>
                      <button
                        type="button"
                        className="tbtn pri"
                        data-nav-screen={detailScreenId}
                        data-crew-id={row.mongoId || row.id}
                        onClick={() => onViewProfile?.(row.mongoId || row.id, row)}
                      >
                        <i className="fa-solid fa-user" aria-hidden="true" /> View Profile
                      </button>
                      <button
                        type="button"
                        className="tbtn blue"
                        onClick={() => onViewHistory?.(row.mongoId || row.id, row)}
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
  );
};

export default PortalCrewProfileDirectory;
