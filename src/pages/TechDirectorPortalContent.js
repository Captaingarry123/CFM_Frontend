import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import toast from 'react-hot-toast';
import { CONTENT_MAP as TS_CONTENT_MAP } from './TechSuperintendentPortalContent';

// â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
// STATIC DATA
// â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
export const VESSELS = [
  { name: 'MV Pacific Dawn', type: 'Bulk Carrier', flag: 'Panama', imo: '9876543', dwt: '82,000', built: '2018' },
  { name: 'MV Atlantic Star', type: 'Container', flag: 'Liberia', imo: '9876544', dwt: '65,000', built: '2020' },
  { name: 'MT Horizon Blue', type: 'Tanker', flag: 'Marshall Is.', imo: '9876545', dwt: '115,000', built: '2016' },
  { name: 'MV Nordic Breeze', type: 'Bulk Carrier', flag: 'Panama', imo: '9876546', dwt: '78,000', built: '2015' },
  { name: 'MV Eastern Fortune', type: 'Container', flag: 'Singapore', imo: '9876547', dwt: '58,000', built: '2021' },
  { name: 'MT Gulf Voyager', type: 'Chemical', flag: 'Bahamas', imo: '9876548', dwt: '45,000', built: '2019' },
];

// â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
// HELPERS
// â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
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
  <div className="view-banner">VIEW ONLY â€” You have read-only access to {name}. Contact Operations Manager for changes.</div>
);
export const ApproveBanner = ({ name }) => (
  <div className="approve-banner">APPROVE ACCESS â€” You can view and approve/reject items in {name}. Limited create capability.</div>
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
    const isFile = el.type === 'file';
    const empty = isFile
      ? !(el.files && el.files.length > 0)
      : !el.value || !String(el.value).trim();
    if (empty) {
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

// â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
// REVIEW PANEL (Tech Director authority)
// â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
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
              <span className="rv-step rv-step-next">2. {canClose ? 'Decide & Act' : 'Recommend / Escalate'}</span>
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
            <textarea id={`rv-note-${ref_}`} className="rv-note" required placeholder="Enter your review observations, instructions, or decision rationale..." />
            <div className="rv-note-label">Action Decision *</div>
            <select id={`rv-action-${ref_}`} className="rv-select" required defaultValue="">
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
            <select id={`rv-assign-${ref_}`} className="rv-select" defaultValue="">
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
            <div className="rv-note-label" style={{ marginTop: 6 }}>Supporting Evidence (optional)</div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 8 }}>
              <label className="btn btn-o btn-sm" style={{ cursor: 'pointer' }}>
                Upload Photos<input type="file" accept="image/*" multiple hidden />
              </label>
              <label className="btn btn-o btn-sm" style={{ cursor: 'pointer' }}>
                Upload Documents<input type="file" accept=".pdf,.doc,.docx,.xls,.xlsx" multiple hidden />
              </label>
            </div>
            <div className="rv-actions">
              <button
                type="button"
                className="rv-btn rv-save rv-btn-primary"
                onClick={() => {
                  const note = document.getElementById(`rv-note-${ref_}`);
                  const action = document.getElementById(`rv-action-${ref_}`);
                  if (!note?.value?.trim() || !action?.value) {
                    toast.error('Review note and action decision are required.');
                    (note?.value?.trim() ? action : note)?.focus?.();
                    return;
                  }
                  toast.success('Note saved. Action recorded in audit trail.');
                  setOpen(false);
                }}
              >
                Save Note &amp; Execute Action
              </button>
              <div className="rv-actions-row">
                {canClose && (
                  <button
                    type="button"
                    className="rv-btn rv-close"
                    onClick={() => {
                      const note = document.getElementById(`rv-note-${ref_}`);
                      if (!note?.value?.trim()) {
                        toast.error('Review note is required to close.');
                        note?.focus?.();
                        return;
                      }
                      toast.success('Item closed with TD note. Notification sent to submitter.');
                      setOpen(false);
                    }}
                  >
                    Close with Note
                  </button>
                )}
                {canClose && (
                  <button
                    type="button"
                    className="rv-btn rv-instruct"
                    onClick={() => {
                      const note = document.getElementById(`rv-note-${ref_}`);
                      const assign = document.getElementById(`rv-assign-${ref_}`);
                      if (!note?.value?.trim() || !assign?.value) {
                        toast.error('Note and follow-up assignee are required.');
                        return;
                      }
                      toast.success('Instructions sent to assigned person with your note.');
                      setOpen(false);
                    }}
                  >
                    Send Instructions
                  </button>
                )}
                <button
                  type="button"
                  className="rv-btn rv-esc"
                  onClick={() => {
                    const note = document.getElementById(`rv-note-${ref_}`);
                    if (!note?.value?.trim()) {
                      toast.error('Review note is required to escalate.');
                      note?.focus?.();
                      return;
                    }
                    toast.success(`Escalated to ${escalateTo} with your note attached.`);
                    setOpen(false);
                  }}
                >
                  Escalate to MD
                </button>
                <button type="button" className="rv-btn rv-cancel" onClick={() => setOpen(false)}>Cancel</button>
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}
    </>
  );
};

const ApprovalRow = ({ refCode, desc, meta, from, authority, recommend, escalate }) => (
  <div className="td-approval-row">
    <div className="td-approval-row__body">
      <div className="td-approval-row__title">{refCode} â€” {desc}</div>
      <div className="td-approval-row__meta">{meta}</div>
      <div className="td-approval-row__from">{from}</div>
      <div className="td-approval-row__esc">{authority}</div>
    </div>
    <div className="td-approval-row__actions">
      <button type="button" className="btn-approve-sm">{recommend ? 'Recommend' : 'Approve'}</button>
      <button type="button" className="btn-reject-sm">Reject</button>
      {escalate && (
        <button type="button" className="btn-reject-sm" style={{ background: 'var(--warn-bg)', color: 'var(--warn)' }}>
          Escalate to MD
        </button>
      )}
    </div>
  </div>
);

const KPI_SUMMARY_ROWS = [
  { name: 'MV Pacific Dawn', pms: '96.1%', defects: 4, closure: '9.2 days', opex: '$5,120', cii: 'A', psc: 0 },
  { name: 'MV Atlantic Star', pms: '93.4%', defects: 2, closure: '11.8 days', opex: '$5,640', cii: 'C', psc: 1 },
  { name: 'MT Horizon Blue', pms: '97.2%', defects: 1, closure: '8.1 days', opex: '$6,210', cii: 'B', psc: 0 },
  { name: 'MV Nordic Breeze', pms: '88.5%', defects: 9, closure: '16.4 days', opex: '$6,890', cii: 'D', psc: 2 },
  { name: 'MV Eastern Fortune', pms: '95.8%', defects: 0, closure: '7.5 days', opex: '$5,040', cii: 'A', psc: 0 },
  { name: 'MT Gulf Voyager', pms: '94.0%', defects: 2, closure: '12.0 days', opex: '$5,780', cii: 'B', psc: 1 },
];

