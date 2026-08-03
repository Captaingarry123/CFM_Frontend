import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import toast from 'react-hot-toast';

// ────────────────────────────────────────────────
// STATIC DATA
// ────────────────────────────────────────────────
export const VESSELS = [
  { name: 'MV Pacific Dawn', type: 'Product Tanker', dwt: '47,000', class: "Lloyd's Register", flag: 'Marshall Islands', imo: '9812301', built: 2016, route: 'Singapore → Rotterdam', master: 'Capt. Andersen', co: 'C/O Rivera' },
  { name: 'MV Atlantic Star', type: 'Product Tanker', dwt: '50,000', class: 'Bureau Veritas', flag: 'Liberia', imo: '9812342', built: 2018, route: 'Fujairah → Antwerp', master: 'Capt. Petridis', co: 'C/O Bakker' },
  { name: 'MV Nordic Spirit', type: 'Crude Tanker', dwt: '110,000', class: 'DNV', flag: 'Panama', imo: '9812378', built: 2015, route: 'Ras Tanura → Rotterdam', master: 'Capt. Johansson', co: 'C/O Lindqvist' },
  { name: 'MV Gulf Pioneer', type: 'Crude Tanker', dwt: '105,000', class: 'DNV', flag: 'Marshall Islands', imo: '9812399', built: 2017, route: 'Basra → Busan', master: 'Capt. Al-Sabah', co: 'C/O Hassan' },
];

// ────────────────────────────────────────────────
// HELPERS
// ────────────────────────────────────────────────
export const St = ({ cls, children }) => (
  <span className={`st ${cls}`}><span className="st-d" />{children}</span>
);

export const Ic = ({ name, className = '' }) => (
  <i className={`fa-solid ${name}${className ? ` ${className}` : ''}`} aria-hidden />
);

export const VerifiedIcon = () => (
  <i className="fa-solid fa-circle-check pc-verified-ic" title="Verified" aria-label="Verified" />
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
  <div className="view-banner">VIEW ONLY — {name} is managed by the Technical Wing. Port Captain has read-only access for coordination.</div>
);

/** Header action button + form modal (opens from #pc-ph-actions in page header) */
export const PcFormTrigger = ({
  buttonLabel,
  title,
  formId,
  submitLabel = 'Submit',
  secondaryLabel = 'Cancel',
  children,
}) => {
  const [open, setOpen] = useState(false);
  const [slot, setSlot] = useState(null);

  useEffect(() => {
    setSlot(document.getElementById('pc-ph-actions'));
  }, []);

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

  const handleSubmit = () => {
    if (validateForm(formId)) setOpen(false);
  };

  return (
    <>
      {slot && createPortal(
        <button type="button" className="btn btn-ts" onClick={() => setOpen(true)}>
          {buttonLabel}
        </button>,
        slot
      )}
      {open && createPortal(
        <div
          className="rv-modal-overlay"
          role="presentation"
          onClick={() => setOpen(false)}
        >
          <div
            className="om-form-modal"
            role="dialog"
            aria-modal="true"
            aria-label={title}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="rv-modal-head">
              <h4>{title}</h4>
              <button type="button" className="rv-modal-close" onClick={() => setOpen(false)} aria-label="Close">×</button>
            </div>
            <form
              id={formId}
              className="om-form-modal-body"
              onSubmit={(e) => { e.preventDefault(); handleSubmit(); }}
            >
              {children}
              <div className="om-form-modal-actions">
                <button type="button" className="btn btn-ts" onClick={handleSubmit}>{submitLabel}</button>
                <button type="button" className="btn btn-o" onClick={() => setOpen(false)}>{secondaryLabel}</button>
              </div>
            </form>
          </div>
        </div>,
        document.body
      )}
    </>
  );
};

const VesselOptions = () => (
  <>
    <option value="">— Select —</option>
    {VESSELS.map((v) => <option key={v.name}>{v.name}</option>)}
  </>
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
    toast.error('Please fill in all required fields marked with *');
    return false;
  }
  toast.success('Form submitted successfully! Record saved to DexCentral.');
  return true;
};

// ────────────────────────────────────────────────
// REVIEW PANEL (Port Captain)
// ────────────────────────────────────────────────
export const ReviewPanel = ({
  id,
  title,
  item = '',
  finding = '',
  details = '',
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

  const formId = id || `rp-${Date.now()}`;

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
            aria-label={`Review ${title}`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="rv-modal-head">
              <h4>{title}</h4>
              <button type="button" className="rv-modal-close" onClick={() => setOpen(false)} aria-label="Close">×</button>
            </div>
            <div className="rv-flow">
              <span className="rv-step rv-step-active">1. Review</span>
              <span className="rv-arrow">→</span>
              <span className="rv-step rv-step-next">2. Add Note</span>
              <span className="rv-arrow">→</span>
              <span className="rv-step rv-step-next">3. Close / Instruct / Escalate</span>
            </div>
            {(item || finding || details) && (
              <div className="rv-info-box">
                {item && <div><strong>{item}</strong></div>}
                {finding && <div style={{ marginTop: 6 }}>{finding}</div>}
                {details && <div style={{ marginTop: 6, fontSize: 12 }}>{details}</div>}
              </div>
            )}
            <div id={formId}>
              <div className="rv-note-label">Action Decision *</div>
              <select className="rv-select" required>
                <option value="">— Select Action —</option>
                <option value="close">Close — Issue resolved within Port Captain authority</option>
                <option value="instruct-oo">Instruct Ops Officer (L3-Ops) — Assign operational task</option>
                <option value="instruct-master">Instruct Master (Vessel) — Direct vessel instruction</option>
                <option value="instruct-co">Instruct Chief Officer (Vessel) — Cargo/deck operations</option>
                <option value="instruct-agent">Instruct Port Agent — Shore logistics coordination</option>
                <option value="instruct-stevedore">Instruct Stevedoring Company — Cargo handling operations</option>
                <option value="escalate-om">Escalate to Operations Manager (L2) — Outside PC authority / commercial impact</option>
                <option value="escalate-dpa">Escalate to DPA — Safety / ISM critical finding</option>
                <option value="coord-ts">Coordinate with Tech Superintendent — Technical issue during port stay</option>
                <option value="coord-pa">Coordinate with Port Authority — Regulatory / berth allocation</option>
                <option value="coord-terminal">Coordinate with Terminal — Loading/discharge operations</option>
                <option value="coord-vts">Coordinate with VTS — Traffic/pilotage coordination</option>
                <option value="hold">Put on Hold — Awaiting berth / tide / weather window</option>
                <option value="return">Return to Submitter — Insufficient information / incomplete checklist</option>
              </select>
              <div className="rv-note-label" style={{ marginTop: 6 }}>Priority *</div>
              <select className="rv-select" required>
                <option value="">— Select —</option>
                <option value="critical">Critical — Immediate action</option>
                <option value="high">High — Within 4 hours</option>
                <option value="medium">Medium — Within 24 hours</option>
                <option value="low">Low — Within 72 hours</option>
              </select>
              <div className="rv-note-label" style={{ marginTop: 6 }}>Assign Follow-up To</div>
              <select className="rv-select">
                <option value="">— Select Assignee —</option>
                <optgroup label="Operations Team (L3)">
                  <option>Ops Officer Chen (L3-Ops) — Voyage Coordination</option>
                  <option>Ops Officer Nakamura (L3-Ops) — Bunker Coordination</option>
                </optgroup>
                <optgroup label="Vessel Officers">
                  <option>Master Andersen — MV Pacific Dawn</option>
                  <option>Master Petridis — MV Atlantic Star</option>
                  <option>Master Johansson — MV Nordic Spirit</option>
                  <option>Master Al-Sabah — MV Gulf Pioneer</option>
                  <option>C/O Rivera — MV Pacific Dawn</option>
                  <option>C/O Bakker — MV Atlantic Star</option>
                  <option>C/O Lindqvist — MV Nordic Spirit</option>
                  <option>C/O Hassan — MV Gulf Pioneer</option>
                </optgroup>
                <optgroup label="Port Agents">
                  <option>Port Agent Rotterdam — Van der Berg Shipping</option>
                  <option>Port Agent Singapore — Asia Maritime Services</option>
                  <option>Port Agent Fujairah — Gulf Shipping Agency</option>
                  <option>Port Agent Busan — Korea Maritime Agency</option>
                </optgroup>
                <optgroup label="External Coordination">
                  <option>Port Authority — Berth/Pilotage</option>
                  <option>Terminal Operator — Cargo Operations</option>
                  <option>VTS — Traffic Management</option>
                  <option>Pilot Station — Pilotage Services</option>
                </optgroup>
                <optgroup label="Escalation">
                  <option>Operations Manager — Escalation</option>
                  <option>DPA — Safety Escalation</option>
                  <option>Tech Superintendent — Technical Coordination</option>
                </optgroup>
              </select>
              <div className="rv-note-label" style={{ marginTop: 6 }}>Action Notes / Instructions *</div>
              <textarea className="rv-note" required placeholder="Describe action taken, instructions issued, or reason for escalation..." />
              <div className="rv-date-row">
                <div className="rv-date-field">
                  <div className="rv-note-label">Target Completion Date</div>
                  <input type="date" className="rv-date" />
                </div>
              </div>
            </div>
            <div className="rv-actions">
              <button
                type="button"
                className="rv-btn rv-save"
                onClick={() => {
                  if (validateForm(formId)) setOpen(false);
                }}
              >
                Submit Decision
              </button>
              <button
                type="button"
                className="rv-btn rv-instruct"
                onClick={() => {
                  toast.success('Draft saved.');
                  setOpen(false);
                }}
              >
                Save as Draft
              </button>
              <button type="button" className="rv-btn rv-cancel" onClick={() => setOpen(false)}>Cancel</button>
            </div>
          </div>
        </div>,
        document.body
      )}
    </>
  );
};

