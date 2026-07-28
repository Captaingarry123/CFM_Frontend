import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import toast from 'react-hot-toast';

// ────────────────────────────────────────────────
// STATIC DATA
// ────────────────────────────────────────────────
export const VESSELS = [
  { name: 'MV Pacific Dawn', type: 'Bulk Carrier', flag: 'Panama', imo: '9876543', dwt: '82,000', built: '2018' },
  { name: 'MV Atlantic Star', type: 'Container', flag: 'Liberia', imo: '9876544', dwt: '65,000', built: '2020' },
  { name: 'MT Horizon Blue', type: 'Tanker', flag: 'Marshall Is.', imo: '9876545', dwt: '115,000', built: '2016' },
  { name: 'MV Nordic Breeze', type: 'Bulk Carrier', flag: 'Panama', imo: '9876546', dwt: '78,000', built: '2015' },
  { name: 'MV Eastern Fortune', type: 'Container', flag: 'Singapore', imo: '9876547', dwt: '58,000', built: '2021' },
  { name: 'MT Gulf Voyager', type: 'Chemical', flag: 'Bahamas', imo: '9876548', dwt: '45,000', built: '2019' },
];

// ────────────────────────────────────────────────
// HELPERS
// ────────────────────────────────────────────────
export const St = ({ cls, children }) => (
  <span className={`st ${cls}`}><span className="st-d" />{children}</span>
);
export const ChartPh = ({ label, h }) => (
  <div className="chart-ph" style={h ? { height: h } : {}}>{label}</div>
);
export const FilterBar = ({ children }) => <div className="filter-bar">{children}</div>;
export const VesselSelect = () => (
  <select>
    <option>All Vessels</option>
    {VESSELS.map((v) => <option key={v.name}>{v.name}</option>)}
  </select>
);

export const ViewBanner = ({ name }) => (
  <div className="view-banner">VIEW ONLY — You have read-only access to {name}. Contact Operations Manager for changes.</div>
);
export const ApproveBanner = ({ name }) => (
  <div className="approve-banner">APPROVE ACCESS — You can view and approve/reject items in {name}. Limited create capability.</div>
);

export const ComingSoon = ({ tab }) => (
  <div className="card">
    <p style={{ color: 'var(--txt-m)', padding: 40, textAlign: 'center' }}>
      Content for <strong>{tab}</strong> tab
    </p>
  </div>
);

export const validateForm = (formId) => {
  const form = document.getElementById(formId);
  if (!form) {
    toast.success('Form submitted successfully! Record saved to DexCentral.');
    return true;
  }
  let valid = true;
  let firstInvalid = null;
  form.querySelectorAll('[required]').forEach((el) => {
    const fg = el.closest('.fg');
    if (!el.value || !String(el.value).trim()) {
      valid = false;
      if (fg) fg.classList.add('error');
      if (!firstInvalid) firstInvalid = el;
    } else if (fg) {
      fg.classList.remove('error');
    }
  });
  if (!valid) {
    firstInvalid?.focus?.();
    firstInvalid?.scrollIntoView?.({ behavior: 'smooth', block: 'center' });
    return false;
  }
  toast.success('Form submitted successfully! Record saved to DexCentral.');
  return true;
};