const CLASS_EVENTS = [
  { m: 'Jun', d: '18', t: 'Annual Survey â€” MV Pacific Dawn', s: 'DNV GL â€¢ Hull & Machinery â€¢ Singapore', st: 'Confirmed', sc: 'st-ok' },
  { m: 'Jul', d: '05', t: 'Intermediate Survey â€” MT Gulf Voyager', s: "Lloyd's Register â€¢ Bottom Survey â€¢ Dubai", st: 'Pending', sc: 'st-warn' },
  { m: 'Jul', d: '22', t: 'SIRE Inspection â€” MT Horizon Blue', s: 'OCIMF â€¢ Vetting â€¢ Rotterdam', st: 'Scheduled', sc: 'st-info' },
  { m: 'Aug', d: '10', t: 'Special Survey + Dry Dock â€” MV Atlantic Star', s: 'Keppel FELS â€¢ BWTS Install â€¢ Singapore', st: 'Booked', sc: 'st-info' },
  { m: 'Sep', d: '03', t: 'ISM Audit â€” MV Nordic Breeze', s: 'Flag State â€¢ Marshall Islands â€¢ Annual', st: 'Pending', sc: 'st-warn' },
  { m: 'Oct', d: '15', t: 'Annual Survey â€” MV Eastern Fortune', s: 'ABS â€¢ Machinery â€¢ Busan', st: 'Planned', sc: 'st-warn' },
  { m: 'Nov', d: '20', t: 'CAS Inspection â€” MT Horizon Blue', s: 'Flag State â€¢ Condition Assessment â€¢ Fujairah', st: 'Planned', sc: 'st-warn' },
];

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

