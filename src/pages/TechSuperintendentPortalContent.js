import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import toast from 'react-hot-toast';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
} from 'recharts';

// ────────────────────────────────────────────────
// STATIC DATA
// ────────────────────────────────────────────────
export const VESSELS = [
  { name: 'MV Pacific Dawn',  type: 'Product Tanker', flag: 'Marshall Islands', imo: '9812301', dwt: '47,000',  built: '2016', cls: "Lloyd's Register", route: 'Singapore → Rotterdam' },
  { name: 'MV Atlantic Star', type: 'Product Tanker', flag: 'Liberia',           imo: '9812342', dwt: '50,000',  built: '2018', cls: 'Bureau Veritas',   route: 'Fujairah → Antwerp' },
  { name: 'MV Nordic Spirit', type: 'Crude Tanker',   flag: 'Panama',            imo: '9812378', dwt: '110,000', built: '2015', cls: 'DNV',              route: 'Ras Tanura → Rotterdam' },
  { name: 'MV Gulf Pioneer',  type: 'Crude Tanker',   flag: 'Marshall Islands',  imo: '9812399', dwt: '105,000', built: '2017', cls: 'DNV',              route: 'Basra → Busan' },
];

export const OPEX_TREND_12M = [
  { month: "Jul'25", opex: 782 },
  { month: 'Aug', opex: 795 },
  { month: 'Sep', opex: 768 },
  { month: 'Oct', opex: 801 },
  { month: 'Nov', opex: 812 },
  { month: 'Dec', opex: 845 },
  { month: "Jan'26", opex: 756 },
  { month: 'Feb', opex: 772 },
  { month: 'Mar', opex: 788 },
  { month: 'Apr', opex: 801 },
  { month: 'May', opex: 815 },
  { month: 'Jun', opex: 798 },
];

const OPEX_PEAK = Math.max(...OPEX_TREND_12M.map((d) => d.opex));
const OPEX_LOW = Math.min(...OPEX_TREND_12M.map((d) => d.opex));
const OPEX_AVG = Math.round(OPEX_TREND_12M.reduce((s, d) => s + d.opex, 0) / OPEX_TREND_12M.length);
const OPEX_TOTAL_M = (OPEX_TREND_12M.reduce((s, d) => s + d.opex, 0) / 1000).toFixed(2);
const OPEX_PEAK_MONTH = OPEX_TREND_12M.find((d) => d.opex === OPEX_PEAK)?.month;
const OPEX_LOW_MONTH = OPEX_TREND_12M.find((d) => d.opex === OPEX_LOW)?.month;

const OpexTrendTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  const value = payload[0].value;
  const tag = value === OPEX_PEAK ? 'Peak' : value === OPEX_LOW ? 'Low' : null;
  return (
    <div className="opex-trend-tooltip">
      <div className="opex-trend-tooltip-label">{label}</div>
      <div className="opex-trend-tooltip-val">${value}K{tag ? ` · ${tag}` : ''}</div>
    </div>
  );
};

