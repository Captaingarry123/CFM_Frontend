import React from 'react';

export const CM_TOPBAR_VESSELS = [
  { id: 'v1', name: 'MV Pacific Star', isLive: true },
  { id: 'v2', name: 'MV Dragon Bulk', isLive: true },
  { id: 'v3', name: 'MV Atlantic Glory', isLive: true },
  { id: 'v4', name: 'MV Horizon Trader', isLive: true },
  { id: 'v5', name: 'MV Nordic Wave', isLive: false },
];

export function CmFleetVesselsDatabaseScreen({
  activeTabs,
  setActiveTabs,
  vesselStats,
  vesselStatsLoading,
  fetchVesselStats,
  expandedVesselId,
  setExpandedVesselId,
  screenRootId = 's-fleet-vessels',
  wrapClassName = '',
  extraTabs = [],
}) {
  const vesselTab = activeTabs.fleetVessels || 'All Fleet';
  const activeExtraTab = Array.isArray(extraTabs)
    ? extraTabs.find((tab) => tab && tab.label === vesselTab)
    : null;

  const fallbackVessels = CM_TOPBAR_VESSELS.map((v, idx) => {
    const onBoardCount = v.isLive ? 20 + (idx % 5) : 0;
    const onLeaveCount = v.isLive ? idx % 3 : 0;
    return {
      _id: v.id,
      name: v.name,
      imo: `IMO-93${(1200 + idx).toString()}`,
      mmsi: `563${(800000 + idx).toString()}`,
      vesselType: ['Bulk Carrier', 'Tanker', 'Container', 'Gas Carrier'][idx % 4],
      flagState: ['Panama', 'Liberia', 'Marshall Is.', 'Singapore'][idx % 4],
      yearBuilt: 2010 + (idx % 11),
      callSign: `V7${String.fromCharCode(65 + idx)}${String.fromCharCode(75 + idx)}`,
      crewingManager: ['Sarah Lee', 'Anna Kim', 'Mark Chen'][idx % 3],
      registeredOwner: 'Charter Fleet Marine',
      stats: { onBoardCount, onLeaveCount },
      status: v.isLive ? 'Active' : 'Vacation',
      crewOnBoard: v.isLive
        ? [
            { _id: `${v.id}-c1`, rank: 'Master', name: 'Capt. Santos' },
            { _id: `${v.id}-c2`, rank: 'C/E', name: 'A. Petrov' },
          ]
        : [],
      crewOnLeave: onLeaveCount ? [{ _id: `${v.id}-l1`, rank: 'AB', name: 'J. Reyes' }] : [],
    };
  });

  const effectiveVesselStats = Array.isArray(vesselStats) && vesselStats.length > 0 ? vesselStats : fallbackVessels;

  const manningPct = (v) => Math.min(100, Math.round((v.stats.onBoardCount / 24) * 100));

  const renderVesselRow = (v) => (
    <React.Fragment key={v._id}>
      <tr>
        <td>
          <div style={{ fontWeight: 700, color: 'var(--text)', fontSize: '14px' }}>{v.name}</div>
          <div style={{ fontSize: '10px', color: 'var(--text2)', marginTop: '2px', display: 'flex', gap: '8px' }}>
            <span>IMO: {v.imo}</span>
            <span>MMSI: {v.mmsi}</span>
          </div>
        </td>
        <td>
          <div style={{ fontSize: '11px', color: 'var(--text)' }}>
            <div style={{ fontWeight: 600, color: 'var(--text)' }}>{v.vesselType}</div>
            <div style={{ color: 'var(--text2)', marginTop: '2px', display: 'flex', gap: '8px' }}>
              <span title="Flag State">
                <i className="fa-solid fa-flag" style={{ fontSize: '10px' }} /> {v.flagState}
              </span>
              <span title="Year Built">
                <i className="fa-solid fa-calendar" style={{ fontSize: '10px' }} /> {v.yearBuilt}
              </span>
              <span title="Call Sign">
                <i className="fa-solid fa-signal" style={{ fontSize: '10px' }} /> {v.callSign}
              </span>
            </div>
          </div>
        </td>
        <td>
          <div style={{ fontSize: '11px' }}>
            <div style={{ color: 'var(--text)' }}>
              <i className="fa-solid fa-user-tie" style={{ width: '16px', color: 'var(--brand-light)' }} /> {v.crewingManager}
            </div>
            <div style={{ color: 'var(--text2)', marginTop: '2px' }}>
              <i className="fa-solid fa-building" style={{ width: '16px' }} /> {v.registeredOwner}
            </div>
          </div>
        </td>
        <td>
          <div style={{ width: '120px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '10px', marginBottom: '4px' }}>
              <span style={{ color: 'var(--text2)' }}>Utilization</span>
              <span style={{ fontWeight: 600 }}>{manningPct(v)}%</span>
            </div>
            <div className="progress-bar" style={{ height: '6px' }}>
              <div
                className="progress-fill"
                style={{
                  width: `${manningPct(v)}%`,
                  background: v.stats.onBoardCount < 22 ? 'var(--warn)' : 'var(--success)',
                }}
              />
            </div>
            <div style={{ fontSize: '9px', marginTop: '2px', textAlign: 'right', color: 'var(--text2)' }}>
              {v.stats.onBoardCount} / 24 Assigned
            </div>
          </div>
        </td>
        <td>
          <span className="b b-green" style={{ minWidth: '35px', textAlign: 'center', fontWeight: 700 }}>
            {v.stats.onBoardCount}
          </span>
        </td>
        <td>
          <span className="b b-gold" style={{ minWidth: '35px', textAlign: 'center', fontWeight: 700 }}>
            {v.stats.onLeaveCount}
          </span>
        </td>
        <td>
          <span className={`b b-${v.status === 'Active' ? 'green' : 'gold'}`} style={{ textAlign: 'center' }}>
            {v.status}
          </span>
        </td>
        <td>
          <div className="ca" style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '8px', flexWrap: 'nowrap', whiteSpace: 'nowrap' }}>
            <button
              type="button"
              className={`tbtn brand${expandedVesselId === v._id ? ' fleet-vessel-action-active' : ''}`}
              onClick={() => setExpandedVesselId(expandedVesselId === v._id ? null : v._id)}
              title="View detailed crew list"
            >
              <i className={`fa-solid ${expandedVesselId === v._id ? 'fa-chevron-up' : 'fa-users-viewfinder'}`} aria-hidden />
            </button>
          </div>
        </td>
      </tr>
      {expandedVesselId === v._id && (
        <tr style={{ background: 'var(--card2)' }}>
          <td colSpan={8} style={{ padding: '15px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              <div>
                <div
                  style={{
                    fontSize: '11px',
                    fontWeight: 700,
                    marginBottom: '8px',
                    color: 'var(--success)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  <i className="fa-solid fa-anchor" /> ACTIVE ON BOARD
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {v.crewOnBoard.map((c) => (
                    <div
                      key={c._id}
                      className="b"
                      style={{
                        background: 'var(--navy)',
                        borderColor: 'var(--border)',
                        color: 'var(--text)',
                        fontWeight: 400,
                        fontSize: '10px',
                      }}
                    >
                      <span style={{ fontWeight: 600, marginRight: '4px' }}>{c.rank}:</span> {c.name}
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <div
                  style={{
                    fontSize: '11px',
                    fontWeight: 700,
                    marginBottom: '8px',
                    color: 'var(--gold)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  <i className="fa-solid fa-plane-departure" /> ON VACATION / LEAVE
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {v.crewOnLeave.map((c) => (
                    <div
                      key={c._id}
                      className="b"
                      style={{
                        background: 'var(--navy)',
                        borderColor: 'var(--border)',
                        color: 'var(--text)',
                        fontWeight: 400,
                        fontSize: '10px',
                      }}
                    >
                      <span style={{ fontWeight: 600, marginRight: '4px' }}>{c.rank}:</span> {c.name}
                    </div>
                  ))}
                  {v.crewOnLeave.length === 0 && <span style={{ fontSize: '10px', color: 'var(--text2)' }}>No crew on leave.</span>}
                </div>
              </div>
            </div>
          </td>
        </tr>
      )}
    </React.Fragment>
  );

  const renderVesselTable = (list, title = '') => (
    <div className="card" style={{ marginTop: '14px' }}>
      {title ? (
        <div className="ch">
          <h3>{title}</h3>
          <span className="nb bl" style={{ marginLeft: '8px' }}>
            {list.length} Vessels
          </span>
        </div>
      ) : null}
      <div className="tw">
        <table>
          <thead>
            <tr>
              <th>Vessel Name / Identifiers</th>
              <th>Technical Specs</th>
              <th>Management / Owner</th>
              <th>Manning Status</th>
              <th>On Board</th>
              <th>On Leave</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>{list.map((v) => renderVesselRow(v))}</tbody>
        </table>
      </div>
    </div>
  );

  const activeVessels = effectiveVesselStats.filter((v) => v.status === 'Active');
  const maintenanceVessels = effectiveVesselStats.filter((v) => v.status !== 'Active');
  const groupedByManager = effectiveVesselStats.reduce((acc, v) => {
    const manager = v.crewingManager || 'Unassigned';
    if (!acc[manager]) acc[manager] = [];
    acc[manager].push(v);
    return acc;
  }, {});

  const rootClass = ['screen', 'active', wrapClassName].filter(Boolean).join(' ');

  return (
    <div className={rootClass} id={screenRootId}>
      <div className="sh">
        <div>
          <h2>Fleet Vessels Database</h2>
          <div className="sub">Consolidated fleet intelligence and management distribution</div>
        </div>
        <div className="sh-actions">
          <button type="button" className="tbtn pri" onClick={fetchVesselStats} disabled={vesselStatsLoading}>
            <i className={`fa-solid ${vesselStatsLoading ? 'fa-spinner fa-spin' : 'fa-rotate'}`} /> Refresh Data
          </button>
          <button type="button" className="tbtn green">
            <i className="fa-solid fa-file-export" /> Fleet Report
          </button>
        </div>
      </div>

      <div className="kpi-row">
        <div className="kpi">
          <div className="kl">Active Fleet</div>
          <div className="kv" style={{ color: 'var(--brand-light, var(--accent, #2563eb))' }}>
            {activeVessels.length}
          </div>
          <div className="kd" style={{ color: 'var(--success)' }}>
            Operational
          </div>
        </div>
        <div className="kpi">
          <div className="kl">In Maintenance</div>
          <div className="kv" style={{ color: 'var(--gold)' }}>
            {maintenanceVessels.length}
          </div>
          <div className="kd">Idle / vacation status</div>
        </div>
        <div className="kpi">
          <div className="kl">Managers</div>
          <div className="kv" style={{ color: 'var(--purple, #7c3aed)' }}>
            {Object.keys(groupedByManager).length}
          </div>
          <div className="kd">Crewing supervisors</div>
        </div>
        <div className="kpi">
          <div className="kl">Manning Gap</div>
          <div className="kv" style={{ color: 'var(--danger)' }}>
            14
          </div>
          <div className="kd">Open requisitions</div>
        </div>
      </div>

      <div className="tabs">
        {[
          ...['All Fleet', 'Operational Status', 'Management View'],
          ...(Array.isArray(extraTabs) ? extraTabs.map((t) => t && t.label).filter(Boolean) : []),
        ].map((tab) => (
          <button
            key={tab}
            type="button"
            className={`tb ${vesselTab === tab ? 'active' : ''}`}
            onClick={() => setActiveTabs((p) => ({ ...p, fleetVessels: tab }))}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeExtraTab ? (
        <div className="vessel-list-container">
          {typeof activeExtraTab.render === 'function' ? activeExtraTab.render() : null}
        </div>
      ) : vesselStatsLoading ? (
        <div className="card" style={{ padding: '40px', textAlign: 'center' }}>
          <i className="fa-solid fa-spinner fa-spin" style={{ fontSize: '32px', color: 'var(--brand-light)' }} />
          <h3 style={{ marginTop: '16px' }}>Loading fleet data...</h3>
        </div>
      ) : (
        <div className="vessel-list-container">
          {vesselTab === 'All Fleet' && renderVesselTable(effectiveVesselStats)}

          {vesselTab === 'Operational Status' && (
            <div className="card" style={{ marginTop: '14px' }}>
              <div className="ch">
                <h3>Operational Fleet Distribution</h3>
              </div>
              <div className="tw">
                <table>
                  <thead>
                    <tr>
                      <th>Vessel Name / Identifiers</th>
                      <th>Technical Specs</th>
                      <th>Management / Owner</th>
                      <th>Manning Status</th>
                      <th>On Board</th>
                      <th>On Leave</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="table-group-divider">
                      <td
                        colSpan={8}
                        style={{
                          background: 'rgba(46,204,113,.08)',
                          color: 'var(--success)',
                          fontWeight: 700,
                          padding: '10px 15px',
                          fontSize: '12px',
                        }}
                      >
                        <i className="fa-solid fa-check-circle" /> ACTIVE OPERATIONAL FLEET ({activeVessels.length})
                      </td>
                    </tr>
                    {activeVessels.map((v) => renderVesselRow(v))}
                    <tr className="table-group-divider">
                      <td
                        colSpan={8}
                        style={{
                          background: 'rgba(244,185,66,.08)',
                          color: 'var(--gold)',
                          fontWeight: 700,
                          padding: '10px 15px',
                          fontSize: '12px',
                          borderTop: '2px solid var(--border)',
                        }}
                      >
                        <i className="fa-solid fa-clock" /> MAINTENANCE & IDLE (VACATION) ({maintenanceVessels.length})
                      </td>
                    </tr>
                    {maintenanceVessels.map((v) => renderVesselRow(v))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {vesselTab === 'Management View' && (
            <div className="card" style={{ marginTop: '14px' }}>
              <div className="ch">
                <h3>Fleet Management Distribution</h3>
              </div>
              <div className="tw">
                <table>
                  <thead>
                    <tr>
                      <th>Vessel Name / Identifiers</th>
                      <th>Technical Specs</th>
                      <th>Management / Owner</th>
                      <th>Manning Status</th>
                      <th>On Board</th>
                      <th>On Leave</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {Object.entries(groupedByManager).map(([manager, list]) => (
                      <React.Fragment key={manager}>
                        <tr className="table-group-divider">
                          <td
                            colSpan={8}
                            style={{
                              background: 'var(--brand-glow)',
                              color: 'var(--text)',
                              fontWeight: 700,
                              padding: '10px 15px',
                              fontSize: '12px',
                              borderTop: '2px solid var(--border)',
                            }}
                          >
                            <i className="fa-solid fa-user-tie" /> MANAGED BY: {manager.toUpperCase()} ({list.length})
                          </td>
                        </tr>
                        {list.map((v) => renderVesselRow(v))}
                      </React.Fragment>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