// ────────────────────────────────────────────────
// CONTENT MAP
// ────────────────────────────────────────────────
export const CONTENT_MAP = {

  'pc-portal': {
    "Port Operations": () => (
      <>
        <div className="kpi-g">
          <div className="kpi"><div className="kl">Active Port Calls</div><div className="kv">3</div><div className="kc kc-up" style={{color: 'var(--pc)'}}>2 at berth, 1 anchored</div></div>
          <div className="kpi"><div className="kl">Vessels at Berth</div><div className="kv">2</div><div className="kc kc-up" style={{color: 'var(--grn)'}}>Operations in progress</div></div>
          <div className="kpi"><div className="kl">Pending Arrivals</div><div className="kv">2</div><div className="kc kc-n" style={{color: 'var(--amb)'}}>Within 72 hours</div></div>
          <div className="kpi"><div className="kl">Avg Turnaround Time</div><div className="kv">36h</div><div className="kc kc-up" style={{color: 'var(--grn)'}}>▼ 2h vs last month</div></div>
        </div>
        <div className="card"><div className="card-h"><h3>Current Port Operations</h3></div>
        <div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Port</th><th>Berth</th><th>Arrival</th><th>ETD</th><th>Status</th><th>Cargo</th><th>Remarks</th></tr></thead><tbody>
        <tr><td><strong>MV Pacific Dawn</strong></td><td>Rotterdam</td><td>Europoort B-14</td><td>28 Jul 2026</td><td>31 Jul 2026</td><td><St cls="st-ok">Discharging</St></td><td>Gasoil — 42,000 MT</td><td>Rate 1,200 MT/h; on schedule</td></tr>
        <tr><td><strong>MV Atlantic Star</strong></td><td>Antwerp</td><td>Berth 742</td><td>29 Jul 2026</td><td>01 Aug 2026</td><td><St cls="st-info">Loading</St></td><td>Naphtha — 46,000 MT</td><td>Commenced 0600 LT today</td></tr>
        <tr><td><strong>MV Nordic Spirit</strong></td><td>Rotterdam</td><td>Anchor A-3</td><td>31 Jul 2026</td><td>03 Aug 2026</td><td><St cls="st-warn">At Anchor</St></td><td>Crude Oil — 105,000 MT</td><td>Awaiting berth; ETA berth 01 Aug</td></tr>
        <tr><td><strong>MV Gulf Pioneer</strong></td><td>Busan</td><td>—</td><td>02 Aug 2026</td><td>05 Aug 2026</td><td><St cls="st-info">En Route</St></td><td>Crude Oil — 98,000 MT</td><td>ETA 02 Aug 0800 LT</td></tr>
        </tbody></table></div></div>
        <div className="card" style={{borderLeft: '3px solid var(--amb)'}}><div className="card-h"><h3>Port Operations — Issues Requiring Action</h3></div>
        <div className="tbl-w"><table><thead><tr><th>Issue</th><th>Vessel</th><th>Port</th><th>Reported</th><th>Impact</th><th>Status</th><th>Action</th></tr></thead><tbody>
        <tr><td>Berth delay — no slot available</td><td>MV Nordic Spirit</td><td>Rotterdam</td><td>30 Jul 2026</td><td>Demurrage accruing — $45,000/day</td><td><St cls="st-err">Escalation Required</St></td><td style={{whiteSpace:'nowrap'}}><ReviewPanel id={"rp-port-ops"} title={"Review — Berth Delay: MV Nordic Spirit, Rotterdam"} item={"MV Nordic Spirit — Rotterdam — Berth Delay — Vessel at Anchor A-3 since 31 Jul"} finding={"Vessel arrived Rotterdam pilot station 31 Jul 1600. No berth available at Europoort or Botlek discharge terminals. Port Agent Van der Berg reports earliest berth: 01 Aug 1400 (24h delay). Vessel currently at Anchor A-3. Demurrage commenced at NOR tendered: 31 Jul 1800. Demurrage rate: $45,000/day. Estimated demurrage exposure: $45,000 (1 day)."} details={"Options: (1) Accept 01 Aug 1400 berth and absorb 1 day demurrage. (2) Instruct Port Agent to explore alternative terminals — Maasvlakte or Pernis. (3) Escalate to Operations Manager if delay exceeds 48h or demurrage exceeds $90,000. (4) Coordinate with Terminal Operator for priority berthing. Charterer Saudi Aramco has been notified of delay via Ops Manager."} /></td></tr>
        <tr><td>Shore crane #3 breakdown</td><td>MV Pacific Dawn</td><td>Rotterdam</td><td>31 Jul 0200</td><td>Discharge rate reduced 33%</td><td><St cls="st-warn">Under Review</St></td><td style={{whiteSpace:'nowrap'}}><ReviewPanel id={"rp-row-1439559241"} title={"Review — Shore crane #3 breakdown — MV Pacific Dawn — Rotterdam — 31 Jul 0200"} item={"Shore crane #3 breakdown | MV Pacific Dawn | Rotterdam | 31 Jul 0200 | Discharge rate reduced 33% | Under Review"} finding={"Review required for: Shore crane #3 breakdown — MV Pacific Dawn — Rotterdam — 31 Jul 0200. Details as listed in the table row."} details={"Select an action decision, priority, and assignee. Add notes and submit to record the Port Captain decision in DexCentral."} /></td></tr>
        </tbody></table></div>
        </div>
        <div className="card"><div className="card-h"><h3>Port Operations — Action History & Audit Trail</h3></div>
        <div className="tbl-w"><table><thead><tr><th>Date/Time</th><th>Action</th><th>Vessel</th><th>Details</th><th>Directed To</th><th>Response</th><th>Status</th></tr></thead><tbody>
        <tr><td>31 Jul 1830</td><td><St cls="st-err">Escalation</St></td><td>MV Nordic Spirit</td><td>Berth delay — demurrage $45K/day exposure</td><td>Operations Manager</td><td>Acknowledged — charterer notified</td><td><St cls="st-ok">Acknowledged</St></td></tr>
        <tr><td>31 Jul 0300</td><td><St cls="st-warn">Instruction</St></td><td>MV Pacific Dawn</td><td>Shore crane #3 down — instruct terminal to fix</td><td>Terminal Operator Rotterdam</td><td>Engineer dispatched 0500</td><td><St cls="st-ok">Resolved</St></td></tr>
        <tr><td>30 Jul 1400</td><td><St cls="st-info">Instruction</St></td><td>MV Nordic Spirit</td><td>Proceed to anchorage A-3 on arrival</td><td>Master Johansson</td><td>Acknowledged</td><td><St cls="st-ok">Completed</St></td></tr>
        <tr><td>29 Jul 0800</td><td><St cls="st-ok">Closed</St></td><td>MV Atlantic Star</td><td>Antwerp arrival — all ops commenced normally</td><td>—</td><td>—</td><td><St cls="st-ok">Closed</St></td></tr>
        <tr><td>28 Jul 0600</td><td><St cls="st-ok">Closed</St></td><td>MV Pacific Dawn</td><td>Rotterdam arrival smooth — ops on schedule</td><td>—</td><td>—</td><td><St cls="st-ok">Closed</St></td></tr>
        <tr><td>25 Jul 1200</td><td><St cls="st-err">Escalation</St></td><td>MV Atlantic Star</td><td>Antwerp pilot strike risk — 24h delay possible</td><td>Operations Manager</td><td>Alternative pilot via Flushing arranged</td><td><St cls="st-ok">Resolved</St></td></tr>
        <tr><td>22 Jul 1600</td><td><St cls="st-info">Approval Received</St></td><td>MV Nordic Spirit</td><td>Ops Manager approved COW plan for Rotterdam discharge</td><td>—</td><td>Approved with condition: ODME monitoring</td><td><St cls="st-ok">Approved</St></td></tr>
        </tbody></table></div></div>
      </>
    ),
    "Pre-Arrival Checklist": () => (
      <>
        <PcFormTrigger
          buttonLabel="+ Add Checklist Item"
          title="Add New Checklist Item"
          formId="form-checklist"
          submitLabel="Add Task"
          secondaryLabel="Clear"
        >
          <div className="form-grid">
            <div className="fg"><label>Vessel *</label><select required><VesselOptions /></select></div>
            <div className="fg"><label>Port *</label><input type="text" required placeholder="e.g. Rotterdam" /></div>
          </div>
          <div className="fg"><label>Task Description *</label><textarea required placeholder="Describe the pre-arrival task..."></textarea></div>
          <div className="form-grid">
            <div className="fg"><label>Priority *</label><select required><option value="">— Select —</option><option>Critical</option><option>High</option><option>Medium</option><option>Low</option></select></div>
            <div className="fg"><label>Due Date *</label><input type="date" required /></div>
          </div>
          <div className="fg"><label>Assigned To *</label><input type="text" required placeholder="e.g. Port Agent Rotterdam" /></div>
        </PcFormTrigger>
        <div className="card"><div className="card-h"><h3>Pre-Arrival Task List</h3></div>
        <div className="tbl-w"><table><thead><tr><th>#</th><th>Task</th><th>Vessel</th><th>Port</th><th>Due Date</th><th>Status</th><th>Assigned To</th></tr></thead><tbody>
        <tr><td>1</td><td>Notify Port Authority of ETA</td><td>MV Nordic Spirit</td><td>Rotterdam</td><td>29 Jul 2026</td><td><St cls="st-ok">Complete</St></td><td>Port Agent Rotterdam</td></tr>
        <tr><td>2</td><td>Arrange Pilot — Inbound</td><td>MV Nordic Spirit</td><td>Rotterdam</td><td>30 Jul 2026</td><td><St cls="st-ok">Confirmed</St></td><td>Pilot Station Europoort</td></tr>
        <tr><td>3</td><td>Submit Crew List to Immigration</td><td>MV Nordic Spirit</td><td>Rotterdam</td><td>29 Jul 2026</td><td><St cls="st-ok">Complete</St></td><td>Master Johansson</td></tr>
        <tr><td>4</td><td>ISPS Ship-Port Security Notification</td><td>MV Nordic Spirit</td><td>Rotterdam</td><td>29 Jul 2026</td><td><St cls="st-ok">Complete</St></td><td>SSO / C/O Lindqvist</td></tr>
        <tr><td>5</td><td>Customs Pre-Clearance Documents</td><td>MV Nordic Spirit</td><td>Rotterdam</td><td>30 Jul 2026</td><td><St cls="st-warn">In Progress</St></td><td>Port Agent Rotterdam</td></tr>
        <tr><td>6</td><td>Garbage Landing Arrangement</td><td>MV Nordic Spirit</td><td>Rotterdam</td><td>31 Jul 2026</td><td><St cls="st-warn">Pending</St></td><td>Port Agent Rotterdam</td></tr>
        <tr><td>7</td><td>Fresh Water Supply Booking</td><td>MV Nordic Spirit</td><td>Rotterdam</td><td>31 Jul 2026</td><td><St cls="st-ok">Confirmed</St></td><td>Port Agent Rotterdam</td></tr>
        <tr><td>8</td><td>Stores Delivery Coordination</td><td>MV Nordic Spirit</td><td>Rotterdam</td><td>01 Aug 2026</td><td><St cls="st-warn">Pending</St></td><td>Ops Officer Chen</td></tr>
        <tr><td>9</td><td>Notify Port Authority of ETA</td><td>MV Gulf Pioneer</td><td>Busan</td><td>30 Jul 2026</td><td><St cls="st-ok">Complete</St></td><td>Port Agent Busan</td></tr>
        <tr><td>10</td><td>Arrange Pilot — Inbound</td><td>MV Gulf Pioneer</td><td>Busan</td><td>01 Aug 2026</td><td><St cls="st-warn">In Progress</St></td><td>Pilot Station Busan</td></tr>
        <tr><td>11</td><td>Submit Health Declaration</td><td>MV Gulf Pioneer</td><td>Busan</td><td>31 Jul 2026</td><td><St cls="st-err">Overdue</St></td><td>Master Al-Sabah</td></tr>
        <tr><td>12</td><td>Terminal Loading Plan Approval</td><td>MV Gulf Pioneer</td><td>Busan</td><td>01 Aug 2026</td><td><St cls="st-warn">Pending</St></td><td>Terminal Operator</td></tr>
        </tbody></table></div></div>
        <div className="card" style={{borderLeft: '3px solid var(--red)'}}><div className="card-h"><h3>Overdue Checklist Items — Escalation Required</h3></div>
        <div className="tbl-w"><table><thead><tr><th>#</th><th>Task</th><th>Vessel</th><th>Port</th><th>Due Date</th><th>Days Overdue</th><th>Assigned To</th><th>Escalation</th><th>Action</th></tr></thead><tbody>
        <tr><td>11</td><td>Submit Health Declaration</td><td>MV Gulf Pioneer</td><td>Busan</td><td>31 Jul 2026</td><td>1 day</td><td>Master Al-Sabah</td><td><St cls="st-err">Overdue — Instruct Master</St></td><td style={{whiteSpace:'nowrap'}}><ReviewPanel id={"rp-checklist-overdue"} title={"Review — Overdue: Health Declaration MV Gulf Pioneer, Busan"} item={"Task #11 — Submit Health Declaration — MV Gulf Pioneer — Busan — Due 31 Jul"} finding={"Maritime Health Declaration not submitted to Busan Port Health Authority. Required under Korean maritime regulations 72h before arrival. Vessel ETA Busan: 02 Aug 0800. Deadline was 31 Jul (based on original ETA). Master Al-Sabah has not confirmed submission. Non-compliance may result in quarantine inspection on arrival, causing 6-12h delay."} details={"Action required: (1) Instruct Master Al-Sabah to submit immediately — form MDH available in DexCentral document library. (2) If Master reports crew health issue, escalate to DPA immediately per ISM Code. (3) Inform Port Agent Korea Maritime Agency to coordinate with Busan Port Health for late submission. (4) If not submitted by 01 Aug 0000, escalate to Operations Manager — vessel arrival may be refused."} /></td></tr>
        </tbody></table></div>
        </div>
        <div className="card"><div className="card-h"><h3>Checklist Submission History</h3></div>
        <div className="tbl-w"><table><thead><tr><th>Date</th><th>Action</th><th>Vessel</th><th>Port</th><th>Items</th><th>Result</th><th>Status</th></tr></thead><tbody>
        <tr><td>31 Jul</td><td><St cls="st-err">Escalation</St></td><td>MV Gulf Pioneer</td><td>Busan</td><td>Health Decl overdue — Master instructed</td><td>Awaiting Master response</td><td><St cls="st-warn">Pending</St></td></tr>
        <tr><td>29 Jul</td><td><St cls="st-ok">Submitted</St></td><td>MV Nordic Spirit</td><td>Rotterdam</td><td>12 items — all complete except berth</td><td>Berth pending — agent follow-up</td><td><St cls="st-warn">Partial</St></td></tr>
        <tr><td>27 Jul</td><td><St cls="st-ok">Submitted</St></td><td>MV Atlantic Star</td><td>Antwerp</td><td>10 items — all complete</td><td>All items confirmed by agent</td><td><St cls="st-ok">Complete</St></td></tr>
        <tr><td>25 Jul</td><td><St cls="st-ok">Submitted</St></td><td>MV Pacific Dawn</td><td>Rotterdam</td><td>11 items — all complete</td><td>All items confirmed</td><td><St cls="st-ok">Complete</St></td></tr>
        <tr><td>18 Jul</td><td><St cls="st-ok">Submitted</St></td><td>MV Nordic Spirit</td><td>Ras Tanura</td><td>14 items — incl Saudi visa checks</td><td>All cleared by Saudi agent</td><td><St cls="st-ok">Complete</St></td></tr>
        </tbody></table></div></div>
      </>
    ),
    "Inspection Status": () => (
      <>
        <div className="card"><div className="card-h"><h3>Port State & Vetting Inspections</h3></div>
        <div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Type</th><th>Port</th><th>Date</th><th>Inspector</th><th>Deficiencies</th><th>Status</th><th>Action</th></tr></thead><tbody>
        <tr><td>MV Pacific Dawn</td><td>PSC</td><td>Rotterdam</td><td>29 Jul 2026</td><td>ILENT Inspector</td><td>2</td><td><St cls="st-warn">Open</St></td><td style={{whiteSpace:'nowrap'}}><ReviewPanel id={"rp-psc1"} title={"Review — PSC Finding: MV Pacific Dawn, Rotterdam"} item={"PSC Inspection — 29 Jul 2026 — ILENT Inspector, Rotterdam"} finding={"Deficiency 1: Fire damper in engine room casing not operating freely (SOLAS II-2/9.7). Deficiency 2: Emergency fire pump discharge valve found corroded — requires overhaul."} details={"Code: 30 (detainable if not rectified within 14 days). Master has been informed. Tech Superintendent notified. Estimated rectification: 48 hours. Spare parts available on board for fire pump valve."} /></td></tr>
        <tr><td>MV Pacific Dawn</td><td>SIRE 2.0</td><td>Rotterdam</td><td>30 Jul 2026</td><td>CDI Inspector</td><td>5 obs</td><td><St cls="st-info">Scheduled</St></td><td style={{whiteSpace:'nowrap'}}><ReviewPanel id={"rp-row-1606246696"} title={"Review — MV Pacific Dawn — SIRE 2.0 — Rotterdam — 30 Jul 2026"} item={"MV Pacific Dawn | SIRE 2.0 | Rotterdam | 30 Jul 2026 | CDI Inspector | 5 obs | Scheduled"} finding={"Review required for: MV Pacific Dawn — SIRE 2.0 — Rotterdam — 30 Jul 2026. Details as listed in the table row."} details={"Select an action decision, priority, and assignee. Add notes and submit to record the Port Captain decision in DexCentral."} /></td></tr>
        <tr><td>MV Atlantic Star</td><td>PSC</td><td>Antwerp</td><td>27 Jul 2026</td><td>Belgian Maritime</td><td>0</td><td><St cls="st-ok">Clear</St></td><td style={{whiteSpace:'nowrap'}}><ReviewPanel id={"rp-row-1101513684"} title={"Review — MV Atlantic Star — PSC — Antwerp — 27 Jul 2026"} item={"MV Atlantic Star | PSC | Antwerp | 27 Jul 2026 | Belgian Maritime | 0 | Clear"} finding={"Review required for: MV Atlantic Star — PSC — Antwerp — 27 Jul 2026. Details as listed in the table row."} details={"Select an action decision, priority, and assignee. Add notes and submit to record the Port Captain decision in DexCentral."} /></td></tr>
        <tr><td>MV Atlantic Star</td><td>SIRE 2.0</td><td>Fujairah</td><td>15 Jul 2026</td><td>OCIMF Inspector</td><td>3 obs</td><td><St cls="st-ok">Closed</St></td><td style={{whiteSpace:'nowrap'}}><ReviewPanel id={"rp-row-2009179114"} title={"Review — MV Atlantic Star — SIRE 2.0 — Fujairah — 15 Jul 2026"} item={"MV Atlantic Star | SIRE 2.0 | Fujairah | 15 Jul 2026 | OCIMF Inspector | 3 obs | Closed"} finding={"Review required for: MV Atlantic Star — SIRE 2.0 — Fujairah — 15 Jul 2026. Details as listed in the table row."} details={"Select an action decision, priority, and assignee. Add notes and submit to record the Port Captain decision in DexCentral."} /></td></tr>
        <tr><td>MV Nordic Spirit</td><td>CDI</td><td>Ras Tanura</td><td>20 Jul 2026</td><td>CDI Inspector</td><td>4 obs</td><td><St cls="st-warn">Closing Out</St></td><td style={{whiteSpace:'nowrap'}}><ReviewPanel id={"rp-row-4627899"} title={"Review — MV Nordic Spirit — CDI — Ras Tanura — 20 Jul 2026"} item={"MV Nordic Spirit | CDI | Ras Tanura | 20 Jul 2026 | CDI Inspector | 4 obs | Closing Out"} finding={"Review required for: MV Nordic Spirit — CDI — Ras Tanura — 20 Jul 2026. Details as listed in the table row."} details={"Select an action decision, priority, and assignee. Add notes and submit to record the Port Captain decision in DexCentral."} /></td></tr>
        <tr><td>MV Nordic Spirit</td><td>PSC</td><td>Singapore</td><td>05 Jul 2026</td><td>MPA Inspector</td><td>1</td><td><St cls="st-ok">Closed</St></td><td style={{whiteSpace:'nowrap'}}><ReviewPanel id={"rp-row-1274256012"} title={"Review — MV Nordic Spirit — PSC — Singapore — 05 Jul 2026"} item={"MV Nordic Spirit | PSC | Singapore | 05 Jul 2026 | MPA Inspector | 1 | Closed"} finding={"Review required for: MV Nordic Spirit — PSC — Singapore — 05 Jul 2026. Details as listed in the table row."} details={"Select an action decision, priority, and assignee. Add notes and submit to record the Port Captain decision in DexCentral."} /></td></tr>
        <tr><td>MV Gulf Pioneer</td><td>Right Ship</td><td>Basra</td><td>10 Jul 2026</td><td>RightShip Assessor</td><td>2 obs</td><td><St cls="st-ok">Closed</St></td><td style={{whiteSpace:'nowrap'}}><ReviewPanel id={"rp-row-1329057942"} title={"Review — MV Gulf Pioneer — Right Ship — Basra — 10 Jul 2026"} item={"MV Gulf Pioneer | Right Ship | Basra | 10 Jul 2026 | RightShip Assessor | 2 obs | Closed"} finding={"Review required for: MV Gulf Pioneer — Right Ship — Basra — 10 Jul 2026. Details as listed in the table row."} details={"Select an action decision, priority, and assignee. Add notes and submit to record the Port Captain decision in DexCentral."} /></td></tr>
        <tr><td>MV Gulf Pioneer</td><td>PSC</td><td>Busan</td><td>03 Aug 2026</td><td>KCG Inspector</td><td>—</td><td><St cls="st-info">Expected</St></td><td style={{whiteSpace:'nowrap'}}><ReviewPanel id={"rp-row-18185303"} title={"Review — MV Gulf Pioneer — PSC — Busan — 03 Aug 2026"} item={"MV Gulf Pioneer | PSC | Busan | 03 Aug 2026 | KCG Inspector | — | Expected"} finding={"Review required for: MV Gulf Pioneer — PSC — Busan — 03 Aug 2026. Details as listed in the table row."} details={"Select an action decision, priority, and assignee. Add notes and submit to record the Port Captain decision in DexCentral."} /></td></tr>
        </tbody></table></div></div>
        <div className="card"><div className="card-h"><h3>Inspection Review History — Decisions & Close-Outs</h3></div>
        <div className="tbl-w"><table><thead><tr><th>Date</th><th>Action</th><th>Vessel</th><th>Type</th><th>Findings</th><th>Decision</th><th>Escalated To</th><th>Status</th></tr></thead><tbody>
        <tr><td>29 Jul</td><td><St cls="st-warn">Under Review</St></td><td>MV Pacific Dawn</td><td>PSC Rotterdam</td><td>2 deficiencies (fire damper, fire pump)</td><td>Instruct C/E — rectify within 48h</td><td>Tech Superintendent</td><td><St cls="st-warn">Open</St></td></tr>
        <tr><td>20 Jul</td><td><St cls="st-ok">Closed</St></td><td>MV Nordic Spirit</td><td>CDI Ras Tanura</td><td>4 observations</td><td>All observations addressed on board</td><td>—</td><td><St cls="st-ok">Closed</St></td></tr>
        <tr><td>15 Jul</td><td><St cls="st-ok">Closed</St></td><td>MV Atlantic Star</td><td>SIRE 2.0 Fujairah</td><td>3 observations</td><td>Corrective actions completed</td><td>—</td><td><St cls="st-ok">Closed</St></td></tr>
        <tr><td>10 Jul</td><td><St cls="st-ok">Closed</St></td><td>MV Gulf Pioneer</td><td>RightShip Basra</td><td>2 observations</td><td>Accepted — minor housekeeping items</td><td>—</td><td><St cls="st-ok">Closed</St></td></tr>
        <tr><td>05 Jul</td><td><St cls="st-ok">Closed</St></td><td>MV Nordic Spirit</td><td>PSC Singapore</td><td>1 deficiency</td><td>Rectified same day — MPA cleared</td><td>—</td><td><St cls="st-ok">Closed</St></td></tr>
        </tbody></table></div></div>
      </>
    ),
    "Agent Coordination": () => (
      <>
        <PcFormTrigger
          buttonLabel="+ Send Agent Instructions"
          title="Send New Agent Instructions"
          formId="form-agent-instr"
          submitLabel="Send Instructions"
          secondaryLabel="Save Draft"
        >
          <div className="form-grid">
            <div className="fg"><label>Vessel *</label><select required><VesselOptions /></select></div>
            <div className="fg"><label>Port *</label><input type="text" required placeholder="e.g. Rotterdam" /></div>
          </div>
          <div className="form-grid">
            <div className="fg"><label>Agent *</label><input type="text" required placeholder="e.g. Van der Berg Shipping" /></div>
            <div className="fg"><label>Service Type *</label><select required><option value="">— Select —</option><option>Pilotage</option><option>Towage</option><option>Berth Booking</option><option>Customs Clearance</option><option>Crew Change</option><option>Stores Delivery</option><option>Bunker Coordination</option><option>Repairs</option></select></div>
          </div>
          <div className="fg"><label>Instructions *</label><textarea required placeholder="Detailed instructions for the port agent..."></textarea></div>
          <div className="fg"><label>Priority *</label><select required><option value="">— Select —</option><option>Urgent</option><option>High</option><option>Normal</option><option>Low</option></select></div>
        </PcFormTrigger>
        <div className="card"><div className="card-h"><h3>Port Agent Communications</h3></div>
        <div className="tbl-w"><table><thead><tr><th>Port</th><th>Agent</th><th>Vessel</th><th>Services Requested</th><th>Status</th><th>Last Updated</th></tr></thead><tbody>
        <tr><td>Rotterdam</td><td>Van der Berg Shipping</td><td>MV Pacific Dawn</td><td>Pilotage, Berth, Customs, Stores</td><td><St cls="st-ok">Active</St></td><td>31 Jul 0800</td></tr>
        <tr><td>Rotterdam</td><td>Van der Berg Shipping</td><td>MV Nordic Spirit</td><td>Pilotage, Berth Booking, Towage</td><td><St cls="st-warn">Pending Berth</St></td><td>31 Jul 0700</td></tr>
        <tr><td>Antwerp</td><td>Antwerp Maritime Agency</td><td>MV Atlantic Star</td><td>Loading Coordination, Customs</td><td><St cls="st-ok">Active</St></td><td>31 Jul 0600</td></tr>
        <tr><td>Busan</td><td>Korea Maritime Agency</td><td>MV Gulf Pioneer</td><td>Pilotage, Berth, Discharge Plan</td><td><St cls="st-info">Pre-Arrival</St></td><td>30 Jul 1400</td></tr>
        <tr><td>Singapore</td><td>Asia Maritime Services</td><td>MV Pacific Dawn</td><td>Bunker Coordination (next port)</td><td><St cls="st-info">Planning</St></td><td>29 Jul 1000</td></tr>
        <tr><td>Fujairah</td><td>Gulf Shipping Agency</td><td>MV Atlantic Star</td><td>Crew Change (completed)</td><td><St cls="st-ok">Complete</St></td><td>18 Jul 1200</td></tr>
        <tr><td>Ras Tanura</td><td>Saudi Maritime Services</td><td>MV Nordic Spirit</td><td>Loading Ops (completed)</td><td><St cls="st-ok">Complete</St></td><td>22 Jul 1600</td></tr>
        <tr><td>Basra</td><td>Iraq Shipping Agency</td><td>MV Gulf Pioneer</td><td>Loading Ops (completed)</td><td><St cls="st-ok">Complete</St></td><td>20 Jul 0900</td></tr>
        </tbody></table></div></div>
        <div className="card" style={{borderLeft: '3px solid var(--amb)'}}><div className="card-h"><h3>Agent Issues — Pending Resolution</h3></div>
        <div className="tbl-w"><table><thead><tr><th>Agent</th><th>Vessel</th><th>Issue</th><th>Raised</th><th>SLA</th><th>Status</th><th>Action</th></tr></thead><tbody>
        <tr><td>Van der Berg Shipping</td><td>MV Nordic Spirit</td><td>Berth booking not confirmed — 48h+ pending</td><td>29 Jul 2026</td><td>24h</td><td><St cls="st-err">SLA Breached</St></td><td style={{whiteSpace:'nowrap'}}><ReviewPanel id={"rp-agent-issue"} title={"Review — Agent SLA Breach: Van der Berg, MV Nordic Spirit Berth"} item={"Van der Berg Shipping — Rotterdam — Berth Booking for MV Nordic Spirit"} finding={"Berth booking request sent 29 Jul 1000 — SLA 24 hours. No confirmed berth after 48 hours. Agent reports Europoort terminal fully occupied, Botlek also limited. Vessel at anchor since 31 Jul 1600, demurrage accruing at $45,000/day. Agent has requested Maasvlakte as alternative but no response from terminal."} details={"Action options: (1) Instruct agent to escalate to terminal management with \"urgent\" priority and copied to Operations Manager. (2) Contact Port Authority directly for priority berth allocation. (3) If no resolution by 01 Aug 0800, escalate to Operations Manager to consider lightering or alternative discharge port. (4) Document SLA breach for agent performance review. (5) Coordinate with Ops Officer Chen to evaluate Flushing as alternative."} /></td></tr>
        <tr><td>Korea Maritime Agency</td><td>MV Gulf Pioneer</td><td>Pilot booking not confirmed for 02 Aug arrival</td><td>30 Jul 2026</td><td>48h</td><td><St cls="st-warn">Due Today</St></td><td style={{whiteSpace:'nowrap'}}><ReviewPanel id={"rp-row-913623178"} title={"Review — Korea Maritime Agency — MV Gulf Pioneer — Pilot booking not confirmed for 02 Aug arrival — 30 Jul 2026"} item={"Korea Maritime Agency | MV Gulf Pioneer | Pilot booking not confirmed for 02 Aug arrival | 30 Jul 2026 | 48h | Due Today"} finding={"Review required for: Korea Maritime Agency — MV Gulf Pioneer — Pilot booking not confirmed for 02 Aug arrival — 30 Jul 2026. Details as listed in the table row."} details={"Select an action decision, priority, and assignee. Add notes and submit to record the Port Captain decision in DexCentral."} /></td></tr>
        </tbody></table></div>
        </div>
        <div className="card"><div className="card-h"><h3>Agent Instructions & Response History</h3></div>
        <div className="tbl-w"><table><thead><tr><th>Date</th><th>Action</th><th>Agent</th><th>Vessel</th><th>Service</th><th>Instruction</th><th>Agent Response</th><th>Status</th></tr></thead><tbody>
        <tr><td>31 Jul</td><td><St cls="st-err">SLA Breach</St></td><td>Van der Berg</td><td>MV Nordic Spirit</td><td>Berth Booking</td><td>Request earliest berth Europoort/Botlek</td><td>No confirmed slot — exploring alternatives</td><td><St cls="st-err">Overdue</St></td></tr>
        <tr><td>30 Jul</td><td><St cls="st-info">Sent</St></td><td>Korea Maritime</td><td>MV Gulf Pioneer</td><td>Pilotage</td><td>Arrange pilot 02 Aug 0700</td><td>Pending confirmation</td><td><St cls="st-warn">Pending</St></td></tr>
        <tr><td>28 Jul</td><td><St cls="st-ok">Completed</St></td><td>Van der Berg</td><td>MV Pacific Dawn</td><td>Customs/Stores</td><td>Arrange clearance + provisions delivery</td><td>Customs cleared, stores delivered 30 Jul</td><td><St cls="st-ok">Done</St></td></tr>
        <tr><td>27 Jul</td><td><St cls="st-ok">Completed</St></td><td>Antwerp Maritime</td><td>MV Atlantic Star</td><td>Berth/Pilot</td><td>Confirm berth 742 + pilot 0600</td><td>All confirmed and executed</td><td><St cls="st-ok">Done</St></td></tr>
        <tr><td>22 Jul</td><td><St cls="st-ok">Completed</St></td><td>Saudi Maritime</td><td>MV Nordic Spirit</td><td>Loading Ops</td><td>Coordinate loading at Sea Island</td><td>Loading completed 105,000 MT</td><td><St cls="st-ok">Done</St></td></tr>
        <tr><td>20 Jul</td><td><St cls="st-ok">Completed</St></td><td>Iraq Shipping</td><td>MV Gulf Pioneer</td><td>Loading Ops</td><td>Coordinate loading at ABOT</td><td>Loading completed 98,000 MT</td><td><St cls="st-ok">Done</St></td></tr>
        </tbody></table></div></div>
      </>
    ),
    "Escalation Matrix": () => (
      <>
        <div className="card"><div className="card-h"><h3>Port Captain Escalation Hierarchy</h3></div>
        <div className="hier-row" style={{display:'flex',justifyContent:'center',gap:16,flexWrap:'wrap',marginBottom:8}}><div className="hier-box">MD / Fleet Director<br /><span style={{fontSize: '11px', color: 'var(--txt-m)'}}>Final Authority</span></div></div>
        <div className="hier-arrow" style={{textAlign:'center'}}>▼</div>
        <div className="hier-row" style={{display:'flex',justifyContent:'center',gap:16,flexWrap:'wrap',marginBottom:8}}><div className="hier-box">DPA<br /><span style={{fontSize: '11px', color: 'var(--txt-m)'}}>Safety / ISM</span></div><div className="hier-box">Operations Manager (L2)<br /><span style={{fontSize: '11px', color: 'var(--txt-m)'}}>Commercial / Ops Authority</span></div></div>
        <div className="hier-arrow" style={{textAlign:'center'}}>▼</div>
        <div className="hier-row" style={{display:'flex',justifyContent:'center',gap:16,flexWrap:'wrap',marginBottom:8}}><div className="hier-box hier-active">PORT CAPTAIN (You)<br /><span style={{fontSize: '11px', color: '#fff'}}>L2 — Port Operations</span></div></div>
        <div className="hier-arrow" style={{textAlign:'center'}}>▼</div>
        <div className="hier-row" style={{display:'flex',justifyContent:'center',gap:16,flexWrap:'wrap',marginBottom:8}}>
          <div className="hier-box">Ops Officer<br /><span style={{fontSize: '11px', color: 'var(--txt-m)'}}>L3-Ops</span></div>
          <div className="hier-box">Master<br /><span style={{fontSize: '11px', color: 'var(--txt-m)'}}>Vessel</span></div>
          <div className="hier-box">Chief Officer<br /><span style={{fontSize: '11px', color: 'var(--txt-m)'}}>Vessel</span></div>
          <div className="hier-box">Port Agent<br /><span style={{fontSize: '11px', color: 'var(--txt-m)'}}>Shore</span></div>
        </div>
        <div className="hier-arrow" style={{textAlign:'center'}}>▼</div>
        <div className="hier-row" style={{display:'flex',justifyContent:'center',gap:16,flexWrap:'wrap',marginBottom:8}}>
          <div className="hier-box" style={{fontSize: '11px'}}>Port Authority</div>
          <div className="hier-box" style={{fontSize: '11px'}}>Terminal Operator</div>
          <div className="hier-box" style={{fontSize: '11px'}}>VTS / Pilot Station</div>
          <div className="hier-box" style={{fontSize: '11px'}}>Stevedoring Co.</div>
        </div></div>

        <div className="card"><div className="card-h"><h3>Escalation Triggers & SLA</h3></div>
        <div className="tbl-w"><table><thead><tr><th>Trigger</th><th>Action</th><th>Response Time</th><th>Escalate If No Response</th></tr></thead><tbody>
        <tr><td>PSC Detention</td><td>Inform Ops Manager + DPA immediately</td><td>30 min</td><td>1 hour → MD</td></tr>
        <tr><td>Vessel Grounding / Collision</td><td>Emergency — DPA + Ops Manager + MD</td><td>Immediate</td><td>N/A — immediate chain</td></tr>
        <tr><td>Cargo Contamination</td><td>Stop operations, notify charterer via Ops Manager</td><td>1 hour</td><td>2 hours → MD</td></tr>
        <tr><td>Oil Spill in Port</td><td>Activate SOPEP, notify Port Authority + DPA</td><td>Immediate</td><td>N/A — immediate chain</td></tr>
        <tr><td>Crew Injury in Port</td><td>Medical assistance + DPA notification</td><td>30 min</td><td>1 hour → Ops Manager</td></tr>
        <tr><td>Berth Unavailable {'>'} 48h</td><td>Coordinate with agent, inform Ops Manager</td><td>4 hours</td><td>8 hours → MD (demurrage risk)</td></tr>
        <tr><td>Pilotage / VTS Conflict</td><td>Coordinate with VTS, inform Master</td><td>1 hour</td><td>2 hours → Port Authority</td></tr>
        <tr><td>Bunker Quality Off-Spec</td><td>Stop bunkering, sample analysis, notify Ops</td><td>2 hours</td><td>4 hours → Ops Manager</td></tr>
        <tr><td>Stevedore Damage to Vessel</td><td>Stop ops, survey, P&I notification</td><td>1 hour</td><td>2 hours → Ops Manager</td></tr>
        <tr><td>Customs / Immigration Hold</td><td>Coordinate with agent, legal if needed</td><td>2 hours</td><td>4 hours → Ops Manager</td></tr>
        </tbody></table></div></div>
        <div className="card"><div className="card-h"><h3>Downward Instructions Matrix</h3></div>
        <div className="tbl-w"><table><thead><tr><th>Recipient</th><th>Role</th><th>Instruction Types</th></tr></thead><tbody>
        <tr><td>Ops Officer (L3-Ops)</td><td>Voyage/Bunker Coordinator</td><td>Voyage planning tasks, bunker coordination, schedule updates</td></tr>
        <tr><td>Master</td><td>Vessel Command</td><td>Port entry instructions, pilotage coordination, cargo readiness, departure clearance</td></tr>
        <tr><td>Chief Officer</td><td>Deck/Cargo Operations</td><td>Cargo plan approval, tank cleaning, mooring arrangement, stowage instructions</td></tr>
        <tr><td>Port Agent</td><td>Shore Logistics</td><td>Berth booking, pilotage, customs, stores, crew change, bunker coordination</td></tr>
        <tr><td>Stevedoring Company</td><td>Cargo Handling</td><td>Loading/discharge rates, hatch sequence, safety requirements</td></tr>
        <tr><td>Terminal Operator</td><td>Terminal Operations</td><td>Loading arms connection, flow rate, emergency procedures</td></tr>
        <tr><td>Port Authority</td><td>Regulatory</td><td>ETA notifications, berth requests, anchorage, hazmat declarations</td></tr>
        </tbody></table></div></div>

        <div className="card"><div className="card-h"><h3>Who Creates What — Workflow Matrix</h3></div>
        <div className="tbl-w"><table><thead><tr><th>Document / Action</th><th>Created By</th><th>Reviewed By</th><th>Approved By</th></tr></thead><tbody>
        <tr><td>Pre-Arrival Checklist</td><td>Ops Officer / Master</td><td>Port Captain</td><td>Port Captain</td></tr>
        <tr><td>Agent Instructions</td><td>Port Captain</td><td>—</td><td>Port Captain</td></tr>
        <tr><td>Cargo Operations Plan</td><td>Chief Officer</td><td>Port Captain</td><td>Port Captain / Terminal</td></tr>
        <tr><td>Departure Clearance</td><td>Master / Port Agent</td><td>Port Captain</td><td>Port Captain</td></tr>
        <tr><td>PSC Response Plan</td><td>Master / Tech Supt</td><td>Port Captain</td><td>DPA (if detainable)</td></tr>
        <tr><td>Voyage Orders</td><td>Ops Officer</td><td>Port Captain</td><td>Operations Manager</td></tr>
        <tr><td>Bunker Orders</td><td>Ops Officer</td><td>Port Captain</td><td>Port Captain</td></tr>
        </tbody></table></div></div>

        <div className="card"><div className="card-h"><h3>Active Escalations</h3></div>
        <div className="tbl-w"><table><thead><tr><th>Ref</th><th>Vessel</th><th>Issue</th><th>Escalated To</th><th>Date</th><th>SLA</th><th>Status</th></tr></thead><tbody>
        <tr><td>ESC-PC-041</td><td>MV Pacific Dawn</td><td>PSC deficiency — fire damper & fire pump</td><td>Tech Superintendent</td><td>29 Jul 2026</td><td>48h</td><td><St cls="st-warn">In Progress</St></td></tr>
        <tr><td>ESC-PC-042</td><td>MV Nordic Spirit</td><td>Berth delay — awaiting slot at Europoort</td><td>Port Agent Rotterdam</td><td>30 Jul 2026</td><td>24h</td><td><St cls="st-warn">Monitoring</St></td></tr>
        <tr><td>ESC-PC-043</td><td>MV Gulf Pioneer</td><td>Health declaration overdue — Busan arrival</td><td>Master Al-Sabah</td><td>31 Jul 2026</td><td>12h</td><td><St cls="st-err">Overdue</St></td></tr>
        </tbody></table></div></div>
      </>
    )
  },

  'voyage': {
    "Voyage Orders": () => (
      <>
        <div className="card"><div className="card-h"><h3>Voyage Orders</h3></div>
        <div className="tbl-w"><table><thead><tr><th>Voyage No</th><th>Vessel</th><th>Load Port</th><th>Disch Port</th><th>Charterer</th><th>Cargo</th><th>Laycan</th><th>Status</th><th>Action</th></tr></thead><tbody>
        <tr><td>V-2026-088</td><td>MV Pacific Dawn</td><td>Singapore</td><td>Rotterdam</td><td>BP Trading</td><td>Gasoil — 42,000 MT</td><td>15-18 Jul</td><td><St cls="st-ok">Discharging</St></td><td style={{whiteSpace:'nowrap'}}><ReviewPanel id={"rp-row-246520578"} title={"Review — V-2026-088 — MV Pacific Dawn — Singapore — Rotterdam"} item={"V-2026-088 | MV Pacific Dawn | Singapore | Rotterdam | BP Trading | Gasoil — 42,000 MT | 15-18 Jul | Discharging"} finding={"Review required for: V-2026-088 — MV Pacific Dawn — Singapore — Rotterdam. Details as listed in the table row."} details={"Select an action decision, priority, and assignee. Add notes and submit to record the Port Captain decision in DexCentral."} /></td></tr>
        <tr><td>V-2026-089</td><td>MV Atlantic Star</td><td>Fujairah</td><td>Antwerp</td><td>Vitol</td><td>Naphtha — 46,000 MT</td><td>20-23 Jul</td><td><St cls="st-info">Loading</St></td><td style={{whiteSpace:'nowrap'}}><ReviewPanel id={"rp-row-934048960"} title={"Review — V-2026-089 — MV Atlantic Star — Fujairah — Antwerp"} item={"V-2026-089 | MV Atlantic Star | Fujairah | Antwerp | Vitol | Naphtha — 46,000 MT | 20-23 Jul | Loading"} finding={"Review required for: V-2026-089 — MV Atlantic Star — Fujairah — Antwerp. Details as listed in the table row."} details={"Select an action decision, priority, and assignee. Add notes and submit to record the Port Captain decision in DexCentral."} /></td></tr>
        <tr><td>V-2026-090</td><td>MV Nordic Spirit</td><td>Ras Tanura</td><td>Rotterdam</td><td>Saudi Aramco</td><td>Arab Light — 105,000 MT</td><td>18-20 Jul</td><td><St cls="st-warn">At Anchor</St></td><td style={{whiteSpace:'nowrap'}}><ReviewPanel id={"rp-row-277061961"} title={"Review — V-2026-090 — MV Nordic Spirit — Ras Tanura — Rotterdam"} item={"V-2026-090 | MV Nordic Spirit | Ras Tanura | Rotterdam | Saudi Aramco | Arab Light — 105,000 MT | 18-20 Jul | At Anchor"} finding={"Review required for: V-2026-090 — MV Nordic Spirit — Ras Tanura — Rotterdam. Details as listed in the table row."} details={"Select an action decision, priority, and assignee. Add notes and submit to record the Port Captain decision in DexCentral."} /></td></tr>
        <tr><td>V-2026-091</td><td>MV Gulf Pioneer</td><td>Basra</td><td>Busan</td><td>SK Energy</td><td>Basrah Light — 98,000 MT</td><td>14-17 Jul</td><td><St cls="st-info">En Route</St></td><td style={{whiteSpace:'nowrap'}}><ReviewPanel id={"rp-row-1798770896"} title={"Review — V-2026-091 — MV Gulf Pioneer — Basra — Busan"} item={"V-2026-091 | MV Gulf Pioneer | Basra | Busan | SK Energy | Basrah Light — 98,000 MT | 14-17 Jul | En Route"} finding={"Review required for: V-2026-091 — MV Gulf Pioneer — Basra — Busan. Details as listed in the table row."} details={"Select an action decision, priority, and assignee. Add notes and submit to record the Port Captain decision in DexCentral."} /></td></tr>
        <tr><td>V-2026-092</td><td>MV Pacific Dawn</td><td>Rotterdam</td><td>New York</td><td>Trafigura</td><td>Jet A-1 — 44,000 MT</td><td>05-08 Aug</td><td><St cls="st-info">Nominated</St></td><td style={{whiteSpace:'nowrap'}}><ReviewPanel id={"rp-voyage"} title={"Review — Voyage Order: V-2026-092 (Next Fixture)"} item={"V-2026-092 — MV Pacific Dawn — Rotterdam → New York — Trafigura"} finding={"Jet A-1 cargo, 44,000 MT. Laycan 05-08 Aug 2026. C/P rate $18.50/MT. Estimated voyage duration: 12 days. Current vessel ETD Rotterdam: 31 Jul. Tank cleaning required: 2 days."} details={"Tank cleaning from gasoil to Jet A-1 — wall wash required. C/O Rivera confirms 48h cleaning plan. Voyage instructions to be issued to Master upon charter party confirmation."} /></td></tr>
        <tr><td>V-2026-093</td><td>MV Atlantic Star</td><td>Antwerp</td><td>Houston</td><td>Shell Trading</td><td>Gasoline — 48,000 MT</td><td>08-10 Aug</td><td><St cls="st-info">Planning</St></td><td style={{whiteSpace:'nowrap'}}><ReviewPanel id={"rp-row-3775993"} title={"Review — V-2026-093 — MV Atlantic Star — Antwerp — Houston"} item={"V-2026-093 | MV Atlantic Star | Antwerp | Houston | Shell Trading | Gasoline — 48,000 MT | 08-10 Aug | Planning"} finding={"Review required for: V-2026-093 — MV Atlantic Star — Antwerp — Houston. Details as listed in the table row."} details={"Select an action decision, priority, and assignee. Add notes and submit to record the Port Captain decision in DexCentral."} /></td></tr>
        </tbody></table></div></div>
        <div className="card"><div className="card-h"><h3>Voyage Orders — Action History</h3></div>
        <div className="tbl-w"><table><thead><tr><th>Date</th><th>Action</th><th>Vessel</th><th>Voyage</th><th>Details</th><th>Directed To</th><th>Status</th></tr></thead><tbody>
        <tr><td>31 Jul</td><td><St cls="st-info">Instructions Issued</St></td><td>MV Nordic Spirit</td><td>V-2026-090</td><td>Voyage orders: Ras Tanura → Rotterdam discharge crude</td><td>Master Johansson</td><td><St cls="st-ok">Acknowledged</St></td></tr>
        <tr><td>28 Jul</td><td><St cls="st-ok">Completed</St></td><td>MV Atlantic Star</td><td>V-2026-088</td><td>Fujairah → Antwerp — gasoil 48K MT — completed successfully</td><td>—</td><td><St cls="st-ok">Closed</St></td></tr>
        <tr><td>25 Jul</td><td><St cls="st-info">Instructions Issued</St></td><td>MV Pacific Dawn</td><td>V-2026-089</td><td>Singapore → Rotterdam — gasoil 42K MT</td><td>Master Chen</td><td><St cls="st-ok">In Progress</St></td></tr>
        <tr><td>20 Jul</td><td><St cls="st-err">Escalation</St></td><td>MV Gulf Pioneer</td><td>V-2026-087</td><td>Route deviation due to weather — Ops Manager informed</td><td>Operations Manager</td><td><St cls="st-ok">Resolved</St></td></tr>
        <tr><td>15 Jul</td><td><St cls="st-ok">Completed</St></td><td>MV Nordic Spirit</td><td>V-2026-085</td><td>Basra → Ras Tanura — ballast repositioning</td><td>—</td><td><St cls="st-ok">Closed</St></td></tr>
        </tbody></table></div></div>
      </>
    ),
    "Charter Party": () => (
      <>
        <div className="card"><div className="card-h"><h3>Charter Party Summary</h3></div>
        <div className="tbl-w"><table><thead><tr><th>Vessel</th><th>C/P Type</th><th>Charterer</th><th>Rate</th><th>Load Port</th><th>Disch Port</th><th>Laycan</th><th>Demurrage Rate</th></tr></thead><tbody>
        <tr><td>MV Pacific Dawn</td><td>Voyage Charter</td><td>BP Trading</td><td>$17.80/MT</td><td>Singapore</td><td>Rotterdam</td><td>15-18 Jul</td><td>$32,000/day</td></tr>
        <tr><td>MV Atlantic Star</td><td>Voyage Charter</td><td>Vitol</td><td>$19.20/MT</td><td>Fujairah</td><td>Antwerp</td><td>20-23 Jul</td><td>$35,000/day</td></tr>
        <tr><td>MV Nordic Spirit</td><td>Voyage Charter</td><td>Saudi Aramco</td><td>WS 62.5</td><td>Ras Tanura</td><td>Rotterdam</td><td>18-20 Jul</td><td>$45,000/day</td></tr>
        <tr><td>MV Gulf Pioneer</td><td>Voyage Charter</td><td>SK Energy</td><td>WS 58.0</td><td>Basra</td><td>Busan</td><td>14-17 Jul</td><td>$42,000/day</td></tr>
        </tbody></table></div></div>
        <div className="card"><div className="card-h"><h3><Ic name="fa-clock" className="card-h-ic" /> Laytime & Demurrage Tracker</h3></div>
        <div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Port</th><th>NOR Tendered</th><th>Laytime Allowed</th><th>Laytime Used</th><th>Demurrage Rate</th><th>Demurrage Accrued</th><th>Status</th><th>Action</th></tr></thead><tbody>
        <tr><td>MV Pacific Dawn</td><td>Rotterdam</td><td>28 Jul 0600</td><td>72h</td><td>66h</td><td>$32,000/d</td><td>$0</td><td><St cls="st-ok">Within Laytime</St></td><td style={{whiteSpace:'nowrap'}}><ReviewPanel id={"rp-row-477082156"} title={"Review — MV Pacific Dawn — Rotterdam — 28 Jul 0600 — 72h"} item={"MV Pacific Dawn | Rotterdam | 28 Jul 0600 | 72h | 66h | $32,000/d | $0 | Within Laytime"} finding={"Review required for: MV Pacific Dawn — Rotterdam — 28 Jul 0600 — 72h. Details as listed in the table row."} details={"Select an action decision, priority, and assignee. Add notes and submit to record the Port Captain decision in DexCentral."} /></td></tr>
        <tr><td>MV Atlantic Star</td><td>Antwerp</td><td>29 Jul 0800</td><td>60h</td><td>44h</td><td>$35,000/d</td><td>$0</td><td><St cls="st-ok">Within Laytime</St></td><td style={{whiteSpace:'nowrap'}}><ReviewPanel id={"rp-row-2000775893"} title={"Review — MV Atlantic Star — Antwerp — 29 Jul 0800 — 60h"} item={"MV Atlantic Star | Antwerp | 29 Jul 0800 | 60h | 44h | $35,000/d | $0 | Within Laytime"} finding={"Review required for: MV Atlantic Star — Antwerp — 29 Jul 0800 — 60h. Details as listed in the table row."} details={"Select an action decision, priority, and assignee. Add notes and submit to record the Port Captain decision in DexCentral."} /></td></tr>
        <tr><td>MV Nordic Spirit</td><td>Rotterdam</td><td>31 Jul 1800</td><td>96h</td><td>6h (waiting)</td><td>$45,000/d</td><td>$11,250</td><td><St cls="st-err">Demurrage Running</St></td><td style={{whiteSpace:'nowrap'}}><ReviewPanel id={"rp-demurrage"} title={"Review — Demurrage: MV Nordic Spirit, Rotterdam — $45,000/day"} item={"MV Nordic Spirit — Rotterdam — Voyage V-2026-090 — Saudi Aramco — Demurrage accruing"} finding={"NOR tendered 31 Jul 1800. Vessel at anchor — no berth available. Laytime commenced per C/P \"whether in berth or not\" (WIBON) clause. Demurrage rate $45,000/day. Current exposure: ~$11,250 (6 hours). Estimated total if berth delayed to 01 Aug 1400: ~$45,000. Charterer Saudi Aramco to be invoiced."} details={"This is a commercial matter requiring Operations Manager awareness. Actions: (1) Ensure NOR documentation is complete and timestamped for demurrage claim. (2) Instruct Master to maintain signed Statement of Facts. (3) Inform Operations Manager of demurrage exposure exceeding $25,000 threshold. (4) Coordinate with Port Agent for earliest berth. (5) If total demurrage exceeds $90,000 (2 days), escalate to MD/Fleet Director per company policy."} /></td></tr>
        <tr><td>MV Gulf Pioneer</td><td>Busan</td><td>—</td><td>72h</td><td>—</td><td>$42,000/d</td><td>$0</td><td><St cls="st-info">Not Arrived</St></td><td style={{whiteSpace:'nowrap'}}><ReviewPanel id={"rp-row-1602386532"} title={"Review — MV Gulf Pioneer — Busan — — — 72h"} item={"MV Gulf Pioneer | Busan | — | 72h | — | $42,000/d | $0 | Not Arrived"} finding={"Review required for: MV Gulf Pioneer — Busan — — — 72h. Details as listed in the table row."} details={"Select an action decision, priority, and assignee. Add notes and submit to record the Port Captain decision in DexCentral."} /></td></tr>
        </tbody></table></div>
        </div>
        <div className="card"><div className="card-h"><h3>Charter Party — Demurrage & Claims History</h3></div>
        <div className="tbl-w"><table><thead><tr><th>Date</th><th>Action</th><th>Vessel</th><th>Charterer</th><th>Issue</th><th>Amount</th><th>Escalated To</th><th>Status</th></tr></thead><tbody>
        <tr><td>31 Jul</td><td><St cls="st-err">Demurrage Active</St></td><td>MV Nordic Spirit</td><td>Saudi Aramco</td><td>Rotterdam berth delay — NOR tendered 31 Jul 1800</td><td>$45K/day</td><td>Operations Manager</td><td><St cls="st-err">Accruing</St></td></tr>
        <tr><td>25 Jul</td><td><St cls="st-ok">Claim Submitted</St></td><td>MV Atlantic Star</td><td>BP Trading</td><td>Antwerp loading delay 12h — pump failure</td><td>$16,000</td><td>—</td><td><St cls="st-warn">Under Review</St></td></tr>
        <tr><td>18 Jul</td><td><St cls="st-ok">Claim Settled</St></td><td>MV Pacific Dawn</td><td>Shell Trading</td><td>Singapore anchorage wait 18h</td><td>$24,000</td><td>—</td><td><St cls="st-ok">Paid</St></td></tr>
        <tr><td>10 Jul</td><td><St cls="st-ok">Claim Settled</St></td><td>MV Gulf Pioneer</td><td>SOCAR</td><td>Basra berth delay 8h</td><td>$14,000</td><td>—</td><td><St cls="st-ok">Paid</St></td></tr>
        <tr><td>01 Jul</td><td><St cls="st-info">Approval Received</St></td><td>MV Nordic Spirit</td><td>Saudi Aramco</td><td>Ops Manager approved C/P extension 3 days</td><td>—</td><td>—</td><td><St cls="st-ok">Approved</St></td></tr>
        </tbody></table></div></div>
      </>
    ),
    "Port Schedule": () => (
      <>
        <div className="card"><div className="card-h"><h3><Ic name="fa-calendar-days" className="card-h-ic" /> Port Schedule — Next 2 Ports per Vessel</h3></div>
        <div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Port</th><th>ETA</th><th>ETD</th><th>Purpose</th><th>Berth</th><th>Agent</th><th>Status</th></tr></thead><tbody>
        <tr><td>MV Pacific Dawn</td><td>Rotterdam</td><td>28 Jul</td><td>31 Jul</td><td>Discharge</td><td>Europoort B-14</td><td>Van der Berg</td><td><St cls="st-ok">At Berth</St></td></tr>
        <tr><td>MV Pacific Dawn</td><td>Rotterdam</td><td>02 Aug</td><td>04 Aug</td><td>Tank Cleaning</td><td>Anchor</td><td>Van der Berg</td><td><St cls="st-info">Planned</St></td></tr>
        <tr><td>MV Atlantic Star</td><td>Antwerp</td><td>29 Jul</td><td>01 Aug</td><td>Load</td><td>Berth 742</td><td>Antwerp Maritime</td><td><St cls="st-info">Loading</St></td></tr>
        <tr><td>MV Atlantic Star</td><td>Houston</td><td>14 Aug</td><td>17 Aug</td><td>Discharge</td><td>TBD</td><td>Gulf Agency Co.</td><td><St cls="st-info">Planned</St></td></tr>
        <tr><td>MV Nordic Spirit</td><td>Rotterdam</td><td>31 Jul</td><td>03 Aug</td><td>Discharge</td><td>TBD (Anchor)</td><td>Van der Berg</td><td><St cls="st-warn">Awaiting Berth</St></td></tr>
        <tr><td>MV Nordic Spirit</td><td>Ras Tanura</td><td>15 Aug</td><td>17 Aug</td><td>Load</td><td>Sea Island</td><td>Saudi Maritime</td><td><St cls="st-info">Planned</St></td></tr>
        <tr><td>MV Gulf Pioneer</td><td>Busan</td><td>02 Aug</td><td>05 Aug</td><td>Discharge</td><td>Terminal 4</td><td>Korea Maritime</td><td><St cls="st-info">En Route</St></td></tr>
        <tr><td>MV Gulf Pioneer</td><td>Basra</td><td>18 Aug</td><td>20 Aug</td><td>Load</td><td>ABOT</td><td>Iraq Shipping</td><td><St cls="st-info">Planned</St></td></tr>
        </tbody></table></div></div>
        <div className="card" style={{borderLeft: '3px solid var(--amb)'}}><div className="card-h"><h3>Schedule Conflicts & Delays</h3></div>
        <div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Port</th><th>Original ETA</th><th>Revised ETA</th><th>Delay</th><th>Cause</th><th>Impact</th><th>Status</th><th>Action</th></tr></thead><tbody>
        <tr><td>MV Nordic Spirit</td><td>Rotterdam</td><td>31 Jul 1400</td><td>31 Jul 1600</td><td>+2h</td><td>Channel headwinds</td><td>Minor — berth not ready anyway</td><td><St cls="st-ok">No Action</St></td><td style={{whiteSpace:'nowrap'}}><ReviewPanel id={"rp-row-574900310"} title={"Review — MV Nordic Spirit — Rotterdam — 31 Jul 1400 — 31 Jul 1600"} item={"MV Nordic Spirit | Rotterdam | 31 Jul 1400 | 31 Jul 1600 | +2h | Channel headwinds | Minor — berth not ready anyway | No Action"} finding={"Review required for: MV Nordic Spirit — Rotterdam — 31 Jul 1400 — 31 Jul 1600. Details as listed in the table row."} details={"Select an action decision, priority, and assignee. Add notes and submit to record the Port Captain decision in DexCentral."} /></td></tr>
        <tr><td>MV Pacific Dawn</td><td>Rotterdam (ETD)</td><td>31 Jul 1800</td><td>01 Aug 0200</td><td>+8h</td><td>Shore pump issue</td><td>Delays tank cleaning start</td><td><St cls="st-warn">Review Required</St></td><td style={{whiteSpace:'nowrap'}}><ReviewPanel id={"rp-schedule"} title={"Review — Schedule Delay: MV Pacific Dawn ETD Slip, Rotterdam"} item={"MV Pacific Dawn — Rotterdam — ETD slipped from 31 Jul 1800 to 01 Aug 0200"} finding={"Terminal shore pump issue reduced discharge rate from 1,200 to 800 MT/h. Completion now expected 31 Jul 2200 (was 31 Jul 1200). Tank cleaning start delayed by 8 hours. Next fixture V-2026-092 (Rotterdam → New York, Jet A-1, Laycan 05-08 Aug) requires 48h tank cleaning. Current timeline still achievable but with no margin."} details={"Schedule impact: If further delays occur, Laycan 05 Aug may be missed for next fixture. Actions: (1) Instruct terminal to expedite shore pump repair. (2) Coordinate with C/O Rivera on accelerated tank cleaning plan. (3) If ETD slips beyond 01 Aug 0600, inform Operations Manager — next Laycan at risk. (4) Prepare contingency: notify Trafigura (charterer) of potential late arrival via Operations Manager."} /></td></tr>
        </tbody></table></div>
        </div>
        <div className="card"><div className="card-h"><h3>Port Schedule — Change & Delay History</h3></div>
        <div className="tbl-w"><table><thead><tr><th>Date</th><th>Action</th><th>Vessel</th><th>Port</th><th>Change</th><th>Impact</th><th>Status</th></tr></thead><tbody>
        <tr><td>31 Jul</td><td><St cls="st-warn">ETD Slip</St></td><td>MV Pacific Dawn</td><td>Rotterdam</td><td>ETD 31 Jul 1800 → 01 Aug 0200 (+8h)</td><td>Next Laycan tight but achievable</td><td><St cls="st-warn">Monitoring</St></td></tr>
        <tr><td>31 Jul</td><td><St cls="st-err">ETA Change</St></td><td>MV Nordic Spirit</td><td>Rotterdam</td><td>Berth delayed — at anchor since 31 Jul 1600</td><td>Demurrage $45K/day</td><td><St cls="st-err">Critical</St></td></tr>
        <tr><td>29 Jul</td><td><St cls="st-ok">On Time</St></td><td>MV Atlantic Star</td><td>Antwerp</td><td>Arrived on schedule — berthed Pier 742</td><td>No delay</td><td><St cls="st-ok">Completed</St></td></tr>
        <tr><td>25 Jul</td><td><St cls="st-ok">On Time</St></td><td>MV Gulf Pioneer</td><td>Basra</td><td>Departed ABOT on schedule</td><td>ETA Busan 02 Aug confirmed</td><td><St cls="st-ok">Completed</St></td></tr>
        <tr><td>20 Jul</td><td><St cls="st-warn">ETA Revised</St></td><td>MV Pacific Dawn</td><td>Rotterdam</td><td>ETA revised +6h due to Malacca traffic</td><td>Within Laycan window</td><td><St cls="st-ok">Resolved</St></td></tr>
        </tbody></table></div></div>
      </>
    ),
    "Stowage Plan": () => (
      <>
        <div className="card"><div className="card-h"><h3><Ic name="fa-boxes-stacked" className="card-h-ic" /> Stowage Plan — MV Pacific Dawn (Gasoil Discharge)</h3></div>
        <div className="tbl-w"><table><thead><tr><th>Tank</th><th>Cargo</th><th>Quantity MT</th><th>SG</th><th>Temp °C</th><th>Ullage m</th></tr></thead><tbody>
        <tr><td>1C</td><td>Gasoil 0.1%S</td><td>5,200</td><td>0.845</td><td>28</td><td>1.42</td></tr>
        <tr><td>2P</td><td>Gasoil 0.1%S</td><td>6,800</td><td>0.845</td><td>27</td><td>0.95</td></tr>
        <tr><td>2S</td><td>Gasoil 0.1%S</td><td>6,800</td><td>0.845</td><td>27</td><td>0.96</td></tr>
        <tr><td>3P</td><td>Gasoil 0.1%S</td><td>7,100</td><td>0.846</td><td>28</td><td>0.82</td></tr>
        </tbody></table></div></div>
        <div className="card"><div className="card-h"><h3><Ic name="fa-boxes-stacked" className="card-h-ic" /> Stowage Plan — MV Nordic Spirit (Arab Light Crude)</h3></div>
        <div className="tbl-w"><table><thead><tr><th>Tank</th><th>Cargo</th><th>Quantity MT</th><th>SG</th><th>Temp °C</th><th>Ullage m</th></tr></thead><tbody>
        <tr><td>1C</td><td>Arab Light</td><td>12,500</td><td>0.860</td><td>42</td><td>1.85</td></tr>
        <tr><td>2P</td><td>Arab Light</td><td>18,200</td><td>0.860</td><td>41</td><td>1.12</td></tr>
        <tr><td>2S</td><td>Arab Light</td><td>18,200</td><td>0.860</td><td>41</td><td>1.14</td></tr>
        <tr><td>3P</td><td>Arab Light</td><td>19,500</td><td>0.861</td><td>42</td><td>0.88</td></tr>
        </tbody></table></div></div>
        <div className="card" style={{borderLeft: '3px solid var(--info)'}}><div className="card-h"><h3>Stowage Plan Reviews — Pending Approval</h3></div>
        <div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Voyage</th><th>Cargo</th><th>Submitted By</th><th>Date</th><th>Issue</th><th>Status</th><th>Action</th></tr></thead><tbody>
        <tr><td>MV Pacific Dawn</td><td>V-2026-092</td><td>Jet A-1 — 44,000 MT</td><td>C/O Rivera</td><td>30 Jul 2026</td><td>Tank cleaning wall wash required — Gasoil → Jet A-1</td><td><St cls="st-warn">Pending Review</St></td><td style={{whiteSpace:'nowrap'}}><ReviewPanel id={"rp-row-598178119"} title={"Review — MV Pacific Dawn — V-2026-092 — Jet A-1 — 44,000 MT — C/O Rivera"} item={"MV Pacific Dawn | V-2026-092 | Jet A-1 — 44,000 MT | C/O Rivera | 30 Jul 2026 | Tank cleaning wall wash required — Gasoil → Jet A-1 | Pending Review"} finding={"Review required for: MV Pacific Dawn — V-2026-092 — Jet A-1 — 44,000 MT — C/O Rivera. Details as listed in the table row."} details={"Select an action decision, priority, and assignee. Add notes and submit to record the Port Captain decision in DexCentral."} /></td></tr>
        <tr><td>MV Gulf Pioneer</td><td>Next Voyage</td><td>Basrah Light — 100,000 MT</td><td>C/O Hassan</td><td>29 Jul 2026</td><td>Max cargo vs safe draft at Busan berth (14.2m limit)</td><td><St cls="st-info">Under Review</St></td><td style={{whiteSpace:'nowrap'}}><ReviewPanel id={"rp-stowage"} title={"Review — Stowage Plan: MV Gulf Pioneer Draft Restriction, Busan"} item={"MV Gulf Pioneer — Busan Discharge → Next Loading Basra — Stowage Plan Review"} finding={"C/O Hassan submitted next voyage stowage plan for 100,000 MT Basrah Light Crude. Busan discharge berth Terminal 4 has max alongside draft 14.2m. Vessel departure draft after ballasting estimated 7.8m (OK). However, ABOT loading terminal at Basra has 20.5m depth — full cargo 100,000 MT gives departure draft 17.1m. Issue: if diverting via Malacca Strait (21m limit), safe but no margin."} details={"Review: (1) Confirm Busan berth draft restriction with Terminal and Port Agent. (2) Check next voyage routing — Malacca or Lombok Strait. If Lombok, no draft restriction. (3) If Malacca, max cargo may need reduction to 98,000 MT for safe transit draft. (4) Coordinate with Operations Manager and charterer on any cargo quantity adjustment. (5) Instruct Master and C/O to finalize stability calculations."} /></td></tr>
        </tbody></table></div>
        </div>
        <div className="card"><div className="card-h"><h3>Stowage Plan — Review History</h3></div>
        <div className="tbl-w"><table><thead><tr><th>Date</th><th>Action</th><th>Vessel</th><th>Voyage</th><th>Cargo</th><th>Decision</th><th>Status</th></tr></thead><tbody>
        <tr><td>31 Jul</td><td><St cls="st-warn">Under Review</St></td><td>MV Gulf Pioneer</td><td>Busan→Basra</td><td>100K MT Basrah Light</td><td>Draft restriction check — pending routing decision</td><td><St cls="st-warn">Pending</St></td></tr>
        <tr><td>28 Jul</td><td><St cls="st-ok">Approved</St></td><td>MV Nordic Spirit</td><td>Ras Tanura→Rott</td><td>105K MT Arab Light</td><td>Stowage plan approved — COW plan included</td><td><St cls="st-ok">Closed</St></td></tr>
        <tr><td>22 Jul</td><td><St cls="st-ok">Approved</St></td><td>MV Atlantic Star</td><td>Fujairah→Antwerp</td><td>48K MT Gasoil</td><td>Approved — segregation OK for multi-grade</td><td><St cls="st-ok">Closed</St></td></tr>
        <tr><td>15 Jul</td><td><St cls="st-err">Escalation</St></td><td>MV Pacific Dawn</td><td>Singapore→Rott</td><td>42K MT Gasoil</td><td>Cargo incompatibility flagged — Ops Manager consulted</td><td><St cls="st-ok">Resolved</St></td></tr>
        <tr><td>10 Jul</td><td><St cls="st-ok">Approved</St></td><td>MV Gulf Pioneer</td><td>Basra→Busan</td><td>98K MT Basrah Light</td><td>Approved with Malacca routing confirmed</td><td><St cls="st-ok">Closed</St></td></tr>
        </tbody></table></div></div>
      </>
    )
  },

  'bunker': {
    "ROB": () => (
      <>
        <PcFormTrigger
          buttonLabel="+ Emergency Bunker Stem"
          title="Request Emergency Bunker Stem"
          formId="form-emergency-stem"
          submitLabel="Submit Emergency Request"
          secondaryLabel="Save Draft"
        >
          <div className="form-grid">
            <div className="fg"><label>Vessel *</label><select required><VesselOptions /></select></div>
            <div className="fg"><label>Port *</label><input type="text" required placeholder="e.g. Busan" /></div>
          </div>
          <div className="form-grid">
            <div className="fg"><label>Fuel Type *</label><select required><option value="">— Select —</option><option>HSFO (3.5%S)</option><option>VLSFO (0.5%S)</option><option>MGO (0.1%S)</option><option>LSMGO</option></select></div>
            <div className="fg"><label>Quantity (MT) *</label><input type="number" required placeholder="e.g. 300" /></div>
          </div>
          <div className="form-grid">
            <div className="fg"><label>Urgency *</label><select required><option value="">— Select —</option><option>Critical — Vessel cannot sail without stem</option><option>Urgent — Below minimum safe ROB</option><option>Planned — Pre-emptive top-up</option></select></div>
            <div className="fg"><label>Required By Date *</label><input type="date" required /></div>
          </div>
          <div className="fg"><label>Justification *</label><textarea required placeholder="Explain why emergency stem is required — current ROB, consumption rate, next available stem port, operational impact..."></textarea></div>
        </PcFormTrigger>
        <div className="kpi-g">
          <div className="kpi"><div className="kl">Fleet HSFO (MT)</div><div className="kv">1,840</div><div className="kc kc-up" style={{color: 'var(--grn)'}}>Adequate</div></div>
          <div className="kpi"><div className="kl">Fleet VLSFO (MT)</div><div className="kv">2,120</div><div className="kc kc-up" style={{color: 'var(--grn)'}}>Adequate</div></div>
          <div className="kpi"><div className="kl">Fleet MGO (MT)</div><div className="kv">485</div><div className="kc kc-n" style={{color: 'var(--amb)'}}>Monitor — Below 500 MT threshold</div></div>
          <div className="kpi"><div className="kl">Fleet Fresh Water (MT)</div><div className="kv">12,400</div><div className="kc kc-up" style={{color: 'var(--grn)'}}>Good</div></div>
        </div>
        <div className="card"><div className="card-h"><h3>Remaining on Board (ROB)</h3></div>
        <div className="tbl-w"><table><thead><tr><th>Vessel</th><th>HSFO MT</th><th>VLSFO MT</th><th>MGO MT</th><th>Lube Oil L</th><th>Fresh Water MT</th><th>Days Remaining</th><th>Last Updated</th><th>Alert</th></tr></thead><tbody>
        <tr><td>MV Pacific Dawn</td><td>280</td><td>620</td><td>145</td><td>8,500</td><td>2,800</td><td>In Port</td><td>31 Jul 0600</td><td><St cls="st-ok">OK</St></td></tr>
        <tr><td>MV Atlantic Star</td><td>350</td><td>580</td><td>120</td><td>9,200</td><td>3,100</td><td>In Port</td><td>31 Jul 0600</td><td><St cls="st-ok">OK</St></td></tr>
        <tr><td>MV Nordic Spirit</td><td>680</td><td>510</td><td>105</td><td>12,400</td><td>3,400</td><td>~15d (sea)</td><td>31 Jul 0600</td><td><St cls="st-warn">MGO Low</St></td></tr>
        <tr><td>MV Gulf Pioneer</td><td>530</td><td>410</td><td>115</td><td>11,800</td><td>3,100</td><td>~12d (sea)</td><td>31 Jul 0600</td><td><St cls="st-err">VLSFO Low</St></td></tr>
        </tbody></table></div></div>
        <div className="card" style={{borderLeft: '3px solid var(--amb)'}}><div className="card-h"><h3>ROB Alerts — Action Required</h3></div>
        <div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Fuel</th><th>Current ROB</th><th>Min Safe ROB</th><th>Deficit</th><th>Next Stem Port</th><th>Next Stem Date</th><th>Risk</th><th>Action</th></tr></thead><tbody>
        <tr><td>MV Nordic Spirit</td><td>MGO</td><td>105 MT</td><td>120 MT</td><td>-15 MT</td><td>Rotterdam</td><td>02 Aug 2026</td><td><St cls="st-warn">Medium — Stem confirmed Rotterdam</St></td><td style={{whiteSpace:'nowrap'}}><ReviewPanel id={"rp-row-1982105556"} title={"Review — MV Nordic Spirit — MGO — 105 MT — 120 MT"} item={"MV Nordic Spirit | MGO | 105 MT | 120 MT | -15 MT | Rotterdam | 02 Aug 2026 | Medium — Stem confirmed Rotterdam"} finding={"Review required for: MV Nordic Spirit — MGO — 105 MT — 120 MT. Details as listed in the table row."} details={"Select an action decision, priority, and assignee. Add notes and submit to record the Port Captain decision in DexCentral."} /></td></tr>
        <tr><td>MV Gulf Pioneer</td><td>VLSFO</td><td>410 MT</td><td>500 MT</td><td>-90 MT</td><td>Busan</td><td>03 Aug 2026</td><td><St cls="st-err">High — Stem pending confirmation</St></td><td style={{whiteSpace:'nowrap'}}><ReviewPanel id={"rp-rob-alert"} title={"Review — Low ROB Alert: MV Gulf Pioneer VLSFO"} item={"MV Gulf Pioneer — VLSFO ROB: 410 MT (Min Safe: 500 MT) — Deficit: 90 MT"} finding={"VLSFO ROB below minimum safe threshold. Vessel currently en route Basra → Busan, ETA 02 Aug. Bunker stem BKR-2026-158 nominated for Busan (HSFO 1,500 MT) but no VLSFO stem arranged. At current consumption rate of 0 MT/day (on HSFO), VLSFO is needed for port maneuvering and ECA compliance on departure."} details={"Recommended action: Arrange additional VLSFO stem at Busan (min 300 MT). Contact SK Energy Marine to add VLSFO to existing order BKR-2026-158, or nominate separate VLSFO supplier. Master requests minimum 500 MT VLSFO for next voyage leg."} /></td></tr>
        </tbody></table></div>
        </div>
        <div className="card"><div className="card-h"><h3>ROB — Bunker Actions & Alert History</h3></div>
        <div className="tbl-w"><table><thead><tr><th>Date</th><th>Action</th><th>Vessel</th><th>Fuel</th><th>Details</th><th>Directed To</th><th>Status</th></tr></thead><tbody>
        <tr><td>31 Jul</td><td><St cls="st-err">Low ROB Alert</St></td><td>MV Gulf Pioneer</td><td>VLSFO</td><td>ROB 410 MT vs min 500 MT — deficit 90 MT</td><td>Operations Manager</td><td><St cls="st-warn">Pending Stem</St></td></tr>
        <tr><td>30 Jul</td><td><St cls="st-ok">Bunkering Complete</St></td><td>MV Pacific Dawn</td><td>VLSFO</td><td>800 MT received Rotterdam — BDN confirmed</td><td>—</td><td><St cls="st-ok">Closed</St></td></tr>
        <tr><td>25 Jul</td><td><St cls="st-info">Emergency Stem</St></td><td>MV Atlantic Star</td><td>VLSFO</td><td>Emergency 200 MT stem at Fujairah — approved by Ops Manager</td><td>Operations Manager</td><td><St cls="st-ok">Delivered</St></td></tr>
        <tr><td>20 Jul</td><td><St cls="st-ok">Bunkering Complete</St></td><td>MV Nordic Spirit</td><td>HSFO</td><td>1,800 MT received Ras Tanura — quality OK</td><td>—</td><td><St cls="st-ok">Closed</St></td></tr>
        <tr><td>12 Jul</td><td><St cls="st-ok">Bunkering Complete</St></td><td>MV Pacific Dawn</td><td>VLSFO</td><td>600 MT received Singapore — quality issue flagged</td><td>Tech Superintendent</td><td><St cls="st-warn">Quality Claim</St></td></tr>
        </tbody></table></div></div>
      </>
    ),
    "Bunker Orders": () => (
      <>
        <PcFormTrigger
          buttonLabel="+ Create Bunker Order"
          title="Create New Bunker Order"
          formId="form-bunker-order"
          submitLabel="Submit Order"
          secondaryLabel="Save Draft"
        >
          <div className="form-grid">
            <div className="fg"><label>Vessel *</label><select required><VesselOptions /></select></div>
            <div className="fg"><label>Port *</label><input type="text" required placeholder="e.g. Rotterdam" /></div>
          </div>
          <div className="form-grid">
            <div className="fg"><label>Fuel Type *</label><select required><option value="">— Select —</option><option>HSFO (3.5%S)</option><option>VLSFO (0.5%S)</option><option>MGO (0.1%S)</option><option>LSMGO</option></select></div>
            <div className="fg"><label>Quantity (MT) *</label><input type="number" required placeholder="e.g. 800" /></div>
          </div>
          <div className="form-grid">
            <div className="fg"><label>Supplier</label><input type="text" placeholder="e.g. Minerva Bunkering" /></div>
            <div className="fg"><label>Delivery Date *</label><input type="date" required /></div>
          </div>
          <div className="fg"><label>Remarks</label><textarea placeholder="Special instructions, delivery window, etc."></textarea></div>
        </PcFormTrigger>
        <div className="card"><div className="card-h"><h3>Bunker Orders</h3></div>
        <div className="tbl-w"><table><thead><tr><th>Order No</th><th>Vessel</th><th>Port</th><th>Fuel Type</th><th>Qty MT</th><th>Supplier</th><th>Delivery Date</th><th>Status</th></tr></thead><tbody>
        <tr><td>BKR-2026-155</td><td>MV Pacific Dawn</td><td>Rotterdam</td><td>VLSFO</td><td>800</td><td>Minerva Bunkering</td><td>30 Jul 2026</td><td><St cls="st-ok">Delivered</St></td></tr>
        <tr><td>BKR-2026-156</td><td>MV Atlantic Star</td><td>Antwerp</td><td>VLSFO</td><td>750</td><td>TotalEnergies Marine</td><td>01 Aug 2026</td><td><St cls="st-info">Confirmed</St></td></tr>
        <tr><td>BKR-2026-157</td><td>MV Nordic Spirit</td><td>Rotterdam</td><td>VLSFO</td><td>1,200</td><td>Vitol Bunkers</td><td>02 Aug 2026</td><td><St cls="st-warn">Pending Confirm</St></td></tr>
        <tr><td>BKR-2026-158</td><td>MV Gulf Pioneer</td><td>Busan</td><td>HSFO</td><td>1,500</td><td>SK Energy Marine</td><td>03 Aug 2026</td><td><St cls="st-warn">Nominated</St></td></tr>
        <tr><td>BKR-2026-159</td><td>MV Gulf Pioneer</td><td>Busan</td><td>MGO</td><td>200</td><td>SK Energy Marine</td><td>03 Aug 2026</td><td><St cls="st-warn">Nominated</St></td></tr>
        <tr><td>BKR-2026-153</td><td>MV Nordic Spirit</td><td>Ras Tanura</td><td>HSFO</td><td>1,000</td><td>Aramco Trading</td><td>19 Jul 2026</td><td><St cls="st-ok">Delivered</St></td></tr>
        </tbody></table></div></div>
        <div className="card" style={{borderLeft: '3px solid var(--pc)'}}><div className="card-h"><h3>Pending Orders — Port Captain Review Required</h3></div>
        <div className="tbl-w"><table><thead><tr><th>Order No</th><th>Vessel</th><th>Port</th><th>Fuel</th><th>Qty MT</th><th>Supplier</th><th>Delivery</th><th>Issue</th><th>Action</th></tr></thead><tbody>
        <tr><td>BKR-2026-157</td><td>MV Nordic Spirit</td><td>Rotterdam</td><td>VLSFO</td><td>1,200</td><td>Vitol Bunkers</td><td>02 Aug</td><td><St cls="st-warn">Awaiting supplier confirmation — follow up required</St></td><td style={{whiteSpace:'nowrap'}}><ReviewPanel id={"rp-bunker-order"} title={"Review — Bunker Order BKR-2026-157 (MV Nordic Spirit)"} item={"BKR-2026-157 — MV Nordic Spirit — Rotterdam — VLSFO 1,200 MT — Vitol Bunkers"} finding={"Order nominated 28 Jul but supplier has not confirmed delivery slot. Vessel ETA Rotterdam 31 Jul 1600. Berth allocation at Europoort pending — barge delivery may need to be at anchorage if berth delayed. Current VLSFO ROB 510 MT, sufficient for 15 days but vessel needs to depart with full bunkers for next Arabian Gulf voyage."} details={"Contact Vitol Bunkers Rotterdam (+31-10-xxx-xxxx) to confirm delivery barge availability for 02 Aug AM. Coordinate with Port Agent Van der Berg for berth/anchorage barge access. If Vitol cannot confirm by 01 Aug 1200, escalate to Operations Manager for alternative supplier nomination."} /></td></tr>
        <tr><td>BKR-2026-158</td><td>MV Gulf Pioneer</td><td>Busan</td><td>HSFO</td><td>1,500</td><td>SK Energy Marine</td><td>03 Aug</td><td><St cls="st-warn">Nominated — berth/anchorage barge delivery TBC</St></td><td style={{whiteSpace:'nowrap'}}><ReviewPanel id={"rp-row-555352173"} title={"Review — BKR-2026-158 — MV Gulf Pioneer — Busan — HSFO"} item={"BKR-2026-158 | MV Gulf Pioneer | Busan | HSFO | 1,500 | SK Energy Marine | 03 Aug | Nominated — berth/anchorage barge delivery TBC"} finding={"Review required for: BKR-2026-158 — MV Gulf Pioneer — Busan — HSFO. Details as listed in the table row."} details={"Select an action decision, priority, and assignee. Add notes and submit to record the Port Captain decision in DexCentral."} /></td></tr>
        </tbody></table></div>
        </div>
        <div className="card"><div className="card-h"><h3>Bunker Orders — Submission & Follow-Up History</h3></div>
        <div className="tbl-w"><table><thead><tr><th>Date</th><th>Action</th><th>Vessel</th><th>Port</th><th>Order</th><th>Supplier</th><th>Qty MT</th><th>Status</th></tr></thead><tbody>
        <tr><td>31 Jul</td><td><St cls="st-warn">Follow-Up Sent</St></td><td>MV Nordic Spirit</td><td>Rotterdam</td><td>BKR-2026-157</td><td>Vitol Bunkers</td><td>1,200 VLSFO</td><td><St cls="st-warn">Awaiting Confirm</St></td></tr>
        <tr><td>30 Jul</td><td><St cls="st-ok">Delivered</St></td><td>MV Pacific Dawn</td><td>Rotterdam</td><td>BKR-2026-155</td><td>Minerva Bunkering</td><td>800 VLSFO</td><td><St cls="st-ok">Closed</St></td></tr>
        <tr><td>28 Jul</td><td><St cls="st-info">Order Placed</St></td><td>MV Gulf Pioneer</td><td>Busan</td><td>BKR-2026-158</td><td>SK Energy Marine</td><td>1,500 HSFO</td><td><St cls="st-warn">Nominated</St></td></tr>
        <tr><td>25 Jul</td><td><St cls="st-err">Escalation</St></td><td>MV Atlantic Star</td><td>Fujairah</td><td>BKR-2026-152</td><td>ENOC Marine</td><td>200 VLSFO</td><td><St cls="st-ok">Emergency Delivered</St></td></tr>
        <tr><td>20 Jul</td><td><St cls="st-ok">Delivered</St></td><td>MV Nordic Spirit</td><td>Ras Tanura</td><td>BKR-2026-148</td><td>Saudi Aramco</td><td>1,800 HSFO</td><td><St cls="st-ok">Closed</St></td></tr>
        </tbody></table></div></div>
      </>
      ),
      "Quality Reports": () => (
        <>
          <div className="card"><div className="card-h"><h3><Ic name="fa-flask" className="card-h-ic" /> Bunker Quality Test Results</h3></div>
          <div className="tbl-w"><table><thead><tr><th>Sample No</th><th>Vessel</th><th>Port</th><th>Fuel Type</th><th>Density kg/m³</th><th>Viscosity cSt</th><th>Sulphur %</th><th>Water %</th><th>Status</th><th>Action</th></tr></thead><tbody>
          <tr><td>BQ-2026-301</td><td>MV Pacific Dawn</td><td>Rotterdam</td><td>VLSFO</td><td>945.2</td><td>38.5</td><td>0.46</td><td>0.03</td><td><St cls="st-ok">On Spec</St></td><td style={{whiteSpace:'nowrap'}}><ReviewPanel id={"rp-row-942247252"} title={"Review — BQ-2026-301 — MV Pacific Dawn — Rotterdam — VLSFO"} item={"BQ-2026-301 | MV Pacific Dawn | Rotterdam | VLSFO | 945.2 | 38.5 | 0.46 | 0.03 | On Spec"} finding={"Review required for: BQ-2026-301 — MV Pacific Dawn — Rotterdam — VLSFO. Details as listed in the table row."} details={"Select an action decision, priority, and assignee. Add notes and submit to record the Port Captain decision in DexCentral."} /></td></tr>
          <tr><td>BQ-2026-302</td><td>MV Atlantic Star</td><td>Fujairah</td><td>VLSFO</td><td>952.8</td><td>42.1</td><td>0.49</td><td>0.04</td><td><St cls="st-ok">On Spec</St></td><td style={{whiteSpace:'nowrap'}}><ReviewPanel id={"rp-row-135472681"} title={"Review — BQ-2026-302 — MV Atlantic Star — Fujairah — VLSFO"} item={"BQ-2026-302 | MV Atlantic Star | Fujairah | VLSFO | 952.8 | 42.1 | 0.49 | 0.04 | On Spec"} finding={"Review required for: BQ-2026-302 — MV Atlantic Star — Fujairah — VLSFO. Details as listed in the table row."} details={"Select an action decision, priority, and assignee. Add notes and submit to record the Port Captain decision in DexCentral."} /></td></tr>
          <tr><td>BQ-2026-303</td><td>MV Nordic Spirit</td><td>Ras Tanura</td><td>HSFO</td><td>988.5</td><td>312.0</td><td>3.42</td><td>0.08</td><td><St cls="st-ok">On Spec</St></td><td style={{whiteSpace:'nowrap'}}><ReviewPanel id={"rp-row-1643533194"} title={"Review — BQ-2026-303 — MV Nordic Spirit — Ras Tanura — HSFO"} item={"BQ-2026-303 | MV Nordic Spirit | Ras Tanura | HSFO | 988.5 | 312.0 | 3.42 | 0.08 | On Spec"} finding={"Review required for: BQ-2026-303 — MV Nordic Spirit — Ras Tanura — HSFO. Details as listed in the table row."} details={"Select an action decision, priority, and assignee. Add notes and submit to record the Port Captain decision in DexCentral."} /></td></tr>
          <tr><td>BQ-2026-304</td><td>MV Gulf Pioneer</td><td>Basra</td><td>HSFO</td><td>991.2</td><td>345.0</td><td>3.48</td><td>0.12</td><td><St cls="st-warn">Marginal</St></td><td style={{whiteSpace:'nowrap'}}><ReviewPanel id={"rp-row-77567400"} title={"Review — BQ-2026-304 — MV Gulf Pioneer — Basra — HSFO"} item={"BQ-2026-304 | MV Gulf Pioneer | Basra | HSFO | 991.2 | 345.0 | 3.48 | 0.12 | Marginal"} finding={"Review required for: BQ-2026-304 — MV Gulf Pioneer — Basra — HSFO. Details as listed in the table row."} details={"Select an action decision, priority, and assignee. Add notes and submit to record the Port Captain decision in DexCentral."} /></td></tr>
          <tr><td>BQ-2026-305</td><td>MV Pacific Dawn</td><td>Singapore</td><td>VLSFO</td><td>960.4</td><td>48.2</td><td>0.52</td><td>0.18</td><td><St cls="st-err">Off Spec</St></td><td style={{whiteSpace:'nowrap'}}><ReviewPanel id={"rp-bunker-quality"} title={"Review — Off-Spec Bunker: BQ-2026-305 (MV Pacific Dawn)"} item={"Sample BQ-2026-305 — MV Pacific Dawn — Singapore — VLSFO"} finding={"Water content 0.18% exceeds ISO 8217 limit of 0.05%. Sulphur at 0.52% — borderline (limit 0.50%). Fuel currently segregated in settling tank 2P."} details={"Supplier: Peninsula Petroleum, Singapore. Delivered 12 Jul 2026 — 600 MT VLSFO. BDN No. PEN-SG-2026-4412. Chief Engineer recommends purifier treatment to reduce water content before use. If unsuccessful, supplier claim to be lodged."} /></td></tr>
          <tr><td>BQ-2026-306</td><td>MV Atlantic Star</td><td>Antwerp</td><td>VLSFO</td><td>948.0</td><td>40.5</td><td>0.47</td><td>0.03</td><td><St cls="st-info">Awaiting Lab</St></td><td style={{whiteSpace:'nowrap'}}><ReviewPanel id={"rp-row-449405700"} title={"Review — BQ-2026-306 — MV Atlantic Star — Antwerp — VLSFO"} item={"BQ-2026-306 | MV Atlantic Star | Antwerp | VLSFO | 948.0 | 40.5 | 0.47 | 0.03 | Awaiting Lab"} finding={"Review required for: BQ-2026-306 — MV Atlantic Star — Antwerp — VLSFO. Details as listed in the table row."} details={"Select an action decision, priority, and assignee. Add notes and submit to record the Port Captain decision in DexCentral."} /></td></tr>
          </tbody></table></div></div>
          <div className="card"><div className="card-h"><h3>Bunker Quality — Review & Claims History</h3></div>
          <div className="tbl-w"><table><thead><tr><th>Date</th><th>Action</th><th>Vessel</th><th>Port</th><th>Sample</th><th>Issue</th><th>Decision</th><th>Status</th></tr></thead><tbody>
          <tr><td>31 Jul</td><td><St cls="st-warn">Under Review</St></td><td>MV Pacific Dawn</td><td>Singapore</td><td>BQ-2026-305</td><td>Water 0.18% / Sulphur 0.52%</td><td>Purifier treatment — claim if fails</td><td><St cls="st-warn">Open</St></td></tr>
          <tr><td>22 Jul</td><td><St cls="st-ok">Claim Filed</St></td><td>MV Atlantic Star</td><td>Fujairah</td><td>BQ-2026-298</td><td>Density off-spec 998 vs 991</td><td>Claim $12,400 filed with ENOC</td><td><St cls="st-warn">Pending</St></td></tr>
          <tr><td>15 Jul</td><td><St cls="st-ok">Passed</St></td><td>MV Nordic Spirit</td><td>Ras Tanura</td><td>BQ-2026-290</td><td>All within spec</td><td>No action</td><td><St cls="st-ok">Closed</St></td></tr>
          <tr><td>10 Jul</td><td><St cls="st-ok">Passed</St></td><td>MV Gulf Pioneer</td><td>Basra</td><td>BQ-2026-285</td><td>All within spec</td><td>No action</td><td><St cls="st-ok">Closed</St></td></tr>
          <tr><td>05 Jul</td><td><St cls="st-ok">Settled</St></td><td>MV Pacific Dawn</td><td>Fujairah</td><td>BQ-2026-271</td><td>Cat fines 42 ppm (limit 25)</td><td>Peninsula paid $8,200</td><td><St cls="st-ok">Settled</St></td></tr>
          </tbody></table></div></div>
        </>
      ),
      "Consumption": () => (
        <>
          <div className="kpi-g">
            <div className="kpi"><div className="kl">Fleet HSFO/day (MT)</div><div className="kv">66.5</div><div className="kc kc-up" style={{color: 'var(--grn)'}}>2 vessels at sea</div></div>
            <div className="kpi"><div className="kl">Fleet VLSFO/day (MT)</div><div className="kv">5.9</div><div className="kc kc-up" style={{color: 'var(--grn)'}}>2 vessels in port (aux)</div></div>
            <div className="kpi"><div className="kl">Fleet MGO/day (MT)</div><div className="kv">3.2</div><div className="kc kc-up" style={{color: 'var(--grn)'}}>Normal</div></div>
            <div className="kpi"><div className="kl">Avg Variance vs C/P</div><div className="kv">+0.65%</div><div className="kc kc-n" style={{color: 'var(--amb)'}}>Nordic Spirit over allowance</div></div>
          </div>
          <div className="card"><div className="card-h"><h3>Daily Fuel Consumption — Sea Passage</h3></div>
          <div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Period</th><th>HSFO/day MT</th><th>VLSFO/day MT</th><th>MGO/day MT</th><th>Distance NM</th><th>Speed kts</th><th>C/P Allowance</th><th>Actual</th><th>Variance</th></tr></thead><tbody>
          <tr><td>MV Nordic Spirit</td><td>25-31 Jul</td><td>32.5</td><td>0.0</td><td>1.2</td><td>1,820</td><td>12.8</td><td>31.8 MT/d</td><td>32.5 MT/d</td><td><St cls="st-err">+2.1% Over</St></td></tr>
          <tr><td>MV Gulf Pioneer</td><td>25-31 Jul</td><td>34.0</td><td>0.0</td><td>1.1</td><td>2,240</td><td>13.2</td><td>34.3 MT/d</td><td>34.0 MT/d</td><td><St cls="st-ok">-0.8% Under</St></td></tr>
          </tbody></table></div></div>
          <div className="card"><div className="card-h"><h3>Daily Fuel Consumption — In Port</h3></div>
          <div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Period</th><th>Port</th><th>VLSFO/day MT</th><th>MGO/day MT</th><th>Operation</th><th>Shore Power</th><th>C/P Port Allow.</th><th>Actual</th><th>Variance</th></tr></thead><tbody>
          <tr><td>MV Pacific Dawn</td><td>28-31 Jul</td><td>Rotterdam</td><td>2.8</td><td>0.5</td><td>Discharging</td><td>No</td><td>3.5 MT/d</td><td>3.3 MT/d</td><td><St cls="st-ok">-5.7% Under</St></td></tr>
          <tr><td>MV Atlantic Star</td><td>29-31 Jul</td><td>Antwerp</td><td>3.1</td><td>0.4</td><td>Loading</td><td>No</td><td>3.5 MT/d</td><td>3.5 MT/d</td><td><St cls="st-ok">0.0% On Target</St></td></tr>
          </tbody></table></div></div>
          <div className="card" style={{borderLeft: '3px solid var(--red)'}}><div className="card-h"><h3>Consumption Variance Alert</h3></div>
          <div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Voyage</th><th>C/P Type</th><th>Allowance</th><th>Actual 7-day Avg</th><th>Cumulative Over (MT)</th><th>Est. Financial Impact</th><th>Status</th><th>Action</th></tr></thead><tbody>
          <tr><td>MV Nordic Spirit</td><td>V-2026-NS-014</td><td>Time Charter</td><td>31.8 MT/d HSFO</td><td>32.5 MT/d</td><td>4.9 MT</td><td>~$2,940 (HSFO $600/MT)</td><td><St cls="st-warn">Under Review</St></td><td style={{whiteSpace:'nowrap'}}><ReviewPanel id={"rp-consumption"} title={"Review — Overconsumption: MV Nordic Spirit V-2026-NS-014"} item={"MV Nordic Spirit — Voyage V-2026-NS-014 — Ras Tanura → Rotterdam — Time Charter"} finding={"7-day rolling average consumption 32.5 MT/d HSFO vs C/P allowance 31.8 MT/d (+2.1%). Cumulative overconsumption this voyage: 4.9 MT (~$2,940). Primary cause: adverse weather in Bay of Biscay and English Channel (BF 5 headwinds) requiring higher RPM to maintain ETA. Master reports hull fouling also contributing — last hull clean Feb 2026."} details={"Consider: (1) Accept variance — weather-related, within reasonable tolerance. (2) Instruct Master to reduce speed by 0.3 kts to compensate remaining voyage leg. (3) Flag to Operations Manager for charterer communication if cumulative overconsumption exceeds $5,000 threshold. (4) Coordinate with Tech Superintendent re hull cleaning at Rotterdam if berth time allows. Next voyage: Arab Gulf — consumption should normalize in calmer waters."} /></td></tr>
          </tbody></table></div>
          </div>
          <div className="card"><div className="card-h"><h3>Consumption — Monitoring & Escalation History</h3></div>
          <div className="tbl-w"><table><thead><tr><th>Date</th><th>Action</th><th>Vessel</th><th>Voyage</th><th>Variance</th><th>Decision</th><th>Status</th></tr></thead><tbody>
          <tr><td>31 Jul</td><td><St cls="st-warn">Overconsumption</St></td><td>MV Nordic Spirit</td><td>V-2026-NS-014</td><td>+2.1%</td><td>Weather-related — monitoring</td><td><St cls="st-warn">Monitoring</St></td></tr>
          <tr><td>25 Jul</td><td><St cls="st-ok">Normal</St></td><td>MV Pacific Dawn</td><td>V-2026-089</td><td>-0.8%</td><td>Under allowance — no action</td><td><St cls="st-ok">OK</St></td></tr>
          <tr><td>20 Jul</td><td><St cls="st-err">Escalation</St></td><td>MV Atlantic Star</td><td>V-2026-088</td><td>+3.8%</td><td>Exceeded $5K — Ops Manager notified</td><td><St cls="st-ok">Resolved</St></td></tr>
          <tr><td>15 Jul</td><td><St cls="st-ok">Normal</St></td><td>MV Gulf Pioneer</td><td>V-2026-087</td><td>+0.3%</td><td>Within tolerance</td><td><St cls="st-ok">OK</St></td></tr>
          <tr><td>10 Jul</td><td><St cls="st-info">Instruction</St></td><td>MV Nordic Spirit</td><td>V-2026-NS-013</td><td>+2.5%</td><td>Master instructed reduce RPM</td><td><St cls="st-ok">Complied</St></td></tr>
          </tbody></table></div></div>
        </>
      )
    },
  
    'port-ops': {
      "Pre-Arrival": () => (
        <>
          <PcFormTrigger
            buttonLabel="+ Pre-Arrival Notification"
            title="Submit Pre-Arrival Notification"
            formId="form-pre-arrival"
            submitLabel="Submit Notification"
            secondaryLabel="Clear"
          >
            <div className="form-grid">
              <div className="fg"><label>Vessel *</label><select required><VesselOptions /></select></div>
              <div className="fg"><label>Port *</label><input type="text" required placeholder="e.g. Rotterdam" /></div>
            </div>
            <div className="form-grid">
              <div className="fg"><label>ETA (Local Time) *</label><input type="datetime-local" required /></div>
              <div className="fg"><label>Purpose *</label><select required><option value="">— Select —</option><option>Loading</option><option>Discharging</option><option>Bunkering</option><option>Crew Change</option><option>Repairs</option><option>Survey / Inspection</option></select></div>
            </div>
            <div className="form-grid">
              <div className="fg"><label>Last Port</label><input type="text" placeholder="e.g. Singapore" /></div>
              <div className="fg"><label>Next Port</label><input type="text" placeholder="e.g. New York" /></div>
            </div>
            <div className="form-grid">
              <div className="fg"><label>Cargo Type</label><select><option value="">— Select —</option><option>Clean Petroleum Products</option><option>Dirty Petroleum Products</option><option>Crude Oil</option><option>Chemicals</option><option>Ballast Only</option></select></div>
              <div className="fg"><label>ISPS Security Level *</label><select required><option value="">— Select —</option><option>Level 1 — Normal</option><option>Level 2 — Heightened</option><option>Level 3 — Exceptional</option></select></div>
            </div>
            <div className="form-grid">
              <div className="fg"><label>Arrival Draft Fwd (m)</label><input type="number" step="0.01" placeholder="e.g. 10.50" /></div>
              <div className="fg"><label>Arrival Draft Aft (m)</label><input type="number" step="0.01" placeholder="e.g. 11.20" /></div>
            </div>
            <div className="fg"><label>Special Requirements</label><textarea placeholder="Hot work, diving, stores delivery, crew change details, etc."></textarea></div>
          </PcFormTrigger>
          <div className="card"><div className="card-h"><h3>Pre-Arrival Status</h3></div>
          <div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Port</th><th>ETA</th><th>Docs Submitted</th><th>Pilot Booked</th><th>Berth Confirmed</th><th>Agent Briefed</th><th>Status</th></tr></thead><tbody>
          <tr><td>MV Pacific Dawn</td><td>Rotterdam</td><td>28 Jul (arrived)</td><td><St cls="st-ok">Yes</St></td><td><St cls="st-ok">Yes</St></td><td><St cls="st-ok">Yes</St></td><td><St cls="st-ok">Yes</St></td><td><St cls="st-ok">Complete</St></td></tr>
          <tr><td>MV Atlantic Star</td><td>Antwerp</td><td>29 Jul (arrived)</td><td><St cls="st-ok">Yes</St></td><td><St cls="st-ok">Yes</St></td><td><St cls="st-ok">Yes</St></td><td><St cls="st-ok">Yes</St></td><td><St cls="st-ok">Complete</St></td></tr>
          <tr><td>MV Nordic Spirit</td><td>Rotterdam</td><td>31 Jul</td><td><St cls="st-ok">Yes</St></td><td><St cls="st-ok">Yes</St></td><td><St cls="st-warn">Pending</St></td><td><St cls="st-ok">Yes</St></td><td><St cls="st-warn">Awaiting Berth</St></td></tr>
          <tr><td>MV Gulf Pioneer</td><td>Busan</td><td>02 Aug</td><td><St cls="st-warn">Partial</St></td><td><St cls="st-warn">Pending</St></td><td><St cls="st-warn">Pending</St></td><td><St cls="st-ok">Yes</St></td><td><St cls="st-err">Action Needed</St></td></tr>
          </tbody></table></div></div>
          <div className="card" style={{borderLeft: '3px solid var(--red)'}}><div className="card-h"><h3>Pre-Arrival Actions Required</h3></div>
          <div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Port</th><th>Issue</th><th>Required By</th><th>Impact</th><th>Escalation</th><th>Action</th></tr></thead><tbody>
          <tr><td>MV Gulf Pioneer</td><td>Busan</td><td>Docs partial, pilot not booked, berth not confirmed</td><td>01 Aug 2026</td><td>Arrival delay if not resolved</td><td><St cls="st-err">Instruct Master + Agent</St></td><td style={{whiteSpace:'nowrap'}}><ReviewPanel id={"rp-pre-arrival"} title={"Review — Pre-Arrival Action Required: MV Gulf Pioneer, Busan"} item={"MV Gulf Pioneer — Busan — ETA 02 Aug 0800 — Multiple pre-arrival items incomplete"} finding={"3 critical items unresolved: (1) Health Declaration overdue — Master has not submitted. (2) Pilot not booked — Port Agent Korea Maritime Agency has not confirmed. (3) Berth not confirmed — Terminal 4 allocation pending. Vessel ETA 02 Aug 0800 — only 24h remaining. Non-compliance with Korean port regulations may result in vessel being refused entry or delayed at anchorage."} details={"Immediate actions: (1) Instruct Master Al-Sabah — submit Health Declaration NOW (escalate to Operations Manager if no response in 4 hours). (2) Instruct Port Agent Busan — confirm pilot booking and berth immediately. (3) If berth not confirmed by 01 Aug 1200, inform Operations Manager of potential anchorage delay and demurrage risk ($42,000/day). (4) Prepare contingency: if Busan entry refused, nearest alternative is Ulsan (40 NM)."} /></td></tr>
          </tbody></table></div>
          </div>
          <div className="card"><div className="card-h"><h3>Pre-Arrival — Action History</h3></div>
          <div className="tbl-w"><table><thead><tr><th>Date</th><th>Action</th><th>Vessel</th><th>Port</th><th>Items</th><th>Issues</th><th>Status</th></tr></thead><tbody>
          <tr><td>31 Jul</td><td><St cls="st-err">Action Required</St></td><td>MV Gulf Pioneer</td><td>Busan</td><td>Health/Pilot/Berth incomplete</td><td>3 critical overdue</td><td><St cls="st-err">Escalated</St></td></tr>
          <tr><td>29 Jul</td><td><St cls="st-ok">Submitted</St></td><td>MV Nordic Spirit</td><td>Rotterdam</td><td>All docs sent</td><td>Berth pending</td><td><St cls="st-warn">Partial</St></td></tr>
          <tr><td>27 Jul</td><td><St cls="st-ok">Submitted</St></td><td>MV Atlantic Star</td><td>Antwerp</td><td>All complete</td><td>None</td><td><St cls="st-ok">Cleared</St></td></tr>
          <tr><td>22 Jul</td><td><St cls="st-ok">Submitted</St></td><td>MV Pacific Dawn</td><td>Rotterdam</td><td>All + customs</td><td>None</td><td><St cls="st-ok">Cleared</St></td></tr>
          <tr><td>18 Jul</td><td><St cls="st-ok">Submitted</St></td><td>MV Nordic Spirit</td><td>Ras Tanura</td><td>Saudi visa + ISPS L2</td><td>None</td><td><St cls="st-ok">Cleared</St></td></tr>
          </tbody></table></div></div>
        </>
      ),
      "Agent Instructions": () => (
        <>
          <PcFormTrigger
            buttonLabel="+ New Agent Instruction"
            title="Create New Agent Instruction"
            formId="form-agent-instr2"
            submitLabel="Send Instruction"
            secondaryLabel="Save Draft"
          >
            <div className="form-grid">
              <div className="fg"><label>Vessel *</label><select required><VesselOptions /></select></div>
              <div className="fg"><label>Port *</label><input type="text" required placeholder="e.g. Busan" /></div>
            </div>
            <div className="form-grid">
              <div className="fg"><label>Agent *</label><input type="text" required placeholder="e.g. Korea Maritime Agency" /></div>
              <div className="fg"><label>Service *</label><select required><option value="">— Select —</option><option>Pilotage</option><option>Towage</option><option>Berth Booking</option><option>Customs Clearance</option><option>Crew Change</option><option>Stores Delivery</option><option>Bunker Coordination</option><option>Repairs</option></select></div>
            </div>
            <div className="fg"><label>Instructions *</label><textarea required placeholder="Detailed instructions for port agent..."></textarea></div>
            <div className="form-grid">
              <div className="fg"><label>Priority *</label><select required><option value="">— Select —</option><option>Urgent</option><option>High</option><option>Normal</option><option>Low</option></select></div>
              <div className="fg"><label>Required By *</label><input type="date" required /></div>
            </div>
            <div className="fg"><label>Cc / Notify</label><select><option value="">— None —</option><option>Operations Manager</option><option>Ops Officer Chen</option><option>Master (Vessel)</option><option>Tech Superintendent</option></select></div>
          </PcFormTrigger>
          <div className="card"><div className="card-h"><h3>Agent Instructions Log</h3></div>
          <div className="tbl-w"><table><thead><tr><th>Ref No</th><th>Vessel</th><th>Port</th><th>Agent</th><th>Service</th><th>Instructions</th><th>Sent Date</th><th>Status</th></tr></thead><tbody>
          <tr><td>AI-2026-201</td><td>MV Pacific Dawn</td><td>Rotterdam</td><td>Van der Berg</td><td>Customs</td><td>Arrange customs clearance for crew stores</td><td>28 Jul 0600</td><td><St cls="st-ok">Done</St></td></tr>
          <tr><td>AI-2026-202</td><td>MV Pacific Dawn</td><td>Rotterdam</td><td>Van der Berg</td><td>Stores</td><td>Coordinate provisions delivery — 30 Jul AM</td><td>28 Jul 0800</td><td><St cls="st-ok">Done</St></td></tr>
          <tr><td>AI-2026-203</td><td>MV Atlantic Star</td><td>Antwerp</td><td>Antwerp Maritime</td><td>Berth Booking</td><td>Confirm berth 742 for 29 Jul 0800 LT</td><td>27 Jul 1400</td><td><St cls="st-ok">Done</St></td></tr>
          <tr><td>AI-2026-204</td><td>MV Atlantic Star</td><td>Antwerp</td><td>Antwerp Maritime</td><td>Pilotage</td><td>Arrange pilot for 29 Jul 0600 pilot station</td><td>27 Jul 1400</td><td><St cls="st-ok">Done</St></td></tr>
          <tr><td>AI-2026-205</td><td>MV Nordic Spirit</td><td>Rotterdam</td><td>Van der Berg</td><td>Berth Booking</td><td>Request earliest berth — Europoort or Botlek</td><td>29 Jul 1000</td><td><St cls="st-warn">Pending</St></td></tr>
          <tr><td>AI-2026-206</td><td>MV Nordic Spirit</td><td>Rotterdam</td><td>Van der Berg</td><td>Towage</td><td>Arrange 3 tugs for berthing — VLCC class</td><td>29 Jul 1000</td><td><St cls="st-info">Confirmed</St></td></tr>
          <tr><td>AI-2026-207</td><td>MV Gulf Pioneer</td><td>Busan</td><td>Korea Maritime</td><td>Pilotage</td><td>Arrange pilot for 02 Aug 0700 pilot station</td><td>30 Jul 0800</td><td><St cls="st-warn">Pending</St></td></tr>
          <tr><td>AI-2026-208</td><td>MV Gulf Pioneer</td><td>Busan</td><td>Korea Maritime</td><td>Bunker Coord</td><td>Coordinate bunker barge alongside during discharge</td><td>30 Jul 0900</td><td><St cls="st-warn">Planning</St></td></tr>
          </tbody></table></div></div>
          <div className="card" style={{borderLeft: '3px solid var(--amb)'}}><div className="card-h"><h3><Ic name="fa-clock" className="card-h-ic" /> Pending Instructions — Follow-Up Required</h3></div>
          <div className="tbl-w"><table><thead><tr><th>Ref</th><th>Vessel</th><th>Agent</th><th>Service</th><th>Sent</th><th>SLA</th><th>Days Pending</th><th>Status</th><th>Action</th></tr></thead><tbody>
          <tr><td>AI-2026-205</td><td>MV Nordic Spirit</td><td>Van der Berg</td><td>Berth Booking</td><td>29 Jul</td><td>24h</td><td>2 days</td><td><St cls="st-err">Overdue</St></td><td style={{whiteSpace:'nowrap'}}><ReviewPanel id={"rp-agent-pending"} title={"Review — Overdue Agent Instruction: AI-2026-205 Berth Booking"} item={"AI-2026-205 — MV Nordic Spirit — Van der Berg — Rotterdam Berth Booking — 2 days overdue"} finding={"Berth booking instruction sent 29 Jul 1000. Agent response SLA: 24 hours. No confirmed berth after 48 hours. Van der Berg reports all Europoort slots occupied, Botlek limited. This is causing demurrage exposure of $45,000/day on vessel anchored since 31 Jul."} details={"Follow-up actions: (1) Call Van der Berg directly — demand written update by 31 Jul 1800. (2) If no response, escalate to Operations Manager to consider alternative agent or direct terminal contact. (3) Document all communications for agent performance review and potential demurrage claim support. (4) Consider engaging Van Ommeren or Vopak directly for alternative discharge options."} /></td></tr>
          <tr><td>AI-2026-207</td><td>MV Gulf Pioneer</td><td>Korea Maritime</td><td>Pilotage</td><td>30 Jul</td><td>48h</td><td>1 day</td><td><St cls="st-warn">Due Today</St></td><td style={{whiteSpace:'nowrap'}}><ReviewPanel id={"rp-row-640674792"} title={"Review — AI-2026-207 — MV Gulf Pioneer — Korea Maritime — Pilotage"} item={"AI-2026-207 | MV Gulf Pioneer | Korea Maritime | Pilotage | 30 Jul | 48h | 1 day | Due Today"} finding={"Review required for: AI-2026-207 — MV Gulf Pioneer — Korea Maritime — Pilotage. Details as listed in the table row."} details={"Select an action decision, priority, and assignee. Add notes and submit to record the Port Captain decision in DexCentral."} /></td></tr>
          <tr><td>AI-2026-208</td><td>MV Gulf Pioneer</td><td>Korea Maritime</td><td>Bunker Coord</td><td>30 Jul</td><td>48h</td><td>1 day</td><td><St cls="st-warn">Due Today</St></td><td style={{whiteSpace:'nowrap'}}><ReviewPanel id={"rp-row-275954173"} title={"Review — AI-2026-208 — MV Gulf Pioneer — Korea Maritime — Bunker Coord"} item={"AI-2026-208 | MV Gulf Pioneer | Korea Maritime | Bunker Coord | 30 Jul | 48h | 1 day | Due Today"} finding={"Review required for: AI-2026-208 — MV Gulf Pioneer — Korea Maritime — Bunker Coord. Details as listed in the table row."} details={"Select an action decision, priority, and assignee. Add notes and submit to record the Port Captain decision in DexCentral."} /></td></tr>
          </tbody></table></div>
          </div>
          <div className="card"><div className="card-h"><h3>Agent Instructions — Sent & Response History</h3></div>
          <div className="tbl-w"><table><thead><tr><th>Date</th><th>Action</th><th>Agent</th><th>Vessel</th><th>Instruction</th><th>SLA</th><th>Status</th></tr></thead><tbody>
          <tr><td>31 Jul</td><td><St cls="st-err">Overdue</St></td><td>Van der Berg</td><td>MV Nordic Spirit</td><td>AI-2026-205: Berth booking</td><td><St cls="st-err">Breached</St></td><td><St cls="st-err">Escalated</St></td></tr>
          <tr><td>30 Jul</td><td><St cls="st-info">Sent</St></td><td>Korea Maritime</td><td>MV Gulf Pioneer</td><td>AI-2026-208: Pilot + berth Busan</td><td><St cls="st-warn">Pending</St></td><td><St cls="st-warn">Awaiting</St></td></tr>
          <tr><td>28 Jul</td><td><St cls="st-ok">Done</St></td><td>Van der Berg</td><td>MV Pacific Dawn</td><td>AI-2026-200: Customs + stores</td><td><St cls="st-ok">Met</St></td><td><St cls="st-ok">Closed</St></td></tr>
          <tr><td>27 Jul</td><td><St cls="st-ok">Done</St></td><td>Antwerp Maritime</td><td>MV Atlantic Star</td><td>AI-2026-198: Berth + pilot</td><td><St cls="st-ok">Met</St></td><td><St cls="st-ok">Closed</St></td></tr>
          <tr><td>22 Jul</td><td><St cls="st-ok">Done</St></td><td>Saudi Maritime</td><td>MV Nordic Spirit</td><td>AI-2026-192: Loading coord</td><td><St cls="st-ok">Met</St></td><td><St cls="st-ok">Closed</St></td></tr>
          </tbody></table></div></div>
        </>
      ),
      "Cargo Operations": () => (
        <>
          <div className="card"><div className="card-h"><h3><Ic name="fa-boxes-stacked" className="card-h-ic" /> Ongoing Cargo Operations</h3></div>
          <div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Port</th><th>Operation</th><th>Cargo</th><th>Qty MT</th><th>Commenced</th><th>Rate MT/h</th><th>ETC</th><th>Progress</th><th>Action</th></tr></thead><tbody>
          <tr><td>MV Pacific Dawn</td><td>Rotterdam</td><td>Discharge</td><td>Gasoil</td><td>42,000</td><td>29 Jul 0600</td><td>1,200</td><td>31 Jul 1200</td><td><div className="prog"><div className="prog-f" style={{width: '72%'}} /></div><span style={{fontSize: '11px'}}>72%</span></td><td style={{whiteSpace:'nowrap'}}><ReviewPanel id={"rp-cargo"} title={"Review — Cargo Issue: MV Pacific Dawn Discharge Rate Drop"} item={"MV Pacific Dawn — Rotterdam — Gasoil Discharge"} finding={"Discharge rate dropped from 1,200 MT/h to 800 MT/h at 0200 LT on 31 Jul. Terminal reports back-pressure issue on shore line. C/O Rivera confirms vessel pumps operating normally."} details={"Current discharge: 30,240 MT of 42,000 MT (72%). Rate drop may delay completion by 6 hours. Terminal engineer investigating. ETD may shift from 31 Jul 1800 to 01 Aug 0200. Demurrage rate: $32,000/day."} /></td></tr>
          <tr><td>MV Atlantic Star</td><td>Antwerp</td><td>Loading</td><td>Naphtha</td><td>46,000</td><td>31 Jul 0600</td><td>1,000</td><td>02 Aug 1400</td><td><div className="prog"><div className="prog-f" style={{width: '18%'}} /></div><span style={{fontSize: '11px'}}>18%</span></td><td style={{whiteSpace:'nowrap'}}><ReviewPanel id={"rp-row-60083939"} title={"Review — MV Atlantic Star — Antwerp — Loading — Naphtha"} item={"MV Atlantic Star | Antwerp | Loading | Naphtha | 46,000 | 31 Jul 0600 | 1,000 | 02 Aug 1400 | 18%"} finding={"Review required for: MV Atlantic Star — Antwerp — Loading — Naphtha. Details as listed in the table row."} details={"Select an action decision, priority, and assignee. Add notes and submit to record the Port Captain decision in DexCentral."} /></td></tr>
          <tr><td>MV Nordic Spirit</td><td>Rotterdam</td><td>Awaiting</td><td>Arab Light</td><td>105,000</td><td>—</td><td>—</td><td>—</td><td><div className="prog"><div className="prog-f" style={{width: '0%'}} /></div><span style={{fontSize: '11px'}}>0%</span></td><td style={{whiteSpace:'nowrap'}}><ReviewPanel id={"rp-row-1083474047"} title={"Review — MV Nordic Spirit — Rotterdam — Awaiting — Arab Light"} item={"MV Nordic Spirit | Rotterdam | Awaiting | Arab Light | 105,000 | — | — | — | 0%"} finding={"Review required for: MV Nordic Spirit — Rotterdam — Awaiting — Arab Light. Details as listed in the table row."} details={"Select an action decision, priority, and assignee. Add notes and submit to record the Port Captain decision in DexCentral."} /></td></tr>
          <tr><td>MV Gulf Pioneer</td><td>Busan</td><td>Awaiting</td><td>Basrah Light</td><td>98,000</td><td>—</td><td>—</td><td>—</td><td><div className="prog"><div className="prog-f" style={{width: '0%'}} /></div><span style={{fontSize: '11px'}}>0%</span></td><td style={{whiteSpace:'nowrap'}}><ReviewPanel id={"rp-row-767299620"} title={"Review — MV Gulf Pioneer — Busan — Awaiting — Basrah Light"} item={"MV Gulf Pioneer | Busan | Awaiting | Basrah Light | 98,000 | — | — | — | 0%"} finding={"Review required for: MV Gulf Pioneer — Busan — Awaiting — Basrah Light. Details as listed in the table row."} details={"Select an action decision, priority, and assignee. Add notes and submit to record the Port Captain decision in DexCentral."} /></td></tr>
          </tbody></table></div></div>
          <div className="card"><div className="card-h"><h3>Cargo Operations — Activity History</h3></div>
          <div className="tbl-w"><table><thead><tr><th>Date</th><th>Action</th><th>Vessel</th><th>Port</th><th>Operation</th><th>Details</th><th>Status</th></tr></thead><tbody>
          <tr><td>31 Jul</td><td><St cls="st-warn">Issue</St></td><td>MV Pacific Dawn</td><td>Rotterdam</td><td>Discharge</td><td>Rate drop 1200 to 800 MT/h — pump issue</td><td><St cls="st-warn">Monitoring</St></td></tr>
          <tr><td>29 Jul</td><td><St cls="st-ok">Commenced</St></td><td>MV Atlantic Star</td><td>Antwerp</td><td>Loading</td><td>48K MT gasoil — rate 1,100 MT/h</td><td><St cls="st-ok">In Progress</St></td></tr>
          <tr><td>25 Jul</td><td><St cls="st-ok">Completed</St></td><td>MV Nordic Spirit</td><td>Ras Tanura</td><td>Loading</td><td>105K MT Arab Light — docs signed</td><td><St cls="st-ok">Closed</St></td></tr>
          <tr><td>22 Jul</td><td><St cls="st-ok">Completed</St></td><td>MV Gulf Pioneer</td><td>Basra</td><td>Loading</td><td>98K MT Basrah Light at ABOT</td><td><St cls="st-ok">Closed</St></td></tr>
          <tr><td>18 Jul</td><td><St cls="st-err">Escalation</St></td><td>MV Pacific Dawn</td><td>Singapore</td><td>Loading</td><td>Shore tank contamination — ops suspended 4h</td><td><St cls="st-ok">Resolved</St></td></tr>
          </tbody></table></div></div>
        </>
      ),
      "Departure": () => (
        <>
          <PcFormTrigger
            buttonLabel="+ Departure Notification"
            title="Departure Notification"
            formId="form-departure"
            submitLabel="Submit Departure Notice"
            secondaryLabel="Clear"
          >
            <div className="form-grid">
              <div className="fg"><label>Vessel *</label><select required><VesselOptions /></select></div>
              <div className="fg"><label>Port *</label><input type="text" required placeholder="e.g. Rotterdam" /></div>
            </div>
            <div className="form-grid">
              <div className="fg"><label>ETD (Local Time) *</label><input type="datetime-local" required /></div>
              <div className="fg"><label>Next Port *</label><input type="text" required placeholder="e.g. New York" /></div>
            </div>
            <div className="form-grid">
              <div className="fg"><label>Departure Draft Fwd (m) *</label><input type="number" step="0.01" required placeholder="e.g. 10.25" /></div>
              <div className="fg"><label>Departure Draft Aft (m) *</label><input type="number" step="0.01" required placeholder="e.g. 10.80" /></div>
            </div>
            <div className="form-grid">
              <div className="fg"><label>Cargo Qty Loaded/Discharged (MT)</label><input type="number" placeholder="e.g. 42000" /></div>
              <div className="fg"><label>B/L or Discharge Certificate No.</label><input type="text" placeholder="e.g. BL-RTM-2026-1234" /></div>
            </div>
            <div className="form-grid">
              <div className="fg"><label>Pilot Booked *</label><select required><option value="">— Select —</option><option>Yes — Confirmed</option><option>Yes — Pending</option><option>No — Not Required</option></select></div>
              <div className="fg"><label>Tugs Required</label><select><option value="">— Select —</option><option>None</option><option>1 tug</option><option>2 tugs</option><option>3 tugs</option><option>4 tugs</option></select></div>
            </div>
            <div className="fg"><label>Remarks</label><textarea placeholder="Any special departure instructions, weather concerns, etc."></textarea></div>
          </PcFormTrigger>
          <div className="card"><div className="card-h"><h3>Departure Status</h3></div>
          <div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Port</th><th>Clearance</th><th>Pilot</th><th>Tugs</th><th>Draft Survey</th><th>Docs Complete</th><th>Status</th></tr></thead><tbody>
          <tr><td>MV Pacific Dawn</td><td>Rotterdam</td><td><St cls="st-warn">Pending</St></td><td><St cls="st-info">Not Booked</St></td><td><St cls="st-info">Not Booked</St></td><td><St cls="st-info">Pending</St></td><td><St cls="st-warn">Partial</St></td><td><St cls="st-warn">Preparing</St></td></tr>
          <tr><td>MV Atlantic Star</td><td>Antwerp</td><td><St cls="st-info">Not Due</St></td><td><St cls="st-info">Not Due</St></td><td><St cls="st-info">Not Due</St></td><td><St cls="st-info">Not Due</St></td><td><St cls="st-info">Not Due</St></td><td><St cls="st-info">Loading</St></td></tr>
          <tr><td>MV Nordic Spirit</td><td>Rotterdam</td><td><St cls="st-info">Not Due</St></td><td><St cls="st-info">Not Due</St></td><td><St cls="st-info">Not Due</St></td><td><St cls="st-info">Not Due</St></td><td><St cls="st-info">Not Due</St></td><td><St cls="st-warn">At Anchor</St></td></tr>
          <tr><td>MV Gulf Pioneer</td><td>Busan</td><td><St cls="st-info">Not Due</St></td><td><St cls="st-info">Not Due</St></td><td><St cls="st-info">Not Due</St></td><td><St cls="st-info">Not Due</St></td><td><St cls="st-info">Not Due</St></td><td><St cls="st-info">En Route</St></td></tr>
          </tbody></table></div></div>
          <div className="card" style={{borderLeft: '3px solid var(--amb)'}}><div className="card-h"><h3>Departure Issues — Action Required</h3></div>
          <div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Port</th><th>Planned ETD</th><th>Revised ETD</th><th>Delay</th><th>Cause</th><th>Impact</th><th>Action</th></tr></thead><tbody>
          <tr><td>MV Pacific Dawn</td><td>Rotterdam</td><td>31 Jul 1800</td><td>01 Aug 0200</td><td>+8h</td><td>Discharge delay (shore pump)</td><td>Tank cleaning schedule compressed — next Laycan at risk if further delay</td><td style={{whiteSpace:'nowrap'}}><ReviewPanel id={"rp-departure"} title={"Review — Departure Delay: MV Pacific Dawn, Rotterdam"} item={"MV Pacific Dawn — Rotterdam — ETD slipped 31 Jul 1800 → 01 Aug 0200 (+8 hours)"} finding={"Discharge completion delayed due to terminal shore pump issue. Discharge now estimated to complete 31 Jul 2200. Post-discharge tank cleaning for Jet A-1 cargo requires 48 hours minimum (wall wash + COW). If cleaning starts 31 Jul 2300, completion by 02 Aug 2300. Loading readiness: 03 Aug. Next fixture Laycan 05-08 Aug — currently achievable but no margin."} details={"Decision required: (1) Close — accept delay, 8-hour slip is manageable within Laycan window. (2) Instruct C/O Rivera to prepare accelerated 36h cleaning plan (parallel cleaning crews). (3) If ETD slips beyond 01 Aug 0600, escalate to Operations Manager — Laycan 05 Aug becomes tight. (4) Instruct Port Agent to arrange pilot for revised ETD. (5) If Laycan missed, Operations Manager must notify charterer Trafigura."} /></td></tr>
          </tbody></table></div>
          </div>
          <div className="card"><div className="card-h"><h3>Departure — Clearance & Delay History</h3></div>
          <div className="tbl-w"><table><thead><tr><th>Date</th><th>Action</th><th>Vessel</th><th>Port</th><th>Sched ETD</th><th>Actual</th><th>Reason</th><th>Status</th></tr></thead><tbody>
          <tr><td>31 Jul</td><td><St cls="st-warn">Delayed</St></td><td>MV Pacific Dawn</td><td>Rotterdam</td><td>31 Jul 1800</td><td>01 Aug 0200</td><td>Terminal pump + tank cleaning</td><td><St cls="st-warn">Monitoring</St></td></tr>
          <tr><td>29 Jul</td><td><St cls="st-ok">Departed</St></td><td>MV Nordic Spirit</td><td>Ras Tanura</td><td>29 Jul 0600</td><td>29 Jul 0545</td><td>Early — all clear</td><td><St cls="st-ok">Closed</St></td></tr>
          <tr><td>27 Jul</td><td><St cls="st-ok">Departed</St></td><td>MV Atlantic Star</td><td>Fujairah</td><td>27 Jul 1200</td><td>27 Jul 1215</td><td>On schedule</td><td><St cls="st-ok">Closed</St></td></tr>
          <tr><td>25 Jul</td><td><St cls="st-ok">Departed</St></td><td>MV Gulf Pioneer</td><td>Basra</td><td>25 Jul 0800</td><td>25 Jul 0830</td><td>Customs delay 30m</td><td><St cls="st-ok">Closed</St></td></tr>
          <tr><td>20 Jul</td><td><St cls="st-err">Escalation</St></td><td>MV Pacific Dawn</td><td>Singapore</td><td>20 Jul 1400</td><td>20 Jul 2000</td><td>Port authority hold — contamination</td><td><St cls="st-ok">Resolved</St></td></tr>
          </tbody></table></div></div>
        </>
      )
    },
  
    'noon': {
      "Daily Noon": () => (
        <>
          <ViewBanner name="Noon Reports" />
          <div className="card"><div className="card-h"><h3>Daily Noon Reports</h3></div>
          <div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Date</th><th>Position</th><th>Course</th><th>Speed kts</th><th>Distance NM</th><th>Wind</th><th>Sea State</th><th>Remarks</th></tr></thead><tbody>
          <tr><td>MV Pacific Dawn</td><td>31 Jul</td><td>51°53'N 004°19'E</td><td>—</td><td>—</td><td>In Port</td><td>W 3</td><td>Calm</td><td>Alongside Europoort B-14, discharging</td></tr>
          <tr><td>MV Pacific Dawn</td><td>30 Jul</td><td>51°53'N 004°19'E</td><td>—</td><td>—</td><td>In Port</td><td>NW 4</td><td>Slight</td><td>Discharging gasoil — 18,000 MT completed</td></tr>
          <tr><td>MV Atlantic Star</td><td>31 Jul</td><td>51°14'N 004°24'E</td><td>—</td><td>—</td><td>In Port</td><td>SW 3</td><td>Calm</td><td>Alongside Berth 742, commenced loading</td></tr>
          <tr><td>MV Atlantic Star</td><td>30 Jul</td><td>51°14'N 004°24'E</td><td>—</td><td>—</td><td>In Port</td><td>S 2</td><td>Calm</td><td>Awaiting loading nomination</td></tr>
          <tr><td>MV Nordic Spirit</td><td>31 Jul</td><td>51°58'N 003°55'E</td><td>045</td><td>8.5</td><td>204</td><td>NW 5</td><td>Moderate</td><td>Approaching Rotterdam pilot station</td></tr>
          <tr><td>MV Nordic Spirit</td><td>30 Jul</td><td>50°42'N 001°18'E</td><td>042</td><td>12.8</td><td>307</td><td>W 4</td><td>Slight</td><td>English Channel — TSS Dover Strait</td></tr>
          <tr><td>MV Gulf Pioneer</td><td>31 Jul</td><td>32°15'N 131°40'E</td><td>048</td><td>13.2</td><td>317</td><td>SE 3</td><td>Slight</td><td>Approaching Busan — ETA 02 Aug 0800</td></tr>
          <tr><td>MV Gulf Pioneer</td><td>30 Jul</td><td>29°50'N 130°05'E</td><td>045</td><td>13.5</td><td>324</td><td>E 4</td><td>Moderate</td><td>East China Sea, good weather</td></tr>
          </tbody></table></div></div>
        </>
      ),
      "Weather": () => (
        <>
          <ViewBanner name="Noon Reports" />
          <div className="card"><div className="card-h"><h3><Ic name="fa-cloud-sun" className="card-h-ic" /> Weather Reports</h3></div>
          <div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Date</th><th>Wind Dir</th><th>Wind Force</th><th>Wave Height m</th><th>Swell</th><th>Visibility NM</th><th>Pressure hPa</th><th>Forecast</th></tr></thead><tbody>
          <tr><td>MV Pacific Dawn</td><td>31 Jul</td><td>W</td><td>BF 3</td><td>0.3</td><td>Low NW</td><td>8</td><td>1018</td><td>Stable, light winds continuing</td></tr>
          <tr><td>MV Atlantic Star</td><td>31 Jul</td><td>SW</td><td>BF 3</td><td>0.4</td><td>Low W</td><td>10</td><td>1016</td><td>Fair, slight wind increase expected PM</td></tr>
          <tr><td>MV Nordic Spirit</td><td>31 Jul</td><td>NW</td><td>BF 5</td><td>1.8</td><td>Mod NW</td><td>6</td><td>1012</td><td>Moderate seas, improving overnight</td></tr>
          <tr><td>MV Gulf Pioneer</td><td>31 Jul</td><td>SE</td><td>BF 3</td><td>0.8</td><td>Low SE</td><td>12</td><td>1014</td><td>Fair conditions for arrival</td></tr>
          </tbody></table></div></div>
        </>
      ),
      "ETA Tracking": () => (
        <>
          <ViewBanner name="Noon Reports" />
          <div className="card"><div className="card-h"><h3><Ic name="fa-location-dot" className="card-h-ic" /> ETA Tracking</h3></div>
          <div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Destination</th><th>Original ETA</th><th>Current ETA</th><th>Variance hrs</th><th>Speed Made Good kts</th><th>Distance Rem NM</th><th>Weather Impact</th></tr></thead><tbody>
          <tr><td>MV Pacific Dawn</td><td>Rotterdam</td><td>28 Jul 0600</td><td>28 Jul 0545</td><td>-0.25</td><td>—</td><td>Arrived</td><td>None</td></tr>
          <tr><td>MV Atlantic Star</td><td>Antwerp</td><td>29 Jul 0800</td><td>29 Jul 0815</td><td>+0.25</td><td>—</td><td>Arrived</td><td>Minor tide delay</td></tr>
          <tr><td>MV Nordic Spirit</td><td>Rotterdam</td><td>31 Jul 1400</td><td>31 Jul 1600</td><td>+2.0</td><td>11.8</td><td>42</td><td>Headwind BF 5 in Channel</td></tr>
          <tr><td>MV Gulf Pioneer</td><td>Busan</td><td>02 Aug 0800</td><td>02 Aug 0730</td><td>-0.5</td><td>13.4</td><td>485</td><td>None — favorable current</td></tr>
          </tbody></table></div></div>
        </>
      ),
      "Cargo Status": () => (
        <>
          <ViewBanner name="Noon Reports" />
          <div className="card"><div className="card-h"><h3><Ic name="fa-boxes-stacked" className="card-h-ic" /> Cargo Status</h3></div>
          <div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Cargo</th><th>Qty MT</th><th>Temp °C</th><th>Pressure</th><th>Tank Condition</th><th>Last Check</th><th>Status</th></tr></thead><tbody>
          <tr><td>MV Pacific Dawn</td><td>Gasoil 0.1%S</td><td>11,760</td><td>28</td><td>Atm</td><td>Normal</td><td>31 Jul 0600</td><td><St cls="st-ok">Discharging</St></td></tr>
          <tr><td>MV Pacific Dawn</td><td>Gasoil 0.1%S (slop)</td><td>85</td><td>26</td><td>Atm</td><td>Normal</td><td>31 Jul 0600</td><td><St cls="st-info">Retained</St></td></tr>
          <tr><td>MV Atlantic Star</td><td>Naphtha</td><td>8,280</td><td>24</td><td>0.12 bar</td><td>IG Topped</td><td>31 Jul 0800</td><td><St cls="st-info">Loading</St></td></tr>
          <tr><td>MV Atlantic Star</td><td>Naphtha (nominated)</td><td>46,000</td><td>—</td><td>—</td><td>—</td><td>—</td><td><St cls="st-info">Target</St></td></tr>
          <tr><td>MV Nordic Spirit</td><td>Arab Light Crude</td><td>105,000</td><td>42</td><td>IG 1500 mmWG</td><td>IG Topped</td><td>31 Jul 0600</td><td><St cls="st-ok">Good — Transit</St></td></tr>
          <tr><td>MV Nordic Spirit</td><td>Arab Light (COW due)</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td><St cls="st-warn">COW Planned</St></td></tr>
          <tr><td>MV Gulf Pioneer</td><td>Basrah Light Crude</td><td>98,000</td><td>38</td><td>IG 1200 mmWG</td><td>IG Topped</td><td>31 Jul 0600</td><td><St cls="st-ok">Good — Transit</St></td></tr>
          <tr><td>MV Gulf Pioneer</td><td>Basrah Light (heating)</td><td>—</td><td>38</td><td>—</td><td>Heating on</td><td>31 Jul 0600</td><td><St cls="st-ok">Maintaining Temp</St></td></tr>
          </tbody></table></div></div>
        </>
      )
    },
  
    'vsl-part': {
      "General Info": () => (
        <>
          <ViewBanner name="Vessel Particulars" />
          <div className="g2">
            {VESSELS.map((v) => (
              <div className="card" key={v.name}>
                <div className="card-h"><h3>{v.name}</h3></div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px 16px', fontSize: 13 }}>
                  <div><strong>Type:</strong> {v.type}</div>
                  <div><strong>DWT:</strong> {v.dwt}</div>
                  <div><strong>Flag:</strong> {v.flag}</div>
                  <div><strong>IMO:</strong> {v.imo}</div>
                  <div><strong>Class:</strong> {v.class}</div>
                  <div><strong>Built:</strong> {v.built}</div>
                  <div><strong>LOA:</strong> {v.type.includes('Crude') ? '250.0 m' : '183.0 m'}</div>
                  <div><strong>Beam:</strong> {v.type.includes('Crude') ? '44.0 m' : '32.2 m'}</div>
                  <div><strong>Summer Draft:</strong> {v.type.includes('Crude') ? '16.5 m' : '12.2 m'}</div>
                  <div><strong>Main Engine:</strong> {v.type.includes('Crude') ? 'MAN B&W 6S60ME-C8.2' : 'MAN B&W 6S50ME-B9.3'}</div>
                  <div><strong>Master:</strong> {v.master}</div>
                  <div><strong>C/O:</strong> {v.co}</div>
                  <div style={{ gridColumn: '1 / -1' }}><strong>Route:</strong> {v.route}</div>
                </div>
              </div>
            ))}
          </div>
        </>
      ),
      "Drawings": () => (
        <>
          <ViewBanner name="Vessel Particulars" />
          <div className="card"><div className="card-h"><h3><Ic name="fa-ruler-combined" className="card-h-ic" /> Vessel Drawings Register</h3></div>
          <div className="tbl-w"><table><thead><tr><th>Drawing No</th><th>Title</th><th>Vessel</th><th>Category</th><th>Rev</th><th>Date</th><th>Format</th></tr></thead><tbody>
          <tr><td>GA-001</td><td>General Arrangement</td><td>MV Pacific Dawn</td><td>Hull</td><td>C</td><td>Mar 2024</td><td>PDF</td></tr>
          <tr><td>MP-001</td><td>Midship Section</td><td>MV Pacific Dawn</td><td>Hull</td><td>B</td><td>Jan 2022</td><td>PDF</td></tr>
          <tr><td>CP-001</td><td>Cargo Piping Diagram</td><td>MV Atlantic Star</td><td>Cargo</td><td>D</td><td>Jun 2024</td><td>PDF</td></tr>
          <tr><td>BP-001</td><td>Ballast Piping Diagram</td><td>MV Atlantic Star</td><td>Piping</td><td>C</td><td>Apr 2023</td><td>PDF</td></tr>
          <tr><td>FP-001</td><td>Fire Plan</td><td>MV Nordic Spirit</td><td>Safety</td><td>E</td><td>Sep 2025</td><td>PDF</td></tr>
          <tr><td>SA-001</td><td>Safety Equipment Layout</td><td>MV Nordic Spirit</td><td>Safety</td><td>D</td><td>Jul 2025</td><td>PDF</td></tr>
          <tr><td>ER-001</td><td>Engine Room Arrangement</td><td>MV Gulf Pioneer</td><td>Engine</td><td>C</td><td>Feb 2024</td><td>PDF</td></tr>
          <tr><td>IG-001</td><td>Inert Gas System Diagram</td><td>MV Gulf Pioneer</td><td>Cargo</td><td>B</td><td>Nov 2023</td><td>PDF</td></tr>
          </tbody></table></div></div>
        </>
      ),
      "Manuals": () => (
        <>
          <ViewBanner name="Vessel Particulars" />
          <div className="card"><div className="card-h"><h3><Ic name="fa-book" className="card-h-ic" /> Vessel Manuals</h3></div>
          <div className="tbl-w"><table><thead><tr><th>Manual ID</th><th>Title</th><th>Vessel</th><th>Category</th><th>Version</th><th>Last Updated</th><th>Pages</th></tr></thead><tbody>
          <tr><td>SMS-001</td><td>Safety Management System Manual</td><td>All Vessels</td><td>ISM</td><td>8.2</td><td>Jan 2026</td><td>245</td></tr>
          <tr><td>SOPEP-PD</td><td>SOPEP — Shipboard Oil Pollution Plan</td><td>MV Pacific Dawn</td><td>Environmental</td><td>5.0</td><td>Mar 2025</td><td>68</td></tr>
          <tr><td>SOPEP-AS</td><td>SOPEP — Shipboard Oil Pollution Plan</td><td>MV Atlantic Star</td><td>Environmental</td><td>4.1</td><td>Jun 2025</td><td>72</td></tr>
          <tr><td>COW-NS</td><td>COW Manual</td><td>MV Nordic Spirit</td><td>Cargo</td><td>3.0</td><td>Feb 2024</td><td>54</td></tr>
          <tr><td>COW-GP</td><td>COW Manual</td><td>MV Gulf Pioneer</td><td>Cargo</td><td>3.1</td><td>Apr 2024</td><td>56</td></tr>
          <tr><td>SSP-001</td><td>Ship Security Plan</td><td>All Vessels</td><td>ISPS</td><td>6.0</td><td>Dec 2025</td><td>112</td></tr>
          <tr><td>ERP-001</td><td>Emergency Response Plan</td><td>All Vessels</td><td>Emergency</td><td>7.3</td><td>Nov 2025</td><td>89</td></tr>
          <tr><td>BRM-001</td><td>Bridge Resource Management Manual</td><td>All Vessels</td><td>Navigation</td><td>4.0</td><td>Aug 2025</td><td>65</td></tr>
          </tbody></table></div></div>
        </>
      ),
      "Class Docs": () => (
        <>
          <ViewBanner name="Vessel Particulars" />
          <div className="card"><div className="card-h"><h3>Class Documentation</h3></div>
          <div className="tbl-w"><table><thead><tr><th>Document</th><th>Vessel</th><th>Class Society</th><th>Issue Date</th><th>Expiry</th><th>Status</th></tr></thead><tbody>
          <tr><td>Class Certificate</td><td>MV Pacific Dawn</td><td>Lloyd's Register</td><td>15 Mar 2024</td><td>14 Mar 2029</td><td><St cls="st-ok">Valid</St></td></tr>
          <tr><td>Class Certificate</td><td>MV Atlantic Star</td><td>Bureau Veritas</td><td>20 Jun 2023</td><td>19 Jun 2028</td><td><St cls="st-ok">Valid</St></td></tr>
          <tr><td>Class Certificate</td><td>MV Nordic Spirit</td><td>DNV</td><td>10 Sep 2024</td><td>09 Sep 2029</td><td><St cls="st-ok">Valid</St></td></tr>
          <tr><td>Class Certificate</td><td>MV Gulf Pioneer</td><td>DNV</td><td>05 Jan 2025</td><td>04 Jan 2030</td><td><St cls="st-ok">Valid</St></td></tr>
          <tr><td>Conditions of Class Report</td><td>MV Pacific Dawn</td><td>Lloyd's Register</td><td>15 Mar 2024</td><td>—</td><td><St cls="st-warn">1 Condition</St></td></tr>
          <tr><td>Annual Survey Status</td><td>MV Atlantic Star</td><td>Bureau Veritas</td><td>01 Jan 2026</td><td>31 Dec 2026</td><td><St cls="st-ok">Completed</St></td></tr>
          <tr><td>Intermediate Survey</td><td>MV Nordic Spirit</td><td>DNV</td><td>10 Sep 2024</td><td>Sep 2027</td><td><St cls="st-ok">Due 2027</St></td></tr>
          <tr><td>Special Survey #1</td><td>MV Gulf Pioneer</td><td>DNV</td><td>05 Jan 2025</td><td>Jan 2030</td><td><St cls="st-ok">Completed</St></td></tr>
          </tbody></table></div></div>
        </>
      ),
      "Certificates": () => (
        <>
          <ViewBanner name="Vessel Particulars" />
          <div className="card"><div className="card-h"><h3>Statutory Certificates</h3></div>
          <div className="tbl-w"><table><thead><tr><th>Certificate</th><th>Vessel</th><th>Issued By</th><th>Issue Date</th><th>Expiry</th><th>Status</th></tr></thead><tbody>
          <tr><td>Safety Management Certificate</td><td>MV Pacific Dawn</td><td>Lloyd's Register</td><td>15 Mar 2024</td><td>14 Mar 2029</td><td><St cls="st-ok">Valid</St></td></tr>
          <tr><td>IOPP Certificate</td><td>MV Pacific Dawn</td><td>Lloyd's Register</td><td>15 Mar 2024</td><td>14 Mar 2029</td><td><St cls="st-ok">Valid</St></td></tr>
          <tr><td>ISPS Certificate</td><td>MV Pacific Dawn</td><td>Marshall Islands</td><td>01 Jun 2025</td><td>31 May 2030</td><td><St cls="st-ok">Valid</St></td></tr>
          <tr><td>Safety Management Certificate</td><td>MV Atlantic Star</td><td>Bureau Veritas</td><td>20 Jun 2023</td><td>19 Jun 2028</td><td><St cls="st-ok">Valid</St></td></tr>
          <tr><td>IOPP Certificate</td><td>MV Atlantic Star</td><td>Bureau Veritas</td><td>20 Jun 2023</td><td>19 Jun 2028</td><td><St cls="st-ok">Valid</St></td></tr>
          <tr><td>IEE Certificate</td><td>MV Atlantic Star</td><td>Bureau Veritas</td><td>01 Jan 2023</td><td>31 Dec 2027</td><td><St cls="st-ok">Valid</St></td></tr>
          <tr><td>Load Line Certificate</td><td>MV Nordic Spirit</td><td>DNV</td><td>10 Sep 2024</td><td>09 Sep 2029</td><td><St cls="st-ok">Valid</St></td></tr>
          <tr><td>Safety Equipment Certificate</td><td>MV Nordic Spirit</td><td>DNV</td><td>10 Sep 2024</td><td>09 Sep 2029</td><td><St cls="st-ok">Valid</St></td></tr>
          <tr><td>Safety Radio Certificate</td><td>MV Nordic Spirit</td><td>Panama Maritime</td><td>05 Jan 2025</td><td>04 Jan 2030</td><td><St cls="st-ok">Valid</St></td></tr>
          <tr><td>CLC Certificate</td><td>MV Gulf Pioneer</td><td>Gard P&I</td><td>20 Feb 2026</td><td>19 Feb 2027</td><td><St cls="st-ok">Valid</St></td></tr>
          <tr><td>Civil Liability Bunker Certificate</td><td>MV Gulf Pioneer</td><td>Gard P&I</td><td>20 Feb 2026</td><td>19 Feb 2027</td><td><St cls="st-ok">Valid</St></td></tr>
          <tr><td>Minimum Safe Manning Certificate</td><td>MV Gulf Pioneer</td><td>Marshall Islands</td><td>15 Aug 2024</td><td>14 Aug 2029</td><td><St cls="st-ok">Valid</St></td></tr>
          </tbody></table></div></div>
        </>
      )
    },
  
    'env-rec': {
      "ORB": () => (
        <>
          <ViewBanner name="Environmental Records" />
          <div className="card"><div className="card-h"><h3><Ic name="fa-book" className="card-h-ic" /> Oil Record Book (ORB) — Part I & II</h3></div>
          <div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Date</th><th>Operation</th><th>Tank</th><th>Qty m³</th><th>Method</th><th>Officer</th><th>Verified</th></tr></thead><tbody>
          <tr><td>MV Pacific Dawn</td><td>28 Jul 2026</td><td>Bilge water discharge via OWS</td><td>Bilge Well E/R</td><td>2.4</td><td>15 ppm OWS</td><td>2/E Santos</td><td><VerifiedIcon /></td></tr>
          <tr><td>MV Pacific Dawn</td><td>25 Jul 2026</td><td>Sludge transfer to slop tank</td><td>Sludge Tank</td><td>3.8</td><td>Internal transfer</td><td>2/E Santos</td><td><VerifiedIcon /></td></tr>
          <tr><td>MV Atlantic Star</td><td>27 Jul 2026</td><td>Sludge landing to shore reception</td><td>Sludge Tank</td><td>12.6</td><td>Shore reception — Antwerp</td><td>C/E Volkov</td><td><VerifiedIcon /></td></tr>
          <tr><td>MV Atlantic Star</td><td>22 Jul 2026</td><td>Bilge water discharge via OWS</td><td>Bilge Well E/R</td><td>1.9</td><td>15 ppm OWS</td><td>2/E Petrov</td><td><VerifiedIcon /></td></tr>
          <tr><td>MV Nordic Spirit</td><td>29 Jul 2026</td><td>Cargo tank washing — COW</td><td>All cargo tanks</td><td>—</td><td>Crude Oil Washing</td><td>C/O Lindqvist</td><td><VerifiedIcon /></td></tr>
          <tr><td>MV Nordic Spirit</td><td>26 Jul 2026</td><td>Slop discharge via ODME</td><td>Slop Tank P&S</td><td>85.0</td><td>ODME — below 15 ppm</td><td>C/O Lindqvist</td><td><VerifiedIcon /></td></tr>
          <tr><td>MV Gulf Pioneer</td><td>28 Jul 2026</td><td>Ballast water exchange — sequential</td><td>WBT 1P, 1S, 2P, 2S</td><td>4,200</td><td>Sequential exchange</td><td>C/O Hassan</td><td><VerifiedIcon /></td></tr>
          <tr><td>MV Gulf Pioneer</td><td>24 Jul 2026</td><td>Sludge transfer</td><td>Sludge Tank</td><td>5.2</td><td>Internal transfer</td><td>2/E Al-Rashid</td><td><VerifiedIcon /></td></tr>
          </tbody></table></div></div>
        </>
      ),
      "GRB": () => (
        <>
          <ViewBanner name="Environmental Records" />
          <div className="card"><div className="card-h"><h3><Ic name="fa-trash-can" className="card-h-ic" /> Garbage Record Book (GRB)</h3></div>
          <div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Date</th><th>Category</th><th>Qty m³</th><th>Disposal Method</th><th>Position</th><th>Officer</th></tr></thead><tbody>
          <tr><td>MV Pacific Dawn</td><td>28 Jul 2026</td><td>A — Plastics</td><td>0.8</td><td>Shore reception — Singapore</td><td>Alongside berth</td><td>Bosun Lee</td></tr>
          <tr><td>MV Pacific Dawn</td><td>28 Jul 2026</td><td>B — Food waste</td><td>1.2</td><td>Discharged at sea ({'>'}12nm)</td><td>01°18N 104°20E</td><td>Bosun Lee</td></tr>
          <tr><td>MV Atlantic Star</td><td>27 Jul 2026</td><td>A — Plastics</td><td>0.6</td><td>Shore reception — Antwerp</td><td>Alongside berth</td><td>Bosun Ivanov</td></tr>
          <tr><td>MV Atlantic Star</td><td>27 Jul 2026</td><td>C — Domestic waste</td><td>1.8</td><td>Shore reception — Antwerp</td><td>Alongside berth</td><td>Bosun Ivanov</td></tr>
          <tr><td>MV Nordic Spirit</td><td>26 Jul 2026</td><td>B — Food waste</td><td>0.9</td><td>Discharged at sea ({'>'}12nm)</td><td>25°42N 56°18E</td><td>Bosun Kvist</td></tr>
          <tr><td>MV Gulf Pioneer</td><td>25 Jul 2026</td><td>F — E-waste</td><td>0.3</td><td>Shore reception — Busan</td><td>Alongside berth</td><td>Bosun Yamamoto</td></tr>
          </tbody></table></div></div>
        </>
      ),
      "CII Records": () => (
        <>
          <ViewBanner name="Environmental Records" />
          <div className="card"><div className="card-h"><h3><Ic name="fa-leaf" className="card-h-ic" /> Carbon Intensity Indicator (CII) Records</h3></div>
          <div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Year</th><th>Required CII</th><th>Attained CII</th><th>Rating</th><th>Trend</th><th>Corrective Action</th></tr></thead><tbody>
          <tr><td>MV Pacific Dawn</td><td>2025</td><td>7.82</td><td>7.45</td><td><St cls="st-ok">B</St></td><td>Improving</td><td>None required</td></tr>
          <tr><td>MV Atlantic Star</td><td>2025</td><td>7.65</td><td>7.21</td><td><St cls="st-ok">A</St></td><td>Stable</td><td>None required</td></tr>
          <tr><td>MV Nordic Spirit</td><td>2025</td><td>4.12</td><td>4.38</td><td><St cls="st-warn">C</St></td><td>Declining</td><td>Speed optimization, hull cleaning Q3</td></tr>
          <tr><td>MV Gulf Pioneer</td><td>2025</td><td>4.25</td><td>4.50</td><td><St cls="st-warn">C</St></td><td>Stable</td><td>Propeller polishing scheduled Aug 2026</td></tr>
          </tbody></table></div></div>
        </>
      ),
      "SEEMP": () => (
        <>
          <ViewBanner name="Environmental Records" />
          <div className="card"><div className="card-h"><h3><Ic name="fa-chart-column" className="card-h-ic" /> Ship Energy Efficiency Management Plan (SEEMP)</h3></div>
          <div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Measure</th><th>Target</th><th>Actual</th><th>Status</th><th>Review Date</th></tr></thead><tbody>
          <tr><td>MV Pacific Dawn</td><td>Speed optimization</td><td>12.5 kts laden</td><td>12.3 kts</td><td><St cls="st-ok">On Track</St></td><td>30 Sep 2026</td></tr>
          <tr><td>MV Pacific Dawn</td><td>Trim optimization</td><td>Even keel ± 0.5m</td><td>+0.3m by stern</td><td><St cls="st-ok">On Track</St></td><td>30 Sep 2026</td></tr>
          <tr><td>MV Atlantic Star</td><td>Hull & propeller cleaning</td><td>Every 18 months</td><td>Last: Feb 2026</td><td><St cls="st-ok">On Track</St></td><td>31 Dec 2026</td></tr>
          <tr><td>MV Atlantic Star</td><td>Auxiliary engine load sharing</td><td>Optimal 60–80%</td><td>72% avg</td><td><St cls="st-ok">On Track</St></td><td>31 Dec 2026</td></tr>
          <tr><td>MV Nordic Spirit</td><td>Weather routing</td><td>100% voyages</td><td>92%</td><td><St cls="st-warn">Needs Attention</St></td><td>30 Sep 2026</td></tr>
          <tr><td>MV Nordic Spirit</td><td>Speed optimization</td><td>13.0 kts laden</td><td>13.4 kts</td><td><St cls="st-err">Exceeding</St></td><td>30 Sep 2026</td></tr>
          <tr><td>MV Gulf Pioneer</td><td>Boiler efficiency</td><td>85% thermal</td><td>83%</td><td><St cls="st-warn">Needs Attention</St></td><td>31 Dec 2026</td></tr>
          <tr><td>MV Gulf Pioneer</td><td>Waste heat recovery</td><td>Economiser 90%</td><td>88%</td><td><St cls="st-ok">On Track</St></td><td>31 Dec 2026</td></tr>
          </tbody></table></div></div>
        </>
      ),
      "MARPOL": () => (
      <>
        <ViewBanner name="Environmental Records" />
        <div className="card"><div className="card-h"><h3><Ic name="fa-earth-americas" className="card-h-ic" /> MARPOL Equipment & Compliance</h3></div>
        <div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Annex</th><th>Equipment</th><th>Last Survey</th><th>Next Due</th><th>Status</th><th>Remarks</th></tr></thead><tbody>
        <tr><td>MV Pacific Dawn</td><td>I — Oil</td><td>Oily Water Separator (OWS)</td><td>15 Mar 2026</td><td>14 Mar 2031</td><td><St cls="st-ok">Valid</St></td><td>15 ppm alarm tested OK</td></tr>
        <tr><td>MV Pacific Dawn</td><td>IV — Sewage</td><td>Sewage Treatment Plant</td><td>15 Mar 2026</td><td>14 Mar 2031</td><td><St cls="st-ok">Valid</St></td><td>Biological type — functioning normally</td></tr>
        <tr><td>MV Atlantic Star</td><td>I — Oil</td><td>ODME System</td><td>20 Jun 2025</td><td>19 Jun 2030</td><td><St cls="st-ok">Valid</St></td><td>Flow meter calibrated</td></tr>
        <tr><td>MV Atlantic Star</td><td>VI — Air</td><td>Scrubber System (EGCS)</td><td>20 Jun 2025</td><td>19 Jun 2030</td><td><St cls="st-ok">Valid</St></td><td>Open-loop — washwater monitoring OK</td></tr>
        <tr><td>MV Nordic Spirit</td><td>I — Oil</td><td>COW System</td><td>10 Sep 2024</td><td>09 Sep 2029</td><td><St cls="st-ok">Valid</St></td><td>Fixed & portable machines tested</td></tr>
        <tr><td>MV Nordic Spirit</td><td>II — NLS</td><td>P&A Manual compliance</td><td>10 Sep 2024</td><td>09 Sep 2029</td><td><St cls="st-ok">Valid</St></td><td>N/A — clean products only</td></tr>
        <tr><td>MV Gulf Pioneer</td><td>I — Oil</td><td>IGS System</td><td>20 Feb 2026</td><td>19 Feb 2031</td><td><St cls="st-ok">Valid</St></td><td>Flue gas type — O₂ ≤ 5%</td></tr>
        <tr><td>MV Gulf Pioneer</td><td>V — Garbage</td><td>Incinerator</td><td>20 Feb 2026</td><td>19 Feb 2028</td><td><St cls="st-warn">Due Soon</St></td><td>Annual survey due Feb 2028</td></tr>
        </tbody></table></div></div>
      </>
    )
  },

  'inspections': {
    "PSC": () => (
      <>
        <ViewBanner name="Inspections" />
        <div className="card"><div className="card-h"><h3>Port State Control (PSC) Inspections</h3></div>
        <div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Port</th><th>Date</th><th>MoU</th><th>Inspector</th><th>Deficiencies</th><th>Detainable</th><th>Status</th></tr></thead><tbody>
        <tr><td>MV Pacific Dawn</td><td>Rotterdam</td><td>15 Jul 2026</td><td>Paris MoU</td><td>Capt. Van Dijk</td><td>0</td><td>No</td><td><St cls="st-ok">Clear</St></td></tr>
        <tr><td>MV Pacific Dawn</td><td>Singapore</td><td>02 Mar 2026</td><td>Tokyo MoU</td><td>Insp. Tan</td><td>1</td><td>No</td><td><St cls="st-ok">Cleared</St></td></tr>
        <tr><td>MV Atlantic Star</td><td>Antwerp</td><td>20 Jun 2026</td><td>Paris MoU</td><td>Capt. Dupont</td><td>2</td><td>No</td><td><St cls="st-warn">Rectified</St></td></tr>
        <tr><td>MV Atlantic Star</td><td>Fujairah</td><td>10 Jan 2026</td><td>Indian Ocean MoU</td><td>Insp. Nair</td><td>0</td><td>No</td><td><St cls="st-ok">Clear</St></td></tr>
        <tr><td>MV Nordic Spirit</td><td>Rotterdam</td><td>28 May 2026</td><td>Paris MoU</td><td>Capt. Eriksen</td><td>3</td><td>No</td><td><St cls="st-warn">Action Required</St></td></tr>
        <tr><td>MV Gulf Pioneer</td><td>Busan</td><td>05 Apr 2026</td><td>Tokyo MoU</td><td>Insp. Park</td><td>1</td><td>No</td><td><St cls="st-ok">Cleared</St></td></tr>
        </tbody></table></div></div>
      </>
    ),
    "Flag State": () => (
      <>
        <ViewBanner name="Inspections" />
        <div className="card"><div className="card-h"><h3><Ic name="fa-flag" className="card-h-ic" /> Flag State Inspections</h3></div>
        <div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Flag</th><th>Inspection Date</th><th>Inspector</th><th>Findings</th><th>Status</th></tr></thead><tbody>
        <tr><td>MV Pacific Dawn</td><td>Marshall Islands</td><td>10 Feb 2026</td><td>ABS Surveyor Martinez</td><td>0</td><td><St cls="st-ok">Satisfactory</St></td></tr>
        <tr><td>MV Atlantic Star</td><td>Liberia</td><td>15 Dec 2025</td><td>LISCR Inspector Brown</td><td>1 — Minor</td><td><St cls="st-ok">Closed</St></td></tr>
        <tr><td>MV Nordic Spirit</td><td>Panama</td><td>20 Mar 2026</td><td>PMA Inspector Vargas</td><td>0</td><td><St cls="st-ok">Satisfactory</St></td></tr>
        <tr><td>MV Gulf Pioneer</td><td>Marshall Islands</td><td>08 May 2026</td><td>ABS Surveyor Kim</td><td>2 — Minor</td><td><St cls="st-warn">In Progress</St></td></tr>
        </tbody></table></div></div>
      </>
    ),
    "Vetting": () => (
      <>
        <ViewBanner name="Inspections" />
        <div className="card"><div className="card-h"><h3>Vetting Inspections (SIRE / CDI)</h3></div>
        <div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Requestor</th><th>Type</th><th>Date</th><th>Inspector</th><th>Observations</th><th>Risk Rating</th><th>Status</th></tr></thead><tbody>
        <tr><td>MV Pacific Dawn</td><td>Shell Trading</td><td>SIRE 2.0</td><td>12 Jul 2026</td><td>Capt. Reynolds</td><td>4</td><td><St cls="st-ok">Low</St></td><td>Accepted</td></tr>
        <tr><td>MV Pacific Dawn</td><td>BP Shipping</td><td>SIRE 2.0</td><td>15 Mar 2026</td><td>Capt. Okonkwo</td><td>6</td><td><St cls="st-ok">Low</St></td><td>Accepted</td></tr>
        <tr><td>MV Atlantic Star</td><td>TotalEnergies</td><td>SIRE 2.0</td><td>22 Jun 2026</td><td>Capt. Leclerc</td><td>8</td><td><St cls="st-warn">Medium</St></td><td>Conditional</td></tr>
        <tr><td>MV Nordic Spirit</td><td>ExxonMobil</td><td>CDI-T</td><td>05 May 2026</td><td>Capt. Andrews</td><td>3</td><td><St cls="st-ok">Low</St></td><td>Accepted</td></tr>
        <tr><td>MV Nordic Spirit</td><td>Chevron</td><td>SIRE 2.0</td><td>18 Feb 2026</td><td>Capt. Yamamoto</td><td>5</td><td><St cls="st-ok">Low</St></td><td>Accepted</td></tr>
        <tr><td>MV Gulf Pioneer</td><td>Saudi Aramco</td><td>CDI-T</td><td>10 Apr 2026</td><td>Capt. Al-Qahtani</td><td>7</td><td><St cls="st-warn">Medium</St></td><td>Under Review</td></tr>
        </tbody></table></div></div>
      </>
    ),
    "Internal": () => (
      <>
        <ViewBanner name="Inspections" />
        <div className="card"><div className="card-h"><h3>Internal Audits & Inspections</h3></div>
        <div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Audit Type</th><th>Auditor</th><th>Date</th><th>Findings</th><th>NCRs</th><th>Status</th></tr></thead><tbody>
        <tr><td>MV Pacific Dawn</td><td>ISM Internal Audit</td><td>DPA — Capt. Mendoza</td><td>20 Jun 2026</td><td>3</td><td>0</td><td><St cls="st-ok">Closed</St></td></tr>
        <tr><td>MV Atlantic Star</td><td>ISPS Internal Audit</td><td>CSO — Mr. Hartmann</td><td>15 May 2026</td><td>2</td><td>0</td><td><St cls="st-ok">Closed</St></td></tr>
        <tr><td>MV Nordic Spirit</td><td>ISM Internal Audit</td><td>DPA — Capt. Mendoza</td><td>10 Apr 2026</td><td>5</td><td>1</td><td><St cls="st-warn">CAP Open</St></td></tr>
        <tr><td>MV Gulf Pioneer</td><td>Navigation Audit</td><td>Marine Supt.</td><td>28 Mar 2026</td><td>4</td><td>0</td><td><St cls="st-ok">Closed</St></td></tr>
        </tbody></table></div></div>
      </>
    ),
    "Condition Survey": () => (
      <>
        <ViewBanner name="Inspections" />
        <div className="card"><div className="card-h"><h3><Ic name="fa-ruler" className="card-h-ic" /> Condition of Class Surveys</h3></div>
        <div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Surveyor</th><th>Area</th><th>Date</th><th>Condition Rating</th><th>Recommendations</th><th>Priority</th></tr></thead><tbody>
        <tr><td>MV Pacific Dawn</td><td>Lloyd's — Surveyor Adams</td><td>Hull plating — WBT</td><td>15 Mar 2026</td><td><St cls="st-ok">Good</St></td><td>Continue monitoring</td><td>Low</td></tr>
        <tr><td>MV Pacific Dawn</td><td>Lloyd's — Surveyor Adams</td><td>Cargo pipelines</td><td>15 Mar 2026</td><td><St cls="st-warn">Fair</St></td><td>Renew gaskets next DD</td><td>Medium</td></tr>
        <tr><td>MV Atlantic Star</td><td>BV — Surveyor Moreau</td><td>Main deck plating</td><td>20 Jun 2025</td><td><St cls="st-ok">Good</St></td><td>No action required</td><td>Low</td></tr>
        <tr><td>MV Nordic Spirit</td><td>DNV — Surveyor Berg</td><td>Ballast tanks coating</td><td>10 Sep 2024</td><td><St cls="st-err">Poor</St></td><td>Re-coat during DD Aug 2026</td><td>High</td></tr>
        <tr><td>MV Nordic Spirit</td><td>DNV — Surveyor Berg</td><td>Rudder & steering</td><td>10 Sep 2024</td><td><St cls="st-ok">Good</St></td><td>Clearances within limits</td><td>Low</td></tr>
        <tr><td>MV Gulf Pioneer</td><td>DNV — Surveyor Larsen</td><td>Engine room structure</td><td>20 Feb 2026</td><td><St cls="st-ok">Good</St></td><td>Minor corrosion — monitor</td><td>Low</td></tr>
        </tbody></table></div></div>
      </>
    )
  },

  'tech-reports': {
    "Fleet Tech Summary": () => (
      <>
        <ViewBanner name="Technical Reports" />
        <div className="kpi-g">
          <div className="kpi"><div className="kl">Fleet PMS Compliance</div><div className="kv">91.4%</div><div className="kc kc-up">+1.2% from last month</div></div>
          <div className="kpi"><div className="kl">Total Open Defects</div><div className="kv">14</div><div className="kc kc-dn">3 critical</div></div>
          <div className="kpi"><div className="kl">Avg Defect Resolution</div><div className="kv">18d</div><div className="kc kc-up">Improved from 22d</div></div>
          <div className="kpi"><div className="kl">Fleet Budget Variance</div><div className="kv">+3.2%</div><div className="kc kc-dn">Over budget — spares</div></div>
        </div>
        <div className="card"><div className="card-h"><h3><Ic name="fa-chart-column" className="card-h-ic" /> Fleet Technical Summary — Q3 2026</h3></div>
        <div className="tbl-w"><table><thead><tr><th>Vessel</th><th>PMS Compliance %</th><th>Open Defects</th><th>Overdue Jobs</th><th>Class Conditions</th><th>Budget Variance</th></tr></thead><tbody>
        <tr><td>MV Pacific Dawn</td><td><strong>94.2%</strong></td><td>3</td><td>2</td><td>0</td><td><span style={{color: 'var(--ok)'}}>-1.4%</span></td></tr>
        <tr><td>MV Atlantic Star</td><td><strong>92.8%</strong></td><td>2</td><td>1</td><td>0</td><td><span style={{color: 'var(--ok)'}}>-0.8%</span></td></tr>
        <tr><td>MV Nordic Spirit</td><td><strong>87.5%</strong></td><td>5</td><td>4</td><td>2</td><td><span style={{color: 'var(--err)'}}>+8.1%</span></td></tr>
        <tr><td>MV Gulf Pioneer</td><td><strong>90.9%</strong></td><td>4</td><td>2</td><td>1</td><td><span style={{color: 'var(--err)'}}>+5.6%</span></td></tr>
        </tbody></table></div></div>
      </>
    ),
    "PMS Reports": () => (
      <>
        <ViewBanner name="Technical Reports" />
        <div className="card"><div className="card-h"><h3><Ic name="fa-wrench" className="card-h-ic" /> Planned Maintenance System — Status by System</h3></div>
        <div className="tbl-w"><table><thead><tr><th>Vessel</th><th>System</th><th>Total Jobs</th><th>Completed</th><th>Overdue</th><th>Compliance %</th><th>Last Updated</th></tr></thead><tbody>
        <tr><td>MV Pacific Dawn</td><td>Main Engine</td><td>42</td><td>40</td><td>1</td><td>95.2%</td><td>30 Jul 2026</td></tr>
        <tr><td>MV Pacific Dawn</td><td>Deck Machinery</td><td>28</td><td>26</td><td>1</td><td>92.9%</td><td>29 Jul 2026</td></tr>
        <tr><td>MV Atlantic Star</td><td>Main Engine</td><td>38</td><td>36</td><td>0</td><td>94.7%</td><td>30 Jul 2026</td></tr>
        <tr><td>MV Atlantic Star</td><td>Cargo System</td><td>35</td><td>33</td><td>1</td><td>94.3%</td><td>28 Jul 2026</td></tr>
        <tr><td>MV Nordic Spirit</td><td>Main Engine</td><td>52</td><td>45</td><td>3</td><td>86.5%</td><td>30 Jul 2026</td></tr>
        <tr><td>MV Nordic Spirit</td><td>Boiler Plant</td><td>24</td><td>20</td><td>2</td><td>83.3%</td><td>27 Jul 2026</td></tr>
        <tr><td>MV Gulf Pioneer</td><td>Main Engine</td><td>48</td><td>44</td><td>2</td><td>91.7%</td><td>30 Jul 2026</td></tr>
        <tr><td>MV Gulf Pioneer</td><td>Safety Equipment</td><td>30</td><td>28</td><td>0</td><td>93.3%</td><td>29 Jul 2026</td></tr>
        </tbody></table></div></div>
      </>
    ),
    "Defect Analysis": () => (
      <>
        <ViewBanner name="Technical Reports" />
        <div className="card"><div className="card-h"><h3>Open Defect Analysis</h3></div>
        <div className="tbl-w"><table><thead><tr><th>Defect ID</th><th>Vessel</th><th>System</th><th>Description</th><th>Severity</th><th>Status</th><th>Days Open</th><th>Assigned To</th></tr></thead><tbody>
        <tr><td>DEF-2026-089</td><td>MV Nordic Spirit</td><td>Boiler</td><td>Boiler #1 tube leak — reduced capacity</td><td><St cls="st-err">Critical</St></td><td>In Progress</td><td>12</td><td>C/E Nilsson</td></tr>
        <tr><td>DEF-2026-091</td><td>MV Nordic Spirit</td><td>Ballast</td><td>WBT 3P coating breakdown</td><td><St cls="st-warn">Major</St></td><td>Awaiting DD</td><td>45</td><td>Tech Superintendent</td></tr>
        <tr><td>DEF-2026-094</td><td>MV Gulf Pioneer</td><td>Cargo</td><td>Cargo pump #2 seal failure</td><td><St cls="st-err">Critical</St></td><td>Spares ordered</td><td>8</td><td>C/E Haddad</td></tr>
        <tr><td>DEF-2026-097</td><td>MV Gulf Pioneer</td><td>Navigation</td><td>ECDIS #2 intermittent display fault</td><td><St cls="st-warn">Major</St></td><td>Service arranged</td><td>5</td><td>Tech Officer Tanaka</td></tr>
        <tr><td>DEF-2026-101</td><td>MV Pacific Dawn</td><td>Deck</td><td>Windlass brake band wear</td><td><St cls="st-info">Minor</St></td><td>Monitoring</td><td>22</td><td>C/E Dela Cruz</td></tr>
        <tr><td>DEF-2026-103</td><td>MV Pacific Dawn</td><td>Safety</td><td>CO₂ room door gasket deteriorated</td><td><St cls="st-warn">Major</St></td><td>Spares on board</td><td>3</td><td>2/E Santos</td></tr>
        <tr><td>DEF-2026-106</td><td>MV Atlantic Star</td><td>Electrical</td><td>Emergency generator governor hunting</td><td><St cls="st-warn">Major</St></td><td>Shore service booked</td><td>10</td><td>Tech Officer Fernandes</td></tr>
        <tr><td>DEF-2026-108</td><td>MV Atlantic Star</td><td>Hull</td><td>Void space #3 minor ingress</td><td><St cls="st-info">Minor</St></td><td>Monitoring</td><td>30</td><td>C/E Volkov</td></tr>
        </tbody></table></div></div>
      </>
    ),
    "KPI Dashboard": () => (
      <>
        <ViewBanner name="Technical Reports" />
        <div className="kpi-g">
          <div className="kpi"><div className="kl">Fleet PMS Compliance</div><div className="kv" style={{color: 'var(--ok)'}}>91.4%</div><div className="kc kc-up">Target: 90%</div></div>
          <div className="kpi"><div className="kl">Avg Defect Resolution</div><div className="kv">18 days</div><div className="kc kc-up">Target: 21 days</div></div>
          <div className="kpi"><div className="kl">Fleet Downtime</div><div className="kv">2.1 days</div><div className="kc kc-up">Target: ≤ 3 days/month</div></div>
          <div className="kpi"><div className="kl">OPEX Budget Variance</div><div className="kv" style={{color: 'var(--err)'}}>+3.2%</div><div className="kc kc-dn">Target: ±5%</div></div>
        </div>
        <div className="card"><div className="card-h"><h3><Ic name="fa-chart-column" className="card-h-ic" /> Vessel-wise KPI Breakdown — July 2026</h3></div>
        <div className="tbl-w"><table><thead><tr><th>Vessel</th><th>PMS %</th><th>Defect Res. (days)</th><th>Downtime (days)</th><th>OPEX Var.</th><th>CII Rating</th><th>PSC Deficiencies</th><th>Overall</th></tr></thead><tbody>
        <tr><td>MV Pacific Dawn</td><td>94.2%</td><td>14</td><td>0.5</td><td>-1.4%</td><td>B</td><td>0</td><td><St cls="st-ok">Excellent</St></td></tr>
        <tr><td>MV Atlantic Star</td><td>92.8%</td><td>16</td><td>1.0</td><td>-0.8%</td><td>A</td><td>0</td><td><St cls="st-ok">Good</St></td></tr>
        <tr><td>MV Nordic Spirit</td><td>87.5%</td><td>24</td><td>3.5</td><td>+8.1%</td><td>C</td><td>3</td><td><St cls="st-err">Needs Attention</St></td></tr>
        <tr><td>MV Gulf Pioneer</td><td>90.9%</td><td>18</td><td>1.5</td><td>+5.6%</td><td>C</td><td>0</td><td><St cls="st-warn">Fair</St></td></tr>
        </tbody></table></div></div>
      </>
    )
  },

};

export default CONTENT_MAP;