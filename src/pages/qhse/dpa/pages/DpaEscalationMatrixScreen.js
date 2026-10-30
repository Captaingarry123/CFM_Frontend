import React, { useState } from 'react';
import { ESCALATION_MATRIX_DATA } from '../shared/dpaData';

export const DpaEscalationMatrixScreen = ({ onCheckSla }) => {
  const [activeTab, setActiveTab] = useState('matrix');

  return (
    <div className="screen active" id="s-escmatrix">
      <div className="sh">
        <div>
          <h2>Escalation Matrix &amp; Operational Governance</h2>
          <div className="sub">
            Notification timelines, SLA auto-escalation, severity thresholds, approval authority levels &amp; terminology
          </div>
        </div>
        <div className="sh-actions">
          <button className="tbtn orange" type="button" onClick={onCheckSla}>
            <i className="fa-solid fa-stopwatch"></i> Run SLA Check Demo
          </button>
        </div>
      </div>

      <div className="al al-i" style={{ marginBottom: 16 }}>
        <i className="fa-solid fa-scale-balanced"></i>
        <div>
          <strong>Strict Escalation Protocol:</strong> Every escalation ticket follows: <strong>Raise → Acknowledge → Resolve → Raiser Confirms</strong>.
          Actions like Return, Reject, Escalate Further, Reopen, and Withdraw must always include a mandatory justification recorded in the immutable audit trail.
        </div>
      </div>

      <div className="tabs">
        <button
          type="button"
          className={`tb ${activeTab === 'matrix' ? 'active' : ''}`}
          onClick={() => setActiveTab('matrix')}
        >
          Event Escalation SLA
        </button>
        <button
          type="button"
          className={`tb ${activeTab === 'glossary' ? 'active' : ''}`}
          onClick={() => setActiveTab('glossary')}
        >
          Standard Terminology
        </button>
      </div>

      {activeTab === 'matrix' && (
        <div className="card">
          <div className="ch">
            <h3><i className="fa-solid fa-stopwatch" style={{ color: 'var(--brand)', marginRight: 6 }}></i> Incident &amp; Event Notification Matrix</h3>
          </div>
          <div className="tw">
            <table className="ct">
              <thead>
                <tr>
                  <th>Event Category / Severity</th>
                  <th>Acknowledge SLA</th>
                  <th>Initial Response</th>
                  <th>Resolution SLA</th>
                  <th>Mandatory Notification Parties</th>
                </tr>
              </thead>
              <tbody>
                {ESCALATION_MATRIX_DATA.slas.map((s, idx) => (
                  <tr key={idx}>
                    <td style={{ fontWeight: 600 }}>{s.category}</td>
                    <td><span className="b b-red">{s.acknowledge}</span></td>
                    <td><span className="b b-gold">{s.initialAction}</span></td>
                    <td><span className="b b-blue">{s.resolution}</span></td>
                    <td style={{ fontSize: 11, color: 'var(--text2)' }}>{s.notify}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'glossary' && (
        <div className="card">
          <div className="ch">
            <h3><i className="fa-solid fa-book" style={{ color: 'var(--brand)', marginRight: 6 }}></i> Unified Maritime Terminology</h3>
          </div>
          <div className="fg" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))' }}>
            <div style={{ background: 'var(--card2)', padding: 12, borderRadius: 8, border: '1px solid var(--border)' }}>
              <h4 style={{ fontSize: 11, textTransform: 'uppercase', color: 'var(--brand)', marginBottom: 8 }}>Record Status Terms</h4>
              <ul style={{ margin: 0, paddingLeft: 18, fontSize: 11.5, lineHeight: 1.8 }}>
                <li><strong>Draft:</strong> Created by user, visible only to author.</li>
                <li><strong>Submitted:</strong> Sent into active workflow for review.</li>
                <li><strong>In Progress:</strong> Advancing through intermediate checks.</li>
                <li><strong>Approved / Resolved:</strong> Decision authorized by owner.</li>
                <li><strong>Verified &amp; Closed:</strong> Independent audit proof confirmed.</li>
              </ul>
            </div>
            <div style={{ background: 'var(--card2)', padding: 12, borderRadius: 8, border: '1px solid var(--border)' }}>
              <h4 style={{ fontSize: 11, textTransform: 'uppercase', color: 'var(--brand)', marginBottom: 8 }}>Key Action Verbs</h4>
              <ul style={{ margin: 0, paddingLeft: 18, fontSize: 11.5, lineHeight: 1.8 }}>
                <li><strong>Acknowledge:</strong> Formally accept responsibility for item.</li>
                <li><strong>Return:</strong> Send back with specific correction request.</li>
                <li><strong>Escalate:</strong> Transmit to higher authority tier.</li>
                <li><strong>Close Out:</strong> Work completed with evidence attached.</li>
                <li><strong>Verify &amp; Close:</strong> Independent approval of evidence.</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DpaEscalationMatrixScreen;
