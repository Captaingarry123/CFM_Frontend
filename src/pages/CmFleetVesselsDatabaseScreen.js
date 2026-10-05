import React, { useEffect, useMemo } from 'react';
import { useAuth } from '../contexts/AuthContext';
import {
  filterFleetVesselsForUser,
  isStaffAwaitingVesselAssignment,
} from '../utils/staffVesselAccess';
/* CSS loaded once via App.js (fixed order) to avoid mini-css-extract conflicts */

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
  const { user, loading: authLoading } = useAuth();

  const vesselTab = activeTabs.fleetVessels || 'All Fleet';
  const activeExtraTab = Array.isArray(extraTabs)
    ? extraTabs.find((tab) => tab && tab.label === vesselTab)
    : null;

  const effectiveVesselStats = useMemo(
    () => filterFleetVesselsForUser(user, vesselStats),
    [user, vesselStats]
  );

  const manningPct = (v) => Math.min(100, Math.round(((v.stats?.onBoardCount ?? v.crewOnBoard?.length ?? 0) / 24) * 100));

  useEffect(() => {
    if (!expandedVesselId) return;
    const content = document.getElementById('content');
    if (content) content.scrollTop = 0;
  }, [expandedVesselId]);

  const renderCrewChip = (c, idx) => (
    <div
      key={c._id || c.id || idx}
      className="b"
      style={{
        background: 'var(--navy)',
        borderColor: 'var(--border)',
        color: 'var(--text)',
        fontWeight: 400,
        fontSize: '10px',
      }}
    >
      <span style={{ fontWeight: 600, marginRight: '4px' }}>{c.rank || 'Crew'}:</span> {c.name || c.fullName || 'Seafarer'}
    </div>
  );

  const renderVesselCrewDetail = (v) => {
    const onBoard = v.crewOnBoard || [];
    const onLeave = v.crewOnLeave || [];
    const onBoardCount = v.stats?.onBoardCount ?? onBoard.length;
    const onLeaveCount = v.stats?.onLeaveCount ?? onLeave.length;

    return (
      <>
        <div className="sh cm-fleet-vessel-detail-header">
          <div>
            <button
              type="button"
              className="tbtn cm-fleet-vessel-back-btn"
              onClick={() => setExpandedVesselId(null)}
            >
              <i className="fa-solid fa-arrow-left" aria-hidden /> Back to Fleet
            </button>
            <h2>{v.name}</h2>
            <div className="sub">
              IMO: {v.imo} · MMSI: {v.mmsi} · {v.vesselType} · {v.flagState}
            </div>
          </div>
          <div className="sh-actions">
            <span className={`b b-${v.status === 'Active' ? 'green' : 'gold'}`}>{v.status}</span>
          </div>
        </div>

        <div className="kpi-row">
          <div className="kpi">
            <div className="kl">On Board</div>
            <div className="kv" style={{ color: 'var(--success)' }}>
              {onBoardCount}
            </div>
            <div className="kd">Active crew assigned</div>
          </div>
          <div className="kpi">
            <div className="kl">On Leave</div>
            <div className="kv" style={{ color: 'var(--gold)' }}>
              {onLeaveCount}
            </div>
            <div className="kd">Vacation / leave pool</div>
          </div>
          <div className="kpi">
            <div className="kl">Manning</div>
            <div className="kv">{manningPct(v)}%</div>
            <div className="kd">
              {onBoardCount} / 24 assigned
            </div>
          </div>
          <div className="kpi">
            <div className="kl">Manager</div>
            <div className="kv" style={{ fontSize: '16px' }}>
              {v.crewingManager || 'Unassigned'}
            </div>
            <div className="kd">{v.registeredOwner}</div>
          </div>
        </div>

        <div className="cm-fleet-vessel-crew-grid">
          <div className="card cm-fleet-vessel-crew-card">
            <div className="ch">
              <h3 style={{ color: 'var(--success)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <i className="fa-solid fa-anchor" aria-hidden /> Active On Board
              </h3>
              <span className="b b-green">{onBoard.length} Crew</span>
            </div>
            <div className="cm-fleet-vessel-crew-list">
              {onBoard.length > 0 ? (
                onBoard.map((c, idx) => renderCrewChip(c, idx))
              ) : (
                <span style={{ fontSize: '11px', color: 'var(--text2)' }}>No crew currently on board.</span>
              )}
            </div>
          </div>

          <div className="card cm-fleet-vessel-crew-card">
            <div className="ch">
              <h3 style={{ color: 'var(--gold)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <i className="fa-solid fa-plane-departure" aria-hidden /> On Vacation / Leave
              </h3>
              <span className="b b-gold">{onLeave.length} Crew</span>
            </div>
            <div className="cm-fleet-vessel-crew-list">
              {onLeave.length > 0 ? (
                onLeave.map((c, idx) => renderCrewChip(c, idx))
              ) : (
                <span style={{ fontSize: '11px', color: 'var(--text2)' }}>No crew on leave.</span>
              )}
            </div>
          </div>
        </div>
      </>
    );
  };

  const renderVesselRow = (v) => (
    <tr key={v._id}>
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
                  background: (v.stats?.onBoardCount ?? v.crewOnBoard?.length ?? 0) < 22 ? 'var(--warn)' : 'var(--success)',
                }}
              />
            </div>
            <div style={{ fontSize: '9px', marginTop: '2px', textAlign: 'right', color: 'var(--text2)' }}>
              {v.stats?.onBoardCount ?? v.crewOnBoard?.length ?? 0} / 24 Assigned
            </div>
          </div>
        </td>
        <td>
          <span className="b b-green" style={{ minWidth: '35px', textAlign: 'center', fontWeight: 700 }}>
            {v.stats?.onBoardCount ?? v.crewOnBoard?.length ?? 0}
          </span>
        </td>
        <td>
          <span className="b b-gold" style={{ minWidth: '35px', textAlign: 'center', fontWeight: 700 }}>
            {v.stats?.onLeaveCount ?? v.crewOnLeave?.length ?? 0}
          </span>
        </td>
        <td>
          <span className={`b b-${v.status === 'Active' ? 'green' : 'gold'}`} style={{ textAlign: 'center' }}>
            {v.status}
          </span>
        </td>
        <td className="cm-fleet-vessel-actions">
          <div className="ca cm-fleet-vessel-actions-inner">
            <button
              type="button"
              className={`tbtn brand${expandedVesselId === v._id ? ' fleet-vessel-action-active' : ''}`}
              onClick={() => setExpandedVesselId(v._id)}
              title="View crew on board and on leave"
            >
              <i className="fa-solid fa-users-viewfinder" aria-hidden />
              View Crew
            </button>
          </div>
        </td>
      </tr>
  );

  const staffAwaitingVessels = Boolean(user?.isStaff)
    && !authLoading
    && !vesselStatsLoading
    && isStaffAwaitingVesselAssignment(user, effectiveVesselStats.length);

  const renderAwaitingVesselAssignment = () => (
    <div className="cm-fleet-awaiting-vessels">
      <div className="cm-fleet-awaiting-vessels-icon" aria-hidden="true">
        <i className="fa-solid fa-ship" />
      </div>
      <h3>Awaiting vessel assignment</h3>
      <p>
        No vessels are linked to your account yet.
        {' '}
        Ask your administrator to assign vessels under
        {' '}
        <strong>Edit Staff Member → Assigned Vessels</strong>.
      </p>
    </div>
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
  const selectedVessel = expandedVesselId
    ? effectiveVesselStats.find((v) => v._id === expandedVesselId)
    : null;

  if (selectedVessel) {
    return (
      <div className={`${rootClass} cm-fleet-vessel-detail-screen`} id={screenRootId}>
        {renderVesselCrewDetail(selectedVessel)}
      </div>
    );
  }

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
      ) : authLoading || vesselStatsLoading ? (
        <div className="card cm-fleet-loading-card">
          <i className="fa-solid fa-spinner fa-spin cm-fleet-loading-icon" />
          <h3>Loading fleet data…</h3>
        </div>
      ) : staffAwaitingVessels ? (
        renderAwaitingVesselAssignment()
      ) : effectiveVesselStats.length === 0 ? (
        <div className="card cm-fleet-empty-card">
          <i className="fa-solid fa-ship cm-fleet-empty-icon" />
          <h3>No vessels in fleet</h3>
          <p>No active vessels are available for your account.</p>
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