// ────────────────────────────────────────────────
// REVIEW PANEL (Tech Director authority)
// ────────────────────────────────────────────────
export const ReviewPanel = ({
  ref_,
  title,
  reportedBy,
  level,
  canClose = true,
  escalateTo = 'MD (Managing Director)',
  type = 'general',
  notes = [],
  buttonLabel = 'Review & Action',
}) => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <>
      <button type="button" className="btn-review" onClick={() => setOpen(true)}>{buttonLabel}</button>
      {open && createPortal(
        <div className="rv-modal-overlay" role="presentation" onClick={() => setOpen(false)}>
          <div
            className="rv-panel rv-modal"
            role="dialog"
            aria-modal="true"
            aria-label={`Review ${ref_}`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="rv-modal-head">
              <h4>Review: {ref_} — {title}</h4>
              <button type="button" className="rv-modal-close" onClick={() => setOpen(false)} aria-label="Close">×</button>
            </div>
            <div className="rv-flow">
              <span className="rv-step rv-step-active">1. Review</span>
              <span className="rv-arrow">→</span>
              <span className="rv-step rv-step-next">2. Add Note</span>
              <span className="rv-arrow">→</span>
              <span className="rv-step rv-step-next">3. {canClose ? 'Close / Instruct / Escalate' : 'Recommend / Escalate'}</span>
            </div>
            <div className="rv-info-box">
              <strong>Reported by:</strong> {reportedBy} ({level}) • <strong>Your authority:</strong>{' '}
              {canClose ? 'Can close within TD frame' : `Requires escalation to ${escalateTo}`}
            </div>
            {notes.length > 0 && (
              <div className="rv-history">
                <div className="rv-history-title">Previous Notes &amp; Actions</div>
                {notes.map((n, i) => (
                  <div className="rv-history-item" key={i}><strong>{n.by}</strong> ({n.date}): {n.text}</div>
                ))}
              </div>
            )}
            <div className="rv-note-label">TD Review Note (Required) *</div>
            <textarea className="rv-note" placeholder="Enter your review observations, instructions, or decision rationale..." />
            <div className="rv-note-label">Action Decision</div>
            <select className="rv-select">
              <option value="">Select action...</option>
              {canClose && (
                <>
                  <option value="close">Close — Issue resolved, within TD authority</option>
                  <option value="instruct-supt">Instruct Tech Superintendent — Send back with instructions</option>
                  <option value="instruct-officer">Instruct Tech Officer — Assign task</option>
                  <option value="instruct-vessel">Instruct Chief Engineer (Vessel) — Direct vessel action</option>
                </>
              )}
              <option value="escalate-md">Escalate to MD — Outside TD authority / Budget threshold exceeded</option>
              <option value="escalate-md-safety">Escalate to MD — Safety-critical / Detention risk</option>
              {type === 'ncr' && <option value="escalate-dpa">Escalate to DPA — Regulatory compliance issue</option>}
              {type === 'capex' && <option value="recommend-board">Recommend to MD + Board — CAPEX approval required</option>}
              <option value="hold">Put on Hold — Awaiting information / Awaiting spares</option>
              <option value="return">Return to Submitter — Insufficient information, resubmit</option>
            </select>
            <div className="rv-note-label" style={{ marginTop: 6 }}>Assign Follow-up To (if applicable)</div>
            <select className="rv-select">
              <option value="">No follow-up assignment</option>
              <option>Tech Supt. Ramirez (L3) — MV Pacific Dawn group</option>
              <option>Tech Supt. Lee (L3) — MV Nordic Breeze group</option>
              <option>Tech Supt. Chen (L3) — MT Horizon Blue group</option>
              <option>Tech Officer Park (L4)</option>
              <option>Tech Officer Jin (L4)</option>
              <option>C/E Santos — MV Pacific Dawn (Vessel)</option>
              <option>C/E Kim — MV Nordic Breeze (Vessel)</option>
              <option>Ops Manager Maria Santos (L2)</option>
              <option>Port Captain (L2)</option>
            </select>
            <div className="rv-actions">
              <button type="button" className="rv-btn rv-save" onClick={() => { toast.success('Note saved. Action recorded in audit trail.'); setOpen(false); }}>Save Note &amp; Execute Action</button>
              {canClose && <button type="button" className="rv-btn rv-close" onClick={() => { toast.success('Item closed with TD note. Notification sent to submitter.'); setOpen(false); }}>Close with Note</button>}
              <button type="button" className="rv-btn rv-esc" onClick={() => { toast.success(`Escalated to ${escalateTo} with your note attached.`); setOpen(false); }}>Escalate to {escalateTo} with Note</button>
              {canClose && <button type="button" className="rv-btn rv-instruct" onClick={() => { toast.success('Instructions sent to assigned person with your note.'); setOpen(false); }}>Send Instructions</button>}
              <button type="button" className="rv-btn rv-cancel" onClick={() => setOpen(false)}>Cancel</button>
            </div>
          </div>
        </div>,
        document.body
      )}
    </>
  );
};

