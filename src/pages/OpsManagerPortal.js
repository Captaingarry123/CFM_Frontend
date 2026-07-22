import React, { useState, useCallback, useEffect, useMemo, useRef } from 'react';
import { createPortal } from 'react-dom';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
  ChevronLeft, ChevronRight, Search, Bell, Settings, Sun,
  Anchor, Ship, Fuel, BarChart2, FileText, Eye, ShoppingCart,
  DollarSign, BookOpen, ClipboardCheck, AlertOctagon, Flag,
  Layers, Activity, Wrench, AlertTriangle, X
} from 'lucide-react';
import './OpsManagerPortal.css';
import PortalLogoutButton from '../components/PortalLogoutButton';
import PortalSidebarLogo from '../components/PortalSidebarLogo';
import UnifiedProfileCard from '../components/UnifiedProfileCard';
import { api } from '../utils/api';

// ────────────────────────────────────────────────
// STATIC DATA
// ────────────────────────────────────────────────
const VESSELS = [
  { name: 'MV Pacific Dawn',  type: 'Product Tanker', flag: 'Marshall Islands', imo: '9812301', dwt: '47,000',  built: '2016', cls: "Lloyd's", route: 'Singapore → Rotterdam' },
  { name: 'MV Atlantic Star', type: 'Product Tanker', flag: 'Liberia',           imo: '9812342', dwt: '50,000',  built: '2018', cls: 'BV',      route: 'Fujairah → Antwerp' },
  { name: 'MV Nordic Spirit', type: 'Crude Tanker',   flag: 'Panama',            imo: '9812378', dwt: '110,000', built: '2015', cls: 'DNV',     route: 'Ras Tanura → Rotterdam' },
  { name: 'MV Gulf Pioneer',  type: 'Crude Tanker',   flag: 'Marshall Islands',  imo: '9812399', dwt: '105,000', built: '2017', cls: 'DNV',     route: 'Basra → Busan' },
];

const MODULES = [
  { section: 'Operations Management', id: 'ops-portal',     name: 'Operations Manager Portal', icon: <Anchor size={14}/>,      access: 'FULL',
    tabs: ['Voyage Overview','Port Calls','Bunker Summary','Ops KPIs'] },
  { section: 'Operations Management', id: 'voyage-mgmt',    name: 'Voyage Management',          icon: <Ship size={14}/>,        access: 'FULL',
    tabs: ['Voyage Orders','Charter Party','Port Schedule','Stowage Plan'] },
  { section: 'Operations Management', id: 'bunker-mgmt',    name: 'Bunker Management',          icon: <Fuel size={14}/>,        access: 'FULL',
    tabs: ['ROB','Bunker Orders','Quality Reports','Consumption'] },
  { section: 'Operations Management', id: 'port-ops',       name: 'Port Operations',            icon: <Anchor size={14}/>,      access: 'FULL',
    tabs: ['Pre-Arrival','Agent Instructions','Cargo Operations','Departure'] },
  { section: 'Operations Management', id: 'noon-reports',   name: 'Noon Reports',               icon: <Sun size={14}/>,         access: 'FULL',
    tabs: ['Daily Noon','Weather','ETA Tracking','Cargo Status'] },
  { section: 'Fleet Records',         id: 'vsl-part',       name: 'Vessel Particulars',         icon: <Ship size={14}/>,        access: 'FULL',
    tabs: ['General Info','Drawings','Manuals','Class Docs','Certificates'] },
  { section: 'Fleet Records',         id: 'env-rec',        name: 'Environmental Records',      icon: <Layers size={14}/>,      access: 'FULL',
    tabs: ['ORB','GRB','CII Records','SEEMP','MARPOL'] },
  { section: 'Reports & Analytics',   id: 'tech-reports',   name: 'Technical Reports',          icon: <FileText size={14}/>,    access: 'FULL',
    tabs: ['Fleet Tech Summary','PMS Reports','Defect Analysis','KPI Dashboard'] },
  { section: 'Reports & Analytics',   id: 'analytics',      name: 'Analytics',                  icon: <BarChart2 size={14}/>,   access: 'FULL',
    tabs: ['Fleet Performance','OPEX Trends','Downtime Analysis','CII Analytics'] },
  { section: 'Technical (View Only)', id: 'pms-dash',       name: 'PMS Dashboard',              icon: <Activity size={14}/>,    access: 'VIEW',
    tabs: ['Due Jobs','Overdue','Completed','Class Items'] },
  { section: 'Technical (View Only)', id: 'job-orders',     name: 'Job Orders',                 icon: <Wrench size={14}/>,      access: 'VIEW',
    tabs: ['Create Job','Active Jobs','History','Workshop'] },
  { section: 'Technical (View Only)', id: 'defect-reports', name: 'Defect Reports',             icon: <AlertTriangle size={14}/>,access: 'VIEW',
    tabs: ['Open Defects','In Progress','Closed','Statistics'] },
  { section: 'Technical (View Only)', id: 'drydock',        name: 'Dry Dock Planner',           icon: <Anchor size={14}/>,      access: 'VIEW',
    tabs: ['Schedule','Specification','Yard Selection','Progress Tracker'] },
  { section: 'Technical (View Only)', id: 'repair-orders',  name: 'Repair Orders',              icon: <Wrench size={14}/>,      access: 'VIEW',
    tabs: ['Active Repairs','Quotations','Approval','Completion Reports'] },
  { section: 'Technical (View Only)', id: 'class-surveys',  name: 'Class & Surveys',            icon: <ClipboardCheck size={14}/>,access: 'VIEW',
    tabs: ['Survey Schedule','Certificates','Class Conditions','Flag State'] },
  { section: 'Procurement (View Only)',id: 'purch-req',      name: 'Purchase Requisitions',      icon: <ShoppingCart size={14}/>, access: 'VIEW',
    tabs: ['My Requisitions','Pending Approval','Approved','Rejected'] },
  { section: 'Procurement (View Only)',id: 'budget-ov',      name: 'Budget Overview',            icon: <DollarSign size={14}/>,  access: 'VIEW',
    tabs: ['OPEX','CAPEX','Actuals vs Budget','Variance Analysis'] },
  { section: 'Procurement (View Only)',id: 'opex-mgmt',      name: 'OPEX Management',            icon: <BarChart2 size={14}/>,   access: 'VIEW',
    tabs: ['Running Costs','Repair Costs','Spares Costs','Lubes'] },
  { section: 'Documents (View Only)', id: 'tech-docs',       name: 'Technical Documents',        icon: <BookOpen size={14}/>,    access: 'VIEW',
    tabs: ['ISM Docs','SMS Manuals','Drawings','Circulars'] },
  { section: 'Compliance (View Only)',id: 'inspections',     name: 'Inspections',                icon: <Eye size={14}/>,         access: 'VIEW',
    tabs: ['PSC','Flag State','Vetting','Internal','Condition Survey'] },
  { section: 'Compliance (View Only)',id: 'audit-mgmt',      name: 'Audit Management',           icon: <ClipboardCheck size={14}/>,access: 'VIEW',
    tabs: ['ISM Audits','Findings','CAP','Close-Out'] },
  { section: 'Compliance (View Only)',id: 'ncrs',            name: 'Non-Conformities/NCRs',      icon: <AlertOctagon size={14}/>, access: 'VIEW',
    tabs: ['Open NCRs','Closed NCRs','Root Cause','Corrective Actions'] },
  { section: 'Admin',                 id: 'settings',        name: 'Settings',                   icon: <Settings size={14}/>,    access: 'LIM',
    tabs: ['Notifications','Appearance'] },
];

/* Only these sidebar items are clickable for now. All other modules render
 * normally but clicks are ignored (no page open). */
const CLICKABLE_NAV_IDS = new Set([
  'ops-portal',
  'voyage-mgmt',
  'bunker-mgmt',
  'port-ops',
  'noon-reports',
  'vsl-part',
  'env-rec',
  'tech-reports',
  'analytics',
  'pms-dash',
  'job-orders',
  'defect-reports',
  'drydock',
  'repair-orders',
  'class-surveys',
]);

const isNavClickable = (id) => CLICKABLE_NAV_IDS.has(id);

const OM_NOTIFICATIONS_SEED = [
  { id: 1, title: 'Noon Report overdue — MV Pacific Dawn', desc: 'Daily noon not received by 14:00 UTC. Master to be followed up.', time: '12 min ago', tone: 'warn', read: false },
  { id: 2, title: 'ETA deviation +12 hrs — Rotterdam', desc: 'MV Pacific Dawn ETA revised. Charterer Cargill notified.', time: '1 hr ago', tone: 'warn', read: false },
  { id: 3, title: 'Bunker order pending MD approval', desc: 'BKR-0893 VLSFO 800 MT ($492K) exceeds OM threshold.', time: '3 hrs ago', tone: 'err', read: false },
  { id: 4, title: 'Pre-arrival checklist incomplete', desc: 'MV Nordic Spirit Port Said — 4/8 docs pending.', time: '5 hrs ago', tone: 'err', read: false },
  { id: 5, title: 'All noon reports received', desc: '4/4 vessels reported for Jun 27, 2026.', time: 'Yesterday', tone: 'ok', read: true },
  { id: 6, title: 'CII watch — MV Nordic Spirit', desc: 'Vessel tracking C rating. SEEMP action plan active.', time: '2 days ago', tone: 'info', read: true },
];

// ────────────────────────────────────────────────
// TINY HELPERS
// ────────────────────────────────────────────────
const St = ({ cls, children }) => (
  <span className={`st ${cls}`}><span className="st-d" />{children}</span>
);
const ChartPh = ({ label, h }) => (
  <div className="chart-ph" style={h ? { height: h } : {}}>{label}</div>
);
const FilterBar = ({ children }) => <div className="filter-bar">{children}</div>;
const VesselSelect = () => (
  <select>
    <option>All Vessels</option>
    {VESSELS.map(v => <option key={v.name}>{v.name}</option>)}
  </select>
);

