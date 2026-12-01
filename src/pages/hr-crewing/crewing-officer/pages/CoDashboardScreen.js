import React, { useCallback, useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { fetchCrewingKpis } from '../../../../services/crewingPhase1Api';
import useLiveSocketRefresh from '../../../../hooks/useLiveSocketRefresh';
import { KPI_REFRESH_EVENTS, LIVE_REFRESH_DEBOUNCE_MS } from '../../../../services/socket';

function toneClass(tone) {
  if (tone === 'rd' || tone === 'danger') return 'danger';
  if (tone === 'yl' || tone === 'gold') return 'gold';
  if (tone === 'gn' || tone === 'green') return 'green';
  if (tone === 'bl' || tone === 'blue') return 'blue';
  return 'gray';
}

function priorityBadge(priority) {
  const p = String(priority || 'normal').toLowerCase();
  if (p === 'urgent' || p === 'critical') return { label: 'Urgent', tone: 'danger' };
  if (p === 'high') return { label: 'High', tone: 'gold' };
  if (p === 'low') return { label: 'Low', tone: 'gray' };
  return { label: 'Normal', tone: 'blue' };
}

const VESSEL_MANNING_PAGE_SIZE = 5;

export default function CoDashboardScreen({ screenRootId = 's-dash', onKpisLoaded }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [manningPage, setManningPage] = useState(1);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const kpis = await fetchCrewingKpis();
      setData(kpis);
      if (onKpisLoaded && kpis?.sidebar) onKpisLoaded(kpis.sidebar);
    } catch (err) {
      console.error('[CoDashboardScreen] load failed', err);
      toast.error('Failed to load live dashboard');
      setData(null);
    } finally {
      setLoading(false);
    }
  }, [onKpisLoaded]);

  useEffect(() => {
    load();
  }, [load]);

  const silentRefresh = useCallback(async () => {
    try {
      const kpis = await fetchCrewingKpis();
      setData(kpis);
      if (onKpisLoaded && kpis?.sidebar) onKpisLoaded(kpis.sidebar);
    } catch (err) {
      console.error('[CoDashboardScreen] silent refresh failed', err);
    }
  }, [onKpisLoaded]);

  useLiveSocketRefresh(silentRefresh, KPI_REFRESH_EVENTS, LIVE_REFRESH_DEBOUNCE_MS);

  const overview = data?.overview;
  const vesselManning = overview?.vesselManning ?? [];

  const manningPager = useMemo(() => {
    const total = vesselManning.length;
    const totalPages = Math.max(1, Math.ceil(total / VESSEL_MANNING_PAGE_SIZE));
    const safePage = Math.min(Math.max(1, manningPage), totalPages);
    const start = (safePage - 1) * VESSEL_MANNING_PAGE_SIZE;
    return {
      rows: vesselManning.slice(start, start + VESSEL_MANNING_PAGE_SIZE),
      total,
      totalPages,
      safePage,
      showFrom: total === 0 ? 0 : start + 1,
      showTo: Math.min(start + VESSEL_MANNING_PAGE_SIZE, total),
    };
  }, [vesselManning, manningPage]);

  useEffect(() => {
    if (manningPager.safePage !== manningPage) {
      setManningPage(manningPager.safePage);
    }
  }, [manningPager.safePage, manningPage]);

  if (loading) {
    return (
      <div className="screen active" id={screenRootId}>
        <div className="info-bar">Loading live dashboard…</div>
      </div>
    );
  }

  if (!overview) {
    return (
      <div className="screen active" id={screenRootId}>
        <div className="info-bar">
          Live dashboard unavailable.{' '}
          <button type="button" className="tbtn" onClick={load}>
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="screen active" id={screenRootId}>
      <div className="kpi-stat-grid">
        <div className="sc" style={{ borderLeft: '3px solid var(--brand)' }}>
          <div className="sl">Managed Crew</div>
          <div className="sv">{overview.managedCrew}</div>
          <div className="ss">{overview.crewScopeLabel || 'Tenant managed crew pool'} · {overview.vesselCount} vessels</div>
        </div>
        <div className="sc" style={{ borderLeft: '3px solid var(--danger)' }}>
          <div className="sl">Crew Changes Due</div>
          <div className="sv" style={{ color: 'var(--danger)' }}>
            {overview.crewChangesDue30}
          </div>
          <div className="ss">Within next 30 days</div>
        </div>
        <div className="sc" style={{ borderLeft: '3px solid var(--gold)' }}>
          <div className="sl">Certs Expiring Soon</div>
          <div className="sv" style={{ color: 'var(--gold)' }}>
            {overview.certsExpiringSoon}
          </div>
          <div className="ss">
            RED: {overview.certsExpired} | YELLOW: {overview.certsExpiringSoon}
          </div>
        </div>
        <div className="sc" style={{ borderLeft: '3px solid var(--success)' }}>
          <div className="sl">Tasks from Superintendent</div>
          <div className="sv">{overview.tasksActive}</div>
          <div className="ss">
            {overview.tasksDueToday} due today, {overview.tasksOverdue} overdue
          </div>
        </div>
        <div className="sc" style={{ borderLeft: '3px solid var(--purple)' }}>
          <div className="sl">Travel Bookings</div>
          <div className="sv">{overview.travelBookingsPending}</div>
          <div className="ss">Pending confirmation</div>
        </div>
      </div>

      <div className="row">
        <div className="col c2">
          <div className="card">
            <div className="ch">
              <h3>
                <i className="fa-solid fa-list-check" style={{ color: 'var(--brand)' }} /> Today&apos;s
                Action Items
              </h3>
              <div className="ca">
                <button type="button" className="tbtn tbtn-sm" onClick={load}>
                  <i className="fa-solid fa-arrow-rotate-right" /> Refresh
                </button>
              </div>
            </div>
            <div className="tw">
              <table>
                <thead>
                  <tr>
                    <th>Priority</th>
                    <th>Action</th>
                    <th>Vessel</th>
                    <th>Due</th>
                  </tr>
                </thead>
                <tbody>
                  {overview.actionItems?.length ? (
                    overview.actionItems.map((item, idx) => {
                      const badge = priorityBadge(item.priority);
                      return (
                        <tr key={`${item.type}-${idx}`}>
                          <td>
                            <span className={`b ${badge.tone}`}>{badge.label}</span>
                          </td>
                          <td style={{ fontWeight: 600 }}>{item.action}</td>
                          <td>{item.vessel}</td>
                          <td style={{ color: `var(--${toneClass(item.tone) === 'danger' ? 'danger' : toneClass(item.tone) === 'gold' ? 'gold' : 'text2'})` }}>
                            {item.due}
                          </td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td colSpan={4} style={{ textAlign: 'center', padding: 16, color: 'var(--text2)' }}>
                        No urgent action items.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="col c2">
          <div className="card">
            <div className="ch">
              <h3>
                <i className="fa-solid fa-ship" style={{ color: 'var(--teal)' }} /> Vessel Manning Status
              </h3>
            </div>
            <div className="tw">
              <table>
                <thead>
                  <tr>
                    <th>Vessel</th>
                    <th>Required</th>
                    <th>Onboard</th>
                    <th>Shortfall</th>
                    <th>Next Change</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {manningPager.rows.length ? (
                    manningPager.rows.map((row) => (
                      <tr key={row.vessel}>
                        <td style={{ fontWeight: 600 }}>{row.vessel}</td>
                        <td>{row.required}</td>
                        <td>{row.onboard}</td>
                        <td style={{ color: row.shortfall ? 'var(--danger)' : 'var(--success)', fontWeight: row.shortfall ? 600 : 400 }}>
                          {row.shortfall}
                        </td>
                        <td>{row.nextChange}</td>
                        <td>
                          <span className={`b ${toneClass(row.statusTone)}`}>{row.statusLabel}</span>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={6} style={{ textAlign: 'center', padding: 16, color: 'var(--text2)' }}>
                        No vessel manning data.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            {manningPager.total > VESSEL_MANNING_PAGE_SIZE ? (
              <div className="co-dash-manning-pager">
                <span className="co-dash-manning-pager-meta">
                  Showing {manningPager.showFrom}–{manningPager.showTo} of {manningPager.total}
                </span>
                <div className="co-dash-manning-pager-btns">
                  <button
                    type="button"
                    className="tbtn tbtn-sm"
                    disabled={manningPager.safePage <= 1}
                    onClick={() => setManningPage((page) => Math.max(1, page - 1))}
                  >
                    <i className="fa-solid fa-angle-left" /> Prev
                  </button>
                  <span className="co-dash-manning-pager-info">
                    {manningPager.safePage} / {manningPager.totalPages}
                  </span>
                  <button
                    type="button"
                    className="tbtn tbtn-sm"
                    disabled={manningPager.safePage >= manningPager.totalPages}
                    onClick={() => setManningPage((page) => Math.min(manningPager.totalPages, page + 1))}
                  >
                    Next <i className="fa-solid fa-angle-right" />
                  </button>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col c2">
          <div className="card">
            <div className="ch">
              <h3>
                <i className="fa-solid fa-clock" style={{ color: 'var(--danger)' }} /> Critical Expiry
                Alerts
              </h3>
            </div>
            <div className="tw">
              <table>
                <thead>
                  <tr>
                    <th />
                    <th>Crew</th>
                    <th>Vessel</th>
                    <th>Certificate</th>
                    <th>Expiry</th>
                  </tr>
                </thead>
                <tbody>
                  {overview.expiryAlerts?.length ? (
                    overview.expiryAlerts.map((row, idx) => (
                      <tr key={`${row.crew}-${idx}`}>
                        <td>
                          <span
                            className="exp-dot"
                            style={{
                              background:
                                row.tone === 'rd'
                                  ? 'var(--danger)'
                                  : row.tone === 'yl'
                                  ? 'var(--gold)'
                                  : 'var(--success)',
                            }}
                          />
                        </td>
                        <td style={{ fontWeight: 600 }}>{row.crew}</td>
                        <td>{row.vessel}</td>
                        <td>{row.certificate}</td>
                        <td
                          style={{
                            color: row.tone === 'rd' ? 'var(--danger)' : row.tone === 'yl' ? 'var(--gold)' : 'var(--text2)',
                            fontWeight: row.tone === 'rd' ? 600 : 400,
                          }}
                        >
                          {row.expiryLabel}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={5} style={{ textAlign: 'center', padding: 16, color: 'var(--text2)' }}>
                        No certificate expiry alerts.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="col c2">
          <div className="card">
            <div className="ch">
              <h3>
                <i className="fa-solid fa-inbox" style={{ color: 'var(--brand)' }} /> Tasks from
                Superintendent
              </h3>
            </div>
            <div className="tw">
              <table>
                <thead>
                  <tr>
                    <th>Task</th>
                    <th>Assigned By</th>
                    <th>Due</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {overview.superintendentTasks?.length ? (
                    overview.superintendentTasks.map((row, idx) => (
                      <tr key={`${row.title}-${idx}`}>
                        <td style={{ fontWeight: 600 }}>{row.title}</td>
                        <td>{row.assignedBy}</td>
                        <td
                          style={{
                            color:
                              row.tone === 'rd' ? 'var(--danger)' : row.tone === 'yl' ? 'var(--gold)' : 'var(--text2)',
                          }}
                        >
                          {row.due}
                        </td>
                        <td>
                          <span className={`b ${toneClass(row.tone)}`}>{row.status}</span>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={4} style={{ textAlign: 'center', padding: 16, color: 'var(--text2)' }}>
                        No active tasks assigned.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