// â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
// CONTENT MAP â€” TD-specific screens override shared TS modules
// â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
export const CONTENT_MAP = {
  ...TS_CONTENT_MAP,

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
            <div className="card-h"><h3>Fleet Technical Status</h3><span className="va">View All â†’</span></div>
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
            <div className="card-h"><h3>Pending Approvals</h3><span className="va">12 Pending â†’</span></div>
            <ApprovalRow refCode="PR-2026-0847" desc="ME Cylinder Liner" meta="MV Pacific Dawn â€¢ $28,500" from="Submitted by: Tech Supt. Ramirez (Level 3)" authority="Escalate to: MD (if >$50K)" escalate />
            <ApprovalRow refCode="CAPEX-0034" desc="Ballast Water System" meta="MT Horizon Blue â€¢ $420,000" from="Submitted by: Tech Supt. Chen (Level 3)" authority="Requires MD Approval (CAPEX >$100K)" recommend escalate />
            <ApprovalRow refCode="RO-2026-0122" desc="Aux Engine Overhaul" meta="MV Nordic Breeze â€¢ $65,000" from="Submitted by: Tech Supt. Lee (Level 3)" authority="Escalate to: MD (if >$50K)" escalate />
            <ApprovalRow refCode="PO-2026-1205" desc="Lube Oil Supply" meta="Fleet-wide â€¢ $18,200" from="Submitted by: Tech Officer Park (Level 4)" authority="Within TD authority" />
          </div>
        </div>
        <div className="g2">
          <div className="card"><div className="card-h"><h3>PMS Compliance Trend (12M)</h3></div><ChartPh label="Line chart â€” Monthly PMS compliance % by vessel group" /></div>
          <div className="card"><div className="card-h"><h3>OPEX vs Budget (Monthly)</h3></div><ChartPh label="Bar chart â€” Actual OPEX vs Budget per month" /></div>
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
                <tr>
                  <td><strong>Hull Coating Upgrade</strong></td><td>MV Atlantic Star</td><td>$380,000</td><td>$95,000</td>
                  <td><div className="prog" style={{ width: 100 }}><div className="prog-f" style={{ width: '25%', background: 'var(--acc)' }} /></div></td>
                  <td><St cls="st-info">In Progress</St></td>
                </tr>
                <tr>
                  <td><strong>Scrubber Retrofit</strong></td><td>MV Eastern Fortune</td><td>$1,200,000</td><td>$1,200,000</td>
                  <td><div className="prog" style={{ width: 100 }}><div className="prog-f" style={{ width: '100%', background: 'var(--ok)' }} /></div></td>
                  <td><St cls="st-ok">Completed</St></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <div className="card"><div className="card-h"><h3>CAPEX Allocation by Category</h3></div><ChartPh label="Pie chart â€” Dry Dock, Machinery, Environmental, Safety" /></div>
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
            <option>Bottom</option>
            <option>Vetting</option>
          </select>
          <select>
            <option>Next 30 Days</option>
            <option>Next 90 Days</option>
            <option>Next 6 Months</option>
            <option>Next 12 Months</option>
          </select>
        </FilterBar>
        <div className="card">
          <div className="card-h"><h3>Upcoming Surveys &amp; Class Events</h3></div>
          {CLASS_EVENTS.map((c) => (
            <div className="cal-item" key={`${c.m}-${c.d}-${c.t}`}>
              <div className="cal-dt"><span className="cm">{c.m}</span><span className="cd">{c.d}</span></div>
              <div className="cal-info" style={{ flex: 1 }}>
                <div className="ct">{c.t}</div>
                <div className="cs">{c.s}</div>
              </div>
              <St cls={c.sc}>{c.st}</St>
            </div>
          ))}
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
            <option>Q4 2025</option>
            <option>FY 2025</option>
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
          <div className="card"><div className="card-h"><h3>PMS Compliance by Vessel</h3></div><ChartPh label="Horizontal bar chart â€” compliance % per vessel" /></div>
          <div className="card"><div className="card-h"><h3>Defect Trends (12M)</h3></div><ChartPh label="Stacked area chart â€” Critical vs Non-critical defects" /></div>
        </div>
        <div className="card">
          <div className="card-h"><h3>KPI Summary Table</h3></div>
          <div className="tbl-w">
            <table>
              <thead>
                <tr><th>Vessel</th><th>PMS %</th><th>Defects Open</th><th>Avg Closure</th><th>OPEX/Day</th><th>CII</th><th>PSC Deficiencies</th></tr>
              </thead>
              <tbody>
                {KPI_SUMMARY_ROWS.map((r) => (
                  <tr key={r.name}>
                    <td><strong>{r.name}</strong></td>
                    <td>{r.pms}</td>
                    <td>{r.defects}</td>
                    <td>{r.closure}</td>
                    <td>{r.opex}</td>
                    <td>{r.cii}</td>
                    <td>{r.psc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </>
    ),
  },

  'ce-portal': {
    'Engine Room PMS': () => (
      <>
        <ViewBanner name="Chief Engineer Portal" />
        <div className="tbl-w">
          <table>
            <thead>
              <tr><th>Job Code</th><th>Component</th><th>Vessel</th><th>Interval</th><th>Last Done</th><th>Next Due</th><th>Status</th></tr>
            </thead>
            <tbody>
              <tr><td>PMS-ME-001</td><td>Main Engine Cylinder Liner Inspection</td><td>MV Pacific Dawn</td><td>6,000 hrs</td><td>2026-01-15</td><td>2026-07-15</td><td><St cls="st-warn">Due Soon</St></td></tr>
              <tr><td>PMS-AE-003</td><td>Aux Engine #2 Overhaul</td><td>MV Nordic Breeze</td><td>12,000 hrs</td><td>2025-06-10</td><td>2026-06-10</td><td><St cls="st-err">Overdue</St></td></tr>
              <tr><td>PMS-BO-012</td><td>Boiler Safety Valve Test</td><td>MT Horizon Blue</td><td>3 months</td><td>2026-04-01</td><td>2026-07-01</td><td><St cls="st-ok">On Schedule</St></td></tr>
              <tr><td>PMS-PU-007</td><td>Ballast Pump Bearing Replacement</td><td>MV Atlantic Star</td><td>Annual</td><td>2025-08-20</td><td>2026-08-20</td><td><St cls="st-ok">On Schedule</St></td></tr>
            </tbody>
          </table>
        </div>
      </>
    ),
    'Lube Oil Records': () => (
      <>
        <ViewBanner name="Chief Engineer Portal" />
        <div className="tbl-w">
          <table>
            <thead>
              <tr><th>Vessel</th><th>Oil Type</th><th>ROB (Ltrs)</th><th>Consumption/Day</th><th>Last Sample</th><th>TBN</th><th>Status</th></tr>
            </thead>
            <tbody>
              <tr><td>MV Pacific Dawn</td><td>ME Cylinder Oil (BN70)</td><td>8,500</td><td>42</td><td>2026-05-28</td><td>42.5</td><td><St cls="st-ok">Normal</St></td></tr>
              <tr><td>MV Pacific Dawn</td><td>System Oil</td><td>12,000</td><td>8</td><td>2026-05-28</td><td>â€”</td><td><St cls="st-ok">Normal</St></td></tr>
              <tr><td>MV Nordic Breeze</td><td>ME Cylinder Oil (BN70)</td><td>3,200</td><td>48</td><td>2026-05-20</td><td>28.1</td><td><St cls="st-err">Low TBN</St></td></tr>
            </tbody>
          </table>
        </div>
      </>
    ),
    'Bunker ROB': () => (
      <>
        <ViewBanner name="Chief Engineer Portal" />
        <BunkerRobTab />
      </>
    ),
    'Machinery Defects': () => (
      <>
        <ViewBanner name="Chief Engineer Portal" />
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
              <tr>
                <td>DEF-2026-091</td><td>MV Nordic Breeze</td><td>Steering Gear</td>
                <td>Hydraulic leak on port ram cylinder</td>
                <td><St cls="st-err">Critical</St></td><td>2026-05-30</td><td>Repair Ordered</td>
              </tr>
              <tr>
                <td>DEF-2026-085</td><td>MV Atlantic Star</td><td>BWTS UV Unit</td>
                <td>UV intensity below threshold â€” auto shutdown</td>
                <td><St cls="st-err">Critical</St></td><td>2026-05-25</td><td>Vendor Attending</td>
              </tr>
            </tbody>
          </table>
        </div>
      </>
    ),
  },

  'pms-dash': {
    ...TS_CONTENT_MAP['pms-dash'],
    'Overdue': () => (
      <>
        <div className="kpi-g">
          <div className="kpi"><div className="kl">Total Overdue</div><div className="kv" style={{ color: 'var(--err)' }}>37</div></div>
          <div className="kpi"><div className="kl">Critical Overdue</div><div className="kv" style={{ color: 'var(--err)' }}>8</div></div>
          <div className="kpi"><div className="kl">Avg Days Overdue</div><div className="kv">14.2</div></div>
          <div className="kpi"><div className="kl">Worst Vessel</div><div className="kv" style={{ fontSize: 16 }}>MV Nordic Breeze</div></div>
        </div>
        <div className="tbl-w">
          <table>
            <thead>
              <tr><th>Job</th><th>Vessel</th><th>Component</th><th>Due Date</th><th>Days Overdue</th><th>Reason</th><th>Action</th></tr>
            </thead>
            <tbody>
              <tr>
                <td>PMS-AE-003</td><td>MV Nordic Breeze</td><td>Aux Engine #2</td><td>2026-05-10</td>
                <td style={{ color: 'var(--err)', fontWeight: 600 }}>26</td>
                <td>Spares awaiting delivery<br /><span style={{ fontSize: 10, color: 'var(--info)' }}>Flagged by: Tech Supt. Lee (L3)</span></td>
                <td>
                  <ReviewPanel
                    ref_="PMS-AE-003"
                    title="Aux Engine #2 Overhaul — MV Nordic Breeze (26 days overdue)"
                    reportedBy="Tech Supt. Lee"
                    level="Shore L3"
                    canClose={false}
                    escalateTo="MD (safety-critical, 26 days overdue)"
                    type="pms"
                    notes={[
                      { by: 'Tech Supt. Lee', date: 'May 15', text: 'Spares ordered PO-1198. Expected delivery delayed to Jun 20.' },
                      { by: 'Tech Supt. Lee', date: 'Jun 01', text: 'Vessel operating on single aux engine. Requested TD escalation — safety concern.' },
                    ]}
                  />
                </td>
              </tr>
              <tr>
                <td>PMS-HY-014</td><td>MV Pacific Dawn</td><td>Hydraulic Crane</td><td>2026-05-18</td>
                <td style={{ color: 'var(--err)', fontWeight: 600 }}>18</td>
                <td>Awaiting port call<br /><span style={{ fontSize: 10, color: 'var(--info)' }}>Flagged by: Tech Supt. Ramirez (L3)</span></td>
                <td>
                  <ReviewPanel
                    ref_="PMS-HY-014"
                    title="Hydraulic Crane Maintenance — MV Pacific Dawn (18 days overdue)"
                    reportedBy="Tech Supt. Ramirez"
                    level="Shore L3"
                    canClose
                    type="pms"
                    notes={[{ by: 'Tech Supt. Ramirez', date: 'May 22', text: 'Cannot perform at sea. Requires alongside berth. Next port call Rotterdam Jul 02.' }]}
                  />
                </td>
              </tr>
              <tr>
                <td>PMS-ST-007</td><td>MV Nordic Breeze</td><td>Steering Gear</td><td>2026-05-25</td>
                <td style={{ color: 'var(--warn)', fontWeight: 600 }}>11</td>
                <td>Vendor scheduling<br /><span style={{ fontSize: 10, color: 'var(--info)' }}>Flagged by: Tech Officer Park (L4)</span></td>
                <td>
                  <ReviewPanel
                    ref_="PMS-ST-007"
                    title="Steering Gear Service — MV Nordic Breeze (11 days overdue)"
                    reportedBy="Tech Officer Park"
                    level="Shore L4"
                    canClose
                    type="pms"
                    notes={[{ by: 'Tech Officer Park', date: 'May 28', text: 'MAN PrimeServ service engineer available Jun 12 Singapore. Awaiting TD approval for vendor cost $8,500.' }]}
                  />
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </>
    ),
  },

  'purch-req': {
    'My Requisitions': () => (
      <>
        <ApproveBanner name="Purchase Requisitions" />
        <div className="card">
          <div className="card-h"><h3>Create Purchase Requisition</h3></div>
          <form id="form-td-pr-create">
            <div className="form-grid">
              <div className="fg">
                <label>Vessel *</label>
                <select required defaultValue="">
                  <option value="">Select...</option>
                  {VESSELS.map((v) => <option key={v.name}>{v.name}</option>)}
                </select>
                <div className="err-msg">Required</div>
              </div>
              <div className="fg">
                <label>Category *</label>
                <select required defaultValue="">
                  <option value="">Select...</option>
                  <option>Spares</option>
                  <option>Stores</option>
                  <option>Services</option>
                  <option>Provisions</option>
                </select>
                <div className="err-msg">Required</div>
              </div>
              <div className="fg">
                <label>Priority *</label>
                <select required defaultValue="">
                  <option value="">Select...</option>
                  <option>Normal</option>
                  <option>Urgent</option>
                  <option>Emergency</option>
                </select>
                <div className="err-msg">Required</div>
              </div>
              <div className="fg">
                <label>Required By Date *</label>
                <input type="date" required />
                <div className="err-msg">Required</div>
              </div>
              <div className="fg">
                <label>Estimated Amount (USD) *</label>
                <input type="number" required placeholder="e.g. 28500" min="0" step="0.01" />
                <div className="err-msg">Required</div>
              </div>
              <div className="fg">
                <label>Linked Defect / Job (optional)</label>
                <input type="text" placeholder="e.g. DEF-089 / PMS-ME-001" />
              </div>
              <div className="fg">
                <label>Preferred Vendor</label>
                <input type="text" placeholder="e.g. MAN PrimeServ" />
              </div>
              <div className="fg">
                <label>Submit To *</label>
                <select required defaultValue="">
                  <option value="">Select...</option>
                  <option>Tech Superintendent (L3) — Review first</option>
                  <option>Tech Director (L1) — Direct TD approval</option>
                  <option>MD (Managing Director) — &gt;$50K escalation</option>
                </select>
                <div className="err-msg">Required</div>
              </div>
            </div>
            <div className="fg">
              <label>Items *</label>
              <textarea rows={4} required placeholder={'Item 1: ME Cylinder Liner (Qty: 2, Part#: CL-S60-001)\nItem 2: Piston Ring Set (Qty: 6, Part#: PR-S60-008)'} />
              <div className="err-msg">Required</div>
            </div>
            <div className="fg">
              <label>Justification *</label>
              <textarea rows={3} required placeholder="Reason for purchase, operational impact if delayed..." />
              <div className="err-msg">Required</div>
            </div>
            <div className="fg">
              <label>Supporting Documents</label>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <label className="btn btn-o btn-sm" style={{ cursor: 'pointer' }}>
                  Upload Quote / Spec<input type="file" accept=".pdf,.doc,.docx,.xls,.xlsx,image/*" multiple hidden />
                </label>
                <label className="btn btn-o btn-sm" style={{ cursor: 'pointer' }}>
                  Upload Photos<input type="file" accept="image/*" multiple hidden />
                </label>
              </div>
            </div>
            <div className="form-actions">
              <button type="button" className="btn btn-p" onClick={() => validateForm('form-td-pr-create')}>Submit Requisition</button>
              <button type="button" className="btn btn-o" onClick={() => toast.success('Draft saved.')}>Save as Draft</button>
            </div>
          </form>
        </div>
        <div className="card" style={{ marginTop: 16 }}>
          <div className="card-h"><h3>My Submitted Requisitions</h3></div>
          <div className="tbl-w">
            <table>
              <thead>
                <tr><th>PR #</th><th>Vessel</th><th>Description</th><th>Amount</th><th>Status</th></tr>
              </thead>
              <tbody>
                <tr><td>PR-0840</td><td>MV Eastern Fortune</td><td>Navigation Equipment</td><td>$15,000</td><td><St cls="st-ok">Approved</St></td></tr>
                <tr><td>PR-0838</td><td>MT Horizon Blue</td><td>BWTS UV Lamp Assembly</td><td>$12,000</td><td><St cls="st-info">Pending PO</St></td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </>
    ),
    'Pending Approval': () => (
      <>
        <ApproveBanner name="Purchase Requisitions" />
        <div className="tbl-w">
          <table>
            <thead>
              <tr><th>PR #</th><th>Vessel</th><th>Description</th><th>Amount</th><th>Created By</th><th>Reviewed By</th><th>Escalation</th><th>Action</th></tr>
            </thead>
            <tbody>
              <tr>
                <td>PR-0847</td><td>MV Pacific Dawn</td><td>ME Cylinder Liner (2 pcs)</td><td>$28,500</td>
                <td><span style={{ color: 'var(--appr)' }}>Tech Officer Jin (L4)</span></td>
                <td><span style={{ color: 'var(--info)' }}>Tech Supt. Ramirez (L3)</span></td>
                <td><span style={{ fontSize: 10, color: 'var(--ok)' }}>Within TD authority</span></td>
                <td>
                  <ReviewPanel
                    ref_="PR-0847"
                    title="ME Cylinder Liner (2 pcs) — MV Pacific Dawn ($28,500)"
                    reportedBy="Tech Officer Jin"
                    level="Shore L4"
                    canClose
                    type="pr"
                    notes={[
                      { by: 'Tech Officer Jin', date: 'Jun 02', text: 'Urgent: Cylinder liner needed for PMS-ME-001 due Jun 10. Linked to DEF-089.' },
                      { by: 'Tech Supt. Ramirez', date: 'Jun 02', text: 'Reviewed and recommended. Best quote from MAN PrimeServ $28,500. Forwarded to TD.' },
                    ]}
                  />
                </td>
              </tr>
              <tr>
                <td>PR-0851</td><td>MV Nordic Breeze</td><td>Steering Gear Seal Kit</td><td>$8,500</td>
                <td><span style={{ color: 'var(--appr)' }}>C/E Kim (Vessel L1)</span></td>
                <td><span style={{ color: 'var(--info)' }}>Tech Supt. Lee (L3)</span></td>
                <td><span style={{ fontSize: 10, color: 'var(--ok)' }}>Within TD authority</span></td>
                <td>
                  <ReviewPanel
                    ref_="PR-0851"
                    title="Steering Gear Seal Kit — MV Nordic Breeze ($8,500)"
                    reportedBy="C/E Kim"
                    level="Vessel L1"
                    canClose
                    type="pr"
                    notes={[
                      { by: 'C/E Kim', date: 'Jun 03', text: 'Seal kit required for temporary repair currently in place.' },
                      { by: 'Tech Supt. Lee', date: 'Jun 03', text: 'Reviewed — within TD authority. Recommend approve.' },
                    ]}
                  />
                </td>
              </tr>
              <tr>
                <td>PR-0853</td><td>MT Gulf Voyager</td><td>Purifier Spare Parts</td><td>$4,200</td>
                <td><span style={{ color: 'var(--appr)' }}>Tech Officer Park (L4)</span></td>
                <td><span style={{ color: 'var(--info)' }}>Tech Supt. Chen (L3)</span></td>
                <td><span style={{ fontSize: 10, color: 'var(--ok)' }}>Within TD authority</span></td>
                <td>
                  <ReviewPanel
                    ref_="PR-0853"
                    title="Purifier Spare Parts — MT Gulf Voyager ($4,200)"
                    reportedBy="Tech Officer Park"
                    level="Shore L4"
                    canClose
                    type="pr"
                    notes={[
                      { by: 'Tech Officer Park', date: 'Jun 03', text: 'Routine purifier overhaul spares for next port call.' },
                      { by: 'Tech Supt. Chen', date: 'Jun 04', text: 'Quote confirmed. Forwarded for TD approval.' },
                    ]}
                  />
                </td>
              </tr>
              <tr>
                <td>PR-0855</td><td>MV Nordic Breeze</td><td>ME Turbocharger Spares</td><td>$62,000</td>
                <td><span style={{ color: 'var(--appr)' }}>Tech Officer Jin (L4)</span></td>
                <td><span style={{ color: 'var(--info)' }}>Tech Supt. Lee (L3)</span></td>
                <td><span style={{ fontSize: 10, color: 'var(--err)' }}>Exceeds $50K threshold</span></td>
                <td>
                  <ReviewPanel
                    ref_="PR-0855"
                    title="ME Turbocharger Spares — MV Nordic Breeze ($62,000)"
                    reportedBy="Tech Officer Jin"
                    level="Shore L4"
                    canClose={false}
                    escalateTo="MD (>$50K threshold)"
                    type="pr"
                    notes={[
                      { by: 'Tech Officer Jin', date: 'Jun 04', text: 'Linked to RO-0122 Aux Engine overhaul. Additional turbocharger cartridge needed.' },
                      { by: 'Tech Supt. Lee', date: 'Jun 04', text: 'Urgent requirement. Exceeds TD procurement threshold. Recommend escalation to MD with emergency justification.' },
                    ]}
                  />
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </>
    ),
    'Approved': () => (
      <>
        <ApproveBanner name="Purchase Requisitions" />
        <div className="tbl-w">
          <table>
            <thead>
              <tr><th>PR #</th><th>Vessel</th><th>Description</th><th>Amount</th><th>Approved Date</th><th>PO Status</th></tr>
            </thead>
            <tbody>
              <tr><td>PR-0840</td><td>MV Eastern Fortune</td><td>Navigation Equipment</td><td>$15,000</td><td>2026-05-28</td><td><St cls="st-ok">PO Issued</St></td></tr>
              <tr><td>PR-0838</td><td>MT Horizon Blue</td><td>BWTS UV Lamp Assembly</td><td>$12,000</td><td>2026-05-25</td><td><St cls="st-info">Vendor Selected</St></td></tr>
            </tbody>
          </table>
        </div>
      </>
    ),
    'Rejected': () => (
      <>
        <ApproveBanner name="Purchase Requisitions" />
        <div className="tbl-w">
          <table>
            <thead>
              <tr><th>PR #</th><th>Vessel</th><th>Description</th><th>Amount</th><th>Rejected Date</th><th>Reason</th></tr>
            </thead>
            <tbody>
              <tr><td>PR-0835</td><td>MV Pacific Dawn</td><td>Workshop Air Compressor</td><td>$45,000</td><td>2026-05-22</td><td>Exceeds budget â€” resubmit for CAPEX</td></tr>
            </tbody>
          </table>
        </div>
      </>
    ),
  },

  'capex': {
    ...TS_CONTENT_MAP.capex,
    'Approvals': () => (
      <div className="tbl-w">
        <table>
          <thead>
            <tr><th>Item</th><th>Vessel</th><th>Amount</th><th>Submitted By</th><th>Escalation Path</th><th>Action</th></tr>
          </thead>
          <tbody>
            <tr>
              <td>BWTS Installation</td><td>MT Horizon Blue</td><td>$420,000</td>
              <td><span style={{ color: 'var(--info)' }}>Tech Supt. Chen (L3)</span></td>
              <td><span style={{ fontSize: 10, color: 'var(--err)' }}>CAPEX &gt;$100K — Requires MD + Board approval after TD recommendation</span></td>
              <td>
                <ReviewPanel
                  ref_="CAPEX-0034"
                  title="BWTS Installation — MT Horizon Blue ($420,000)"
                  reportedBy="Tech Supt. Chen"
                  level="Shore L3"
                  canClose={false}
                  escalateTo="MD + Board"
                  type="capex"
                  buttonLabel="Review & Recommend"
                  notes={[
                    { by: 'Tech Supt. Chen', date: 'Jun 01', text: 'BWTS retrofit required for upcoming USCG compliance window. Prefer Alfa Laval PureBallast 3.0.' },
                    { by: 'Tech Officer Park', date: 'Jun 03', text: 'Yard slot available Aug 2026 Singapore. Quotation package attached.' },
                  ]}
                />
              </td>
            </tr>
            <tr>
              <td>ME Overhaul</td><td>MV Nordic Breeze</td><td>$650,000</td>
              <td><span style={{ color: 'var(--info)' }}>Tech Supt. Lee (L3)</span></td>
              <td><span style={{ fontSize: 10, color: 'var(--err)' }}>CAPEX &gt;$100K — Requires MD + Board approval after TD recommendation</span></td>
              <td>
                <ReviewPanel
                  ref_="CAPEX-0038"
                  title="ME Overhaul — MV Nordic Breeze ($650,000)"
                  reportedBy="Tech Supt. Lee"
                  level="Shore L3"
                  canClose={false}
                  escalateTo="MD + Board"
                  type="capex"
                  buttonLabel="Review & Recommend"
                  notes={[
                    { by: 'Tech Supt. Lee', date: 'Jun 05', text: 'Special Survey dry dock scope includes full ME top overhaul. MAN PrimeServ estimate $650K.' },
                  ]}
                />
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    ),
  },

  'tech-docs': {
    ...TS_CONTENT_MAP['tech-docs'],
    'Circulars': () => (
      <>
        <div className="card">
          <div className="card-h"><h3>Issue New Circular</h3></div>
          <form id="form-td-circular">
            <div className="form-grid">
              <div className="fg">
                <label>Subject *</label>
                <input type="text" placeholder="Circular subject" required />
                <div className="err-msg">Required</div>
              </div>
              <div className="fg">
                <label>Circular Ref *</label>
                <input type="text" placeholder="e.g. CIR-2026-046" required />
                <div className="err-msg">Required</div>
              </div>
              <div className="fg">
                <label>Category *</label>
                <select required defaultValue="">
                  <option value="">Select...</option>
                  <option>Technical</option>
                  <option>Safety</option>
                  <option>Environmental</option>
                  <option>Operations</option>
                </select>
                <div className="err-msg">Required</div>
              </div>
              <div className="fg">
                <label>Priority *</label>
                <select required defaultValue="">
                  <option value="">Select...</option>
                  <option>Normal</option>
                  <option>Urgent</option>
                  <option>Critical</option>
                </select>
                <div className="err-msg">Required</div>
              </div>
              <div className="fg">
                <label>Effective Date *</label>
                <input type="date" required />
                <div className="err-msg">Required</div>
              </div>
              <div className="fg">
                <label>Applicable Vessels *</label>
                <select required defaultValue="">
                  <option value="">Select...</option>
                  <option>All Vessels</option>
                  {VESSELS.map((v) => <option key={v.name}>{v.name}</option>)}
                </select>
                <div className="err-msg">Required</div>
              </div>
              <div className="fg">
                <label>Acknowledge By *</label>
                <select required defaultValue="">
                  <option value="">Select...</option>
                  <option>All Shore Technical Staff</option>
                  <option>Tech Superintendents + Vessel C/E</option>
                  <option>Fleet-wide (Shore + Vessel)</option>
                  <option>MD + Ops Manager</option>
                </select>
                <div className="err-msg">Required</div>
              </div>
              <div className="fg">
                <label>Acknowledgement Due *</label>
                <input type="date" required />
                <div className="err-msg">Required</div>
              </div>
            </div>
            <div className="fg">
              <label>Content *</label>
              <textarea rows={5} placeholder="Circular content, instructions, and compliance requirements..." required />
              <div className="err-msg">Required</div>
            </div>
            <div className="fg">
              <label>Attachment *</label>
              <input type="file" required accept=".pdf,.doc,.docx,.xls,.xlsx,image/*" />
              <div className="err-msg">Required</div>
            </div>
            <div className="form-actions">
              <button type="button" className="btn btn-p" onClick={() => validateForm('form-td-circular')}>Issue Circular</button>
              <button type="button" className="btn btn-o" onClick={() => toast.success('Circular draft saved.')}>Save as Draft</button>
            </div>
          </form>
        </div>
        <div className="card" style={{ marginTop: 16 }}>
          <div className="card-h"><h3>Recent Circulars</h3></div>
          <div className="tbl-w">
            <table>
              <thead>
                <tr><th>Ref</th><th>Subject</th><th>Date</th><th>Category</th><th>Status</th></tr>
              </thead>
              <tbody>
                <tr><td>CIR-2026-045</td><td>EEXI Compliance Update</td><td>2026-05-28</td><td>Environmental</td><td><St cls="st-ok">Acknowledged</St></td></tr>
                <tr><td>CIR-2026-042</td><td>PMS Software Update v4.2</td><td>2026-05-15</td><td>Technical</td><td><St cls="st-ok">Acknowledged</St></td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </>
    ),
  },

  'ncrs': {
    ...TS_CONTENT_MAP.ncrs,
    'Root Cause': () => (
      <div className="card">
        <div className="card-h"><h3>Root Cause Analysis (5-Why)</h3></div>
        <form id="form-td-5why">
          <div className="form-grid">
            <div className="fg">
              <label>NCR Reference *</label>
              <select required defaultValue="">
                <option value="">Select...</option>
                <option>NCR-024 — Steering gear maintenance</option>
                <option>NCR-023 — ORB entries</option>
                <option>NCR-022 — PMS overdue critical item</option>
              </select>
              <div className="err-msg">Required</div>
            </div>
            <div className="fg">
              <label>Vessel *</label>
              <select required defaultValue="">
                <option value="">Select...</option>
                {VESSELS.map((v) => <option key={v.name}>{v.name}</option>)}
              </select>
              <div className="err-msg">Required</div>
            </div>
            <div className="fg">
              <label>Analyzed By *</label>
              <input type="text" required defaultValue="Tech Director" placeholder="Analyst name" />
              <div className="err-msg">Required</div>
            </div>
            <div className="fg">
              <label>Analysis Date *</label>
              <input type="date" required />
              <div className="err-msg">Required</div>
            </div>
          </div>
          <div className="fg">
            <label>Problem Statement *</label>
            <textarea rows={2} required placeholder="What went wrong? Summarize the non-conformity..." />
            <div className="err-msg">Required</div>
          </div>
          <div className="fg">
            <label>Why 1 *</label>
            <input type="text" required placeholder="Why did this happen?" />
            <div className="err-msg">Required</div>
          </div>
          <div className="fg">
            <label>Why 2 *</label>
            <input type="text" required placeholder="Why did that happen?" />
            <div className="err-msg">Required</div>
          </div>
          <div className="fg">
            <label>Why 3 *</label>
            <input type="text" required placeholder="Why?" />
            <div className="err-msg">Required</div>
          </div>
          <div className="fg">
            <label>Why 4 *</label>
            <input type="text" required placeholder="Why?" />
            <div className="err-msg">Required</div>
          </div>
          <div className="fg">
            <label>Why 5 (Root Cause) *</label>
            <input type="text" required placeholder="Fundamental root cause" />
            <div className="err-msg">Required</div>
          </div>
          <div className="fg">
            <label>Contributing Factors *</label>
            <textarea rows={2} required placeholder="List contributing factors..." />
            <div className="err-msg">Required</div>
          </div>
          <div className="fg">
            <label>Corrective Action *</label>
            <textarea rows={2} required placeholder="Immediate actions to correct the non-conformity..." />
            <div className="err-msg">Required</div>
          </div>
          <div className="fg">
            <label>Preventive Action *</label>
            <textarea rows={2} required placeholder="Actions to prevent recurrence..." />
            <div className="err-msg">Required</div>
          </div>
          <div className="form-grid">
            <div className="fg">
              <label>Assign CAP Owner *</label>
              <select required defaultValue="">
                <option value="">Select...</option>
                <option>Tech Supt. Ramirez (L3)</option>
                <option>Tech Supt. Lee (L3)</option>
                <option>Tech Supt. Chen (L3)</option>
                <option>Tech Officer Park (L4)</option>
                <option>C/E Santos — Vessel</option>
                <option>DPA</option>
              </select>
              <div className="err-msg">Required</div>
            </div>
            <div className="fg">
              <label>Target Close-Out Date *</label>
              <input type="date" required />
              <div className="err-msg">Required</div>
            </div>
            <div className="fg">
              <label>Submit To *</label>
              <select required defaultValue="">
                <option value="">Select...</option>
                <option>Tech Superintendent (L3)</option>
                <option>DPA</option>
                <option>MD (Managing Director)</option>
              </select>
              <div className="err-msg">Required</div>
            </div>
          </div>
          <div className="fg">
            <label>Evidence</label>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <label className="btn btn-o btn-sm" style={{ cursor: 'pointer' }}>
                Upload Photos<input type="file" accept="image/*" multiple hidden />
              </label>
              <label className="btn btn-o btn-sm" style={{ cursor: 'pointer' }}>
                Upload Documents<input type="file" accept=".pdf,.doc,.docx,.xls,.xlsx" multiple hidden />
              </label>
            </div>
          </div>
          <div className="form-actions">
            <button type="button" className="btn btn-p" onClick={() => validateForm('form-td-5why')}>Save Analysis</button>
            <button type="button" className="btn btn-o" onClick={() => toast.success('RCA draft saved.')}>Save as Draft</button>
          </div>
        </form>
      </div>
    ),
  },

  'inspections': {
    ...TS_CONTENT_MAP.inspections,
    'Internal': () => (
      <div className="card">
        <div className="card-h"><h3>Schedule Internal Inspection</h3></div>
        <form id="form-td-internal-insp">
          <div className="form-grid">
            <div className="fg">
              <label>Vessel *</label>
              <select required defaultValue="">
                <option value="">Select...</option>
                {VESSELS.map((v) => <option key={v.name}>{v.name}</option>)}
              </select>
              <div className="err-msg">Required</div>
            </div>
            <div className="fg">
              <label>Inspection Type *</label>
              <select required defaultValue="">
                <option value="">Select...</option>
                <option>Technical</option>
                <option>ISM</option>
                <option>Pre-PSC</option>
                <option>Pre-Vetting</option>
                <option>Condition Survey</option>
              </select>
              <div className="err-msg">Required</div>
            </div>
            <div className="fg">
              <label>Inspector *</label>
              <input type="text" required placeholder="Superintendent / auditor name" />
              <div className="err-msg">Required</div>
            </div>
            <div className="fg">
              <label>Inspection Date *</label>
              <input type="date" required />
              <div className="err-msg">Required</div>
            </div>
            <div className="fg">
              <label>Port / Location *</label>
              <input type="text" required placeholder="e.g. Singapore Anchorage" />
              <div className="err-msg">Required</div>
            </div>
            <div className="fg">
              <label>Duration (hours) *</label>
              <input type="number" required min="1" placeholder="e.g. 8" />
              <div className="err-msg">Required</div>
            </div>
            <div className="fg">
              <label>Priority *</label>
              <select required defaultValue="">
                <option value="">Select...</option>
                <option>Normal</option>
                <option>Urgent</option>
                <option>Critical</option>
              </select>
              <div className="err-msg">Required</div>
            </div>
            <div className="fg">
              <label>Notify *</label>
              <select required defaultValue="">
                <option value="">Select...</option>
                <option>Tech Superintendent (L3)</option>
                <option>Vessel Master + C/E</option>
                <option>Ops Manager (L2)</option>
                <option>Fleet Technical Team</option>
              </select>
              <div className="err-msg">Required</div>
            </div>
          </div>
          <div className="fg">
            <label>Scope / Areas to Inspect *</label>
            <textarea rows={3} required placeholder="e.g. Engine room PMS compliance, steering gear, ORB entries, critical spares..." />
            <div className="err-msg">Required</div>
          </div>
          <div className="fg">
            <label>Special Instructions</label>
            <textarea rows={2} placeholder="Access requirements, documents to prepare, safety notes..." />
          </div>
          <div className="fg">
            <label>Checklist / Reference Docs</label>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <label className="btn btn-o btn-sm" style={{ cursor: 'pointer' }}>
                Upload Checklist<input type="file" accept=".pdf,.doc,.docx,.xls,.xlsx" multiple hidden />
              </label>
              <label className="btn btn-o btn-sm" style={{ cursor: 'pointer' }}>
                Upload Previous Report<input type="file" accept=".pdf,.doc,.docx,image/*" multiple hidden />
              </label>
            </div>
          </div>
          <div className="form-actions">
            <button type="button" className="btn btn-p" onClick={() => validateForm('form-td-internal-insp')}>Schedule Inspection</button>
            <button type="button" className="btn btn-o" onClick={() => toast.success('Inspection draft saved.')}>Save as Draft</button>
          </div>
        </form>
      </div>
    ),
  },

  'users': {
    'All Users': () => (
      <>
        <FilterBar>
          <input type="text" placeholder="Search users..." />
          <select>
            <option>All Roles</option>
            <option>Tech Director</option>
            <option>Ops Manager</option>
            <option>Tech Superintendent</option>
            <option>Tech Officer</option>
            <option>Tech Assistant</option>
            <option>Port Captain</option>
            <option>Ops Officer</option>
          </select>
          <button type="button" className="btn btn-p btn-sm">+ Add User</button>
        </FilterBar>
        <div className="tbl-w">
          <table>
            <thead>
              <tr><th>Name</th><th>Email</th><th>Role</th><th>Department</th><th>Status</th><th>Last Login</th><th>Action</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Capt. James Morrison</strong></td><td>j.morrison@dexcentral.com</td><td>Technical Director</td><td>Technical</td><td><St cls="st-ok">Active</St></td><td>Today 09:15</td><td><button type="button" className="btn btn-o btn-sm">Edit</button></td></tr>
              <tr><td>Maria Santos</td><td>m.santos@dexcentral.com</td><td>Operations Manager</td><td>Operations</td><td><St cls="st-ok">Active</St></td><td>Today 08:45</td><td><button type="button" className="btn btn-o btn-sm">Edit</button></td></tr>
              <tr><td>David Lee</td><td>d.lee@dexcentral.com</td><td>Tech Superintendent</td><td>Technical</td><td><St cls="st-ok">Active</St></td><td>Yesterday</td><td><button type="button" className="btn btn-o btn-sm">Edit</button></td></tr>
              <tr><td>Carlos Ramirez</td><td>c.ramirez@dexcentral.com</td><td>Tech Superintendent</td><td>Technical</td><td><St cls="st-ok">Active</St></td><td>Today 10:20</td><td><button type="button" className="btn btn-o btn-sm">Edit</button></td></tr>
              <tr><td>Jin Park</td><td>j.park@dexcentral.com</td><td>Tech Officer</td><td>Technical</td><td><St cls="st-ok">Active</St></td><td>Today 07:30</td><td><button type="button" className="btn btn-o btn-sm">Edit</button></td></tr>
            </tbody>
          </table>
        </div>
      </>
    ),
    'Roles & Permissions': () => (
      <div className="tbl-w">
        <table>
          <thead>
            <tr><th>Role</th><th>Level</th><th>Users</th><th>Modules Access</th><th>Action</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>Technical Director</strong></td><td>Level 1</td><td>1</td><td>38 of 44</td><td><button type="button" className="btn btn-o btn-sm">View Permissions</button></td></tr>
            <tr><td><strong>Operations Manager</strong></td><td>Level 2</td><td>1</td><td>36 of 44</td><td><button type="button" className="btn btn-o btn-sm">View Permissions</button></td></tr>
            <tr><td><strong>Tech Superintendent</strong></td><td>Level 3</td><td>3</td><td>34 of 44</td><td><button type="button" className="btn btn-o btn-sm">View Permissions</button></td></tr>
            <tr><td><strong>Tech Officer</strong></td><td>Level 4</td><td>4</td><td>28 of 44</td><td><button type="button" className="btn btn-o btn-sm">View Permissions</button></td></tr>
            <tr><td><strong>Tech Assistant</strong></td><td>Level 5</td><td>2</td><td>14 of 44</td><td><button type="button" className="btn btn-o btn-sm">View Permissions</button></td></tr>
            <tr><td><strong>Port Captain</strong></td><td>Level 2 (Ops)</td><td>2</td><td>34 of 44</td><td><button type="button" className="btn btn-o btn-sm">View Permissions</button></td></tr>
            <tr><td><strong>Ops Officer</strong></td><td>Level 3 (Ops)</td><td>3</td><td>28 of 44</td><td><button type="button" className="btn btn-o btn-sm">View Permissions</button></td></tr>
          </tbody>
        </table>
      </div>
    ),
    'Activity Log': () => (
      <>
        <FilterBar>
          <input type="text" placeholder="Search activity..." />
          <select>
            <option>Today</option>
            <option>Last 7 Days</option>
            <option>Last 30 Days</option>
          </select>
        </FilterBar>
        <div className="tbl-w">
          <table>
            <thead>
              <tr><th>Time</th><th>User</th><th>Action</th><th>Module</th><th>Details</th></tr>
            </thead>
            <tbody>
              <tr><td>10:20</td><td>Carlos Ramirez</td><td>Created</td><td>Purchase Requisition</td><td>PR-0853 â€” Purifier Spare Parts</td></tr>
              <tr><td>09:45</td><td>David Lee</td><td>Updated</td><td>Defect Report</td><td>DEF-089 â€” Changed status to Awaiting Spares</td></tr>
              <tr><td>09:15</td><td>James Morrison</td><td>Approved</td><td>Purchase Requisition</td><td>PR-0840 â€” Navigation Equipment</td></tr>
              <tr><td>08:45</td><td>Maria Santos</td><td>Viewed</td><td>Voyage Management</td><td>VOY-2026-148</td></tr>
            </tbody>
          </table>
        </div>
      </>
    ),
  },

  'settings': {
    'System Config': () => (
      <div className="card">
        <div className="card-h"><h3>System Configuration</h3></div>
        <form id="form-td-sys-config">
          <div className="form-grid">
            <div className="fg">
              <label>Company Name *</label>
              <input type="text" required defaultValue="DexCentral Maritime" />
              <div className="err-msg">Required</div>
            </div>
            <div className="fg">
              <label>Default Currency *</label>
              <select required defaultValue="USD"><option value="">Select...</option><option>USD</option><option>EUR</option><option>GBP</option></select>
              <div className="err-msg">Required</div>
            </div>
            <div className="fg">
              <label>Date Format *</label>
              <select required defaultValue="YYYY-MM-DD"><option value="">Select...</option><option>YYYY-MM-DD</option><option>DD/MM/YYYY</option><option>MM/DD/YYYY</option></select>
              <div className="err-msg">Required</div>
            </div>
            <div className="fg">
              <label>Time Zone *</label>
              <select required defaultValue="UTC"><option value="">Select...</option><option>UTC</option><option>UTC+8 (Singapore)</option><option>UTC+1 (CET)</option></select>
              <div className="err-msg">Required</div>
            </div>
            <div className="fg">
              <label>PMS Overdue Threshold (days) *</label>
              <input type="number" required defaultValue={7} min="1" />
              <div className="err-msg">Required</div>
            </div>
            <div className="fg">
              <label>Auto-Escalation *</label>
              <select required defaultValue="Enabled"><option value="">Select...</option><option>Enabled</option><option>Disabled</option></select>
              <div className="err-msg">Required</div>
            </div>
            <div className="fg">
              <label>PR Approval Limit (USD) *</label>
              <input type="number" required defaultValue={50000} min="0" />
              <div className="err-msg">Required</div>
            </div>
            <div className="fg">
              <label>CAPEX Escalation Threshold (USD) *</label>
              <input type="number" required defaultValue={100000} min="0" />
              <div className="err-msg">Required</div>
            </div>
          </div>
          <div className="form-actions">
            <button type="button" className="btn btn-p" onClick={() => validateForm('form-td-sys-config')}>Save Configuration</button>
            <button type="button" className="btn btn-o" onClick={() => toast.success('Config draft saved.')}>Save as Draft</button>
          </div>
        </form>
      </div>
    ),
    'Notifications': () => (
      <div className="card">
        <div className="card-h"><h3>Notification Preferences</h3></div>
        <div className="tbl-w">
          <table>
            <thead>
              <tr><th>Event</th><th>Email</th><th>In-App</th><th>SMS</th></tr>
            </thead>
            <tbody>
              <tr><td>Critical Defect Reported</td><td><input type="checkbox" defaultChecked /></td><td><input type="checkbox" defaultChecked /></td><td><input type="checkbox" defaultChecked /></td></tr>
              <tr><td>PMS Job Overdue</td><td><input type="checkbox" defaultChecked /></td><td><input type="checkbox" defaultChecked /></td><td><input type="checkbox" /></td></tr>
              <tr><td>Purchase Req. Pending Approval</td><td><input type="checkbox" defaultChecked /></td><td><input type="checkbox" defaultChecked /></td><td><input type="checkbox" /></td></tr>
              <tr><td>CAPEX Approval Required</td><td><input type="checkbox" defaultChecked /></td><td><input type="checkbox" defaultChecked /></td><td><input type="checkbox" defaultChecked /></td></tr>
              <tr><td>Survey Due (30 days)</td><td><input type="checkbox" defaultChecked /></td><td><input type="checkbox" defaultChecked /></td><td><input type="checkbox" /></td></tr>
              <tr><td>NCR Raised</td><td><input type="checkbox" defaultChecked /></td><td><input type="checkbox" defaultChecked /></td><td><input type="checkbox" /></td></tr>
            </tbody>
          </table>
        </div>
        <button type="button" className="btn btn-p" style={{ marginTop: 12 }} onClick={() => toast.success('Notification preferences saved.')}>Save Preferences</button>
        <button type="button" className="btn btn-o" style={{ marginTop: 12, marginLeft: 8 }} onClick={() => toast.success('Preferences draft saved.')}>Save as Draft</button>
      </div>
    ),
    'Integrations': () => (
      <div className="tbl-w">
        <table>
          <thead>
            <tr><th>Integration</th><th>Provider</th><th>Status</th><th>Last Sync</th><th>Action</th></tr>
          </thead>
          <tbody>
            <tr><td>Class Society API</td><td>DNV GL</td><td><St cls="st-ok">Connected</St></td><td>2 hours ago</td><td><button type="button" className="btn btn-o btn-sm">Configure</button></td></tr>
            <tr><td>ERP System</td><td>SAP</td><td><St cls="st-ok">Connected</St></td><td>30 min ago</td><td><button type="button" className="btn btn-o btn-sm">Configure</button></td></tr>
            <tr><td>Weather Service</td><td>DTN</td><td><St cls="st-warn">Pending</St></td><td>â€”</td><td><button type="button" className="btn btn-p btn-sm">Setup</button></td></tr>
            <tr><td>AIS Tracking</td><td>MarineTraffic</td><td><St cls="st-ok">Connected</St></td><td>Real-time</td><td><button type="button" className="btn btn-o btn-sm">Configure</button></td></tr>
          </tbody>
        </table>
      </div>
    ),
    'Appearance': () => (
      <div className="card">
        <div className="card-h"><h3>Appearance Settings</h3></div>
        <form id="form-td-appearance">
          <div className="form-grid">
            <div className="fg">
              <label>Theme *</label>
              <select required defaultValue="Light"><option value="">Select...</option><option>Light</option><option>Dark</option><option>System Default</option></select>
              <div className="err-msg">Required</div>
            </div>
            <div className="fg">
              <label>Primary Color *</label>
              <input type="color" required defaultValue="#0EA5E9" style={{ height: 38 }} />
              <div className="err-msg">Required</div>
            </div>
            <div className="fg">
              <label>Sidebar Style *</label>
              <select required defaultValue="Full"><option value="">Select...</option><option>Full</option><option>Compact</option><option>Icons Only</option></select>
              <div className="err-msg">Required</div>
            </div>
            <div className="fg">
              <label>Dashboard Layout *</label>
              <select required defaultValue="Default"><option value="">Select...</option><option>Default</option><option>Compact</option><option>Expanded</option></select>
              <div className="err-msg">Required</div>
            </div>
          </div>
          <div className="form-actions">
            <button type="button" className="btn btn-p" onClick={() => validateForm('form-td-appearance')}>Apply Changes</button>
            <button type="button" className="btn btn-o" onClick={() => toast.success('Appearance draft saved.')}>Save as Draft</button>
          </div>
        </form>
      </div>
    ),
  },
};

CONTENT_MAP.capex.Projects = CONTENT_MAP['td-portal']['CAPEX Dashboard'];
CONTENT_MAP['budget-ov'] = {
  ...CONTENT_MAP['budget-ov'],
  CAPEX: CONTENT_MAP['td-portal']['CAPEX Dashboard'],
};
CONTENT_MAP['tech-reports'] = {
  ...CONTENT_MAP['tech-reports'],
  'KPI Dashboard': CONTENT_MAP['td-portal']['KPI Reports'],
};
CONTENT_MAP['class-surveys'] = {
  ...CONTENT_MAP['class-surveys'],
  'Survey Schedule': CONTENT_MAP['td-portal']['Class Calendar'],
};
