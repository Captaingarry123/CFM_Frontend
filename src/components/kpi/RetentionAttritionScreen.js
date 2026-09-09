import React, { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { fetchCrewingKpis } from '../../services/crewingPhase1Api';
import { statusBadgeClass } from './kpiUiHelpers';

const TAB_LABELS = ['Overview', 'Attrition Analysis', 'Retention Programs', 'Exit Interviews'];
const TAB_STORAGE_KEY = 'supt-portal-tab-state';

function getStoredTab() {
  try {
    const raw = localStorage.getItem(TAB_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    const idx = parsed?.['s-retention'];
    return typeof idx === 'number' ? Math.min(Math.max(idx, 0), TAB_LABELS.length - 1) : 0;
  } catch {
    return 0;
  }
}

function storeTab(index) {
  try {
    const raw = localStorage.getItem(TAB_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    parsed['s-retention'] = index;
    localStorage.setItem(TAB_STORAGE_KEY, JSON.stringify(parsed));
  } catch {
    // ignore
  }
}

export default function RetentionAttritionScreen({ screenRootId = 's-retention', onKpisLoaded }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState(getStoredTab);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const kpis = await fetchCrewingKpis();
      setData(kpis);
      if (onKpisLoaded && kpis?.sidebar) onKpisLoaded(kpis.sidebar);
    } catch (err) {
      console.error('[RetentionAttritionScreen] load failed', err);
      toast.error('Failed to load retention data');
      setData(null);
    } finally {
      setLoading(false);
    }
  }, [onKpisLoaded]);

  useEffect(() => {
    load();
  }, [load]);

  const setTab = (index) => {
    setActiveTab(index);
    storeTab(index);
  };

  const retention = data?.retention;
  const maxTurnover = Math.max(
    ...(retention?.monthlyTurnover || []).map((m) => Math.max(m.leavers, m.joiners)),
    1
  );

  return (
    <div className="screen active" id={screenRootId}>
      <div className="info-bar">
        <i className="fa-solid fa-database" /> <strong>Live data</strong> — Retention &amp; attrition metrics from assignments, contracts, and crew changes via <code>GET /api/crewing-phase1/kpis</code>
      </div>

      <div className="card">
        <div className="ch">
          <h3>
            <i className="fa-solid fa-person-walking-arrow-loop-left" style={{ color: 'var(--brand)' }} /> Retention &amp; Attrition
          </h3>
          <div className="ca">
            <button type="button" className="tbtn" onClick={load} disabled={loading}>
              <i className="fa-solid fa-arrow-rotate-right" /> Refresh
            </button>
          </div>
        </div>
      </div>

      <div className="tabs">
        {TAB_LABELS.map((label, index) => (
          <button
            key={label}
            type="button"
            className={`tb${activeTab === index ? ' active' : ''}`}
            onClick={() => setTab(index)}
          >
            {label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="info-bar">Loading live retention &amp; attrition data…</div>
      ) : !retention ? (
        <div className="info-bar">
          Retention data unavailable.{' '}
          <button type="button" className="tbtn" onClick={load}>Retry</button>
        </div>
      ) : (
        <>
          <div className={`tp${activeTab === 0 ? ' active' : ''}`}>
            <div className="row">
              <div className="c4">
                <div className="sc">
                  <div className="si" style={{ background: 'rgba(0,105,92,.15)', color: '#1a8fe3' }}><i className="fa-solid fa-person-walking-arrow-loop-left" /></div>
                  <div className="sl">Retention Rate</div>
                  <div className="sv" style={{ color: '#1a8fe3' }}>{retention.ratePct}%</div>
                  <div className="ss">12-month rolling</div>
                </div>
              </div>
              <div className="c4">
                <div className="sc">
                  <div className="si" style={{ background: 'rgba(0,105,92,.15)', color: '#e84545' }}><i className="fa-solid fa-person-walking-dashed-line-arrow-right" /></div>
                  <div className="sl">Attrition Rate</div>
                  <div className="sv" style={{ color: '#e84545' }}>{retention.turnoverPct}%</div>
                  <div className="ss">Fleet-wide</div>
                </div>
              </div>
              <div className="c4">
                <div className="sc">
                  <div className="si" style={{ background: 'rgba(0,105,92,.15)', color: '#2ecc71' }}><i className="fa-solid fa-clock-rotate-left" /></div>
                  <div className="sl">Avg Tenure</div>
                  <div className="sv" style={{ color: '#2ecc71' }}>{retention.avgTenureYears != null ? `${retention.avgTenureYears} yrs` : '—'}</div>
                  <div className="ss">Active crew</div>
                </div>
              </div>
              <div className="c4">
                <div className="sc">
                  <div className="si" style={{ background: 'rgba(0,105,92,.15)', color: '#f4b942' }}><i className="fa-solid fa-rotate-left" /></div>
                  <div className="sl">Re-hire Rate</div>
                  <div className="sv" style={{ color: '#f4b942' }}>{retention.rehireRatePct}%</div>
                  <div className="ss">Returning crew</div>
                </div>
              </div>
            </div>

            <div className="card">
              <div className="ch"><h3>Retention by Category</h3></div>
              <div className="tw">
                <table>
                  <thead>
                    <tr>
                      <th>Category</th>
                      <th>Total</th>
                      <th>Retained</th>
                      <th>Left</th>
                      <th>Retention %</th>
                      <th>Trend</th>
                      <th>Industry Avg</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(retention.retentionByCategory || []).map((row) => (
                      <tr key={row.category}>
                        <td>{row.category}</td>
                        <td>{row.total}</td>
                        <td>{row.retained}</td>
                        <td>{row.left}</td>
                        <td>{row.retentionPct}%</td>
                        <td>{row.trend}</td>
                        <td>{row.industryAvg}</td>
                        <td><span className={statusBadgeClass(row.status)}>{row.status?.label}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className={`tp${activeTab === 1 ? ' active' : ''}`}>
            <div className="row">
              <div className="col c2">
                <div className="card">
                  <div className="ch"><h4>Attrition Reasons (Top 5)</h4></div>
                  {(retention.attritionReasons || []).length ? (
                    retention.attritionReasons.map((item) => (
                      <div key={item.reason} style={{ marginBottom: 10 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 4 }}>
                          <span>{item.reason}</span>
                          <span>{item.pct}% ({item.count})</span>
                        </div>
                        <div className="progress-bar">
                          <div className="progress-fill" style={{ width: `${item.pct}%`, background: 'var(--brand-light)' }} />
                        </div>
                      </div>
                    ))
                  ) : (
                    <div style={{ color: 'var(--text2)', padding: 12 }}>No sign-off reasons recorded yet.</div>
                  )}
                </div>
              </div>
              <div className="col c2">
                <div className="card">
                  <div className="ch"><h4>Monthly Turnover (6 months)</h4></div>
                  <div className="chart-bars">
                    {(retention.monthlyTurnover || []).map((row) => (
                      <div className="bar-col" key={row.month}>
                        <div className="bar-val">{row.leavers}/{row.joiners}</div>
                        <div
                          className="bar"
                          style={{
                            height: `${Math.max((row.leavers / maxTurnover) * 100, 8)}%`,
                            background: 'var(--gold)',
                          }}
                        />
                        <div className="bar-lbl">{row.label.split(' ')[0]}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="card">
              <div className="ch"><h4>At-Risk Crew</h4></div>
              <div className="tw">
                <table>
                  <thead>
                    <tr><th>Crew Member</th><th>Rank</th><th>Vessel</th><th>Risk Score</th><th>Primary Factor</th></tr>
                  </thead>
                  <tbody>
                    {(retention.atRiskCrew || []).length ? (
                      retention.atRiskCrew.map((row) => (
                        <tr key={`${row.name}-${row.vessel}`}>
                          <td><strong>{row.name}</strong></td>
                          <td>{row.rank}</td>
                          <td>{row.vessel}</td>
                          <td><span className={row.riskScore >= 80 ? 'b b-red' : 'b b-gold'}>{row.riskScore}%</span></td>
                          <td>{row.factor}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={5} style={{ textAlign: 'center', padding: 16, color: 'var(--text2)' }}>
                          No high-risk crew flagged from live data.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className={`tp${activeTab === 2 ? ' active' : ''}`}>
            <div className="card">
              <div className="ch"><h4>Active Retention Programs</h4></div>
              <div className="tw">
                <table>
                  <thead>
                    <tr><th>Program</th><th>Target</th><th>Status</th><th>Owner</th></tr>
                  </thead>
                  <tbody>
                    {(retention.retentionPrograms || []).map((row) => (
                      <tr key={row.name}>
                        <td><strong>{row.name}</strong></td>
                        <td>{row.target}</td>
                        <td><span className={`b b-${row.tone || 'bl'}`}>{row.status}</span></td>
                        <td>{row.owner}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="fg" style={{ marginTop: 14 }}>
              <div className="sc"><div className="sl">Contracts Expiring (60d)</div><div className="sv" style={{ color: 'var(--danger)' }}>{retention.expiringContracts60}</div></div>
              <div className="sc"><div className="sl">At-Risk Crew</div><div className="sv">{retention.atRiskCrew?.length || 0}</div></div>
              <div className="sc"><div className="sl">Sign-offs (YTD)</div><div className="sv">{retention.signOffsYtd}</div></div>
              <div className="sc"><div className="sl">Joinings (YTD)</div><div className="sv">{retention.joiningsYtd}</div></div>
            </div>
          </div>

          <div className={`tp${activeTab === 3 ? ' active' : ''}`}>
            <div className="card">
              <div className="ch"><h4>Recent Exit / Sign-off Records</h4></div>
              <div className="tw">
                <table>
                  <thead>
                    <tr><th>Crew Member</th><th>Rank</th><th>Vessel</th><th>Sign-off Date</th><th>Reason</th><th>Notes</th></tr>
                  </thead>
                  <tbody>
                    {(retention.exitInterviews || []).length ? (
                      retention.exitInterviews.map((row, idx) => (
                        <tr key={`${row.crewMember}-${row.signOffDate}-${idx}`}>
                          <td><strong>{row.crewMember}</strong></td>
                          <td>{row.rank}</td>
                          <td>{row.vessel}</td>
                          <td>{row.signOffDate}</td>
                          <td>{row.reason}</td>
                          <td>{row.notes}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={6} style={{ textAlign: 'center', padding: 16, color: 'var(--text2)' }}>
                          No sign-off records found in assignment history.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