// ────────────────────────────────────────────────
// REVIEW PANEL COMPONENT
// ────────────────────────────────────────────────
const ReviewPanel = ({ ref_, title, reportedBy, level, canClose = true, escalateTo = 'MD / Fleet Director', notes = [] }) => {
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
      <button type="button" className="btn-review" onClick={() => setOpen(true)}>📄 Review &amp; Action</button>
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
              <strong>Reported by:</strong> {reportedBy} ({level}) &bull; <strong>Your authority:</strong> {canClose ? 'Can close within OM frame' : `Requires escalation to ${escalateTo}`}
            </div>
            {notes.length > 0 && (
              <div className="rv-history">
                <div className="rv-history-title">Previous Notes &amp; Actions</div>
                {notes.map((n, i) => (
                  <div className="rv-history-item" key={i}><strong>{n.by}</strong> ({n.date}): {n.text}</div>
                ))}
              </div>
            )}
            <div className="rv-note-label">OM Review Note (Required) *</div>
            <textarea className="rv-note" placeholder="Enter your review observations, instructions, or decision rationale..." />
            <div className="rv-note-label">Action Decision</div>
            <select className="rv-select">
              <option value="">Select action...</option>
              {canClose && <option value="close">Close — Issue resolved within OM authority</option>}
              <option value="instruct-pc">Instruct Port Captain (L2) — Direct port action</option>
              <option value="instruct-oo">Instruct Ops Officer (L3) — Assign task</option>
              <option value="instruct-master">Instruct Master (Vessel) — Direct vessel instruction</option>
              <option value="instruct-ce">Instruct Chief Engineer (Vessel) — Technical vessel action</option>
              <option value="escalate-md">Escalate to MD / Fleet Director</option>
              <option value="coord-td">Coordinate with Tech Director (L1-Tech)</option>
              <option value="coord-dpa">Coordinate with DPA — Compliance matter</option>
              <option value="hold">Put on Hold — Awaiting information</option>
              <option value="return">Return to Submitter — Insufficient information</option>
            </select>
            <div className="rv-note-label" style={{ marginTop: 6 }}>Assign Follow-up To</div>
            <select className="rv-select">
              <option value="">No follow-up assignment</option>
              <option>Port Captain Ramos (L2-Ops) — MV Pacific Dawn</option>
              <option>Port Captain Singh (L2-Ops) — MV Nordic Spirit</option>
              <option>Ops Officer Chen (L3) — Voyage docs</option>
              <option>Ops Officer Patel (L3) — Port coordination</option>
              <option>Master Andersen — MV Pacific Dawn</option>
              <option>Master Johansson — MV Atlantic Star</option>
              <option>Master Kim — MV Nordic Spirit</option>
              <option>Master Al-Rashid — MV Gulf Pioneer</option>
              <option>Tech Director (L1) — Technical matters</option>
              <option>DPA — Compliance matters</option>
            </select>
            <div className="rv-actions">
              <button type="button" className="rv-btn rv-save" onClick={() => { alert('Note saved. Action recorded in audit trail.'); setOpen(false); }}>Save Note &amp; Execute Action</button>
              {canClose && <button type="button" className="rv-btn rv-close" onClick={() => { alert('Item closed with OM note.'); setOpen(false); }}>Close with Note</button>}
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

// ────────────────────────────────────────────────
// TOGGLE FORM WRAPPER (opens as popup modal)
// ────────────────────────────────────────────────
const ToggleForm = ({ label, formId, onSubmit, children }) => {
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
    const form = document.getElementById(formId);
    let valid = true;
    if (form) {
      form.querySelectorAll('[required]').forEach(el => {
        const fg = el.closest('.fg');
        if (!el.value || !el.value.trim()) {
          valid = false;
          if (fg) fg.classList.add('error');
        } else {
          if (fg) fg.classList.remove('error');
        }
      });
    }
    if (!valid) {
      alert('Please fill in all required fields marked with *');
      return;
    }
    alert('Form submitted successfully! Record saved to DexCentral.');
    setShow(false);
  };

  const title = typeof label === 'string' ? label.replace(/^\+\s*/, '') : 'New Form';

  return (
    <>
      <button type="button" className="btn btn-ops btn-sm" onClick={() => setShow(true)}>{label}</button>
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
            aria-label={title}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="rv-modal-head">
              <h4>{title}</h4>
              <button type="button" className="rv-modal-close" onClick={() => setShow(false)} aria-label="Close">×</button>
            </div>
            <form id={formId} className="om-form-modal-body" onSubmit={(e) => { e.preventDefault(); handleSubmit(); }}>
              {children}
              <div className="om-form-modal-actions">
                <button type="button" className="btn btn-ops" onClick={handleSubmit}>{onSubmit || 'Submit'}</button>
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

// ────────────────────────────────────────────────
// VIEW-ONLY BANNER
// ────────────────────────────────────────────────
const ViewBanner = ({ name }) => (
  <div className="view-banner">👁 VIEW ONLY — {name} is managed by Tech Director (L1). Ops Manager has read-only access.</div>
);
const LimBanner = ({ msg }) => (
  <div className="lim-banner">⚙ LIMITED ACCESS — {msg || 'You can update your personal preferences only.'}</div>
);

// ────────────────────────────────────────────────
// TAB CONTENT MAP — All 23 modules
// ────────────────────────────────────────────────

// ── OPS PORTAL ──
const OpsPortalVoyageOverview = () => (
  <>
    <div className="kpi-g">
      <div className="kpi"><div className="kl">Active Voyages</div><div className="kv">4</div><div className="kc kc-up">All 4 vessels at sea</div></div>
      <div className="kpi"><div className="kl">Total Cargo (MT)</div><div className="kv">312,000</div><div className="kc kc-up">Iron Ore + Crude + Products</div></div>
      <div className="kpi"><div className="kl">On-Time ETA</div><div className="kv" style={{color:'var(--ok)'}}>3/4</div><div className="kc kc-n">MV Pacific Dawn +6 hrs deviation</div></div>
      <div className="kpi"><div className="kl">Open Bunker Orders</div><div className="kv">2</div><div className="kc kc-n">$641,500 committed</div></div>
    </div>
    <div className="kpi-g">
      <div className="kpi"><div className="kl">Port Calls This Month</div><div className="kv">6</div><div className="kc kc-up">3 completed, 3 upcoming</div></div>
      <div className="kpi"><div className="kl">Laytime Used (avg)</div><div className="kv">78%</div><div className="kc kc-up">Good — no demurrage risk</div></div>
      <div className="kpi"><div className="kl">Environmental Records</div><div className="kv" style={{color:'var(--ok)'}}>Current</div><div className="kc kc-up">All ORB/GRB up to date</div></div>
      <div className="kpi"><div className="kl">Noon Reports Received</div><div className="kv">4/4</div><div className="kc kc-up">All vessels reported today</div></div>
    </div>
    <div className="g64">
      <div className="card">
        <div className="card-h"><h3>Fleet Position Summary</h3><span className="va">View Map →</span></div>
        <div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Type</th><th>Route</th><th>Position</th><th>Speed (kts)</th><th>ETA</th><th>Status</th></tr></thead><tbody>
          <tr><td><strong>MV Pacific Dawn</strong></td><td>Product Tanker</td><td>Singapore → Rotterdam</td><td>05°12'N 098°45'E</td><td>12.4</td><td><span style={{color:'var(--warn)'}}>Jul 02 +6h</span></td><td><St cls="st-ok">En Route</St></td></tr>
          <tr><td><strong>MV Atlantic Star</strong></td><td>Product Tanker</td><td>Fujairah → Antwerp</td><td>24°30'N 057°10'E</td><td>13.8</td><td>Jul 08 on time</td><td><St cls="st-ok">En Route</St></td></tr>
          <tr><td><strong>MV Nordic Spirit</strong></td><td>Crude Tanker</td><td>Ras Tanura → Rotterdam</td><td>12°45'N 044°22'E</td><td>14.2</td><td>Jul 10 on time</td><td><St cls="st-ok">En Route</St></td></tr>
          <tr><td><strong>MV Gulf Pioneer</strong></td><td>Crude Tanker</td><td>Basra → Busan</td><td>22°18'N 059°42'E</td><td>13.5</td><td>Jul 15 on time</td><td><St cls="st-ok">En Route</St></td></tr>
        </tbody></table></div>
      </div>
      <div className="card">
        <div className="card-h"><h3>Upcoming Events (7 Days)</h3></div>
        {[
          {m:'Jun',d:'28',t:'MV Pacific Dawn — Pre-Arrival Rotterdam',s:'Send agent instructions by 2200 UTC'},
          {m:'Jul',d:'02',t:'MV Pacific Dawn — Arrival Rotterdam',s:'Discharge iron ore 72,000 MT — Inchcape NL'},
          {m:'Jul',d:'03',t:'MV Atlantic Star — Bunker Lift Fujairah',s:'VLSFO 600 MT — Shell UAE'},
          {m:'Jul',d:'05',t:'MV Pacific Dawn — Departure Rotterdam',s:'Next port: Gibraltar for orders'},
          {m:'Jul',d:'07',t:'MV Nordic Spirit — ETA Port Said',s:'Suez Canal transit — agent GAC Egypt'},
        ].map((c,i) => (
          <div className="cal-item" key={i}>
            <div className="cal-dt"><span className="cm">{c.m}</span><span className="cd">{c.d}</span></div>
            <div className="cal-info" style={{flex:1}}><div className="ct">{c.t}</div><div className="cs">{c.s}</div></div>
          </div>
        ))}
      </div>
    </div>
  </>
);

const OpsPortalPortCalls = () => (
  <>
    <FilterBar>
      <input type="text" placeholder="Search port calls..." />
      <VesselSelect />
      <select><option>All Ports</option><option>Rotterdam</option><option>Fujairah</option><option>Singapore</option><option>Antwerp</option><option>Port Said</option></select>
      <select><option>All Status</option><option>Completed</option><option>In Progress</option><option>Upcoming</option></select>
    </FilterBar>
    <div className="card">
      <div className="card-h"><h3>Port Call History &amp; Schedule</h3><button className="btn btn-ops btn-sm">+ Schedule Port Call</button></div>
      <div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Port</th><th>Country</th><th>ETA</th><th>ETD</th><th>Purpose</th><th>Agent</th><th>Status</th></tr></thead><tbody>
        <tr><td><strong>MV Pacific Dawn</strong></td><td>Rotterdam</td><td>Netherlands</td><td>Jul 02 14:00</td><td>Jul 05 06:00</td><td>Discharge</td><td>Inchcape NL</td><td><St cls="st-info">Upcoming</St></td></tr>
        <tr><td><strong>MV Atlantic Star</strong></td><td>Fujairah</td><td>UAE</td><td>Jul 03 08:00</td><td>Jul 03 20:00</td><td>Bunkering</td><td>GAC UAE</td><td><St cls="st-info">Upcoming</St></td></tr>
        <tr><td><strong>MV Nordic Spirit</strong></td><td>Port Said</td><td>Egypt</td><td>Jul 07 06:00</td><td>Jul 08 02:00</td><td>Transit</td><td>GAC Egypt</td><td><St cls="st-info">Upcoming</St></td></tr>
        <tr><td><strong>MV Pacific Dawn</strong></td><td>Singapore</td><td>Singapore</td><td>Jun 01 06:00</td><td>Jun 03 18:00</td><td>Loading</td><td>Inchcape SG</td><td><St cls="st-ok">Completed</St></td></tr>
        <tr><td><strong>MV Gulf Pioneer</strong></td><td>Basra</td><td>Iraq</td><td>Jun 10 08:00</td><td>Jun 13 14:00</td><td>Loading</td><td>Brooge Iraq</td><td><St cls="st-ok">Completed</St></td></tr>
        <tr><td><strong>MV Atlantic Star</strong></td><td>Antwerp</td><td>Belgium</td><td>Jul 10 10:00</td><td>Jul 13 08:00</td><td>Discharge</td><td>Multibel BE</td><td><St cls="st-info">Upcoming</St></td></tr>
      </tbody></table></div>
    </div>
  </>
);

const OpsPortalBunkerSummary = () => (
  <>
    <div className="kpi-g">
      <div className="kpi"><div className="kl">VLSFO ROB (Fleet)</div><div className="kv">3,840 MT</div><div className="kc kc-up">Adequate for current voyages</div></div>
      <div className="kpi"><div className="kl">MGO ROB (Fleet)</div><div className="kv">842 MT</div><div className="kc kc-n">MV Pacific Dawn low — 18 days</div></div>
      <div className="kpi"><div className="kl">Bunker Spend YTD</div><div className="kv">$4.28M</div><div className="kc kc-dn">+8% vs budget</div></div>
      <div className="kpi"><div className="kl">Avg VLSFO Price</div><div className="kv">$621/MT</div><div className="kc kc-n">Benchmark: $615/MT</div></div>
    </div>
    <div className="card">
      <div className="card-h"><h3>Vessel ROB Status</h3></div>
      <div className="tbl-w"><table><thead><tr><th>Vessel</th><th>VLSFO ROB (MT)</th><th>MGO ROB (MT)</th><th>HSFO (MT)</th><th>Days Remaining</th><th>Next Bunker Port</th><th>Status</th></tr></thead><tbody>
        <tr><td><strong>MV Pacific Dawn</strong></td><td>840</td><td>120</td><td>0</td><td>18</td><td>Rotterdam Jul 02</td><td><St cls="st-warn">Plan Bunker</St></td></tr>
        <tr><td><strong>MV Atlantic Star</strong></td><td>1,200</td><td>280</td><td>0</td><td>32</td><td>Fujairah Jul 03</td><td><St cls="st-ok">Adequate</St></td></tr>
        <tr><td><strong>MV Nordic Spirit</strong></td><td>980</td><td>210</td><td>0</td><td>24</td><td>Fujairah Jul 15</td><td><St cls="st-ok">Adequate</St></td></tr>
        <tr><td><strong>MV Gulf Pioneer</strong></td><td>820</td><td>232</td><td>0</td><td>20</td><td>Fujairah Jul 18</td><td><St cls="st-warn">Plan Bunker</St></td></tr>
      </tbody></table></div>
    </div>
  </>
);

const OpsPortalKPIs = () => (
  <>
    <FilterBar>
      <select><option>Q2 2026</option><option>Q1 2026</option><option>Q4 2025</option><option>FY 2025</option></select>
      <VesselSelect />
      <button className="btn btn-o btn-sm">Export PDF</button>
      <button className="btn btn-o btn-sm">Export Excel</button>
    </FilterBar>
    <div className="kpi-g">
      <div className="kpi"><div className="kl">Fleet Utilization</div><div className="kv" style={{color:'var(--ok)'}}>94.2%</div><div className="kc kc-up">Target: 90%</div></div>
      <div className="kpi"><div className="kl">On-Time Delivery</div><div className="kv">87.5%</div><div className="kc kc-n">Target: 90%</div></div>
      <div className="kpi"><div className="kl">Avg Laytime Used</div><div className="kv">78%</div><div className="kc kc-up">Well within L/T</div></div>
      <div className="kpi"><div className="kl">Demurrage Claims</div><div className="kv" style={{color:'var(--ok)'}}>$0</div><div className="kc kc-up">Zero claims YTD</div></div>
    </div>
    <div className="kpi-g">
      <div className="kpi"><div className="kl">Avg Voyage Days</div><div className="kv">24.6</div><div className="kc kc-up">Within charter estimate</div></div>
      <div className="kpi"><div className="kl">Cargo Efficiency</div><div className="kv">98.4%</div><div className="kc kc-up">Low losses/short delivery</div></div>
      <div className="kpi"><div className="kl">CII Fleet Avg</div><div className="kv" style={{color:'var(--warn)'}}>B+</div><div className="kc kc-n">MV Nordic Spirit risk C</div></div>
      <div className="kpi"><div className="kl">Noon Reports Compliance</div><div className="kv" style={{color:'var(--ok)'}}>100%</div><div className="kc kc-up">All vessels on time</div></div>
    </div>
    <div className="card">
      <div className="card-h"><h3>KPI Summary by Vessel</h3></div>
      <div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Voyages (YTD)</th><th>Utilization</th><th>On-Time %</th><th>Laytime Used</th><th>FOC/Day (MT)</th><th>CII</th></tr></thead><tbody>
        <tr><td><strong>MV Pacific Dawn</strong></td><td>8</td><td>96%</td><td>87.5%</td><td>82%</td><td>28.4</td><td><St cls="st-ok">B</St></td></tr>
        <tr><td><strong>MV Atlantic Star</strong></td><td>7</td><td>93%</td><td>85.7%</td><td>74%</td><td>31.2</td><td><St cls="st-ok">B</St></td></tr>
        <tr><td><strong>MV Nordic Spirit</strong></td><td>5</td><td>91%</td><td>90.0%</td><td>79%</td><td>58.6</td><td><St cls="st-warn">C</St></td></tr>
        <tr><td><strong>MV Gulf Pioneer</strong></td><td>6</td><td>97%</td><td>88.0%</td><td>76%</td><td>55.8</td><td><St cls="st-ok">B</St></td></tr>
      </tbody></table></div>
    </div>
  </>
);

// ── VOYAGE MANAGEMENT ──
const VoyageOrders = () => {
  const [bkrWarn, setBkrWarn] = useState(false);
  return (
    <>
      <FilterBar>
        <input type="text" placeholder="Search voyages..." />
        <VesselSelect />
        <select><option>All Status</option><option>En Route</option><option>Loading</option><option>Discharging</option><option>Completed</option></select>
        <ToggleForm label="+ New Voyage Order" formId="form-voyage" onSubmit="Submit Voyage Order">
          <div className="card-h"><h3>Create Voyage Order</h3></div>
          <div className="form-grid">
            <div className="fg"><label>Vessel *</label><select required><option value="">Select vessel...</option>{VESSELS.map(v=><option key={v.name}>{v.name}</option>)}</select><div className="err-msg">Please select a vessel</div></div>
            <div className="fg"><label>Voyage Number *</label><input type="text" required placeholder="e.g. VOY-2026-155"/><div className="err-msg">Required</div></div>
            <div className="fg"><label>Charter Type *</label><select required><option value="">Select type...</option><option>Voyage Charter</option><option>Time Charter</option><option>Bareboat</option><option>COA</option></select><div className="err-msg">Required</div></div>
            <div className="fg"><label>Charterer *</label><input type="text" required placeholder="e.g. Cargill, Vitol, Shell"/><div className="err-msg">Required</div></div>
            <div className="fg"><label>Load Port *</label><input type="text" required placeholder="e.g. Singapore"/><div className="err-msg">Required</div></div>
            <div className="fg"><label>Discharge Port *</label><input type="text" required placeholder="e.g. Rotterdam"/><div className="err-msg">Required</div></div>
            <div className="fg"><label>ETD (Load Port) *</label><input type="date" required/><div className="err-msg">Required</div></div>
            <div className="fg"><label>ETA (Discharge Port) *</label><input type="date" required/><div className="err-msg">Required</div></div>
            <div className="fg"><label>Cargo Type *</label><select required><option value="">Select cargo...</option><option>Crude Oil</option><option>Fuel Oil (VLSFO)</option><option>Gasoline</option><option>Naphtha</option><option>Jet Fuel</option><option>Diesel (ULSD)</option><option>Iron Ore</option><option>Coal</option></select><div className="err-msg">Required</div></div>
            <div className="fg"><label>Quantity (MT) *</label><input type="number" required placeholder="e.g. 72000"/><div className="err-msg">Required</div></div>
          </div>
          <div className="fg"><label>Voyage Instructions</label><textarea placeholder="Specific instructions for Master / Ops Officer — speed orders, cargo handling, port agent contacts..."/></div>
          <div className="fg"><label>Bunker Plan</label><textarea placeholder="e.g. Bunker at Fujairah on arrival: VLSFO 600 MT, MGO 100 MT. Arrange via GAC UAE."/></div>
        </ToggleForm>
      </FilterBar>
      <div className="card">
        <div className="card-h"><h3>Active Voyage Orders</h3></div>
        <div className="tbl-w"><table><thead><tr><th>Voyage #</th><th>Vessel</th><th>Route</th><th>Charterer</th><th>Cargo</th><th>Qty (MT)</th><th>ETD</th><th>ETA</th><th>Status</th><th className="col-action">Action</th></tr></thead><tbody>
          <tr><td>VOY-2026-148</td><td><strong>MV Pacific Dawn</strong></td><td>Singapore → Rotterdam</td><td>Cargill</td><td>Iron Ore</td><td>72,000</td><td>Jun 01</td><td>Jul 02</td><td><St cls="st-ok">En Route</St></td><td className="col-action">
            <ReviewPanel ref_="VOY-2026-148" title="MV Pacific Dawn Singapore→Rotterdam" reportedBy="Ops Officer Chen" level="L3" canClose={true} notes={[{by:'Ops Officer Chen',date:'Jun 01',text:'Vessel departed Singapore 14:30 UTC. All cargo loaded satisfactorily. SOF signed.'}]}/>
          </td></tr>
          <tr><td>VOY-2026-149</td><td><strong>MV Atlantic Star</strong></td><td>Fujairah → Antwerp</td><td>Total Energies</td><td>Diesel (ULSD)</td><td>48,000</td><td>Jun 08</td><td>Jul 08</td><td><St cls="st-ok">En Route</St></td><td className="col-action">
            <ReviewPanel ref_="VOY-2026-149" title="MV Atlantic Star Fujairah→Antwerp" reportedBy="Port Captain Ramos" level="L2-Ops" canClose={true} notes={[{by:'Port Captain Ramos',date:'Jun 08',text:'Cargo loaded 48,200 MT ULSD. Minor ullage discrepancy resolved with terminal. B/L signed.'}]}/>
          </td></tr>
          <tr><td>VOY-2026-150</td><td><strong>MV Nordic Spirit</strong></td><td>Ras Tanura → Rotterdam</td><td>BP</td><td>Crude Oil</td><td>108,000</td><td>Jun 12</td><td>Jul 10</td><td><St cls="st-ok">En Route</St></td><td className="col-action"><ReviewPanel ref_="VOY-2026-150" title="MV Nordic Spirit Ras Tanura→Rotterdam" reportedBy="Ops Officer Patel" level="L3" canClose={true} notes={[{by:'Ops Officer Patel',date:'Jun 12',text:'Vessel departed Ras Tanura with 108,000 MT crude. Voyage proceeding normally. Red Sea transit security protocols active.'}]}/></td></tr>
          <tr><td>VOY-2026-151</td><td><strong>MV Gulf Pioneer</strong></td><td>Basra → Busan</td><td>S-Oil</td><td>Crude Oil</td><td>100,000</td><td>Jun 15</td><td>Jul 15</td><td><St cls="st-ok">En Route</St></td><td className="col-action"><ReviewPanel ref_="VOY-2026-151" title="MV Gulf Pioneer Basra→Busan" reportedBy="Ops Officer Hassan" level="L3" canClose={true} notes={[{by:'Ops Officer Hassan',date:'Jun 15',text:'Vessel departed Basra with 100,000 MT crude oil. ETA Busan Jul 15. All cargo documentation complete.'}]}/></td></tr>
        </tbody></table></div>
      </div>
    </>
  );
};

const CharterParty = () => (
  <>
    <FilterBar>
      <input type="text" placeholder="Search charter parties..."/>
      <select><option>All Types</option><option>Voyage Charter</option><option>Time Charter</option><option>Bareboat</option></select>
      <ToggleForm label="+ New Charter Party" formId="form-cp" onSubmit="Save Charter Party">
        <div className="card-h"><h3>Charter Party Entry</h3></div>
        <div className="form-grid">
          <div className="fg"><label>Vessel *</label><select required><option value="">Select...</option>{VESSELS.map(v=><option key={v.name}>{v.name}</option>)}</select><div className="err-msg">Required</div></div>
          <div className="fg"><label>CP Reference *</label><input type="text" required placeholder="e.g. CP-2026-0042"/><div className="err-msg">Required</div></div>
          <div className="fg"><label>Charterer *</label><input type="text" required placeholder="Charterer name"/><div className="err-msg">Required</div></div>
          <div className="fg"><label>Charter Type *</label><select required><option value="">Select...</option><option>Voyage Charter</option><option>Time Charter</option><option>Bareboat</option><option>COA</option></select><div className="err-msg">Required</div></div>
          <div className="fg"><label>Freight Rate *</label><input type="text" required placeholder="e.g. $18,500/day or WS 85"/><div className="err-msg">Required</div></div>
          <div className="fg"><label>Laycan Start *</label><input type="date" required/><div className="err-msg">Required</div></div>
          <div className="fg"><label>Laycan End *</label><input type="date" required/><div className="err-msg">Required</div></div>
          <div className="fg"><label>Laytime (hrs)</label><input type="number" placeholder="e.g. 72"/></div>
          <div className="fg"><label>Demurrage Rate ($/day)</label><input type="number" placeholder="e.g. 18000"/></div>
          <div className="fg"><label>Despatch Rate ($/day)</label><input type="number" placeholder="e.g. 9000"/></div>
        </div>
        <div className="fg"><label>Special Conditions</label><textarea placeholder="WIBON, WIPON, WIWE, WICCON, SHINC, etc."/></div>
      </ToggleForm>
    </FilterBar>
    <div className="card">
      <div className="card-h"><h3>Active Charter Parties</h3></div>
      <div className="tbl-w"><table><thead><tr><th>CP Ref</th><th>Vessel</th><th>Type</th><th>Charterer</th><th>Rate</th><th>Laycan</th><th>Laytime</th><th>Demurrage</th><th>Status</th></tr></thead><tbody>
        <tr><td>CP-2026-0038</td><td><strong>MV Pacific Dawn</strong></td><td>Voyage Charter</td><td>Cargill</td><td>WS 80</td><td>Jun 01-03</td><td>72 hrs</td><td>$15,000/day</td><td><St cls="st-ok">Active</St></td></tr>
        <tr><td>CP-2026-0035</td><td><strong>MV Atlantic Star</strong></td><td>Time Charter</td><td>Total Energies</td><td>$22,500/day</td><td>Jan-Dec 2026</td><td>Running time</td><td>N/A</td><td><St cls="st-ok">Active</St></td></tr>
        <tr><td>CP-2026-0040</td><td><strong>MV Nordic Spirit</strong></td><td>Voyage Charter</td><td>BP</td><td>WS 75</td><td>Jun 10-13</td><td>96 hrs</td><td>$28,000/day</td><td><St cls="st-ok">Active</St></td></tr>
        <tr><td>CP-2026-0041</td><td><strong>MV Gulf Pioneer</strong></td><td>Voyage Charter</td><td>S-Oil</td><td>WS 72</td><td>Jun 13-16</td><td>96 hrs</td><td>$26,000/day</td><td><St cls="st-ok">Active</St></td></tr>
      </tbody></table></div>
    </div>
  </>
);

const PortSchedule = () => (
  <>
    <FilterBar>
      <input type="text" placeholder="Search port schedule..."/>
      <VesselSelect/>
      <ToggleForm label="+ Add Port Schedule" formId="form-ps" onSubmit="Add to Schedule">
        <div className="card-h"><h3>Add Port Schedule Entry</h3></div>
        <div className="form-grid">
          <div className="fg"><label>Vessel *</label><select required><option value="">Select...</option>{VESSELS.map(v=><option key={v.name}>{v.name}</option>)}</select><div className="err-msg">Required</div></div>
          <div className="fg"><label>Port Name *</label><input type="text" required placeholder="e.g. Rotterdam"/><div className="err-msg">Required</div></div>
          <div className="fg"><label>Country *</label><input type="text" required placeholder="e.g. Netherlands"/><div className="err-msg">Required</div></div>
          <div className="fg"><label>ETA *</label><input type="datetime-local" required/><div className="err-msg">Required</div></div>
          <div className="fg"><label>ETD</label><input type="datetime-local"/></div>
          <div className="fg"><label>Purpose *</label><select required><option value="">Select...</option><option>Loading</option><option>Discharge</option><option>Bunkering</option><option>Transit/Anchorage</option><option>Repairs</option><option>Crew Change</option></select><div className="err-msg">Required</div></div>
          <div className="fg"><label>Port Agent *</label><input type="text" required placeholder="Agent name"/><div className="err-msg">Required</div></div>
          <div className="fg"><label>Berth / Terminal</label><input type="text" placeholder="Berth or terminal name"/></div>
        </div>
      </ToggleForm>
    </FilterBar>
    <div className="card">
      <div className="card-h"><h3>Port Schedule — Fleet</h3></div>
      <div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Port</th><th>Country</th><th>ETA</th><th>ETD</th><th>Purpose</th><th>Agent</th><th>Berth</th><th>Status</th></tr></thead><tbody>
        <tr><td><strong>MV Pacific Dawn</strong></td><td>Rotterdam</td><td>Netherlands</td><td>Jul 02 14:00</td><td>Jul 05 06:00</td><td>Discharge</td><td>Inchcape NL</td><td>Europoort T7</td><td><St cls="st-info">Upcoming</St></td></tr>
        <tr><td><strong>MV Atlantic Star</strong></td><td>Fujairah</td><td>UAE</td><td>Jul 03 08:00</td><td>Jul 03 20:00</td><td>Bunkering</td><td>GAC UAE</td><td>Anchorage A4</td><td><St cls="st-info">Upcoming</St></td></tr>
        <tr><td><strong>MV Atlantic Star</strong></td><td>Antwerp</td><td>Belgium</td><td>Jul 10 10:00</td><td>Jul 13 08:00</td><td>Discharge</td><td>Multibel BE</td><td>DATS Terminal</td><td><St cls="st-info">Upcoming</St></td></tr>
        <tr><td><strong>MV Nordic Spirit</strong></td><td>Port Said</td><td>Egypt</td><td>Jul 07 06:00</td><td>Jul 08 02:00</td><td>Transit</td><td>GAC Egypt</td><td>Canal Anchorage</td><td><St cls="st-info">Upcoming</St></td></tr>
        <tr><td><strong>MV Gulf Pioneer</strong></td><td>Busan</td><td>South Korea</td><td>Jul 15 08:00</td><td>Jul 18 20:00</td><td>Discharge</td><td>Korea Marine</td><td>SPM Berth 3</td><td><St cls="st-info">Upcoming</St></td></tr>
        <tr><td><strong>MV Pacific Dawn</strong></td><td>Singapore</td><td>Singapore</td><td>Jun 01 06:00</td><td>Jun 03 18:00</td><td>Loading</td><td>Inchcape SG</td><td>Jurong T2</td><td><St cls="st-ok">Completed</St></td></tr>
      </tbody></table></div>
    </div>
  </>
);

const StowagePlan = () => (
  <>
    <FilterBar>
      <VesselSelect/>
      <select><option>Current Voyage</option><option>All Voyages</option></select>
      <ToggleForm label="+ New Stowage Plan" formId="form-stow" onSubmit="Save Stowage Plan">
        <div className="card-h"><h3>Stowage Plan Entry</h3></div>
        <div className="form-grid">
          <div className="fg"><label>Vessel *</label><select required><option value="">Select...</option>{VESSELS.map(v=><option key={v.name}>{v.name}</option>)}</select><div className="err-msg">Required</div></div>
          <div className="fg"><label>Voyage # *</label><input type="text" required placeholder="e.g. VOY-2026-148"/><div className="err-msg">Required</div></div>
          <div className="fg"><label>Cargo Type *</label><select required><option value="">Select...</option><option>Crude Oil</option><option>Fuel Oil (VLSFO)</option><option>Gasoline</option><option>Naphtha</option><option>Jet Fuel</option><option>Diesel (ULSD)</option></select><div className="err-msg">Required</div></div>
          <div className="fg"><label>Total Quantity (MT) *</label><input type="number" required placeholder="e.g. 72000"/><div className="err-msg">Required</div></div>
          <div className="fg"><label>Cargo Grades</label><input type="text" placeholder="e.g. Grade A: 30,000 MT, Grade B: 42,000 MT"/></div>
          <div className="fg"><label>Stowage Factor (m3/MT)</label><input type="number" step="0.01" placeholder="e.g. 1.18"/></div>
        </div>
        <div className="fg"><label>Tank Layout &amp; Notes</label><textarea rows={5} placeholder={"Centre tanks 1-3: Grade A crude oil 30,000 MT\nWing tanks 1P/1S, 2P/2S: Grade B fuel oil 42,000 MT\nSlop tanks: segregated for ballast voyage\nSG: 0.852, Temp: 45°C maintenance required"}/></div>
      </ToggleForm>
    </FilterBar>
    <div className="card">
      <div className="card-h"><h3>Current Stowage Plans</h3></div>
      <div className="tbl-w"><table><thead><tr><th>Voyage #</th><th>Vessel</th><th>Cargo Type</th><th>Quantity (MT)</th><th>Tanks Used</th><th>Stowage Factor</th><th>Prepared By</th><th>Status</th></tr></thead><tbody>
        <tr><td>VOY-2026-148</td><td><strong>MV Pacific Dawn</strong></td><td>Iron Ore</td><td>72,000</td><td>Hold 1-4</td><td>0.42</td><td>C/O Park</td><td><St cls="st-ok">Approved</St></td></tr>
        <tr><td>VOY-2026-149</td><td><strong>MV Atlantic Star</strong></td><td>Diesel ULSD</td><td>48,000</td><td>CT1-3, WT 1-4</td><td>1.18</td><td>C/O Santos</td><td><St cls="st-ok">Approved</St></td></tr>
        <tr><td>VOY-2026-150</td><td><strong>MV Nordic Spirit</strong></td><td>Crude Oil</td><td>108,000</td><td>CT1-5, WT 1-5</td><td>1.22</td><td>C/O Kim</td><td><St cls="st-ok">Approved</St></td></tr>
        <tr><td>VOY-2026-151</td><td><strong>MV Gulf Pioneer</strong></td><td>Crude Oil</td><td>100,000</td><td>CT1-5, WT 1-4</td><td>1.20</td><td>C/O Hassan</td><td><St cls="st-ok">Approved</St></td></tr>
      </tbody></table></div>
    </div>
    <div className="card">
      <div className="card-h"><h3>Stowage Visualization — MV Pacific Dawn VOY-2026-148</h3></div>
      <ChartPh label="Cargo tank/hold visualization — MV Pacific Dawn product tanker layout with cargo allocation per tank" h={220}/>
    </div>
  </>
);

// ── BUNKER MANAGEMENT ──
const BunkerROB = () => (
  <>
    <FilterBar><VesselSelect/><input type="date" defaultValue="2026-06-27"/><button className="btn btn-o btn-sm">Export Report</button></FilterBar>
    <div className="card">
      <div className="card-h"><h3>Remaining on Board — Fleet Summary</h3></div>
      <div className="tbl-w"><table><thead><tr><th>Vessel</th><th>VLSFO (MT)</th><th>HSFO (MT)</th><th>MGO (MT)</th><th>LSGO (MT)</th><th>Last Updated</th><th>Days Remaining</th><th>Status</th></tr></thead><tbody>
        <tr><td><strong>MV Pacific Dawn</strong></td><td>840</td><td>0</td><td>120</td><td>0</td><td>2026-06-27 12:00</td><td style={{color:'var(--warn)',fontWeight:600}}>18</td><td><St cls="st-warn">Plan Bunker</St></td></tr>
        <tr><td><strong>MV Atlantic Star</strong></td><td>1,200</td><td>0</td><td>280</td><td>0</td><td>2026-06-27 12:00</td><td>32</td><td><St cls="st-ok">Adequate</St></td></tr>
        <tr><td><strong>MV Nordic Spirit</strong></td><td>980</td><td>0</td><td>210</td><td>15</td><td>2026-06-27 12:00</td><td>24</td><td><St cls="st-ok">Adequate</St></td></tr>
        <tr><td><strong>MV Gulf Pioneer</strong></td><td>820</td><td>0</td><td>232</td><td>18</td><td>2026-06-27 12:00</td><td style={{color:'var(--warn)',fontWeight:600}}>20</td><td><St cls="st-warn">Plan Bunker</St></td></tr>
      </tbody></table></div>
    </div>
  </>
);

const BunkerOrders = () => {
  const [showBkrWarn, setShowBkrWarn] = useState(false);
  return (
    <>
      <FilterBar>
        <input type="text" placeholder="Search bunker orders..."/>
        <VesselSelect/>
        <select><option>All Status</option><option>Pending</option><option>Confirmed</option><option>Completed</option></select>
        <ToggleForm label="+ New Bunker Order" formId="form-bkr" onSubmit="Place Bunker Order">
          <div className="card-h"><h3>Create Bunker Order</h3></div>
          <div className="form-grid">
            <div className="fg"><label>Vessel *</label><select required><option value="">Select...</option>{VESSELS.map(v=><option key={v.name}>{v.name}</option>)}</select><div className="err-msg">Required</div></div>
            <div className="fg"><label>Port *</label><input type="text" required placeholder="e.g. Fujairah"/><div className="err-msg">Required</div></div>
            <div className="fg"><label>ETA at Port *</label><input type="datetime-local" required/><div className="err-msg">Required</div></div>
            <div className="fg"><label>Delivery Method</label><select><option>Barge</option><option>Pipeline</option><option>Truck</option></select></div>
            <div className="fg"><label>VLSFO Quantity (MT)</label><input type="number" placeholder="e.g. 600"/></div>
            <div className="fg"><label>MGO Quantity (MT)</label><input type="number" placeholder="e.g. 100"/></div>
            <div className="fg"><label>Supplier *</label><input type="text" required placeholder="e.g. Shell, Vitol, Bunker One"/><div className="err-msg">Required</div></div>
            <div className="fg"><label>Max Budget (USD)</label><input type="number" placeholder="e.g. 400000" onChange={e => setShowBkrWarn(parseInt(e.target.value) > 50000)}/></div>
          </div>
          {showBkrWarn && <div className="info-banner">⚠ Budget exceeds $50,000 — requires MD / Fleet Director approval before order placement.</div>}
          <div className="fg"><label>Special Instructions</label><textarea placeholder="e.g. MARPOL sample required, BDN to be signed by Chief Engineer, max stem 600 MT..."/></div>
        </ToggleForm>
      </FilterBar>
      <div className="card">
        <div className="card-h"><h3>Bunker Orders</h3></div>
        <div className="tbl-w"><table><thead><tr><th>Order #</th><th>Vessel</th><th>Port</th><th>Grade</th><th>Qty (MT)</th><th>Supplier</th><th>Price/MT</th><th>Total</th><th>ETA</th><th>Status</th><th className="col-action">Action</th></tr></thead><tbody>
          <tr><td>BKR-0891</td><td><strong>MV Atlantic Star</strong></td><td>Fujairah</td><td>VLSFO</td><td>600</td><td>Shell UAE</td><td>$628</td><td>$376,800</td><td>Jul 03</td><td><St cls="st-ok">Confirmed</St></td><td className="col-action"><ReviewPanel ref_="BKR-0891" title="MV Atlantic Star — Fujairah VLSFO 600 MT" reportedBy="Ops Officer Chen" level="L3" canClose={true} notes={[{by:'Ops Officer Chen',date:'Jun 20',text:'VLSFO stem confirmed with Shell UAE at $628/MT. Delivery scheduled Jul 03 alongside MGO order. Quality sample to be taken per MARPOL requirements.'}]}/></td></tr>
          <tr><td>BKR-0892</td><td><strong>MV Atlantic Star</strong></td><td>Fujairah</td><td>MGO</td><td>80</td><td>Shell UAE</td><td>$725</td><td>$58,000</td><td>Jul 03</td><td><St cls="st-ok">Confirmed</St></td><td className="col-action"><ReviewPanel ref_="BKR-0892" title="MV Atlantic Star — Fujairah MGO 80 MT Quality Concern" reportedBy="Port Captain Ramos" level="L2-Ops" canClose={true} notes={[{by:'Port Captain Ramos',date:'Jun 22',text:'Shell UAE confirmed delivery Jul 03. However BQR-4518 shows viscosity 180.4 cSt on previous VLSFO stem — under review by Veritas. Recommend hold on MGO until VLSFO quality confirmed.'},{by:'Ops Manager',date:'Jun 23',text:'Agreed. Instructed C/E to monitor fuel performance. Quality report expected from Veritas by Jun 28.'}]}/></td></tr>
          <tr><td>BKR-0893</td><td><strong>MV Pacific Dawn</strong></td><td>Rotterdam</td><td>VLSFO</td><td>800</td><td>Vitol NL</td><td>$615</td><td>$492,000</td><td>Jul 02</td><td><St cls="st-warn">Pending</St></td><td className="col-action"><ReviewPanel ref_="BKR-0893" title="MV Pacific Dawn — Rotterdam VLSFO 800 MT ($492,000)" reportedBy="Ops Officer Chen" level="L3" canClose={false} escalateTo="MD / Fleet Director (>$50K)" notes={[{by:'Ops Officer Chen',date:'Jun 25',text:'Bunker required for Rotterdam call Jul 02. Vitol quote $615/MT is competitive. Recommend approval. Budget $492K exceeds threshold.'}]}/></td></tr>
          <tr><td>BKR-0887</td><td><strong>MV Nordic Spirit</strong></td><td>Fujairah</td><td>VLSFO</td><td>900</td><td>Bunker One</td><td>$622</td><td>$559,800</td><td>Jun 15</td><td><St cls="st-info">Completed</St></td><td className="col-action"><ReviewPanel ref_="BKR-0887" title="MV Nordic Spirit — Fujairah VLSFO 900 MT Completed" reportedBy="Ops Officer Patel" level="L3" canClose={true} notes={[{by:'Ops Officer Patel',date:'Jun 15',text:'Bunkering completed satisfactorily. BDN signed by C/E Kim. Quality report BQR-4517 on spec. ROB updated in noon report.'}]}/></td></tr>
        </tbody></table></div>
      </div>
    </>
  );
};

const QualityReports = () => (
  <>
    <FilterBar><input type="text" placeholder="Search quality reports..."/><VesselSelect/><select><option>All Results</option><option>On Spec</option><option>Off Spec</option><option>Under Investigation</option></select></FilterBar>
    <div className="card">
      <div className="card-h"><h3>Bunker Quality Reports</h3></div>
      <div className="tbl-w"><table><thead><tr><th>Sample #</th><th>Vessel</th><th>Port</th><th>Grade</th><th>Date</th><th>Density</th><th>Viscosity</th><th>Sulphur %</th><th>Flash Pt</th><th>Result</th></tr></thead><tbody>
        <tr><td>BQR-4521</td><td>MV Pacific Dawn</td><td>Singapore</td><td>VLSFO</td><td>Jun 01</td><td>0.942</td><td>48.2 cSt</td><td>0.42%</td><td>64°C</td><td><St cls="st-ok">On Spec</St></td></tr>
        <tr><td>BQR-4518</td><td>MV Atlantic Star</td><td>Fujairah</td><td>VLSFO</td><td>May 28</td><td>0.988</td><td>180.4 cSt</td><td>0.48%</td><td>68°C</td><td><St cls="st-warn">Under Review</St></td></tr>
        <tr><td>BQR-4512</td><td>MV Nordic Spirit</td><td>Fujairah</td><td>VLSFO</td><td>May 20</td><td>0.918</td><td>35.6 cSt</td><td>0.38%</td><td>72°C</td><td><St cls="st-ok">On Spec</St></td></tr>
        <tr><td>BQR-4508</td><td>MV Gulf Pioneer</td><td>Basra</td><td>VLSFO</td><td>May 15</td><td>0.952</td><td>62.1 cSt</td><td>0.45%</td><td>65°C</td><td><St cls="st-ok">On Spec</St></td></tr>
      </tbody></table></div>
    </div>
  </>
);

const Consumption = () => (
  <>
    <FilterBar><select><option>Last 30 Days</option><option>Last 90 Days</option><option>This Year</option></select><VesselSelect/></FilterBar>
    <div className="kpi-g">
      <div className="kpi"><div className="kl">Fleet Total FOC (Jun)</div><div className="kv">4,820 MT</div><div className="kc kc-n">Planned: 4,600 MT</div></div>
      <div className="kpi"><div className="kl">Avg VLSFO/Day</div><div className="kv">38.4 MT</div><div className="kc kc-up">Vs target 40 MT</div></div>
      <div className="kpi"><div className="kl">MGO Consumed (Jun)</div><div className="kv">124 MT</div><div className="kc kc-up">Within plan</div></div>
      <div className="kpi"><div className="kl">Fuel Cost per NM</div><div className="kv">$18.4</div><div className="kc kc-n">Target $17.5/NM</div></div>
    </div>
    <div className="card">
      <div className="card-h"><h3>Vessel Consumption Summary</h3></div>
      <div className="tbl-w"><table><thead><tr><th>Vessel</th><th>VLSFO (MT)</th><th>MGO (MT)</th><th>Total FOC</th><th>Avg Speed (kts)</th><th>Distance (NM)</th><th>FOC/NM</th></tr></thead><tbody>
        <tr><td><strong>MV Pacific Dawn</strong></td><td>840</td><td>42</td><td>882</td><td>12.4</td><td>6,280</td><td>0.140</td></tr>
        <tr><td><strong>MV Atlantic Star</strong></td><td>1,420</td><td>38</td><td>1,458</td><td>13.8</td><td>7,840</td><td>0.186</td></tr>
        <tr><td><strong>MV Nordic Spirit</strong></td><td>1,080</td><td>28</td><td>1,108</td><td>14.2</td><td>5,240</td><td>0.211</td></tr>
        <tr><td><strong>MV Gulf Pioneer</strong></td><td>1,320</td><td>52</td><td>1,372</td><td>13.5</td><td>6,180</td><td>0.222</td></tr>
      </tbody></table></div>
    </div>
  </>
);

// ── PORT OPERATIONS ──
const PreArrival = () => (
  <>
    <FilterBar><VesselSelect/><select><option>All Ports</option></select>
      <ToggleForm label="+ Pre-Arrival Notification" formId="form-pa" onSubmit="Confirm Pre-Arrival Complete">
        <div className="info-banner">ℹ Pre-arrival notifications are prepared by Ops Officer (L3) and reviewed by OM (you) before transmission to port agent.</div>
        <div className="tbl-w">
          <table className="tbl-checklist">
            <thead>
              <tr>
                <th>Checklist Item</th>
                <th>Responsible</th>
                <th>Status</th>
                <th>Notes</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['NOA (Notice of Arrival) sent','Ops Officer',true,'Sent to port authority 96 hrs prior'],
                ['Crew list submitted','Ops Officer',true,'Via FAL form 5'],
                ['Cargo manifest submitted','Ops Officer',true,'B/L copies to agent'],
                ['Ship security notification','Master',true,'ISPS form submitted'],
                ['SSSP (Ship-to-Ship Security Plan)','Ops Officer',false,'Pending agent confirmation'],
                ['Dangerous goods declaration','C/O',true,'No DG cargo this voyage'],
                ['Health declaration','Master',false,'To be submitted 24 hrs prior'],
                ['Bunker declaration','C/E',true,'ROB confirmed'],
              ].map(([item, resp, done, note], i) => (
                <tr key={i}>
                  <td>{item}</td>
                  <td><span className="role-badge">{resp}</span></td>
                  <td><input type="checkbox" defaultChecked={done} aria-label={`Mark ${item} complete`}/></td>
                  <td>{note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ToggleForm>
    </FilterBar>
    <div className="card">
      <div className="card-h"><h3>Pre-Arrival Status — Upcoming Port Calls</h3></div>
      <div className="tbl-w"><table className="tbl-compact"><thead><tr><th>Vessel</th><th>Port</th><th>ETA</th><th>NOA Sent</th><th>Docs</th><th className="col-checklist">Checklist</th><th>Status</th><th className="col-action">Action</th></tr></thead><tbody>
        <tr><td><strong>MV Pacific Dawn</strong></td><td>Rotterdam</td><td>Jul 02</td><td><St cls="st-ok">Yes</St></td><td>7/8</td><td className="col-checklist"><div className="prog"><div className="prog-f" style={{width:'87%',background:'var(--warn)'}}></div></div></td><td><St cls="st-warn">In Progress</St></td><td className="col-action"><ReviewPanel ref_="PA-Pacific-Dawn" title="MV Pacific Dawn — Rotterdam Pre-Arrival 87% complete" reportedBy="Ops Officer Chen" level="L3" canClose={true} notes={[{by:'Ops Officer Chen',date:'Jun 26',text:'7/8 documents submitted. Crew list revision outstanding — Master informed. Port health declaration signed. Inchcape Rotterdam confirmed berth availability Jul 02 PM.'},{by:'Ops Manager',date:'Jun 27',text:'Follow up with Master Andersen on crew list. Deadline 48h before arrival.'}]}/></td></tr>
        <tr><td><strong>MV Atlantic Star</strong></td><td>Fujairah</td><td>Jul 03</td><td><St cls="st-ok">Yes</St></td><td>8/8</td><td className="col-checklist"><div className="prog"><div className="prog-f" style={{width:'100%',background:'var(--ok)'}}></div></div></td><td><St cls="st-ok">Complete</St></td><td className="col-action"><ReviewPanel ref_="PA-Atlantic-Star" title="MV Atlantic Star — Fujairah Pre-Arrival 100% complete" reportedBy="Port Captain Ramos" level="L2-Ops" canClose={true} notes={[{by:'Port Captain Ramos',date:'Jun 27',text:'All 8/8 pre-arrival documents submitted. NOA sent to port agent. Berth confirmed for Jul 03. Ready for arrival.'}]}/></td></tr>
        <tr><td><strong>MV Nordic Spirit</strong></td><td>Port Said</td><td>Jul 07</td><td><St cls="st-warn">Pending</St></td><td>4/8</td><td className="col-checklist"><div className="prog"><div className="prog-f" style={{width:'50%',background:'var(--err)'}}></div></div></td><td><St cls="st-err">Action Needed</St></td><td className="col-action"><ReviewPanel ref_="PA-Nordic-Spirit" title="MV Nordic Spirit — Port Said Pre-Arrival 50% incomplete" reportedBy="Ops Officer Patel" level="L3" canClose={true} notes={[{by:'Ops Officer Patel',date:'Jun 26',text:'NOA not yet sent to SCA. Health declaration pending. Master requested to submit. Agent GAC Egypt awaiting documents.'}]}/></td></tr>
      </tbody></table></div>
    </div>
  </>
);

const AgentInstructions = () => (
  <>
    <FilterBar>
      <VesselSelect/>
      <ToggleForm label="+ New Agent Instructions" formId="form-ai" onSubmit="Send Agent Instructions">
        <div className="card-h"><h3>Send Agent Instructions</h3></div>
        <div className="form-grid">
          <div className="fg"><label>Vessel *</label><select required><option value="">Select...</option>{VESSELS.map(v=><option key={v.name}>{v.name}</option>)}</select><div className="err-msg">Required</div></div>
          <div className="fg"><label>Port *</label><input type="text" required placeholder="e.g. Rotterdam"/><div className="err-msg">Required</div></div>
          <div className="fg"><label>Agent Name *</label><input type="text" required placeholder="e.g. Inchcape NL"/><div className="err-msg">Required</div></div>
          <div className="fg"><label>Agent Contact</label><input type="text" placeholder="Email / phone"/></div>
          <div className="fg"><label>ETA</label><input type="datetime-local"/></div>
          <div className="fg"><label>ETD</label><input type="datetime-local"/></div>
        </div>
        <div className="fg">
          <label>Services Required</label>
          <div className="chk-grid">
            {['Pilotage','Tugs','Mooring','Fresh Water','Provisions','Crew Change','Bunker Attendance','Medical','Garbage Disposal','Customs Clearance'].map(s => (
              <label key={s} className="chk-item">
                <input type="checkbox"/>
                <span>{s}</span>
              </label>
            ))}
          </div>
        </div>
        <div className="fg"><label>Special Instructions *</label><textarea required placeholder="e.g. Berth DATS Terminal T7. Discharge 72,000 MT iron ore. B/L: 3 OBs. LOI required if B/Ls not presented. Arrange 2 tugs on arrival."/><div className="err-msg">Instructions required</div></div>
      </ToggleForm>
    </FilterBar>
    <div className="card">
      <div className="card-h"><h3>Agent Instructions Sent</h3></div>
      <div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Port</th><th>Agent</th><th>Sent Date</th><th>Confirmed</th><th>Services</th><th>Action</th></tr></thead><tbody>
        <tr><td><strong>MV Pacific Dawn</strong></td><td>Rotterdam</td><td>Inchcape NL</td><td>Jun 25</td><td><St cls="st-ok">Yes</St></td><td>Pilotage, Tugs, Discharge</td><td><button className="btn btn-o btn-sm">View</button></td></tr>
        <tr><td><strong>MV Atlantic Star</strong></td><td>Fujairah</td><td>GAC UAE</td><td>Jun 25</td><td><St cls="st-ok">Yes</St></td><td>Bunker, Mooring</td><td><button className="btn btn-o btn-sm">View</button></td></tr>
        <tr><td><strong>MV Nordic Spirit</strong></td><td>Port Said</td><td>GAC Egypt</td><td>Jun 26</td><td><St cls="st-warn">Pending</St></td><td>Transit, Tugs</td><td><button className="btn btn-o btn-sm">Follow Up</button></td></tr>
      </tbody></table></div>
    </div>
  </>
);

const CargoOperations = () => (
  <>
    <FilterBar>
      <VesselSelect/>
      <select><option>All Operations</option><option>Loading</option><option>Discharging</option><option>Bunkering</option></select>
      <ToggleForm label="+ Log Cargo Operation" formId="form-co" onSubmit="Save Cargo Operation">
        <div className="card-h"><h3>Cargo Operations Log Entry</h3></div>
        <div className="form-grid">
          <div className="fg"><label>Vessel *</label><select required><option value="">Select...</option>{VESSELS.map(v=><option key={v.name}>{v.name}</option>)}</select><div className="err-msg">Required</div></div>
          <div className="fg"><label>Voyage # *</label><input type="text" required placeholder="e.g. VOY-2026-148"/><div className="err-msg">Required</div></div>
          <div className="fg"><label>Port *</label><input type="text" required placeholder="e.g. Singapore"/><div className="err-msg">Required</div></div>
          <div className="fg"><label>Operation Type *</label><select required><option value="">Select...</option><option>Loading</option><option>Discharging</option><option>STS (Ship-to-Ship)</option><option>Bunkering</option></select><div className="err-msg">Required</div></div>
          <div className="fg"><label>Cargo Type *</label><select required><option value="">Select...</option><option>Crude Oil</option><option>Fuel Oil</option><option>Gasoline</option><option>Naphtha</option><option>Diesel</option><option>Iron Ore</option><option>Coal</option></select><div className="err-msg">Required</div></div>
          <div className="fg"><label>Quantity (MT) *</label><input type="number" required placeholder="e.g. 72000"/><div className="err-msg">Required</div></div>
          <div className="fg"><label>B/L Reference *</label><input type="text" required placeholder="e.g. SG2026-06-001"/><div className="err-msg">Required</div></div>
          <div className="fg"><label>Shipper</label><input type="text" placeholder="Shipper company name"/></div>
          <div className="fg"><label>Receiver</label><input type="text" placeholder="Receiver company name"/></div>
          <div className="fg"><label>Commencement</label><input type="datetime-local"/></div>
          <div className="fg"><label>Completion</label><input type="datetime-local"/></div>
          <div className="fg"><label>Rate (MT/hr)</label><input type="number" placeholder="e.g. 2000"/></div>
        </div>
      </ToggleForm>
    </FilterBar>
    <div className="card">
      <div className="card-h"><h3>Cargo Operations Log</h3></div>
      <div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Port</th><th>Operation</th><th>Cargo</th><th>Qty (MT)</th><th>B/L Ref</th><th>Rate (MT/hr)</th><th>Status</th><th className="col-action">Action</th></tr></thead><tbody>
        <tr><td><strong>MV Pacific Dawn</strong></td><td>Singapore</td><td>Loading</td><td>Iron Ore</td><td>72,000</td><td>SG2026-06-001</td><td>2,200</td><td><St cls="st-ok">Completed</St></td><td className="col-action"><ReviewPanel ref_="CO-Pacific-Dawn" title="MV Pacific Dawn Singapore Loading — Iron Ore 72,000 MT" reportedBy="Ops Officer Chen" level="L3" canClose={true} notes={[{by:'Ops Officer Chen',date:'Jun 03',text:'Loading completed without incident. B/L SG2026-06-001 issued for 72,000 MT iron ore. SOF signed. Vessel departed on schedule.'}]}/></td></tr>
        <tr><td><strong>MV Atlantic Star</strong></td><td>Fujairah</td><td>Loading</td><td>Diesel ULSD</td><td>48,000</td><td>FJ2026-06-015</td><td>1,800</td><td><St cls="st-ok">Completed</St></td><td className="col-action"><ReviewPanel ref_="CO-Atlantic-Star" title="MV Atlantic Star Fujairah Loading — Ullage Discrepancy" reportedBy="Port Captain Ramos" level="L2-Ops" canClose={true} notes={[{by:'Port Captain Ramos',date:'Jun 08',text:'Loading completed. Shore figure 48,200 MT vs ship figure 48,100 MT. 100 MT discrepancy within acceptable LOI tolerance. B/L signed for 48,200 MT.'}]}/></td></tr>
        <tr><td><strong>MV Nordic Spirit</strong></td><td>Ras Tanura</td><td>Loading</td><td>Crude Oil</td><td>108,000</td><td>RT2026-06-008</td><td>3,500</td><td><St cls="st-ok">Completed</St></td><td className="col-action"><ReviewPanel ref_="CO-Nordic-Spirit" title="MV Nordic Spirit Ras Tanura Loading — Crude Oil 108,000 MT" reportedBy="Ops Officer Patel" level="L3" canClose={true} notes={[{by:'Ops Officer Patel',date:'Jun 14',text:'Crude oil loading completed. B/L RT2026-06-008 issued. All cargo tanks sealed and certified. Vessel departed Ras Tanura on schedule.'}]}/></td></tr>
        <tr><td><strong>MV Gulf Pioneer</strong></td><td>Basra</td><td>Loading</td><td>Crude Oil</td><td>100,000</td><td>BS2026-06-012</td><td>3,200</td><td><St cls="st-ok">Completed</St></td><td className="col-action"><ReviewPanel ref_="CO-Gulf-Pioneer" title="MV Gulf Pioneer Basra Loading — Crude Oil 100,000 MT" reportedBy="Ops Officer Hassan" level="L3" canClose={true} notes={[{by:'Ops Officer Hassan',date:'Jun 16',text:'Loading completed satisfactorily. B/L BS2026-06-012 issued for 100,000 MT crude. Vessel departed Basra for Busan voyage.'}]}/></td></tr>
      </tbody></table></div>
    </div>
  </>
);

const Departure = () => (
  <>
    <FilterBar>
      <VesselSelect/>
      <ToggleForm label="+ Log Departure" formId="form-dep" onSubmit="Save Departure Record">
        <div className="card-h"><h3>Departure Record</h3></div>
        <div className="form-grid">
          <div className="fg"><label>Vessel *</label><select required><option value="">Select...</option>{VESSELS.map(v=><option key={v.name}>{v.name}</option>)}</select><div className="err-msg">Required</div></div>
          <div className="fg"><label>Port *</label><input type="text" required placeholder="Departing port"/><div className="err-msg">Required</div></div>
          <div className="fg"><label>Actual Departure Time (ATD) *</label><input type="datetime-local" required/><div className="err-msg">Required</div></div>
          <div className="fg"><label>Next Port *</label><input type="text" required placeholder="Next port of call"/><div className="err-msg">Required</div></div>
          <div className="fg"><label>ETA Next Port</label><input type="datetime-local"/></div>
          <div className="fg"><label>SOF Reference</label><input type="text" placeholder="Statement of Facts ref."/></div>
          <div className="fg"><label>Laytime Used (hrs)</label><input type="number" placeholder="e.g. 68"/></div>
          <div className="fg"><label>Laytime Allowed (hrs)</label><input type="number" placeholder="e.g. 72"/></div>
        </div>
        <div className="fg"><label>Departure Remarks</label><textarea placeholder="e.g. All cargo discharged. B/Ls signed and released. No outstanding port disbursements. Vessel in all respects ready for sea."/></div>
      </ToggleForm>
    </FilterBar>
    <div className="card">
      <div className="card-h"><h3>Departure Records</h3></div>
      <div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Port</th><th>ATD</th><th>Next Port</th><th>ETA Next</th><th>SOF Ref</th><th>Laytime Used</th><th>Status</th></tr></thead><tbody>
        <tr><td><strong>MV Pacific Dawn</strong></td><td>Singapore</td><td>Jun 03 18:00</td><td>Rotterdam</td><td>Jul 02 14:00</td><td>SOF-SG-2026-148</td><td>48/72 hrs</td><td><St cls="st-ok">Logged</St></td></tr>
        <tr><td><strong>MV Nordic Spirit</strong></td><td>Ras Tanura</td><td>Jun 14 08:00</td><td>Port Said</td><td>Jul 07 06:00</td><td>SOF-RT-2026-150</td><td>72/96 hrs</td><td><St cls="st-ok">Logged</St></td></tr>
        <tr><td><strong>MV Gulf Pioneer</strong></td><td>Basra</td><td>Jun 16 14:00</td><td>Busan</td><td>Jul 15 08:00</td><td>SOF-BS-2026-151</td><td>80/96 hrs</td><td><St cls="st-ok">Logged</St></td></tr>
      </tbody></table></div>
    </div>
  </>
);

// ── NOON REPORTS ──
const DailyNoon = () => (
  <>
    <FilterBar><input type="text" placeholder="Search reports..."/><VesselSelect/><input type="date" defaultValue="2026-06-27"/><button className="btn btn-o btn-sm">Export</button></FilterBar>
    <div className="card">
      <div className="card-h"><h3>Noon Reports — June 27, 2026</h3><St cls="st-ok">4/4 Received</St></div>
      <div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Position</th><th>Course</th><th>Speed (kts)</th><th>Distance (NM)</th><th>FOC (MT)</th><th>VLSFO ROB</th><th>MGO ROB</th><th>ETA</th><th>Sea State</th><th className="col-action">Action</th></tr></thead><tbody>
        <tr><td><strong>MV Pacific Dawn</strong></td><td>05°12'N 098°45'E</td><td>295°</td><td>12.4</td><td>298</td><td>32.5</td><td>840 MT</td><td>120 MT</td><td>Jul 02 +6h</td><td>Moderate</td><td className="col-action"><ReviewPanel ref_="NOON-PD-Jun27" title="MV Pacific Dawn ETA Deviation +6 hours" reportedBy="Master Andersen" level="Vessel L1" canClose={true} notes={[{by:'Master Andersen',date:'Jun 27',text:'ETA Rotterdam revised to Jul 02 20:00 UTC. Encountered headwinds Beaufort 5-6 Bay of Biscay. Reduced speed to 11.8 kts for fuel optimization. Charterer advised.'}]}/></td></tr>
        <tr><td><strong>MV Atlantic Star</strong></td><td>24°30'N 057°10'E</td><td>322°</td><td>13.8</td><td>331</td><td>35.2</td><td>1,200 MT</td><td>280 MT</td><td>Jul 08 On Time</td><td>Slight</td><td className="col-action"><ReviewPanel ref_="NOON-AS-Jun27" title="MV Atlantic Star — Daily Noon Report Jun 27" reportedBy="Master Garcia" level="Vessel L1" canClose={true} notes={[{by:'Master Garcia',date:'Jun 27',text:'Voyage proceeding normally. Good weather in Gulf of Oman. Speed 13.8 kts. ETA Antwerp on schedule Jul 08. All systems satisfactory.'}]}/></td></tr>
        <tr><td><strong>MV Nordic Spirit</strong></td><td>12°45'N 044°22'E</td><td>340°</td><td>14.2</td><td>340</td><td>58.6</td><td>980 MT</td><td>210 MT</td><td>Jul 10 On Time</td><td>Calm</td><td className="col-action"><ReviewPanel ref_="NOON-NS-Jun27" title="MV Nordic Spirit Red Sea — Security Situation Update" reportedBy="Master Kim" level="Vessel L1" canClose={false} escalateTo="MD / Fleet Director" notes={[{by:'Master Kim',date:'Jun 27',text:'Transiting Red Sea. AIS off per company instructions. Naval escort requested. All crew at heightened vigilance. No incidents reported.'}]}/></td></tr>
        <tr><td><strong>MV Gulf Pioneer</strong></td><td>22°18'N 059°42'E</td><td>085°</td><td>13.5</td><td>324</td><td>55.8</td><td>820 MT</td><td>232 MT</td><td>Jul 15 On Time</td><td>Slight</td><td className="col-action"><ReviewPanel ref_="NOON-GP-Jun27" title="MV Gulf Pioneer — Daily Noon Report Jun 27" reportedBy="Master Hassan" level="Vessel L1" canClose={true} notes={[{by:'Master Hassan',date:'Jun 27',text:'Arabian Sea transit normal. Speed 13.5 kts. ETA Busan Jul 15 on schedule. Cargo temp maintained at 42°C. No issues reported.'}]}/></td></tr>
      </tbody></table></div>
    </div>
  </>
);

const WeatherTab = () => (
  <>
    <FilterBar><select><option>Current 7-Day Forecast</option><option>Next 14 Days</option></select><VesselSelect/></FilterBar>
    <div className="card">
      <div className="card-h"><h3>Weather Routing Summary</h3></div>
      <div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Current Position</th><th>Wind Speed</th><th>Wave Height</th><th>Swell</th><th>Visibility</th><th>Advisory</th></tr></thead><tbody>
        <tr><td><strong>MV Pacific Dawn</strong></td><td>Bay of Biscay</td><td>BF 5-6 (22 kts)</td><td>2.5-3.5m</td><td>NW 2m</td><td>Good</td><td><St cls="st-warn">Moderate Conditions</St></td></tr>
        <tr><td><strong>MV Atlantic Star</strong></td><td>Gulf of Oman</td><td>BF 3 (10 kts)</td><td>0.5-1.0m</td><td>SE 0.8m</td><td>Excellent</td><td><St cls="st-ok">Clear</St></td></tr>
        <tr><td><strong>MV Nordic Spirit</strong></td><td>Red Sea</td><td>BF 4 (15 kts)</td><td>1.0-1.5m</td><td>N 1m</td><td>Good</td><td><St cls="st-info">Security Alert Zone</St></td></tr>
        <tr><td><strong>MV Gulf Pioneer</strong></td><td>Arabian Sea</td><td>BF 3 (12 kts)</td><td>1.0-1.5m</td><td>SW 1m</td><td>Good</td><td><St cls="st-ok">Clear</St></td></tr>
      </tbody></table></div>
    </div>
    <div className="card"><div className="card-h"><h3>Weather Routing Map</h3></div><ChartPh label="Weather routing visualization — vessel tracks with weather overlay, pressure systems, wave heights" h={280}/></div>
  </>
);

const ETATracking = () => (
  <>
    <div className="card">
      <div className="card-h"><h3>ETA Tracking — All Vessels</h3></div>
      <div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Destination</th><th>Original ETA</th><th>Current ETA</th><th>Variance</th><th>Reason</th><th>Charterer Notified</th><th className="col-action">Action</th></tr></thead><tbody>
        <tr><td><strong>MV Pacific Dawn</strong></td><td>Rotterdam</td><td>Jul 02 08:00</td><td>Jul 02 20:00</td><td style={{color:'var(--warn)',fontWeight:600}}>+12 hrs</td><td>Headwinds BF 5-6 Bay of Biscay</td><td><St cls="st-ok">Yes</St></td><td className="col-action"><ReviewPanel ref_="ETA-PD-0627" title="MV Pacific Dawn Rotterdam ETA Deviation +12 hours" reportedBy="Ops Officer Chen" level="L3" canClose={true} notes={[{by:'Ops Officer Chen',date:'Jun 27',text:'ETA updated from Jul 02 08:00 to Jul 02 20:00. Cargill charterer advised. Inchcape Rotterdam notified. Berth window adjusted by port. No demurrage risk at this stage.'}]}/></td></tr>
        <tr><td><strong>MV Atlantic Star</strong></td><td>Antwerp</td><td>Jul 10 10:00</td><td>Jul 10 08:00</td><td style={{color:'var(--ok)',fontWeight:600}}>-2 hrs</td><td>Good weather, slight current advantage</td><td><St cls="st-ok">Yes</St></td><td className="col-action"><ReviewPanel ref_="ETA-AS-0627" title="MV Atlantic Star Antwerp ETA — 2 Hours Early" reportedBy="Ops Officer Chen" level="L3" canClose={true} notes={[{by:'Ops Officer Chen',date:'Jun 27',text:'ETA advanced by 2 hours due to favorable currents. Total Energies charterer notified. Agent Antwerp confirmed berth availability.'}]}/></td></tr>
        <tr><td><strong>MV Nordic Spirit</strong></td><td>Rotterdam</td><td>Jul 10 12:00</td><td>Jul 10 12:00</td><td style={{color:'var(--ok)'}}>On Time</td><td>—</td><td><St cls="st-ok">Yes</St></td><td className="col-action"><ReviewPanel ref_="ETA-NS-0627" title="MV Nordic Spirit Rotterdam ETA — On Time" reportedBy="Ops Officer Patel" level="L3" canClose={true} notes={[{by:'Ops Officer Patel',date:'Jun 27',text:'Vessel on schedule for Rotterdam Jul 10. BP charterer notified. Port agent Inchcape confirmed berth window.'}]}/></td></tr>
        <tr><td><strong>MV Gulf Pioneer</strong></td><td>Busan</td><td>Jul 15 08:00</td><td>Jul 15 08:00</td><td style={{color:'var(--ok)'}}>On Time</td><td>—</td><td><St cls="st-ok">Yes</St></td><td className="col-action"><ReviewPanel ref_="ETA-GP-0627" title="MV Gulf Pioneer Busan ETA — On Time" reportedBy="Ops Officer Hassan" level="L3" canClose={true} notes={[{by:'Ops Officer Hassan',date:'Jun 27',text:'Voyage proceeding on schedule. S-Oil charterer notified. ETA Busan Jul 15 maintained.'}]}/></td></tr>
      </tbody></table></div>
    </div>
  </>
);

const CargoStatus = () => (
  <div className="card">
    <div className="card-h"><h3>Cargo Status Report — All Vessels</h3></div>
    <div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Cargo Type</th><th>Qty Loaded (MT)</th><th>Qty Delivered</th><th>Condition</th><th>Temp (°C)</th><th>Segregation</th><th>Status</th></tr></thead><tbody>
      <tr><td><strong>MV Pacific Dawn</strong></td><td>Iron Ore</td><td>72,000</td><td>— (ETA Jul 02)</td><td>Satisfactory</td><td>N/A</td><td>N/A</td><td><St cls="st-info">In Transit</St></td></tr>
      <tr><td><strong>MV Atlantic Star</strong></td><td>Diesel ULSD</td><td>48,200</td><td>— (ETA Jul 10)</td><td>Satisfactory</td><td>Ambient</td><td>Maintained</td><td><St cls="st-info">In Transit</St></td></tr>
      <tr><td><strong>MV Nordic Spirit</strong></td><td>Crude Oil</td><td>108,000</td><td>— (ETA Jul 10)</td><td>Satisfactory</td><td>45°C (maintained)</td><td>N/A</td><td><St cls="st-info">In Transit</St></td></tr>
      <tr><td><strong>MV Gulf Pioneer</strong></td><td>Crude Oil</td><td>100,000</td><td>— (ETA Jul 15)</td><td>Satisfactory</td><td>42°C (maintained)</td><td>N/A</td><td><St cls="st-info">In Transit</St></td></tr>
    </tbody></table></div>
  </div>
);

// ── VESSEL PARTICULARS ──
const VslGeneralInfo = () => (
  <>
    <FilterBar><VesselSelect/></FilterBar>
    <div className="tbl-w"><table><thead><tr><th>Vessel Name</th><th>IMO Number</th><th>Type</th><th>DWT</th><th>Built</th><th>Flag</th><th>Class Society</th><th>Status</th></tr></thead><tbody>
      {VESSELS.map(v=><tr key={v.name}><td><strong>{v.name}</strong></td><td>{v.imo}</td><td>{v.type}</td><td>{v.dwt} MT</td><td>{v.built}</td><td>{v.flag}</td><td>{v.cls}</td><td><St cls="st-ok">Active</St></td></tr>)}
    </tbody></table></div>
    <div className="g2" style={{marginTop:16}}>
      <div className="card"><div className="card-h"><h3>MV Pacific Dawn — Vessel Particulars</h3></div>
        <table><tbody>
          {[['LOA','183.2 m'],['Beam','32.2 m'],['Draft (max)','12.8 m'],['GT / NT','28,200 / 14,800'],['Main Engine','MAN B&W 6S50ME-C9.7'],['MCR','9,480 kW @ 127 RPM'],['Design Speed','14.5 kts'],['Cargo Tanks','12 cargo + 2 slop']].map(([k,v])=>(
            <tr key={k}><td style={{color:'var(--txt-m)',width:160}}>{k}</td><td>{v}</td></tr>
          ))}
        </tbody></table>
      </div>
      <div className="card"><div className="card-h"><h3>MV Nordic Spirit — Vessel Particulars</h3></div>
        <table><tbody>
          {[['LOA','249.9 m'],['Beam','43.8 m'],['Draft (max)','16.0 m'],['GT / NT','59,800 / 36,200'],['Main Engine','MAN B&W 6S70MC-C7'],['MCR','18,660 kW @ 91 RPM'],['Design Speed','15.2 kts'],['Cargo Tanks','5 CT + 10 WT + 2 slop']].map(([k,v])=>(
            <tr key={k}><td style={{color:'var(--txt-m)',width:160}}>{k}</td><td>{v}</td></tr>
          ))}
        </tbody></table>
      </div>
    </div>
  </>
);

// ── ENV RECORDS ──
const ORBTab = () => (
  <>
    <FilterBar>
      <VesselSelect/><input type="date" defaultValue="2026-06-27"/>
      <select><option>All Operations</option><option>Ballasting</option><option>Deballasting</option><option>Bunkering</option><option>Oil Residue</option><option>Bilge</option></select>
      <ToggleForm label="+ New ORB Entry" formId="form-orb" onSubmit="Save ORB Entry">
        <div className="card-h"><h3>Oil Record Book (ORB) — New Entry</h3></div>
        <div className="form-grid">
          <div className="fg"><label>Vessel *</label><select required><option value="">Select...</option>{VESSELS.map(v=><option key={v.name}>{v.name}</option>)}</select><div className="err-msg">Required</div></div>
          <div className="fg"><label>Date *</label><input type="date" required/><div className="err-msg">Required</div></div>
          <div className="fg"><label>Operation Type *</label><select required><option value="">Select...</option><option>Ballasting</option><option>Deballasting</option><option>Cleaning (Cargo Tanks)</option><option>Collection (Oil Residue)</option><option>Discharge (Slops to Reception)</option><option>Bunkering</option><option>Bilge Pumping</option></select><div className="err-msg">Required</div></div>
          <div className="fg"><label>Quantity (m3) *</label><input type="number" step="0.01" required placeholder="e.g. 1500"/><div className="err-msg">Required</div></div>
          <div className="fg"><label>Position *</label><input type="text" required placeholder="e.g. 05°12'N 098°45'E"/><div className="err-msg">Required</div></div>
          <div className="fg"><label>Compliance Status *</label><select required><option value="">Select...</option><option>MARPOL Compliant</option><option>Non-compliant — Reported</option></select><div className="err-msg">Required</div></div>
        </div>
        <div className="fg"><label>Remarks</label><textarea placeholder="Additional details, certificate references..."/></div>
        <div className="fg"><label>Signed by (Chief Engineer)</label><input type="text" placeholder="C/E name"/></div>
      </ToggleForm>
    </FilterBar>
    <div className="card">
      <div className="card-h"><h3>Oil Record Book — Recent Entries</h3></div>
      <div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Date</th><th>Operation</th><th>Quantity (m3)</th><th>Position</th><th>Compliance</th><th>Signed By</th><th className="col-action">Action</th></tr></thead><tbody>
        <tr><td>MV Pacific Dawn</td><td>Jun 27</td><td>Ballasting</td><td>12,500</td><td>05°12'N 098°45'E</td><td><St cls="st-ok">MARPOL Compliant</St></td><td>C/E Park</td><td className="col-action"><ReviewPanel ref_="ORB-PD-Jun27" title="MV Pacific Dawn — Ballasting ORB Entry" reportedBy="C/E Park" level="Vessel L1" canClose={true} notes={[{by:'C/E Park',date:'Jun 27',text:'Ballasting operation completed per approved plan. 12,500 m3 seawater taken. ORB entry signed. MARPOL Annex I compliant.'}]}/></td></tr>
        <tr><td>MV Atlantic Star</td><td>Jun 26</td><td>Deballasting</td><td>8,200</td><td>24°30'N 057°10'E</td><td><St cls="st-ok">MARPOL Compliant</St></td><td>C/E Santos</td><td className="col-action"><ReviewPanel ref_="ORB-AS-Jun26" title="MV Atlantic Star — Deballasting ORB Entry" reportedBy="C/E Santos" level="Vessel L1" canClose={true} notes={[{by:'C/E Santos',date:'Jun 26',text:'Deballasting 8,200 m3 at sea position. Water quality tested before discharge. ORB entry completed and signed.'}]}/></td></tr>
        <tr><td>MV Nordic Spirit</td><td>Jun 25</td><td>Bunkering</td><td>1,100</td><td>12°45'N 044°22'E</td><td><St cls="st-ok">MARPOL Compliant</St></td><td>C/E Kim</td><td className="col-action"><ReviewPanel ref_="ORB-NS-Jun25" title="MV Nordic Spirit — Bunkering Record Position Discrepancy" reportedBy="C/E Kim" level="Vessel L1" canClose={true} notes={[{by:'C/E Kim',date:'Jun 25',text:'Bunkering 1,100 m3 VLSFO at Red Sea anchorage. Position recorded per GPS. STS operation completed safely. All MARPOL Annex I requirements met. OWS test satisfactory.'},{by:'Ops Officer Patel',date:'Jun 26',text:'Verified ORB entry against bunker delivery note. Quantity matches BDN. Position confirmed via AIS track. Compliant.'}]}/></td></tr>
        <tr><td>MV Gulf Pioneer</td><td>Jun 24</td><td>Oil Residue Collection</td><td>4.8</td><td>22°18'N 059°42'E</td><td><St cls="st-ok">MARPOL Compliant</St></td><td>C/E Hassan</td><td className="col-action"><ReviewPanel ref_="ORB-GP-Jun24" title="MV Gulf Pioneer — Oil Residue Collection ORB Entry" reportedBy="C/E Hassan" level="Vessel L1" canClose={true} notes={[{by:'C/E Hassan',date:'Jun 24',text:'Collected 4.8 m3 oil residue from slop tank. Stored for shore disposal at next port. ORB entry signed. MARPOL compliant.'}]}/></td></tr>
      </tbody></table></div>
    </div>
  </>
);

const GRBTab = () => (
  <>
    <FilterBar>
      <VesselSelect/>
      <ToggleForm label="+ New GRB Entry" formId="form-grb" onSubmit="Save GRB Entry">
        <div className="card-h"><h3>Garbage Record Book (GRB) — New Entry</h3></div>
        <div className="form-grid">
          <div className="fg"><label>Vessel *</label><select required><option value="">Select...</option>{VESSELS.map(v=><option key={v.name}>{v.name}</option>)}</select><div className="err-msg">Required</div></div>
          <div className="fg"><label>Date *</label><input type="date" required/><div className="err-msg">Required</div></div>
          <div className="fg"><label>Garbage Category *</label><select required><option value="">Select...</option><option>A — Plastics</option><option>B — Food Waste</option><option>C — Domestic Waste</option><option>D — Cooking Oil</option><option>E — Incinerator Ash</option><option>F — Operational Waste</option></select><div className="err-msg">Required</div></div>
          <div className="fg"><label>Estimated Quantity (m3) *</label><input type="number" step="0.1" required placeholder="e.g. 0.5"/><div className="err-msg">Required</div></div>
          <div className="fg"><label>Disposal Method *</label><select required><option value="">Select...</option><option>Discharge to Port Reception</option><option>Incinerated</option><option>Compacted and stored</option></select><div className="err-msg">Required</div></div>
          <div className="fg"><label>Position / Port</label><input type="text" placeholder="Position or port name"/></div>
        </div>
      </ToggleForm>
    </FilterBar>
    <div className="card">
      <div className="card-h"><h3>Garbage Record Book — Recent Entries</h3></div>
      <div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Date</th><th>Category</th><th>Quantity (m3)</th><th>Disposal Method</th><th>Port / Position</th><th className="col-action">Action</th></tr></thead><tbody>
        <tr><td>MV Pacific Dawn</td><td>Jun 03</td><td>B — Food Waste</td><td>0.8</td><td>Discharge to Port Reception</td><td>Singapore</td><td className="col-action"><ReviewPanel ref_="GRB-PD-Jun03" title="MV Pacific Dawn — Food Waste Disposal Singapore" reportedBy="C/E Park" level="Vessel L1" canClose={true} notes={[{by:'C/E Park',date:'Jun 03',text:'0.8 m3 food waste discharged to port reception facility Singapore. Receipt obtained. GRB entry signed.'}]}/></td></tr>
        <tr><td>MV Pacific Dawn</td><td>Jun 02</td><td>C — Domestic Waste</td><td>1.2</td><td>Discharge to Port Reception</td><td>Singapore</td><td className="col-action"><ReviewPanel ref_="GRB-PD-Jun02" title="MV Pacific Dawn — Domestic Waste Disposal Singapore" reportedBy="C/E Park" level="Vessel L1" canClose={true} notes={[{by:'C/E Park',date:'Jun 02',text:'1.2 m3 domestic waste discharged to port reception. Certificate of disposal obtained. GRB updated.'}]}/></td></tr>
        <tr><td>MV Atlantic Star</td><td>Jun 08</td><td>F — Operational Waste</td><td>0.5</td><td>Incinerated</td><td>At Sea</td><td className="col-action"><ReviewPanel ref_="GRB-AS-Jun08" title="MV Atlantic Star — Operational Waste Incineration at Sea" reportedBy="C/E Santos" level="Vessel L1" canClose={true} notes={[{by:'C/E Santos',date:'Jun 08',text:'Incinerated 0.5 m3 operational waste (Category F) at sea position 24°30N 057°10E. Incinerator temperature maintained above 850°C per MARPOL Annex VI. Ash residue retained for shore disposal.'},{by:'Ops Manager',date:'Jun 09',text:'Reviewed GRB entry. Compliant with MARPOL Annex V. Incinerator log cross-referenced. Closed.'}]}/></td></tr>
        <tr><td>MV Nordic Spirit</td><td>Jun 14</td><td>B — Food Waste</td><td>1.0</td><td>Discharge to Port Reception</td><td>Ras Tanura</td><td className="col-action"><ReviewPanel ref_="GRB-NS-Jun14" title="MV Nordic Spirit — Food Waste Disposal Ras Tanura" reportedBy="C/E Kim" level="Vessel L1" canClose={true} notes={[{by:'C/E Kim',date:'Jun 14',text:'1.0 m3 food waste discharged to port reception at Ras Tanura. Receipt filed. GRB entry completed.'}]}/></td></tr>
      </tbody></table></div>
    </div>
  </>
);

const CIIRecords = () => (
  <>
    <div className="kpi-g">
      <div className="kpi"><div className="kl">Fleet Avg CII</div><div className="kv" style={{color:'var(--warn)'}}>B+</div><div className="kc kc-n">Target: B or better</div></div>
      <div className="kpi"><div className="kl">CII A Rating</div><div className="kv" style={{color:'var(--ok)'}}>0 vessels</div></div>
      <div className="kpi"><div className="kl">CII B Rating</div><div className="kv">3 vessels</div></div>
      <div className="kpi"><div className="kl">CII C Rating</div><div className="kv" style={{color:'var(--warn)'}}>1 vessel</div><div className="kc kc-n">MV Nordic Spirit</div></div>
    </div>
    <div className="card">
      <div className="card-h"><h3>CII Rating by Vessel (2026 YTD)</h3></div>
      <div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Type</th><th>DWT</th><th>CII Score</th><th>Rating</th><th>Trend</th><th>SEEMP Action</th></tr></thead><tbody>
        <tr><td><strong>MV Pacific Dawn</strong></td><td>Product Tanker</td><td>47,000</td><td>8.42</td><td><St cls="st-ok">B</St></td><td>↗ Improving</td><td>Continue speed optimization</td></tr>
        <tr><td><strong>MV Atlantic Star</strong></td><td>Product Tanker</td><td>50,000</td><td>8.85</td><td><St cls="st-ok">B</St></td><td>→ Stable</td><td>Maintain current performance</td></tr>
        <tr><td><strong>MV Nordic Spirit</strong></td><td>Crude Tanker</td><td>110,000</td><td>11.24</td><td><St cls="st-warn">C</St></td><td>↘ Declining</td><td>Reduce laden speed 0.5 kts, hull clean req.</td></tr>
        <tr><td><strong>MV Gulf Pioneer</strong></td><td>Crude Tanker</td><td>105,000</td><td>9.84</td><td><St cls="st-ok">B</St></td><td>→ Stable</td><td>Monitor fuel consumption</td></tr>
      </tbody></table></div>
    </div>
  </>
);

// ── SETTINGS ──
const NotificationsTab = () => (
  <>
    <LimBanner msg="You can update your personal notification preferences only." />
    <div className="card">
      <div className="card-h"><h3>Notification Settings</h3></div>
      <div className="tbl-w"><table><thead><tr><th>Alert Type</th><th>Email</th><th>In-App</th><th>SMS</th></tr></thead><tbody>
        {[
          ['Voyage ETA Deviation (>6 hrs)',true,true,true],
          ['Noon Report Not Received by 1400',true,true,false],
          ['Bunker Order Requires MD Approval',true,true,true],
          ['Port Call Pre-Arrival Checklist Incomplete',true,true,false],
          ['ORB / GRB Entry Overdue',true,true,false],
          ['Emergency Alert (All Vessels)',true,true,true],
          ['CII Rating Alert (Vessel reaches C)',true,true,false],
          ['Cargo Discharge Complete',true,true,false],
          ['Charter Party Expiry (30 days)',true,true,false],
          ['Daily Bunker Summary Digest (0800)',true,false,false],
        ].map(([label,email,inapp,sms])=>(
          <tr key={label}><td><strong>{label}</strong></td><td><input type="checkbox" defaultChecked={email}/></td><td><input type="checkbox" defaultChecked={inapp}/></td><td><input type="checkbox" defaultChecked={sms}/></td></tr>
        ))}
      </tbody></table></div>
      <div className="fg" style={{marginTop:14}}><label>Notification Email</label><input type="email" defaultValue="opsmanager@dexcentral.com"/></div>
      <div className="fg"><label>SMS Number</label><input type="tel" placeholder="+1 (555) 000-0000"/></div>
      <button className="btn btn-ops" onClick={() => alert('Notification preferences saved successfully.')}>Save Preferences</button>
    </div>
  </>
);

const AppearanceTab = () => (
  <>
    <LimBanner msg="You can update your personal appearance preferences only." />
    <div className="card">
      <div className="card-h"><h3>Appearance Settings</h3></div>
      <div className="form-grid">
        <div className="fg"><label>Theme</label><select><option>Light</option></select></div>
        <div className="fg"><label>Dashboard Density</label><select><option>Comfortable</option><option>Compact</option><option>Spacious</option></select></div>
        <div className="fg"><label>Date Format</label><select><option>DD-MMM-YYYY</option><option>MM/DD/YYYY</option><option>YYYY-MM-DD</option></select></div>
        <div className="fg"><label>Time Format</label><select><option>UTC (24-hr)</option><option>Local Time (24-hr)</option><option>Local Time (12-hr)</option></select></div>
        <div className="fg"><label>Default Timezone</label><select><option>UTC</option><option>UTC+4 (Dubai)</option><option>UTC+8 (Singapore)</option><option>UTC+1 (Rotterdam)</option></select></div>
        <div className="fg"><label>Sidebar Style</label><select><option>Full</option><option>Compact</option><option>Icons Only</option></select></div>
      </div>
      <button className="btn btn-ops" onClick={() => alert('Appearance settings saved.')}>Apply Changes</button>
    </div>
  </>
);

// Simple read-only table wrapper
const ViewTable = ({ cols, rows }) => (
  <div className="tbl-w"><table><thead><tr>{cols.map(c=><th key={c}>{c}</th>)}</tr></thead><tbody>
    {rows.map((r,i)=><tr key={i}>{r.map((cell,j)=><td key={j}>{cell}</td>)}</tr>)}
  </tbody></table></div>
);

// ────────────────────────────────────────────────
// CONTENT MAP
// ────────────────────────────────────────────────
const CONTENT_MAP = {
  'ops-portal': {
    'Voyage Overview': OpsPortalVoyageOverview,
    'Port Calls': OpsPortalPortCalls,
    'Bunker Summary': OpsPortalBunkerSummary,
    'Ops KPIs': OpsPortalKPIs,
  },
  'voyage-mgmt': {
    'Voyage Orders': VoyageOrders,
    'Charter Party': CharterParty,
    'Port Schedule': PortSchedule,
    'Stowage Plan': StowagePlan,
  },
  'bunker-mgmt': {
    'ROB': BunkerROB,
    'Bunker Orders': BunkerOrders,
    'Quality Reports': QualityReports,
    'Consumption': Consumption,
  },
  'port-ops': {
    'Pre-Arrival': PreArrival,
    'Agent Instructions': AgentInstructions,
    'Cargo Operations': CargoOperations,
    'Departure': Departure,
  },
  'noon-reports': {
    'Daily Noon': DailyNoon,
    'Weather': WeatherTab,
    'ETA Tracking': ETATracking,
    'Cargo Status': CargoStatus,
  },
  'vsl-part': {
    'General Info': VslGeneralInfo,
    'Drawings': () => <><div className="tbl-w"><table><thead><tr><th>Drawing Title</th><th>Vessel</th><th>Type</th><th>Rev</th><th>Date</th><th>Action</th></tr></thead><tbody>
      <tr><td>General Arrangement Plan</td><td>MV Pacific Dawn</td><td>GA</td><td>Rev B</td><td>2016-03</td><td><button className="btn btn-o btn-sm">View</button></td></tr>
      <tr><td>Cargo Tank Plan</td><td>MV Pacific Dawn</td><td>Tank Plan</td><td>Rev C</td><td>2016-04</td><td><button className="btn btn-o btn-sm">View</button></td></tr>
      <tr><td>General Arrangement Plan</td><td>MV Nordic Spirit</td><td>GA</td><td>Rev A</td><td>2015-06</td><td><button className="btn btn-o btn-sm">View</button></td></tr>
      <tr><td>Piping Diagram — Cargo System</td><td>MV Atlantic Star</td><td>P&amp;ID</td><td>Rev D</td><td>2018-08</td><td><button className="btn btn-o btn-sm">View</button></td></tr>
    </tbody></table></div></>,
    'Manuals': () => <div className="tbl-w"><table><thead><tr><th>Manual</th><th>Vessel</th><th>Publisher</th><th>Version</th><th>Format</th><th>Action</th></tr></thead><tbody>
      <tr><td>Cargo Operation Manual</td><td>MV Pacific Dawn</td><td>Shipyard</td><td>Rev 3</td><td>PDF</td><td><button className="btn btn-o btn-sm">View</button></td></tr>
      <tr><td>Vessel Emergency Manual</td><td>Fleet-wide</td><td>DexCentral</td><td>2025 Ed.</td><td>PDF</td><td><button className="btn btn-o btn-sm">View</button></td></tr>
      <tr><td>SOPEP</td><td>All Tankers</td><td>Flag State</td><td>Rev 5</td><td>PDF</td><td><button className="btn btn-o btn-sm">View</button></td></tr>
    </tbody></table></div>,
    'Class Docs': () => <div className="tbl-w"><table><thead><tr><th>Document</th><th>Vessel</th><th>Issued By</th><th>Issue Date</th><th>Expiry</th><th>Status</th></tr></thead><tbody>
      <tr><td>Safety Construction Certificate</td><td>MV Pacific Dawn</td><td>Lloyd's</td><td>2024-03</td><td>2029-03</td><td><St cls="st-ok">Valid</St></td></tr>
      <tr><td>Safety Equipment Certificate</td><td>MV Atlantic Star</td><td>BV</td><td>2023-08</td><td>2028-08</td><td><St cls="st-ok">Valid</St></td></tr>
      <tr><td>IOPP Certificate</td><td>MV Nordic Spirit</td><td>DNV</td><td>2022-06</td><td>2027-06</td><td><St cls="st-ok">Valid</St></td></tr>
    </tbody></table></div>,
    'Certificates': () => <div className="tbl-w"><table><thead><tr><th>Certificate</th><th>Vessel</th><th>Issued By</th><th>Issue Date</th><th>Expiry</th><th>Status</th></tr></thead><tbody>
      <tr><td>Safety Management Certificate (SMC)</td><td>MV Pacific Dawn</td><td>Lloyd's / Marshall Is.</td><td>2024-06</td><td>2029-06</td><td><St cls="st-ok">Valid</St></td></tr>
      <tr><td>Document of Compliance (DOC)</td><td>DexCentral</td><td>Lloyd's</td><td>2023-09</td><td>2028-09</td><td><St cls="st-ok">Valid</St></td></tr>
      <tr><td>International Ship Security Certificate</td><td>MV Nordic Spirit</td><td>DNV / Panama</td><td>2023-04</td><td>2028-04</td><td><St cls="st-ok">Valid</St></td></tr>
      <tr><td>Tonnage Certificate</td><td>MV Gulf Pioneer</td><td>Marshall Is.</td><td>2017-05</td><td>Permanent</td><td><St cls="st-ok">Valid</St></td></tr>
      <tr><td>Load Line Certificate</td><td>MV Atlantic Star</td><td>BV / Liberia</td><td>2023-08</td><td>2028-08</td><td><St cls="st-ok">Valid</St></td></tr>
    </tbody></table></div>,
  },
  'env-rec': {
    'ORB': ORBTab,
    'GRB': GRBTab,
    'CII Records': CIIRecords,
    'SEEMP': () => <div className="card"><div className="card-h"><h3>SEEMP Part III — Carbon Intensity Plans</h3></div>
      <div className="tbl-w"><table><thead><tr><th>Vessel</th><th>SEEMP Rev</th><th>Approved By</th><th>CII Target</th><th>Correction Factor</th><th>Status</th></tr></thead><tbody>
        <tr><td>MV Pacific Dawn</td><td>Part III Rev 2</td><td>TD + OM</td><td>&lt;8.5</td><td>0.98</td><td><St cls="st-ok">Submitted</St></td></tr>
        <tr><td>MV Atlantic Star</td><td>Part III Rev 2</td><td>TD + OM</td><td>&lt;9.0</td><td>0.97</td><td><St cls="st-ok">Submitted</St></td></tr>
        <tr><td>MV Nordic Spirit</td><td>Part III Rev 3</td><td>TD + OM</td><td>&lt;10.5</td><td>0.96</td><td><St cls="st-warn">Action Plan Active</St></td></tr>
        <tr><td>MV Gulf Pioneer</td><td>Part III Rev 2</td><td>TD + OM</td><td>&lt;10.0</td><td>0.97</td><td><St cls="st-ok">Submitted</St></td></tr>
      </tbody></table></div></div>,
    'MARPOL': () => <div className="card"><div className="card-h"><h3>MARPOL Compliance Status</h3></div>
      <div className="tbl-w"><table><thead><tr><th>Annex</th><th>Subject</th><th>Vessel</th><th>Last Inspection</th><th>Findings</th><th>Status</th></tr></thead><tbody>
        <tr><td>Annex I</td><td>Oil Pollution Prevention</td><td>All Vessels</td><td>Jun 2026</td><td>None</td><td><St cls="st-ok">Compliant</St></td></tr>
        <tr><td>Annex II</td><td>Noxious Liquid Substances</td><td>MV Pacific Dawn, MV Atlantic Star</td><td>May 2026</td><td>None</td><td><St cls="st-ok">Compliant</St></td></tr>
        <tr><td>Annex IV</td><td>Sewage Pollution</td><td>All Vessels</td><td>Jun 2026</td><td>None</td><td><St cls="st-ok">Compliant</St></td></tr>
        <tr><td>Annex V</td><td>Garbage Management</td><td>All Vessels</td><td>Jun 2026</td><td>None</td><td><St cls="st-ok">Compliant</St></td></tr>
        <tr><td>Annex VI</td><td>Air Pollution (SOx, NOx, CII)</td><td>All Vessels</td><td>Jun 2026</td><td>MV Nordic Spirit CII tracking</td><td><St cls="st-warn">Monitoring</St></td></tr>
      </tbody></table></div></div>,
  },
  'tech-reports': {
    'Fleet Tech Summary': () => <><div className="kpi-g"><div className="kpi"><div className="kl">Total Defects (Fleet)</div><div className="kv">52</div><div className="kc kc-n">12 critical, 40 non-critical</div></div><div className="kpi"><div className="kl">PMS Compliance</div><div className="kv" style={{color:'var(--ok)'}}>94.2%</div><div className="kc kc-up">Fleet average</div></div><div className="kpi"><div className="kl">Overdue PMS Jobs</div><div className="kv" style={{color:'var(--err)'}}>37</div><div className="kc kc-dn">Managed by Tech Director</div></div><div className="kpi"><div className="kl">Active Repair Orders</div><div className="kv">8</div><div className="kc kc-n">Total value: $1.2M</div></div></div>
      <div className="card"><div className="card-h"><h3>Fleet Technical Status (Ops View)</h3></div><div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Type</th><th>PMS Jobs Overdue</th><th>Critical Defects</th><th>Active ROs</th><th>CII</th><th>Ops Impact</th></tr></thead><tbody>
        <tr><td><strong>MV Pacific Dawn</strong></td><td>Product Tanker</td><td>12</td><td>2</td><td>2</td><td><St cls="st-ok">B</St></td><td>Minor — cargo ops not affected</td></tr>
        <tr><td><strong>MV Atlantic Star</strong></td><td>Product Tanker</td><td>8</td><td>1</td><td>1</td><td><St cls="st-ok">B</St></td><td>None</td></tr>
        <tr><td><strong>MV Nordic Spirit</strong></td><td>Crude Tanker</td><td>15</td><td>4</td><td>3</td><td><St cls="st-warn">C</St></td><td>Speed reduction requested</td></tr>
        <tr><td><strong>MV Gulf Pioneer</strong></td><td>Crude Tanker</td><td>2</td><td>0</td><td>0</td><td><St cls="st-ok">B</St></td><td>None</td></tr>
      </tbody></table></div></div></>,
    'PMS Reports': () => <><ViewBanner name="PMS Reports"/><div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Total PMS Jobs</th><th>On Schedule</th><th>Due Soon</th><th>Overdue</th><th>Compliance %</th><th>Worst System</th></tr></thead><tbody>
      <tr><td><strong>MV Pacific Dawn</strong></td><td>248</td><td>218</td><td>18</td><td>12</td><td>92.2%</td><td>Main Engine</td></tr>
      <tr><td><strong>MV Atlantic Star</strong></td><td>234</td><td>220</td><td>6</td><td>8</td><td>96.6%</td><td>BWTS</td></tr>
      <tr><td><strong>MV Nordic Spirit</strong></td><td>312</td><td>276</td><td>21</td><td>15</td><td>95.2%</td><td>Aux Systems</td></tr>
      <tr><td><strong>MV Gulf Pioneer</strong></td><td>298</td><td>296</td><td>0</td><td>2</td><td>99.3%</td><td>—</td></tr>
    </tbody></table></div></>,
    'Defect Analysis': () => <><ViewBanner name="Defect Analysis"/><div className="kpi-g"><div className="kpi"><div className="kl">Critical (Ops Impact)</div><div className="kv" style={{color:'var(--err)'}}>3</div></div><div className="kpi"><div className="kl">Affecting Speed</div><div className="kv" style={{color:'var(--warn)'}}>1</div></div><div className="kpi"><div className="kl">Affecting Cargo</div><div className="kv" style={{color:'var(--ok)'}}>0</div></div><div className="kpi"><div className="kl">Avg Resolution Days</div><div className="kv">12.4</div></div></div>
      <div className="card"><div className="card-h"><h3>Defects with Operational Impact</h3></div><div className="tbl-w"><table><thead><tr><th>Defect #</th><th>Vessel</th><th>Equipment</th><th>Severity</th><th>Ops Impact</th><th>ETA Fix</th></tr></thead><tbody>
        <tr><td>DEF-089</td><td>MV Pacific Dawn</td><td>ME Exh Valve #3</td><td><St cls="st-err">Critical</St></td><td>Slight speed reduction</td><td>Jun 30</td></tr>
        <tr><td>DEF-092</td><td>MV Nordic Spirit</td><td>Auxiliary Blower</td><td><St cls="st-warn">Major</St></td><td>-0.5 kts speed</td><td>Jul 05</td></tr>
        <tr><td>DEF-094</td><td>MV Gulf Pioneer</td><td>Nav Radar #2</td><td><St cls="st-warn">Major</St></td><td>Operating on single radar</td><td>Jul 03</td></tr>
      </tbody></table></div></div></>,
    'KPI Dashboard': () => <><div className="kpi-g"><div className="kpi"><div className="kl">Fleet Utilization</div><div className="kv" style={{color:'var(--ok)'}}>94.2%</div></div><div className="kpi"><div className="kl">On-Time Delivery</div><div className="kv">87.5%</div></div><div className="kpi"><div className="kl">CII Fleet Avg</div><div className="kv" style={{color:'var(--warn)'}}>B+</div></div><div className="kpi"><div className="kl">OPEX/Day (Fleet)</div><div className="kv">$5,840</div></div></div><div className="g2"><div className="card"><div className="card-h"><h3>Voyage Performance Trend</h3></div><ChartPh label="Line chart — Fleet utilization & on-time delivery trends"/></div><div className="card"><div className="card-h"><h3>OPEX vs Budget</h3></div><ChartPh label="Bar chart — Actual vs budget per vessel"/></div></div></>,
  },
  'analytics': {
    'Fleet Performance': () => <><div className="kpi-g"><div className="kpi"><div className="kl">Voyages Completed YTD</div><div className="kv">26</div><div className="kc kc-up">+4 vs plan</div></div><div className="kpi"><div className="kl">Total Cargo Moved (MT)</div><div className="kv">1.82M</div><div className="kc kc-up">+12% vs H1 2025</div></div><div className="kpi"><div className="kl">Avg Speed (Fleet)</div><div className="kv">13.5 kts</div><div className="kc kc-n">Eco speed target: 13.0</div></div><div className="kpi"><div className="kl">Charter Revenue YTD</div><div className="kv">$18.4M</div><div className="kc kc-up">+8% vs budget</div></div></div>
      <div className="card"><div className="card-h"><h3>Fleet Performance Matrix</h3></div><div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Voyages (H1)</th><th>Cargo Moved (MT)</th><th>Revenue</th><th>OPEX</th><th>Margin</th><th>CII</th></tr></thead><tbody>
        <tr><td><strong>MV Pacific Dawn</strong></td><td>8</td><td>520,000</td><td>$4.8M</td><td>$2.1M</td><td style={{color:'var(--ok)',fontWeight:600}}>56.3%</td><td><St cls="st-ok">B</St></td></tr>
        <tr><td><strong>MV Atlantic Star</strong></td><td>7</td><td>480,000</td><td>$4.2M</td><td>$1.9M</td><td style={{color:'var(--ok)',fontWeight:600}}>54.8%</td><td><St cls="st-ok">B</St></td></tr>
        <tr><td><strong>MV Nordic Spirit</strong></td><td>5</td><td>528,000</td><td>$5.1M</td><td>$2.8M</td><td style={{color:'var(--warn)',fontWeight:600}}>45.1%</td><td><St cls="st-warn">C</St></td></tr>
        <tr><td><strong>MV Gulf Pioneer</strong></td><td>6</td><td>580,000</td><td>$4.3M</td><td>$2.2M</td><td style={{color:'var(--ok)',fontWeight:600}}>48.8%</td><td><St cls="st-ok">B</St></td></tr>
      </tbody></table></div></div></>,
    'OPEX Trends': () => <><div className="kpi-g"><div className="kpi"><div className="kl">Fleet OPEX YTD</div><div className="kv">$9.0M</div><div className="kc kc-dn">+5% vs budget</div></div><div className="kpi"><div className="kl">Bunker Spend</div><div className="kv">$4.28M</div><div className="kc kc-dn">47.6% of OPEX</div></div><div className="kpi"><div className="kl">Port Costs</div><div className="kv">$1.82M</div><div className="kc kc-up">Within budget</div></div><div className="kpi"><div className="kl">OPEX/Revenue</div><div className="kv">48.9%</div><div className="kc kc-n">Target: &lt;50%</div></div></div><div className="g2"><div className="card"><div className="card-h"><h3>OPEX Breakdown by Category</h3></div><ChartPh label="Pie chart — Bunker, Port Costs, Crew, Admin, Other"/></div><div className="card"><div className="card-h"><h3>Monthly OPEX Trend</h3></div><ChartPh label="Line chart — Monthly OPEX vs budget (Jan-Jun 2026)"/></div></div></>,
    'Downtime Analysis': () => <><div className="kpi-g"><div className="kpi"><div className="kl">Total Offhire Days (YTD)</div><div className="kv" style={{color:'var(--warn)'}}>18.5</div><div className="kc kc-n">All vessels combined</div></div><div className="kpi"><div className="kl">Offhire Revenue Loss</div><div className="kv" style={{color:'var(--err)'}}>$480K</div></div><div className="kpi"><div className="kl">Avg Voyage Efficiency</div><div className="kv">94.2%</div></div><div className="kpi"><div className="kl">Technical Delay (hrs)</div><div className="kv">62</div><div className="kc kc-n">MV Nordic Spirit: 38 hrs</div></div></div>
      <div className="card"><div className="card-h"><h3>Downtime Analysis by Vessel</h3></div><div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Offhire Days</th><th>Reason</th><th>Revenue Loss</th><th>Resolution</th></tr></thead><tbody>
        <tr><td>MV Nordic Spirit</td><td style={{color:'var(--err)',fontWeight:600}}>12.5</td><td>Engine defect — aux blower</td><td>$285,000</td><td>Tech Director action</td></tr>
        <tr><td>MV Pacific Dawn</td><td>4.0</td><td>Port delays — berth congestion</td><td>$88,000</td><td>Charterer L/D credit</td></tr>
        <tr><td>MV Atlantic Star</td><td>2.0</td><td>Weather delay — BF 8</td><td>$44,000</td><td>Weather exception</td></tr>
      </tbody></table></div></div></>,
    'CII Analytics': () => <><div className="kpi-g"><div className="kpi"><div className="kl">Fleet CII Average</div><div className="kv" style={{color:'var(--warn)'}}>B+</div></div><div className="kpi"><div className="kl">Target 2026</div><div className="kv">B</div></div><div className="kpi"><div className="kl">Vessels at Risk</div><div className="kv" style={{color:'var(--warn)'}}>1</div><div className="kc kc-n">MV Nordic Spirit</div></div><div className="kpi"><div className="kl">CO2 Emitted YTD</div><div className="kv">48,400 MT</div></div></div><div className="g2"><div className="card"><div className="card-h"><h3>CII Rating Trend (12M)</h3></div><ChartPh label="Line chart — CII score per vessel over 12 months with A/B/C/D/E bands"/></div><div className="card"><div className="card-h"><h3>CO2 Intensity by Vessel</h3></div><ChartPh label="Bar chart — gCO2/(DWT·NM) per vessel vs EEXI/CII baseline"/></div></div></>,
  },
  // VIEW-ONLY modules — simple tables with banners
  'pms-dash': {
    'Due Jobs': () => <><ViewBanner name="PMS Dashboard"/><FilterBar><input type="text" placeholder="Search jobs..."/><VesselSelect/></FilterBar><div className="tbl-w"><table><thead><tr><th>Job Code</th><th>Description</th><th>Vessel</th><th>Component</th><th>Due Date</th><th>Priority</th><th>Ops Impact</th></tr></thead><tbody>
      <tr><td className="om-code">PMS-ME-001</td><td>ME Cylinder Liner Gauging</td><td>MV Pacific Dawn</td><td>Main Engine</td><td>Jun 30</td><td><St cls="st-err">High</St></td><td>None if completed on schedule</td></tr>
      <tr><td className="om-code">PMS-NS-014</td><td>Aux Blower Overhaul</td><td>MV Nordic Spirit</td><td>Aux System</td><td>Jun 28</td><td><St cls="st-err">Critical</St></td><td>Speed reduction -0.5 kts if delayed</td></tr>
      <tr><td className="om-code">PMS-LS-042</td><td>Lifeboat Davit Load Test</td><td>MV Atlantic Star</td><td>LSA</td><td>Jul 05</td><td><St cls="st-warn">Medium</St></td><td>None</td></tr>
      <tr><td className="om-code">PMS-GP-008</td><td>Steering Gear Annual Service</td><td>MV Gulf Pioneer</td><td>Steering</td><td>Jul 10</td><td><St cls="st-warn">Medium</St></td><td>None</td></tr>
    </tbody></table></div></>,
    'Overdue': () => <><ViewBanner name="PMS Dashboard"/><FilterBar><input type="text" placeholder="Search overdue jobs..."/><VesselSelect/></FilterBar><div className="tbl-w"><table><thead><tr><th>Job Code</th><th>Description</th><th>Vessel</th><th>Days Overdue</th><th>Reason</th><th>Priority</th><th>Ops Impact</th></tr></thead><tbody>
      <tr><td className="om-code">PMS-NS-003</td><td>Aux Engine Overhaul</td><td>MV Nordic Spirit</td><td style={{color:'var(--err)',fontWeight:600}}>26</td><td>Awaiting spares</td><td><St cls="st-err">Critical</St></td><td><St cls="st-warn">Speed reduction</St></td></tr>
      <tr><td className="om-code">PMS-PD-017</td><td>Crane Wire Replacement</td><td>MV Pacific Dawn</td><td style={{color:'var(--warn)',fontWeight:600}}>14</td><td>Parts on order</td><td><St cls="st-warn">High</St></td><td>None at present</td></tr>
      <tr><td className="om-code">PMS-AS-009</td><td>BWTS UV Lamp Service</td><td>MV Atlantic Star</td><td style={{color:'var(--warn)',fontWeight:600}}>8</td><td>Vendor scheduling</td><td><St cls="st-err">Critical</St></td><td>Compliance risk — BWTS required for next port</td></tr>
    </tbody></table></div></>,
    'Completed': () => <><ViewBanner name="PMS Dashboard"/><FilterBar><input type="text" placeholder="Search completed jobs..."/><VesselSelect/></FilterBar><div className="tbl-w"><table><thead><tr><th>Job Code</th><th>Description</th><th>Vessel</th><th>Completed</th><th>By</th><th>Priority</th><th>Next Due</th></tr></thead><tbody>
      <tr><td className="om-code">PMS-ME-022</td><td>Fuel Injector Overhaul</td><td>MV Gulf Pioneer</td><td>Jun 20</td><td>C/E Hassan</td><td><St cls="st-ok">Done</St></td><td>Dec 20</td></tr>
      <tr><td className="om-code">PMS-DK-011</td><td>Mooring Winch Service</td><td>MV Atlantic Star</td><td>Jun 08</td><td>Bosun Garcia</td><td><St cls="st-ok">Done</St></td><td>Jun 2027</td></tr>
      <tr><td className="om-code">PMS-EL-005</td><td>Emergency Gen Test</td><td>MV Pacific Dawn</td><td>Jun 03</td><td>ETO Park</td><td><St cls="st-ok">Done</St></td><td>Sep 03</td></tr>
    </tbody></table></div></>,
    'Class Items': () => <><ViewBanner name="PMS Dashboard"/><FilterBar><input type="text" placeholder="Search class items..."/><VesselSelect/></FilterBar><div className="tbl-w"><table><thead><tr><th>Item Code</th><th>Survey Item</th><th>Vessel</th><th>Class</th><th>Window</th><th>Expiry</th><th>Status</th></tr></thead><tbody>
      <tr><td className="om-code">CLS-PD-01</td><td>Annual Survey H&amp;M</td><td>MV Pacific Dawn</td><td>Lloyd's</td><td>Apr-Jul 2026</td><td>Jul 18</td><td><St cls="st-warn">Due</St></td></tr>
      <tr><td className="om-code">CLS-AS-02</td><td>Bottom Survey</td><td>MV Atlantic Star</td><td>BV</td><td>Jun-Sep 2026</td><td>Sep 01</td><td><St cls="st-ok">Scheduled</St></td></tr>
      <tr><td className="om-code">CLS-NS-03</td><td>IOPP Annual</td><td>MV Nordic Spirit</td><td>DNV</td><td>Jun-Jul 2026</td><td>Jul 20</td><td><St cls="st-warn">Pending</St></td></tr>
    </tbody></table></div></>,
  },
  'job-orders': {
    'Create Job': () => <><ViewBanner name="Job Orders"/><div className="card"><p style={{color:'var(--txt-m)',textAlign:'center',padding:20}}>To request a job order, contact Tech Director or Tech Superintendent.</p></div></>,
    'Active Jobs': () => <><ViewBanner name="Job Orders"/><div className="tbl-w"><table><thead><tr><th>JO #</th><th>Description</th><th>Vessel</th><th>Priority</th><th>Assigned</th><th>ETA</th><th>Ops Impact</th></tr></thead><tbody>
      <tr><td>JO-2026-0341</td><td>ME Exh Valve Replacement</td><td>MV Pacific Dawn</td><td><St cls="st-err">Critical</St></td><td>C/E Park + Vendor</td><td>Jun 30</td><td>Minor speed reduction</td></tr>
      <tr><td>JO-2026-0342</td><td>Aux Blower Overhaul</td><td>MV Nordic Spirit</td><td><St cls="st-err">Critical</St></td><td>C/E Kim</td><td>Jul 05</td><td>Speed limited to 13.5 kts</td></tr>
      <tr><td>JO-2026-0338</td><td>BWTS UV Lamp Replacement</td><td>MV Atlantic Star</td><td><St cls="st-warn">High</St></td><td>ETO Santos + Alfa Laval</td><td>Jul 03</td><td>BWTS compliance risk</td></tr>
    </tbody></table></div></>,
    'History': () => <><ViewBanner name="Job Orders"/><div className="tbl-w"><table><thead><tr><th>JO #</th><th>Description</th><th>Vessel</th><th>Completed</th><th>Cost</th></tr></thead><tbody>
      <tr><td>JO-2026-0325</td><td>ME Fuel Injector Overhaul</td><td>MV Gulf Pioneer</td><td>Jun 20</td><td>$12,400</td></tr>
      <tr><td>JO-2026-0318</td><td>Mooring Winch Brake Pads</td><td>MV Atlantic Star</td><td>Jun 08</td><td>$3,200</td></tr>
    </tbody></table></div></>,
    'Workshop': () => <><ViewBanner name="Job Orders"/><div className="tbl-w"><table><thead><tr><th>Tool</th><th>Vessel</th><th>Condition</th><th>Next Calibration</th></tr></thead><tbody>
      <tr><td>Hydraulic Press</td><td>MV Pacific Dawn</td><td><St cls="st-ok">Good</St></td><td>Mar 2027</td></tr>
      <tr><td>Torque Wrench Set</td><td>MV Atlantic Star</td><td><St cls="st-ok">Good</St></td><td>Jan 2027</td></tr>
    </tbody></table></div></>,
  },
  'defect-reports': {
    'Open Defects': () => <><ViewBanner name="Defect Reports"/><div className="tbl-w"><table><thead><tr><th>Defect #</th><th>Vessel</th><th>Equipment</th><th>Severity</th><th>Reported By</th><th>Ops Impact</th><th>Status</th></tr></thead><tbody>
      <tr><td>DEF-089</td><td>MV Pacific Dawn</td><td>ME Exh Valve #3</td><td><St cls="st-err">Critical</St></td><td>C/E Park</td><td>Slight speed reduction</td><td>Vendor attending</td></tr>
      <tr><td>DEF-092</td><td>MV Nordic Spirit</td><td>Aux Blower</td><td><St cls="st-err">Critical</St></td><td>C/E Kim</td><td>Speed -0.5 kts</td><td>Under repair</td></tr>
      <tr><td>DEF-094</td><td>MV Gulf Pioneer</td><td>Nav Radar #2</td><td><St cls="st-warn">Major</St></td><td>C/E Hassan</td><td>Single radar ops</td><td>Assessment</td></tr>
      <tr><td>DEF-091</td><td>MV Atlantic Star</td><td>BWTS UV Unit</td><td><St cls="st-err">Critical</St></td><td>ETO Santos</td><td>BWTS compliance risk at next port</td><td>Vendor attending</td></tr>
    </tbody></table></div></>,
    'In Progress': () => <><ViewBanner name="Defect Reports"/><div className="tbl-w"><table><thead><tr><th>Defect #</th><th>Vessel</th><th>Equipment</th><th>Assigned To</th><th>ETA Fix</th><th>Progress</th></tr></thead><tbody>
      <tr><td>DEF-089</td><td>MV Pacific Dawn</td><td>ME Exh Valve</td><td>C/E Park + MAN PrimeServ</td><td>Jun 30</td><td><div className="prog" style={{width:100}}><div className="prog-f" style={{width:'60%',background:'var(--acc)'}}></div></div></td></tr>
      <tr><td>DEF-092</td><td>MV Nordic Spirit</td><td>Aux Blower</td><td>C/E Kim</td><td>Jul 05</td><td><div className="prog" style={{width:100}}><div className="prog-f" style={{width:'35%',background:'var(--warn)'}}></div></div></td></tr>
    </tbody></table></div></>,
    'Closed': () => <><ViewBanner name="Defect Reports"/><div className="tbl-w"><table><thead><tr><th>Defect #</th><th>Vessel</th><th>Equipment</th><th>Resolution</th><th>Closed Date</th><th>Cost</th></tr></thead><tbody>
      <tr><td>DEF-078</td><td>MV Atlantic Star</td><td>Cargo Pump #1</td><td>Seal replaced by vendor</td><td>Jun 15</td><td>$8,400</td></tr>
      <tr><td>DEF-072</td><td>MV Gulf Pioneer</td><td>Boiler Tube</td><td>Tube plugged, tested satisfactorily</td><td>Jun 05</td><td>$4,200</td></tr>
    </tbody></table></div></>,
    'Statistics': () => <><ViewBanner name="Defect Reports"/><div className="kpi-g"><div className="kpi"><div className="kl">Total Open</div><div className="kv">52</div></div><div className="kpi"><div className="kl">Critical</div><div className="kv" style={{color:'var(--err)'}}>4</div></div><div className="kpi"><div className="kl">With Ops Impact</div><div className="kv" style={{color:'var(--warn)'}}>3</div></div><div className="kpi"><div className="kl">Closed (Jun)</div><div className="kv" style={{color:'var(--ok)'}}>12</div></div></div></>,
  },
  'drydock': {
    'Schedule': () => <><ViewBanner name="Dry Dock Planner"/><div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Type</th><th>Yard</th><th>Start</th><th>Duration</th><th>Budget</th><th>Ops Impact</th><th>Status</th></tr></thead><tbody>
      <tr><td>MV Nordic Spirit</td><td>Planned Dry Dock</td><td>Dubai Drydocks</td><td>Q4 2026</td><td>22 days</td><td>$1.2M</td><td>Off-hire 22 days</td><td><St cls="st-warn">Planning</St></td></tr>
      <tr><td>MV Pacific Dawn</td><td>Intermediate</td><td>Keppel FELS</td><td>Q1 2027</td><td>12 days</td><td>$680K</td><td>Off-hire 12 days</td><td><St cls="st-info">Planned</St></td></tr>
    </tbody></table></div></>,
    'Specification': () => <><ViewBanner name="Dry Dock Planner"/><div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Spec Items</th><th>Prepared By</th><th>Approved By</th><th>Status</th></tr></thead><tbody>
      <tr><td>MV Nordic Spirit</td><td>14 items (hull, machinery, cargo)</td><td>Tech Supt. Singh</td><td>Tech Director</td><td><St cls="st-info">Draft</St></td></tr>
    </tbody></table></div></>,
    'Yard Selection': () => <><ViewBanner name="Dry Dock Planner"/><div className="tbl-w"><table><thead><tr><th>Yard</th><th>Location</th><th>Quote</th><th>Availability</th><th>Rating</th><th>Recommendation</th></tr></thead><tbody>
      <tr><td>Dubai Drydocks</td><td>UAE</td><td>$1.2M</td><td>Oct 2026</td><td>4.5/5</td><td><St cls="st-ok">Preferred</St></td></tr>
      <tr><td>Colombo Dockyard</td><td>Sri Lanka</td><td>$980K</td><td>Nov 2026</td><td>4.1/5</td><td><St cls="st-warn">Alternative</St></td></tr>
    </tbody></table></div></>,
    'Progress Tracker': () => <><ViewBanner name="Dry Dock Planner"/><div className="card"><p style={{color:'var(--txt-m)',textAlign:'center',padding:20}}>No vessels currently in dry dock. Next dry dock: MV Nordic Spirit Q4 2026.</p></div></>,
  },
  'repair-orders': {
    'Active Repairs': () => <><ViewBanner name="Repair Orders"/><div className="tbl-w"><table><thead><tr><th>RO #</th><th>Vessel</th><th>Description</th><th>Vendor</th><th>Cost</th><th>ETA</th><th>Ops Impact</th><th>Status</th></tr></thead><tbody>
      <tr><td>RO-0122</td><td>MV Nordic Spirit</td><td>Aux Blower Overhaul</td><td>ABB Turbocharging</td><td>$48,000</td><td>Jul 05</td><td>Speed -0.5 kts</td><td><St cls="st-info">In Progress</St></td></tr>
      <tr><td>RO-0118</td><td>MV Pacific Dawn</td><td>ME Exh Valve #3</td><td>MAN PrimeServ</td><td>$22,000</td><td>Jun 30</td><td>Minor</td><td><St cls="st-info">In Progress</St></td></tr>
    </tbody></table></div></>,
    'Quotations': () => <><ViewBanner name="Repair Orders"/><div className="tbl-w"><table><thead><tr><th>RFQ #</th><th>Description</th><th>Vendors Quoted</th><th>Best Price</th><th>Status</th></tr></thead><tbody>
      <tr><td>RFQ-0456</td><td>BWTS UV Lamp Assembly</td><td>2 vendors</td><td>$12,000</td><td><St cls="st-warn">Pending Selection</St></td></tr>
    </tbody></table></div></>,
    'Approval': () => <><ViewBanner name="Repair Orders"/><div className="tbl-w"><table><thead><tr><th>RO #</th><th>Vessel</th><th>Amount</th><th>Submitted By</th><th>TD Action</th></tr></thead><tbody>
      <tr><td>RO-0122</td><td>MV Nordic Spirit</td><td>$48,000</td><td>Tech Supt. Singh (L3)</td><td><St cls="st-ok">Approved by TD</St></td></tr>
    </tbody></table></div></>,
    'Completion Reports': () => <><ViewBanner name="Repair Orders"/><div className="tbl-w"><table><thead><tr><th>RO #</th><th>Vessel</th><th>Description</th><th>Completed</th><th>Final Cost</th><th>Warranty</th></tr></thead><tbody>
      <tr><td>RO-0110</td><td>MV Gulf Pioneer</td><td>Cargo Pump #2 Seal</td><td>Jun 15</td><td>$8,400</td><td>6 months</td></tr>
    </tbody></table></div></>,
  },
  'class-surveys': {
    'Survey Schedule': () => <><ViewBanner name="Class & Surveys"/><div className="tbl-w"><table><thead><tr><th>Survey</th><th>Vessel</th><th>Class</th><th>Type</th><th>Window</th><th>Status</th></tr></thead><tbody>
      <tr><td>Annual Survey H&amp;M</td><td>MV Pacific Dawn</td><td>Lloyd's</td><td>Annual</td><td>Apr-Jul 2026</td><td><St cls="st-warn">Due</St></td></tr>
      <tr><td>IOPP Annual</td><td>MV Nordic Spirit</td><td>DNV</td><td>Annual</td><td>Jun-Jul 2026</td><td><St cls="st-warn">Pending</St></td></tr>
      <tr><td>Special Survey</td><td>MV Gulf Pioneer</td><td>DNV</td><td>Special</td><td>Q1 2027</td><td><St cls="st-info">Planned</St></td></tr>
    </tbody></table></div></>,
    'Certificates': () => <><ViewBanner name="Class & Surveys"/><div className="tbl-w"><table><thead><tr><th>Certificate</th><th>Vessel</th><th>Expiry</th><th>Status</th></tr></thead><tbody>
      <tr><td>Safety Management Certificate</td><td>MV Pacific Dawn</td><td>Jun 2029</td><td><St cls="st-ok">Valid</St></td></tr>
      <tr><td>Load Line Certificate</td><td>MV Atlantic Star</td><td>Aug 2028</td><td><St cls="st-ok">Valid</St></td></tr>
      <tr><td>ISSC (Security)</td><td>MV Nordic Spirit</td><td>Apr 2028</td><td><St cls="st-ok">Valid</St></td></tr>
      <tr><td>IOPP Certificate</td><td>MV Gulf Pioneer</td><td>May 2027</td><td><St cls="st-ok">Valid</St></td></tr>
    </tbody></table></div></>,
    'Class Conditions': () => <><ViewBanner name="Class & Surveys"/><div className="tbl-w"><table><thead><tr><th>Condition #</th><th>Vessel</th><th>Description</th><th>Due Date</th><th>Status</th></tr></thead><tbody>
      <tr><td>COC-001</td><td>MV Nordic Spirit</td><td>IOPP renewal — BWTS commissioning</td><td>Jul 20</td><td><St cls="st-warn">Pending</St></td></tr>
    </tbody></table></div></>,
    'Flag State': () => <><ViewBanner name="Class & Surveys"/><div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Flag</th><th>Annual Inspection Due</th><th>Status</th></tr></thead><tbody>
      {VESSELS.map(v=><tr key={v.name}><td>{v.name}</td><td>{v.flag}</td><td>Dec 2026</td><td><St cls="st-ok">Compliant</St></td></tr>)}
    </tbody></table></div></>,
  },
  'purch-req': {
    'My Requisitions': () => <><ViewBanner name="Purchase Requisitions"/><div className="tbl-w"><table><thead><tr><th>PR #</th><th>Vessel</th><th>Description</th><th>Amount</th><th>Status</th></tr></thead><tbody>
      <tr><td>PR-0847</td><td>MV Pacific Dawn</td><td>ME Cylinder Liner (2 pcs)</td><td>$28,500</td><td><St cls="st-warn">Pending TD Approval</St></td></tr>
      <tr><td>PR-0851</td><td>MV Nordic Spirit</td><td>Aux Blower Cartridge</td><td>$48,000</td><td><St cls="st-ok">Approved</St></td></tr>
    </tbody></table></div></>,
    'Pending Approval': () => <><ViewBanner name="Purchase Requisitions"/><div className="tbl-w"><table><thead><tr><th>PR #</th><th>Vessel</th><th>Description</th><th>Amount</th><th>Submitted By</th><th>Awaiting</th></tr></thead><tbody>
      <tr><td>PR-0847</td><td>MV Pacific Dawn</td><td>ME Cylinder Liner</td><td>$28,500</td><td>Tech Supt. Ramirez (L3)</td><td>Tech Director (L1)</td></tr>
      <tr><td>PR-0855</td><td>MV Nordic Spirit</td><td>ME Turbocharger Spares</td><td>$62,000</td><td>Tech Supt. Singh (L3)</td><td>MD (&gt;$50K)</td></tr>
    </tbody></table></div></>,
    'Approved': () => <><ViewBanner name="Purchase Requisitions"/><div className="tbl-w"><table><thead><tr><th>PR #</th><th>Vessel</th><th>Description</th><th>Amount</th><th>Approved Date</th><th>PO Status</th></tr></thead><tbody>
      <tr><td>PR-0840</td><td>MV Atlantic Star</td><td>BWTS UV Lamp Assembly</td><td>$12,000</td><td>Jun 10</td><td><St cls="st-ok">PO Issued</St></td></tr>
      <tr><td>PR-0838</td><td>MV Gulf Pioneer</td><td>Navigation Equipment</td><td>$15,000</td><td>Jun 05</td><td><St cls="st-ok">Delivered</St></td></tr>
    </tbody></table></div></>,
    'Rejected': () => <><ViewBanner name="Purchase Requisitions"/><div className="tbl-w"><table><thead><tr><th>PR #</th><th>Vessel</th><th>Description</th><th>Amount</th><th>Reason</th></tr></thead><tbody>
      <tr><td>PR-0835</td><td>MV Pacific Dawn</td><td>Workshop Air Compressor</td><td>$45,000</td><td>Deferred to dry dock CAPEX</td></tr>
    </tbody></table></div></>,
  },
  'budget-ov': {
    'OPEX': () => <><ViewBanner name="Budget Overview"/><div className="kpi-g"><div className="kpi"><div className="kl">Fleet OPEX Budget</div><div className="kv">$18.2M</div><div className="kc kc-n">FY 2026</div></div><div className="kpi"><div className="kl">OPEX Spent YTD</div><div className="kv">$9.0M</div><div className="kc kc-dn">+5% vs budget</div></div><div className="kpi"><div className="kl">Bunker Spend</div><div className="kv">$4.28M</div></div><div className="kpi"><div className="kl">Remaining Budget</div><div className="kv">$9.2M</div></div></div>
      <div className="tbl-w"><table><thead><tr><th>Vessel</th><th>OPEX Budget</th><th>Spent YTD</th><th>Remaining</th><th>Variance</th></tr></thead><tbody>
        <tr><td>MV Pacific Dawn</td><td>$4.2M</td><td>$2.1M</td><td>$2.1M</td><td style={{color:'var(--ok)'}}>On Budget</td></tr>
        <tr><td>MV Atlantic Star</td><td>$4.4M</td><td>$1.9M</td><td>$2.5M</td><td style={{color:'var(--ok)'}}>-5% (Under)</td></tr>
        <tr><td>MV Nordic Spirit</td><td>$5.8M</td><td>$3.2M</td><td>$2.6M</td><td style={{color:'var(--err)'}}>+12% (Over)</td></tr>
        <tr><td>MV Gulf Pioneer</td><td>$3.8M</td><td>$1.8M</td><td>$2.0M</td><td style={{color:'var(--ok)'}}>On Budget</td></tr>
      </tbody></table></div></>,
    'CAPEX': () => <><ViewBanner name="Budget Overview"/><div className="tbl-w"><table><thead><tr><th>Project</th><th>Vessel</th><th>Budget</th><th>Status</th></tr></thead><tbody>
      <tr><td>Dry Dock MV Nordic Spirit</td><td>MV Nordic Spirit</td><td>$1.2M</td><td><St cls="st-warn">Planned</St></td></tr>
      <tr><td>BWTS Upgrade MV Atlantic Star</td><td>MV Atlantic Star</td><td>$420K</td><td><St cls="st-info">In Progress</St></td></tr>
    </tbody></table></div></>,
    'Actuals vs Budget': () => <><ViewBanner name="Budget Overview"/><ChartPh label="Bar chart — Monthly actual OPEX vs budget (Jan-Jun 2026) by vessel group" h={250}/></>,
    'Variance Analysis': () => <><ViewBanner name="Budget Overview"/><div className="tbl-w"><table><thead><tr><th>Category</th><th>Budget</th><th>Actual</th><th>Variance</th><th>Reason</th></tr></thead><tbody>
      <tr><td>Bunker</td><td>$3.9M</td><td>$4.28M</td><td style={{color:'var(--err)'}}>+$380K</td><td>Bunker price increase +8%</td></tr>
      <tr><td>Port Costs</td><td>$1.8M</td><td>$1.82M</td><td style={{color:'var(--warn)'}}>+$20K</td><td>Rotterdam port fee increase</td></tr>
      <tr><td>Repairs</td><td>$820K</td><td>$900K</td><td style={{color:'var(--warn)'}}>+$80K</td><td>MV Nordic Spirit emergency repair</td></tr>
      <tr><td>Admin/Crew</td><td>$2.4M</td><td>$2.0M</td><td style={{color:'var(--ok)'}}>-$400K</td><td>Crewing efficiency improvement</td></tr>
    </tbody></table></div></>,
  },
  'opex-mgmt': {
    'Running Costs': () => <><ViewBanner name="OPEX Management"/><div className="tbl-w"><table><thead><tr><th>Cost Category</th><th>Vessel</th><th>Jun Actual</th><th>Budget</th><th>YTD</th></tr></thead><tbody>
      <tr><td>Bunker</td><td>Fleet</td><td>$712K</td><td>$650K</td><td>$4.28M</td></tr>
      <tr><td>Port Disbursements</td><td>Fleet</td><td>$303K</td><td>$300K</td><td>$1.82M</td></tr>
      <tr><td>Manning / Crew</td><td>Fleet</td><td>$320K</td><td>$400K</td><td>$2.0M</td></tr>
      <tr><td>Administration</td><td>Fleet</td><td>$45K</td><td>$50K</td><td>$280K</td></tr>
    </tbody></table></div></>,
    'Repair Costs': () => <><ViewBanner name="OPEX Management"/><div className="tbl-w"><table><thead><tr><th>RO #</th><th>Vessel</th><th>Description</th><th>Cost</th><th>Date</th></tr></thead><tbody>
      <tr><td>RO-0122</td><td>MV Nordic Spirit</td><td>Aux Blower Overhaul</td><td>$48,000</td><td>Jun 2026</td></tr>
      <tr><td>RO-0118</td><td>MV Pacific Dawn</td><td>ME Exh Valve</td><td>$22,000</td><td>Jun 2026</td></tr>
    </tbody></table></div></>,
    'Spares Costs': () => <><ViewBanner name="OPEX Management"/><div className="tbl-w"><table><thead><tr><th>Category</th><th>YTD Spend</th><th>Budget</th><th>Variance</th></tr></thead><tbody>
      <tr><td>Main Engine Spares</td><td>$280K</td><td>$300K</td><td style={{color:'var(--ok)'}}>-$20K</td></tr>
      <tr><td>Deck/Hull Spares</td><td>$85K</td><td>$100K</td><td style={{color:'var(--ok)'}}>-$15K</td></tr>
      <tr><td>Safety Equipment</td><td>$42K</td><td>$50K</td><td style={{color:'var(--ok)'}}>-$8K</td></tr>
    </tbody></table></div></>,
    'Lubes': () => <><ViewBanner name="OPEX Management"/><div className="tbl-w"><table><thead><tr><th>Vessel</th><th>ME Cylinder Oil (Ltrs)</th><th>System Oil (Ltrs)</th><th>Cost/Month</th></tr></thead><tbody>
      {VESSELS.map(v=><tr key={v.name}><td>{v.name}</td><td>{(8000+Math.floor(Math.random()*4000)).toLocaleString()}</td><td>{(10000+Math.floor(Math.random()*4000)).toLocaleString()}</td><td>${(12000+Math.floor(Math.random()*5000)).toLocaleString()}</td></tr>)}
    </tbody></table></div></>,
  },
  'tech-docs': {
    'ISM Docs': () => <><ViewBanner name="Technical Documents"/><div className="tbl-w"><table><thead><tr><th>Document</th><th>Reference</th><th>Rev</th><th>Date</th><th>Action</th></tr></thead><tbody>
      <tr><td>Safety Management Manual</td><td>ISM-SM-001</td><td>Rev 8</td><td>Jan 2026</td><td><button className="btn btn-o btn-sm">View</button></td></tr>
      <tr><td>Document of Compliance</td><td>ISM-DOC-001</td><td>—</td><td>Sep 2023</td><td><button className="btn btn-o btn-sm">View</button></td></tr>
      <tr><td>Ship Security Plan</td><td>ISPS-SSP-001</td><td>Rev 5</td><td>Apr 2025</td><td><button className="btn btn-o btn-sm">View</button></td></tr>
    </tbody></table></div></>,
    'SMS Manuals': () => <><ViewBanner name="Technical Documents"/><div className="tbl-w"><table><thead><tr><th>Manual</th><th>Chapter</th><th>Rev</th><th>Action</th></tr></thead><tbody>
      <tr><td>Cargo Operations Procedures</td><td>Ch. 8</td><td>Rev 6</td><td><button className="btn btn-o btn-sm">View</button></td></tr>
      <tr><td>Emergency Response Manual</td><td>Ch. 12</td><td>Rev 4</td><td><button className="btn btn-o btn-sm">View</button></td></tr>
      <tr><td>SOPEP (Oil Pollution)</td><td>Ch. 15</td><td>Rev 5</td><td><button className="btn btn-o btn-sm">View</button></td></tr>
    </tbody></table></div></>,
    'Drawings': () => <><ViewBanner name="Technical Documents"/><div className="tbl-w"><table><thead><tr><th>Drawing</th><th>Vessel</th><th>Type</th><th>Rev</th><th>Action</th></tr></thead><tbody>
      <tr><td>Cargo Tank Plan</td><td>MV Pacific Dawn</td><td>Tank Plan</td><td>Rev C</td><td><button className="btn btn-o btn-sm">View</button></td></tr>
      <tr><td>Cargo Piping Diagram</td><td>MV Nordic Spirit</td><td>P&amp;ID</td><td>Rev B</td><td><button className="btn btn-o btn-sm">View</button></td></tr>
    </tbody></table></div></>,
    'Circulars': () => <><ViewBanner name="Technical Documents"/><div className="tbl-w"><table><thead><tr><th>Circular #</th><th>Subject</th><th>Issued</th><th>Applicable To</th><th>Action</th></tr></thead><tbody>
      <tr><td>TC-2026-014</td><td>Red Sea Transit — Security Procedures Update</td><td>Jun 20</td><td>All Vessels</td><td><button className="btn btn-o btn-sm">View</button></td></tr>
      <tr><td>TC-2026-011</td><td>CII Monitoring — Speed Optimization Q3</td><td>Jun 01</td><td>All Vessels</td><td><button className="btn btn-o btn-sm">View</button></td></tr>
      <tr><td>TC-2026-008</td><td>BWTS Operation — New IMO Guidelines</td><td>May 15</td><td>Tanker Fleet</td><td><button className="btn btn-o btn-sm">View</button></td></tr>
    </tbody></table></div></>,
  },
  'inspections': {
    'PSC': () => <><ViewBanner name="Inspections"/><div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Port</th><th>Date</th><th>Deficiencies</th><th>Detention</th><th>Result</th></tr></thead><tbody>
      <tr><td>MV Pacific Dawn</td><td>Singapore</td><td>Jun 01</td><td>2 minor</td><td>No</td><td><St cls="st-ok">Passed</St></td></tr>
      <tr><td>MV Atlantic Star</td><td>Fujairah</td><td>May 28</td><td>0</td><td>No</td><td><St cls="st-ok">Passed</St></td></tr>
      <tr><td>MV Nordic Spirit</td><td>Ras Tanura</td><td>Jun 12</td><td>3 (1 actionable)</td><td>No</td><td><St cls="st-warn">Minor Deficiencies</St></td></tr>
    </tbody></table></div></>,
    'Flag State': () => <><ViewBanner name="Inspections"/><div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Flag</th><th>Last Inspection</th><th>Next Due</th><th>Status</th></tr></thead><tbody>
      {VESSELS.map(v=><tr key={v.name}><td>{v.name}</td><td>{v.flag}</td><td>Jan 2026</td><td>Dec 2026</td><td><St cls="st-ok">Compliant</St></td></tr>)}
    </tbody></table></div></>,
    'Vetting': () => <><ViewBanner name="Inspections"/><div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Inspector</th><th>Date</th><th>Observations</th><th>Result</th></tr></thead><tbody>
      <tr><td>MV Pacific Dawn</td><td>Shell SIRE</td><td>Mar 2026</td><td>8 observations</td><td><St cls="st-ok">Accepted</St></td></tr>
      <tr><td>MV Nordic Spirit</td><td>BP SIRE</td><td>Apr 2026</td><td>12 observations</td><td><St cls="st-warn">Conditional</St></td></tr>
    </tbody></table></div></>,
    'Internal': () => <><ViewBanner name="Inspections"/><div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Inspector</th><th>Date</th><th>Findings</th><th>Status</th></tr></thead><tbody>
      <tr><td>MV Atlantic Star</td><td>Tech Supt. Ramirez</td><td>May 2026</td><td>4 minor</td><td><St cls="st-ok">Closed</St></td></tr>
      <tr><td>MV Gulf Pioneer</td><td>Tech Supt. Singh</td><td>Jun 2026</td><td>2 minor</td><td><St cls="st-warn">Open</St></td></tr>
    </tbody></table></div></>,
    'Condition Survey': () => <><ViewBanner name="Inspections"/><div className="tbl-w"><table><thead><tr><th>Vessel</th><th>Survey Date</th><th>Overall Rating</th><th>Hull</th><th>Machinery</th><th>Safety</th></tr></thead><tbody>
      <tr><td>MV Pacific Dawn</td><td>Jun 2026</td><td><St cls="st-ok">Good</St></td><td>Good</td><td>Fair</td><td>Good</td></tr>
      <tr><td>MV Atlantic Star</td><td>May 2026</td><td><St cls="st-ok">Good</St></td><td>Good</td><td>Good</td><td>Good</td></tr>
    </tbody></table></div></>,
  },
  'audit-mgmt': {
    'ISM Audits': () => <><ViewBanner name="Audit Management"/><div className="tbl-w"><table><thead><tr><th>Audit #</th><th>Type</th><th>Vessel</th><th>Auditor</th><th>Date</th><th>Findings</th><th>Status</th></tr></thead><tbody>
      <tr><td>ISM-2026-004</td><td>Annual Internal</td><td>MV Pacific Dawn</td><td>DPA</td><td>May 2026</td><td>2 Observations</td><td><St cls="st-ok">Closed</St></td></tr>
      <tr><td>ISM-2026-005</td><td>Intermediate</td><td>MV Nordic Spirit</td><td>DNV</td><td>Jun 2026</td><td>1 NCR, 3 Obs</td><td><St cls="st-warn">Open</St></td></tr>
    </tbody></table></div></>,
    'Findings': () => <><ViewBanner name="Audit Management"/><div className="tbl-w"><table><thead><tr><th>Finding #</th><th>Vessel</th><th>Type</th><th>Description</th><th>Due Date</th><th>Status</th></tr></thead><tbody>
      <tr><td>AUD-F-2026-012</td><td>MV Nordic Spirit</td><td>NCR</td><td>BWTS log not maintained per IMO guidelines</td><td>Jul 20</td><td><St cls="st-warn">Open</St></td></tr>
      <tr><td>AUD-F-2026-010</td><td>MV Pacific Dawn</td><td>Observation</td><td>Drill record format non-compliant</td><td>Jun 30</td><td><St cls="st-info">In Progress</St></td></tr>
    </tbody></table></div></>,
    'CAP': () => <><ViewBanner name="Audit Management"/><div className="tbl-w"><table><thead><tr><th>CAP Ref</th><th>Finding</th><th>Action</th><th>Owner</th><th>Due Date</th><th>Status</th></tr></thead><tbody>
      <tr><td>CAP-2026-012</td><td>BWTS log non-compliance</td><td>Update BWTS log procedure; retrain C/E</td><td>Tech Supt. Singh</td><td>Jul 20</td><td><St cls="st-warn">In Progress</St></td></tr>
    </tbody></table></div></>,
    'Close-Out': () => <><ViewBanner name="Audit Management"/><div className="tbl-w"><table><thead><tr><th>Finding #</th><th>Vessel</th><th>Closed By</th><th>Close Date</th><th>Evidence</th></tr></thead><tbody>
      <tr><td>AUD-F-2026-009</td><td>MV Atlantic Star</td><td>TD + DPA</td><td>Jun 15</td><td>Updated drill records submitted</td></tr>
    </tbody></table></div></>,
  },
  'ncrs': {
    'Open NCRs': () => <><ViewBanner name="Non-Conformities/NCRs"/><div className="tbl-w"><table><thead><tr><th>NCR #</th><th>Vessel</th><th>Type</th><th>Description</th><th>Raised By</th><th>Raised</th><th>Due</th><th>Status</th></tr></thead><tbody>
      <tr><td>NCR-2026-008</td><td>MV Nordic Spirit</td><td>Major</td><td>BWTS log not maintained — MARPOL Annex II non-compliance</td><td>DNV Auditor</td><td>Jun 10</td><td>Jul 20</td><td><St cls="st-err">Open</St></td></tr>
      <tr><td>NCR-2026-007</td><td>MV Pacific Dawn</td><td>Minor</td><td>Drill records format non-compliant with ISM code Chapter 8</td><td>DPA</td><td>May 30</td><td>Jun 30</td><td><St cls="st-warn">In Progress</St></td></tr>
    </tbody></table></div></>,
    'Closed NCRs': () => <><ViewBanner name="Non-Conformities/NCRs"/><div className="tbl-w"><table><thead><tr><th>NCR #</th><th>Vessel</th><th>Description</th><th>Root Cause</th><th>Closed Date</th></tr></thead><tbody>
      <tr><td>NCR-2026-005</td><td>MV Atlantic Star</td><td>Emergency contact list outdated</td><td>Admin oversight</td><td>May 20</td></tr>
      <tr><td>NCR-2026-003</td><td>MV Gulf Pioneer</td><td>SOPEP equipment missing from locker</td><td>Transfer during crew change</td><td>Apr 15</td></tr>
    </tbody></table></div></>,
    'Root Cause': () => <><ViewBanner name="Non-Conformities/NCRs"/><div className="tbl-w"><table><thead><tr><th>NCR #</th><th>Root Cause Category</th><th>Specific Cause</th><th>Analysis By</th></tr></thead><tbody>
      <tr><td>NCR-2026-008</td><td>Human Factors</td><td>C/E not aware of updated BWTS log requirements post-IMO 2024 guidelines</td><td>Tech Supt. Singh + DPA</td></tr>
      <tr><td>NCR-2026-007</td><td>Procedure</td><td>Drill record template not updated after ISM Manual Rev 8</td><td>DPA</td></tr>
    </tbody></table></div></>,
    'Corrective Actions': () => <><ViewBanner name="Non-Conformities/NCRs"/><div className="tbl-w"><table><thead><tr><th>NCR #</th><th>Corrective Action</th><th>Owner</th><th>Target Date</th><th>Status</th></tr></thead><tbody>
      <tr><td>NCR-2026-008</td><td>1. Revise BWTS log procedure 2. Retrain C/E 3. Monthly check by Tech Supt.</td><td>Tech Supt. Singh</td><td>Jul 20</td><td><St cls="st-warn">In Progress</St></td></tr>
      <tr><td>NCR-2026-007</td><td>Update drill record template fleet-wide. Issue circular.</td><td>Tech Officer Park</td><td>Jun 30</td><td><St cls="st-info">Implementing</St></td></tr>
    </tbody></table></div></>,
  },
  'settings': {
    'Notifications': NotificationsTab,
    'Appearance': AppearanceTab,
  },
};

// ────────────────────────────────────────────────
// MAIN COMPONENT
// ────────────────────────────────────────────────
const OpsManagerPortal = () => {
  const { user, logout, setUser, checkAuthStatus } = useAuth();
  const navigate = useNavigate();
  const [moduleIdx, setModuleIdx] = useState(0);
  const [tabIdx, setTabIdx] = useState(0);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [notifOpen, setNotifOpen] = useState(false);
  const [notifications, setNotifications] = useState(OM_NOTIFICATIONS_SEED);
  const [avatarUploading, setAvatarUploading] = useState(false);
  const [bannerUploading, setBannerUploading] = useState(false);
  const notifWrapRef = useRef(null);
  const searchInputRef = useRef(null);

  const displayName = user?.staffName || user?.contactPerson || user?.fullName || user?.email || 'Ops Manager';
  const displayRole = user?.staffDesignation || user?.designation || 'Operations Manager';
  const displayInitials = displayName.split(/\s+/).filter(Boolean).slice(0,2).map(p=>p.charAt(0).toUpperCase()).join('') || 'OM';
  const statusActive = user?.isActive !== false;
  const profileImageUrl = user?.profileImageUrl || '';
  const profileBannerUrl = user?.profileBannerUrl || '';
  const notifUnread = notifications.filter((n) => !n.read).length;

  const handleNavigate = useCallback((idx) => {
    const target = MODULES[idx];
    if (!target || !isNavClickable(target.id)) return;
    setShowProfile(false);
    setSearchOpen(false);
    setNotifOpen(false);
    setModuleIdx(idx);
    setTabIdx(0);
  }, []);

  const openProfile = useCallback(() => {
    setShowProfile(true);
    setSearchOpen(false);
    setNotifOpen(false);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/operation/login', { replace: true });
  };

  const formatDate = (value) => {
    if (!value) return '—';
    try {
      return new Date(value).toLocaleString();
    } catch {
      return '—';
    }
  };

  const validateImageFile = (file) => {
    const allowed = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
    if (!allowed.includes(file.type)) {
      toast.error('Please select a valid image (JPEG, PNG, GIF or WebP)');
      return false;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error('Image must be less than 5MB');
      return false;
    }
    return true;
  };

  const uploadAsset = async (endpoint, fieldName, file, successMessage, setUploading) => {
    if (!file || !validateImageFile(file)) return;
    try {
      setUploading(true);
      const formData = new FormData();
      formData.append(fieldName, file);
      const resp = await api.post(endpoint, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      const data = resp?.data?.data || resp?.data || {};
      if (data.profileImageUrl || data.profileBannerUrl) {
        setUser?.((prev) => ({
          ...(prev || {}),
          ...(data.profileImageUrl ? { profileImageUrl: data.profileImageUrl } : {}),
          ...(data.profileBannerUrl ? { profileBannerUrl: data.profileBannerUrl } : {}),
        }));
      }
      toast.success(successMessage);
      if (typeof checkAuthStatus === 'function') await checkAuthStatus();
    } catch (err) {
      toast.error(err.response?.data?.message || `Failed to upload ${fieldName}`);
    } finally {
      setUploading(false);
    }
  };

  const profileStats = useMemo(() => ([
    { value: '4', label: 'Fleet Vessels', icon: 'fa-solid fa-ship' },
    { value: displayRole, label: 'Account Role', icon: 'fa-solid fa-user-tie' },
    { value: profileImageUrl ? 'Set' : 'Add', label: 'Profile Photo', icon: 'fa-solid fa-camera' },
    { value: statusActive ? 'Active' : 'Inactive', label: 'Account Status', icon: 'fa-solid fa-circle-check' },
  ]), [displayRole, profileImageUrl, statusActive]);

  const profileInfoCards = useMemo(() => ([
    { label: 'Full Name', value: displayName, icon: 'fa-solid fa-user' },
    { label: 'Username / Staff ID', value: user?.loginName || user?.email || '—', icon: 'fa-solid fa-at' },
    { label: 'Email', value: user?.email || 'opsmanager@dexcentral.com', icon: 'fa-solid fa-envelope' },
    { label: 'Phone', value: user?.phoneNumber || user?.phone || 'N/A', icon: 'fa-solid fa-phone' },
    { label: 'Company / Department', value: 'DexCentral / Fleet Operations', icon: 'fa-solid fa-building' },
    { label: 'Designation', value: displayRole, icon: 'fa-solid fa-crown' },
    { label: 'Member Since', value: formatDate(user?.createdAt), icon: 'fa-solid fa-calendar' },
    { label: 'Last Login', value: formatDate(user?.lastLogin), icon: 'fa-solid fa-clock-rotate-left' },
  ]), [displayName, displayRole, user?.createdAt, user?.email, user?.lastLogin, user?.loginName, user?.phone, user?.phoneNumber]);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const modules = MODULES
      .map((m, idx) => ({ ...m, idx }))
      .filter((m) => isNavClickable(m.id))
      .filter((m) => !q || m.name.toLowerCase().includes(q) || m.section.toLowerCase().includes(q) || m.tabs.some((t) => t.toLowerCase().includes(q)));
    const vessels = VESSELS.filter((v) =>
      !q || v.name.toLowerCase().includes(q) || v.type.toLowerCase().includes(q) || v.imo.includes(q) || v.route.toLowerCase().includes(q)
    );
    return { modules, vessels };
  }, [searchQuery]);

  useEffect(() => {
    if (!searchOpen) return undefined;
    const t = setTimeout(() => searchInputRef.current?.focus(), 50);
    const onKey = (e) => { if (e.key === 'Escape') setSearchOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(t);
      document.removeEventListener('keydown', onKey);
    };
  }, [searchOpen]);

  useEffect(() => {
    if (!notifOpen) return undefined;
    const onDoc = (e) => {
      if (notifWrapRef.current?.contains(e.target)) return;
      setNotifOpen(false);
    };
    const onKey = (e) => { if (e.key === 'Escape') setNotifOpen(false); };
    document.addEventListener('mousedown', onDoc);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDoc);
      document.removeEventListener('keydown', onKey);
    };
  }, [notifOpen]);

  /* Custom dropdown list UI — same pattern as Fleet/HR/DPA portals */
  useEffect(() => {
    const createdShells = [];

    const closeAllSelectMenus = () => {
      document.querySelectorAll('.om-portal-select-shell.open').forEach((shell) => {
        shell.classList.remove('open');
      });
    };

    const enhanceSelect = (select) => {
      if (!select || select.multiple || select.dataset.omSelectEnhanced === 'true') return;

      const existingShell = select.nextElementSibling;
      if (existingShell?.classList?.contains('om-portal-select-shell')) {
        existingShell.remove();
      }

      select.dataset.omSelectEnhanced = 'true';
      select.classList.add('native-select-hidden');

      const inFilterBar = !!select.closest('.filter-bar');
      const shell = document.createElement('div');
      shell.className = `om-portal-select-shell ${inFilterBar ? 'compact' : 'field'}`;

      const trigger = document.createElement('button');
      trigger.type = 'button';
      trigger.className = 'om-portal-select-trigger';

      const triggerLabel = document.createElement('span');
      triggerLabel.className = 'om-portal-select-trigger-label';
      triggerLabel.textContent = select.options[select.selectedIndex]?.text || select.options[0]?.text || 'Select';

      const triggerIcon = document.createElement('span');
      triggerIcon.className = 'om-portal-select-trigger-icon';
      triggerIcon.textContent = '▾';

      trigger.appendChild(triggerLabel);
      trigger.appendChild(triggerIcon);
      shell.appendChild(trigger);

      const menu = document.createElement('div');
      menu.className = 'om-portal-select-menu';

      Array.from(select.options).forEach((option) => {
        const optionButton = document.createElement('button');
        optionButton.type = 'button';
        optionButton.className = `om-portal-select-option${option.selected ? ' selected' : ''}`;
        optionButton.textContent = option.text;
        optionButton.disabled = option.disabled;

        optionButton.addEventListener('click', () => {
          select.value = option.value;
          Array.from(select.options).forEach((nativeOption) => {
            nativeOption.selected = nativeOption.value === option.value;
          });
          triggerLabel.textContent = option.text;
          menu.querySelectorAll('.om-portal-select-option').forEach((item) => item.classList.remove('selected'));
          optionButton.classList.add('selected');
          shell.classList.remove('open');
          select.dispatchEvent(new Event('change', { bubbles: true }));
          select.dispatchEvent(new Event('input', { bubbles: true }));
        });

        menu.appendChild(optionButton);
      });

      shell.appendChild(menu);
      trigger.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = shell.classList.contains('open');
        closeAllSelectMenus();
        if (!isOpen) shell.classList.add('open');
      });

      select.insertAdjacentElement('afterend', shell);
      createdShells.push(shell);
    };

    const enhanceAll = () => {
      const scopes = [
        document.querySelector('.om-portal-wrapper'),
        ...document.querySelectorAll('.om-form-modal, .rv-panel'),
      ].filter(Boolean);
      scopes.forEach((root) => {
        root.querySelectorAll('select').forEach(enhanceSelect);
      });
    };

    enhanceAll();

    let enhanceTimer = null;
    const observer = new MutationObserver(() => {
      clearTimeout(enhanceTimer);
      enhanceTimer = setTimeout(enhanceAll, 40);
    });
    observer.observe(document.body, { childList: true, subtree: true });

    const handleDocumentClick = (event) => {
      if (!event.target.closest('.om-portal-select-shell')) closeAllSelectMenus();
    };
    document.addEventListener('mousedown', handleDocumentClick);

    return () => {
      clearTimeout(enhanceTimer);
      observer.disconnect();
      document.removeEventListener('mousedown', handleDocumentClick);
      createdShells.forEach((shell) => shell.remove());
      document.querySelectorAll(
        '.om-portal-wrapper select.native-select-hidden, .om-form-modal select.native-select-hidden, .rv-panel select.native-select-hidden'
      ).forEach((select) => {
        select.classList.remove('native-select-hidden');
        delete select.dataset.omSelectEnhanced;
      });
    };
  }, [moduleIdx, tabIdx]);

  const mod = MODULES[moduleIdx];
  const activeTab = mod.tabs[tabIdx];
  const TabContent = CONTENT_MAP[mod.id]?.[activeTab];

  // Group modules by section for sidebar
  const sections = [];
  let lastSec = null;
  MODULES.forEach((m, i) => {
    if (m.section !== lastSec) {
      sections.push({ section: m.section, items: [] });
      lastSec = m.section;
    }
    sections[sections.length - 1].items.push({ ...m, idx: i });
  });

  const badgeCls = (access) => access === 'FULL' ? 'badge-full' : access === 'LIM' ? 'badge-lim' : 'badge-view';
  const badgeLabel = (access) => access === 'FULL' ? 'FULL' : access === 'LIM' ? 'LTD' : 'VIEW';

  const accessLabel = mod.access === 'FULL'
    ? 'Full Access — Create, Edit, Review, Close / Escalate'
    : mod.access === 'LIM'
    ? 'Limited Access — Notifications & Appearance'
    : 'View Only — Read access for coordination';

  return (
    <div className="om-portal-wrapper portal-shell">
      {/* ── SIDEBAR ── */}
      <nav id="sb" className={sidebarCollapsed ? 'collapsed' : ''}>
        <button
          type="button"
          className="sb-toggle"
          onClick={() => setSidebarCollapsed(p => !p)}
          title={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          aria-expanded={!sidebarCollapsed}
        >
          {sidebarCollapsed ? <ChevronRight size={10} strokeWidth={2.2}/> : <ChevronLeft size={10} strokeWidth={2.2}/>}
        </button>

        <PortalSidebarLogo
          isLightMode={false}
          portalTitle="Ops Manager Portal"
          collapsed={sidebarCollapsed}
        />

        <div className="sb-content">
          {sections.map(sec => (
            <React.Fragment key={sec.section}>
              {!sidebarCollapsed && <div className="sbl">{sec.section}</div>}
              {sec.items.map(item => {
                const navLocked = !isNavClickable(item.id);
                return (
                <div
                  key={item.idx}
                  className={`ni${navLocked ? ' ni-locked' : ''}${!navLocked && item.idx === moduleIdx ? ' active' : ''}`}
                  onClick={navLocked ? undefined : () => handleNavigate(item.idx)}
                  aria-disabled={navLocked || undefined}
                  title={
                    navLocked
                      ? `${item.name} (preview only — not clickable)`
                      : (sidebarCollapsed ? item.name : '')
                  }
                >
                  <span className="ni-icon">{item.icon}</span>
                  <span className="ni-label">{item.name}</span>
                  {!sidebarCollapsed && (
                    <span className={`ni-badge ${badgeCls(item.access)}`}>{badgeLabel(item.access)}</span>
                  )}
                </div>
                );
              })}
            </React.Fragment>
          ))}
        </div>

        <div className="user-block">
          <button className="user-profile-trigger" type="button" title="Open profile" onClick={openProfile}>
            <div className="user-ava">
              {profileImageUrl
                ? <img src={profileImageUrl} alt="" style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }} />
                : displayInitials}
            </div>
            {!sidebarCollapsed && (
              <div className="user-info">
                <div className="un">{displayName}</div>
                <div className="ur">⚙ {displayRole}</div>
              </div>
            )}
          </button>
          <PortalLogoutButton onClick={handleLogout} />
        </div>
      </nav>

      {/* ── MAIN ── */}
      <div id="main">
        {/* Topbar */}
        <div id="topbar">
          <div id="pg-title">
            <Anchor size={16} style={{color:'var(--brand-light)'}}/>
            <span>DexCentral — Operations Manager Portal</span>
          </div>
          <span className="topbar-badge">OPERATIONS MANAGER</span>

          <button
            type="button"
            className={`topbar-ic${searchOpen ? ' active' : ''}`}
            title="Search"
            aria-label="Search"
            onClick={() => { setNotifOpen(false); setSearchOpen(true); }}
          >
            <Search size={15}/>
          </button>

          <div className="om-notif-wrap" ref={notifWrapRef}>
            <button
              type="button"
              className={`topbar-ic${notifOpen ? ' active' : ''}`}
              title="Notifications"
              aria-label="Notifications"
              aria-expanded={notifOpen}
              onClick={() => { setSearchOpen(false); setNotifOpen((p) => !p); }}
            >
              <Bell size={15}/>
              {notifUnread > 0 && (
                <span className="om-notif-badge">{notifUnread > 99 ? '99+' : notifUnread}</span>
              )}
            </button>
            {notifOpen && (
              <div className="om-notif-panel" role="dialog" aria-label="Notifications">
                <div className="om-notif-panel__head">
                  <div className="om-notif-panel__head-title">
                    <Bell size={14} />
                    <span>Notifications</span>
                    {notifUnread > 0 && <span className="om-notif-panel__count">{notifUnread} new</span>}
                  </div>
                  <button type="button" className="om-notif-panel__close" aria-label="Close" onClick={() => setNotifOpen(false)}>×</button>
                </div>
                <div className="om-notif-panel__body">
                  {notifications.map((n) => (
                    <button
                      key={n.id}
                      type="button"
                      className={`om-notif-item om-notif-item--${n.tone}${n.read ? ' is-read' : ''}`}
                      onClick={() => setNotifications((prev) => prev.map((x) => x.id === n.id ? { ...x, read: true } : x))}
                    >
                      <span className={`om-notif-item__dot om-notif-item__dot--${n.tone}`} />
                      <span className="om-notif-item__text">
                        <span className="om-notif-item__title">{n.title}</span>
                        <span className="om-notif-item__desc">{n.desc}</span>
                        <span className="om-notif-item__time">{n.time}</span>
                      </span>
                    </button>
                  ))}
                </div>
                <div className="om-notif-panel__foot">
                  <button
                    type="button"
                    className="om-notif-panel__btn om-notif-panel__btn--secondary"
                    onClick={() => setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))}
                  >
                    Mark all read
                  </button>
                  <button
                    type="button"
                    className="om-notif-panel__btn om-notif-panel__btn--primary"
                    onClick={() => {
                      setNotifOpen(false);
                      const settingsIdx = MODULES.findIndex((m) => m.id === 'settings');
                      if (settingsIdx >= 0) handleNavigate(settingsIdx);
                    }}
                  >
                    Preferences
                  </button>
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            className="topbar-avatar"
            title="Open profile"
            aria-label="Open profile"
            onClick={openProfile}
          >
            {profileImageUrl
              ? <img src={profileImageUrl} alt="" style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }} />
              : displayInitials}
          </button>
        </div>

        {/* Content */}
        <div id="content">
          {showProfile ? (
            <div className="om-profile-view">
              <div className="bc">
                <a onClick={() => handleNavigate(0)}>Operations Manager</a>
                <span>›</span>
                My Profile
              </div>
              <UnifiedProfileCard
                displayName={displayName}
                roleLabel={displayRole}
                subtitle="Manage your account details and profile settings"
                statusActive={statusActive}
                profileImageUrl={profileImageUrl}
                profileBannerUrl={profileBannerUrl}
                stats={profileStats}
                infoCards={profileInfoCards}
                avatarUploading={avatarUploading}
                bannerUploading={bannerUploading}
                onAvatarFileSelect={(file) => uploadAsset('/client/profile/avatar', 'avatar', file, 'Profile image updated', setAvatarUploading)}
                onBannerFileSelect={(file) => uploadAsset('/client/profile/banner', 'banner', file, 'Profile banner updated', setBannerUploading)}
                onPredefinedBannerSelect={async (bannerUrl) => {
                  try {
                    setBannerUploading(true);
                    await api.post('/client/profile/banner-predefined', { bannerUrl });
                    setUser?.((prev) => ({ ...(prev || {}), profileBannerUrl: bannerUrl }));
                    toast.success('Profile banner updated');
                    if (typeof checkAuthStatus === 'function') await checkAuthStatus();
                  } catch (err) {
                    toast.error(err.response?.data?.message || 'Failed to update banner');
                  } finally {
                    setBannerUploading(false);
                  }
                }}
                secondaryActionLabel="Back to Portal"
                onSecondaryAction={() => handleNavigate(0)}
              />
            </div>
          ) : (
            <>
              {/* Breadcrumb */}
              <div className="bc">
                <a onClick={() => handleNavigate(0)}>Operations Manager</a>
                <span>›</span>
                {mod.name}
              </div>

              {/* Page header */}
              <div className="ph">
                <div>
                  <h1>{mod.name}</h1>
                  <p>{accessLabel}</p>
                </div>
              </div>

              {/* Tabs */}
              <div className="tabs">
                {mod.tabs.map((t, i) => (
                  <button
                    key={t}
                    className={`tab ${i === tabIdx ? 'active' : ''}`}
                    onClick={() => setTabIdx(i)}
                  >
                    {t}
                  </button>
                ))}
              </div>

              {/* Tab content */}
              <div>
                {TabContent ? <TabContent /> : (
                  <div className="card"><p style={{color:'var(--txt-m)',textAlign:'center',padding:20}}>Content coming soon: {activeTab}</p></div>
                )}
              </div>
            </>
          )}
        </div>
      </div>

      {searchOpen && createPortal(
        <div className="om-search-overlay" role="presentation" onClick={() => setSearchOpen(false)}>
          <div
            className="om-search-modal"
            role="dialog"
            aria-modal="true"
            aria-label="Search portal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="om-search-modal__head">
              <Search size={18} className="om-search-modal__icon" />
              <input
                ref={searchInputRef}
                type="search"
                placeholder="Search modules, vessels, tabs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search modules and vessels"
              />
              <button type="button" className="om-search-modal__close" aria-label="Close search" onClick={() => setSearchOpen(false)}>
                <X size={16} />
              </button>
            </div>
            <div className="om-search-modal__body">
              <div className="om-search-group">
                <div className="om-search-group__label">Modules</div>
                {searchResults.modules.length === 0 ? (
                  <div className="om-search-empty">No modules match</div>
                ) : searchResults.modules.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    className="om-search-item"
                    onClick={() => { setSearchQuery(''); handleNavigate(m.idx); }}
                  >
                    <span className="om-search-item__icon">{m.icon}</span>
                    <span className="om-search-item__text">
                      <span className="om-search-item__title">{m.name}</span>
                      <span className="om-search-item__meta">{m.section} · {m.access}</span>
                    </span>
                  </button>
                ))}
              </div>
              <div className="om-search-group">
                <div className="om-search-group__label">Vessels</div>
                {searchResults.vessels.length === 0 ? (
                  <div className="om-search-empty">No vessels match</div>
                ) : searchResults.vessels.map((v) => (
                  <button
                    key={v.imo}
                    type="button"
                    className="om-search-item"
                    onClick={() => {
                      setSearchQuery('');
                      setSearchOpen(false);
                      const vslIdx = MODULES.findIndex((m) => m.id === 'vsl-part');
                      if (vslIdx >= 0) handleNavigate(vslIdx);
                    }}
                  >
                    <span className="om-search-item__icon"><Ship size={14} /></span>
                    <span className="om-search-item__text">
                      <span className="om-search-item__title">{v.name}</span>
                      <span className="om-search-item__meta">{v.type} · IMO {v.imo} · {v.route}</span>
                    </span>
                  </button>
                ))}
              </div>
            </div>
            <div className="om-search-modal__foot">Press Esc to close · Enter a name or IMO to filter</div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
};

export default OpsManagerPortal;
