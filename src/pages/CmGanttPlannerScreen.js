import React from 'react';

const GANTT_TABS = [
  { id: 'vessel', label: 'Vessel-Wise View' },
];

export function CmGanttPlannerScreen({
  activeTabs,
  setActiveTabs,
  screenRootId = 's-gantt',
  wrapClassName = '',
  extraTabs = [],
}) {
  const ganttTab = extraTabs.some((tab) => tab.key === activeTabs?.gantt)
    ? activeTabs.gantt
    : 'vessel';
  const setGanttTab = (tabId) => {
    setActiveTabs((prev) => ({ ...prev, gantt: tabId }));
  };

  const activeExtraTab = extraTabs.find((tab) => tab.key === ganttTab) || null;

  const rootClass = ['screen', 'active', wrapClassName].filter(Boolean).join(' ');
  const showTabs = extraTabs.length > 0;

  return (
    <div className={rootClass} id={screenRootId}>
      {showTabs ? (
        <div className="tabs">
          {GANTT_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`tb ${ganttTab === tab.id ? 'active' : ''}`}
              onClick={() => setGanttTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
          {extraTabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              className={`tb ${ganttTab === tab.key ? 'active' : ''}`}
              onClick={() => setGanttTab(tab.key)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      ) : null}

      {activeExtraTab ? activeExtraTab.render() : null}

      {ganttTab === 'vessel' && (
        <div className="card">
          <div className="ch">
            <h3>Fleet Rotation Gantt — Vessel Wise</h3>
            <div className="ca">
              <button type="button" className="tbtn">
                <i className="fa-solid fa-filter" aria-hidden /> Filter Vessel
              </button>
              <button type="button" className="tbtn brand">
                <i className="fa-solid fa-robot" aria-hidden /> AI Optimize
              </button>
              <button type="button" className="tbtn">
                <i className="fa-solid fa-download" aria-hidden /> Export
              </button>
            </div>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <div style={{ minWidth: 900 }}>
              <div style={{ display: 'flex', alignItems: 'center', padding: '8px 0', borderBottom: '1px solid var(--border)' }}>
                <div style={{ width: 180, fontSize: 11, fontWeight: 700, color: 'var(--text2)' }}>VESSEL / RANK</div>
                <div style={{ flex: 1, display: 'flex' }}>
                  {['MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT'].map((month) => (
                    <div key={month} style={{ flex: 1, textAlign: 'center', fontSize: 9, color: 'var(--text2)' }}>
                      {month}
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ fontSize: 12, fontWeight: 700, padding: '10px 0 4px', color: 'var(--brand-light)' }}>
                <i className="fa-solid fa-ship" aria-hidden /> MV Meridian Star
              </div>
              <div style={{ display: 'flex', alignItems: 'center', padding: '4px 0' }}>
                <div style={{ width: 180, fontSize: 10, color: 'var(--text2)' }}>Master — Capt. R. D&apos;Souza</div>
                <div style={{ flex: 1, padding: '0 4px' }}>
                  <div className="gantt-bar" style={{ width: '33%', background: 'linear-gradient(90deg,#2ecc71,#27ae60)' }}>
                    R. D&apos;Souza (→Jul)
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', padding: '4px 0' }}>
                <div style={{ width: 180, fontSize: 10, color: 'var(--text2)' }}>Master — Capt. L. Costa</div>
                <div style={{ flex: 1, padding: '0 4px' }}>
                  <div className="gantt-bar" style={{ width: '50%', marginLeft: '33%', background: 'linear-gradient(90deg,#1a8fe3,#1565c0)' }}>
                    L. Costa (Jul→Oct)
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', padding: '4px 0' }}>
                <div style={{ width: 180, fontSize: 10, color: 'var(--text2)' }}>C/O — M. Rahman</div>
                <div style={{ flex: 1, padding: '0 4px' }}>
                  <div className="gantt-bar" style={{ width: '55%', background: 'linear-gradient(90deg,#2ecc71,#27ae60)' }}>
                    M. Rahman (→Aug)
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', padding: '4px 0' }}>
                <div style={{ width: 180, fontSize: 10, color: 'var(--text2)' }}>C/E — V. Novik</div>
                <div style={{ flex: 1, padding: '0 4px' }}>
                  <div className="gantt-bar" style={{ width: '25%', background: 'linear-gradient(90deg,#f39c12,#e67e22)' }}>
                    V. Novik (→Jun) <i className="fa-solid fa-triangle-exclamation" style={{ fontSize: 8 }} aria-hidden />
                  </div>
                </div>
              </div>

              <div style={{ fontSize: 12, fontWeight: 700, padding: '10px 0 4px', color: 'var(--brand-light)' }}>
                <i className="fa-solid fa-ship" aria-hidden /> MV Coral Pioneer
              </div>
              <div style={{ display: 'flex', alignItems: 'center', padding: '4px 0' }}>
                <div style={{ width: 180, fontSize: 10, color: 'var(--text2)' }}>Master — A. Fjord</div>
                <div style={{ flex: 1, padding: '0 4px' }}>
                  <div className="gantt-bar" style={{ width: '66%', background: 'linear-gradient(90deg,#2ecc71,#27ae60)' }}>
                    A. Fjord (→Sep)
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', padding: '4px 0' }}>
                <div style={{ width: 180, fontSize: 10, color: 'var(--text2)' }}>C/E — VACANT</div>
                <div style={{ flex: 1, padding: '0 4px' }}>
                  <div className="gantt-bar" style={{ width: '100%', background: 'linear-gradient(90deg,#e84545,#c0392b)' }}>
                    <i className="fa-solid fa-exclamation-circle" aria-hidden /> GAP — No reliever assigned
                  </div>
                </div>
              </div>

              <div style={{ fontSize: 12, fontWeight: 700, padding: '10px 0 4px', color: 'var(--brand-light)' }}>
                <i className="fa-solid fa-ship" aria-hidden /> MV Northern Crest
              </div>
              <div style={{ display: 'flex', alignItems: 'center', padding: '4px 0' }}>
                <div style={{ width: 180, fontSize: 10, color: 'var(--text2)' }}>Master — EMERGENCY</div>
                <div style={{ flex: 1, padding: '0 4px' }}>
                  <div className="gantt-bar" style={{ width: '100%', background: 'linear-gradient(90deg,#e84545,#c0392b)' }}>
                    <i className="fa-solid fa-triangle-exclamation" aria-hidden /> Emergency repatriation — needs immediate replacement
                  </div>
                </div>
              </div>
            </div>
          </div>
          <hr className="section-divider" />
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <span style={{ fontSize: 10, display: 'flex', alignItems: 'center', gap: 4 }}>
              <div style={{ width: 12, height: 12, borderRadius: 3, background: '#2ecc71' }} /> On Board
            </span>
            <span style={{ fontSize: 10, display: 'flex', alignItems: 'center', gap: 4 }}>
              <div style={{ width: 12, height: 12, borderRadius: 3, background: '#1a8fe3' }} /> Reliever Assigned
            </span>
            <span style={{ fontSize: 10, display: 'flex', alignItems: 'center', gap: 4 }}>
              <div style={{ width: 12, height: 12, borderRadius: 3, background: '#f39c12' }} /> Approaching End
            </span>
            <span style={{ fontSize: 10, display: 'flex', alignItems: 'center', gap: 4 }}>
              <div style={{ width: 12, height: 12, borderRadius: 3, background: '#e84545' }} /> Gap / Emergency
            </span>
          </div>
        </div>
      )}

    </div>
  );
}