export const OpexTrendChart = () => (
  <>
    <div className="opex-trend-chart" role="img" aria-label="OPEX trend for 12 months">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={OPEX_TREND_12M} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
          <XAxis
            dataKey="month"
            tick={{ fontSize: 11, fill: '#64748b', fontWeight: 600 }}
            axisLine={{ stroke: '#e2e8f0' }}
            tickLine={false}
          />
          <YAxis
            domain={[700, 880]}
            tickFormatter={(v) => `$${v}K`}
            tick={{ fontSize: 11, fill: '#64748b' }}
            axisLine={false}
            tickLine={false}
            width={52}
          />
          <Tooltip content={<OpexTrendTooltip />} cursor={{ fill: 'rgba(96,165,250,0.08)' }} />
          <Bar dataKey="opex" radius={[6, 6, 0, 0]} maxBarSize={36}>
            {OPEX_TREND_12M.map((entry) => (
              <Cell
                key={entry.month}
                fill={
                  entry.opex === OPEX_PEAK ? '#059669'
                    : entry.opex === OPEX_LOW ? '#d97706'
                      : '#1E40AF'
                }
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
    <div className="opex-trend-summary">
      <span>Peak: <strong>{OPEX_PEAK_MONTH} ${OPEX_PEAK}K</strong></span>
      <span>Low: <strong>{OPEX_LOW_MONTH} ${OPEX_LOW}K</strong></span>
      <span>Avg: <strong>${OPEX_AVG}K</strong></span>
      <span>12-mo total: <strong>${OPEX_TOTAL_M}M</strong></span>
    </div>
  </>
);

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
    {VESSELS.map(v => <option key={v.name}>{v.name}</option>)}
  </select>
);

export const ViewBanner = ({ name }) => (
  <div className="view-banner">VIEW ONLY — You have read-only access to {name}.</div>
);
export const ApproveBanner = ({ name }) => (
  <div className="approve-banner">APPROVE ACCESS — You can view and approve/reject items in {name}.</div>
);
export const LimBanner = ({ name }) => (
  <div className="lim-banner">LIMITED — Restricted settings access for {name}.</div>
);
export const InfoBanner = ({ children }) => (
  <div className="info-banner">{children}</div>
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

// ────────────────────────────────────────────────
// REVIEW PANEL
// ────────────────────────────────────────────────
export const ReviewPanel = ({ ref_, title, reportedBy, level, canClose = true, escalateTo = 'Tech Director (L1)', notes = [], buttonLabel = '📄 Review & Action' }) => {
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
        <div
          className="rv-modal-overlay"
          role="presentation"
          onClick={() => setOpen(false)}
        >
          <div
            className="rv-panel rv-modal"
            role="dialog"
            aria-modal="true"
            aria-label={`Review ${ref_}`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="rv-modal-head">
              <h4>📄 Review: {ref_} — {title}</h4>
              <button type="button" className="rv-modal-close" onClick={() => setOpen(false)} aria-label="Close">×</button>
            </div>
            <div className="rv-flow">
              <span className="rv-step rv-step-active">1. Review</span>
              <span className="rv-arrow">→</span>
              <span className="rv-step rv-step-next">2. Add Note</span>
              <span className="rv-arrow">→</span>
              <span className="rv-step rv-step-next">3. {canClose ? 'Close / Instruct / Escalate' : 'Instruct / Escalate'}</span>
            </div>
            <div className="rv-info-box">
              <strong>Reported by:</strong> {reportedBy} ({level}) &bull; <strong>Your authority:</strong> {canClose ? 'Can close within Tech Superintendent frame' : `Requires escalation to ${escalateTo}`}
            </div>
            {notes.length > 0 && (
              <div className="rv-history">
                <div className="rv-history-title">Previous Notes &amp; Actions</div>
                {notes.map((n, i) => (
                  <div className="rv-history-item" key={i}><strong>{n.by}</strong> ({n.date}): {n.text}</div>
                ))}
              </div>
            )}
            <div className="rv-note-label">Tech Superintendent Review Note (Required) *</div>
            <textarea className="rv-note" placeholder="Enter your review observations, instructions, or decision rationale..." />
            <div className="rv-note-label">Action Decision</div>
            <select className="rv-select">
              <option value="">Select action...</option>
              {canClose && <option value="close">Close — Issue resolved within Tech Superintendent authority</option>}
              <option value="instruct-to">Instruct Tech Officer (L4) — Assign technical task</option>
              <option value="instruct-ta">Instruct Tech Assistant (L5) — Assign support task</option>
              <option value="instruct-ce">Instruct Chief Engineer (Vessel) — Direct vessel action</option>
              <option value="instruct-2e">Instruct 2nd Engineer (Vessel) — Department-level task</option>
              <option value="instruct-pc">Instruct Port Captain (L2-Ops) — Port-side technical coordination</option>
              <option value="instruct-pe">Instruct Port Engineer — On-site repair/inspection supervision</option>
              <option value="escalate-td">Escalate to Tech Director (L1) — Outside TS authority / budget threshold</option>
              <option value="escalate-dpa">Escalate to DPA — Safety / ISM critical finding</option>
              <option value="coord-om">Coordinate with Ops Manager — Voyage / commercial impact</option>
              <option value="coord-class">Coordinate with Class Society — Survey / condition of class</option>
              <option value="coord-yard">Coordinate with Repair Yard — Dry dock / repair scheduling</option>
              <option value="hold">Put on Hold — Awaiting spares / information / weather window</option>
              <option value="return">Return to Submitter — Insufficient information / incomplete report</option>
            </select>
            <div className="rv-note-label" style={{ marginTop: 6 }}>Assign Follow-up To</div>
            <select className="rv-select">
              <option value="">No follow-up assignment</option>
              <optgroup label="Technical Officers (L4)">
                <option>Tech Officer Bautista (L4) — MV Pacific Dawn</option>
                <option>Tech Officer Fernandes (L4) — MV Atlantic Star</option>
                <option>Tech Officer Osei (L4) — MV Nordic Spirit</option>
                <option>Tech Officer Tanaka (L4) — MV Gulf Pioneer</option>
              </optgroup>
              <optgroup label="Technical Assistants (L5)">
                <option>Tech Assistant Cruz (L5)</option>
                <option>Tech Assistant Rahman (L5)</option>
              </optgroup>
              <optgroup label="Vessel Engineers">
                <option>C/E Dela Cruz — MV Pacific Dawn</option>
                <option>C/E Volkov — MV Atlantic Star</option>
                <option>C/E Nilsson — MV Nordic Spirit</option>
                <option>C/E Haddad — MV Gulf Pioneer</option>
                <option>2/E Santos — MV Pacific Dawn</option>
                <option>2/E Petrov — MV Atlantic Star</option>
                <option>2/E Kim — MV Nordic Spirit</option>
                <option>2/E Al-Rashid — MV Gulf Pioneer</option>
              </optgroup>
              <optgroup label="Operations Wing">
                <option>Port Captain Ramos (L2-Ops)</option>
                <option>Port Engineer Stavros — Rotterdam</option>
                <option>Port Engineer Chandra — Singapore</option>
                <option>Port Engineer Al-Farsi — Fujairah</option>
                <option>Ops Officer Chen (L3-Ops)</option>
              </optgroup>
              <optgroup label="Escalation">
                <option>Tech Director (L1) — Escalation</option>
                <option>DPA — Safety Escalation</option>
                <option>Operations Manager — Commercial Coordination</option>
              </optgroup>
            </select>
            <div className="rv-actions">
              <button type="button" className="rv-btn rv-save" onClick={() => { alert('Note saved. Action recorded in audit trail.'); setOpen(false); }}>Save Note &amp; Execute Action</button>
              {canClose && <button type="button" className="rv-btn rv-close" onClick={() => { alert('Item closed with Tech Superintendent note.'); setOpen(false); }}>Close with Note</button>}
              <button type="button" className="rv-btn rv-esc" onClick={() => { alert(`Escalated to ${escalateTo} with your note.`); setOpen(false); }}>Escalate to {escalateTo}</button>
              <button type="button" className="rv-btn rv-instruct" onClick={() => { alert('Instructions sent with your note.'); setOpen(false); }}>Send Instructions</button>
              <button type="button" className="rv-btn rv-cancel" onClick={() => setOpen(false)}>Cancel</button>
            </div>
          </div>
        </div>,
        document.body
      )}
    </>
  );
};


const EqFormTab = () => {
  const [showEq, setShowEq] = useState(false);

  useEffect(() => {
    if (!showEq) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setShowEq(false); };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [showEq]);

  const handleSubmit = () => {
    if (validateForm('form-equipment')) setShowEq(false);
  };

  return (
<>
<FilterBar>
  <input type="text" placeholder="Search equipment..." />
  <VesselSelect/>
  <button type="button" className="btn btn-ts btn-sm" onClick={() => setShowEq(true)}>+ Add Equipment</button>
</FilterBar>
{showEq && createPortal(
  <div
    className="rv-modal-overlay"
    role="presentation"
    onClick={() => setShowEq(false)}
  >
    <div
      className="om-form-modal"
      role="dialog"
      aria-modal="true"
      aria-label="Add Equipment"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="rv-modal-head">
        <h4>Add Equipment</h4>
        <button type="button" className="rv-modal-close" onClick={() => setShowEq(false)} aria-label="Close">×</button>
      </div>
      <form
        id="form-equipment"
        className="om-form-modal-body"
        onSubmit={(e) => { e.preventDefault(); handleSubmit(); }}
      >
        <div className="form-grid">
          <div className="fg"><label>Vessel *</label><select required><option value="">Select...</option>{VESSELS.map(v => <option key={v.name}>{v.name}</option>)}</select><div className="err-msg">Required</div></div>
          <div className="fg"><label>Equipment Name *</label><input type="text" required placeholder="e.g. Main Engine" /><div className="err-msg">Required</div></div>
          <div className="fg"><label>Manufacturer *</label><input type="text" required placeholder="e.g. MAN B&amp;W" /><div className="err-msg">Required</div></div>
          <div className="fg"><label>Model *</label><input type="text" required placeholder="e.g. 6S60ME-C" /><div className="err-msg">Required</div></div>
          <div className="fg"><label>Serial Number</label><input type="text" placeholder="e.g. 8812-4471" /></div>
          <div className="fg"><label>Installed Date</label><input type="date" /></div>
        </div>
        <div className="om-form-modal-actions">
          <button type="button" className="btn btn-ts" onClick={handleSubmit}>Add Equipment</button>
          <button type="button" className="btn btn-o" onClick={() => setShowEq(false)}>Cancel</button>
        </div>
      </form>
    </div>
  </div>,
  document.body
)}
<div className="card"><div className="card-h"><h3>Major Equipment Register</h3></div>
<div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Equipment</th><th>Manufacturer</th><th>Model</th><th>Serial #</th><th>Installed</th></tr></thead><tbody>
<tr><td>MV Pacific Dawn</td><td>Main Engine</td><td>MAN B&amp;W</td><td>6S60ME-C</td><td>8812-4471</td><td>2016</td></tr>
<tr><td>MV Atlantic Star</td><td>Main Engine</td><td>Wartsila</td><td>6RT-flex58T-D</td><td>7754-9012</td><td>2018</td></tr>
<tr><td>MV Nordic Spirit</td><td>Main Engine</td><td>MAN B&amp;W</td><td>7S70ME-C</td><td>8891-2231</td><td>2015</td></tr>
<tr><td>MV Gulf Pioneer</td><td>Main Engine</td><td>MAN B&amp;W</td><td>7S70ME-C</td><td>8902-1145</td><td>2017</td></tr>
</tbody></table></div></div>
</>
  );
};

const DdScheduleTab = () => {
  const [showDd, setShowDd] = useState(false);

  useEffect(() => {
    if (!showDd) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setShowDd(false); };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [showDd]);

  const handleSubmit = () => {
    if (validateForm('form-drydock-sched')) setShowDd(false);
  };

  return (
<>
<div className="card"><div className="card-h"><h3>Dry Dock Schedule — Vessel Group</h3><button type="button" className="btn btn-ts btn-sm" onClick={() => setShowDd(true)}>+ Schedule Dry Dock</button></div>
{showDd && createPortal(
  <div
    className="rv-modal-overlay"
    role="presentation"
    onClick={() => setShowDd(false)}
  >
    <div
      className="om-form-modal"
      role="dialog"
      aria-modal="true"
      aria-label="Schedule Dry Dock"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="rv-modal-head">
        <h4>Schedule Dry Dock</h4>
        <button type="button" className="rv-modal-close" onClick={() => setShowDd(false)} aria-label="Close">×</button>
      </div>
      <form
        id="form-drydock-sched"
        className="om-form-modal-body"
        onSubmit={(e) => { e.preventDefault(); handleSubmit(); }}
      >
        <div className="form-grid">
          <div className="fg"><label>Vessel *</label><select required><option value="">Select...</option>{VESSELS.map(v => <option key={v.name}>{v.name}</option>)}</select><div className="err-msg">Required</div></div>
          <div className="fg"><label>Survey Type *</label><select required><option value="">Select...</option><option>Special Survey</option><option>Intermediate Survey</option><option>Emergency Dry Dock</option></select><div className="err-msg">Required</div></div>
          <div className="fg"><label>Planned Start *</label><input type="date" required /><div className="err-msg">Required</div></div>
          <div className="fg"><label>Planned Duration (days) *</label><input type="number" required placeholder="e.g. 25" /><div className="err-msg">Required</div></div>
          <div className="fg"><label>Preferred Yard / Region *</label><select required defaultValue=""><option value="">Select...</option><option>Middle East (Fujairah/Dubai)</option><option>Southeast Asia (Singapore)</option><option>China</option><option>Europe</option></select><div className="err-msg">Required</div></div>
          <div className="fg"><label>Estimated Budget ($) *</label><input type="number" required placeholder="e.g. 1400000" /><div className="err-msg">Required</div></div>
        </div>
        <div className="fg"><label>Scope Notes *</label><textarea required placeholder="Key work packages, class items, CAPEX notes..."></textarea><div className="err-msg">Required</div></div>
        <div className="om-form-modal-actions">
          <button type="button" className="btn btn-ts" onClick={handleSubmit}>Save Schedule</button>
          <button type="button" className="btn btn-o" onClick={() => { toast.success('Dry dock draft saved.'); setShowDd(false); }}>Save as Draft</button>
          <button type="button" className="btn btn-o" onClick={() => setShowDd(false)}>Cancel</button>
        </div>
      </form>
    </div>
  </div>,
  document.body
)}
<div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Type</th><th>Planned Start</th><th>Duration (days)</th><th>Status</th></tr></thead><tbody>
<tr><td><strong>MV Gulf Pioneer</strong></td><td>Special Survey #4</td><td>Jun 13 2026</td><td>25</td><td><St cls="st-info">In Progress</St></td></tr>
<tr><td><strong>MV Pacific Dawn</strong></td><td>Special Survey #3</td><td>Mar 2027</td><td>28 (est.)</td><td><St cls="st-warn">Planning</St></td></tr>
<tr><td><strong>MV Nordic Spirit</strong></td><td>Special Survey #3</td><td>Aug 2027</td><td>28 (est.)</td><td><St cls="st-ok">Not Due</St></td></tr>
</tbody></table></div></div>
</>
  );
};

const CreateJobOrderButton = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!show) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setShow(false); };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [show]);

  const handleSubmit = () => {
    if (validateForm('form-job-order')) setShow(false);
  };

  return (
    <>
      <button type="button" className="btn btn-ts btn-sm tabs-action-btn" onClick={() => setShow(true)}>
        + Create Job
      </button>
      {show && createPortal(
        <div
          className="rv-modal-overlay"
          role="presentation"
          onClick={() => setShow(false)}
        >
          <div
            className="om-form-modal"
            role="dialog"
            aria-modal="true"
            aria-label="Create Job Order"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="rv-modal-head">
              <h4>Create Job Order</h4>
              <button type="button" className="rv-modal-close" onClick={() => setShow(false)} aria-label="Close">×</button>
            </div>
            <form
              id="form-job-order"
              className="om-form-modal-body"
              onSubmit={(e) => { e.preventDefault(); handleSubmit(); }}
            >
              <div className="form-grid">
                <div className="fg">
                  <label>Vessel *</label>
                  <select required defaultValue="">
                    <option value="">Select vessel...</option>
                    {VESSELS.map((v) => <option key={v.name}>{v.name}</option>)}
                  </select>
                  <div className="err-msg">Please select a vessel</div>
                </div>
                <div className="fg">
                  <label>System *</label>
                  <select required defaultValue="">
                    <option value="">Select system...</option>
                    <option>Main Engine</option>
                    <option>Auxiliary Engines</option>
                    <option>Deck Machinery</option>
                    <option>Cargo System</option>
                    <option>Safety Equipment</option>
                    <option>Electrical</option>
                    <option>Hull &amp; Structure</option>
                  </select>
                  <div className="err-msg">System is required</div>
                </div>
                <div className="fg">
                  <label>Component *</label>
                  <input type="text" required placeholder="e.g. Unit #3 Cylinder Head" />
                  <div className="err-msg">Component is required</div>
                </div>
                <div className="fg">
                  <label>Priority *</label>
                  <select required defaultValue="">
                    <option value="">Select priority...</option>
                    <option>Emergency</option>
                    <option>High</option>
                    <option>Normal</option>
                    <option>Low</option>
                  </select>
                  <div className="err-msg">Priority is required</div>
                </div>
                <div className="fg">
                  <label>Due Date *</label>
                  <input type="date" required />
                  <div className="err-msg">Due date is required</div>
                </div>
                <div className="fg">
                  <label>Estimated Hours *</label>
                  <input type="number" required min="1" placeholder="e.g. 8" />
                  <div className="err-msg">Estimated hours required</div>
                </div>
              </div>
              <div className="fg">
                <label>Job Description *</label>
                <textarea required rows={3} placeholder="Describe the task, scope, and required checks..." />
                <div className="err-msg">Description is required</div>
              </div>
              <div className="fg">
                <label>Parts Required</label>
                <textarea rows={2} placeholder="e.g. Cylinder head gasket (Part# CH-S60-004) Qty: 1, Exhaust valve seat Qty: 2" />
              </div>
              <div className="fg">
                <label>Assign To *</label>
                <select required defaultValue="">
                  <option value="">Select...</option>
                  <option>Tech Superintendent (L3)</option>
                  <option>Tech Officer (L4)</option>
                  <option>Chief Engineer (Vessel)</option>
                  <option>2nd Engineer (Vessel)</option>
                  <option>Workshop / Vendor</option>
                </select>
                <div className="err-msg">Required</div>
              </div>
              <div className="fg">
                <label>Attachments</label>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <label className="btn btn-o btn-sm" style={{ cursor: 'pointer' }}>
                    Upload Photos
                    <input type="file" accept="image/*" multiple hidden />
                  </label>
                  <label className="btn btn-o btn-sm" style={{ cursor: 'pointer' }}>
                    Upload Docs
                    <input type="file" accept=".pdf,.doc,.docx,.xls,.xlsx" multiple hidden />
                  </label>
                </div>
              </div>
              <div className="om-form-modal-actions">
                <button type="button" className="btn btn-ts" onClick={handleSubmit}>Submit Job Order</button>
                <button type="button" className="btn btn-o" onClick={() => { toast.success('Job draft saved.'); setShow(false); }}>Save as Draft</button>
                <button type="button" className="btn btn-o" onClick={() => setShow(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>,
        document.body
      )}
    </>
  );
};

const ReportNewDefectButton = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!show) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setShow(false); };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [show]);

  const handleSubmit = () => {
    if (validateForm('form-defect')) setShow(false);
  };

  return (
    <>
      <button type="button" className="btn btn-ts btn-sm tabs-action-btn" onClick={() => setShow(true)}>
        + Report Defect
      </button>
      {show && createPortal(
        <div
          className="rv-modal-overlay"
          role="presentation"
          onClick={() => setShow(false)}
        >
          <div
            className="om-form-modal"
            role="dialog"
            aria-modal="true"
            aria-label="Report New Defect"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="rv-modal-head">
              <h4>Report New Defect</h4>
              <button type="button" className="rv-modal-close" onClick={() => setShow(false)} aria-label="Close">×</button>
            </div>
            <form
              id="form-defect"
              className="om-form-modal-body"
              onSubmit={(e) => { e.preventDefault(); handleSubmit(); }}
            >
              <div className="form-grid">
                <div className="fg">
                  <label>Vessel *</label>
                  <select required>
                    <option value="">Select vessel...</option>
                    {VESSELS.map((v) => <option key={v.name}>{v.name}</option>)}
                  </select>
                  <div className="err-msg">Vessel required</div>
                </div>
                <div className="fg">
                  <label>System *</label>
                  <select required>
                    <option value="">Select system...</option>
                    <option>Main Engine</option>
                    <option>Auxiliary Engines</option>
                    <option>Deck Machinery</option>
                    <option>Cargo System</option>
                    <option>Steering Gear</option>
                    <option>Electrical</option>
                    <option>Hull &amp; Structure</option>
                  </select>
                  <div className="err-msg">System required</div>
                </div>
                <div className="fg">
                  <label>Component *</label>
                  <input type="text" required placeholder="e.g. Steering Gear Hydraulic Pump #2" />
                  <div className="err-msg">Component required</div>
                </div>
                <div className="fg">
                  <label>Severity *</label>
                  <select required>
                    <option value="">Select severity...</option>
                    <option>Critical</option>
                    <option>Major</option>
                    <option>Minor</option>
                  </select>
                  <div className="err-msg">Severity required</div>
                </div>
                <div className="fg">
                  <label>Discovered By *</label>
                  <input type="text" required placeholder="e.g. C/E Dela Cruz" />
                  <div className="err-msg">Required</div>
                </div>
                <div className="fg">
                  <label>Date Discovered *</label>
                  <input type="date" required />
                  <div className="err-msg">Date required</div>
                </div>
              </div>
              <div className="fg">
                <label>Description *</label>
                <textarea required placeholder="Describe the defect, symptoms, and operational impact..." />
                <div className="err-msg">Description required</div>
              </div>
              <div className="fg">
                <label>Corrective Action Proposed</label>
                <textarea placeholder="e.g. Order replacement seal kit, schedule repair at next port" />
              </div>
              <div className="fg">
                <label>Submit To *</label>
                <select required defaultValue="">
                  <option value="">Select...</option>
                  <option>Tech Superintendent (L3)</option>
                  <option>Tech Director (L1)</option>
                  <option>MD (Managing Director)</option>
                </select>
                <div className="err-msg">Required</div>
              </div>
              <div className="fg">
                <label>Evidence</label>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <label className="btn btn-o btn-sm" style={{ cursor: 'pointer' }}>
                    Upload Photos<input type="file" accept="image/*" multiple hidden />
                  </label>
                  <label className="btn btn-o btn-sm" style={{ cursor: 'pointer' }}>
                    Upload Documents<input type="file" accept=".pdf,.doc,.docx" multiple hidden />
                  </label>
                </div>
              </div>
              <div className="om-form-modal-actions">
                <button type="button" className="btn btn-ts" onClick={handleSubmit}>Submit Defect Report</button>
                <button type="button" className="btn btn-o" onClick={() => { toast.success('Defect draft saved.'); setShow(false); }}>Save as Draft</button>
                <button type="button" className="btn btn-o" onClick={() => setShow(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>,
        document.body
      )}
    </>
  );
};

export { CreateJobOrderButton, ReportNewDefectButton };

const NcrOpenTab = () => {
  const [showNcr, setShowNcr] = useState(false);
  return (
<>
<FilterBar>
  <VesselSelect/>
  <select><option>All Severity</option><option>Major</option><option>Minor</option></select>
  <button type="button" className="btn btn-ts btn-sm" onClick={() => setShowNcr(v => !v)}>+ Raise NCR</button>
</FilterBar>
{showNcr && (
  <div className="inline-form-panel">
    <div className="card-h"><h3>Raise Non-Conformity Report</h3></div>
    <form id="form-ncr">
      <div className="form-grid">
        <div className="fg"><label>Vessel *</label><select required><option value="">Select...</option>{VESSELS.map(v => <option key={v.name}>{v.name}</option>)}</select><div className="err-msg">Required</div></div>
        <div className="fg"><label>Source *</label><select required><option value="">Select...</option><option>Internal Audit</option><option>External Audit</option><option>PSC Inspection</option><option>Vetting</option><option>Self-Assessment</option><option>Incident Investigation</option></select><div className="err-msg">Required</div></div>
        <div className="fg"><label>Severity *</label><select required><option value="">Select...</option><option>Major</option><option>Minor</option></select><div className="err-msg">Required</div></div>
        <div className="fg"><label>ISM Element *</label><select required><option value="">Select...</option><option>1 — General</option><option>3 — Company Responsibility</option><option>5 — Master Responsibility</option><option>6 — Resources &amp; Personnel</option><option>7 — Shipboard Operations</option><option>8 — Emergency Preparedness</option><option>9 — NC, Accidents &amp; Hazards</option><option>10 — Maintenance</option><option>11 — Documentation</option><option>12 — Verification &amp; Audit</option></select><div className="err-msg">Required</div></div>
      </div>
      <div className="fg"><label>NCR Description *</label><textarea required placeholder="Describe the non-conformity..."></textarea><div className="err-msg">Required</div></div>
      <div className="fg"><label>Immediate Corrective Action Taken</label><textarea placeholder="What was done immediately to address the issue..."></textarea></div>
      <div className="form-grid">
        <div className="fg">
          <label>Submit To *</label>
          <select required defaultValue="">
            <option value="">Select...</option>
            <option>Tech Director (L1)</option>
            <option>DPA</option>
            <option>MD (Managing Director)</option>
          </select>
          <div className="err-msg">Required</div>
        </div>
        <div className="fg">
          <label>Target Close-Out Date *</label>
          <input type="date" required />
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
            Upload Documents<input type="file" accept=".pdf,.doc,.docx" multiple hidden />
          </label>
        </div>
      </div>
      <div className="form-actions">
        <button type="button" className="btn btn-ts" onClick={() => validateForm('form-ncr')}>Submit NCR</button>
        <button type="button" className="btn btn-o" onClick={() => toast.success('NCR draft saved.')}>Save as Draft</button>
        <button type="button" className="btn btn-o" onClick={() => setShowNcr(false)}>Cancel</button>
      </div>
    </form>
  </div>
)}
<div className="card"><div className="card-h"><h3>Open NCRs</h3></div>
<div className="tbl-w"><table><thead><tr><th>NCR #</th><th>Vessel</th><th>Source</th><th className="td-long">Description</th><th>Severity</th><th>Status</th><th>Action</th></tr></thead><tbody>
<tr><td>NCR-0088</td><td>MV Pacific Dawn</td><td>Internal Audit</td><td className="td-long" title="Overdue lifeboat davit load test not flagged in PMS">Overdue lifeboat davit load test not flagged in PMS</td><td><St cls="st-err">Major</St></td><td><St cls="st-warn">Open</St></td><td><ReviewPanel ref_={"NCR-0088"} title={"Lifeboat davit load test not flagged — MV Pacific Dawn"} reportedBy={"Tech Superintendent (You)"} level={"L3"} canClose={false} escalateTo={"Tech Director (L1) + DPA"} notes={[{by:'Tech Supt (You)',date:'Jun 10',text:'PMS trigger logic error — job not auto-generating. IT ticket raised. Load test scheduled Jul 09.'}]} /></td></tr>
<tr><td>NCR-0089</td><td>MV Nordic Spirit</td><td>External Audit</td><td className="td-long" title="Critical spares list not updated post-overhaul (ISM 10.3)">Critical spares list not updated post-overhaul (ISM 10.3)</td><td><St cls="st-err">Major</St></td><td><St cls="st-warn">CAP Required</St></td><td><ReviewPanel ref_={"NCR-0089"} title={"Critical spares list outdated — MV Nordic Spirit"} reportedBy={"DNV Auditor"} level={"Class Society"} canClose={false} escalateTo={"Tech Director (L1)"} notes={[{by:'DNV Auditor',date:'Jun 20',text:'ISM Code 10.3 — Company should ensure critical equipment has ready availability of spare parts.'}]} /></td></tr>
</tbody></table></div></div>
</>
  );
};

export const CONTENT_MAP = {

  // ── ts-portal ──
  'ts-portal': {
    'Vessel Group': () => (
<>

<div className="kpi-g">
  <div className="kpi"><div className="kl">Vessels in Group</div><div className="kv">4</div><div className="kc kc-up">2 Product Tankers, 2 Crude Tankers</div></div>
  <div className="kpi"><div className="kl">Overdue PMS Jobs</div><div className="kv" style={{color:'var(--err)'}}>9</div><div className="kc kc-dn">+3 from last week</div></div>
  <div className="kpi"><div className="kl">Open Defects</div><div className="kv">14</div><div className="kc kc-n">3 critical, 11 non-critical</div></div>
  <div className="kpi"><div className="kl">PMS Compliance</div><div className="kv" style={{color:'var(--ok)'}}>93.6%</div><div className="kc kc-up">+1.1% vs last month</div></div>
</div>
<div className="kpi-g">
  <div className="kpi"><div className="kl">Active Dry Dock</div><div className="kv">1</div><div className="kc kc-n">MV Gulf Pioneer — Fujairah</div></div>
  <div className="kpi"><div className="kl">Pending PR Approvals</div><div className="kv">3</div><div className="kc kc-n">$83,700 total value</div></div>
  <div className="kpi"><div className="kl">Upcoming Surveys (90d)</div><div className="kv">5</div><div className="kc kc-n">2 Class, 2 Flag, 1 ISM</div></div>
  <div className="kpi"><div className="kl">Open NCRs</div><div className="kv" style={{color:'var(--warn)'}}>2</div><div className="kc kc-n">1 overdue close-out</div></div>
</div>
<div className="g64">
  <div className="card"><div className="card-h"><h3>Vessel Group — Technical Status</h3><span className="va">View All →</span></div>
  <div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Type</th><th>Class</th><th>PMS Due</th><th>Defects</th><th>CII</th><th>Status</th></tr></thead><tbody>
  <tr><td><strong>MV Pacific Dawn</strong></td><td>Product Tanker</td><td>Lloyd's Register</td><td>7</td><td><span style={{color:'var(--err)',fontWeight:600}}>2 critical</span></td><td><St cls="st-ok">B</St></td><td><St cls="st-ok">Trading</St></td></tr>
  <tr><td><strong>MV Atlantic Star</strong></td><td>Product Tanker</td><td>Bureau Veritas</td><td>4</td><td>3 non-critical</td><td><St cls="st-ok">B</St></td><td><St cls="st-ok">Trading</St></td></tr>
  <tr><td><strong>MV Nordic Spirit</strong></td><td>Crude Tanker</td><td>DNV</td><td>6</td><td><span style={{color:'var(--err)',fontWeight:600}}>1 critical</span></td><td><St cls="st-warn">C</St></td><td><St cls="st-ok">Trading</St></td></tr>
  <tr><td><strong>MV Gulf Pioneer</strong></td><td>Crude Tanker</td><td>DNV</td><td>3</td><td>4 non-critical</td><td><St cls="st-ok">B</St></td><td><St cls="st-info">Dry Dock</St></td></tr>
  </tbody></table></div></div>
  <div className="card"><div className="card-h"><h3>Pending Approvals</h3><span className="va">3 Pending →</span></div>
  {[
    {ref:"PR-3301",desc:"ME Cylinder Liner (2 pcs)",vsl:"MV Pacific Dawn",amt:"$28,500",from:"Submitted by: Tech Officer Bautista (L4)",esc:"Within TS authority"},
    {ref:"PR-3305",desc:"Cargo Pump Overhaul Kit",vsl:"MV Atlantic Star",amt:"$19,200",from:"Submitted by: C/E Volkov (Vessel L1)",esc:"Within TS authority"},
    {ref:"PR-3309",desc:"Purifier Spare Parts Set",vsl:"MV Nordic Spirit",amt:"$36,000",from:"Submitted by: Tech Officer Osei (L4)",esc:"Approaching $50K threshold"},
  ].map(a => (
    <div key={a.ref} className="ts-approval-row">
      <div className="ts-approval-row__body">
        <div className="ts-approval-row__title">{a.ref} — {a.desc}</div>
        <div className="ts-approval-row__meta">{a.vsl} • {a.amt}</div>
        <div className="ts-approval-row__from">{a.from}</div>
        <div className="ts-approval-row__esc">{a.esc}</div>
      </div>
      <div className="ts-approval-row__actions">
        <button type="button" className="btn-approve-sm">Approve</button>
        <button type="button" className="btn-reject-sm">Reject</button>
      </div>
    </div>
  ))}
  </div>
</div>
<div className="g2">
  <div className="card"><div className="card-h"><h3>PMS Compliance Trend (6M)</h3></div><ChartPh label={'Line chart — Monthly PMS compliance % across vessel group'}/></div>
  <div className="card"><div className="card-h"><h3>OPEX vs Budget (Monthly)</h3></div><ChartPh label={'Bar chart — Actual OPEX vs Budget per month'}/></div>
</div>
</>
),
    'PMS Summary': () => (
<>

<FilterBar>
  <VesselSelect/>
  <select><option>All Systems</option><option>Main Engine</option><option>Auxiliary Engines</option><option>Deck Machinery</option><option>Cargo System</option><option>Safety Equipment</option></select>
  <button type="button" className="btn btn-o btn-sm">Export Report</button>
</FilterBar>
<div className="kpi-g">
  <div className="kpi"><div className="kl">Total PMS Jobs (Fleet)</div><div className="kv">1,248</div><div className="kc kc-up">Across 4 vessels</div></div>
  <div className="kpi"><div className="kl">Due This Week</div><div className="kv">32</div><div className="kc kc-n">18 Main Engine related</div></div>
  <div className="kpi"><div className="kl">Overdue</div><div className="kv" style={{color:'var(--err)'}}>9</div><div className="kc kc-dn">Requires immediate action</div></div>
  <div className="kpi"><div className="kl">Class Critical Items</div><div className="kv" style={{color:'var(--warn)'}}>6</div><div className="kc kc-n">Linked to survey windows</div></div>
</div>
<div className="card"><div className="card-h"><h3>PMS Summary by Vessel</h3></div>
<div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Total Jobs</th><th>Completed (MTD)</th><th>Due (7d)</th><th>Overdue</th><th>Compliance %</th></tr></thead><tbody>
<tr><td><strong>MV Pacific Dawn</strong></td><td>318</td><td>42</td><td>9</td><td style={{color:'var(--err)',fontWeight:600}}>4</td><td>92.1%</td></tr>
<tr><td><strong>MV Atlantic Star</strong></td><td>296</td><td>38</td><td>7</td><td style={{color:'var(--ok)'}}>0</td><td>97.4%</td></tr>
<tr><td><strong>MV Nordic Spirit</strong></td><td>342</td><td>45</td><td>10</td><td style={{color:'var(--err)',fontWeight:600}}>3</td><td>91.0%</td></tr>
<tr><td><strong>MV Gulf Pioneer</strong></td><td>292</td><td>29</td><td>6</td><td style={{color:'var(--err)',fontWeight:600}}>2</td><td>93.9%</td></tr>
</tbody></table></div></div>
<div className="g2">
  <div className="card"><div className="card-h"><h3>Overdue Jobs by System</h3></div><ChartPh label={'Bar chart — Overdue PMS jobs grouped by machinery system'}/></div>
  <div className="card"><div className="card-h"><h3>Compliance Trend by Vessel</h3></div><ChartPh label={'Line chart — PMS compliance % per vessel, 6 months'}/></div>
</div>
</>
),
    'Defect Tracker': () => (
<>

<FilterBar>
  <input type="text" placeholder="Search defects..." />
  <VesselSelect/>
  <select><option>All Severity</option><option>Critical</option><option>Major</option><option>Minor</option></select>
</FilterBar>
<div className="kpi-g">
  <div className="kpi"><div className="kl">Open Defects</div><div className="kv">14</div><div className="kc kc-n">Across vessel group</div></div>
  <div className="kpi"><div className="kl">Critical (Open)</div><div className="kv" style={{color:'var(--err)'}}>3</div><div className="kc kc-dn">Requires TD visibility</div></div>
  <div className="kpi"><div className="kl">Avg Days Open</div><div className="kv">11.4</div><div className="kc kc-n">Target: &lt;10 days</div></div>
  <div className="kpi"><div className="kl">Closed (MTD)</div><div className="kv" style={{color:'var(--ok)'}}>22</div><div className="kc kc-up">On track</div></div>
</div>
<div className="card"><div className="card-h"><h3>Critical &amp; High-Priority Defects</h3></div>
<div className="tbl-w"><table><thead><tr><th>Defect #</th><th>Vessel</th><th>System</th><th>Description</th><th>Severity</th><th>Reported</th><th>Status</th><th>Action</th></tr></thead><tbody>
<tr><td>DEF-3112</td><td>MV Pacific Dawn</td><td>Main Engine</td><td>Unit #3 excessive blow-by</td><td><St cls="st-err">Critical</St></td><td>Jun 24</td><td><St cls="st-warn">In Progress</St></td><td><ReviewPanel ref_={"DEF-3112"} title={"Unit #3 excessive blow-by — MV Pacific Dawn"} reportedBy={"C/E Dela Cruz"} level={"Vessel L1"} canClose={false} escalateTo={"Tech Director (L1)"} notes={[{by:'C/E Dela Cruz',date:'Jun 24',text:'Excessive blow-by confirmed on Unit #3. Piston rings requisitioned via PR-3301.'},{by:'Tech Supt (You)',date:'Jun 25',text:'Reviewed. Spares approved for expedited delivery. Monitoring cylinder pressure trend.'}]} /></td></tr>
<tr><td>DEF-3098</td><td>MV Nordic Spirit</td><td>Steering Gear</td><td>Hydraulic pump #2 seal leak</td><td><St cls="st-err">Critical</St></td><td>Jun 20</td><td><St cls="st-warn">In Progress</St></td><td><ReviewPanel ref_={"DEF-3098"} title={"Hydraulic pump #2 seal leak — MV Nordic Spirit"} reportedBy={"C/E Nilsson"} level={"Vessel L1"} canClose={true} notes={[{by:'C/E Nilsson',date:'Jun 20',text:'Seal kit ordered locally at Fujairah. ETA Jul 3.'}]} /></td></tr>
<tr><td>DEF-3120</td><td>MV Atlantic Star</td><td>Cargo Pump</td><td>Pump #1 vibration above limit</td><td><St cls="st-warn">Major</St></td><td>Jun 27</td><td><St cls="st-info">Open</St></td><td><ReviewPanel ref_={"DEF-3120"} title={"Cargo pump #1 vibration — MV Atlantic Star"} reportedBy={"Tech Officer Fernandes"} level={"L4"} canClose={true} notes={[]} /></td></tr>
</tbody></table></div></div>
</>
),
    'Dry Dock Planner': () => (
<>

<div className="kpi-g">
  <div className="kpi"><div className="kl">Active Dry Docks</div><div className="kv">1</div><div className="kc kc-n">MV Gulf Pioneer — Fujairah</div></div>
  <div className="kpi"><div className="kl">Next Scheduled</div><div className="kv">Q1 2027</div><div className="kc kc-n">MV Pacific Dawn — 5-year special survey</div></div>
  <div className="kpi"><div className="kl">Dry Dock Budget (Fleet)</div><div className="kv">$3.2M</div><div className="kc kc-up">Committed for 2026-27</div></div>
  <div className="kpi"><div className="kl">Days in Dock (current)</div><div className="kv">18/25</div><div className="kc kc-n">MV Gulf Pioneer — on schedule</div></div>
</div>
<div className="card"><div className="card-h"><h3>Dry Dock Schedule — Vessel Group</h3></div>
<div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Yard</th><th>Type</th><th>Start</th><th>Est. Completion</th><th>Progress</th><th>Status</th></tr></thead><tbody>
<tr><td><strong>MV Gulf Pioneer</strong></td><td>Fujairah Ship Docking Yard</td><td>Special Survey #4</td><td>Jun 13 2026</td><td>Jul 08 2026</td><td><div className="prog"><div className="prog-f" style={{width:'72%',background:'var(--ts)'}}></div></div></td><td><St cls="st-info">In Progress</St></td></tr>
<tr><td><strong>MV Pacific Dawn</strong></td><td>TBD — Tender in progress</td><td>Special Survey #3</td><td>Mar 2027</td><td>Apr 2027</td><td><div className="prog"><div className="prog-f" style={{width:'8%',background:'var(--warn)'}}></div></div></td><td><St cls="st-warn">Planning</St></td></tr>
<tr><td><strong>MV Atlantic Star</strong></td><td>Not yet due</td><td>Intermediate Survey</td><td>Oct 2027</td><td>—</td><td><div className="prog"><div className="prog-f" style={{width:'0%'}}></div></div></td><td><St cls="st-ok">Not Due</St></td></tr>
<tr><td><strong>MV Nordic Spirit</strong></td><td>Not yet due</td><td>Special Survey #3</td><td>Aug 2027</td><td>—</td><td><div className="prog"><div className="prog-f" style={{width:'0%'}}></div></div></td><td><St cls="st-ok">Not Due</St></td></tr>
</tbody></table></div></div>
<div className="card"><div className="card-h"><h3>MV Gulf Pioneer — Dry Dock Work List Progress</h3></div>
<div className="tbl-w"><table><thead><tr><th>Work Item</th><th>Contractor</th><th>Est. Cost</th><th>Status</th></tr></thead><tbody>
<tr><td>Hull blasting &amp; painting (full)</td><td>Fujairah Ship Docking Yard</td><td>$680,000</td><td><St cls="st-ok">Complete</St></td></tr>
<tr><td>Propeller polishing &amp; tailshaft survey</td><td>Fujairah Ship Docking Yard</td><td>$95,000</td><td><St cls="st-ok">Complete</St></td></tr>
<tr><td>Main Engine top overhaul (Units 1-6)</td><td>MAN PrimeServ</td><td>$410,000</td><td><St cls="st-warn">In Progress</St></td></tr>
<tr><td>Ballast tank coating renewal</td><td>Fujairah Ship Docking Yard</td><td>$220,000</td><td><St cls="st-info">Scheduled</St></td></tr>
</tbody></table></div></div>
</>
),
  },

  // ── ce-portal ──
  'ce-portal': {
    'Engine Room PMS': () => (
<>
<ViewBanner name="Chief Engineer Portal"/>
<div className="tbl-w"><table><thead><tr><th>Job #</th><th>Vessel</th><th>Equipment</th><th>Task</th><th>Due Date</th><th>Status</th></tr></thead><tbody>
<tr><td>PMS-ME-3301</td><td>MV Pacific Dawn</td><td>Main Engine</td><td>Unit #3 top overhaul inspection</td><td>Jul 05</td><td><St cls="st-warn">Due Soon</St></td></tr>
<tr><td>PMS-AE-1187</td><td>MV Atlantic Star</td><td>Aux Engine #2</td><td>Fuel injector calibration</td><td>Jul 10</td><td><St cls="st-ok">Scheduled</St></td></tr>
<tr><td>PMS-PU-0562</td><td>MV Nordic Spirit</td><td>Purifier #1</td><td>Bowl disc stack cleaning</td><td>Jun 29</td><td><St cls="st-err">Overdue</St></td></tr>
</tbody></table></div>
</>
),
    'Lube Oil Records': () => (
<>
<ViewBanner name="Chief Engineer Portal"/>
<div className="tbl-w"><table><thead><tr><th>Vessel</th><th>System</th><th>Oil Type</th><th>Last Sample</th><th>Condition</th><th>Next Due</th></tr></thead><tbody>
<tr><td>MV Pacific Dawn</td><td>Main Engine Cyl Oil</td><td>70 BN</td><td>Jun 15</td><td><St cls="st-ok">Normal</St></td><td>Jul 15</td></tr>
<tr><td>MV Atlantic Star</td><td>Main Engine System Oil</td><td>SAE 30</td><td>Jun 18</td><td><St cls="st-warn">Monitor — Fe trend rising</St></td><td>Jul 02</td></tr>
<tr><td>MV Gulf Pioneer</td><td>Aux Engine Oil</td><td>SAE 40</td><td>Jun 10</td><td><St cls="st-ok">Normal</St></td><td>Jul 10</td></tr>
</tbody></table></div>
</>
),
    'Bunker ROB': () => (
<>
<ViewBanner name="Chief Engineer Portal"/>
<div className="tbl-w"><table><thead><tr><th>Vessel</th><th>VLSFO ROB (MT)</th><th>MGO ROB (MT)</th><th>Days Remaining</th></tr></thead><tbody>
<tr><td>MV Pacific Dawn</td><td>840</td><td>120</td><td>18</td></tr>
<tr><td>MV Atlantic Star</td><td>1,200</td><td>280</td><td>32</td></tr>
<tr><td>MV Nordic Spirit</td><td>980</td><td>210</td><td>24</td></tr>
<tr><td>MV Gulf Pioneer</td><td>820</td><td>232</td><td>20</td></tr>
</tbody></table></div>
</>
),
    'Machinery Defects': () => (
<>
<ViewBanner name="Chief Engineer Portal"/>
<div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Equipment</th><th>Defect</th><th>Reported By</th><th>Severity</th><th>Status</th></tr></thead><tbody>
<tr><td>MV Pacific Dawn</td><td>Main Engine Unit #3</td><td>Excessive blow-by</td><td>C/E Dela Cruz</td><td><St cls="st-err">Critical</St></td><td><St cls="st-warn">In Progress</St></td></tr>
<tr><td>MV Nordic Spirit</td><td>Steering Gear Pump #2</td><td>Seal leak</td><td>C/E Nilsson</td><td><St cls="st-err">Critical</St></td><td><St cls="st-warn">In Progress</St></td></tr>
</tbody></table></div>
</>
),
  },

  // ── pms-dash ──
  'pms-dash': {
    'Due Jobs': () => (
<>

<FilterBar>
  <input type="text" placeholder="Search jobs..." />
  <VesselSelect/>
  <select><option>Next 7 Days</option><option>Next 14 Days</option><option>Next 30 Days</option></select>
</FilterBar>
<div className="card"><div className="card-h"><h3>Jobs Due — Vessel Group</h3></div>
<div className="tbl-w"><table><thead><tr><th>Job #</th><th>Vessel</th><th>System</th><th>Component</th><th>Task</th><th>Due Date</th><th>Priority</th></tr></thead><tbody>
<tr><td>PMS-3301</td><td>MV Pacific Dawn</td><td>Main Engine</td><td>Unit #3</td><td>Top overhaul inspection</td><td>Jul 05</td><td><St cls="st-warn">High</St></td></tr>
<tr><td>PMS-3312</td><td>MV Atlantic Star</td><td>Deck Machinery</td><td>Mooring Winch #2</td><td>Hydraulic oil change</td><td>Jul 06</td><td><St cls="st-info">Normal</St></td></tr>
<tr><td>PMS-3320</td><td>MV Nordic Spirit</td><td>Cargo System</td><td>Cargo Pump #3</td><td>Bearing inspection</td><td>Jul 07</td><td><St cls="st-warn">High</St></td></tr>
<tr><td>PMS-3325</td><td>MV Gulf Pioneer</td><td>Safety Equipment</td><td>Lifeboat davit #1</td><td>Annual load test</td><td>Jul 09</td><td><St cls="st-info">Normal</St></td></tr>
<tr><td>PMS-3330</td><td>MV Pacific Dawn</td><td>Auxiliary Engines</td><td>Genset #2</td><td>Fuel injector calibration</td><td>Jul 10</td><td><St cls="st-info">Normal</St></td></tr>
</tbody></table></div></div>
</>
),
    'Overdue': () => (
<>

<div className="card"><div className="card-h"><h3>Overdue PMS Jobs — Requires Immediate Action</h3></div>
<div className="tbl-w"><table><thead><tr><th>Job #</th><th>Vessel</th><th>System</th><th>Component</th><th>Task</th><th>Due Date</th><th>Days Overdue</th><th>Action</th></tr></thead><tbody>
<tr><td>PMS-3260</td><td>MV Pacific Dawn</td><td>Main Engine</td><td>Unit #1</td><td>Cylinder head inspection</td><td>Jun 20</td><td style={{color:'var(--err)',fontWeight:600}}>11</td><td><ReviewPanel ref_={"PMS-3260"} title={"Unit #1 cylinder head inspection — MV Pacific Dawn"} reportedBy={"Tech Officer Bautista"} level={"L4"} canClose={true} notes={[{by:'Tech Officer Bautista',date:'Jun 20',text:'Deferred due to voyage schedule. Vessel arriving Rotterdam Jul 02 — inspection planned during port stay.'}]} /></td></tr>
<tr><td>PMS-3241</td><td>MV Nordic Spirit</td><td>Cargo System</td><td>IGS Blower #1</td><td>Bearing lubrication &amp; check</td><td>Jun 18</td><td style={{color:'var(--err)',fontWeight:600}}>13</td><td><ReviewPanel ref_={"PMS-3241"} title={"IGS Blower #1 bearing check — MV Nordic Spirit"} reportedBy={"C/E Nilsson"} level={"Vessel L1"} canClose={true} notes={[]} /></td></tr>
<tr><td>PMS-3255</td><td>MV Nordic Spirit</td><td>Deck Machinery</td><td>Anchor Windlass</td><td>Brake band adjustment</td><td>Jun 22</td><td style={{color:'var(--err)',fontWeight:600}}>9</td><td><ReviewPanel ref_={"PMS-3255"} title={"Anchor Windlass brake band adjustment — MV Nordic Spirit"} reportedBy={"Tech Officer Osei"} level={"L4"} canClose={true} notes={[]} /></td></tr>
</tbody></table></div></div>
</>
),
    'Completed': () => (
<>
<div className="tbl-w"><table><thead><tr><th>Job #</th><th>Vessel</th><th>System</th><th>Task</th><th>Completed Date</th><th>Completed By</th></tr></thead><tbody>
<tr><td>PMS-3198</td><td>MV Atlantic Star</td><td>Main Engine</td><td>Fuel pump timing check</td><td>Jun 26</td><td>C/E Volkov</td></tr>
<tr><td>PMS-3205</td><td>MV Gulf Pioneer</td><td>Cargo System</td><td>Cargo valve actuator test</td><td>Jun 25</td><td>C/E Haddad</td></tr>
<tr><td>PMS-3211</td><td>MV Pacific Dawn</td><td>Safety Equipment</td><td>Fire pump performance test</td><td>Jun 24</td><td>C/E Dela Cruz</td></tr>
<tr><td>PMS-3218</td><td>MV Nordic Spirit</td><td>Deck Machinery</td><td>Crane wire inspection</td><td>Jun 23</td><td>C/E Nilsson</td></tr>
</tbody></table></div>
</>
),
    'Class Items': () => (
<>
<div className="tbl-w"><table><thead><tr><th>Job #</th><th>Vessel</th><th>Class Requirement</th><th>Component</th><th>Due Date</th><th>Status</th></tr></thead><tbody>
<tr><td>CLS-0091</td><td>MV Pacific Dawn</td><td>CM (Continuous Machinery) Survey</td><td>Main Engine crankshaft</td><td>Mar 2027</td><td><St cls="st-ok">Planned</St></td></tr>
<tr><td>CLS-0088</td><td>MV Gulf Pioneer</td><td>Special Survey #4 Items</td><td>Hull &amp; Machinery</td><td>Jul 08 2026</td><td><St cls="st-info">In Progress (Dry Dock)</St></td></tr>
<tr><td>CLS-0095</td><td>MV Nordic Spirit</td><td>Boiler Survey</td><td>Exhaust Gas Economizer</td><td>Aug 2026</td><td><St cls="st-warn">Due Soon</St></td></tr>
</tbody></table></div>
</>
),
  },

  // ── job-orders ──
  'job-orders': {
    'Active Jobs': () => (
<>

<FilterBar>
  <input type="text" placeholder="Search jobs..." />
  <VesselSelect/>
  <select><option>All Priority</option><option>Emergency</option><option>High</option><option>Normal</option></select>
</FilterBar>
<div className="card"><div className="card-h"><h3>Active Job Orders</h3></div>
<div className="tbl-w"><table><thead><tr><th>Job #</th><th>Vessel</th><th>System</th><th>Component</th><th>Priority</th><th>Due Date</th><th>Assigned</th><th>Status</th><th>Action</th></tr></thead><tbody>
<tr><td>JO-4401</td><td>MV Pacific Dawn</td><td>Main Engine</td><td>Unit #3</td><td><St cls="st-err">Emergency</St></td><td>Jul 03</td><td>C/E Dela Cruz</td><td><St cls="st-warn">In Progress</St></td><td><ReviewPanel ref_={"JO-4401"} title={"Unit #3 piston ring replacement — MV Pacific Dawn"} reportedBy={"C/E Dela Cruz"} level={"Vessel L1"} canClose={false} escalateTo={"Tech Director (L1)"} notes={[{by:'C/E Dela Cruz',date:'Jun 25',text:'Job opened following DEF-3112. Parts confirmed available via PR-3301.'}]} /></td></tr>
<tr><td>JO-4405</td><td>MV Atlantic Star</td><td>Deck Machinery</td><td>Mooring Winch #2</td><td><St cls="st-info">Normal</St></td><td>Jul 06</td><td>Tech Officer Fernandes</td><td><St cls="st-info">Scheduled</St></td><td><button type="button" className="btn btn-o btn-sm">View</button></td></tr>
<tr><td>JO-4409</td><td>MV Nordic Spirit</td><td>Cargo System</td><td>Cargo Pump #3</td><td><St cls="st-warn">High</St></td><td>Jul 07</td><td>C/E Nilsson</td><td><St cls="st-warn">In Progress</St></td><td><ReviewPanel ref_={"JO-4409"} title={"Cargo Pump #3 bearing inspection — MV Nordic Spirit"} reportedBy={"Tech Officer Osei"} level={"L4"} canClose={true} notes={[]} /></td></tr>
</tbody></table></div></div>
</>
),
    'History': () => (
<>
<div className="tbl-w"><table><thead><tr><th>Job #</th><th>Vessel</th><th>Component</th><th>Completed</th><th>Hours Logged</th><th>Completed By</th></tr></thead><tbody>
<tr><td>JO-4380</td><td>MV Gulf Pioneer</td><td>Cargo Valve Actuator</td><td>Jun 25</td><td>4.5</td><td>C/E Haddad</td></tr>
<tr><td>JO-4372</td><td>MV Atlantic Star</td><td>Fuel Pump Timing</td><td>Jun 26</td><td>6.0</td><td>C/E Volkov</td></tr>
<tr><td>JO-4365</td><td>MV Pacific Dawn</td><td>Fire Pump Test</td><td>Jun 24</td><td>2.5</td><td>C/E Dela Cruz</td></tr>
</tbody></table></div>
</>
),
    'Workshop': () => (
<>
<div className="card"><div className="card-h"><h3>Workshop Job Queue</h3></div>
<div className="tbl-w"><table><thead><tr><th>Job #</th><th>Item</th><th>Workshop</th><th>Received</th><th>Est. Return</th><th>Status</th></tr></thead><tbody>
<tr><td>WS-0231</td><td>Cargo Pump #3 Bearing Housing</td><td>Fujairah Marine Workshop</td><td>Jun 26</td><td>Jul 04</td><td><St cls="st-warn">In Repair</St></td></tr>
<tr><td>WS-0228</td><td>Turbocharger Rotor Assembly</td><td>MAN PrimeServ Singapore</td><td>Jun 20</td><td>Jul 02</td><td><St cls="st-info">Balancing</St></td></tr>
</tbody></table></div></div>
</>
),
  },

  // ── defect-reports ──
  'defect-reports': {
    'Open Defects': () => (
<>
<div className="card"><div className="card-h"><h3>Open Defects</h3></div>
<div className="tbl-w"><table><thead><tr><th>Defect #</th><th>Vessel</th><th>System</th><th>Description</th><th>Severity</th><th>Reported</th><th>Action</th></tr></thead><tbody>
<tr><td>DEF-3112</td><td>MV Pacific Dawn</td><td>Main Engine</td><td>Unit #3 excessive blow-by</td><td><St cls="st-err">Critical</St></td><td>Jun 24</td><td><ReviewPanel ref_={"DEF-3112"} title={"Unit #3 excessive blow-by — MV Pacific Dawn"} reportedBy={"C/E Dela Cruz"} level={"Vessel L1"} canClose={false} escalateTo={"Tech Director (L1)"} notes={[{by:'C/E Dela Cruz',date:'Jun 24',text:'Excessive blow-by confirmed. Piston rings requisitioned via PR-3301.'}]} /></td></tr>
<tr><td>DEF-3120</td><td>MV Atlantic Star</td><td>Cargo Pump</td><td>Pump #1 vibration above limit</td><td><St cls="st-warn">Major</St></td><td>Jun 27</td><td><ReviewPanel ref_={"DEF-3120"} title={"Cargo pump #1 vibration — MV Atlantic Star"} reportedBy={"Tech Officer Fernandes"} level={"L4"} canClose={true} notes={[]} /></td></tr>
</tbody></table></div></div>
</>
),
    'In Progress': () => (
<>
<div className="tbl-w"><table><thead><tr><th>Defect #</th><th>Vessel</th><th>Component</th><th>Action Taken</th><th>Target Close</th><th>Status</th></tr></thead><tbody>
<tr><td>DEF-3098</td><td>MV Nordic Spirit</td><td>Steering Gear Pump #2</td><td>Seal kit ordered, ETA Jul 3</td><td>Jul 05</td><td><St cls="st-warn">Parts Awaited</St></td></tr>
<tr><td>DEF-3105</td><td>MV Gulf Pioneer</td><td>Ballast Pump #1</td><td>Impeller replacement in dry dock</td><td>Jul 08</td><td><St cls="st-info">In Dry Dock</St></td></tr>
</tbody></table></div>
</>
),
    'Closed': () => (
<>
<div className="tbl-w"><table><thead><tr><th>Defect #</th><th>Vessel</th><th>Component</th><th>Closed Date</th><th>Resolution</th></tr></thead><tbody>
<tr><td>DEF-3054</td><td>MV Pacific Dawn</td><td>Bow Thruster Seal</td><td>Jun 15</td><td>Seal replaced, tested satisfactory</td></tr>
<tr><td>DEF-3061</td><td>MV Atlantic Star</td><td>Emergency Generator</td><td>Jun 18</td><td>Fuel filter replaced, test run OK</td></tr>
</tbody></table></div>
</>
),
    'Statistics': () => (
<>

<div className="kpi-g">
  <div className="kpi"><div className="kl">Total Defects (YTD)</div><div className="kv">86</div></div>
  <div className="kpi"><div className="kl">Avg Time to Close</div><div className="kv">11.4 days</div></div>
  <div className="kpi"><div className="kl">Critical Ratio</div><div className="kv">18%</div></div>
  <div className="kpi"><div className="kl">Repeat Defects</div><div className="kv" style={{color:'var(--warn)'}}>5</div></div>
</div>
<div className="g2">
  <div className="card"><div className="card-h"><h3>Defects by System</h3></div><ChartPh label={'Bar chart — Defect count by machinery system'}/></div>
  <div className="card"><div className="card-h"><h3>Defect Trend (12M)</h3></div><ChartPh label={'Line chart — Monthly defects opened vs closed'}/></div>
</div>
</>
),
  },

  // ── comp-lib ──
  'comp-lib': {
    'Equipment': EqFormTab,
    'Components': () => (
<>
<div className="tbl-w"><table><thead><tr><th>Component</th><th>Parent Equipment</th><th>Vessel</th><th>Part #</th><th>Life (hrs)</th><th>Running (hrs)</th></tr></thead><tbody>
<tr><td>Cylinder Liner Unit #3</td><td>Main Engine</td><td>MV Pacific Dawn</td><td>CL-S60-001</td><td>32,000</td><td>28,410</td></tr>
<tr><td>Turbocharger Cartridge</td><td>Main Engine</td><td>MV Nordic Spirit</td><td>TC-S70-002</td><td>24,000</td><td>22,850</td></tr>
<tr><td>Fuel Injector Set</td><td>Auxiliary Engine #2</td><td>MV Atlantic Star</td><td>FI-AE-014</td><td>12,000</td><td>9,340</td></tr>
</tbody></table></div>
</>
),
    'Manuals': () => (
<>
<div className="tbl-w"><table><thead><tr><th>Document</th><th>Equipment</th><th>Vessel</th><th>Version</th><th>Uploaded</th><th>Action</th></tr></thead><tbody>
<tr><td>Main Engine Instruction Manual</td><td>MAN B&amp;W 6S60ME-C</td><td>MV Pacific Dawn</td><td>Rev 4</td><td>2024-03-10</td><td><button type="button" className="btn btn-o btn-sm">View PDF</button></td></tr>
<tr><td>Cargo Pump Maintenance Manual</td><td>Framo SD100</td><td>MV Atlantic Star</td><td>Rev 2</td><td>2023-11-05</td><td><button type="button" className="btn btn-o btn-sm">View PDF</button></td></tr>
</tbody></table></div>
</>
),
    'Drawings': () => (
<>
<div className="tbl-w"><table><thead><tr><th>Drawing</th><th>Equipment</th><th>Vessel</th><th>Drawing #</th><th>Revision</th><th>Action</th></tr></thead><tbody>
<tr><td>Main Engine General Arrangement</td><td>Main Engine</td><td>MV Pacific Dawn</td><td>GA-ME-001</td><td>Rev C</td><td><button type="button" className="btn btn-o btn-sm">View</button></td></tr>
<tr><td>Cargo Piping Schematic</td><td>Cargo System</td><td>MV Nordic Spirit</td><td>PS-CARGO-004</td><td>Rev B</td><td><button type="button" className="btn btn-o btn-sm">View</button></td></tr>
</tbody></table></div>
</>
),
  },

  // ── drydock ──
  'drydock': {
    'Schedule': DdScheduleTab,
    'Specification': () => (
<>

<div className="card"><div className="card-h"><h3>Dry Dock Specification Form</h3></div>
<form id="form-dd-spec">
<div className="form-grid">
  <div className="fg"><label>Vessel *</label><select required><option value="">Select...</option>{VESSELS.map(v => <option key={v.name}>{v.name}</option>)}</select><div className="err-msg">Required</div></div>
  <div className="fg"><label>Survey Type *</label><select required><option value="">Select...</option><option>Special Survey</option><option>Intermediate Survey</option></select><div className="err-msg">Required</div></div>
  <div className="fg"><label>Estimated Budget ($) *</label><input type="number" required placeholder="e.g. 1200000" /><div className="err-msg">Required</div></div>
  <div className="fg"><label>Target Yard Region</label><select><option>Middle East (Fujairah/Dubai)</option><option>Southeast Asia (Singapore)</option><option>China</option><option>Europe (Rotterdam/Gdansk)</option></select></div>
</div>
<div className="fg"><label>Hull Work Scope *</label><textarea required placeholder="Blasting, painting, anode renewal, tailshaft survey..."></textarea><div className="err-msg">Required</div></div>
<div className="fg"><label>Machinery Work Scope</label><textarea placeholder="Main Engine top overhaul, turbocharger survey, tank coating renewal..."></textarea></div>
<div className="fg">
  <label>Attachments</label>
  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
    <label className="btn btn-o btn-sm" style={{ cursor: 'pointer' }}>Upload Spec PDF<input type="file" accept=".pdf,.doc,.docx" multiple hidden /></label>
    <label className="btn btn-o btn-sm" style={{ cursor: 'pointer' }}>Upload Drawings<input type="file" accept=".pdf,image/*" multiple hidden /></label>
  </div>
</div>
<div className="form-actions"><button type="button" className="btn btn-ts" onClick={() => validateForm('form-dd-spec')}>Save Specification</button><button type="button" className="btn btn-o" onClick={() => toast.success('Specification draft saved.')}>Save as Draft</button></div>
</form></div>
<div className="card"><div className="card-h"><h3>MV Gulf Pioneer — Approved Specification Summary</h3></div>
<div className="tbl-w"><table><thead><tr><th>Item</th><th>Scope</th><th>Est. Cost</th></tr></thead><tbody>
<tr><td>Hull</td><td>Full blasting, painting (3 coats), anode renewal (48 pcs)</td><td>$680,000</td></tr>
<tr><td>Propeller &amp; Tailshaft</td><td>Polishing, tailshaft survey, seal renewal</td><td>$95,000</td></tr>
<tr><td>Main Engine</td><td>Top overhaul all units, turbocharger cartridge exchange</td><td>$410,000</td></tr>
<tr><td>Tanks</td><td>Ballast tank coating renewal (4 tanks)</td><td>$220,000</td></tr>
</tbody></table></div></div>
</>
),
    'Yard Selection': () => (
<>
<div className="card"><div className="card-h"><h3>Yard Tender Comparison — MV Pacific Dawn (2027)</h3></div>
<div className="tbl-w"><table><thead><tr><th>Yard</th><th>Location</th><th>Quoted Price</th><th>Slot Availability</th><th>Track Record</th><th>Status</th></tr></thead><tbody>
<tr><td>Fujairah Ship Docking Yard</td><td>UAE</td><td>$1,380,000</td><td>Mar 2027</td><td><St cls="st-ok">Preferred</St></td><td><St cls="st-warn">Under Review</St></td></tr>
<tr><td>Drydocks World Dubai</td><td>UAE</td><td>$1,520,000</td><td>Apr 2027</td><td><St cls="st-ok">Good</St></td><td><St cls="st-warn">Under Review</St></td></tr>
<tr><td>Sembcorp Marine</td><td>Singapore</td><td>$1,650,000</td><td>Feb 2027</td><td><St cls="st-ok">Excellent</St></td><td><St cls="st-warn">Under Review</St></td></tr>
</tbody></table></div></div>
</>
),
    'Progress Tracker': () => (
<>
<div className="card"><div className="card-h"><h3>MV Gulf Pioneer — Dry Dock Progress</h3></div>
<div style={{marginBottom:'16px'}}><div style={{display:'flex',justifyContent:'space-between',fontSize:'12px',marginBottom:'4px'}}><span>Overall Progress</span><span><strong>72%</strong> (Day 18 of 25)</span></div><div className="prog"><div className="prog-f" style={{width:'72%',background:'var(--ts)'}}></div></div></div>
<div className="tbl-w"><table><thead><tr><th>Work Item</th><th>Contractor</th><th>Progress</th><th>Status</th></tr></thead><tbody>
<tr><td>Hull blasting &amp; painting</td><td>Fujairah Ship Docking Yard</td><td><div className="prog"><div className="prog-f" style={{width:'100%',background:'var(--ok)'}}></div></div></td><td><St cls="st-ok">Complete</St></td></tr>
<tr><td>Propeller &amp; tailshaft survey</td><td>Fujairah Ship Docking Yard</td><td><div className="prog"><div className="prog-f" style={{width:'100%',background:'var(--ok)'}}></div></div></td><td><St cls="st-ok">Complete</St></td></tr>
<tr><td>Main Engine top overhaul</td><td>MAN PrimeServ</td><td><div className="prog"><div className="prog-f" style={{width:'55%',background:'var(--warn)'}}></div></div></td><td><St cls="st-warn">In Progress</St></td></tr>
<tr><td>Ballast tank coating</td><td>Fujairah Ship Docking Yard</td><td><div className="prog"><div className="prog-f" style={{width:'10%',background:'var(--info)'}}></div></div></td><td><St cls="st-info">Started</St></td></tr>
</tbody></table></div></div>
</>
),
  },

  // ── repair-orders ──
  'repair-orders': {
    'Active Repairs': () => (
<>

<div className="card"><div className="card-h"><h3>Create Repair Order</h3></div>
<form id="form-repair">
<div className="form-grid">
  <div className="fg"><label>Vessel *</label><select required><option value="">Select vessel...</option>{VESSELS.map(v => <option key={v.name}>{v.name}</option>)}</select><div className="err-msg">Required</div></div>
  <div className="fg"><label>System *</label><select required><option value="">Select system...</option><option>Main Engine</option><option>Auxiliary Engines</option><option>Deck Machinery</option><option>Cargo System</option><option>Steering Gear</option><option>Hull &amp; Structure</option></select><div className="err-msg">Required</div></div>
  <div className="fg"><label>Repair Yard / Contractor *</label><input type="text" required placeholder="e.g. MAN PrimeServ Singapore" /><div className="err-msg">Required</div></div>
  <div className="fg"><label>Estimated Cost ($) *</label><input type="number" required placeholder="e.g. 85000" /><div className="err-msg">Required</div></div>
  <div className="fg"><label>Start Date *</label><input type="date" required /><div className="err-msg">Required</div></div>
  <div className="fg"><label>End Date *</label><input type="date" required /><div className="err-msg">Required</div></div>
</div>
<div className="fg"><label>Description *</label><textarea required placeholder="Describe the repair scope and reason..."></textarea><div className="err-msg">Required</div></div>
<div className="fg">
  <label>Evidence / Quotes</label>
  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
    <label className="btn btn-o btn-sm" style={{ cursor: 'pointer' }}>Upload Quote<input type="file" accept=".pdf,.doc,.docx,.xls,.xlsx" multiple hidden /></label>
    <label className="btn btn-o btn-sm" style={{ cursor: 'pointer' }}>Upload Photos<input type="file" accept="image/*" multiple hidden /></label>
  </div>
</div>
<div className="form-actions"><button type="button" className="btn btn-ts" onClick={() => validateForm('form-repair')}>Submit Repair Order</button><button type="button" className="btn btn-o" onClick={() => toast.success('Repair draft saved.')}>Save as Draft</button></div>
</form></div>
<div className="card"><div className="card-h"><h3>Active Repair Orders</h3></div>
<div className="tbl-w"><table><thead><tr><th>RO #</th><th>Vessel</th><th>System</th><th>Yard/Contractor</th><th>Est. Cost</th><th>Start</th><th>End</th><th>Status</th><th>Action</th></tr></thead><tbody>
<tr><td>RO-2201</td><td>MV Nordic Spirit</td><td>Steering Gear</td><td>Rolls-Royce Marine Fujairah</td><td>$22,000</td><td>Jul 01</td><td>Jul 05</td><td><St cls="st-warn">In Progress</St></td><td><ReviewPanel ref_={"RO-2201"} title={"Steering gear pump #2 seal renewal — MV Nordic Spirit"} reportedBy={"C/E Nilsson"} level={"Vessel L1"} canClose={true} notes={[{by:'C/E Nilsson',date:'Jun 28',text:'Contractor confirmed for Fujairah arrival. Parts on board.'}]} /></td></tr>
<tr><td>RO-2198</td><td>MV Pacific Dawn</td><td>Main Engine</td><td>MAN PrimeServ Rotterdam</td><td>$46,500</td><td>Jul 02</td><td>Jul 04</td><td><St cls="st-info">Scheduled</St></td><td><ReviewPanel ref_={"RO-2198"} title={"Unit #3 piston ring replacement — MV Pacific Dawn"} reportedBy={"Tech Officer Bautista"} level={"L4"} canClose={false} escalateTo={"Tech Director (L1)"} notes={[{by:'Tech Officer Bautista',date:'Jun 26',text:'Attendance confirmed at Rotterdam. Cost estimate includes emergency call-out fee.'}]} /></td></tr>
</tbody></table></div></div>
</>
),
    'Quotations': () => (
<>
<div className="tbl-w"><table><thead><tr><th>RO #</th><th>Vessel</th><th>Vendor</th><th>Quote</th><th>Received</th><th>Status</th></tr></thead><tbody>
<tr><td>RO-2198</td><td>MV Pacific Dawn</td><td>MAN PrimeServ Rotterdam</td><td>$46,500</td><td>Jun 24</td><td><St cls="st-ok">Accepted</St></td></tr>
<tr><td>RO-2198</td><td>MV Pacific Dawn</td><td>Wartsila Service</td><td>$52,000</td><td>Jun 24</td><td><St cls="st-err">Declined</St></td></tr>
<tr><td>RO-2205</td><td>MV Atlantic Star</td><td>Framo Service Antwerp</td><td>$19,200</td><td>Jun 27</td><td><St cls="st-warn">Under Review</St></td></tr>
</tbody></table></div>
</>
),
    'Approval': () => (
<>
<div className="tbl-w"><table><thead><tr><th>RO #</th><th>Vessel</th><th>Amount</th><th>Submitted By</th><th>Escalation</th><th>Action</th></tr></thead><tbody>
<tr><td>RO-2198</td><td>MV Pacific Dawn</td><td>$46,500</td><td>Tech Officer Bautista (L4)</td><td><span style={{fontSize:'10px',color:'var(--ok)'}}>Within TS authority</span></td><td><button type="button" className="btn-approve-sm">Approve</button> <button type="button" className="btn-reject-sm">Reject</button></td></tr>
<tr><td>RO-2210</td><td>MV Nordic Spirit</td><td>$58,000</td><td>Tech Officer Osei (L4)</td><td><span style={{fontSize:'10px',color:'var(--err)'}}>Exceeds $50K — Escalate to TD</span></td><td><button type="button" className="btn-approve-sm">Recommend to TD</button> <button type="button" className="btn-reject-sm">Reject</button></td></tr>
</tbody></table></div>
</>
),
    'Completion Reports': () => (
<>
<div className="tbl-w"><table><thead><tr><th>RO #</th><th>Vessel</th><th>Completed</th><th>Final Cost</th><th>Report</th></tr></thead><tbody>
<tr><td>RO-2180</td><td>MV Gulf Pioneer</td><td>Jun 15</td><td>$18,400</td><td><button type="button" className="btn btn-o btn-sm">View PDF</button></td></tr>
<tr><td>RO-2175</td><td>MV Atlantic Star</td><td>Jun 10</td><td>$9,800</td><td><button type="button" className="btn btn-o btn-sm">View PDF</button></td></tr>
</tbody></table></div>
</>
),
  },

  // ── class-surveys ──
  'class-surveys': {
    'Survey Schedule': () => (
<>

<div className="card"><div className="card-h"><h3>Schedule Survey</h3></div>
<form id="form-survey">
<div className="form-grid">
  <div className="fg"><label>Vessel *</label><select required><option value="">Select...</option>{VESSELS.map(v => <option key={v.name}>{v.name}</option>)}</select><div className="err-msg">Required</div></div>
  <div className="fg"><label>Survey Type *</label><select required><option value="">Select...</option><option>Annual Survey</option><option>Intermediate Survey</option><option>Special Survey</option><option>Bottom Survey</option><option>Boiler Survey</option><option>Load Line Survey</option></select><div className="err-msg">Required</div></div>
  <div className="fg"><label>Class Society *</label><select required><option value="">Select...</option><option>Lloyd's Register</option><option>Bureau Veritas</option><option>DNV</option></select><div className="err-msg">Required</div></div>
  <div className="fg"><label>Due Date *</label><input type="date" required /><div className="err-msg">Required</div></div>
  <div className="fg"><label>Window Start</label><input type="date" /></div>
  <div className="fg"><label>Window End</label><input type="date" /></div>
</div>
<div className="form-actions"><button type="button" className="btn btn-ts" onClick={() => validateForm('form-survey')}>Schedule Survey</button><button type="button" className="btn btn-o">Cancel</button></div>
</form></div>
<div className="card"><div className="card-h"><h3>Upcoming Surveys — Vessel Group</h3></div>
<div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Survey Type</th><th>Class Society</th><th>Due Date</th><th>Window</th><th>Status</th></tr></thead><tbody>
<tr><td><strong>MV Pacific Dawn</strong></td><td>Annual Survey</td><td>Lloyd's Register</td><td>Sep 15 2026</td><td>Jul 15 – Nov 15</td><td><St cls="st-ok">Planned</St></td></tr>
<tr><td><strong>MV Atlantic Star</strong></td><td>Intermediate Survey</td><td>Bureau Veritas</td><td>Oct 2026</td><td>Apr – Oct 2026</td><td><St cls="st-warn">Due Soon</St></td></tr>
<tr><td><strong>MV Nordic Spirit</strong></td><td>Boiler Survey</td><td>DNV</td><td>Aug 2026</td><td>Jun – Aug 2026</td><td><St cls="st-warn">Due Soon</St></td></tr>
<tr><td><strong>MV Gulf Pioneer</strong></td><td>Special Survey #4</td><td>DNV</td><td>Jul 08 2026</td><td>In Progress</td><td><St cls="st-info">In Dry Dock</St></td></tr>
</tbody></table></div></div>
</>
),
    'Certificates': () => (
<>
<div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Certificate</th><th>Issued By</th><th>Issue Date</th><th>Expiry</th><th>Status</th></tr></thead><tbody>
<tr><td>MV Pacific Dawn</td><td>Cargo Ship Safety Construction</td><td>Lloyd's Register</td><td>2021-09-15</td><td>2026-09-15</td><td><St cls="st-warn">Renewal Due</St></td></tr>
<tr><td>MV Atlantic Star</td><td>Cargo Ship Safety Equipment</td><td>Bureau Veritas</td><td>2023-04-10</td><td>2028-04-10</td><td><St cls="st-ok">Valid</St></td></tr>
<tr><td>MV Nordic Spirit</td><td>International Oil Pollution Prevention</td><td>DNV</td><td>2022-01-20</td><td>2027-01-20</td><td><St cls="st-ok">Valid</St></td></tr>
<tr><td>MV Gulf Pioneer</td><td>Class Certificate</td><td>DNV</td><td>2021-07-08</td><td>2026-07-08</td><td><St cls="st-info">Renewal In Progress</St></td></tr>
</tbody></table></div>
</>
),
    'Class Conditions': () => (
<>
<div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Condition of Class</th><th>Raised</th><th>Due Date</th><th>Status</th><th>Action</th></tr></thead><tbody>
<tr><td>MV Nordic Spirit</td><td>Ballast tank #4 coating breakdown &gt;15%</td><td>2026-04-12</td><td>2026-10-12</td><td><St cls="st-warn">Open</St></td><td><ReviewPanel ref_={"COC-0041"} title={"Ballast tank #4 coating breakdown — MV Nordic Spirit"} reportedBy={"DNV Surveyor"} level={"Class Society"} canClose={false} escalateTo={"Tech Director (L1)"} notes={[{by:'Tech Supt (You)',date:'Apr 15',text:'Coating renewal scheduled during next dry dock 2027. Interim measures: annual internal inspection.'}]} /></td></tr>
</tbody></table></div>
</>
),
    'Flag State': () => (
<>
<div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Flag</th><th>Document</th><th>Issue Date</th><th>Expiry</th><th>Status</th></tr></thead><tbody>
<tr><td>MV Pacific Dawn</td><td>Marshall Islands</td><td>Certificate of Registry</td><td>2016-05-01</td><td>Open-ended</td><td><St cls="st-ok">Valid</St></td></tr>
<tr><td>MV Atlantic Star</td><td>Liberia</td><td>Minimum Safe Manning Document</td><td>2023-01-15</td><td>2028-01-15</td><td><St cls="st-ok">Valid</St></td></tr>
<tr><td>MV Nordic Spirit</td><td>Panama</td><td>Radio Station License</td><td>2022-06-01</td><td>2027-06-01</td><td><St cls="st-ok">Valid</St></td></tr>
<tr><td>MV Gulf Pioneer</td><td>Marshall Islands</td><td>Certificate of Registry</td><td>2017-03-10</td><td>Open-ended</td><td><St cls="st-ok">Valid</St></td></tr>
</tbody></table></div>
</>
),
  },

  // ── voyage ──
  'voyage': {
    'Voyage Orders': () => (
<>
<ViewBanner name="Voyage Management"/>
<div className="tbl-w"><table><thead><tr><th>Voyage #</th><th>Vessel</th><th>Route</th><th>Cargo</th><th>ETD</th><th>ETA</th><th>Status</th></tr></thead><tbody>
<tr><td>VOY-2026-148</td><td>MV Pacific Dawn</td><td>Singapore → Rotterdam</td><td>Iron Ore 72,000 MT</td><td>Jun 01</td><td>Jul 02</td><td><St cls="st-ok">En Route</St></td></tr>
<tr><td>VOY-2026-149</td><td>MV Atlantic Star</td><td>Fujairah → Antwerp</td><td>Diesel (ULSD) 48,000 MT</td><td>Jun 08</td><td>Jul 08</td><td><St cls="st-ok">En Route</St></td></tr>
<tr><td>VOY-2026-150</td><td>MV Nordic Spirit</td><td>Ras Tanura → Rotterdam</td><td>Crude Oil 108,000 MT</td><td>Jun 12</td><td>Jul 10</td><td><St cls="st-ok">En Route</St></td></tr>
</tbody></table></div>
</>
),
    'Charter Party': () => (
<>
<ViewBanner name="Voyage Management"/>
<div className="tbl-w"><table><thead><tr><th>CP Ref</th><th>Vessel</th><th>Type</th><th>Charterer</th><th>Rate</th></tr></thead><tbody>
<tr><td>CP-2026-0038</td><td>MV Pacific Dawn</td><td>Voyage Charter</td><td>Cargill</td><td>WS 80</td></tr>
<tr><td>CP-2026-0035</td><td>MV Atlantic Star</td><td>Time Charter</td><td>Total Energies</td><td>$22,500/day</td></tr>
</tbody></table></div>
</>
),
    'Port Schedule': () => (
<>
<ViewBanner name="Voyage Management"/>
<div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Port</th><th>ETA</th><th>ETD</th><th>Purpose</th></tr></thead><tbody>
<tr><td>MV Pacific Dawn</td><td>Rotterdam</td><td>Jul 02 14:00</td><td>Jul 05 06:00</td><td>Discharge</td></tr>
<tr><td>MV Atlantic Star</td><td>Fujairah</td><td>Jul 03 08:00</td><td>Jul 03 20:00</td><td>Bunkering</td></tr>
</tbody></table></div>
</>
),
    'Stowage Plan': () => (
<>
<ViewBanner name="Voyage Management"/>
<div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Cargo</th><th>Tank/Hold Allocation</th><th>Quantity</th></tr></thead><tbody>
<tr><td>MV Pacific Dawn</td><td>Iron Ore</td><td>Holds 1-5</td><td>72,000 MT</td></tr>
<tr><td>MV Nordic Spirit</td><td>Crude Oil</td><td>COT 1-6P/S</td><td>108,000 MT</td></tr>
</tbody></table></div>
</>
),
  },

  // ── bunker ──
  'bunker': {
    'ROB': () => (
<>
<ViewBanner name="Bunker Management"/>
<div className="tbl-w"><table><thead><tr><th>Vessel</th><th>VLSFO ROB (MT)</th><th>MGO ROB (MT)</th><th>Days Remaining</th></tr></thead><tbody>
<tr><td>MV Pacific Dawn</td><td>840</td><td>120</td><td>18</td></tr>
<tr><td>MV Atlantic Star</td><td>1,200</td><td>280</td><td>32</td></tr>
<tr><td>MV Nordic Spirit</td><td>980</td><td>210</td><td>24</td></tr>
<tr><td>MV Gulf Pioneer</td><td>820</td><td>232</td><td>20</td></tr>
</tbody></table></div>
</>
),
    'Bunker Orders': () => (
<>
<ViewBanner name="Bunker Management"/>
<div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Port</th><th>Grade</th><th>Quantity (MT)</th><th>Supplier</th><th>Status</th></tr></thead><tbody>
<tr><td>MV Pacific Dawn</td><td>Rotterdam</td><td>VLSFO</td><td>600</td><td>Shell NL</td><td><St cls="st-info">Confirmed</St></td></tr>
<tr><td>MV Atlantic Star</td><td>Fujairah</td><td>VLSFO</td><td>600</td><td>Shell UAE</td><td><St cls="st-info">Confirmed</St></td></tr>
</tbody></table></div>
</>
),
    'Quality Reports': () => (
<>
<ViewBanner name="Bunker Management"/>
<div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Grade</th><th>Density</th><th>Sulphur %</th><th>Result</th></tr></thead><tbody>
<tr><td>MV Pacific Dawn</td><td>VLSFO</td><td>0.988</td><td>0.42%</td><td><St cls="st-ok">Pass</St></td></tr>
<tr><td>MV Gulf Pioneer</td><td>VLSFO</td><td>0.991</td><td>0.48%</td><td><St cls="st-ok">Pass</St></td></tr>
</tbody></table></div>
</>
),
    'Consumption': () => (
<>
<ViewBanner name="Bunker Management"/>
<div className="tbl-w"><table><thead><tr><th>Vessel</th><th>FOC/Day (MT)</th><th>Voyage Consumption</th><th>Trend</th></tr></thead><tbody>
<tr><td>MV Pacific Dawn</td><td>28.4</td><td>852 MT</td><td>Stable</td></tr>
<tr><td>MV Nordic Spirit</td><td>58.6</td><td>1,758 MT</td><td>Stable</td></tr>
</tbody></table></div>
</>
),
  },

  // ── port-ops ──
  'port-ops': {
    'Pre-Arrival': () => (
<>
<ViewBanner name="Port Operations"/>
<div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Port</th><th>ETA</th><th>Checklist Status</th></tr></thead><tbody>
<tr><td>MV Pacific Dawn</td><td>Rotterdam</td><td>Jul 02 14:00</td><td><St cls="st-warn">In Progress</St></td></tr>
<tr><td>MV Atlantic Star</td><td>Fujairah</td><td>Jul 03 08:00</td><td><St cls="st-ok">Complete</St></td></tr>
</tbody></table></div>
</>
),
    'Agent Instructions': () => (
<>
<ViewBanner name="Port Operations"/>
<div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Port</th><th>Agent</th><th>Instructions Sent</th></tr></thead><tbody>
<tr><td>MV Pacific Dawn</td><td>Rotterdam</td><td>Inchcape NL</td><td><St cls="st-ok">Sent</St></td></tr>
</tbody></table></div>
</>
),
    'Cargo Operations': () => (
<>
<ViewBanner name="Port Operations"/>
<div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Port</th><th>Operation</th><th>Rate</th><th>Status</th></tr></thead><tbody>
<tr><td>MV Nordic Spirit</td><td>Ras Tanura</td><td>Loading</td><td>3,500 MT/hr</td><td><St cls="st-ok">Complete</St></td></tr>
</tbody></table></div>
</>
),
    'Departure': () => (
<>
<ViewBanner name="Port Operations"/>
<div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Port</th><th>ETD</th><th>Clearance</th></tr></thead><tbody>
<tr><td>MV Gulf Pioneer</td><td>Basra</td><td>Jun 13 14:00</td><td><St cls="st-ok">Cleared</St></td></tr>
</tbody></table></div>
</>
),
  },

  // ── noon ──
  'noon': {
    'Daily Noon': () => (
<>
<ViewBanner name="Noon Reports"/>
<div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Position</th><th>Speed (kts)</th><th>FOC (MT)</th><th>Distance (NM)</th></tr></thead><tbody>
<tr><td>MV Pacific Dawn</td><td>05°12'N 098°45'E</td><td>12.4</td><td>28.4</td><td>298</td></tr>
<tr><td>MV Atlantic Star</td><td>24°30'N 057°10'E</td><td>13.8</td><td>31.2</td><td>331</td></tr>
</tbody></table></div>
</>
),
    'Weather': () => (
<>
<ViewBanner name="Noon Reports"/>
<div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Wind</th><th>Sea State</th><th>Visibility</th></tr></thead><tbody>
<tr><td>MV Pacific Dawn</td><td>NE Force 4</td><td>Slight</td><td>Good</td></tr>
<tr><td>MV Nordic Spirit</td><td>SW Force 3</td><td>Calm</td><td>Good</td></tr>
</tbody></table></div>
</>
),
    'ETA Tracking': () => (
<>
<ViewBanner name="Noon Reports"/>
<div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Port</th><th>Original ETA</th><th>Current ETA</th><th>Deviation</th></tr></thead><tbody>
<tr><td>MV Pacific Dawn</td><td>Rotterdam</td><td>Jul 02 08:00</td><td>Jul 02 14:00</td><td style={{color:'var(--warn)'}}>+6 hrs</td></tr>
</tbody></table></div>
</>
),
    'Cargo Status': () => (
<>
<ViewBanner name="Noon Reports"/>
<div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Cargo</th><th>Qty</th><th>Condition</th></tr></thead><tbody>
<tr><td>MV Pacific Dawn</td><td>Iron Ore</td><td>72,000 MT</td><td>Satisfactory</td></tr>
</tbody></table></div>
</>
),
  },

  // ── purch-req ──
  'purch-req': {
    'My Requisitions': () => (
<>
<ApproveBanner name="Purchase Requisitions"/>
<div className="card"><div className="card-h"><h3>Create Purchase Requisition</h3></div>
<form id="form-pr-create">
<div className="form-grid">
<div className="fg"><label>Vessel *</label><select required><option value="">Select...</option>{VESSELS.map(v => <option key={v.name}>{v.name}</option>)}</select><div className="err-msg">Required</div></div>
<div className="fg"><label>Category *</label><select required><option value="">Select...</option><option>Spares</option><option>Stores</option><option>Services</option><option>Provisions</option></select><div className="err-msg">Required</div></div>
<div className="fg"><label>Priority</label><select><option>Normal</option><option>Urgent</option><option>Emergency</option></select></div>
<div className="fg"><label>Required By Date</label><input type="date" /></div>
</div>
<div className="fg"><label>Items *</label><textarea required placeholder="Item 1: ME Cylinder Liner (Qty: 2, Part#: CL-S60-001)\nItem 2: Piston Ring Set (Qty: 6, Part#: PR-S60-008)"></textarea><div className="err-msg">Required</div></div>
<div className="fg"><label>Justification *</label><textarea required placeholder="Reason for purchase..."></textarea><div className="err-msg">Required</div></div>
<div className="fg">
  <label>Supporting Documents</label>
  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
    <label className="btn btn-o btn-sm" style={{ cursor: 'pointer' }}>Upload Quote / Spec<input type="file" accept=".pdf,.doc,.docx,.xls,.xlsx,image/*" multiple hidden /></label>
    <label className="btn btn-o btn-sm" style={{ cursor: 'pointer' }}>Upload Photos<input type="file" accept="image/*" multiple hidden /></label>
  </div>
</div>
<div className="form-actions">
  <button type="button" className="btn btn-ts" onClick={() => validateForm('form-pr-create')}>Submit Requisition</button>
  <button type="button" className="btn btn-o" onClick={() => toast.success('Draft saved.')}>Save as Draft</button>
</div>
</form></div>
<div className="card"><div className="card-h"><h3>My Submitted Requisitions</h3></div>
<div className="tbl-w"><table><thead><tr><th>PR #</th><th>Vessel</th><th>Description</th><th>Amount</th><th>Status</th></tr></thead><tbody>
<tr><td>PR-3290</td><td>MV Pacific Dawn</td><td>Deck Paint &amp; Consumables</td><td>$6,400</td><td><St cls="st-ok">PO Issued</St></td></tr>
</tbody></table></div></div>
</>
),
    'Pending Approval': () => (
<>
<ApproveBanner name="Purchase Requisitions"/>
<div className="tbl-w"><table><thead><tr><th>PR #</th><th>Vessel</th><th>Description</th><th>Amount</th><th>Created By</th><th>Escalation</th><th>Action</th></tr></thead><tbody>
<tr><td>PR-3301</td><td>MV Pacific Dawn</td><td>ME Cylinder Liner (2 pcs)</td><td>$28,500</td><td><span style={{color:'var(--appr)'}}>Tech Officer Bautista (L4)</span></td><td><span style={{fontSize:'10px',color:'var(--ok)'}}>Within TS authority</span></td><td><ReviewPanel buttonLabel="Review & Approve" ref_={"PR-3301"} title={"ME Cylinder Liner (2 pcs) — MV Pacific Dawn ($28,500)"} reportedBy={"Tech Officer Bautista"} level={"Shore L4"} canClose={true} notes={[{by:'Tech Officer Bautista',date:'Jun 25',text:'Urgent: Cylinder liner needed for PMS-3260 and linked to DEF-3112. MAN PrimeServ quote $28,500.'}]} /></td></tr>
<tr><td>PR-3305</td><td>MV Atlantic Star</td><td>Cargo Pump Overhaul Kit</td><td>$19,200</td><td><span style={{color:'var(--appr)'}}>C/E Volkov (Vessel L1)</span></td><td><span style={{fontSize:'10px',color:'var(--ok)'}}>Within TS authority</span></td><td><ReviewPanel buttonLabel="Review & Approve" ref_={"PR-3305"} title={"Cargo Pump Overhaul Kit — MV Atlantic Star ($19,200)"} reportedBy={"C/E Volkov"} level={"Vessel L1"} canClose={true} notes={[{by:'C/E Volkov',date:'Jun 26',text:'Overhaul kit required for cargo pump #2. Vendor quote confirmed $19,200.'}]} /></td></tr>
<tr><td>PR-3309</td><td>MV Nordic Spirit</td><td>Purifier Spare Parts Set</td><td>$36,000</td><td><span style={{color:'var(--appr)'}}>Tech Officer Osei (L4)</span></td><td><span style={{fontSize:'10px',color:'var(--warn)'}}>Approaching $50K threshold</span></td><td><ReviewPanel buttonLabel="Review & Approve" ref_={"PR-3309"} title={"Purifier Spare Parts Set — MV Nordic Spirit ($36,000)"} reportedBy={"Tech Officer Osei"} level={"Shore L4"} canClose={true} notes={[{by:'Tech Officer Osei',date:'Jun 26',text:'Purifier spares approaching $50K threshold. Recommend approve within TS authority.'}]} /></td></tr>
<tr><td>PR-3312</td><td>MV Gulf Pioneer</td><td>ME Turbocharger Cartridge</td><td>$58,000</td><td><span style={{color:'var(--appr)'}}>Tech Officer Bautista (L4)</span></td><td><span style={{fontSize:'10px',color:'var(--err)'}}>Exceeds $50K — Escalate to TD</span></td><td><ReviewPanel buttonLabel="Review & Approve" ref_={"PR-3312"} title={"ME Turbocharger Cartridge — MV Gulf Pioneer ($58,000)"} reportedBy={"Tech Officer Bautista"} level={"Shore L4"} canClose={false} escalateTo={"Tech Director (L1)"} notes={[{by:'Tech Officer Bautista',date:'Jun 27',text:'Required during current dry dock window at Fujairah. Exceeds TS procurement threshold — recommend escalation with urgency justification given vessel is already in dock.'}]} /></td></tr>
</tbody></table></div>
</>
),
    'Approved': () => (
<>
<ApproveBanner name="Purchase Requisitions"/>
<div className="tbl-w"><table><thead><tr><th>PR #</th><th>Vessel</th><th>Description</th><th>Amount</th><th>Approved Date</th><th>PO Status</th></tr></thead><tbody>
<tr><td>PR-3280</td><td>MV Atlantic Star</td><td>Navigation Equipment Spares</td><td>$11,200</td><td>2026-06-20</td><td><St cls="st-ok">PO Issued</St></td></tr>
<tr><td>PR-3275</td><td>MV Nordic Spirit</td><td>Fire Fighting Equipment</td><td>$8,400</td><td>2026-06-18</td><td><St cls="st-info">Vendor Selected</St></td></tr>
</tbody></table></div>
</>
),
    'Rejected': () => (
<>
<ApproveBanner name="Purchase Requisitions"/>
<div className="tbl-w"><table><thead><tr><th>PR #</th><th>Vessel</th><th>Description</th><th>Amount</th><th>Rejected Date</th><th>Reason</th></tr></thead><tbody>
<tr><td>PR-3265</td><td>MV Pacific Dawn</td><td>Non-essential Cabin Upgrade</td><td>$5,200</td><td>2026-06-14</td><td>Not budget priority — defer to next dry dock</td></tr>
</tbody></table></div>
</>
),
  },

  // ── purch-ord ──
  'purch-ord': {
    'Active POs': () => (
<>

<div className="card"><div className="card-h"><h3>Create Purchase Order</h3></div>
<form id="form-po">
<div className="form-grid">
<div className="fg"><label>Vendor *</label><input type="text" required placeholder="e.g. MAN PrimeServ" /><div className="err-msg">Required</div></div>
<div className="fg"><label>Vessel *</label><select required><option value="">Select...</option>{VESSELS.map(v => <option key={v.name}>{v.name}</option>)}</select><div className="err-msg">Required</div></div>
<div className="fg"><label>Delivery Date *</label><input type="date" required /><div className="err-msg">Required</div></div>
<div className="fg"><label>Delivery Port</label><input type="text" placeholder="e.g. Singapore" /></div>
</div>
<div className="fg"><label>Items, Quantities &amp; Prices *</label><textarea required placeholder="Item 1: Cylinder Liner, Qty 2, Unit Price $12,500\nItem 2: Piston Ring Set, Qty 6, Unit Price $580"></textarea><div className="err-msg">Required</div></div>
<div className="fg">
  <label>Linked PR / Quote</label>
  <input type="text" placeholder="e.g. PR-0847 / Quote-MAN-2026-12" />
</div>
<div className="fg">
  <label>Attachments</label>
  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
    <label className="btn btn-o btn-sm" style={{ cursor: 'pointer' }}>Upload Quote<input type="file" accept=".pdf,.doc,.docx,.xls,.xlsx" multiple hidden /></label>
  </div>
</div>
<div className="form-actions">
  <button type="button" className="btn btn-ts" onClick={() => validateForm('form-po')}>Issue Purchase Order</button>
  <button type="button" className="btn btn-o" onClick={() => toast.success('PO draft saved.')}>Save as Draft</button>
</div>
</form></div>
<FilterBar><input type="text" placeholder="Search POs..." /><VesselSelect/><select><option>All Status</option><option>Placed</option><option>Shipped</option><option>Delivered</option></select></FilterBar>
<div className="card"><div className="card-h"><h3>Active Purchase Orders</h3></div>
<div className="tbl-w"><table><thead><tr><th>PO #</th><th>Vessel</th><th>Vendor</th><th>Items</th><th>Amount</th><th>ETA Delivery</th><th>Status</th></tr></thead><tbody>
<tr><td>PO-5601</td><td>MV Pacific Dawn</td><td>MAN PrimeServ</td><td>ME Spares (5 items)</td><td>$28,500</td><td>2026-07-02</td><td><St cls="st-warn">Processing</St></td></tr>
<tr><td>PO-5598</td><td>Fleet-wide</td><td>Shell Marine</td><td>Lube Oil Supply</td><td>$22,400</td><td>2026-07-05</td><td><St cls="st-ok">Shipped</St></td></tr>
</tbody></table></div></div>
</>
),
    'Delivery Tracking': () => (
<>
<div className="tbl-w"><table><thead><tr><th>PO #</th><th>Vessel</th><th>Port of Delivery</th><th>Carrier</th><th>Tracking #</th><th>ETA</th><th>Status</th></tr></thead><tbody>
<tr><td>PO-5598</td><td>Fleet-wide</td><td>Fujairah</td><td>DHL</td><td>DHL-77213890</td><td>Jul 05</td><td><St cls="st-ok">In Transit</St></td></tr>
</tbody></table></div>
</>
),
    'Invoices': () => (
<>
<div className="tbl-w"><table><thead><tr><th>Invoice #</th><th>PO Ref</th><th>Vendor</th><th>Amount</th><th>Due Date</th><th>Status</th><th>Action</th></tr></thead><tbody>
<tr><td>INV-9012</td><td>PO-5580</td><td>Wartsila</td><td>$41,200</td><td>2026-07-15</td><td><St cls="st-warn">Pending</St></td><td><button type="button" className="btn btn-ts btn-sm">Process</button></td></tr>
</tbody></table></div>
</>
),
    'Vendor Evaluation': () => (
<>
<div className="tbl-w"><table><thead><tr><th>Vendor</th><th>Category</th><th>Orders (YTD)</th><th>On-Time %</th><th>Quality Score</th><th>Rating</th></tr></thead><tbody>
<tr><td><strong>MAN PrimeServ</strong></td><td>ME Spares</td><td>9</td><td>94%</td><td>4.6/5</td><td><St cls="st-ok">Preferred</St></td></tr>
<tr><td><strong>Shell Marine</strong></td><td>Lubricants</td><td>16</td><td>98%</td><td>4.8/5</td><td><St cls="st-ok">Preferred</St></td></tr>
</tbody></table></div>
</>
),
  },

  // ── spares ──
  'spares': {
    'Stock Levels': () => (
<>
<div className="tbl-w"><table><thead><tr><th>Part #</th><th>Description</th><th>Vessel</th><th>On Hand</th><th>Min Stock</th><th>Status</th></tr></thead><tbody>
<tr><td>CL-S60-001</td><td>Cylinder Liner</td><td>MV Pacific Dawn</td><td>1</td><td>2</td><td><St cls="st-err">Below Min</St></td></tr>
<tr><td>SG-PMP-002</td><td>Steering Gear Seal Kit</td><td>MV Nordic Spirit</td><td>0</td><td>1</td><td><St cls="st-err">Below Min</St></td></tr>
<tr><td>FI-S70-012</td><td>Fuel Injector Nozzle</td><td>MV Gulf Pioneer</td><td>4</td><td>6</td><td><St cls="st-warn">Low</St></td></tr>
</tbody></table></div>
</>
),
    'Requisitions': () => (
<>
<div className="card"><div className="card-h"><h3>Spares Requisition Form</h3></div>
<form id="form-spares-req">
<div className="form-grid">
<div className="fg"><label>Vessel *</label><select required><option value="">Select...</option>{VESSELS.map(v => <option key={v.name}>{v.name}</option>)}</select><div className="err-msg">Required</div></div>
<div className="fg"><label>Part Number *</label><input type="text" required placeholder="e.g. CL-S60-001" /><div className="err-msg">Required</div></div>
<div className="fg"><label>Description *</label><input type="text" required placeholder="e.g. Cylinder Liner" /><div className="err-msg">Required</div></div>
<div className="fg"><label>Quantity *</label><input type="number" required placeholder="e.g. 2" /><div className="err-msg">Required</div></div>
<div className="fg"><label>Required By Date *</label><input type="date" required /><div className="err-msg">Required</div></div>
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
  <label>Submit To *</label>
  <select required defaultValue="">
    <option value="">Select...</option>
    <option>Tech Superintendent (L3)</option>
    <option>Tech Director (L1)</option>
  </select>
  <div className="err-msg">Required</div>
</div>
</div>
<div className="fg"><label>Justification *</label><textarea required placeholder="Why is this spare needed? Operational impact if delayed..."></textarea><div className="err-msg">Required</div></div>
<div className="form-actions">
  <button type="button" className="btn btn-ts" onClick={() => validateForm('form-spares-req')}>Submit Requisition</button>
  <button type="button" className="btn btn-o" onClick={() => toast.success('Spares draft saved.')}>Save as Draft</button>
</div>
</form></div>
<div className="tbl-w"><table><thead><tr><th>Req #</th><th>Vessel</th><th>Item</th><th>Qty</th><th>Requested</th><th>Status</th></tr></thead><tbody>
<tr><td>SR-6621</td><td>MV Pacific Dawn</td><td>Cylinder Liner CL-S60-001</td><td>2</td><td>2026-06-25</td><td><St cls="st-warn">Pending PO</St></td></tr>
</tbody></table></div>
</>
),
    'Receipts': () => (
<>
<div className="tbl-w"><table><thead><tr><th>Receipt #</th><th>Vessel</th><th>PO Ref</th><th>Items</th><th>Received</th><th>Condition</th></tr></thead><tbody>
<tr><td>RCV-2201</td><td>MV Atlantic Star</td><td>PO-5590</td><td>Cargo pump spares (3 items)</td><td>2026-06-24</td><td><St cls="st-ok">Good</St></td></tr>
</tbody></table></div>
</>
),
    'Transfers': () => (
<>
<div className="tbl-w"><table><thead><tr><th>Transfer #</th><th>From</th><th>To</th><th>Item</th><th>Qty</th><th>Status</th></tr></thead><tbody>
<tr><td>TRF-112</td><td>MV Atlantic Star</td><td>MV Pacific Dawn</td><td>Fuel Injector Nozzle</td><td>2</td><td><St cls="st-ok">Completed</St></td></tr>
</tbody></table></div>
</>
),
  },

  // ── budget-ov ──
  'budget-ov': {
    'OPEX': () => (
<>
<ViewBanner name="Budget Overview"/>
<div className="kpi-g">
<div className="kpi"><div className="kl">OPEX Budget (Group)</div><div className="kv">$2.1M</div></div>
<div className="kpi"><div className="kl">Spent YTD</div><div className="kv">$980K</div><div className="kc kc-up">47% utilized</div></div>
<div className="kpi"><div className="kl">Forecast Year-End</div><div className="kv">$2.05M</div><div className="kc kc-up">Under budget</div></div>
<div className="kpi"><div className="kl">Monthly Avg</div><div className="kv">$163K</div></div></div>
<div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Budget</th><th>Actual YTD</th><th>% Used</th></tr></thead><tbody>
{VESSELS.map(v => <tr key={v.name}><td>{v.name}</td><td>{"$"+(480+Math.random()*80).toFixed(0)+"K"}</td><td>{"$"+(220+Math.random()*60).toFixed(0)+"K"}</td><td>{(45+Math.random()*10).toFixed(1)+"%"}</td></tr>)}
</tbody></table></div>
</>
),
    'CAPEX': () => (
<>
<ViewBanner name="Budget Overview"/>
<div className="tbl-w"><table><thead><tr><th>Project</th><th>Vessel</th><th>Budget</th><th>Status</th></tr></thead><tbody>
<tr><td>Dry Dock Special Survey #4</td><td>MV Gulf Pioneer</td><td>$1,405,000</td><td><St cls="st-info">In Progress</St></td></tr>
<tr><td>Ballast Water Treatment System</td><td>MV Nordic Spirit</td><td>$380,000</td><td><St cls="st-warn">Planning</St></td></tr>
</tbody></table></div>
</>
),
    'Actuals vs Budget': () => (
<>
<ViewBanner name="Budget Overview"/>
<div className="g2"><div className="card"><div className="card-h"><h3>Monthly Actuals vs Budget</h3></div><ChartPh label={'Grouped bar chart — Budget vs Actual per month'}/></div>
<div className="card"><div className="card-h"><h3>Cumulative Spend Curve</h3></div><ChartPh label={'Line chart — Cumulative budget vs actual spend'}/></div></div>
</>
),
    'Variance Analysis': () => (
<>
<ViewBanner name="Budget Overview"/>
<div className="tbl-w"><table><thead><tr><th>Category</th><th>Budget</th><th>Actual</th><th>Variance</th><th>%</th></tr></thead><tbody>
<tr><td>Running Costs</td><td>$620K</td><td>$598K</td><td style={{color:'var(--ok)'}}>-$22K</td><td>-3.5%</td></tr>
<tr><td>Repair Costs</td><td>$480K</td><td>$542K</td><td style={{color:'var(--err)'}}>+$62K</td><td>+12.9%</td></tr>
<tr><td>Spares</td><td>$310K</td><td>$285K</td><td style={{color:'var(--ok)'}}>-$25K</td><td>-8.1%</td></tr>
</tbody></table></div>
</>
),
  },

  // ── opex ──
  'opex': {
    'Running Costs': () => (
<>

<div className="card"><div className="card-h"><h3>Enter OPEX Cost</h3></div>
<form id="form-opex">
<div className="form-grid">
<div className="fg"><label>Vessel *</label><select required><option value="">Select...</option>{VESSELS.map(v => <option key={v.name}>{v.name}</option>)}</select><div className="err-msg">Required</div></div>
<div className="fg"><label>Category *</label><select required><option value="">Select...</option><option>Insurance</option><option>Management Fee</option><option>Communications</option><option>Stores</option><option>Crew Wages</option></select><div className="err-msg">Required</div></div>
<div className="fg"><label>Amount ($) *</label><input type="number" required placeholder="e.g. 850" /><div className="err-msg">Required</div></div>
<div className="fg"><label>Date *</label><input type="date" required /><div className="err-msg">Required</div></div>
<div className="fg"><label>Cost Centre</label><input type="text" placeholder="e.g. TECH-OPEX-01" /></div>
<div className="fg"><label>Invoice / Ref</label><input type="text" placeholder="e.g. INV-9012" /></div>
</div>
<div className="fg"><label>Description / Notes *</label><textarea required placeholder="Brief description of the cost entry..."></textarea><div className="err-msg">Required</div></div>
<div className="fg">
  <label>Supporting Document</label>
  <label className="btn btn-o btn-sm" style={{ cursor: 'pointer' }}>Upload Invoice / Receipt<input type="file" accept=".pdf,.doc,.docx,.xls,.xlsx,image/*" multiple hidden /></label>
</div>
<div className="form-actions">
  <button type="button" className="btn btn-ts" onClick={() => validateForm('form-opex')}>Save Entry</button>
  <button type="button" className="btn btn-o" onClick={() => toast.success('OPEX draft saved.')}>Save as Draft</button>
</div>
</form></div>
<div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Insurance</th><th>Management Fee</th><th>Comms</th><th>Stores</th><th>Total/Day</th></tr></thead><tbody>
{VESSELS.map(v => <tr key={v.name}><td>{v.name}</td><td>{"$"+(800+Math.random()*400).toFixed(0)}</td><td>{"$"+(300+Math.random()*200).toFixed(0)}</td><td>{"$"+(50+Math.random()*100).toFixed(0)}</td><td>{"$"+(200+Math.random()*300).toFixed(0)}</td><td><strong>{"$"+(2000+Math.random()*2000).toFixed(0)}</strong></td></tr>)}
</tbody></table></div>
</>
),
    'Repair Costs': () => (
<>
<div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Budget</th><th>Actual YTD</th><th>Major Repairs</th><th>Trend</th></tr></thead><tbody>
<tr><td>MV Nordic Spirit</td><td>$120K</td><td style={{color:'var(--err)',fontWeight:600}}>$148K</td><td>Steering Gear, IGS Blower</td><td><span className="kc kc-dn">Over budget</span></td></tr>
<tr><td>MV Pacific Dawn</td><td>$140K</td><td>$116K</td><td>ME Unit #3, Fire Pump</td><td><span className="kc kc-up">On track</span></td></tr>
</tbody></table></div>
</>
),
    'Spares Costs': () => (
<>
<ChartPh label={'Bar chart — Spares expenditure by vessel and category'}/>
</>
),
    'Lubes': () => (
<>
<div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Cyl Oil ($/day)</th><th>System Oil ($/day)</th><th>Total Lube Cost YTD</th></tr></thead><tbody>
{VESSELS.map(v => <tr key={v.name}><td>{v.name}</td><td>{"$"+(150+Math.random()*100).toFixed(0)}</td><td>{"$"+(30+Math.random()*50).toFixed(0)}</td><td>{"$"+(25000+Math.random()*20000).toFixed(0)}</td></tr>)}
</tbody></table></div>
</>
),
  },

  // ── capex ──
  'capex': {
    'Projects': () => (
<>
<ViewBanner name="CAPEX Management"/>
<div className="tbl-w"><table><thead><tr><th>Project</th><th>Vessel</th><th>Budget</th><th>Status</th></tr></thead><tbody>
<tr><td>Dry Dock Special Survey #4</td><td>MV Gulf Pioneer</td><td>$1,405,000</td><td><St cls="st-info">In Progress</St></td></tr>
<tr><td>Ballast Water Treatment System</td><td>MV Nordic Spirit</td><td>$380,000</td><td><St cls="st-warn">Planning</St></td></tr>
</tbody></table></div>
</>
),
    'Major Repairs': () => (
<>
<ViewBanner name="CAPEX Management"/>
<div className="tbl-w"><table><thead><tr><th>Project</th><th>Vessel</th><th>Scope</th><th>Budget</th><th>Status</th></tr></thead><tbody>
<tr><td>Steering Gear Overhaul</td><td>MV Nordic Spirit</td><td>Complete pump &amp; seal renewal</td><td>$58,000</td><td><St cls="st-warn">Pending TD Approval</St></td></tr>
</tbody></table></div>
</>
),
    'Dry Dock Budget': () => (
<>
<ViewBanner name="CAPEX Management"/>
<div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Year</th><th>Estimated</th><th>Committed</th><th>Actual</th></tr></thead><tbody>
<tr><td>MV Gulf Pioneer</td><td>2026</td><td>$1,450K</td><td>$1,405K</td><td>$1,010K (ongoing)</td></tr>
<tr><td>MV Pacific Dawn</td><td>2027</td><td>$1,520K</td><td>—</td><td>—</td></tr>
</tbody></table></div>
</>
),
    'Approvals': () => (
<>
<ViewBanner name="CAPEX Management"/>
<div className="tbl-w"><table><thead><tr><th>Item</th><th>Vessel</th><th>Amount</th><th>Submitted By</th><th>Escalation Path</th></tr></thead><tbody>
<tr><td>Ballast Water Treatment System</td><td>MV Nordic Spirit</td><td>$380,000</td><td>Tech Superintendent (You)</td><td><span style={{fontSize:'10px',color:'var(--err)'}}>CAPEX &gt;$100K — Requires TD recommendation to MD</span></td></tr>
</tbody></table></div>
</>
),
  },

  // ── vsl-part ──
  'vsl-part': {
    'General Info': () => (
<>

<div className="card"><div className="card-h"><h3>Edit Vessel Particulars</h3></div>
<form id="form-vsl-particulars">
<div className="form-grid">
<div className="fg"><label>Vessel *</label><select required><option value="">Select...</option>{VESSELS.map(v => <option key={v.name}>{v.name}</option>)}</select><div className="err-msg">Required</div></div>
<div className="fg"><label>IMO Number *</label><input type="text" required placeholder="e.g. 9812301" /><div className="err-msg">Required</div></div>
<div className="fg"><label>Flag State *</label><input type="text" required placeholder="e.g. Marshall Islands" /><div className="err-msg">Required</div></div>
<div className="fg"><label>Classification Society *</label><input type="text" required placeholder="e.g. Lloyd's Register" /><div className="err-msg">Required</div></div>
<div className="fg"><label>DWT (MT)</label><input type="number" placeholder="e.g. 47000" /></div>
<div className="fg"><label>Year Built</label><input type="number" placeholder="e.g. 2016" /></div>
<div className="fg"><label>Call Sign</label><input type="text" placeholder="e.g. V7AB2" /></div>
<div className="fg"><label>Official Number</label><input type="text" placeholder="e.g. 12345" /></div>
</div>
<div className="fg"><label>Remarks</label><textarea placeholder="Additional particulars / change notes..."></textarea></div>
<div className="form-actions">
  <button type="button" className="btn btn-ts" onClick={() => validateForm('form-vsl-particulars')}>Save Changes</button>
  <button type="button" className="btn btn-o" onClick={() => toast.success('Particulars draft saved.')}>Save as Draft</button>
</div>
</form></div>
<div className="card"><div className="card-h"><h3>Vessel Group — General Particulars</h3></div>
<div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Type</th><th>IMO</th><th>Flag</th><th>DWT</th><th>Built</th><th>Class</th></tr></thead><tbody>
{VESSELS.map(v => <tr key={v.name}><td><strong>{v.name}</strong></td><td>{v.type}</td><td>{v.imo}</td><td>{v.flag}</td><td>{v.dwt}</td><td>{v.built}</td><td>{v.cls}</td></tr>)}
</tbody></table></div></div>
</>
),
    'Drawings': () => (
<>
<div className="tbl-w"><table><thead><tr><th>Drawing</th><th>Vessel</th><th>Drawing #</th><th>Revision</th><th>Action</th></tr></thead><tbody>
<tr><td>General Arrangement</td><td>MV Pacific Dawn</td><td>GA-001</td><td>Rev C</td><td><button type="button" className="btn btn-o btn-sm">View</button></td></tr>
<tr><td>Docking Plan</td><td>MV Gulf Pioneer</td><td>DP-004</td><td>Rev B</td><td><button type="button" className="btn btn-o btn-sm">View</button></td></tr>
</tbody></table></div>
</>
),
    'Manuals': () => (
<>
<div className="tbl-w"><table><thead><tr><th>Manual</th><th>Vessel</th><th>Version</th><th>Action</th></tr></thead><tbody>
<tr><td>Trim &amp; Stability Booklet</td><td>MV Nordic Spirit</td><td>Rev 3</td><td><button type="button" className="btn btn-o btn-sm">View PDF</button></td></tr>
<tr><td>Cargo Operations Manual</td><td>MV Atlantic Star</td><td>Rev 2</td><td><button type="button" className="btn btn-o btn-sm">View PDF</button></td></tr>
</tbody></table></div>
</>
),
    'Class Docs': () => (
<>
<div className="tbl-w"><table><thead><tr><th>Document</th><th>Vessel</th><th>Class Society</th><th>Status</th></tr></thead><tbody>
<tr><td>Class Survey Status Report</td><td>MV Pacific Dawn</td><td>Lloyd's Register</td><td><St cls="st-ok">Current</St></td></tr>
<tr><td>Class Survey Status Report</td><td>MV Gulf Pioneer</td><td>DNV</td><td><St cls="st-info">Updating (Dry Dock)</St></td></tr>
</tbody></table></div>
</>
),
    'Certificates': () => (
<>
<div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Certificate</th><th>Expiry</th><th>Status</th></tr></thead><tbody>
<tr><td>MV Pacific Dawn</td><td>Cargo Ship Safety Construction</td><td>2026-09-15</td><td><St cls="st-warn">Renewal Due</St></td></tr>
<tr><td>MV Atlantic Star</td><td>Cargo Ship Safety Equipment</td><td>2028-04-10</td><td><St cls="st-ok">Valid</St></td></tr>
</tbody></table></div>
</>
),
  },

  // ── tech-docs ──
  'tech-docs': {
    'ISM Docs': () => (
<>

<div className="card"><div className="card-h"><h3>Upload Technical Document</h3></div>
<form id="form-tech-doc">
<div className="form-grid">
<div className="fg"><label>Vessel *</label><select required><option value="">Select...</option><option>Fleet-wide</option>{VESSELS.map(v => <option key={v.name}>{v.name}</option>)}</select><div className="err-msg">Required</div></div>
<div className="fg"><label>Document Type *</label><select required><option value="">Select...</option><option>ISM Doc</option><option>SMS Manual</option><option>Drawing</option><option>Circular</option></select><div className="err-msg">Required</div></div>
<div className="fg"><label>Document Title *</label><input type="text" required placeholder="e.g. Emergency Response Procedure Rev 5" /><div className="err-msg">Required</div></div>
<div className="fg"><label>File Upload *</label><input type="file" required /><div className="err-msg">Required</div></div>
<div className="fg"><label>Version / Revision *</label><input type="text" required placeholder="e.g. Rev 5" /><div className="err-msg">Required</div></div>
<div className="fg"><label>Effective Date *</label><input type="date" required /><div className="err-msg">Required</div></div>
</div>
<div className="fg"><label>Description / Change Notes</label><textarea placeholder="Summary of document purpose or revision notes..."></textarea></div>
<div className="form-actions">
  <button type="button" className="btn btn-ts" onClick={() => validateForm('form-tech-doc')}>Upload Document</button>
  <button type="button" className="btn btn-o" onClick={() => toast.success('Document draft saved.')}>Save as Draft</button>
</div>
</form></div>
<div className="tbl-w"><table><thead><tr><th>Document</th><th>Vessel</th><th>Version</th><th>Uploaded</th></tr></thead><tbody>
<tr><td>ISM Emergency Response Procedure</td><td>Fleet-wide</td><td>Rev 5</td><td>2026-05-10</td></tr>
</tbody></table></div>
</>
),
    'SMS Manuals': () => (
<>
<div className="tbl-w"><table><thead><tr><th>Manual</th><th>Section</th><th>Version</th><th>Action</th></tr></thead><tbody>
<tr><td>Safety Management System Manual</td><td>Technical Maintenance</td><td>Rev 8</td><td><button type="button" className="btn btn-o btn-sm">View</button></td></tr>
</tbody></table></div>
</>
),
    'Drawings': () => (
<>
<div className="tbl-w"><table><thead><tr><th>Drawing</th><th>Vessel</th><th>Category</th><th>Action</th></tr></thead><tbody>
<tr><td>Fire Control Plan</td><td>MV Pacific Dawn</td><td>Safety</td><td><button type="button" className="btn btn-o btn-sm">View</button></td></tr>
</tbody></table></div>
</>
),
    'Circulars': () => (
<>
<div className="tbl-w"><table><thead><tr><th>Circular #</th><th>Subject</th><th>Issued</th><th>Applicable To</th></tr></thead><tbody>
<tr><td>TC-2026-014</td><td>MARPOL Annex VI Sulphur Cap Compliance Update</td><td>2026-06-01</td><td>Fleet-wide</td></tr>
<tr><td>TC-2026-011</td><td>CII Rating Improvement Guidance</td><td>2026-05-15</td><td>MV Nordic Spirit</td></tr>
</tbody></table></div>
</>
),
  },

  // ── env-rec ──
  'env-rec': {
    'ORB': () => (
<>

<div className="card"><div className="card-h"><h3>ORB Entry Form</h3></div>
<form id="form-orb">
<div className="form-grid">
<div className="fg"><label>Vessel *</label><select required><option value="">Select...</option>{VESSELS.map(v => <option key={v.name}>{v.name}</option>)}</select><div className="err-msg">Required</div></div>
<div className="fg"><label>Operation Code *</label><select required><option value="">Select...</option><option>Code A — Ballasting Fuel Tanks</option><option>Code C — Bilge Water Discharge</option><option>Code H — Sludge Discharge</option></select><div className="err-msg">Required</div></div>
<div className="fg"><label>Date *</label><input type="date" required /><div className="err-msg">Required</div></div>
<div className="fg"><label>Position</label><input type="text" placeholder="e.g. 12°45'N 044°22'E" /></div>
<div className="fg"><label>Quantity (m³) *</label><input type="number" required placeholder="e.g. 4.2" /><div className="err-msg">Required</div></div>
<div className="fg"><label>Recorded By *</label><input type="text" required placeholder="e.g. C/E Santos" /><div className="err-msg">Required</div></div>
</div>
<div className="fg"><label>Remarks *</label><textarea required placeholder="Operation details, reception facility, receipt number..."></textarea><div className="err-msg">Required</div></div>
<div className="fg">
  <label>Evidence</label>
  <label className="btn btn-o btn-sm" style={{ cursor: 'pointer' }}>Upload Receipt / Photos<input type="file" accept=".pdf,image/*" multiple hidden /></label>
</div>
<div className="form-actions">
  <button type="button" className="btn btn-ts" onClick={() => validateForm('form-orb')}>Save ORB Entry</button>
  <button type="button" className="btn btn-o" onClick={() => toast.success('ORB draft saved.')}>Save as Draft</button>
</div>
</form></div>
<div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Last Entry</th><th>Code</th><th>Status</th></tr></thead><tbody>
<tr><td>MV Pacific Dawn</td><td>2026-06-28</td><td>Code H</td><td><St cls="st-ok">Current</St></td></tr>
</tbody></table></div>
</>
),
    'GRB': () => (
<>

<div className="card"><div className="card-h"><h3>GRB Entry Form</h3></div>
<form id="form-grb">
<div className="form-grid">
<div className="fg"><label>Vessel *</label><select required><option value="">Select...</option>{VESSELS.map(v => <option key={v.name}>{v.name}</option>)}</select><div className="err-msg">Required</div></div>
<div className="fg"><label>Garbage Category *</label><select required><option value="">Select...</option><option>Plastics</option><option>Food Waste</option><option>Domestic Waste</option><option>Cooking Oil</option><option>Operational Waste</option></select><div className="err-msg">Required</div></div>
<div className="fg"><label>Date *</label><input type="date" required /><div className="err-msg">Required</div></div>
<div className="fg"><label>Quantity (m³) *</label><input type="number" required placeholder="e.g. 0.5" /><div className="err-msg">Required</div></div>
<div className="fg"><label>Disposal Method *</label><select required defaultValue=""><option value="">Select...</option><option>Discharge to Port Reception</option><option>Incineration</option><option>Discharge to Sea (per MARPOL limits)</option></select><div className="err-msg">Required</div></div>
<div className="fg"><label>Recorded By *</label><input type="text" required placeholder="e.g. C/E Santos" /><div className="err-msg">Required</div></div>
</div>
<div className="fg"><label>Remarks *</label><textarea required placeholder="Disposal details, facility name, receipt number..."></textarea><div className="err-msg">Required</div></div>
<div className="fg">
  <label>Evidence</label>
  <label className="btn btn-o btn-sm" style={{ cursor: 'pointer' }}>Upload Receipt / Photos<input type="file" accept=".pdf,image/*" multiple hidden /></label>
</div>
<div className="form-actions">
  <button type="button" className="btn btn-ts" onClick={() => validateForm('form-grb')}>Save GRB Entry</button>
  <button type="button" className="btn btn-o" onClick={() => toast.success('GRB draft saved.')}>Save as Draft</button>
</div>
</form></div>
<div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Last Entry</th><th>Category</th><th>Status</th></tr></thead><tbody>
<tr><td>MV Atlantic Star</td><td>2026-06-27</td><td>Domestic Waste</td><td><St cls="st-ok">Current</St></td></tr>
</tbody></table></div>
</>
),
    'CII Records': () => (
<>
<div className="tbl-w"><table><thead><tr><th>Vessel</th><th>CII Rating</th><th>AER</th><th>Trend</th></tr></thead><tbody>
<tr><td>MV Pacific Dawn</td><td><St cls="st-ok">B</St></td><td>4.2</td><td>Stable</td></tr>
<tr><td>MV Nordic Spirit</td><td><St cls="st-warn">C</St></td><td>5.8</td><td>Declining</td></tr>
</tbody></table></div>
</>
),
    'SEEMP': () => (
<>
<div className="tbl-w"><table><thead><tr><th>Vessel</th><th>SEEMP Version</th><th>Last Reviewed</th><th>Status</th></tr></thead><tbody>
<tr><td>MV Nordic Spirit</td><td>Part III Rev 2</td><td>2026-03-01</td><td><St cls="st-warn">Revision Required (CII C)</St></td></tr>
<tr><td>MV Pacific Dawn</td><td>Part III Rev 1</td><td>2025-11-15</td><td><St cls="st-ok">Current</St></td></tr>
</tbody></table></div>
</>
),
    'MARPOL': () => (
<>
<div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Annex</th><th>Compliance Status</th><th>Last Audit</th></tr></thead><tbody>
<tr><td>MV Pacific Dawn</td><td>Annex VI (Air Pollution)</td><td><St cls="st-ok">Compliant</St></td><td>2026-04-01</td></tr>
<tr><td>MV Gulf Pioneer</td><td>Annex I (Oil Pollution)</td><td><St cls="st-ok">Compliant</St></td><td>2026-05-10</td></tr>
</tbody></table></div>
</>
),
  },

  // ── inspections ──
  'inspections': {
    'PSC': () => (
<>

<div className="card"><div className="card-h"><h3>Log Inspection Finding</h3></div>
<form id="form-inspection">
<div className="form-grid">
<div className="fg"><label>Vessel *</label><select required><option value="">Select...</option>{VESSELS.map(v => <option key={v.name}>{v.name}</option>)}</select><div className="err-msg">Required</div></div>
<div className="fg"><label>Inspection Type *</label><select required><option value="">Select...</option><option>PSC</option><option>Flag State</option><option>Vetting</option><option>Internal</option><option>Condition Survey</option></select><div className="err-msg">Required</div></div>
<div className="fg"><label>Port / Location *</label><input type="text" required placeholder="e.g. Rotterdam" /><div className="err-msg">Required</div></div>
<div className="fg"><label>Date *</label><input type="date" required /><div className="err-msg">Required</div></div>
<div className="fg"><label>Deficiency Code</label><input type="text" placeholder="e.g. 07118" /></div>
<div className="fg"><label>Severity *</label><select required defaultValue=""><option value="">Select...</option><option>Observation</option><option>Deficiency</option><option>Detainable</option></select><div className="err-msg">Required</div></div>
</div>
<div className="fg"><label>Finding Description *</label><textarea required placeholder="Describe the finding..."></textarea><div className="err-msg">Required</div></div>
<div className="fg"><label>Immediate Action Taken *</label><textarea required placeholder="What was done / planned to rectify..."></textarea><div className="err-msg">Required</div></div>
<div className="form-grid">
  <div className="fg">
    <label>Submit To *</label>
    <select required defaultValue="">
      <option value="">Select...</option>
      <option>Tech Superintendent (L3)</option>
      <option>Tech Director (L1)</option>
      <option>DPA</option>
    </select>
    <div className="err-msg">Required</div>
  </div>
  <div className="fg">
    <label>Target Rectification Date *</label>
    <input type="date" required />
    <div className="err-msg">Required</div>
  </div>
</div>
<div className="fg">
  <label>Evidence</label>
  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
    <label className="btn btn-o btn-sm" style={{ cursor: 'pointer' }}>Upload Photos<input type="file" accept="image/*" multiple hidden /></label>
    <label className="btn btn-o btn-sm" style={{ cursor: 'pointer' }}>Upload Report<input type="file" accept=".pdf,.doc,.docx" multiple hidden /></label>
  </div>
</div>
<div className="form-actions">
  <button type="button" className="btn btn-ts" onClick={() => validateForm('form-inspection')}>Log Finding</button>
  <button type="button" className="btn btn-o" onClick={() => toast.success('Inspection draft saved.')}>Save as Draft</button>
</div>
</form></div>
<div className="card"><div className="card-h"><h3>PSC Inspections — Vessel Group</h3></div>
<div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Port</th><th>Date</th><th>Deficiencies</th><th>Status</th><th>Action</th></tr></thead><tbody>
<tr><td>MV Atlantic Star</td><td>Fujairah</td><td>Jun 15</td><td>1 (Fire damper)</td><td><St cls="st-warn">Open</St></td><td><ReviewPanel ref_={"PSC-2201"} title={"Fire damper deficiency — MV Atlantic Star (Fujairah PSC)"} reportedBy={"Master Johansson"} level={"Vessel L1"} canClose={true} notes={[{by:'Master Johansson',date:'Jun 15',text:'Deficiency code 07118 — fire damper in engine room not closing fully. Rectified onboard same day, photos submitted.'}]} /></td></tr>
<tr><td>MV Pacific Dawn</td><td>Singapore</td><td>May 28</td><td>0</td><td><St cls="st-ok">Clean</St></td><td><button type="button" className="btn btn-o btn-sm">View</button></td></tr>
</tbody></table></div></div>
</>
),
    'Flag State': () => (
<>
<div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Flag</th><th>Inspection Date</th><th>Findings</th><th>Status</th></tr></thead><tbody>
<tr><td>MV Nordic Spirit</td><td>Panama</td><td>2026-04-10</td><td>0</td><td><St cls="st-ok">Clean</St></td></tr>
<tr><td>MV Gulf Pioneer</td><td>Marshall Islands</td><td>2026-03-22</td><td>1 (minor)</td><td><St cls="st-ok">Closed</St></td></tr>
</tbody></table></div>
</>
),
    'Vetting': () => (
<>
<div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Vetting Inspector</th><th>Date</th><th>Observations</th><th>Status</th></tr></thead><tbody>
<tr><td>MV Nordic Spirit</td><td>Shell SIRE</td><td>2026-05-02</td><td>3 (all minor)</td><td><St cls="st-warn">CAP In Progress</St></td></tr>
<tr><td>MV Pacific Dawn</td><td>BP CDI</td><td>2026-04-18</td><td>1 (minor)</td><td><St cls="st-ok">Closed</St></td></tr>
</tbody></table></div>
</>
),
    'Internal': () => (
<>
<div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Inspector</th><th>Date</th><th>Score</th><th>Status</th></tr></thead><tbody>
<tr><td>MV Atlantic Star</td><td>Tech Superintendent (You)</td><td>2026-06-01</td><td>92/100</td><td><St cls="st-ok">Complete</St></td></tr>
</tbody></table></div>
</>
),
    'Condition Survey': () => (
<>
<div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Surveyor</th><th>Date</th><th>Purpose</th><th>Status</th></tr></thead><tbody>
<tr><td>MV Gulf Pioneer</td><td>DNV Surveyor</td><td>2026-06-13</td><td>Dry Dock Special Survey</td><td><St cls="st-info">In Progress</St></td></tr>
</tbody></table></div>
</>
),
  },

  // ── audit-mgmt ──
  'audit-mgmt': {
    'ISM Audits': () => (
<>
<div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Audit Type</th><th>Date</th><th>Auditor</th><th>Status</th></tr></thead><tbody>
<tr><td>MV Pacific Dawn</td><td>Internal ISM Audit</td><td>2026-05-20</td><td>DPA Office</td><td><St cls="st-ok">Complete</St></td></tr>
<tr><td>MV Nordic Spirit</td><td>External ISM Audit</td><td>2026-07-15</td><td>DNV</td><td><St cls="st-warn">Scheduled</St></td></tr>
</tbody></table></div>
</>
),
    'Findings': () => (
<>

<div className="card"><div className="card-h"><h3>Log Audit Finding</h3></div>
<form id="form-audit-finding">
<div className="form-grid">
<div className="fg"><label>Vessel *</label><select required><option value="">Select...</option>{VESSELS.map(v => <option key={v.name}>{v.name}</option>)}</select><div className="err-msg">Required</div></div>
<div className="fg"><label>Audit Reference *</label><input type="text" required placeholder="e.g. ISM-2026-014" /><div className="err-msg">Required</div></div>
<div className="fg"><label>Category *</label><select required><option value="">Select...</option><option>Major NC</option><option>Minor NC</option><option>Observation</option></select><div className="err-msg">Required</div></div>
<div className="fg"><label>Date *</label><input type="date" required /><div className="err-msg">Required</div></div>
</div>
<div className="fg"><label>Finding Description *</label><textarea required placeholder="Describe the audit finding..."></textarea><div className="err-msg">Required</div></div>
<div className="fg"><label>Corrective Action Required *</label><textarea required placeholder="Recommended corrective action..."></textarea><div className="err-msg">Required</div></div>
<div className="form-grid">
  <div className="fg">
    <label>Assign To *</label>
    <select required defaultValue="">
      <option value="">Select...</option>
      <option>Tech Superintendent (L3)</option>
      <option>Tech Officer (L4)</option>
      <option>Vessel Master / C/E</option>
      <option>DPA</option>
    </select>
    <div className="err-msg">Required</div>
  </div>
  <div className="fg">
    <label>Due Date *</label>
    <input type="date" required />
    <div className="err-msg">Required</div>
  </div>
</div>
<div className="fg">
  <label>Evidence</label>
  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
    <label className="btn btn-o btn-sm" style={{ cursor: 'pointer' }}>Upload Photos<input type="file" accept="image/*" multiple hidden /></label>
    <label className="btn btn-o btn-sm" style={{ cursor: 'pointer' }}>Upload Documents<input type="file" accept=".pdf,.doc,.docx" multiple hidden /></label>
  </div>
</div>
<div className="form-actions">
  <button type="button" className="btn btn-ts" onClick={() => validateForm('form-audit-finding')}>Save Finding</button>
  <button type="button" className="btn btn-o" onClick={() => toast.success('Finding draft saved.')}>Save as Draft</button>
</div></form></div>
<div className="card"><div className="card-h"><h3>Open Audit Findings</h3></div>
<div className="tbl-w"><table><thead><tr><th>Finding #</th><th>Vessel</th><th>Audit</th><th>Category</th><th>Description</th><th>Due Date</th><th>Status</th><th>Action</th></tr></thead><tbody>
<tr><td>AF-0145</td><td>MV Pacific Dawn</td><td>ISM-2026-014</td><td><St cls="st-warn">Minor NC</St></td><td>Fire drill records incomplete — Jun drill not logged in ISM system</td><td>Jul 15</td><td><St cls="st-warn">Open</St></td><td><ReviewPanel ref_={"AF-0145"} title={"Fire drill records incomplete — MV Pacific Dawn"} reportedBy={"DPA Office"} level={"Auditor"} canClose={true} notes={[{by:'DPA Office',date:'May 20',text:'During internal ISM audit, found Jun fire drill not logged. Master confirmed drill was conducted but record not entered into system.'}]} /></td></tr>
<tr><td>AF-0146</td><td>MV Nordic Spirit</td><td>ISM-2026-015</td><td><St cls="st-err">Major NC</St></td><td>Critical spares list not updated after ME overhaul</td><td>Aug 15</td><td><St cls="st-warn">Open</St></td><td><ReviewPanel ref_={"AF-0146"} title={"Critical spares list not updated — MV Nordic Spirit"} reportedBy={"DNV Auditor"} level={"Class Society"} canClose={false} escalateTo={"Tech Director (L1) + DPA"} notes={[{by:'DNV Auditor',date:'Jun 20',text:'Major NC raised: Critical spares inventory does not reflect current ME configuration after 2025 overhaul. ISM Code 10.3 non-compliance.'}]} /></td></tr>
</tbody></table></div></div>
</>
),
    'CAP': () => (
<>

<div className="card"><div className="card-h"><h3>Corrective Action Plans — Active</h3></div>
<div className="tbl-w"><table><thead><tr><th>CAP #</th><th>Vessel</th><th>Finding Ref</th><th>Root Cause</th><th>Action</th><th>Assigned To</th><th>Due</th><th>Progress</th><th>Status</th></tr></thead><tbody>
<tr><td>CAP-088</td><td>MV Pacific Dawn</td><td>AF-0145</td><td>Crew unfamiliar with ISM log entry procedure</td><td>Retrain Master and officers on ISM record-keeping; add drill logging to bridge checklist</td><td>Tech Officer Bautista</td><td>Jul 15</td><td><div className="prog" style={{width:'80px'}}><div className="prog-f" style={{width:'60%',background:'var(--ts)'}}></div></div></td><td><St cls="st-warn">In Progress</St></td></tr>
<tr><td>CAP-089</td><td>MV Nordic Spirit</td><td>AF-0146</td><td>No procedure to update spares list post-overhaul</td><td>1) Update critical spares list immediately. 2) Create SOP for post-overhaul spares review. 3) Verify against OEM requirements</td><td>Tech Officer Osei + C/E Nilsson</td><td>Aug 15</td><td><div className="prog" style={{width:'80px'}}><div className="prog-f" style={{width:'25%',background:'var(--warn)'}}></div></div></td><td><St cls="st-warn">In Progress</St></td></tr>
<tr><td>CAP-085</td><td>MV Gulf Pioneer</td><td>AF-0140</td><td>Bilge well high-level alarm bypass not properly documented</td><td>Remove bypass, restore alarm, document in change management log per ISM 10.2</td><td>C/E Haddad</td><td>Jun 30</td><td><div className="prog" style={{width:'80px'}}><div className="prog-f" style={{width:'100%',background:'var(--ok)'}}></div></div></td><td><St cls="st-ok">Complete</St></td></tr>
</tbody></table></div></div>
</>
),
    'Close-Out': () => (
<>

<div className="card"><div className="card-h"><h3>Audit Close-Out Records</h3></div>
<div className="tbl-w"><table><thead><tr><th>Close-Out #</th><th>Vessel</th><th>Original Finding</th><th>CAP Ref</th><th>Verified By</th><th>Close Date</th><th>Effectiveness</th></tr></thead><tbody>
<tr><td>CLO-072</td><td>MV Gulf Pioneer</td><td>AF-0140 — Bilge alarm bypass</td><td>CAP-085</td><td>Tech Superintendent (You)</td><td>Jun 30</td><td><St cls="st-ok">Effective</St></td></tr>
<tr><td>CLO-071</td><td>MV Atlantic Star</td><td>AF-0138 — SOPEP equipment shortage</td><td>CAP-082</td><td>Tech Superintendent (You)</td><td>Jun 15</td><td><St cls="st-ok">Effective</St></td></tr>
<tr><td>CLO-070</td><td>MV Pacific Dawn</td><td>AF-0135 — Lifeboat winch brake test overdue</td><td>CAP-079</td><td>DPA + Tech Superintendent</td><td>May 28</td><td><St cls="st-ok">Effective</St></td></tr>
</tbody></table></div></div>
</>
),
  },

  // ── ncrs ──
  'ncrs': {
    'Open NCRs': NcrOpenTab,
    'Closed NCRs': () => (
<>

<div className="card"><div className="card-h"><h3>Closed NCRs — Last 12 Months</h3></div>
<div className="tbl-w"><table><thead><tr><th>NCR #</th><th>Vessel</th><th>Source</th><th className="td-long">Description</th><th>Severity</th><th>Closed Date</th><th>Days Open</th></tr></thead><tbody>
<tr><td>NCR-0082</td><td>MV Atlantic Star</td><td>PSC Inspection</td><td className="td-long" title="Emergency generator start failure during drill">Emergency generator start failure during drill</td><td><St cls="st-err">Major</St></td><td>May 15</td><td>21</td></tr>
<tr><td>NCR-0079</td><td>MV Gulf Pioneer</td><td>Internal Audit</td><td className="td-long" title="SOPEP equipment incomplete — absorbent pads shortage">SOPEP equipment incomplete — absorbent pads shortage</td><td><St cls="st-warn">Minor</St></td><td>Apr 20</td><td>14</td></tr>
<tr><td>NCR-0075</td><td>MV Pacific Dawn</td><td>Vetting</td><td className="td-long" title="Mooring rope condition — 2 ropes below standard">Mooring rope condition — 2 ropes below standard</td><td><St cls="st-warn">Minor</St></td><td>Mar 10</td><td>28</td></tr>
</tbody></table></div></div>
</>
),
    'Root Cause': () => (
<>

<div className="card"><div className="card-h"><h3>Root Cause Analysis — Active Investigations</h3></div>
<div className="tbl-w"><table><thead><tr><th>NCR #</th><th>Vessel</th><th className="td-long">Finding</th><th>Method</th><th className="td-long">Root Cause Identified</th><th>Analyst</th><th>Status</th></tr></thead><tbody>
<tr><td>NCR-0088</td><td>MV Pacific Dawn</td><td className="td-long">PMS trigger failure — davit load test</td><td>5 Why Analysis</td><td className="td-long" title="PMS job template missing counter-based trigger; only time-based set. QA check on PMS templates not in procedure.">PMS job template missing counter-based trigger; only time-based set. QA check on PMS templates not in procedure.</td><td>Tech Officer Bautista</td><td><St cls="st-ok">Complete</St></td></tr>
<tr><td>NCR-0089</td><td>MV Nordic Spirit</td><td className="td-long">Critical spares list outdated</td><td>Fishbone Diagram</td><td className="td-long" title="No SOP exists for post-overhaul spares review. Handover between yard and ship incomplete.">No SOP exists for post-overhaul spares review. Handover between yard and ship incomplete.</td><td>Tech Officer Osei</td><td><St cls="st-warn">In Progress</St></td></tr>
</tbody></table></div></div>
</>
),
    'Corrective Actions': () => (
<>

<div className="card"><div className="card-h"><h3>Corrective Action Register</h3></div>
<div className="tbl-w"><table><thead><tr><th>CA #</th><th>NCR Ref</th><th>Vessel</th><th className="td-long">Action Description</th><th>Assigned To</th><th>Due Date</th><th>Status</th><th>Verified</th></tr></thead><tbody>
<tr><td>CA-201</td><td>NCR-0088</td><td>MV Pacific Dawn</td><td className="td-long" title="Review all PMS job templates for correct trigger types; add counter-based triggers where applicable">Review all PMS job templates for correct trigger types; add counter-based triggers where applicable</td><td>Tech Officer Bautista</td><td>Jul 15</td><td><St cls="st-warn">In Progress</St></td><td>—</td></tr>
<tr><td>CA-202</td><td>NCR-0088</td><td>Fleet-wide</td><td className="td-long" title="Create QA procedure for PMS template validation — annual review of all trigger logics">Create QA procedure for PMS template validation — annual review of all trigger logics</td><td>Tech Superintendent (You)</td><td>Jul 30</td><td><St cls="st-info">Planned</St></td><td>—</td></tr>
<tr><td>CA-203</td><td>NCR-0089</td><td>MV Nordic Spirit</td><td className="td-long" title="Update critical spares list per current ME config; cross-reference with OEM recommendation">Update critical spares list per current ME config; cross-reference with OEM recommendation</td><td>C/E Nilsson + Tech Officer Osei</td><td>Aug 01</td><td><St cls="st-warn">In Progress</St></td><td>—</td></tr>
<tr><td>CA-204</td><td>NCR-0089</td><td>Fleet-wide</td><td className="td-long" title="Draft SOP: Post-overhaul critical spares review checklist">Draft SOP: Post-overhaul critical spares review checklist</td><td>Tech Superintendent (You)</td><td>Aug 15</td><td><St cls="st-info">Planned</St></td><td>—</td></tr>
</tbody></table></div></div>
</>
),
  },

  // ── tech-reports ──
  'tech-reports': {
    'Fleet Tech Summary': () => (
<>

<div className="kpi-g">
  <div className="kpi"><div className="kl">Fleet PMS Compliance</div><div className="kv" style={{color:'var(--ok)'}}>94.2%</div><div className="kc kc-up">+1.8% vs last month</div></div>
  <div className="kpi"><div className="kl">Open Defects</div><div className="kv" style={{color:'var(--warn)'}}>12</div><div className="kc kc-dn">+3 vs last month</div></div>
  <div className="kpi"><div className="kl">Overdue Jobs</div><div className="kv" style={{color:'var(--err)'}}>8</div><div className="kc kc-dn">Target: 0</div></div>
  <div className="kpi"><div className="kl">Active Repair Orders</div><div className="kv">5</div><div className="kc kc-n">Total value: $312K</div></div>
</div>
<div className="card"><div className="card-h"><h3>Fleet Technical Summary — June 2026</h3></div>
<div className="tbl-w"><table><thead><tr><th>Vessel</th><th>PMS %</th><th>Open Defects</th><th>Overdue Jobs</th><th>Active ROs</th><th>Class Status</th><th>Next Survey</th><th>Overall</th></tr></thead><tbody>
<tr><td><strong>MV Pacific Dawn</strong></td><td>96.1%</td><td>3</td><td>2</td><td>2</td><td><St cls="st-ok">Clean</St></td><td>Mar 2027</td><td><St cls="st-ok">Good</St></td></tr>
<tr><td><strong>MV Atlantic Star</strong></td><td>94.8%</td><td>2</td><td>1</td><td>1</td><td><St cls="st-ok">Clean</St></td><td>Oct 2027</td><td><St cls="st-ok">Good</St></td></tr>
<tr><td><strong>MV Nordic Spirit</strong></td><td>91.2%</td><td>4</td><td>3</td><td>1</td><td><St cls="st-warn">1 Condition</St></td><td>Aug 2027</td><td><St cls="st-warn">Attention</St></td></tr>
<tr><td><strong>MV Gulf Pioneer</strong></td><td>93.5%</td><td>3</td><td>2</td><td>1</td><td><St cls="st-ok">Clean</St></td><td>Jun 2029</td><td><St cls="st-ok">Good</St></td></tr>
</tbody></table></div></div>
</>
),
    'PMS Reports': () => (
<>

<div className="card"><div className="card-h"><h3>PMS Compliance Trend — 6 Month</h3></div>
<ChartPh label={'PMS Compliance Chart: Jan 91.5% → Feb 92.1% → Mar 93.0% → Apr 93.5% → May 93.8% → Jun 94.2%'}/></div>
<div className="card"><div className="card-h"><h3>PMS Jobs by System Group</h3></div>
<div className="tbl-w"><table><thead><tr><th>System Group</th><th>Total Jobs</th><th>Completed</th><th>Due</th><th>Overdue</th><th>Compliance %</th></tr></thead><tbody>
<tr><td>Main Engine</td><td>48</td><td>44</td><td>3</td><td>1</td><td>91.7%</td></tr>
<tr><td>Auxiliary Engines</td><td>36</td><td>35</td><td>1</td><td>0</td><td>97.2%</td></tr>
<tr><td>Deck Machinery</td><td>24</td><td>22</td><td>1</td><td>1</td><td>91.7%</td></tr>
<tr><td>Safety Equipment</td><td>60</td><td>56</td><td>2</td><td>2</td><td>93.3%</td></tr>
<tr><td>Navigation</td><td>18</td><td>18</td><td>0</td><td>0</td><td>100%</td></tr>
<tr><td>Hull &amp; Structure</td><td>12</td><td>10</td><td>1</td><td>1</td><td>83.3%</td></tr>
</tbody></table></div></div>
</>
),
    'Defect Analysis': () => (
<>

<div className="card"><div className="card-h"><h3>Defect Trend Analysis — Last 6 Months</h3></div>
<ChartPh label={'Defect Trend: Jan (8) → Feb (6) → Mar (9) → Apr (7) → May (10) → Jun (12)'}/></div>
<div className="card"><div className="card-h"><h3>Defects by System &amp; Severity</h3></div>
<div className="tbl-w"><table><thead><tr><th>System</th><th>Critical</th><th>Major</th><th>Minor</th><th>Total</th><th>MTTR (days)</th></tr></thead><tbody>
<tr><td>Main Engine</td><td>1</td><td>2</td><td>1</td><td>4</td><td>8.5</td></tr>
<tr><td>Deck Machinery</td><td>0</td><td>1</td><td>2</td><td>3</td><td>5.2</td></tr>
<tr><td>Steering Gear</td><td>1</td><td>0</td><td>0</td><td>1</td><td>3.0</td></tr>
<tr><td>Safety Equipment</td><td>0</td><td>1</td><td>1</td><td>2</td><td>4.5</td></tr>
<tr><td>Aux Systems</td><td>0</td><td>0</td><td>2</td><td>2</td><td>2.8</td></tr>
</tbody></table></div></div>
</>
),
    'KPI Dashboard': () => (
<>

<div className="kpi-g">
  <div className="kpi"><div className="kl">PMS Compliance</div><div className="kv" style={{color:'var(--ok)'}}>94.2%</div><div className="kc kc-up">Target: 95%</div></div>
  <div className="kpi"><div className="kl">Defect Resolution MTTR</div><div className="kv">6.2 days</div><div className="kc kc-up">-1.3 days vs target</div></div>
  <div className="kpi"><div className="kl">Class Condition Compliance</div><div className="kv" style={{color:'var(--warn)'}}>75%</div><div className="kc kc-dn">1 open condition (MV Nordic Spirit)</div></div>
  <div className="kpi"><div className="kl">OPEX vs Budget</div><div className="kv" style={{color:'var(--ok)'}}>97.8%</div><div className="kc kc-up">Under budget</div></div>
</div>
<div className="card"><div className="card-h"><h3>Technical KPIs by Vessel — June 2026</h3></div>
<div className="tbl-w"><table><thead><tr><th>KPI</th><th>Target</th><th>MV Pacific Dawn</th><th>MV Atlantic Star</th><th>MV Nordic Spirit</th><th>MV Gulf Pioneer</th><th>Fleet Avg</th></tr></thead><tbody>
<tr><td>PMS Compliance (%)</td><td>95%</td><td style={{color:'var(--ok)'}}>96.1%</td><td style={{color:'var(--ok)'}}>94.8%</td><td style={{color:'var(--err)'}}>91.2%</td><td style={{color:'var(--ok)'}}>93.5%</td><td>94.2%</td></tr>
<tr><td>Defect MTTR (days)</td><td>&lt;7</td><td>5.8</td><td>4.2</td><td>8.5</td><td>6.1</td><td>6.2</td></tr>
<tr><td>Open Defects</td><td>&lt;3</td><td>3</td><td>2</td><td style={{color:'var(--err)'}}>4</td><td>3</td><td>3.0</td></tr>
<tr><td>Overdue Jobs</td><td>0</td><td style={{color:'var(--err)'}}>2</td><td style={{color:'var(--err)'}}>1</td><td style={{color:'var(--err)'}}>3</td><td style={{color:'var(--err)'}}>2</td><td>2.0</td></tr>
<tr><td>OPEX Budget Adherence</td><td>100%</td><td>98.2%</td><td>96.5%</td><td style={{color:'var(--err)'}}>103.1%</td><td>93.4%</td><td>97.8%</td></tr>
</tbody></table></div></div>
</>
),
  },

  // ── analytics ──
  'analytics': {
    'Fleet Performance': () => (
<>

<div className="kpi-g">
  <div className="kpi"><div className="kl">Fleet Availability</div><div className="kv" style={{color:'var(--ok)'}}>97.8%</div><div className="kc kc-up">+0.5% YoY</div></div>
  <div className="kpi"><div className="kl">Technical Off-hire (YTD)</div><div className="kv">18 hours</div><div className="kc kc-up">-12h vs last year</div></div>
  <div className="kpi"><div className="kl">Fleet CII Average</div><div className="kv" style={{color:'var(--warn)'}}>B+</div><div className="kc kc-n">Target: B or better</div></div>
  <div className="kpi"><div className="kl">OPEX per Vessel/Day</div><div className="kv">$6,420</div><div className="kc kc-up">-$180 vs budget</div></div>
</div>
<div className="card"><div className="card-h"><h3>Fleet Performance Matrix — H1 2026</h3></div>
<div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Availability %</th><th>Off-hire Hours</th><th>PMS Compliance</th><th>CII Rating</th><th>OPEX/Day</th><th>Overall Score</th></tr></thead><tbody>
<tr><td><strong>MV Pacific Dawn</strong></td><td>98.5%</td><td>6</td><td>96.1%</td><td><St cls="st-ok">B</St></td><td>$5,980</td><td><St cls="st-ok">Excellent</St></td></tr>
<tr><td><strong>MV Atlantic Star</strong></td><td>99.1%</td><td>0</td><td>94.8%</td><td><St cls="st-ok">B</St></td><td>$6,120</td><td><St cls="st-ok">Excellent</St></td></tr>
<tr><td><strong>MV Nordic Spirit</strong></td><td>96.2%</td><td>12</td><td>91.2%</td><td><St cls="st-warn">C</St></td><td>$7,240</td><td><St cls="st-warn">Needs Attention</St></td></tr>
<tr><td><strong>MV Gulf Pioneer</strong></td><td>94.5%</td><td>0</td><td>93.5%</td><td><St cls="st-ok">B</St></td><td>$6,340</td><td><St cls="st-ok">Good (in dry dock)</St></td></tr>
</tbody></table></div></div>
</>
),
    'OPEX Trends': () => (
<>

<div className="card"><div className="card-h"><h3>OPEX Trend — 12 Month Rolling</h3></div>
<OpexTrendChart />
</div>
<div className="card"><div className="card-h"><h3>Monthly OPEX Values</h3></div>
<div className="tbl-w"><table><thead><tr><th>Month</th><th>OPEX</th><th>vs Prev</th><th>Month</th><th>OPEX</th><th>vs Prev</th></tr></thead><tbody>
<tr><td>Jul'25</td><td>$782K</td><td>—</td><td>Jan'26</td><td>$756K</td><td style={{color:'var(--ok)'}}>-$89K</td></tr>
<tr><td>Aug</td><td>$795K</td><td style={{color:'var(--err)'}}>+$13K</td><td>Feb</td><td>$772K</td><td style={{color:'var(--err)'}}>+$16K</td></tr>
<tr><td>Sep</td><td>$768K</td><td style={{color:'var(--ok)'}}>-$27K</td><td>Mar</td><td>$788K</td><td style={{color:'var(--err)'}}>+$16K</td></tr>
<tr><td>Oct</td><td>$801K</td><td style={{color:'var(--err)'}}>+$33K</td><td>Apr</td><td>$801K</td><td style={{color:'var(--err)'}}>+$13K</td></tr>
<tr><td>Nov</td><td>$812K</td><td style={{color:'var(--err)'}}>+$11K</td><td>May</td><td>$815K</td><td style={{color:'var(--err)'}}>+$14K</td></tr>
<tr><td>Dec</td><td>$845K</td><td style={{color:'var(--err)'}}>+$33K</td><td>Jun</td><td>$798K</td><td style={{color:'var(--ok)'}}>-$17K</td></tr>
</tbody></table></div></div>
<div className="card"><div className="card-h"><h3>OPEX Breakdown by Category — H1 2026</h3></div>
<div className="tbl-w"><table><thead><tr><th>Category</th><th>Budget</th><th>Actual</th><th>Variance</th><th>% of Total</th></tr></thead><tbody>
<tr><td>Running Costs</td><td>$1,420,000</td><td>$1,385,000</td><td style={{color:'var(--ok)'}}>-$35,000</td><td>28%</td></tr>
<tr><td>Repair &amp; Maintenance</td><td>$1,180,000</td><td>$1,210,000</td><td style={{color:'var(--err)'}}>+$30,000</td><td>24%</td></tr>
<tr><td>Spares &amp; Stores</td><td>$890,000</td><td>$872,000</td><td style={{color:'var(--ok)'}}>-$18,000</td><td>18%</td></tr>
<tr><td>Lube Oil</td><td>$620,000</td><td>$598,000</td><td style={{color:'var(--ok)'}}>-$22,000</td><td>12%</td></tr>
<tr><td>Class &amp; Surveys</td><td>$340,000</td><td>$355,000</td><td style={{color:'var(--err)'}}>+$15,000</td><td>7%</td></tr>
<tr><td>Other Technical</td><td>$550,000</td><td>$510,000</td><td style={{color:'var(--ok)'}}>-$40,000</td><td>11%</td></tr>
</tbody></table></div></div>
</>
),
    'Downtime Analysis': () => (
<>

<div className="card"><div className="card-h"><h3>Technical Downtime — H1 2026</h3></div>
<div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Incident</th><th>System</th><th>Duration</th><th>Root Cause</th><th>Cost Impact</th></tr></thead><tbody>
<tr><td>MV Pacific Dawn</td><td>ME Unit #3 blow-by</td><td>Main Engine</td><td>6 hours</td><td>Piston ring wear — scheduled replacement</td><td>$12,500 (repair) + $8,000 (off-hire)</td></tr>
<tr><td>MV Nordic Spirit</td><td>Steering gear pump failure</td><td>Steering Gear</td><td>12 hours</td><td>Mechanical seal failure — replaced</td><td>$4,200 (repair) + $18,000 (off-hire)</td></tr>
</tbody></table></div></div>
<div className="card"><div className="card-h"><h3>Downtime by System Category — 12 Month</h3></div>
<div className="tbl-w"><table><thead><tr><th>System</th><th>Incidents</th><th>Total Hours</th><th>Avg MTTR</th><th>Off-hire Cost</th></tr></thead><tbody>
<tr><td>Main Engine</td><td>3</td><td>22</td><td>7.3h</td><td>$28,000</td></tr>
<tr><td>Auxiliary Systems</td><td>2</td><td>8</td><td>4.0h</td><td>$0 (redundancy)</td></tr>
<tr><td>Steering Gear</td><td>1</td><td>12</td><td>12.0h</td><td>$18,000</td></tr>
<tr><td>Deck Machinery</td><td>2</td><td>6</td><td>3.0h</td><td>$4,500</td></tr>
</tbody></table></div></div>
</>
),
    'CII Analytics': () => (
<>

<div className="kpi-g">
  <div className="kpi"><div className="kl">Fleet Avg CII</div><div className="kv" style={{color:'var(--warn)'}}>B+</div><div className="kc kc-n">Target: B or better</div></div>
  <div className="kpi"><div className="kl">Vessels at A/B</div><div className="kv" style={{color:'var(--ok)'}}>3</div></div>
  <div className="kpi"><div className="kl">Vessels at C</div><div className="kv" style={{color:'var(--warn)'}}>1</div><div className="kc kc-dn">MV Nordic Spirit — action needed</div></div>
  <div className="kpi"><div className="kl">Fleet CO2 YTD</div><div className="kv">42,800 MT</div><div className="kc kc-up">-3.2% vs last year</div></div>
</div>
<div className="card"><div className="card-h"><h3>CII Rating by Vessel</h3></div>
<div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Type</th><th>DWT</th><th>CII Score</th><th>Rating</th><th>Trend</th><th>SEEMP Action</th></tr></thead><tbody>
<tr><td><strong>MV Pacific Dawn</strong></td><td>Product Tanker</td><td>47,000</td><td>8.42</td><td><St cls="st-ok">B</St></td><td>↗ Improving</td><td>Continue speed optimization</td></tr>
<tr><td><strong>MV Atlantic Star</strong></td><td>Product Tanker</td><td>50,000</td><td>8.85</td><td><St cls="st-ok">B</St></td><td>→ Stable</td><td>Maintain current performance</td></tr>
<tr><td><strong>MV Nordic Spirit</strong></td><td>Crude Tanker</td><td>110,000</td><td>11.24</td><td><St cls="st-warn">C</St></td><td>↘ Declining</td><td>Reduce laden speed 0.5 kts; hull clean required</td></tr>
<tr><td><strong>MV Gulf Pioneer</strong></td><td>Crude Tanker</td><td>105,000</td><td>9.84</td><td><St cls="st-ok">B</St></td><td>→ Stable</td><td>Monitor post dry dock performance</td></tr>
</tbody></table></div></div>
</>
),
  },

  // ── settings ──
  'settings': {
    'Notifications': () => (
<>
<LimBanner name="Settings"/>

<div className="card"><div className="card-h"><h3>Notification Preferences</h3></div>
<div className="tbl-w"><table><thead><tr><th>Notification Type</th><th>Email</th><th>In-App</th><th>SMS (Critical)</th></tr></thead><tbody>
<tr><td><strong>PMS Job Overdue</strong></td><td><input type="checkbox" defaultChecked /></td><td><input type="checkbox" defaultChecked /></td><td><input type="checkbox" defaultChecked /></td></tr>
<tr><td><strong>Critical Defect Reported</strong></td><td><input type="checkbox" defaultChecked /></td><td><input type="checkbox" defaultChecked /></td><td><input type="checkbox" defaultChecked /></td></tr>
<tr><td><strong>Repair Order Status Change</strong></td><td><input type="checkbox" defaultChecked /></td><td><input type="checkbox" defaultChecked /></td><td><input type="checkbox" /></td></tr>
<tr><td><strong>PR Pending Your Approval</strong></td><td><input type="checkbox" defaultChecked /></td><td><input type="checkbox" defaultChecked /></td><td><input type="checkbox" /></td></tr>
<tr><td><strong>Class Survey Due (30 days)</strong></td><td><input type="checkbox" defaultChecked /></td><td><input type="checkbox" defaultChecked /></td><td><input type="checkbox" /></td></tr>
<tr><td><strong>Dry Dock Milestone</strong></td><td><input type="checkbox" defaultChecked /></td><td><input type="checkbox" defaultChecked /></td><td><input type="checkbox" /></td></tr>
<tr><td><strong>Inspection Scheduled</strong></td><td><input type="checkbox" defaultChecked /></td><td><input type="checkbox" /></td><td><input type="checkbox" /></td></tr>
<tr><td><strong>NCR Raised on Your Vessel</strong></td><td><input type="checkbox" defaultChecked /></td><td><input type="checkbox" defaultChecked /></td><td><input type="checkbox" defaultChecked /></td></tr>
<tr><td><strong>ORB / GRB Entry Overdue</strong></td><td><input type="checkbox" defaultChecked /></td><td><input type="checkbox" defaultChecked /></td><td><input type="checkbox" /></td></tr>
<tr><td><strong>Budget Variance &gt; 10%</strong></td><td><input type="checkbox" defaultChecked /></td><td><input type="checkbox" /></td><td><input type="checkbox" /></td></tr>
</tbody></table></div>
<div style={{marginTop:'14px'}}><button type="button" className="btn btn-ts">Save Notification Preferences</button></div>
</div>
</>
),
    'Appearance': () => (
<>
<LimBanner name="Settings"/>

<div className="card"><div className="card-h"><h3>Appearance Settings</h3></div>
<form id="form-appearance">
<div className="form-grid">
  <div className="fg"><label>Theme</label><select><option>Light (Default)</option><option>Dark</option><option>System</option></select></div>
  <div className="fg"><label>Display Density</label><select><option>Comfortable</option><option>Compact</option></select></div>
  <div className="fg"><label>Date Format</label><select><option>DD MMM YYYY</option><option>MM/DD/YYYY</option><option>YYYY-MM-DD</option></select></div>
  <div className="fg"><label>Timezone</label><select><option>UTC</option><option>Ship Local Time</option><option>Office Local Time (SGT)</option></select></div>
  <div className="fg"><label>Default Vessel View</label><select><option>All Vessels (Fleet)</option>{VESSELS.map(v => <option key={v.name}>{v.name}</option>)}</select></div>
  <div className="fg"><label>Dashboard Refresh Interval</label><select><option>5 minutes</option><option>15 minutes</option><option>30 minutes</option><option>1 hour</option></select></div>
</div>
<div style={{marginTop:'10px'}}><button type="button" className="btn btn-ts">Save Appearance Settings</button></div>
</form></div>
</>
),
  },
};

export default CONTENT_MAP;
