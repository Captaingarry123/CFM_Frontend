import React, { useState, useMemo } from 'react';
import { WORKFLOWS_LIST } from '../shared/dpaData';

export const DpaWorkflowsScreen = ({ onOpenForm, onOpenModal }) => {
  const [selectedCat, setSelectedCat] = useState('all');
  const [search, setSearch] = useState('');

  const filteredWorkflows = useMemo(() => {
    return WORKFLOWS_LIST.filter((wf) => {
      if (selectedCat !== 'all' && wf.category.toLowerCase() !== selectedCat.toLowerCase()) {
        return false;
      }
      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          wf.code.toLowerCase().includes(q) ||
          wf.name.toLowerCase().includes(q) ||
          wf.trigger.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [selectedCat, search]);

  return (
    <div className="screen active" id="s-workflows">
      <div className="sh">
        <div>
          <h2>Workflows &amp; Standard Operating Procedures</h2>
          <div className="sub">
            Every QHSE operational process step-by-step — steps requiring DPA (L5) action are highlighted
          </div>
        </div>
      </div>

      <div className="al al-i" style={{ marginBottom: 14 }}>
        <i className="fa-solid fa-diagram-project"></i>
        <div>
          <strong>Maritime Process Governance:</strong> Each record in DexCentral follows an audited workflow chain with strict SLAs. When a step breaches its timeline, an auto-escalation ticket is generated immediately to the next tier of authority.
        </div>
      </div>

      <div className="fbar">
        <div className="sb2">
          <i className="fa-solid fa-search"></i>
          <input
            type="text"
            placeholder="Search workflow name, code (e.g. WF-INC), or trigger..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="chips" style={{ marginBottom: 0 }}>
          {['all', 'Safety', 'Audits', 'Budget', 'Management'].map((cat) => (
            <button
              key={cat}
              type="button"
              className={`chip ${selectedCat === cat ? 'active' : ''}`}
              onClick={() => setSelectedCat(cat)}
            >
              {cat === 'all' ? 'All Workflows (' + WORKFLOWS_LIST.length + ')' : cat}
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {filteredWorkflows.map((wf) => (
          <div key={wf.id} className="card">
            <div className="ch">
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div
                  className="ti"
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 8,
                    background: 'var(--brand-glow)',
                    color: 'var(--brand)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 15
                  }}
                >
                  <i className={`fa-solid ${wf.icon}`}></i>
                </div>
                <div>
                  <h3 style={{ fontSize: 14, fontWeight: 700, margin: 0 }}>
                    <span style={{ color: 'var(--brand)', marginRight: 6 }}>{wf.code}</span>
                    {wf.name}
                  </h3>
                  <div style={{ fontSize: 10.5, color: 'var(--text2)', marginTop: 2 }}>
                    Trigger: {wf.trigger}
                  </div>
                </div>
              </div>
              <div className="ca">
                <span className="b b-gray">{wf.category}</span>
              </div>
            </div>

            {/* Visual Workflow Stepper */}
            <div className="wf-flow">
              {wf.steps.map((st, idx) => (
                <React.Fragment key={st.n}>
                  <div className={`wf-step ${st.you ? 'you' : ''}`}>
                    <div className="wn">{st.n}</div>
                    <div className="wr">
                      {st.role}
                      {st.you && <span className="youtag">YOU</span>}
                    </div>
                    <div className="wa">{st.action}</div>
                    <div className="ws">
                      <i className="fa-solid fa-clock" style={{ marginRight: 3 }}></i>
                      {st.sla}
                    </div>
                  </div>
                  {idx < wf.steps.length - 1 && (
                    <div className="wf-arr">
                      <i className="fa-solid fa-chevron-right"></i>
                    </div>
                  )}
                </React.Fragment>
              ))}
            </div>

            {wf.note && (
              <div
                style={{
                  marginTop: 12,
                  padding: '8px 12px',
                  background: 'var(--card2)',
                  borderRadius: 6,
                  fontSize: 11,
                  color: 'var(--text2)',
                  borderLeft: '3px solid var(--brand)'
                }}
              >
                <i className="fa-solid fa-circle-info" style={{ color: 'var(--brand)', marginRight: 6 }}></i>
                {wf.note}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default DpaWorkflowsScreen;