const ApprovalRow = ({ refCode, desc, meta, from, authority, recommend }) => (
  <div className="td-approval-row">
    <div className="td-approval-row__body">
      <div className="td-approval-row__title">{refCode} — {desc}</div>
      <div className="td-approval-row__meta">{meta}</div>
      <div className="td-approval-row__from">{from}</div>
      <div className="td-approval-row__esc">{authority}</div>
    </div>
    <div className="td-approval-row__actions">
      <button type="button" className="btn-approve-sm">{recommend ? 'Recommend' : 'Approve'}</button>
      <button type="button" className="btn-reject-sm">Reject</button>
    </div>
  </div>
);

const BunkerRobTab = () => {
  const [rows] = useState(() =>
    VESSELS.map((v, i) => ({
      name: v.name,
      vlsfo: (200 + ((i * 137) % 800)).toFixed(0),
      hsfo: ((i * 53) % 200).toFixed(0),
      mgo: (50 + ((i * 71) % 150)).toFixed(0),
      last: `2026-05-${String(10 + ((i * 3) % 20)).padStart(2, '0')}`,
      days: 10 + ((i * 7) % 30),
    }))
  );

  return (
    <div className="tbl-w">
      <table>
        <thead>
          <tr>
            <th>Vessel</th>
            <th>VLSFO (MT)</th>
            <th>HSFO (MT)</th>
            <th>MGO (MT)</th>
            <th>Last Bunkered</th>
            <th>Days Remaining</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.name}>
              <td><strong>{r.name}</strong></td>
              <td>{r.vlsfo}</td>
              <td>{r.hsfo}</td>
              <td>{r.mgo}</td>
              <td>{r.last}</td>
              <td>{r.days}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

// ────────────────────────────────────────────────
// CONTENT MAP
// ────────────────────────────────────────────────
export const CONTENT_MAP = {
  'td-portal': {
    'Fleet Technical Overview': () => (
      <>
        <div className="kpi-g">
          <div className="kpi"><div className="kl">Fleet Size</div><div className="kv">24</div><div className="kc kc-up">+2 vessels this quarter</div></div>
          <div className="kpi"><div className="kl">Overdue PMS Jobs</div><div className="kv" style={{ color: 'var(--err)' }}>37</div><div className="kc kc-dn">+8 from last month</div></div>
          <div className="kpi"><div className="kl">Active Defects</div><div className="kv">52</div><div className="kc kc-n">12 critical, 40 non-critical</div></div>
          <div className="kpi"><div className="kl">PMS Compliance</div><div className="kv" style={{ color: 'var(--ok)' }}>94.2%</div><div className="kc kc-up">+1.8% from Q1</div></div>
        </div>
        <div className="kpi-g">
          <div className="kpi"><div className="kl">OPEX YTD</div><div className="kv">$4.2M</div><div className="kc kc-up">92% of budget</div></div>
          <div className="kpi"><div className="kl">CAPEX Committed</div><div className="kv">$8.7M</div><div className="kc kc-n">3 dry docks scheduled</div></div>
          <div className="kpi"><div className="kl">Upcoming Surveys</div><div className="kv">8</div><div className="kc kc-n">Next 90 days</div></div>
          <div className="kpi"><div className="kl">Open NCRs</div><div className="kv" style={{ color: 'var(--err)' }}>6</div><div className="kc kc-dn">2 overdue close-out</div></div>
        </div>
        <div className="g64">
          <div className="card">
            <div className="card-h"><h3>Fleet Technical Status</h3><span className="va">View All →</span></div>
            <div className="tbl-w">
              <table>
                <thead>
                  <tr><th>Vessel</th><th>Type</th><th>PMS Due</th><th>Defects</th><th>CII</th><th>Status</th></tr>
                </thead>
                <tbody>
                  <tr><td><strong>MV Pacific Dawn</strong></td><td>Bulk Carrier</td><td>12</td><td><span style={{ color: 'var(--err)', fontWeight: 600 }}>4 critical</span></td><td><St cls="st-ok">A</St></td><td><St cls="st-ok">Trading</St></td></tr>
                  <tr><td><strong>MV Atlantic Star</strong></td><td>Container</td><td>8</td><td>2 non-critical</td><td><St cls="st-warn">C</St></td><td><St cls="st-ok">Trading</St></td></tr>
                  <tr><td><strong>MT Horizon Blue</strong></td><td>Tanker</td><td>3</td><td>1 critical</td><td><St cls="st-ok">B</St></td><td><St cls="st-info">Dry Dock</St></td></tr>
                  <tr><td><strong>MV Nordic Breeze</strong></td><td>Bulk Carrier</td><td>15</td><td><span style={{ color: 'var(--err)', fontWeight: 600 }}>3 critical</span></td><td><St cls="st-err">D</St></td><td><St cls="st-warn">Anchored</St></td></tr>
                  <tr><td><strong>MV Eastern Fortune</strong></td><td>Container</td><td>5</td><td>0</td><td><St cls="st-ok">A</St></td><td><St cls="st-ok">Trading</St></td></tr>
                  <tr><td><strong>MT Gulf Voyager</strong></td><td>Chemical</td><td>9</td><td>2 non-critical</td><td><St cls="st-ok">B</St></td><td><St cls="st-ok">Trading</St></td></tr>
                </tbody>
              </table>
            </div>
          </div>
          <div className="card">
            <div className="card-h"><h3>Pending Approvals</h3><span className="va">12 Pending →</span></div>
            <ApprovalRow
              refCode="PR-2026-0847"
              desc="ME Cylinder Liner"
              meta="MV Pacific Dawn • $28,500"
              from="Submitted by: Tech Supt. Ramirez (Level 3)"
              authority="Within TD authority"
            />
            <ApprovalRow
              refCode="CAPEX-0034"
              desc="Ballast Water System"
              meta="MT Horizon Blue • $420,000"
              from="Submitted by: Tech Supt. Chen (Level 3)"
              authority="Requires MD Approval (CAPEX >$100K)"
              recommend
            />
          </div>
        </div>
        <div className="g2">
          <div className="card"><div className="card-h"><h3>PMS Compliance Trend (12M)</h3></div><ChartPh label="Line chart — Monthly PMS compliance % by vessel group" /></div>
          <div className="card"><div className="card-h"><h3>OPEX vs Budget (Monthly)</h3></div><ChartPh label="Bar chart — Actual OPEX vs Budget per month" /></div>
        </div>
      </>
    ),
    'CAPEX Dashboard': () => (
      <>
        <div className="kpi-g">
          <div className="kpi"><div className="kl">Total CAPEX Budget</div><div className="kv">$12.4M</div><div className="kc kc-n">FY 2026</div></div>
          <div className="kpi"><div className="kl">Committed</div><div className="kv">$8.7M</div><div className="kc kc-n">70% utilized</div></div>
          <div className="kpi"><div className="kl">Spent YTD</div><div className="kv">$5.1M</div><div className="kc kc-up">On track</div></div>
          <div className="kpi"><div className="kl">Remaining</div><div className="kv">$3.7M</div><div className="kc kc-n">Available for allocation</div></div>
        </div>
        <div className="card">
          <div className="card-h"><h3>CAPEX Projects</h3><button type="button" className="btn btn-p btn-sm">+ New Project</button></div>
          <div className="tbl-w">
            <table>
              <thead>
                <tr><th>Project</th><th>Vessel</th><th>Budget</th><th>Spent</th><th>Progress</th><th>Status</th></tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>BWTS Installation</strong></td><td>MT Horizon Blue</td><td>$420,000</td><td>$180,000</td>
                  <td><div className="prog" style={{ width: 100 }}><div className="prog-f" style={{ width: '43%', background: 'var(--acc)' }} /></div></td>
                  <td><St cls="st-info">In Progress</St></td>
                </tr>
                <tr>
                  <td><strong>ME Overhaul</strong></td><td>MV Nordic Breeze</td><td>$650,000</td><td>$0</td>
                  <td><div className="prog" style={{ width: 100 }}><div className="prog-f" style={{ width: '0%', background: 'var(--acc)' }} /></div></td>
                  <td><St cls="st-warn">Pending Approval</St></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <div className="card"><div className="card-h"><h3>CAPEX Allocation by Category</h3></div><ChartPh label="Pie chart — Dry Dock, Machinery, Environmental, Safety" /></div>
      </>
    ),
    'Class Calendar': () => (
      <>
        <FilterBar>
          <input type="text" placeholder="Search surveys..." />
          <VesselSelect />
          <select>
            <option>All Survey Types</option>
            <option>Annual</option>
            <option>Intermediate</option>
            <option>Special</option>
          </select>
          <select>
            <option>Next 30 Days</option>
            <option>Next 90 Days</option>
          </select>
        </FilterBar>
        <div className="card">
          <div className="card-h"><h3>Upcoming Surveys &amp; Class Events</h3></div>
          <div className="cal-item">
            <div className="cal-dt"><span className="cm">Jun</span><span className="cd">18</span></div>
            <div className="cal-info" style={{ flex: 1 }}>
              <div className="ct">Annual Survey — MV Pacific Dawn</div>
              <div className="cs">DNV GL — Hull &amp; Machinery — Singapore</div>
            </div>
            <St cls="st-ok">Confirmed</St>
          </div>
          <div className="cal-item">
            <div className="cal-dt"><span className="cm">Jul</span><span className="cd">05</span></div>
            <div className="cal-info" style={{ flex: 1 }}>
              <div className="ct">Intermediate Survey — MT Gulf Voyager</div>
              <div className="cs">Lloyd&apos;s Register — Bottom Survey — Dubai</div>
            </div>
            <St cls="st-warn">Pending</St>
          </div>
        </div>
      </>
    ),
    'KPI Reports': () => (
      <>
        <FilterBar>
          <VesselSelect />
          <select>
            <option>Q2 2026</option>
            <option>Q1 2026</option>
          </select>
          <button type="button" className="btn btn-o btn-sm">Export PDF</button>
          <button type="button" className="btn btn-o btn-sm">Export Excel</button>
        </FilterBar>
        <div className="kpi-g">
          <div className="kpi"><div className="kl">Avg PMS Compliance</div><div className="kv">94.2%</div><div className="kc kc-up">Target: 95%</div></div>
          <div className="kpi"><div className="kl">Avg Defect Closure Days</div><div className="kv">12.4</div><div className="kc kc-up">Target: &lt;14 days</div></div>
          <div className="kpi"><div className="kl">OPEX per Vessel/Day</div><div className="kv">$5,840</div><div className="kc kc-dn">Budget: $5,500</div></div>
          <div className="kpi"><div className="kl">PSC Detention Rate</div><div className="kv" style={{ color: 'var(--ok)' }}>0%</div><div className="kc kc-up">Zero detentions YTD</div></div>
        </div>
        <div className="g2">
          <div className="card"><div className="card-h"><h3>PMS Compliance by Vessel</h3></div><ChartPh label="Horizontal bar chart — compliance % per vessel" /></div>
          <div className="card"><div className="card-h"><h3>Defect Trends (12M)</h3></div><ChartPh label="Stacked area chart — Critical vs Non-critical defects" /></div>
        </div>
      </>
    ),
    'Escalation Matrix': () => (
      <div className="card">
        <div className="card-h"><h3>Operations &amp; Technical Wing — Escalation Hierarchy</h3></div>
        <div style={{ background: 'var(--bg)', borderRadius: 8, padding: 20, marginBottom: 16, textAlign: 'center' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0 }}>
            <div style={{ background: 'var(--acc)', color: '#fff', padding: '12px 24px', borderRadius: 8, fontWeight: 700, fontSize: 14 }}>
              Managing Director (MD)<br />
              <span style={{ fontSize: 10, fontWeight: 400 }}>Final authority — CAPEX &gt;$500K — Board-level decisions</span>
            </div>
            <div style={{ width: 2, height: 24, background: 'var(--bdr)' }} />
            <div style={{ fontSize: 10, color: 'var(--err)', fontWeight: 600 }}>
              TD escalates UP to MD when: Budget &gt;$50K, CAPEX approvals, Fleet-critical safety, Class society disputes
            </div>
            <div style={{ width: 2, height: 24, background: 'var(--bdr)' }} />
            <div style={{ background: 'var(--ok)', color: '#fff', padding: '12px 24px', borderRadius: 8, fontWeight: 700, fontSize: 14 }}>
              TECHNICAL DIRECTOR (Level 1) — YOU<br />
              <span style={{ fontSize: 10, fontWeight: 400 }}>Highest technical authority — CAPEX — Class decisions — Admin</span>
            </div>
          </div>
        </div>
      </div>
    ),
  },

  'ce-portal': {
    'Engine Room PMS': () => (
      <div className="tbl-w">
        <table>
          <thead>
            <tr><th>Job Code</th><th>Component</th><th>Vessel</th><th>Interval</th><th>Last Done</th><th>Next Due</th><th>Status</th></tr>
          </thead>
          <tbody>
            <tr><td>PMS-ME-001</td><td>Main Engine Cylinder Liner Inspection</td><td>MV Pacific Dawn</td><td>6,000 hrs</td><td>2026-01-15</td><td>2026-07-15</td><td><St cls="st-warn">Due Soon</St></td></tr>
            <tr><td>PMS-AE-003</td><td>Aux Engine #2 Overhaul</td><td>MV Nordic Breeze</td><td>12,000 hrs</td><td>2025-06-10</td><td>2026-06-10</td><td><St cls="st-err">Overdue</St></td></tr>
          </tbody>
        </table>
      </div>
    ),
    'Lube Oil Records': () => (
      <div className="tbl-w">
        <table>
          <thead>
            <tr><th>Vessel</th><th>Oil Type</th><th>ROB (Ltrs)</th><th>Consumption/Day</th><th>Last Sample</th><th>TBN</th><th>Status</th></tr>
          </thead>
          <tbody>
            <tr><td>MV Pacific Dawn</td><td>ME Cylinder Oil (BN70)</td><td>8,500</td><td>42</td><td>2026-05-28</td><td>42.5</td><td><St cls="st-ok">Normal</St></td></tr>
          </tbody>
        </table>
      </div>
    ),
    'Bunker ROB': () => <BunkerRobTab />,
    'Machinery Defects': () => (
      <div className="tbl-w">
        <table>
          <thead>
            <tr><th>Defect #</th><th>Vessel</th><th>Equipment</th><th>Description</th><th>Severity</th><th>Reported</th><th>Status</th></tr>
          </thead>
          <tbody>
            <tr>
              <td>DEF-2026-089</td><td>MV Pacific Dawn</td><td>ME Exh Valve #3</td>
              <td>Excessive blow-by detected during inspection</td>
              <td><St cls="st-err">Critical</St></td><td>2026-05-28</td><td>Awaiting Spares</td>
            </tr>
          </tbody>
        </table>
      </div>
    ),
  },
};
