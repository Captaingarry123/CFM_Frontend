import React, { useState } from 'react';
import { FLEET_VESSELS } from '../shared/dpaData';

export const DpaActionModals = ({
  activeModal,
  activeItem,
  onClose,
  onSubmitAction,
  onSaveForm,
  budgetLines = []
}) => {
  // Generic form state
  const [formData, setFormData] = useState({});

  if (!activeModal) return null;

  const isDetails = activeModal === 'details' || activeModal === 'm-details';
  const isAct = activeModal === 'act' || activeModal === 'f-act';

  const handleChange = (field, val) => {
    setFormData((prev) => ({ ...prev, [field]: val }));
  };

  const handleFormSubmit = (e) => {
    if (e) e.preventDefault();
    onSaveForm(activeModal, formData);
    setFormData({});
  };

  return (
    <div className="modal-overlay open" onClick={onClose}>
      <div className="modal show modal--dpa-themed modal--dpa-approval-detail" onClick={(e) => e.stopPropagation()}>
        {/* ==================== 1. RECORD DETAILS & AUDIT TRAIL ==================== */}
        {isDetails && activeItem && (
          <>
            <div className="mhdr dpa-modal-mhdr">
              <h3 className="dpa-modal-mhdr-title">
                <span className="dpa-modal-mhdr-icon" aria-hidden="true">
                  <i className="fa-solid fa-file-waveform"></i>
                </span>
                <div className="dpa-approval-mhdr-text">
                  <span className="dpa-approval-ref-code">{activeItem.id}</span>
                  <span className="dpa-approval-type-pill">
                    {activeItem.type || activeItem.assigneeRole || (activeItem.subject ? 'Task' : 'Record')}
                  </span>
                </div>
              </h3>
              <button
                type="button"
                className="dpa-modal-close"
                onClick={onClose}
                aria-label="Close"
              >
                <i className="fa-solid fa-xmark"></i>
              </button>
            </div>
            <div className="mbody">
              <div className="dpa-approval-clean-wrap">
                <div className="dpa-approval-hero">
                  <span className="dpa-approval-hero-label">Subject / Title</span>
                  <h3 className="dpa-approval-hero-title">
                    {activeItem.subject || activeItem.title || activeItem.details || activeItem.id}
                  </h3>
                  {(activeItem.details && activeItem.details !== activeItem.title && activeItem.details !== activeItem.subject) && (
                    <div className="dpa-approval-hero-desc">
                      <span className="dpa-approval-hero-label">Details</span>
                      <p>{activeItem.details}</p>
                    </div>
                  )}
                </div>

                <div className="dpa-approval-meta-table">
                  <div className="dpa-meta-row">
                    <div className="dpa-meta-col">
                      <span className="dpa-meta-label">Vessel</span>
                      <span className="dpa-meta-value">{activeItem.vessel || 'All Fleet'}</span>
                    </div>
                    <div className="dpa-meta-col">
                      <span className="dpa-meta-label">{activeItem.assignee ? 'Assignee' : 'Source / Raised By'}</span>
                      <span className="dpa-meta-value">
                        {activeItem.assignee || activeItem.raisedBy || activeItem.source || 'Staff'}
                        {activeItem.assigneeRole && <small style={{ color: 'var(--text2)', marginLeft: 6 }}>({activeItem.assigneeRole})</small>}
                      </span>
                    </div>
                  </div>

                  <div className="dpa-meta-row">
                    <div className="dpa-meta-col">
                      <span className="dpa-meta-label">Priority / Status</span>
                      <div className="dpa-meta-value">
                        {activeItem.priority && (
                          <span className={`b ${activeItem.priority === 'Critical' ? 'b-red' : activeItem.priority === 'High' ? 'b-gold' : 'b-blue'}`} style={{ marginRight: 6 }}>
                            {activeItem.priority}
                          </span>
                        )}
                        <span className={`b ${activeItem.status === 'Closed' ? 'b-green' : activeItem.status === 'Closed Out' ? 'b-purple' : 'b-teal'}`}>
                          {activeItem.status || activeItem.step || 'Active'}
                        </span>
                      </div>
                    </div>
                    <div className="dpa-meta-col">
                      <span className="dpa-meta-label">{activeItem.due ? 'Due Date / SLA' : 'SLA Status'}</span>
                      <span className="dpa-meta-value">
                        {activeItem.due ? `${activeItem.due} · ` : ''}
                        <strong style={{ color: activeItem.slaLevel === 'red' ? 'var(--danger)' : 'var(--gold)', fontWeight: 600 }}>
                          {activeItem.slaStatus || activeItem.slaText || 'Standard SLA'}
                        </strong>
                      </span>
                    </div>
                  </div>

                  {activeItem.progress !== undefined && (
                    <div className="dpa-meta-row">
                      <div className="dpa-meta-col" style={{ gridColumn: '1 / -1' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                          <span className="dpa-meta-label">Completion Progress</span>
                          <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--brand)' }}>{activeItem.progress}%</span>
                        </div>
                        <div className="pb" style={{ width: '100%', height: 7, borderRadius: 4, background: 'rgba(0,0,0,0.06)' }}>
                          <div
                            className={`pf ${activeItem.progress >= 100 ? 'g' : 'brand'}`}
                            style={{ width: `${activeItem.progress}%`, height: '100%', borderRadius: 4 }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {activeItem.docs && activeItem.docs.length > 0 && (
                  <div className="dpa-clean-section">
                    <span className="dpa-meta-label">
                      Attached Documents &amp; Evidence ({activeItem.docs.length})
                    </span>
                    <div className="doc-prev" style={{ marginTop: 6 }}>
                      {activeItem.docs.map((doc, idx) => (
                        <span key={idx} className="b b-gray" style={{ padding: '6px 12px', fontSize: 12, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                          <i className="fa-solid fa-paperclip" style={{ color: 'var(--brand)' }}></i>
                          {doc}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="dpa-clean-section">
                  <span className="dpa-meta-label">
                    Audit Trail &amp; Step History
                  </span>
                  <ul className="xtrail" style={{ marginTop: 8, paddingLeft: 18 }}>
                    {(activeItem.history || [
                      { by: activeItem.raisedBy || activeItem.assignee || 'Staff', action: 'Record logged into system', date: activeItem.date || activeItem.due || 'Recent' }
                    ]).map((h, idx) => (
                      <li key={idx} style={{ marginBottom: 6, fontSize: 12 }}>
                        <strong>{h.by}:</strong> {h.action}{' '}
                        <span style={{ fontSize: 11, color: 'var(--text2)', marginLeft: 4 }}>({h.date})</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
            <div className="mfoot">
              <button className="tbtn" type="button" onClick={onClose}>Close</button>
              {activeItem.waitingOnMe && (
                <button
                  className="tbtn pri"
                  type="button"
                  onClick={() => {
                    onClose();
                    onSubmitAction('act', activeItem);
                  }}
                >
                  <i className="fa-solid fa-bolt"></i> Take Action
                </button>
              )}
            </div>
          </>
        )}

        {/* ==================== 2. ALLOCATE FUNDS (f-alloc) ==================== */}
        {activeModal === 'f-alloc' && (
          <form onSubmit={handleFormSubmit}>
            <div className="mhdr">
              <h3><i className="fa-solid fa-hand-holding-dollar" style={{ color: 'var(--brand)', marginRight: 8 }}></i> Allocate Funds to Budget Line</h3>
              <button className="tbtn" type="button" onClick={onClose}><i className="fa-solid fa-times"></i></button>
            </div>
            <div className="mbody">
              <div className="al al-i" style={{ marginBottom: 14 }}>
                <i className="fa-solid fa-circle-info"></i>
                <div>Funds are transferred from the Unallocated Pool into a manager’s operational line. The budget holder will receive an immediate notification to acknowledge receipt.</div>
              </div>
              <div className="fg">
                <div className="fgroup full">
                  <label>Select Budget Line *</label>
                  <select className="fc" required onChange={(e) => handleChange('lineId', e.target.value)}>
                    <option value="">— Select Target Line —</option>
                    {budgetLines.map((l) => (
                      <option key={l.id} value={l.id}>
                        {l.id} — {l.name} (Held by {l.holder}) · Current Avail: ${ (l.allocated - l.committed - l.spent).toLocaleString() }
                      </option>
                    ))}
                  </select>
                </div>
                <div className="fgroup">
                  <label>Amount to Allocate (USD) *</label>
                  <input
                    className="fc"
                    type="number"
                    required
                    placeholder="e.g. 15000"
                    onChange={(e) => handleChange('amt', e.target.value)}
                  />
                </div>
                <div className="fgroup">
                  <label>Effective Date</label>
                  <input
                    className="fc"
                    type="date"
                    defaultValue={new Date().toISOString().slice(0, 10)}
                    onChange={(e) => handleChange('date', e.target.value)}
                  />
                </div>
                <div className="fgroup full">
                  <label>Purpose / Authorization Justification *</label>
                  <textarea
                    className="fc"
                    required
                    placeholder="Describe specific allocation justification, vessel readiness requirement, or audit prep purpose..."
                    onChange={(e) => handleChange('purpose', e.target.value)}
                  ></textarea>
                </div>
              </div>
            </div>
            <div className="mfoot">
              <button className="tbtn" type="button" onClick={onClose}>Cancel</button>
              <button className="tbtn pri" type="submit">
                <i className="fa-solid fa-check"></i> Authorize Allocation
              </button>
            </div>
          </form>
        )}

        {/* ==================== 3. REQUEST FUND RELEASE (f-frl-req) ==================== */}
        {activeModal === 'f-frl-req' && (
          <form onSubmit={handleFormSubmit}>
            <div className="mhdr">
              <h3><i className="fa-solid fa-building-columns" style={{ color: 'var(--brand)', marginRight: 8 }}></i> Request Fund Release Tranche</h3>
              <button className="tbtn" type="button" onClick={onClose}><i className="fa-solid fa-times"></i></button>
            </div>
            <div className="mbody">
              <div className="al al-i" style={{ marginBottom: 14 }}>
                <i className="fa-solid fa-circle-info"></i>
                <div>Requests Finance to release the next approved operating tranche into the QHSE cost centre bank account.</div>
              </div>
              <div className="fg">
                <div className="fgroup">
                  <label>Target Tranche *</label>
                  <select className="fc" required onChange={(e) => handleChange('quarter', e.target.value)}>
                    <option value="Q3 FY2026">Q3 FY2026 ($212,500)</option>
                    <option value="Q4 FY2026">Q4 FY2026 ($137,500)</option>
                    <option value="Special Tranche">Special Emergency / Drydock Tranche</option>
                  </select>
                </div>
                <div className="fgroup">
                  <label>Amount (USD) *</label>
                  <input
                    className="fc"
                    type="number"
                    required
                    placeholder="212500"
                    onChange={(e) => handleChange('amt', e.target.value)}
                  />
                </div>
                <div className="fgroup full">
                  <label>Justification Note for Finance *</label>
                  <textarea
                    className="fc"
                    required
                    placeholder="Provide operational forecast summary and major expected safety requisitions..."
                    onChange={(e) => handleChange('note', e.target.value)}
                  ></textarea>
                </div>
              </div>
            </div>
            <div className="mfoot">
              <button className="tbtn" type="button" onClick={onClose}>Cancel</button>
              <button className="tbtn pri" type="submit">
                <i className="fa-solid fa-paper-plane"></i> Submit to Finance
              </button>
            </div>
          </form>
        )}

        {/* ==================== 4. ALREADY PAID CLAIM (f-claim) ==================== */}
        {activeModal === 'f-claim' && (
          <form onSubmit={handleFormSubmit}>
            <div className="mhdr">
              <h3><i className="fa-solid fa-receipt" style={{ color: 'var(--brand)', marginRight: 8 }}></i> Retrospective Claim (Already Paid)</h3>
              <button className="tbtn" type="button" onClick={onClose}><i className="fa-solid fa-times"></i></button>
            </div>
            <div className="mbody">
              <div className="al al-w" style={{ marginBottom: 14 }}>
                <i className="fa-solid fa-triangle-exclamation"></i>
                <div>For emergency safety expenditure settled in cash or port advance before formal PO approval. Requires DPA verification.</div>
              </div>
              <div className="fg">
                <div className="fgroup">
                  <label>Vessel *</label>
                  <select className="fc" required onChange={(e) => handleChange('vessel', e.target.value)}>
                    <option value="">— Select Vessel —</option>
                    {FLEET_VESSELS.map((v) => <option key={v} value={v}>{v}</option>)}
                  </select>
                </div>
                <div className="fgroup">
                  <label>Charged Budget Line *</label>
                  <select className="fc" required onChange={(e) => handleChange('lineId', e.target.value)}>
                    <option value="">— Select Line —</option>
                    {budgetLines.map((l) => <option key={l.id} value={l.id}>{l.id} — {l.name}</option>)}
                  </select>
                </div>
                <div className="fgroup">
                  <label>Amount (USD) *</label>
                  <input className="fc" type="number" required placeholder="e.g. 2400" onChange={(e) => handleChange('amt', e.target.value)} />
                </div>
                <div className="fgroup">
                  <label>Supplier / Payee *</label>
                  <input className="fc" required placeholder="e.g. Lionport Fire Services" onChange={(e) => handleChange('supplier', e.target.value)} />
                </div>
                <div className="fgroup full">
                  <label>Reason for Retrospective Settlement *</label>
                  <textarea className="fc" required placeholder="Explain why formal approval was not possible prior to payment (e.g. immediate PSC detention prevention)..." onChange={(e) => handleChange('reason', e.target.value)}></textarea>
                </div>
              </div>
            </div>
            <div className="mfoot">
              <button className="tbtn" type="button" onClick={onClose}>Cancel</button>
              <button className="tbtn pri" type="submit"><i className="fa-solid fa-check"></i> Record &amp; Commit Claim</button>
            </div>
          </form>
        )}

        {/* ==================== 5. ASSIGN TASK (m-assign) ==================== */}
        {activeModal === 'm-assign' && (
          <form onSubmit={handleFormSubmit}>
            <div className="mhdr">
              <h3><i className="fa-solid fa-list-check" style={{ color: 'var(--brand)', marginRight: 8 }}></i> Assign Task to Manager</h3>
              <button className="tbtn" type="button" onClick={onClose}><i className="fa-solid fa-times"></i></button>
            </div>
            <div className="mbody">
              <div className="fg">
                <div className="fgroup full">
                  <label>Task Subject / Title *</label>
                  <input className="fc" required placeholder="e.g. Verify liferaft service certificates for MV Crystal Bay" onChange={(e) => handleChange('subject', e.target.value)} />
                </div>
                <div className="fgroup">
                  <label>Assign To (Manager) *</label>
                  <select className="fc" required onChange={(e) => handleChange('assignee', e.target.value)}>
                    <option value="">— Select Manager —</option>
                    <option value="James Wilson (Safety Mgr)">James Wilson — Safety Manager</option>
                    <option value="Priya Sharma (QHSE Mgr)">Priya Sharma — QHSE Manager</option>
                  </select>
                </div>
                <div className="fgroup">
                  <label>Target Vessel *</label>
                  <select className="fc" required onChange={(e) => handleChange('vessel', e.target.value)}>
                    <option value="All Fleet">All Fleet</option>
                    {FLEET_VESSELS.map((v) => <option key={v} value={v}>{v}</option>)}
                  </select>
                </div>
                <div className="fgroup">
                  <label>Priority *</label>
                  <select className="fc" onChange={(e) => handleChange('priority', e.target.value)}>
                    <option value="Critical">Critical — Immediate Action</option>
                    <option value="High">High — Within 48 Hours</option>
                    <option value="Medium" selected>Medium — Within 7 Days</option>
                    <option value="Normal">Normal — Standard Review</option>
                  </select>
                </div>
                <div className="fgroup">
                  <label>Due Date *</label>
                  <input className="fc" type="date" required onChange={(e) => handleChange('due', e.target.value)} />
                </div>
                <div className="fgroup full">
                  <label>Detailed Directives / Deliverables *</label>
                  <textarea className="fc" required placeholder="Specify deliverables, documentation required for verification..." onChange={(e) => handleChange('details', e.target.value)}></textarea>
                </div>
              </div>
            </div>
            <div className="mfoot">
              <button className="tbtn" type="button" onClick={onClose}>Cancel</button>
              <button className="tbtn pri" type="submit"><i className="fa-solid fa-paper-plane"></i> Issue Task</button>
            </div>
          </form>
        )}

        {/* ==================== 6. ESCALATE TO MD (m-escalate) ==================== */}
        {activeModal === 'm-escalate' && (
          <form onSubmit={handleFormSubmit}>
            <div className="mhdr">
              <h3><i className="fa-solid fa-arrow-up-right-from-square" style={{ color: 'var(--danger)', marginRight: 8 }}></i> Escalate to Managing Director (L6)</h3>
              <button className="tbtn" type="button" onClick={onClose}><i className="fa-solid fa-times"></i></button>
            </div>
            <div className="mbody">
              <div className="al al-d" style={{ marginBottom: 14 }}>
                <i className="fa-solid fa-triangle-exclamation"></i>
                <div>Direct executive line to MD Director pursuant to ISM Code Section 4. Use for imminent detention risks, serious casualties, or budget authority {'>'} $50,000.</div>
              </div>
              <div className="fg">
                <div className="fgroup full">
                  <label>Escalation Subject *</label>
                  <input className="fc" required placeholder="e.g. Critical Class Condition / Unacceptable PSC Detention Risk" onChange={(e) => handleChange('subject', e.target.value)} />
                </div>
                <div className="fgroup">
                  <label>Vessel *</label>
                  <select className="fc" required onChange={(e) => handleChange('vessel', e.target.value)}>
                    <option value="All Fleet">All Fleet</option>
                    {FLEET_VESSELS.map((v) => <option key={v} value={v}>{v}</option>)}
                  </select>
                </div>
                <div className="fgroup">
                  <label>Severity Level *</label>
                  <select className="fc" onChange={(e) => handleChange('severity', e.target.value)}>
                    <option value="Critical">Critical — Immediate Board Escalation</option>
                    <option value="High" selected>High — Action within 24h</option>
                  </select>
                </div>
                <div className="fgroup full">
                  <label>Executive Summary &amp; Decision Required *</label>
                  <textarea className="fc" required placeholder="Outline the safety/financial risk and the specific executive decision required from the MD..." onChange={(e) => handleChange('details', e.target.value)}></textarea>
                </div>
              </div>
            </div>
            <div className="mfoot">
              <button className="tbtn" type="button" onClick={onClose}>Cancel</button>
              <button className="tbtn danger" type="submit"><i className="fa-solid fa-arrow-up-right-from-square"></i> Transmit to MD</button>
            </div>
          </form>
        )}

        {/* ==================== 7. SCHEDULE MANDATORY DRILL (f-drill-sched) ==================== */}
        {activeModal === 'f-drill-sched' && (
          <form onSubmit={handleFormSubmit}>
            <div className="mhdr">
              <h3><i className="fa-solid fa-clipboard-list" style={{ color: 'var(--brand)', marginRight: 8 }}></i> Schedule Mandatory Drill</h3>
              <button className="tbtn" type="button" onClick={onClose}><i className="fa-solid fa-times"></i></button>
            </div>
            <div className="mbody">
              <div className="fg">
                <div className="fgroup">
                  <label>Vessel *</label>
                  <select className="fc" required onChange={(e) => handleChange('vessel', e.target.value)}>
                    <option value="">— Select Vessel —</option>
                    {FLEET_VESSELS.map((v) => <option key={v} value={v}>{v}</option>)}
                  </select>
                </div>
                <div className="fgroup">
                  <label>Drill Type *</label>
                  <select className="fc" required onChange={(e) => handleChange('drillType', e.target.value)}>
                    <option value="Fire & Abandon Ship">Fire &amp; Abandon Ship (SOLAS III/19)</option>
                    <option value="Man Overboard (MOB)">Man Overboard (MOB)</option>
                    <option value="Enclosed Space Rescue">Enclosed Space Rescue (MSC.1/Circ.1401)</option>
                    <option value="Oil Spill Response (SOPEP)">Oil Spill Response (SOPEP)</option>
                    <option value="Security Drill (ISPS)">Security Drill (ISPS)</option>
                  </select>
                </div>
                <div className="fgroup">
                  <label>Target Date *</label>
                  <input className="fc" type="date" required onChange={(e) => handleChange('planDate', e.target.value)} />
                </div>
                <div className="fgroup">
                  <label>Frequency</label>
                  <select className="fc" onChange={(e) => handleChange('freq', e.target.value)}>
                    <option value="Monthly" selected>Monthly</option>
                    <option value="Bi-monthly">Bi-monthly</option>
                    <option value="Quarterly">Quarterly</option>
                  </select>
                </div>
                <div className="fgroup full">
                  <label>Scenario Description &amp; Exercise Objectives</label>
                  <textarea className="fc" placeholder="Describe drill scenario parameters..." onChange={(e) => handleChange('scenario', e.target.value)}></textarea>
                </div>
              </div>
            </div>
            <div className="mfoot">
              <button className="tbtn" type="button" onClick={onClose}>Cancel</button>
              <button className="tbtn pri" type="submit"><i className="fa-solid fa-calendar-check"></i> Transmit Drill Order</button>
            </div>
          </form>
        )}

        {/* ==================== 8. SMS CHANGE REQUEST (f-doc-cr) ==================== */}
        {activeModal === 'f-doc-cr' && (
          <form onSubmit={handleFormSubmit}>
            <div className="mhdr">
              <h3><i className="fa-solid fa-file-pen" style={{ color: 'var(--brand)', marginRight: 8 }}></i> Propose SMS Document Change</h3>
              <button className="tbtn" type="button" onClick={onClose}><i className="fa-solid fa-times"></i></button>
            </div>
            <div className="mbody">
              <div className="fg">
                <div className="fgroup">
                  <label>Document Code / Ref *</label>
                  <input className="fc" required placeholder="e.g. SMS-024" onChange={(e) => handleChange('docRef', e.target.value)} />
                </div>
                <div className="fgroup">
                  <label>Document Title *</label>
                  <input className="fc" required placeholder="e.g. Enclosed Space Entry Procedure" onChange={(e) => handleChange('docTitle', e.target.value)} />
                </div>
                <div className="fgroup full">
                  <label>Proposed Amendment / Revision *</label>
                  <textarea className="fc" required placeholder="Specify text changes or updated checklist steps..." onChange={(e) => handleChange('changes', e.target.value)}></textarea>
                </div>
                <div className="fgroup full">
                  <label>Operational Justification *</label>
                  <textarea className="fc" required placeholder="Reason for revision (e.g. lessons learned from near-miss NM-2026-088)..." onChange={(e) => handleChange('justification', e.target.value)}></textarea>
                </div>
              </div>
            </div>
            <div className="mfoot">
              <button className="tbtn" type="button" onClick={onClose}>Cancel</button>
              <button className="tbtn pri" type="submit"><i className="fa-solid fa-paper-plane"></i> Submit Change Proposal</button>
            </div>
          </form>
        )}

        {/* ==================== 9. GENERIC ACTION MODAL (f-act / act) ==================== */}
        {isAct && activeItem && (
          <form onSubmit={handleFormSubmit}>
            <div className="mhdr dpa-modal-mhdr">
              <h3 className="dpa-modal-mhdr-title">
                <span className="dpa-modal-mhdr-icon" aria-hidden="true">
                  <i className="fa-solid fa-bolt"></i>
                </span>
                <div className="dpa-approval-mhdr-text">
                  <span className="dpa-approval-ref-code">{activeItem.id}</span>
                  <span className="dpa-approval-type-pill">Action</span>
                </div>
              </h3>
              <button type="button" className="dpa-modal-close" onClick={onClose} aria-label="Close">
                <i className="fa-solid fa-xmark"></i>
              </button>
            </div>
            <div className="mbody">
              <div className="dpa-approval-clean-wrap">
                <div className="dpa-approval-hero">
                  <span className="dpa-approval-hero-label">Subject</span>
                  <h3 className="dpa-approval-hero-title">{activeItem.subject || activeItem.title}</h3>
                  <div style={{ fontSize: 12, color: 'var(--text2)', marginTop: 4 }}>
                    Vessel: <strong>{activeItem.vessel || 'All Fleet'}</strong> {activeItem.step ? `· Current Step: ${activeItem.step}` : ''}
                  </div>
                </div>

                <div className="fg" style={{ marginTop: 8 }}>
                  <div className="fgroup full">
                    <label>Decision / Action *</label>
                    <select className="fc" required onChange={(e) => handleChange('actionDecision', e.target.value)}>
                      <option value="Acknowledge">Acknowledge &amp; Endorse</option>
                      <option value="Approve">Approve &amp; Pass to Next Step</option>
                      <option value="Open Investigation">Open Formal Incident Investigation</option>
                      <option value="Raise NCR">Raise Non-Conformity (NCR)</option>
                      <option value="Return with Clarification">Return with Clarification (Needs Reason)</option>
                      <option value="Escalate to MD">Escalate to MD Director (Strategic Risk)</option>
                    </select>
                  </div>
                  <div className="fgroup full">
                    <label>DPA Instructions &amp; Remarks *</label>
                    <textarea
                      className="fc"
                      required
                      placeholder="Enter formal directives, required follow-up actions or reason for return..."
                      onChange={(e) => handleChange('remarks', e.target.value)}
                    ></textarea>
                  </div>
                </div>
              </div>
            </div>
            <div className="mfoot">
              <button className="tbtn" type="button" onClick={onClose}>Cancel</button>
              <button className="tbtn pri" type="submit"><i className="fa-solid fa-check"></i> Record DPA Action</button>
            </div>
          </form>
        )}

        {/* Fallback so no modal ever renders empty */}
        {!isDetails && !isAct && !['f-alloc', 'f-frl-req', 'f-claim', 'm-assign', 'm-escalate', 'f-drill-sched', 'f-doc-cr'].includes(activeModal) && (
          <>
            <div className="mhdr dpa-modal-mhdr">
              <h3 className="dpa-modal-mhdr-title">
                <span className="dpa-modal-mhdr-icon" aria-hidden="true">
                  <i className="fa-solid fa-circle-info"></i>
                </span>
                <div className="dpa-approval-mhdr-text">
                  <span className="dpa-approval-ref-code">{activeItem?.id || activeModal}</span>
                  <span className="dpa-approval-type-pill">Details</span>
                </div>
              </h3>
              <button type="button" className="dpa-modal-close" onClick={onClose} aria-label="Close">
                <i className="fa-solid fa-xmark"></i>
              </button>
            </div>
            <div className="mbody">
              <div className="dpa-approval-clean-wrap">
                <div className="dpa-approval-hero">
                  <span className="dpa-approval-hero-label">Subject / Title</span>
                  <h3 className="dpa-approval-hero-title">
                    {activeItem?.subject || activeItem?.title || activeItem?.details || 'Record Information'}
                  </h3>
                </div>
                {activeItem && (
                  <div className="dpa-approval-meta-table">
                    {Object.entries(activeItem).filter(([k]) => !['history', 'docs'].includes(k)).slice(0, 8).map(([k, v]) => (
                      <div className="dpa-meta-row" key={k}>
                        <div className="dpa-meta-col" style={{ gridColumn: '1 / -1' }}>
                          <span className="dpa-meta-label">{k}</span>
                          <span className="dpa-meta-value">{typeof v === 'object' ? JSON.stringify(v) : String(v)}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
            <div className="mfoot">
              <button className="tbtn" type="button" onClick={onClose}>Close</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default DpaActionModals;
