import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getStaffValue } from '../../utils/authStorage';
import toast from 'react-hot-toast';
import {
  ArrowLeft,
  Bell,
  Calendar,
  Camera,
  ChevronDown,
  ClipboardCheck,
  Cog,
  Eye,
  Filter,
  Layers,
  LayoutGrid,
  MessageSquare,
  Network,
  Package,
  PanelLeftOpen,
  Plus,
  RefreshCw,
  ScrollText,
  Search,
  Ship,
  Users,
  Wrench,
  X,
  Zap
} from 'lucide-react';
import { api } from '../../utils/api';
import { useAuth } from '../../contexts/AuthContext';
import {
  SFI,
  SFI_VT,
  SEC_FORMS,
  SUBGROUP_FORMS,
  SEC_NAMES,
  LVL_NAMES
} from '../../data/vesselPmsEquipmentData';
import './VesselEquipmentPMS.css';
import PmsWorkOrderModal from '../../components/pms/PmsWorkOrderModal';
import { getPmsWoDefaults, intervalLabelFromEq } from '../../components/pms/pmsWoTaskDefaults';

/**
 * `false` = top bar, breadcrumb, and the whole two-column layout (search, filters, tree, detail) are inert.
 * Set to `true` for normal use; use together with `VESSEL_PMS_TREE_AREA_INTERACTIVE` to lock only the tree.
 */
const VESSEL_PMS_INTERACTIONS_ENABLED = true;

/**
 * `false` = the equipment list/tree below “Vessel Type” does not respond (no expand/collapse, no row clicks);
 * the right-hand detail “page” cannot be opened by choosing 201, 202, HULL, etc.
 * Set to `true` when you want tree selection and detail panel again.
 */
const VESSEL_PMS_TREE_AREA_INTERACTIVE = true;
/** `false` = Run Check, Log, alerts, Refresh, Add Equipment are inert (no clicks). */
const TOPBAR_ACTIONS_ENABLED = true;
/** In equipment tree order (depth-first), this row and all rows below it are not selectable. Leave empty for full tree access. */
const EQUIPMENT_TREE_LOCK_FROM_CODE = '';
const LEFT_SEARCH_AND_SECTION_FILTER_ENABLED = true;

const STATUS_PRIORITY = { over: 'Critical', urgent: 'High', due: 'Medium', good: 'Low', none: 'Low' };
const STATUS_DOT = {
  over: 'critical',
  urgent: 'urgent',
  due: 'warning',
  good: 'info',
  none: 'info',
  critical: 'critical',
  compliance: 'warning',
  prediction: 'prediction',
  expired: 'expired'
};
const AUTO_ALERT_CATEGORIES = ['all', 'critical', 'prediction', 'compliance'];
const CERT_COMPLIANCE_FIELDS = [
  'policy_expiry_date',
  'expiry_date',
  'next_audit_date',
  'next_inspection_date',
  'calibration_due_date',
  'certificate_expiry'
];
const OPEN_WO_STATUS_SET = new Set(['Open', 'Approved', 'In Progress', 'Evidence Required', 'Overdue']);
const VESSEL_SPEC_DEFAULTS = {
  '35T': {
    spec: 'OCIMF / MARPOL Annex I tanker cargo standard',
    capacity: 'Typical design basis per approved Cargo Handling Manual',
    compliance: 'Class + Flag statutory compliance (IGS/COW as applicable)'
  },
  '35L': {
    spec: 'IGC Code compliant LNG containment and cargo handling',
    capacity: 'Typical LNG service basis per approved loading manual',
    compliance: 'Class + Flag + IGC Code compliance'
  },
  '35P': {
    spec: 'IGC Code compliant LPG cargo containment and handling',
    capacity: 'Typical LPG service basis per approved cargo manual',
    compliance: 'Class + Flag + IGC Code compliance'
  },
  '35C': {
    spec: 'IBC Code compliant chemical tanker cargo arrangement',
    capacity: 'Per approved cargo compatibility and pump arrangement',
    compliance: 'Class + Flag + IBC Code compliance'
  },
  '31B': {
    spec: 'Bulk carrier hatch and cargo gear standard arrangement',
    capacity: 'Per approved loading manual and hold limits',
    compliance: 'Class + Load Line + Cargo Securing compliance'
  },
  '31CV': {
    spec: 'Container vessel lashing and stowage arrangement',
    capacity: 'Per approved bay plan and stack load limits',
    compliance: 'Class + CSC + Cargo Securing Manual compliance'
  },
  '38R': {
    spec: 'Ro-Ro ramp and vehicle deck arrangement standard',
    capacity: 'Per approved lane meter and ramp SWL data',
    compliance: 'Class + SOLAS Ro-Ro safety compliance'
  },
  '59P': {
    spec: 'Passenger safety and accommodation systems standard',
    capacity: 'Per approved passenger capacity and zoning plan',
    compliance: 'Class + SOLAS passenger ship compliance'
  },
  '48O': {
    spec: 'Offshore vessel DP and deck handling arrangement',
    capacity: 'Per approved deck load and DP capability statement',
    compliance: 'Class + DP notation + Flag compliance'
  },
  '48D': {
    spec: 'Dredger suction/cutter system standard arrangement',
    capacity: 'Per approved dredging production design basis',
    compliance: 'Class + Flag + applicable dredging regulations'
  },
  '47N': {
    spec: 'Naval mission equipment arrangement per owner spec',
    capacity: 'Per platform mission profile and operating doctrine',
    compliance: 'Authority acceptance and class (if applicable)'
  },
  '46F': {
    spec: 'Fishing gear and processing line standard arrangement',
    capacity: 'Per approved catch handling and freezing throughput',
    compliance: 'Class + Flag + food safety compliance'
  }
};

const DEFAULT_SUB_COMPONENT_TEMPLATES = [
  '↳ Technical specification reference',
  '↳ Capacity / rating',
  '↳ Compliance / certificate reference'
];

function withAutoSubComponents(list) {
  if (!Array.isArray(list) || !list.length) return [];
  const result = [...list];
  const hasChild = new Set(list.map((entry) => entry?.p).filter(Boolean));
  list.forEach((entry) => {
    if (!entry || entry.l !== 4 || !entry.c) return;
    if (hasChild.has(entry.c)) return;
    DEFAULT_SUB_COMPONENT_TEMPLATES.forEach((label, idx) => {
      result.push({
        c: `${entry.c}.${idx + 1}`,
        l: 5,
        n: label,
        p: entry.c,
        vt: entry.vt || ''
      });
    });
  });
  return result;
}

function fieldKey(label) {
  return label.toLowerCase().replace(/[^a-z0-9]/g, '_');
}

function getForm(item) {
  if (!item) return null;
  const c = item.c;
  const root = c.includes('.') ? c.split('.')[0] : c;
  if (SUBGROUP_FORMS[root]) return SUBGROUP_FORMS[root];
  const sg = c.length >= 3 ? c.substring(0, 3) : c;
  if (SUBGROUP_FORMS[sg]) return SUBGROUP_FORMS[sg];
  if (SUBGROUP_FORMS[c]) return SUBGROUP_FORMS[c];
  const major = c.length >= 2 ? c.substring(0, 2) : c;
  if (SEC_FORMS[major]) return SEC_FORMS[major];
  if (SEC_FORMS[c[0]]) return SEC_FORMS[c[0]];
  return null;
}

function calcStatus(d) {
  if (!d) return 'none';
  if (!d.lastService && !d.runningHours) return 'none';
  if (d.intervalType === 'days' && d.intervalVal && d.lastService) {
    const n = new Date(d.lastService);
    n.setDate(n.getDate() + parseInt(d.intervalVal, 10));
    const diff = Math.round((n - new Date()) / 86400000);
    if (diff < 0) return 'over';
    if (diff <= 7) return 'urgent';
    if (diff <= 30) return 'due';
    return 'good';
  }
  if ((d.intervalType === 'hours' || d.intervalType === 'both') && d.intervalVal && d.lastSvcHrs && d.runningHours) {
    const rem = parseInt(d.lastSvcHrs, 10) + parseInt(d.intervalVal, 10) - parseInt(d.runningHours, 10);
    if (rem < 0) return 'over';
    if (rem <= 50) return 'urgent';
    if (rem <= 100) return 'due';
    return 'good';
  }
  return d.runningHours || d.lastService ? 'good' : 'none';
}

function getParChain(code, all) {
  const chain = [];
  let cur = code;
  for (let i = 0; i < 5; i++) {
    const it = all.find((x) => x.c === cur);
    if (!it || !it.p) break;
    const par = all.find((x) => x.c === it.p);
    if (par) {
      chain.unshift(par.n);
      cur = par.c;
    } else break;
  }
  return chain;
}

function buildServiceAlertMsg(name, d) {
  if (d.status === 'over') {
    if (d.intervalType === 'days' && d.lastService && d.intervalVal) {
      const due = new Date(d.lastService);
      due.setDate(due.getDate() + parseInt(d.intervalVal, 10));
      const days = Math.abs(Math.round((new Date() - due) / 86400000));
      return `${name} service overdue by ${days} day${days !== 1 ? 's' : ''}`;
    }
    if (d.runningHours && d.lastSvcHrs && d.intervalVal) {
      const over = parseInt(d.runningHours, 10) - (parseInt(d.lastSvcHrs, 10) + parseInt(d.intervalVal, 10));
      return `${name} overdue by ${over.toLocaleString()} running hours`;
    }
    return `${name} service is overdue`;
  }
  if (d.status === 'urgent') return `${name} service due very soon — action required`;
  if (d.status === 'due') return `${name} service due soon — schedule maintenance`;
  return `${name} — review required`;
}

function nowTimestamp() {
  return Date.now() + Math.random();
}

function createAutomationLogEntry({ now, todayStr, sfi, name, action, result = 'success', eventType = 'automation' }) {
  return {
    id: nowTimestamp(),
    time: now.toLocaleTimeString(),
    date: todayStr,
    sfi,
    name,
    action,
    result,
    eventType
  };
}

function createSmartAlert({
  type,
  category,
  todayStr,
  sfi,
  name,
  msg,
  sub = '',
  severity = type,
  source = 'automation'
}) {
  return {
    id: nowTimestamp(),
    type,
    category,
    severity,
    source,
    sfi,
    name,
    msg,
    sub,
    time: todayStr,
    read: false
  };
}

function buildCertSeverity(daysRemaining) {
  if (daysRemaining < 0) return 'critical';
  if (daysRemaining <= 14) return 'critical';
  if (daysRemaining <= 30) return 'urgent';
  if (daysRemaining <= 60) return 'warning';
  return 'info';
}

function isPlannerOnlyWorkOrder(wo) {
  return !!(wo && wo.pmsMetadata && wo.pmsMetadata.plannerOnly === true);
}

function hasOpenWorkOrder(localWorkOrders = [], apiWorkOrders = [], sfiCode = '') {
  const localOpen = localWorkOrders.some((w) => OPEN_WO_STATUS_SET.has(w.status));
  if (localOpen) return true;
  return (apiWorkOrders || []).some(
    (wo) =>
      !isPlannerOnlyWorkOrder(wo) &&
      String(wo.pmsSfiCode || '') === String(sfiCode) &&
      OPEN_WO_STATUS_SET.has(wo.status)
  );
}

function normalizeDateLike(value) {
  if (!value || typeof value !== 'string') return value;
  const raw = value.trim();
  if (!raw) return raw;
  // Support manual test entry in DD-MM-YYYY / DD/MM/YYYY format.
  const dmY = raw.match(/^(\d{2})[-/](\d{2})[-/](\d{4})$/);
  if (dmY) {
    const [, dd, mm, yyyy] = dmY;
    return `${yyyy}-${mm}-${dd}`;
  }
  return raw;
}

function normalizeEquipmentEntry(entry) {
  if (!entry || typeof entry !== 'object' || Array.isArray(entry)) return {};
  const next = { ...entry };
  const itRaw = (next.intervalType || next.serviceIntervalType || 'days').toString().toLowerCase().trim();
  if (['day', 'days'].includes(itRaw)) next.intervalType = 'days';
  else if (['hour', 'hours', 'hr', 'hrs'].includes(itRaw)) next.intervalType = 'hours';
  else next.intervalType = itRaw;
  next.intervalVal = String(next.intervalVal ?? next.serviceIntervalValue ?? '')
    .replace(/[^\d.-]/g, '')
    .trim();
  next.lastService = normalizeDateLike(next.lastService || next.lastServiceDate || '');
  if (next.installDate) next.installDate = normalizeDateLike(next.installDate);
  if (Array.isArray(next.serviceHistory)) {
    next.serviceHistory = next.serviceHistory.map((s) => ({
      ...s,
      date: normalizeDateLike(s?.date || '')
    }));
    // Fallback for mixed legacy states: derive missing service fields from latest history row.
    if (!next.lastService && next.serviceHistory[0]?.date) {
      next.lastService = next.serviceHistory[0].date;
    }
    if ((next.lastSvcHrs == null || next.lastSvcHrs === '') && next.serviceHistory[0]?.hrs != null) {
      next.lastSvcHrs = String(next.serviceHistory[0].hrs);
    }
  }
  if (next.extraFields && typeof next.extraFields === 'object') {
    const ef = { ...next.extraFields };
    CERT_COMPLIANCE_FIELDS.forEach((k) => {
      if (ef[k]) ef[k] = normalizeDateLike(ef[k]);
    });
    next.extraFields = ef;
  }
  next.status = calcStatus(next);
  return next;
}

function normalizeEquipmentState(stateObj) {
  if (!stateObj || typeof stateObj !== 'object' || Array.isArray(stateObj)) return {};
  return Object.keys(stateObj).reduce((acc, code) => {
    acc[code] = normalizeEquipmentEntry(stateObj[code]);
    return acc;
  }, {});
}

function buildInitialEqData() {
  const eq = {};
  const assign = (code, o) => {
    eq[code] = { ...(eq[code] || {}), ...o };
  };
  assign('601', {
    runningHours: 15400,
    intervalType: 'hours',
    intervalVal: '500',
    lastService: '2026-01-10',
    lastSvcHrs: '14800',
    serviceHistory: [
      { date: '2026-01-10', hrs: 14800, type: 'Routine Inspection', by: 'Ch. Engineer', notes: 'Vibration slightly elevated on no.3 cylinder' },
      { date: '2025-10-05', hrs: 14300, type: 'Scheduled Maintenance', by: 'Ch. Engineer', notes: 'Normal — vibration observed on no.3 cylinder' },
      { date: '2025-07-01', hrs: 13800, type: 'Repair', by: 'Superintendent', notes: 'Fuel injector replaced' },
      { date: '2025-03-15', hrs: 13200, type: 'Repair', by: 'Ch. Engineer', notes: 'Fuel injector worn — replaced' }
    ]
  });
  assign('641', {
    runningHours: 15400,
    intervalType: 'days',
    intervalVal: '90',
    lastService: '2025-12-25',
    lastSvcHrs: '14200',
    serviceHistory: [{ date: '2025-12-25', hrs: 14200, type: 'Routine Inspection', by: '2nd Engineer', notes: 'Normal' }]
  });
  assign('511', {
    runningHours: 5200,
    intervalType: 'days',
    intervalVal: '90',
    lastService: '2025-12-20',
    lastSvcHrs: '5100',
    extraFields: { certificate_expiry: '2026-04-10' }
  });
  assign('512', {
    runningHours: 0,
    intervalType: 'days',
    intervalVal: '365',
    lastService: '2025-03-22',
    extraFields: { expiry_date: '2026-04-05' }
  });
  const allTreeItems = [...SFI, ...SFI_VT];
  allTreeItems.forEach((it) => {
    if (!it || it.l !== 5 || !it.c || !it.vt) return;
    const parts = it.c.split('.');
    const major = parts[0];
    const leaf = parts[parts.length - 1];
    const defaults = VESSEL_SPEC_DEFAULTS[major];
    if (!defaults) return;
    const existing = eq[it.c] || {};
    const nextExtra = { ...(existing.extraFields || {}) };
    if (leaf === '1') nextExtra.technical_specification_reference = defaults.spec;
    if (leaf === '2') nextExtra.capacity_rating = defaults.capacity;
    if (leaf === '3') nextExtra.compliance_certificate_reference = defaults.compliance;
    eq[it.c] = {
      ...existing,
      extraFields: nextExtra
    };
  });
  Object.keys(eq).forEach((c) => {
    if (eq[c]) eq[c].status = calcStatus(eq[c]);
  });
  return eq;
}

function computeDefaultExpanded(filtered) {
  const s = new Set();
  const byCode = Object.fromEntries(filtered.map((i) => [i.c, i]));
  const roots = filtered.filter((i) => !i.p || !byCode[i.p]);
  const walk = (nodes, depth) => {
    nodes.forEach((item) => {
      const kids = filtered.filter((i) => i.p === item.c);
      if (kids.length && depth < 2) {
        s.add(item.c);
        walk(kids, depth + 1);
      }
    });
  };
  walk(roots, 0);
  return s;
}

function SectionFormCard({ form, ed }) {
  if (!form) return null;
  const colorMap = {
    purple: { bg: 'var(--purple-bg)', tc: 'var(--purple)' },
    blue: { bg: 'var(--blue-bg)', tc: 'var(--blue)' },
    teal: { bg: 'var(--teal-bg)', tc: 'var(--teal)' },
    amber: { bg: 'var(--amber-bg)', tc: 'var(--amber)' },
    green: { bg: 'var(--green-bg)', tc: 'var(--green)' },
    red: { bg: 'var(--red-bg)', tc: 'var(--red)' },
    orange: { bg: 'var(--orange-bg)', tc: 'var(--orange)' }
  };
  const { bg, tc } = colorMap[form.color] || colorMap.teal;
  const fields = form.fields || [];
  const rows = [];
  for (let i = 0; i < fields.length; i += 2) {
    rows.push([fields[i], fields[i + 1]]);
  }
  return (
    <div className="card">
      <div className="card-hdr" style={{ background: bg }}>
        <div className="card-title" style={{ color: tc }}>
          {form.icon} {form.title}
        </div>
      </div>
      <div className="card-body">
        {rows.map(([f, f2], idx) => (
          <div key={idx} className="fg2" style={{ marginBottom: 10 }}>
            {f && (
              <div className="fi">
                <div className="fi-lbl">
                  {f.l}
                  {f.r ? <span style={{ color: 'var(--red)' }}> ★</span> : null}
                </div>
                <div className="fi-val">{(ed?.extraFields && ed.extraFields[fieldKey(f.l)]) || '—'}</div>
              </div>
            )}
            {f2 ? (
              <div className="fi">
                <div className="fi-lbl">
                  {f2.l}
                  {f2.r ? <span style={{ color: 'var(--red)' }}> ★</span> : null}
                </div>
                <div className="fi-val">{(ed?.extraFields && ed.extraFields[fieldKey(f2.l)]) || '—'}</div>
              </div>
            ) : (
              <div />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

const formPanelClass = {
  purple: 'purple',
  blue: 'blue',
  teal: 'teal',
  amber: 'amber',
  green: 'green',
  red: 'red',
  orange: 'amber'
};

function ModalSectionFields({ form, extraFields, setExtraFields }) {
  if (!form) return null;
  const cls = formPanelClass[form.color] || 'teal';
  const fields = form.fields || [];
  const rows = [];
  for (let i = 0; i < fields.length; i += 2) {
    rows.push([fields[i], fields[i + 1]]);
  }
  const setField = (key, v) => {
    setExtraFields((prev) => ({ ...prev, [key]: v }));
  };
  return (
    <div className={`form-panel ${cls}`}>
      <div className="form-panel-title">
        {form.icon} {form.title}
      </div>
      {rows.map(([f, f2], idx) => (
        <div key={idx} className="frow" style={{ marginBottom: 10 }}>
          {f && (
            <div className="fg" style={{ marginBottom: 0 }}>
              <div className="fl">
                {f.l}
                {f.r ? <span className="req">★</span> : null}
              </div>
              {f.t === 'select' ? (
                <select
                  className="fi-sel"
                  value={extraFields[fieldKey(f.l)] || ''}
                  onChange={(e) => setField(fieldKey(f.l), e.target.value)}
                >
                  {(f.opts || []).map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              ) : (
                <input
                  className="fi-inp"
                  type={f.t === 'date' ? 'date' : f.t === 'number' ? 'number' : 'text'}
                  placeholder={f.p || ''}
                  value={extraFields[fieldKey(f.l)] || ''}
                  onChange={(e) => setField(fieldKey(f.l), e.target.value)}
                  min={f.t === 'number' ? 0 : undefined}
                />
              )}
            </div>
          )}
          {f2 ? (
            <div className="fg" style={{ marginBottom: 0 }}>
              <div className="fl">
                {f2.l}
                {f2.r ? <span className="req">★</span> : null}
              </div>
              {f2.t === 'select' ? (
                <select
                  className="fi-sel"
                  value={extraFields[fieldKey(f2.l)] || ''}
                  onChange={(e) => setField(fieldKey(f2.l), e.target.value)}
                >
                  {(f2.opts || []).map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              ) : (
                <input
                  className="fi-inp"
                  type={f2.t === 'date' ? 'date' : f2.t === 'number' ? 'number' : 'text'}
                  placeholder={f2.p || ''}
                  value={extraFields[fieldKey(f2.l)] || ''}
                  onChange={(e) => setField(fieldKey(f2.l), e.target.value)}
                  min={f2.t === 'number' ? 0 : undefined}
                />
              )}
            </div>
          ) : (
            <div />
          )}
        </div>
      ))}
    </div>
  );
}

function TreeRows({
  item,
  all,
  depth,
  selectedCode,
  onSelect,
  eqData,
  expandedCodes,
  toggleExpanded,
  searchMode,
  clickableCodes
}) {
  const ed = eqData[item.c] || {};
  const st = ed.status || 'none';
  const isVT = item.vt && item.vt !== '';
  const kids = all.filter((i) => i.p === item.c);
  const hasKids = kids.length > 0;
  const isOpen = searchMode ? true : expandedCodes.has(item.c);
  const sc = item.c[0];
  const rowTint =
    item.l <= 2 && ['1', '2', '6', '7', '8'].includes(sc) ? ` s${sc}-row` : '';
  const isClickable = clickableCodes.has(item.c);

  return (
    <div className="tree-node">
      <div
        role={isClickable ? 'button' : 'presentation'}
        tabIndex={isClickable ? 0 : -1}
        title={item.n}
        className={`tree-row${rowTint}${selectedCode === item.c ? ' sel' : ''}${isClickable ? '' : ' tree-row--locked'}`}
        onClick={() => {
          if (isClickable) onSelect(item);
        }}
        onKeyDown={(e) => {
          if (isClickable && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault();
            onSelect(item);
          }
        }}
        aria-disabled={!isClickable}
      >
        <div style={{ width: depth * 10 + 2, flexShrink: 0 }} />
        <div
          className={`tree-toggle${hasKids ? '' : ' leaf'}${isOpen && hasKids ? ' open' : ''}`}
          onClick={(e) => {
            e.stopPropagation();
            if (hasKids) toggleExpanded(item.c);
            if (isClickable) onSelect(item);
          }}
        >
          ▶
        </div>
        <div className={`sdot ${st}`} />
        <div className={`tree-lbl lvl${item.l}`}>
          <div className="tree-lbl-meta">
            <span className="tc">{item.c}</span>
            {isVT ? (
              <span className="vt-badge">{item.vt.split(/[\s/]/)[0]}</span>
            ) : null}
          </div>
          <span className="tn">{item.n}</span>
        </div>
      </div>
      {hasKids && isOpen ? (
        <div className="tree-children open">
          {kids.map((k) => (
            <TreeRows
              key={k.c}
              item={k}
              all={all}
              depth={depth + 1}
              selectedCode={selectedCode}
              onSelect={onSelect}
              eqData={eqData}
              expandedCodes={expandedCodes}
              toggleExpanded={toggleExpanded}
              searchMode={searchMode}
              clickableCodes={clickableCodes}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}

const VESSEL_TYPE_OPTIONS = [
  { value: '', label: 'All Vessels (Standard SFI)' },
  { value: 'OIL TANKER', label: 'Oil Tanker' },
  { value: 'LNG CARRIER', label: 'LNG Carrier' },
  { value: 'LPG CARRIER', label: 'LPG Carrier' },
  { value: 'CHEMICAL TANKER', label: 'Chemical Tanker' },
  { value: 'BULK CARRIER', label: 'Bulk Carrier' },
  { value: 'CONTAINER VESSEL', label: 'Container Vessel' },
  { value: 'RO-RO / CAR CARRIER', label: 'RO-RO / Car Carrier' },
  { value: 'PASSENGER / CRUISE', label: 'Passenger / Cruise' },
  { value: 'OFFSHORE VESSEL', label: 'Offshore Vessel' },
  { value: 'DREDGER', label: 'Dredger' },
  { value: 'NAVAL VESSEL', label: 'Naval Vessel' },
  { value: 'FISHING VESSEL', label: 'Fishing Vessel' }
];

const VESSEL_TYPE_VALUES = new Set(VESSEL_TYPE_OPTIONS.map((o) => o.value));
const VESSEL_TYPE_STORAGE_KEY = 'DexCentral-vepms-vessel-type';

function readStoredVesselType() {
  if (typeof window === 'undefined') return '';
  try {
    const raw = window.localStorage.getItem(VESSEL_TYPE_STORAGE_KEY);
    if (raw === null) return '';
    if (VESSEL_TYPE_VALUES.has(raw)) return raw;
  } catch (_) {
    /* ignore */
  }
  return '';
}

const FILTER_BUTTONS = [
  { id: 'all', label: 'All' },
  { id: '1', label: '1 General' },
  { id: '2', label: '2 Hull' },
  { id: '3', label: '3 Cargo' },
  { id: '4', label: '4 Equipment' },
  { id: '5', label: '5 Crew' },
  { id: '6', label: '6 Machinery' },
  { id: '7', label: '7 Systems' },
  { id: '8', label: '8 Common' }
];

/** Default section: load one SFI chapter at a time to keep the tree lighter. */
const DEFAULT_SFI_SECTION = '1';
const SFI_SECTION_TABS = FILTER_BUTTONS.filter((b) => b.id !== 'all');
const SFI_SECTION_IDS = new Set(SFI_SECTION_TABS.map((t) => t.id));
const SFI_SECTION_STORAGE_KEY = 'DexCentral-vepms-sfi-section';

function readStoredSfiSection() {
  if (typeof window === 'undefined') return DEFAULT_SFI_SECTION;
  try {
    const raw = window.localStorage.getItem(SFI_SECTION_STORAGE_KEY);
    if (raw && SFI_SECTION_IDS.has(raw)) return raw;
  } catch (_) {
    /* ignore */
  }
  return DEFAULT_SFI_SECTION;
}

const SFI_SECTION_TAB_ICONS = {
  '1': LayoutGrid,
  '2': Ship,
  '3': Package,
  '4': Wrench,
  '5': Users,
  '6': Cog,
  '7': Network,
  '8': Layers
};

const WO_FLOW_STEPS = [
  { n: 1, label: 'SFI select' },
  { n: 2, label: 'Details' },
  { n: 3, label: 'Responsibilities' },
  { n: 4, label: 'Class & compliance' },
  { n: 5, label: 'Master review' },
  { n: 6, label: 'Shore escalation' },
  { n: 7, label: 'Shore approval' },
  { n: 8, label: 'Execute' },
  { n: 9, label: 'Close WO' }
];

function defaultDeckEngineRole(sfiCode) {
  const c0 = sfiCode && String(sfiCode)[0];
  if (c0 === '6') return 'Chief Engineer';
  return 'Chief Officer';
}

function riskLabelForTask(eqEntry, defaultUi) {
  const st = eqEntry?.status || 'none';
  if (st === 'over' || st === 'urgent') return 'Critical';
  if (st === 'due') return 'Essential';
  return defaultUi || 'Routine';
}

function apiPriorityToUiLabel(priority, meta) {
  if (meta?.uiPriorityLabel) return meta.uiPriorityLabel;
  if (priority === 'Critical') return 'Critical';
  if (priority === 'High') return 'Essential';
  return 'Routine';
}

const SERVICE_TYPES = [
  'Routine Inspection',
  'Scheduled Maintenance',
  'Overhaul',
  'Repair',
  'Replacement',
  'Calibration',
  'Other'
];

export default function VesselEquipmentPMS() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const isStaffPortal = Boolean(user?.isStaff);
  const assignedVessels = Array.isArray(user?.assignedVessels) ? user.assignedVessels : [];
  const activeStaffVesselId = typeof window !== 'undefined' ? getStaffValue('staffActiveVesselId') : '';
  const activeAssignedVessel = assignedVessels.find((v) => String(v?._id || v?.id || '') === String(activeStaffVesselId));
  const fallbackAssignedVessel = assignedVessels[0] || null;
  const staffSelectedVessel = activeAssignedVessel || fallbackAssignedVessel;

  const vesselRaw = isStaffPortal ? staffSelectedVessel : user?.vessel;
  const vesselId = !vesselRaw
    ? ''
    : typeof vesselRaw === 'object'
      ? (vesselRaw._id || vesselRaw.id || '')
      : String(vesselRaw);
  const vesselDisplayName =
    vesselRaw && typeof vesselRaw === 'object'
      ? vesselRaw.name || vesselRaw.vesselName || ''
      : '';

  const [searchQuery, setSearchQuery] = useState('');
  const [secFilter, setSecFilter] = useState(readStoredSfiSection);
  const [vtFilter, setVtFilter] = useState(readStoredVesselType);
  const [vtMenuOpen, setVtMenuOpen] = useState(false);
  const vtMenuRef = useRef(null);
  const [curCode, setCurCode] = useState(null);
  const [eqData, setEqData] = useState(buildInitialEqData);
  const [pmsStateLoaded, setPmsStateLoaded] = useState(false);
  const [expandedOverride, setExpandedOverride] = useState(null);
  const [detailTab, setDetailTab] = useState('overview');
  const [alertPanelOpen, setAlertPanelOpen] = useState(false);
  const [autoLogOpen, setAutoLogOpen] = useState(false);
  const [alertFilter, setAlertFilter] = useState('all');
  const [smartAlerts, setSmartAlerts] = useState([]);
  const [automationLog, setAutomationLog] = useState([]);
  const woCounterRef = useRef(0);
  /** Remember tab + workflow step per SFI when switching tree items (e.g. Responsibilities step 3). */
  const uiStateByCodeRef = useRef({});

  const [woModalOpen, setWoModalOpen] = useState(false);
  const [woModalTask, setWoModalTask] = useState(null);
  const [apiWorkOrders, setApiWorkOrders] = useState([]);
  const [flowStep, setFlowStep] = useState(2);
  const [mtFilter, setMtFilter] = useState('');
  const [respFilter, setRespFilter] = useState('');
  const [closingWoKey, setClosingWoKey] = useState(null);
  const [investigateModalOpen, setInvestigateModalOpen] = useState(false);
  const [woPendingClose, setWoPendingClose] = useState(null);
  const [investigateNotes, setInvestigateNotes] = useState('');
  const [investigatePhotoFiles, setInvestigatePhotoFiles] = useState([]);
  const [investigateReportFiles, setInvestigateReportFiles] = useState([]);
  const [investigateOrbRef, setInvestigateOrbRef] = useState('');
  const [investigatePtwRef, setInvestigatePtwRef] = useState('');
  const [investigateClassAttendance, setInvestigateClassAttendance] = useState(false);
  const [investigateSubmitting, setInvestigateSubmitting] = useState(false);
  const [closureViewWo, setClosureViewWo] = useState(null);
  const [clientMessageWo, setClientMessageWo] = useState(null);
  const [shorePortalOpen, setShorePortalOpen] = useState(false);
  const [shoreQueueWos, setShoreQueueWos] = useState([]);
  const [shoreQueueLoading, setShoreQueueLoading] = useState(false);
  const [masterReviewOpen, setMasterReviewOpen] = useState(false);
  const [masterReviewWos, setMasterReviewWos] = useState([]);
  const [masterReviewLoading, setMasterReviewLoading] = useState(false);
  const [masterReviewSelectedId, setMasterReviewSelectedId] = useState('');
  const [masterReviewSubmittingId, setMasterReviewSubmittingId] = useState('');
  const [selectedTrackingWoKey, setSelectedTrackingWoKey] = useState('');
  const [sfiSparesOpen, setSfiSparesOpen] = useState(false);
  const [sfiSparesLoading, setSfiSparesLoading] = useState(false);
  const [sfiSparesRows, setSfiSparesRows] = useState([]);

  const [addModalOpen, setAddModalOpen] = useState(false);
  const [addModalParentCode, setAddModalParentCode] = useState(null);
  const [equipModalMode, setEquipModalMode] = useState('add');
  const [equipForm, setEquipForm] = useState({
    sfi: '',
    name: '',
    mfr: '',
    serial: '',
    install: '',
    hrs: '',
    itype: 'days',
    ival: '',
    lsvc: '',
    lhrs: '',
    notes: ''
  });
  const [modalExtraFields, setModalExtraFields] = useState({});

  const [svcModalOpen, setSvcModalOpen] = useState(false);
  const [svcForm, setSvcForm] = useState({
    date: '',
    hrs: '',
    type: 'Routine Inspection',
    by: '',
    notes: '',
    ndate: '',
    nhrs: ''
  });

  useEffect(() => {
    let cancelled = false;

    const loadPmsState = async () => {
      if (!vesselId) {
        setPmsStateLoaded(true);
        return;
      }

      try {
        const response = await api.get(`/maintenance/vessel/${vesselId}/pms-equipment-state`);
        const serverState = response.data?.equipmentState;
        if (cancelled) return;
        const defaults = buildInitialEqData();
        if (serverState && typeof serverState === 'object' && Object.keys(serverState).length > 0) {
          const normalized = normalizeEquipmentState(serverState);
          setEqData({ ...defaults, ...normalized });
        } else {
          // Keep the 4-item demo seed for deterministic v34 automation testing.
          setEqData(defaults);
        }
      } catch (error) {
        // Keep default local demo state if server fails/has nothing.
        console.error('[VesselEquipmentPMS] Failed to load PMS state:', error);
      } finally {
        if (!cancelled) setPmsStateLoaded(true);
      }
    };

    loadPmsState();
    return () => {
      cancelled = true;
    };
  }, [vesselId]);

  useEffect(() => {
    if (!autoLogOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setAutoLogOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [autoLogOpen]);

  const persistEquipmentState = useCallback(
    async (sfiCode, equipmentEntry) => {
      if (!vesselId || !pmsStateLoaded) return;
      if (!sfiCode) return;
      try {
        await api.patch(
          `/maintenance/vessel/${vesselId}/pms-equipment-state/equipment/${encodeURIComponent(String(sfiCode))}`,
          { equipment: equipmentEntry }
        );
      } catch (error) {
        console.error('[VesselEquipmentPMS] Failed to persist equipment state:', error);
        toast.error('Database save failed. Please try again.');
      }
    },
    [vesselId, pmsStateLoaded]
  );

  const setRaciConfirmedForSfi = useCallback(
    (sfiCode, checked) => {
      if (!sfiCode) return;
      setEqData((prev) => {
        const d = { ...(prev[sfiCode] || {}), raciConfirmed: !!checked };
        void persistEquipmentState(sfiCode, d);
        return { ...prev, [sfiCode]: d };
      });
    },
    [persistEquipmentState]
  );

  const loadPmsWorkOrders = useCallback(async () => {
    if (!vesselId || !curCode) {
      setApiWorkOrders([]);
      return;
    }
    try {
      const { data } = await api.get(`/maintenance/vessel/${vesselId}/work-orders`, {
        params: { pmsSfiCode: curCode, excludePlannerOnly: true }
      });
      const rows = Array.isArray(data) ? data : [];
      setApiWorkOrders(rows);
    } catch (e) {
      console.error('[VesselEquipmentPMS] loadPmsWorkOrders', e);
      setApiWorkOrders([]);
    }
  }, [vesselId, curCode]);

  useEffect(() => {
    void loadPmsWorkOrders();
  }, [loadPmsWorkOrders]);

  useEffect(() => {
    setMtFilter('');
    setRespFilter('');
  }, [curCode]);

  const loadShoreQueueWos = useCallback(async () => {
    if (!vesselId) {
      setShoreQueueWos([]);
      return;
    }
    setShoreQueueLoading(true);
    try {
      const { data } = await api.get(`/maintenance/vessel/${vesselId}/work-orders`, {
        params: { status: 'Awaiting Shore Approval' }
      });
      let list = Array.isArray(data) ? data : [];
      // Backward compatibility: older Critical WOs might still be 'Open'
      // while clientApproval is Pending.
      if (!list.length) {
        const { data: legacyData } = await api.get(`/maintenance/vessel/${vesselId}/work-orders`, {
          params: { status: 'Open' }
        });
        const legacy = Array.isArray(legacyData) ? legacyData : [];
        list = legacy.filter((wo) => wo.priority === 'Critical' && wo.clientApproval?.status === 'Pending');
      }
      const withPms = list.filter((wo) => wo.pmsSfiCode && String(wo.pmsSfiCode).trim());
      const wantsShore = (wo) => {
        const a = (wo.pmsMetadata && wo.pmsMetadata.accountableRole) || '';
        // Doc rule: Critical risk is escalated to shore regardless of other fields.
        if (wo.priority === 'Critical') return true;
        return /shore|superintendent|management/i.test(a);
      };
      let queue = withPms.filter(wantsShore);
      if (!queue.length) queue = withPms;
      setShoreQueueWos(queue);
    } catch (e) {
      console.error('[VesselEquipmentPMS] loadShoreQueueWos', e);
      setShoreQueueWos([]);
    } finally {
      setShoreQueueLoading(false);
    }
  }, [vesselId]);

  const loadMasterReviewWos = useCallback(async () => {
    if (!vesselId) {
      setMasterReviewWos([]);
      return;
    }
    setMasterReviewLoading(true);
    try {
      const { data } = await api.get(`/maintenance/vessel/${vesselId}/work-orders`, {
        params: { status: 'Pending Master Review' }
      });
      const list = Array.isArray(data) ? data : [];
      const withPms = list.filter((wo) => wo.pmsSfiCode && String(wo.pmsSfiCode).trim());
      setMasterReviewWos(withPms.length ? withPms : list);
    } catch (e) {
      console.error('[VesselEquipmentPMS] loadMasterReviewWos', e);
      setMasterReviewWos([]);
    } finally {
      setMasterReviewLoading(false);
    }
  }, [vesselId]);

  const openMasterReviewPanel = useCallback(() => {
    if (!vesselId) {
      toast.error('Link a vessel first to load pending reviews.');
      return;
    }
    setMasterReviewOpen(true);
    void loadMasterReviewWos();
  }, [vesselId, loadMasterReviewWos]);

  const selectedMasterReviewWo = useMemo(
    () => masterReviewWos.find((wo) => String(wo._id) === String(masterReviewSelectedId)) || null,
    [masterReviewWos, masterReviewSelectedId]
  );

  const handleMasterReviewDone = useCallback(
    async (wo) => {
      if (!wo?._id) return;
      try {
        setMasterReviewSubmittingId(wo._id);
        await api.patch(`/maintenance/work-orders/${wo._id}/master-countersign`);
        toast.success('Review done. Sent to Shore Approval queue.');
        await Promise.all([loadMasterReviewWos(), loadShoreQueueWos(), loadPmsWorkOrders()]);
      } catch (e) {
        toast.error(e.response?.data?.message || 'Review submit failed');
      } finally {
        setMasterReviewSubmittingId('');
      }
    },
    [loadMasterReviewWos, loadShoreQueueWos, loadPmsWorkOrders]
  );

  const getItems = useCallback(() => {
    let base = [...SFI];
    if (vtFilter) base = base.concat(SFI_VT.filter((i) => i.vt === vtFilter));
    return withAutoSubComponents(base);
  }, [vtFilter]);

  const items = getItems();

  const effectiveSearchQuery = LEFT_SEARCH_AND_SECTION_FILTER_ENABLED ? searchQuery : '';
  const effectiveSecFilter = LEFT_SEARCH_AND_SECTION_FILTER_ENABLED ? secFilter : 'all';

  const filtered = useMemo(() => {
    const q = effectiveSearchQuery.toLowerCase().trim();
    return items.filter((i) => {
      if (effectiveSecFilter !== 'all' && !i.c.startsWith(effectiveSecFilter)) return false;
      if (q) return i.n.toLowerCase().includes(q) || i.c.toLowerCase().includes(q);
      return true;
    });
  }, [items, effectiveSecFilter, effectiveSearchQuery]);

  const searchMode = Boolean(effectiveSearchQuery.trim());

  const treeOrderCodes = useMemo(() => {
    const list = items.filter((i) => {
      if (effectiveSecFilter !== 'all' && !i.c.startsWith(effectiveSecFilter)) return false;
      return true;
    });
    const byCode = Object.fromEntries(list.map((i) => [i.c, i]));
    const roots = list.filter((i) => !i.p || !byCode[i.p]);
    const codes = [];
    const walk = (item) => {
      codes.push(item.c);
      list
        .filter((i) => i.p === item.c)
        .forEach(walk);
    };
    roots.forEach(walk);
    return codes;
  }, [items, effectiveSecFilter]);

  const clickableCodes = useMemo(() => {
    const lockIdx = treeOrderCodes.indexOf(EQUIPMENT_TREE_LOCK_FROM_CODE);
    const allowed = lockIdx < 0 ? treeOrderCodes : treeOrderCodes.slice(0, lockIdx);
    return new Set(allowed);
  }, [treeOrderCodes]);

  const defaultExpanded = useMemo(() => computeDefaultExpanded(filtered), [filtered]);

  const expandedCodes = expandedOverride ?? defaultExpanded;

  const resetExpanded = useCallback(() => setExpandedOverride(null), []);

  // Global SFI search: if user types any SFI code/name, jump to the matching chapter tab (1–8)
  // and select the best match so it becomes visible immediately.
  useEffect(() => {
    if (!LEFT_SEARCH_AND_SECTION_FILTER_ENABLED) return;
    const qRaw = String(effectiveSearchQuery || '').trim();
    if (!qRaw) return;
    const q = qRaw.toLowerCase();

    // Search across *all* items (ignore current section filter).
    const all = items;
    if (!Array.isArray(all) || !all.length) return;

    const exactCode = all.find((i) => String(i.c).toLowerCase() === q);
    const startsWithCode = exactCode || all.find((i) => String(i.c).toLowerCase().startsWith(q));
    const nameMatch =
      startsWithCode || all.find((i) => String(i.n || '').toLowerCase().includes(q));
    const hit = nameMatch;
    if (!hit?.c) return;

    const chap = String(hit.c)[0];
    if (chap && SFI_SECTION_IDS.has(chap) && secFilter !== chap) setSecFilter(chap);
    if (curCode !== hit.c) setCurCode(hit.c);
  }, [LEFT_SEARCH_AND_SECTION_FILTER_ENABLED, effectiveSearchQuery, items, secFilter, curCode]);

  useEffect(() => {
    resetExpanded();
  }, [effectiveSecFilter, vtFilter, effectiveSearchQuery, resetExpanded]);

  useEffect(() => {
    if (!LEFT_SEARCH_AND_SECTION_FILTER_ENABLED) {
      if (searchQuery) setSearchQuery('');
      if (secFilter !== DEFAULT_SFI_SECTION) setSecFilter(DEFAULT_SFI_SECTION);
    }
  }, [searchQuery, secFilter]);

  useEffect(() => {
    if (!LEFT_SEARCH_AND_SECTION_FILTER_ENABLED) return;
    if (!curCode) return;
    const sec = String(effectiveSecFilter || '');
    if (sec && sec !== 'all' && !String(curCode).startsWith(sec)) setCurCode(null);
  }, [effectiveSecFilter, curCode]);

  useEffect(() => {
    if (!LEFT_SEARCH_AND_SECTION_FILTER_ENABLED) return;
    if (!secFilter || !SFI_SECTION_IDS.has(secFilter)) return;
    try {
      window.localStorage.setItem(SFI_SECTION_STORAGE_KEY, secFilter);
    } catch (_) {
      /* ignore */
    }
  }, [secFilter]);

  useEffect(() => {
    if (!VESSEL_TYPE_VALUES.has(vtFilter)) return;
    try {
      window.localStorage.setItem(VESSEL_TYPE_STORAGE_KEY, vtFilter);
    } catch (_) {
      /* ignore */
    }
  }, [vtFilter]);

  useEffect(() => {
    if (!vtMenuOpen) return;
    const onDoc = (e) => {
      if (vtMenuRef.current && !vtMenuRef.current.contains(e.target)) setVtMenuOpen(false);
    };
    const onKey = (e) => {
      if (e.key === 'Escape') setVtMenuOpen(false);
    };
    document.addEventListener('mousedown', onDoc);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDoc);
      window.removeEventListener('keydown', onKey);
    };
  }, [vtMenuOpen]);

  const vtFilterLabel = useMemo(
    () => VESSEL_TYPE_OPTIONS.find((o) => o.value === vtFilter)?.label ?? VESSEL_TYPE_OPTIONS[0]?.label ?? '',
    [vtFilter]
  );

  const toggleExpanded = useCallback(
    (code) => {
      setExpandedOverride((prev) => {
        const base = new Set(prev ?? defaultExpanded);
        if (base.has(code)) base.delete(code);
        else base.add(code);
        return base;
      });
    },
    [defaultExpanded]
  );

  const byCode = useMemo(() => Object.fromEntries(filtered.map((i) => [i.c, i])), [filtered]);
  const roots = useMemo(
    () => filtered.filter((i) => !i.p || !byCode[i.p]),
    [filtered, byCode]
  );

  const selectedItem = useMemo(
    () => (curCode ? items.find((i) => i.c === curCode) : null),
    [curCode, items]
  );
  const ed = curCode ? eqData[curCode] || {} : {};

  useEffect(() => {
    if (!curCode) setSfiSparesOpen(false);
  }, [curCode]);

  useEffect(() => {
    if (!sfiSparesOpen || !vesselId || !selectedItem?.c) return undefined;
    let cancelled = false;
    (async () => {
      setSfiSparesLoading(true);
      try {
        const { data } = await api.get('/v1/spare-parts', {
          params: { vesselId, sfiCode: selectedItem.c }
        });
        if (!cancelled) setSfiSparesRows(Array.isArray(data) ? data : []);
      } catch {
        if (!cancelled) {
          setSfiSparesRows([]);
          toast.error('Could not load spare parts for this SFI');
        }
      } finally {
        if (!cancelled) setSfiSparesLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [sfiSparesOpen, vesselId, selectedItem?.c]);

  const bcChain = useMemo(() => {
    if (!curCode) return '';
    const chain = getParChain(curCode, items);
    if (!chain.length) return '';
    const it = items.find((i) => i.c === curCode);
    return ` › ${chain.concat(it?.n || '').join(' › ')}`;
  }, [curCode, items]);

  const intervalHint =
    equipForm.itype === 'days'
      ? 'Enter number of days between services'
      : equipForm.itype === 'hours'
        ? 'Enter number of running hours between services'
        : 'Enter days value — system uses whichever threshold is met first';

  const selectItem = useCallback(
    (item) => {
      if (!VESSEL_PMS_TREE_AREA_INTERACTIVE) return;
      if (!clickableCodes.has(item.c)) return;
      if (curCode) {
        uiStateByCodeRef.current[curCode] = { detailTab, flowStep };
      }
      const saved = uiStateByCodeRef.current[item.c];
      setCurCode(item.c);
      if (saved) {
        setDetailTab(saved.detailTab);
        const normalizedStep = Math.min(Math.max(Number(saved.flowStep) || 2, 1), 9);
        setFlowStep(normalizedStep);
        if (normalizedStep === 6 || normalizedStep === 7) {
          setShorePortalOpen(true);
          void loadShoreQueueWos();
        } else {
          setShorePortalOpen(false);
        }
      } else {
        setShorePortalOpen(false);
        setDetailTab('overview');
        const st = (eqData[item.c]?.status) || 'none';
        setFlowStep(['over', 'urgent'].includes(st) ? 6 : 2);
      }
    },
    [clickableCodes, curCode, detailTab, flowStep, eqData, loadShoreQueueWos]
  );

  useEffect(() => {
    if (curCode != null && !clickableCodes.has(curCode)) setCurCode(null);
  }, [curCode, clickableCodes]);

  const nextServiceText = useMemo(() => {
    if (!ed.intervalVal) return '—';
    if (ed.intervalType === 'hours' && ed.intervalVal && ed.lastSvcHrs) {
      const rem =
        parseInt(ed.lastSvcHrs, 10) + parseInt(ed.intervalVal, 10) - (parseInt(ed.runningHours, 10) || 0);
      if (rem > 0) return `${rem.toLocaleString()} hrs`;
      return 'OVERDUE';
    }
    if (ed.intervalType === 'days' && ed.intervalVal && ed.lastService) {
      const d = new Date(ed.lastService);
      d.setDate(d.getDate() + parseInt(ed.intervalVal, 10));
      const diff = Math.round((d - new Date()) / 86400000);
      if (diff > 0) return `${diff} days`;
      return 'OVERDUE';
    }
    return ed.intervalVal + (ed.intervalType === 'hours' ? ' hrs' : ' days');
  }, [ed]);

  const stMap = { good: 'GOOD', due: 'DUE SOON', urgent: 'URGENT', over: 'OVERDUE', none: 'NO DATA' };
  const stC = { good: '#16A34A', due: '#D97706', urgent: '#C2410C', over: '#DC2626', none: '#fff' };
  const statusKey = ed.status || 'none';

  const childrenList = useMemo(() => {
    if (!selectedItem) return [];
    return items.filter((i) => i.p === selectedItem.c);
  }, [selectedItem, items]);

  const parItem = useMemo(() => {
    if (!selectedItem?.p) return null;
    return items.find((i) => i.c === selectedItem.p);
  }, [selectedItem, items]);

  useEffect(() => {
    if (!curCode) {
      setFlowStep(1);
      setShorePortalOpen(false);
    }
  }, [curCode]);

  // Live 1-10 tracker: follow one active WO (latest non-closed first),
  // so steps move one-by-one with Master + Client + Vessel actions.
  useEffect(() => {
    if (!curCode || !Array.isArray(apiWorkOrders) || !apiWorkOrders.length) return;

    const isClosedLike = (st) => st === 'Closed' || st === 'Completed' || st === 'Rejected';
    const toTs = (v) => (v ? new Date(v).getTime() || 0 : 0);
    const byLatest = (a, b) => {
      const ta = Math.max(toTs(a?.updatedAt), toTs(a?.createdAt), toTs(a?.plannedDate), toTs(a?.dueDate));
      const tb = Math.max(toTs(b?.updatedAt), toTs(b?.createdAt), toTs(b?.plannedDate), toTs(b?.dueDate));
      return tb - ta;
    };

    const sorted = [...apiWorkOrders].sort(byLatest);
    const active = sorted.find((wo) => !isClosedLike(wo?.status));
    const clicked = selectedTrackingWoKey
      ? sorted.find((wo) => String(wo?._id || wo?.id || wo?.workOrderId) === String(selectedTrackingWoKey))
      : null;
    const tracked = clicked || active || sorted[0];
    if (!tracked) return;

    const rank = (wo) => {
      const st = wo?.status;
      if (st === 'Draft') return 2;
      if (st === 'Pending Master Review') return 5;
      if (st === 'Awaiting Shore Approval') return 6;
      if (st === 'Approved' || st === 'Open') {
        if (wo?.clientApproval?.required && wo?.clientApproval?.status === 'Approved') return 7;
        return 8;
      }
      if (st === 'In Progress' || st === 'Overdue' || st === 'Evidence Required') return 8;
      if (st === 'Closed' || st === 'Completed') return 9;
      if (st === 'Rejected') return wo?.clientApproval?.status === 'Rejected' ? 7 : 8;
      return 2;
    };

    setFlowStep(rank(tracked));
  }, [curCode, apiWorkOrders, selectedTrackingWoKey]);

  useEffect(() => {
    if (!curCode) return;
    uiStateByCodeRef.current[curCode] = { detailTab, flowStep };
  }, [curCode, detailTab, flowStep]);

  const goFlowStep = useCallback(
    (n) => {
      setFlowStep(n);
      if (n === 6 || n === 7) {
        setShorePortalOpen(true);
        // Step 05 -> 06: Master countersign should move Critical WOs
        // from Pending Master Review to Awaiting Shore Approval.
        // This is best-effort: if user is not Master, backend will reject.
        if (n === 6 && Array.isArray(apiWorkOrders) && apiWorkOrders.length) {
          const pendingCritical = apiWorkOrders.filter(
            (wo) => wo.status === 'Pending Master Review' && wo.priority === 'Critical'
          );
          if (pendingCritical.length) {
            void Promise.all(
              pendingCritical.map((wo) =>
                api
                  .patch(`/maintenance/work-orders/${wo._id || wo.id}/master-countersign`)
                  .catch(() => null)
              )
            ).finally(() => {
              void loadShoreQueueWos();
            });
          } else {
            void loadShoreQueueWos();
          }
        } else {
          void loadShoreQueueWos();
        }
      } else {
        setShorePortalOpen(false);
      }
      if (n <= 1) setDetailTab('overview');
      else if (n === 2) setDetailTab('tasks');
      else if (n === 3) setDetailTab('responsibilities');
      else if (n === 4 || n === 5) setDetailTab('overview');
      else setDetailTab('workorders');
    },
    [loadShoreQueueWos, apiWorkOrders]
  );

  const leaveShorePortal = useCallback(() => {
    setShorePortalOpen(false);
    setFlowStep(8);
    setDetailTab('workorders');
  }, []);

  const maintenanceTaskRows = useMemo(() => {
    if (!curCode || !selectedItem) return [];
    const list = [];
    const seen = new Set();
    const add = (item) => {
      if (!item || seen.has(item.c)) return;
      seen.add(item.c);
      const d = eqData[item.c] || {};
      const defs = getPmsWoDefaults(item.c);
      const role = defaultDeckEngineRole(item.c);
      list.push({
        sfi: item.c,
        title: item.n,
        interval: intervalLabelFromEq(d),
        responsible: role,
        risk: riskLabelForTask(d, defs?.uiPriority),
        jobType: 'Inspection',
        evidence: defs?.evidence || 'Inspection report',
        isMain: item.c === curCode,
        item
      });
    };
    add(selectedItem);
    items.filter((i) => i.p === curCode).forEach(add);
    const pid = selectedItem.p;
    if (pid) {
      items.filter((i) => i.p === pid && i.c !== curCode).forEach(add);
    }
    return list;
  }, [curCode, selectedItem, items, eqData]);

  const filteredMaintTasks = useMemo(() => {
    const q = mtFilter.toLowerCase().trim();
    if (!q) return maintenanceTaskRows;
    return maintenanceTaskRows.filter(
      (r) =>
        r.sfi.toLowerCase().includes(q) ||
        r.title.toLowerCase().includes(q) ||
        r.responsible.toLowerCase().includes(q)
    );
  }, [maintenanceTaskRows, mtFilter]);

  const displayWorkOrders = useMemo(() => {
    const apiRows = (apiWorkOrders || []).map((wo) => ({
      id: wo.workOrderId,
      workOrderId: wo.workOrderId,
      _id: wo._id,
      title: wo.title,
      date: wo.plannedDate
        ? new Date(wo.plannedDate).toISOString().split('T')[0]
        : wo.dueDate
          ? new Date(wo.dueDate).toISOString().split('T')[0]
          : '',
      priority: apiPriorityToUiLabel(wo.priority, wo.pmsMetadata),
      priorityRaw: wo.priority,
      status: wo.status,
      clientApproval: wo.clientApproval,
      pmsMetadata: wo.pmsMetadata || {},
      pmsSfiCode: wo.pmsSfiCode,
      description: wo.description,
      completionNotes: wo.completionNotes,
      completionDate: wo.completionDate,
      investigationPhotoUrls: wo.investigationPhotoUrls || [],
      advanceReportUrls: wo.advanceReportUrls || [],
      closureCompliance: wo.closureCompliance || {},
      equipment: wo.equipment,
      source: 'database'
    }));
    const local = (ed.workOrders || []).map((w) => ({ ...w, source: w.source || 'local' }));
    return [...apiRows, ...local];
  }, [apiWorkOrders, ed.workOrders]);

  const activeWorkOrderMessageCount = useMemo(() => {
    const isClosedLike = (st) => st === 'Closed' || st === 'Completed' || st === 'Rejected';
    return (displayWorkOrders || []).reduce((sum, wo) => {
      if (!wo || isClosedLike(wo.status)) return sum;
      if (wo.source !== 'database') return sum;
      const history = Array.isArray(wo.history) ? wo.history : [];
      const fromHistory = history.filter((h) => {
        const action = String(h?.action || '').toLowerCase();
        const note = String(h?.details?.note || '').trim();
        return action.startsWith('client ') && !!note;
      }).length;
      if (fromHistory > 0) return sum + fromHistory;
      return sum + (String(wo?.clientApproval?.decisionNote || '').trim() ? 1 : 0);
    }, 0);
  }, [displayWorkOrders]);

  const appendPredictionAlerts = useCallback((next, allItems, todayStr, predictionAlertsOut, logLinesOut, skipSfi) => {
    allItems.forEach((item) => {
      const d = next[item.c];
      if (!d || !d.serviceHistory) return;
      const repairs = d.serviceHistory.filter((s) => ['Repair', 'Replacement', 'Overhaul'].includes(s.type));
      if (repairs.length < 2) return;
      const sorted = repairs.slice().sort((a, b) => new Date(a.date) - new Date(b.date));
      const intervals = [];
      for (let i = 1; i < sorted.length; i++) {
        const diff = Math.round((new Date(sorted[i].date) - new Date(sorted[i - 1].date)) / 86400000);
        if (diff > 0) intervals.push(diff);
      }
      if (!intervals.length) return;
      const avg = Math.round(intervals.reduce((a, b) => a + b, 0) / intervals.length);
      const confidence = intervals.length >= 5 ? 'High' : intervals.length >= 3 ? 'Medium' : 'Low';
      const lastRepairDate = new Date(sorted[sorted.length - 1].date);
      const predictedDate = new Date(lastRepairDate);
      predictedDate.setDate(predictedDate.getDate() + avg);
      const daysUntil = Math.round((predictedDate - new Date()) / 86400000);
      next[item.c] = {
        ...d,
        prediction: {
          avg,
          confidence,
          predictedDate: predictedDate.toISOString().split('T')[0],
          daysUntil
        }
      };
      if (daysUntil <= 30 && daysUntil > -30 && !skipSfi.has(item.c)) {
        skipSfi.add(item.c);
        predictionAlertsOut.push(
          createSmartAlert({
            type: 'prediction',
            sfi: item.c,
            name: item.n,
            msg: `Based on repair history, ${item.n} may need attention in ~${Math.max(0, daysUntil)} days`,
            sub: `Pattern: every ~${avg} days · Confidence: ${confidence} (${intervals.length} data points)`,
            todayStr,
            category: 'prediction',
            severity: confidence.toLowerCase()
          })
        );
        logLinesOut.push(
          createAutomationLogEntry({
            now: new Date(),
            todayStr,
            sfi: item.c,
            name: item.n,
            action: `Maintenance prediction generated — ~${avg} day pattern, ${confidence} confidence`,
            result: 'success',
            eventType: 'prediction'
          })
        );
      }
    });
  }, []);

  const collectCertAlerts = useCallback((item, d, todayStr, existingAlertKeys, certAlertsOut, logLinesOut) => {
    const extra = d.extraFields || {};
    CERT_COMPLIANCE_FIELDS.forEach((field) => {
      if (!extra[field]) return;
      const expiry = new Date(extra[field]);
      const days = Math.round((expiry - new Date()) / 86400000);
      if (days > 90 || Number.isNaN(days)) return;
      const key = `${item.c}:${field}`;
      if (existingAlertKeys.has(key)) return;
      existingAlertKeys.add(key);
      const severity = buildCertSeverity(days);
      let msg;
      if (severity === 'expired') {
        msg = `${item.n} — certificate EXPIRED ${Math.abs(days)} days ago`;
      } else if (severity === 'critical') {
        msg = `${item.n} — certificate expires in ${days} days (CRITICAL)`;
      } else if (severity === 'urgent') {
        msg = `${item.n} — certificate expires in ${days} days`;
      } else if (severity === 'warning') {
        msg = `${item.n} — certificate expiry approaching (${days} days)`;
      } else {
        msg = `${item.n} — certificate expires in ${days} days`;
      }
      certAlertsOut.push(
        createSmartAlert({
          type: severity,
          sfi: item.c,
          name: item.n,
          msg,
          sub: `Field: ${field}`,
          todayStr,
          category: 'compliance',
          severity
        })
      );
      logLinesOut.push(
        createAutomationLogEntry({
          now: new Date(),
          todayStr,
          sfi: item.c,
          name: item.n,
          action: `Certificate expiry alert: ${days} days remaining`,
          result: 'success',
          eventType: 'compliance'
        })
      );
    });
  }, []);

  const runAutoCheck = useCallback(() => {
    const now = new Date();
    const todayStr = now.toISOString().split('T')[0];
    let created = 0;
    let alerted = 0;
    let skipped = 0;
    const extraAlerts = [];
    const extraLogs = [];
    const skipPredictionSfi = new Set(
      smartAlerts.filter((a) => a.category === 'prediction').map((a) => String(a.sfi))
    );
    const existingCertKeys = new Set(
      smartAlerts.filter((a) => a.category === 'compliance' && a.sub).map((a) => `${a.sfi}:${a.sub.replace('Field: ', '')}`)
    );

    const prev = eqData || {};
    const next = {};
    for (const k of Object.keys(prev)) {
      const o = prev[k];
      next[k] = {
        ...o,
        workOrders: o.workOrders ? o.workOrders.map((w) => ({ ...w })) : undefined,
        serviceHistory: o.serviceHistory ? o.serviceHistory.map((s) => ({ ...s })) : undefined,
        extraFields: o.extraFields ? { ...o.extraFields } : undefined
      };
    }
    items.forEach((item) => {
      const d = next[item.c];
      if (!d) return;
      if (!d.lastService && d.serviceHistory?.[0]?.date) d.lastService = d.serviceHistory[0].date;
      if ((d.lastSvcHrs == null || d.lastSvcHrs === '') && d.serviceHistory?.[0]?.hrs != null) {
        d.lastSvcHrs = String(d.serviceHistory[0].hrs);
      }
      d.status = calcStatus(d);
      if (['due', 'urgent', 'over'].includes(d.status)) {
        const wos = d.workOrders || [];
        const openWO = wos.find((w) => OPEN_WO_STATUS_SET.has(w.status));
        if (openWO) {
          const newPri = STATUS_PRIORITY[d.status];
          if (openWO.priority !== newPri && d.status === 'over') {
            openWO.priority = newPri;
            extraLogs.push(
              createAutomationLogEntry({
                now: new Date(),
                todayStr,
                sfi: item.c,
                name: item.n,
                action: `WO priority escalated to ${newPri}`,
                result: 'success',
                eventType: 'workorder'
              })
            );
          } else {
            skipped++;
            extraLogs.push(
              createAutomationLogEntry({
                now: new Date(),
                todayStr,
                sfi: item.c,
                name: item.n,
                action: `Skipped auto WO — existing open WO (${openWO.id || openWO.workOrderId || 'open'})`,
                result: 'skipped',
                eventType: 'workorder'
              })
            );
          }
        } else if (!hasOpenWorkOrder(d.workOrders || [], apiWorkOrders, item.c)) {
          if (!d.workOrders) d.workOrders = [];
          woCounterRef.current += 1;
          const wo = {
            id: `AUTO-${now.getFullYear()}-${String(woCounterRef.current).padStart(4, '0')}`,
            title: item.n,
            date: todayStr,
            priority: STATUS_PRIORITY[d.status],
            status: 'Open',
            source: 'auto'
          };
          d.workOrders = [wo, ...d.workOrders];
          created++;
          extraLogs.push(
            createAutomationLogEntry({
              now: new Date(),
              todayStr,
              sfi: item.c,
              name: item.n,
              action: `Auto WO created — ${wo.id} · Priority: ${wo.priority}`,
              result: 'success',
              eventType: 'workorder'
            })
          );
          extraAlerts.push(
            createSmartAlert({
              type: d.status === 'over' ? 'critical' : 'urgent',
              sfi: item.c,
              name: item.n,
              msg: buildServiceAlertMsg(item.n, d),
              sub: `Auto Work Order created: ${wo.id}`,
              todayStr,
              category: 'critical',
              severity: d.status
            })
          );
          alerted++;
        } else {
          skipped++;
          extraLogs.push(
            createAutomationLogEntry({
              now: new Date(),
              todayStr,
              sfi: item.c,
              name: item.n,
              action: 'Skipped auto WO — existing database open WO',
              result: 'skipped',
              eventType: 'workorder'
            })
          );
        }
      }
      const hist = d.serviceHistory || [];
      if (hist.length >= 2) {
        const keywords = [
          'vibration',
          'abnormal',
          'unusual',
          'excessive',
          'noise',
          'overheat',
          'seized',
          'leaking',
          'crack'
        ];
        const flagged = hist.slice(0, 3).filter((s) =>
          keywords.some((k) => (s.notes || '').toLowerCase().includes(k))
        );
        if (flagged.length >= 2 && !skipPredictionSfi.has(item.c)) {
          skipPredictionSfi.add(item.c);
          const kw =
            keywords.find((k) => flagged.some((s) => (s.notes || '').toLowerCase().includes(k))) || 'abnormal';
          alerted++;
          extraLogs.push(
            createAutomationLogEntry({
              now: new Date(),
              todayStr,
              sfi: item.c,
              name: item.n,
              action: `Abnormal frequency detected: ${kw}`,
              result: 'success',
              eventType: 'prediction'
            })
          );
          extraAlerts.push(
            createSmartAlert({
              type: 'prediction',
              sfi: item.c,
              name: item.n,
              msg: `${item.n} showing ${kw} pattern — ${flagged.length} consecutive entries flagged`,
              sub: 'Review recommended · Chief Engineer notified',
              todayStr,
              category: 'prediction',
              severity: 'warning'
            })
          );
        }
      }
      collectCertAlerts(item, d, todayStr, existingCertKeys, extraAlerts, extraLogs);
    });

    const predAlerts = [];
    const predLogs = [];
    appendPredictionAlerts(next, items, todayStr, predAlerts, predLogs, skipPredictionSfi);
    alerted += predAlerts.length;
    extraAlerts.push(...predAlerts);
    extraLogs.push(...predLogs);

    setEqData(next);

    if (extraAlerts.length) {
      setSmartAlerts((prev) => [...extraAlerts, ...prev]);
    }
    if (extraLogs.length) {
      setAutomationLog((prev) => [...extraLogs, ...prev]);
    }
    toast.success(
      `Automation check complete — ${created} WO${created !== 1 ? 's' : ''} created, ${alerted} alert${
        alerted !== 1 ? 's' : ''
      } generated, ${skipped} skipped`
    );
  }, [items, smartAlerts, collectCertAlerts, appendPredictionAlerts, apiWorkOrders, eqData]);

  useEffect(() => {
    const t = setTimeout(() => runAutoCheck(), 800);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- initial demo automation only on mount
  }, []);

  const openAddModal = (parentCode) => {
    setAddModalParentCode(parentCode);
    setEquipModalMode(parentCode ? 'child' : 'root');
    const targetCode = parentCode || curCode || '';
    const targetItem = items.find((i) => i.c === targetCode);
    setEquipForm({
      sfi: parentCode || '',
      name: '',
      mfr: '',
      serial: '',
      install: '',
      hrs: '',
      itype: 'days',
      ival: '',
      lsvc: '',
      lhrs: '',
      notes: ''
    });
    setModalExtraFields(targetItem && eqData[targetCode]?.extraFields ? { ...eqData[targetCode].extraFields } : {});
    setAddModalOpen(true);
  };

  const openEdit = () => {
    if (!curCode) return;
    const item = items.find((i) => i.c === curCode);
    if (!item) return;
    const d = eqData[curCode] || {};
    setAddModalParentCode(null);
    setEquipModalMode('edit');
    setEquipForm({
      sfi: curCode,
      name: d.customName || item.n,
      mfr: d.mfr || '',
      serial: d.serial || '',
      install: d.installDate || '',
      hrs: d.runningHours || '',
      itype: d.intervalType || 'days',
      ival: d.intervalVal || '',
      lsvc: d.lastService || '',
      lhrs: d.lastSvcHrs || '',
      notes: d.notes || ''
    });
    setModalExtraFields(d.extraFields ? { ...d.extraFields } : {});
    setAddModalOpen(true);
  };

  const saveEquip = () => {
    if (!pmsStateLoaded) {
      toast.error('Please wait while PMS data is loading.');
      return;
    }
    const code = equipForm.sfi.trim();
    if (!code) {
      toast.error('SFI code is required');
      return;
    }
    setEqData((prev) => {
      const d = { ...(prev[code] || {}) };
      d.customName = equipForm.name;
      d.mfr = equipForm.mfr;
      d.serial = equipForm.serial;
      d.runningHours = equipForm.hrs;
      d.installDate = equipForm.install;
      d.intervalType = equipForm.itype;
      d.intervalVal = equipForm.ival;
      d.lastService = equipForm.lsvc;
      d.lastSvcHrs = equipForm.lhrs;
      d.notes = equipForm.notes;
      d.extraFields = { ...modalExtraFields };
      d.status = calcStatus(d);
      void persistEquipmentState(code, d);
      return { ...prev, [code]: d };
    });
    setAddModalOpen(false);
    setCurCode(code);
    toast.success('Equipment saved');
  };

  const openSvc = () => {
    if (!curCode) return;
    const d = eqData[curCode] || {};
    setSvcForm({
      date: new Date().toISOString().split('T')[0],
      hrs: d.runningHours || '',
      type: 'Routine Inspection',
      by: '',
      notes: '',
      ndate: '',
      nhrs: ''
    });
    setSvcModalOpen(true);
  };

  const saveSvc = () => {
    if (!pmsStateLoaded) {
      toast.error('Please wait while PMS data is loading.');
      return;
    }
    if (!curCode) return;
    setEqData((prev) => {
      const d = { ...(prev[curCode] || {}) };
      if (!d.serviceHistory) d.serviceHistory = [];
      const nextServiceDate = svcForm.ndate ? svcForm.ndate : undefined;
      const parsedNextHrs = svcForm.nhrs === '' || svcForm.nhrs == null ? undefined : parseInt(svcForm.nhrs, 10);
      const nextServiceHrs = parsedNextHrs == null || Number.isNaN(parsedNextHrs) ? undefined : parsedNextHrs;
      const entry = {
        date: svcForm.date,
        hrs: parseInt(svcForm.hrs, 10) || 0,
        type: svcForm.type,
        by: svcForm.by,
        notes: svcForm.notes,
        nextServiceDate,
        nextServiceHrs
      };
      d.serviceHistory = [entry, ...d.serviceHistory];
      d.lastService = entry.date;
      d.runningHours = entry.hrs || d.runningHours;
      d.lastSvcHrs = entry.hrs || d.lastSvcHrs;
      d.status = calcStatus(d);
      void persistEquipmentState(curCode, d);
      return { ...prev, [curCode]: d };
    });
    setSvcModalOpen(false);
    toast.success('Service entry saved');
  };

  const openCreateWorkOrderModal = () => {
    if (!pmsStateLoaded) {
      toast.error('Please wait while PMS data is loading.');
      return;
    }
    if (!curCode) return;
    if (!vesselId) {
      toast.error('Link a vessel to your account to save work orders to the database.');
      return;
    }
    setWoModalTask(null);
    setWoModalOpen(true);
  };

  /** Quick WO on current SFI — persisted to API so client Maintenance Work Orders portal lists it. */
  const createWorkOrderAuto = async () => {
    if (!pmsStateLoaded) {
      toast.error('Please wait while PMS data is loading.');
      return;
    }
    if (!curCode) return;
    const item = items.find((i) => i.c === curCode);
    if (!item) return;
    if (!vesselId) {
      toast.error('Link a vessel to your account to save work orders to the database.');
      return;
    }
    const today = new Date().toISOString().split('T')[0];
    const due = new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0];
    try {
      await api.post('/maintenance/work-orders', {
        vessel: vesselId,
        pmsSfiCode: curCode,
        title: `Scheduled Maintenance — ${item.n}`.slice(0, 100),
        description: `Quick schedule from PMS equipment tree — ${item.n} (SFI ${curCode}).`.slice(0, 1000),
        priority: 'Medium',
        dueDate: due,
        plannedDate: today,
        assignedTo: [],
        pmsMetadata: {
          source: 'auto',
          jobType: 'Maintenance',
          triggerReason: 'PMS equipment tree — quick schedule',
          remarks: '',
          uiPriorityLabel: 'Routine',
          evidenceRequired: 'As per vessel PMS',
          responsibleRole: 'Chief Engineer',
          accountableRole: 'Master',
          consulted: '',
          informed: ''
        }
      });
      toast.success('Work order saved — visible on client Maintenance Work Orders');
      await loadPmsWorkOrders();
      setDetailTab('workorders');
    } catch (e) {
      toast.error(e.response?.data?.message || 'Could not create work order');
    }
  };

  const uploadWoClosureFile = async (file) => {
    const fd = new FormData();
    fd.append('file', file);
    const { data } = await api.post('/maintenance/work-orders/upload', fd, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return data?.url;
  };

  const openInvestigateClose = (w) => {
    const isCritical = w.priorityRaw === 'Critical' || w.priority === 'Critical';
    const approvalOk = !isCritical || w.clientApproval?.status === 'Approved';
    const isActive =
      approvalOk &&
      (w.status === 'Open' || w.status === 'In Progress' || w.status === 'Overdue' || w.status === 'Evidence Required');
    if (!isActive || closingWoKey || investigateSubmitting) return;
    setWoPendingClose(w);
    setInvestigateNotes('');
    setInvestigatePhotoFiles([]);
    setInvestigateReportFiles([]);
    setInvestigateOrbRef('');
    setInvestigatePtwRef('');
    setInvestigateClassAttendance(false);
    setInvestigateModalOpen(true);
  };

  const getClientMessages = (wo) => {
    if (!wo || wo.source !== 'database') return [];
    const history = Array.isArray(wo.history) ? wo.history : [];
    const fromHistory = history
      .filter((h) => {
        const action = String(h?.action || '').toLowerCase();
        const note = String(h?.details?.note || '').trim();
        return action.startsWith('client ') && !!note;
      })
      .map((h) => {
        const action = String(h?.action || '').toLowerCase();
        return {
          note: String(h?.details?.note || '').trim(),
          status: action.includes('approved') ? 'Approved' : action.includes('rejected') ? 'Rejected' : 'Client',
          at: h?.timestamp || null
        };
      });
    if (fromHistory.length > 0) return fromHistory;
    const fallbackNote = String(wo?.clientApproval?.decisionNote || '').trim();
    if (!fallbackNote) return [];
    return [
      {
        note: fallbackNote,
        status: wo?.clientApproval?.status || 'Client',
        at: wo?.clientApproval?.decidedAt || null
      }
    ];
  };

  const getClientMessageCount = (wo) => {
    if (!wo || wo.source !== 'database') return 0;
    return getClientMessages(wo).length;
  };

  const openClientMessageModal = (wo) => {
    if (!wo) return;
    const messages = getClientMessages(wo);
    if (!messages.length) {
      toast.error('No client message available for this work order.');
      return;
    }
    setClientMessageWo(wo);
  };

  const handleWoProgressAction = async (w) => {
    if (!w || !w._id || w.source !== 'database') return;
    const isCritical = w.priorityRaw === 'Critical' || w.priority === 'Critical';
    const approvalOk = !isCritical || w.clientApproval?.status === 'Approved';
    if (!approvalOk) {
      toast.error('Client approval is pending. Execution is locked.');
      return;
    }

    let nextStatus = '';
    if (w.status === 'Approved' || w.status === 'Open' || w.status === 'Overdue') nextStatus = 'In Progress';
    else if (w.status === 'In Progress') nextStatus = 'Evidence Required';
    else if (w.status === 'Evidence Required') {
      openInvestigateClose(w);
      return;
    }
    if (!nextStatus) return;

    try {
      setClosingWoKey(w._id || w.id);
      await api.patch(`/maintenance/work-orders/${w._id}/status`, { status: nextStatus });
      toast.success(`Work order moved to ${nextStatus}`);
      await loadPmsWorkOrders();
    } catch (e) {
      toast.error(e.response?.data?.message || 'Could not update work order status');
    } finally {
      setClosingWoKey(null);
    }
  };

  const submitInvestigateClose = async () => {
    const w = woPendingClose;
    if (!w) return;
    const notes = investigateNotes.trim();
    if (!notes) {
      toast.error('Please add investigation notes.');
      return;
    }
    if (investigateReportFiles.length > 5) {
      toast.error('Advance reports: maximum 5 files.');
      return;
    }

    const rowKey = w._id || w.id;
    setInvestigateSubmitting(true);
    setClosingWoKey(rowKey);
    try {
      if (w.source === 'database' && w._id) {
        const photoUrls = await Promise.all((investigatePhotoFiles || []).map((f) => uploadWoClosureFile(f)));
        const reportUrls = await Promise.all((investigateReportFiles || []).map((f) => uploadWoClosureFile(f)));
        await api.patch(`/maintenance/work-orders/${w._id}/status`, {
          status: 'Closed',
          completionNotes: notes,
          investigationPhotoUrls: photoUrls.filter(Boolean),
          advanceReportUrls: reportUrls.filter(Boolean),
          orbReference: investigateOrbRef || '',
          ptwReference: investigatePtwRef || '',
          classSurveyAttendanceConfirmed: !!investigateClassAttendance
        });
        toast.success('Work order closed — client can view details on Maintenance Work Orders.');
        setInvestigateModalOpen(false);
        setWoPendingClose(null);
        await loadPmsWorkOrders();
      } else if (curCode) {
        setEqData((prev) => {
          const d = { ...(prev[curCode] || {}) };
          if (!d.workOrders?.length) return prev;
          d.workOrders = d.workOrders.map((wo) =>
            wo.id === w.id
              ? {
                  ...wo,
                  status: 'Closed',
                  closureInvestigation: {
                    notes,
                    photoCount: investigatePhotoFiles.length,
                    reportCount: investigateReportFiles.length
                  }
                }
              : wo
          );
          void persistEquipmentState(curCode, d);
          return { ...prev, [curCode]: d };
        });
        toast.success('Work order closed (local draft)');
        setInvestigateModalOpen(false);
        setWoPendingClose(null);
      }
    } catch (e) {
      toast.error(e.response?.data?.message || 'Could not close work order');
    } finally {
      setClosingWoKey(null);
      setInvestigateSubmitting(false);
    }
  };

  const openWoFromTask = (sfi, title) => {
    if (!pmsStateLoaded) {
      toast.error('Please wait while PMS data is loading.');
      return;
    }
    if (!vesselId) {
      toast.error('Link a vessel to your account to save work orders to the database.');
      return;
    }
    setWoModalTask({ sfi, title });
    setWoModalOpen(true);
    setDetailTab('tasks');
  };

  const unreadAlerts = smartAlerts.filter((a) => !a.read).length;
  const filteredAlerts =
    alertFilter === 'all'
      ? smartAlerts
      : smartAlerts.filter((a) => a.category === alertFilter || a.type === alertFilter);

  const readAlert = (id, sfi) => {
    setSmartAlerts((prev) => prev.map((a) => (String(a.id) === String(id) ? { ...a, read: true } : a)));
    if (sfi) {
      const item = items.find((i) => i.c === sfi);
      if (item) selectItem(item);
    }
  };

  const markAllRead = () => {
    setSmartAlerts((prev) => prev.map((a) => ({ ...a, read: true })));
  };

  const openAlertPanel = () => {
    setAlertPanelOpen((o) => !o);
    markAllRead();
  };

  const pred = ed.prediction;

  const modalTargetItem = useMemo(() => {
    const code = equipForm.sfi || addModalParentCode || curCode;
    return items.find((i) => i.c === code);
  }, [equipForm.sfi, addModalParentCode, curCode, items]);

  const interactionLocked = !VESSEL_PMS_INTERACTIONS_ENABLED;
  const lockShell = interactionLocked ? { inert: true } : {};
  const topbarActionsLocked = !TOPBAR_ACTIONS_ENABLED;
  const topbarLockShell = topbarActionsLocked ? { inert: true } : {};
  const treeAreaLocked = !VESSEL_PMS_TREE_AREA_INTERACTIVE;
  const treeLockShell = treeAreaLocked ? { inert: true } : {};
  const leftSearchFilterLocked = !LEFT_SEARCH_AND_SECTION_FILTER_ENABLED;
  const leftSearchFilterLockShell = leftSearchFilterLocked ? { inert: true } : {};

  return (
    <div className="vepms-equipment">
      <div className="topbar">
        <span className="brand">DexCentral</span>
        <span className="brand-sub">PMS — EQUIPMENT TREE</span>
        <div
          className={`top-right${interactionLocked || topbarActionsLocked ? ' vepms-interaction-locked' : ''}`}
          {...(interactionLocked ? lockShell : topbarLockShell)}
        >
          <button
            type="button"
            className="tb-btn tb-btn--run"
            onClick={() => {
              if (topbarActionsLocked) return;
              runAutoCheck();
            }}
            title="Run automation check now"
          >
            <Zap size={15} strokeWidth={2.35} className="tb-btn-icon tb-btn-icon--zap" aria-hidden />
            <span>Run Check</span>
          </button>
          <button
            type="button"
            className="tb-btn"
            onClick={() => {
              if (topbarActionsLocked) return;
              openMasterReviewPanel();
            }}
            title="Open pending master reviews"
          >
            <ClipboardCheck size={15} strokeWidth={2.2} className="tb-btn-icon" aria-hidden />
            <span>Pending Master Review</span>
          </button>
          <button
            type="button"
            className="tb-btn"
            onClick={() => {
              if (topbarActionsLocked) return;
              setAutoLogOpen(true);
            }}
            title="View automation log"
          >
            <ScrollText size={15} strokeWidth={2.25} className="tb-btn-icon" aria-hidden />
            <span>Log</span>
          </button>
          <div className="notif-wrap">
            <button
              type="button"
              className="notif-btn"
              onClick={() => {
                if (topbarActionsLocked) return;
                openAlertPanel();
              }}
              title="Smart Alerts"
              aria-label="Smart Alerts"
            >
              <Bell size={17} strokeWidth={2.2} className="notif-btn-svg" aria-hidden />
            </button>
          </div>
          <button
            type="button"
            className="tb-btn"
            onClick={() => {
              if (topbarActionsLocked) return;
              resetExpanded();
              toast.success('Tree refreshed');
            }}
            title="Refresh equipment tree"
          >
            <RefreshCw size={14} strokeWidth={2.35} className="tb-btn-icon" aria-hidden />
            <span>Refresh</span>
          </button>
          <button
            type="button"
            className="tb-btn primary"
            onClick={() => {
              if (topbarActionsLocked) return;
              openAddModal(null);
            }}
          >
            <Plus size={16} strokeWidth={2.5} className="tb-btn-icon" aria-hidden />
            <span>Add Equipment</span>
          </button>
        </div>
      </div>

      <div className={`alert-panel${alertPanelOpen ? ' show' : ''}`}>
        <div className="alert-panel-hdr">
          <span className="alert-panel-title">
            <Bell size={14} strokeWidth={2.25} aria-hidden />
            SMART ALERTS
          </span>
          <div className="alert-tabs">
            {AUTO_ALERT_CATEGORIES.map((f) => (
              <button
                key={f}
                type="button"
                className={`alert-tab${alertFilter === f ? ' active' : ''}`}
                onClick={() => setAlertFilter(f)}
              >
                {f === 'all' ? 'All' : f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
        </div>
        <div className="alert-list">
          {!filteredAlerts.length ? (
            <div className="alert-empty">
              No alerts{alertFilter !== 'all' ? ' in this category' : ''}.
            </div>
          ) : (
            filteredAlerts.map((a) => (
              <div
                key={a.id}
                className={`alert-item${a.read ? '' : ' unread'}`}
                onClick={() => readAlert(a.id, a.sfi)}
                onKeyDown={(e) => e.key === 'Enter' && readAlert(a.id, a.sfi)}
                role="button"
                tabIndex={0}
              >
                <div className={`alert-dot ${STATUS_DOT[a.type] || a.type}`} />
                <div style={{ flex: 1 }}>
                  <div className="alert-msg">{a.msg}</div>
                  <div className="alert-sub">{a.sub || `SFI: ${a.sfi}`}</div>
                  <div className="alert-time">{a.time}</div>
                </div>
              </div>
            ))
          )}
        </div>
        <div className="alert-panel-footer">
          <button type="button" className="mark-all-btn" onClick={markAllRead}>
            Mark all as read
          </button>
          <button type="button" className="mark-all-btn" onClick={() => setAlertPanelOpen(false)}>
            Close
          </button>
        </div>
      </div>

      <div
        className={`auto-log-backdrop${autoLogOpen ? ' show' : ''}`}
        aria-hidden={!autoLogOpen}
        onClick={() => setAutoLogOpen(false)}
      />
      <div
        className={`auto-log-panel${autoLogOpen ? ' show' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="auto-log-dialog-title"
      >
        <div className="auto-log-hdr">
          <span className="auto-log-title" id="auto-log-dialog-title">
            <ScrollText size={16} strokeWidth={2.25} aria-hidden />
            AUTOMATION LOG
          </span>
          <button
            type="button"
            className="auto-log-close"
            onClick={() => setAutoLogOpen(false)}
            aria-label="Close automation log"
          >
            <X size={16} strokeWidth={2.25} aria-hidden />
            Close
          </button>
        </div>
        <div className="auto-log-list">
          {!automationLog.length ? (
            <div className="auto-log-empty">
              <div className="auto-log-empty-icon" aria-hidden>
                <Zap size={22} strokeWidth={2.25} />
              </div>
              <p className="auto-log-empty-title">No automation runs yet</p>
              <p className="auto-log-empty-desc">
                When you run a check, actions and results appear in this timeline.
              </p>
              <button
                type="button"
                className="auto-log-empty-cta"
                disabled={topbarActionsLocked}
                onClick={() => {
                  if (topbarActionsLocked) return;
                  runAutoCheck();
                }}
              >
                <Zap size={15} strokeWidth={2.5} aria-hidden />
                Run check
              </button>
            </div>
          ) : (
            automationLog.map((l, i) => (
              <div key={i} className="auto-log-row">
                <span className="auto-log-time">{l.time}</span>
                <span className="auto-log-action">
                  <b style={{ color: 'var(--navy)', fontFamily: 'JetBrains Mono,monospace', fontSize: 10 }}>
                    {l.sfi}
                  </b>{' '}
                  {l.name} — {l.action}
                </span>
                <span className={`auto-log-result ${l.result}`}>{l.result}</span>
              </div>
            ))
          )}
        </div>
      </div>

      <div
        className={`overlay${masterReviewOpen ? ' show' : ''}`}
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            setMasterReviewOpen(false);
            setMasterReviewSelectedId('');
          }
        }}
      >
        <div className="modal" style={{ width: 'min(920px, 96vw)', maxHeight: '86vh', overflow: 'hidden' }}>
          <div className="modal-hdr">
            <div className="modal-title">Pending Master Review</div>
            <button
              type="button"
              className="modal-close"
              onClick={() => {
                setMasterReviewOpen(false);
                setMasterReviewSelectedId('');
              }}
              aria-label="Close"
            >
              ✕
            </button>
          </div>
          <div className="modal-body" style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 12 }}>
            <div
              style={{
                border: '1px solid var(--line)',
                borderRadius: 10,
                minHeight: 240,
                maxHeight: '66vh',
                overflowY: 'auto',
                background: '#fff'
              }}
            >
              {masterReviewLoading ? (
                <div style={{ padding: 12, fontSize: 12, color: 'var(--muted2)' }}>Loading pending reviews...</div>
              ) : !masterReviewWos.length ? (
                <div style={{ padding: 12, fontSize: 12, color: 'var(--muted2)' }}>No pending master review work orders.</div>
              ) : (
                masterReviewWos.map((wo) => {
                  const due = wo?.dueDate ? new Date(wo.dueDate).toLocaleDateString() : '—';
                  const selected = String(masterReviewSelectedId) === String(wo._id);
                  const busy = masterReviewSubmittingId === wo._id;
                  return (
                    <div
                      key={wo._id}
                      style={{
                        padding: 10,
                        borderBottom: '1px solid var(--line)',
                        background: selected ? 'rgba(59,130,246,0.08)' : '#fff'
                      }}
                    >
                      <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--text)' }}>
                        {wo.workOrderId || 'WO'} · {wo.title || 'Untitled'}
                      </div>
                      <div style={{ fontSize: 11, color: 'var(--muted2)', marginTop: 3 }}>
                        SFI {wo.pmsSfiCode || '—'} · Priority {wo.priority || '—'} · Due {due}
                      </div>
                      <div style={{ display: 'flex', gap: 6, marginTop: 8 }}>
                        <button
                          type="button"
                          className="act-btn"
                          onClick={() => setMasterReviewSelectedId(wo._id)}
                        >
                          View
                        </button>
                        <button
                          type="button"
                          className="act-btn primary"
                          disabled={busy}
                          onClick={() => handleMasterReviewDone(wo)}
                          title="Mark review done (Master countersign)"
                        >
                          {busy ? 'Submitting...' : 'Review Done'}
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            <div
              style={{
                border: '1px solid var(--line)',
                borderRadius: 10,
                padding: 12,
                background: '#fff',
                maxHeight: '66vh',
                overflowY: 'auto'
              }}
            >
              {!selectedMasterReviewWo ? (
                <p style={{ fontSize: 12, color: 'var(--muted2)', margin: 0 }}>
                  Select a work order to view complete review details.
                </p>
              ) : (
                <>
                  <div style={{ fontSize: 13, fontWeight: 700 }}>
                    {selectedMasterReviewWo.workOrderId} · {selectedMasterReviewWo.title}
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--muted2)', marginTop: 4 }}>
                    SFI {selectedMasterReviewWo.pmsSfiCode || '—'} · Status {selectedMasterReviewWo.status || '—'}
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--muted2)', marginTop: 4 }}>
                    Responsible: {selectedMasterReviewWo.pmsMetadata?.responsibleRole || '—'} · Accountable:{' '}
                    {selectedMasterReviewWo.pmsMetadata?.accountableRole || '—'}
                  </div>
                  <div style={{ marginTop: 10 }}>
                    <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--muted2)' }}>Description</div>
                    <p style={{ marginTop: 4, fontSize: 12, lineHeight: 1.5, whiteSpace: 'pre-wrap' }}>
                      {selectedMasterReviewWo.description || '—'}
                    </p>
                  </div>
                  <div style={{ marginTop: 10 }}>
                    <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--muted2)' }}>Next Step</div>
                    <p style={{ marginTop: 4, fontSize: 12, lineHeight: 1.5 }}>
                      Review done ke baad ye work order client side me <strong>View / Accept / Reject</strong> queue me
                      chala jayega.
                    </p>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      <div
        className={`breadcrumb${interactionLocked ? ' vepms-interaction-locked' : ''}`}
        {...lockShell}
      >
        <span className="bc-link">PMS (Planned Maintenance)</span>
        <span>›</span>
        <span>MANAGE VESSEL MACHINERY & SYSTEMS</span>
        <span>{bcChain}</span>
      </div>

      <div className={`layout${interactionLocked ? ' vepms-interaction-locked' : ''}`} {...lockShell}>
        <div className="left">
          <div className="left-scroll">
            <div className="panel-hdr">
              <div className="panel-title-row">
                <div className="panel-title">VESSEL SYSTEMS</div>
                {vtFilter ? (
                  <span className="panel-vt-badge" title="Vessel-type add-ons are merged into the tree on every SFI tab.">
                    <Filter size={11} strokeWidth={2.5} aria-hidden />
                    {vtFilterLabel}
                  </span>
                ) : null}
              </div>
              <div className={`search-wrap${leftSearchFilterLocked ? ' vepms-interaction-locked' : ''}`} {...leftSearchFilterLockShell}>
                <span className="si">⊛</span>
                <input
                  className="search-input"
                  placeholder="Search by name or SFI code..."
                  value={effectiveSearchQuery}
                  onChange={(e) => {
                    if (leftSearchFilterLocked) return;
                    setSearchQuery(e.target.value);
                  }}
                />
              </div>
            </div>
            <div className={`vt-row${vtMenuOpen ? ' vt-row--dd-open' : ''}`}>
              <div className="vt-lbl">Vessel Type</div>
              <div className="vt-dd" ref={vtMenuRef}>
                <button
                  type="button"
                  className={`vt-dd-trigger${vtMenuOpen ? ' open' : ''}`}
                  aria-haspopup="listbox"
                  aria-expanded={vtMenuOpen}
                  onClick={() => setVtMenuOpen((o) => !o)}
                >
                  <span className="vt-dd-trigger-text">{vtFilterLabel}</span>
                  <ChevronDown className="vt-dd-chevron" size={17} strokeWidth={2.2} aria-hidden />
                </button>
                {vtMenuOpen ? (
                  <ul className="vt-dd-menu" role="listbox">
                    {VESSEL_TYPE_OPTIONS.map((o) => (
                      <li key={o.value || 'all'} role="none">
                        <button
                          type="button"
                          role="option"
                          aria-selected={vtFilter === o.value}
                          className={`vt-dd-item${vtFilter === o.value ? ' is-selected' : ''}`}
                          onClick={() => {
                            setVtFilter(o.value);
                            setVtMenuOpen(false);
                          }}
                        >
                          <span className="vt-dd-item-label">{o.label}</span>
                          {vtFilter === o.value ? (
                            <span className="vt-dd-item-check" aria-hidden>
                              ✓
                            </span>
                          ) : null}
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
              {vtFilter ? (
                <p className="vt-row-hint">
                  Extra SFI rows for <strong>{vtFilterLabel}</strong> stay on while you switch section tabs (1–8) above.
                </p>
              ) : null}
            </div>
            <div
              className={`tree-scroll${treeAreaLocked ? ' vepms-interaction-locked' : ''}`}
              {...treeLockShell}
            >
            {searchMode ? (
              !filtered.length ? (
                <div className="no-results">No results for &quot;{searchQuery}&quot;</div>
              ) : (
                filtered.map((i) => {
                  const e = eqData[i.c] || {};
                  const st = e.status || 'none';
                  const isVT = i.vt && i.vt !== '';
                  return (
                    <div
                      key={i.c}
                      role={clickableCodes.has(i.c) ? 'button' : 'presentation'}
                      tabIndex={clickableCodes.has(i.c) ? 0 : -1}
                      title={i.n}
                      className={`tree-row tree-row--flat${curCode === i.c ? ' sel' : ''}${clickableCodes.has(i.c) ? '' : ' tree-row--locked'}`}
                      onClick={() => {
                        if (clickableCodes.has(i.c)) selectItem(i);
                      }}
                      onKeyDown={(e) => {
                        if (clickableCodes.has(i.c) && (e.key === 'Enter' || e.key === ' ')) {
                          e.preventDefault();
                          selectItem(i);
                        }
                      }}
                      aria-disabled={!clickableCodes.has(i.c)}
                    >
                      <div style={{ width: 6, flexShrink: 0 }} />
                      <div className={`sdot ${st}`} />
                      <div className={`tree-lbl lvl${i.l}`}>
                        <div className="tree-lbl-meta">
                          <span className="tc">{i.c}</span>
                          {isVT ? (
                            <span className="vt-badge">{i.vt.split(/[\s/]/)[0]}</span>
                          ) : null}
                        </div>
                        <span className="tn">{i.n}</span>
                      </div>
                    </div>
                  );
                })
              )
            ) : (
              roots.map((r) => (
                <TreeRows
                  key={r.c}
                  item={r}
                  all={filtered}
                  depth={0}
                  selectedCode={curCode}
                  onSelect={selectItem}
                  eqData={eqData}
                  expandedCodes={expandedCodes}
                  toggleExpanded={toggleExpanded}
                  searchMode={false}
                  clickableCodes={clickableCodes}
                />
              ))
            )}
            </div>
            <div className="stats-strip">
              <span>
                <span className="ss-dot" style={{ background: 'var(--green)' }} />
                Good
              </span>
              <span>
                <span className="ss-dot" style={{ background: 'var(--amber)' }} />
                Due
              </span>
              <span>
                <span className="ss-dot" style={{ background: 'var(--red)' }} />
                Overdue
              </span>
              <span>
                <span className="ss-dot" style={{ background: 'var(--border)' }} />
                No data
              </span>
              <span style={{ marginLeft: 'auto', fontSize: 10 }} id="count">
                {filtered.length.toLocaleString()} {searchMode ? 'items' : 'components'}
              </span>
            </div>
          </div>
        </div>

        <div className="right">
          <div
            className={`sfi-section-tabs${leftSearchFilterLocked ? ' vepms-interaction-locked' : ''}`}
            {...leftSearchFilterLockShell}
          >
            <div className="sfi-section-tabs-inner" role="tablist" aria-label="SFI section">
              {SFI_SECTION_TABS.map((b) => {
                const TabIcon = SFI_SECTION_TAB_ICONS[b.id];
                return (
                  <button
                    key={b.id}
                    type="button"
                    role="tab"
                    aria-selected={effectiveSecFilter === b.id}
                    className={`sfi-section-tab${effectiveSecFilter === b.id ? ' active' : ''}`}
                    onClick={() => {
                      if (leftSearchFilterLocked) return;
                      setSecFilter(b.id);
                    }}
                  >
                    {TabIcon ? (
                      <TabIcon className="sfi-section-tab-icon" size={14} strokeWidth={2.2} aria-hidden />
                    ) : null}
                    <span className="sfi-section-tab-label">{b.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
          <div className="right-body">
          {!curCode ? (
            <div className="empty-state">
              <div className="empty-state-card">
                <div className="empty-state-icon-ring" aria-hidden>
                  <div className="empty-state-icon-inner">
                    <PanelLeftOpen className="empty-state-icon" size={34} strokeWidth={1.85} />
                  </div>
                </div>
                <p className="empty-state-kicker">Planned maintenance</p>
                <h2 className="empty-state-title">Select equipment</h2>
                <p className="empty-state-desc">
                  Expand the vessel systems tree on the left, then click an SFI line to open service data, work orders,
                  and responsibilities here.
                </p>
              </div>
            </div>
          ) : shorePortalOpen ? (
            <div className="pms-shore-portal">
              <div className="pms-shore-inner">
                <header className="pms-shore-header">
                  <div className="pms-shore-header-top">
                    <div className="pms-shore-header-text">
                      <p className="pms-shore-greet">Client / shore portal</p>
                      <h1 className="pms-shore-name">
                        {vesselDisplayName ||
                          user?.fullName ||
                          user?.name ||
                          user?.email ||
                          'Shore workspace'}
                      </h1>
                      <p className="pms-shore-sub">
                        Work orders awaiting shore action — step{' '}
                        {flowStep === 6 ? '6 · Shore escalation' : '7 · Shore approval'}.
                      </p>
                    </div>
                    <div className="pms-shore-datepill">
                      <Calendar className="pms-shore-datepill-icon" size={16} strokeWidth={2} aria-hidden />
                      <span>
                        {new Date().toLocaleDateString(undefined, {
                          weekday: 'long',
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric'
                        })}
                      </span>
                    </div>
                  </div>
                </header>
                <div className="pms-shore-stats" role="list">
                  <div
                    className="pms-shore-stat"
                    role="listitem"
                    style={{ '--shore-accent': '#3b82f6', '--shore-num': '#1d4ed8' }}
                  >
                    <div className="pms-shore-stat-num">—</div>
                    <div className="pms-shore-stat-lbl">Available Crew</div>
                  </div>
                  <div
                    className="pms-shore-stat"
                    role="listitem"
                    style={{ '--shore-accent': '#f43f5e', '--shore-num': '#be123c' }}
                  >
                    <div className="pms-shore-stat-num">—</div>
                    <div className="pms-shore-stat-lbl">Shortlisted</div>
                  </div>
                  <div
                    className="pms-shore-stat"
                    role="listitem"
                    style={{ '--shore-accent': '#f59e0b', '--shore-num': '#b45309' }}
                  >
                    <div className="pms-shore-stat-num">{shoreQueueWos.length}</div>
                    <div className="pms-shore-stat-lbl">WOs awaiting approval</div>
                  </div>
                  <div
                    className="pms-shore-stat"
                    role="listitem"
                    style={{ '--shore-accent': '#22c55e', '--shore-num': '#15803d' }}
                  >
                    <div className="pms-shore-stat-num">0</div>
                    <div className="pms-shore-stat-lbl">Approved this week</div>
                  </div>
                </div>
                <div className="pms-shore-grid">
                  <div className="pms-shore-card pms-shore-card--queue">
                    <div className="pms-shore-card-head">
                      <span className="pms-shore-dot" aria-hidden />
                      <h2 className="pms-shore-card-title">Pending work order approvals</h2>
                    </div>
                    <div className="pms-shore-card-body">
                    {!vesselId ? (
                      <p className="pms-shore-empty">Link a vessel to load the approval queue.</p>
                    ) : shoreQueueLoading ? (
                      <p className="pms-shore-empty">Loading…</p>
                    ) : !shoreQueueWos.length ? (
                      <p className="pms-shore-empty">
                        No open PMS work orders in this queue. Create a work order with Shore Superintendent or Management
                        as accountable, or any open WO with an SFI code.
                      </p>
                    ) : (
                      shoreQueueWos.map((wo) => {
                        const due = wo.dueDate
                          ? new Date(wo.dueDate).toLocaleDateString(undefined, {
                              day: '2-digit',
                              month: 'short',
                              year: 'numeric'
                            })
                          : '—';
                        const resp = wo.pmsMetadata?.responsibleRole || '—';
                        const acc = wo.pmsMetadata?.accountableRole || '—';
                        const priLabel = wo.pmsMetadata?.uiPriorityLabel || wo.priority || '—';
                        const priCrit = priLabel === 'Critical' || wo.priority === 'Critical';
                        return (
                          <div key={wo._id} className="pms-shore-approval-row">
                            <div className="pms-shore-wo-info">
                              <div className="pms-shore-wo-title">
                                {wo.workOrderId} ·{' '}
                                <span className={priCrit ? 'pms-shore-pri pms-shore-pri--crit' : 'pms-shore-pri'}>
                                  {priLabel}
                                </span>
                              </div>
                              <div className="pms-shore-wo-meta">
                                {wo.title} · SFI {wo.pmsSfiCode} · Due {due} · Responsible: {resp} · Accountable: {acc}
                              </div>
                            </div>
                            <div className="pms-shore-wo-btns">
                              <span className="badge ba">Client Action Required</span>
                            </div>
                          </div>
                        );
                      })
                    )}
                    </div>
                  </div>
                  <div className="pms-shore-card pms-shore-card--hint">
                    <div className="pms-shore-card-head">
                      <span className="pms-shore-dot pms-shore-dot--blue" aria-hidden />
                      <h2 className="pms-shore-card-title">Recent activity</h2>
                    </div>
                    <div className="pms-shore-card-body">
                      <p className="pms-shore-hint">
                        Approve/Reject is available only in <strong>Client Portal</strong> (Maintenance Dashboard).
                        Vessel portal is read-only for shore review queue. Use <strong>Back to Vessel PMS</strong> to
                        return to the selected equipment.
                      </p>
                    </div>
                  </div>
                </div>
                <button type="button" className="pms-shore-back" onClick={leaveShorePortal}>
                  <ArrowLeft className="pms-shore-back-icon" size={16} strokeWidth={2} aria-hidden />
                  Back to Vessel PMS
                </button>
              </div>
            </div>
          ) : (
            <div className="detail show">
              <div className="det-hdr">
                <div>
                  <div className="det-title">{ed.customName || selectedItem?.n}</div>
                  <div className="det-meta">
                    SFI {selectedItem?.c} | MFR: {ed.mfr || 'Not specified'} | SN: {ed.serial || 'Not specified'}
                  </div>
                </div>
                <div className="det-acts">
                  <button
                    type="button"
                    className="act-btn"
                    onClick={openEdit}
                    disabled={!curCode || !clickableCodes.has(curCode)}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className="act-btn"
                    onClick={openSvc}
                    disabled={!curCode || !clickableCodes.has(curCode)}
                  >
                    + Service Entry
                  </button>
                  <button
                    type="button"
                    className="act-btn"
                    onClick={() => openAddModal(curCode)}
                    disabled={!curCode || !clickableCodes.has(curCode)}
                  >
                    Create Child
                  </button>
                  <button
                    type="button"
                    className="act-btn primary"
                    onClick={openCreateWorkOrderModal}
                    title="Full form — saved to database"
                  >
                    Create Work Order
                  </button>
                  <button
                    type="button"
                    className="act-btn"
                    onClick={createWorkOrderAuto}
                    title="Instant draft on this SFI (PMS equipment state)"
                  >
                    Auto
                  </button>
                </div>
              </div>
              {(() => {
                const shorePhase = flowStep >= 6 && flowStep <= 7;
                const stepDone = (n) => {
                  if (!curCode) return false;
                  if (n === 1) return true;
                  if (shorePhase) return n >= 2 && n <= 5;
                  return n < flowStep;
                };
                const stepShore = (n) => shorePhase && (n === 6 || n === 7);
                const stepActive = (n) =>
                  !!curCode && !stepDone(n) && !stepShore(n) && n === flowStep;
                const stepDot = (n) => (stepDone(n) ? '✓' : String(n));
                const connectorDone = (stepBefore) => !!curCode && flowStep > stepBefore;
                return (
                  <div className="flow-stepper" role="navigation" aria-label="Work order workflow">
                    {WO_FLOW_STEPS.map((s, idx) => (
                      <React.Fragment key={s.n}>
                        <button
                          type="button"
                          className={`flow-step${stepDone(s.n) ? ' done' : ''}${stepShore(s.n) ? ' shore' : ''}${
                            stepActive(s.n) ? ' active' : ''
                          }`}
                          onClick={() => goFlowStep(s.n)}
                        >
                          <div className="flow-step-dot">{stepDot(s.n)}</div>
                          <div className="flow-step-lbl">{s.label}</div>
                        </button>
                        {idx < WO_FLOW_STEPS.length - 1 ? (
                          <div className={`flow-step-line${connectorDone(s.n) ? ' done' : ''}`} />
                        ) : null}
                      </React.Fragment>
                    ))}
                  </div>
                );
              })()}
              <div className="hrs-block">
                <div>
                  <div className="hrs-val">{ed.runningHours ? parseInt(ed.runningHours, 10).toLocaleString() : '—'}</div>
                  <div className="hrs-lbl">RUNNING HOURS</div>
                </div>
                <div className="hrs-next">
                  <div className="hrs-nv">{nextServiceText}</div>
                  <div className="hrs-nl">NEXT SERVICE IN</div>
                </div>
                <div className="hrs-next">
                  <div className="hrs-nv">{ed.lastService || '—'}</div>
                  <div className="hrs-nl">LAST SERVICE</div>
                </div>
                <div className="hrs-st">
                  <div className="hrs-sv" style={{ color: stC[statusKey] || '#fff' }}>
                    {stMap[statusKey] || 'NO DATA'}
                  </div>
                  <div className="hrs-sl">STATUS</div>
                </div>
              </div>
              <div className="tabs" role="tablist" aria-label="Equipment detail sections">
                {[
                  { id: 'overview', label: 'Overview' },
                  { id: 'tasks', label: 'Maintenance Tasks' },
                  { id: 'responsibilities', label: 'Responsibilities' },
                  { id: 'service', label: 'Service History' },
                  { id: 'children', label: 'Child Components' },
                  { id: 'workorders', label: 'Work Orders' }
                ].map((t) => {
                  const barDisabled = !!t.tabBarNonInteractive;
                  return (
                    <div
                      key={t.id}
                      role="tab"
                      aria-selected={detailTab === t.id}
                      aria-disabled={barDisabled}
                      tabIndex={barDisabled ? -1 : 0}
                      className={`tab${detailTab === t.id ? ' active' : ''}${barDisabled ? ' tab--bar-disabled' : ''}`}
                      onClick={() => {
                        if (barDisabled) return;
                        setDetailTab(t.id);
                      }}
                      onKeyDown={(e) => {
                        if (barDisabled) return;
                        if (e.key === 'Enter' || e.key === ' ') setDetailTab(t.id);
                      }}
                    >
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                        {t.label}
                        {t.id === 'workorders' && activeWorkOrderMessageCount > 0 ? (
                          <span
                            style={{
                              fontSize: 10,
                              fontWeight: 700,
                              minWidth: 18,
                              height: 18,
                              padding: '0 6px',
                              borderRadius: 999,
                              display: 'inline-flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              background: 'rgba(13, 148, 136, 0.14)',
                              color: '#0f766e'
                            }}
                            title={`Total notifications: ${activeWorkOrderMessageCount}`}
                          >
                            {activeWorkOrderMessageCount > 99 ? '99+' : activeWorkOrderMessageCount}
                          </span>
                        ) : null}
                      </span>
                    </div>
                  );
                })}
              </div>

              {detailTab === 'overview' && (
                <div id="t-overview">
                  <div className="stats-row">
                    <div className="sc t">
                      <div className="sc-lbl">Service Status</div>
                      <div style={{ marginTop: 4 }}>
                        {statusKey === 'good' && <span className="badge bg">GOOD</span>}
                        {statusKey === 'due' && <span className="badge ba">DUE SOON</span>}
                        {statusKey === 'urgent' && <span className="badge bo">URGENT</span>}
                        {statusKey === 'over' && <span className="badge br">OVERDUE</span>}
                        {statusKey === 'none' && <span className="badge bb">NO DATA</span>}
                      </div>
                    </div>
                    <div className="sc g">
                      <div className="sc-lbl">Last Service</div>
                      <div className="sc-val">{ed.lastService || '—'}</div>
                    </div>
                    <div className="sc a">
                      <div className="sc-lbl">Service Interval</div>
                      <div className="sc-val">
                        {ed.intervalVal ? ed.intervalVal + (ed.intervalType === 'hours' ? ' hrs' : ' days') : '—'}
                      </div>
                    </div>
                    <div className="sc b">
                      <div className="sc-lbl">Installation Date</div>
                      <div className="sc-val">{ed.installDate || '—'}</div>
                    </div>
                  </div>
                  <div className="card">
                    <div className="card-hdr">
                      <div className="card-title">Equipment Details</div>
                    </div>
                    <div className="card-body">
                      <div className="fg2" style={{ marginBottom: 10 }}>
                        <div className="fi">
                          <div className="fi-lbl">SFI Code</div>
                          <div className="fi-val mono">{selectedItem?.c}</div>
                        </div>
                        <div className="fi">
                          <div className="fi-lbl">SFI Level</div>
                          <div className="fi-val">{LVL_NAMES[selectedItem?.l] || '—'}</div>
                        </div>
                        <div className="fi">
                          <div className="fi-lbl">Manufacturer (MFR)</div>
                          <div className="fi-val">{ed.mfr || '—'}</div>
                        </div>
                        <div className="fi">
                          <div className="fi-lbl">Model / Serial No.</div>
                          <div className="fi-val mono">{ed.serial || '—'}</div>
                        </div>
                        <div className="fi">
                          <div className="fi-lbl">Parent Component</div>
                          <div className="fi-val">
                            {parItem ? `${selectedItem.p} — ${parItem.n}` : 'None (Top Level)'}
                          </div>
                        </div>
                        <div className="fi">
                          <div className="fi-lbl">Running Hours</div>
                          <div className="fi-val mono">
                            {ed.runningHours ? `${parseInt(ed.runningHours, 10).toLocaleString()} hrs` : '—'}
                          </div>
                        </div>
                        <div className="fi">
                          <div className="fi-lbl">SFI Section</div>
                          <div className="fi-val">{SEC_NAMES[selectedItem?.c[0]] || '—'}</div>
                        </div>
                        <div className="fi">
                          <div className="fi-lbl">Vessel Type</div>
                          <div className="fi-val">{selectedItem?.vt || 'All Vessels'}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <SectionFormCard form={getForm(selectedItem)} ed={ed} />
                  {pred ? (
                    <div className="pred-card">
                      <div className="pred-hdr">
                        <span className="pred-icon">🔮</span>
                        <span className="pred-title">MAINTENANCE PREDICTION</span>
                      </div>
                      <div className="pred-body">
                        Based on repair history, next maintenance event predicted{' '}
                        {pred.daysUntil > 0
                          ? `in approximately ${pred.daysUntil} days (${pred.predictedDate})`
                          : `may be overdue — ${Math.abs(pred.daysUntil)} days past predicted date`}
                        . Average interval: {pred.avg} days.
                      </div>
                      <div className="pred-conf">Confidence: {pred.confidence}</div>
                    </div>
                  ) : null}
                  <div className="card">
                    <div className="card-hdr">
                      <div className="card-title">Resources & Notes</div>
                    </div>
                    <div className="card-body">
                      <div style={{ display: 'flex', gap: 8, marginBottom: 10 }}>
                        <button type="button" className="act-btn" style={{ fontSize: 10 }}>
                          📎 View Manuals
                        </button>
                        <button type="button" className="act-btn" style={{ fontSize: 10 }}>
                          🔧 Service History
                        </button>
                        <button
                          type="button"
                          className="act-btn"
                          style={{
                            fontSize: 10,
                            ...(sfiSparesOpen
                              ? { borderColor: 'var(--accent, #3b82f6)', background: 'var(--sel)' }
                              : {})
                          }}
                          onClick={() => {
                            if (!vesselId) {
                              toast.error('Vessel not loaded');
                              return;
                            }
                            if (!selectedItem?.c) {
                              toast.error('Select equipment in the tree first');
                              return;
                            }
                            setSfiSparesOpen((o) => !o);
                          }}
                        >
                          📦 Spare Parts
                        </button>
                      </div>
                      <div
                        style={{
                          fontSize: 11,
                          color: 'var(--muted)',
                          fontStyle: 'italic',
                          lineHeight: 1.5
                        }}
                      >
                        {ed.notes || 'No technical notes added.'}
                      </div>
                      {sfiSparesOpen && selectedItem?.c ? (
                        <div
                          style={{
                            marginTop: 12,
                            borderTop: '1px solid var(--border, rgba(255,255,255,0.08))',
                            paddingTop: 10
                          }}
                        >
                          <div
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              gap: 8,
                              marginBottom: 8,
                              flexWrap: 'wrap'
                            }}
                          >
                            <div style={{ fontSize: 11, fontWeight: 600 }}>
                              Spare parts (SFI {selectedItem.c})
                            </div>
                            <button
                              type="button"
                              className="act-btn"
                              style={{ fontSize: 10 }}
                              onClick={() => navigate('/vessel/pms/spare-parts')}
                            >
                              Open full inventory
                            </button>
                          </div>
                          {sfiSparesLoading ? (
                            <div style={{ fontSize: 11, color: 'var(--muted)' }}>Loading…</div>
                          ) : !sfiSparesRows.length ? (
                            <div style={{ fontSize: 11, color: 'var(--muted)', fontStyle: 'italic' }}>
                              No spare parts in inventory for this SFI.
                            </div>
                          ) : (
                            <div style={{ overflowX: 'auto', maxHeight: 280, overflowY: 'auto' }}>
                              <table className="ctbl" style={{ fontSize: 10 }}>
                                <thead>
                                  <tr>
                                    <th>Part name</th>
                                    <th>Part no.</th>
                                    <th>SFI</th>
                                    <th>Criticality</th>
                                    <th>On board</th>
                                    <th>Min</th>
                                    <th>Unit</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {sfiSparesRows.map((row) => (
                                    <tr key={row._id || `${row.partNumber}-${row.sfiCode}`}>
                                      <td className="ctbl-component">{row.partName || row.name || '—'}</td>
                                      <td className="ctbl-code mono">{row.partNumber || '—'}</td>
                                      <td className="ctbl-code">{row.sfiCode || row.sfi || '—'}</td>
                                      <td>{row.criticality || '—'}</td>
                                      <td className="mono">{row.onBoardQty ?? '—'}</td>
                                      <td className="mono">{row.minStock ?? '—'}</td>
                                      <td>{row.unit || '—'}</td>
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          )}
                        </div>
                      ) : null}
                    </div>
                  </div>
                </div>
              )}

              {detailTab === 'tasks' && (
                <div id="t-tasks">
                  <div className="pms-mt-filters">
                    <input
                      className="pms-mt-inp"
                      placeholder="Search tasks or roles…"
                      value={mtFilter}
                      onChange={(e) => setMtFilter(e.target.value)}
                    />
                  </div>
                  <div className="card">
                    <div className="card-hdr">
                      <div className="card-title">Maintenance tasks — this branch</div>
                    </div>
                    <div className="card-body" style={{ padding: 0 }}>
                      <table className="ctbl">
                        <thead>
                          <tr>
                            <th>SFI</th>
                            <th>Task</th>
                            <th>Interval</th>
                            <th>Responsible</th>
                            <th>Risk</th>
                            <th>Evidence</th>
                            <th />
                          </tr>
                        </thead>
                        <tbody>
                          {!filteredMaintTasks.length ? (
                            <tr>
                              <td colSpan={7} className="ctbl-empty">
                                No tasks in scope.
                              </td>
                            </tr>
                          ) : (
                            filteredMaintTasks.map((row) => {
                              const riskBadge =
                                row.risk === 'Critical' ? 'br' : row.risk === 'Essential' ? 'bo' : 'bg';
                              return (
                                <tr key={row.sfi} style={row.isMain ? { background: 'var(--sel)' } : undefined}>
                                  <td className="ctbl-code">{row.sfi}</td>
                                  <td className="ctbl-component">
                                    {row.isMain ? <b>{row.title}</b> : row.title}
                                  </td>
                                  <td>{row.interval}</td>
                                  <td>
                                    <span
                                      className={
                                        row.responsible === 'Chief Engineer' ? 'pms-role pms-role--ce' : 'pms-role'
                                      }
                                    >
                                      {row.responsible}
                                    </span>
                                  </td>
                                  <td>
                                    <span className={`badge ${riskBadge}`}>{row.risk}</span>
                                  </td>
                                  <td style={{ fontSize: 10, color: 'var(--muted2)' }}>{row.evidence}</td>
                                  <td className="ctbl-action">
                                    <button
                                      type="button"
                                      className="act-btn primary"
                                      style={{ fontSize: 10 }}
                                      onClick={() => openWoFromTask(row.sfi, row.title)}
                                    >
                                      WO
                                    </button>
                                  </td>
                                </tr>
                              );
                            })
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {detailTab === 'responsibilities' && (
                <div id="t-resp" className="pms-resp-tab">
                  <div className="pms-mt-filters pms-resp-filters">
                    <input
                      className="pms-mt-inp pms-resp-search"
                      placeholder="Search tasks or roles…"
                      value={respFilter}
                      onChange={(e) => setRespFilter(e.target.value)}
                    />
                  </div>
                  <div className="card pms-resp-card">
                    <div className="card-hdr pms-resp-card-hdr">
                      <div className="card-title pms-resp-card-title">Responsibility matrix — tasks in scope</div>
                    </div>
                    <div className="card-body pms-resp-card-body" style={{ overflowX: 'auto' }}>
                      <table className="pms-raci-table">
                        <thead>
                          <tr>
                            <th className="pms-raci-th-sfi">SFI</th>
                            <th>Task</th>
                            <th>Assigned role</th>
                            <th>Shipboard</th>
                            <th className="pms-raci-th-center">R</th>
                            <th className="pms-raci-th-center">A</th>
                            <th className="pms-raci-th-center">C</th>
                            <th className="pms-raci-th-center">I</th>
                            <th className="pms-raci-confirm-th">Confirmed</th>
                          </tr>
                        </thead>
                        <tbody>
                          {maintenanceTaskRows
                            .filter((r) => {
                              const q = respFilter.toLowerCase().trim();
                              if (!q) return true;
                              return (
                                r.sfi.toLowerCase().includes(q) ||
                                r.title.toLowerCase().includes(q) ||
                                r.responsible.toLowerCase().includes(q)
                              );
                            })
                            .map((row) => {
                              const isEng = row.responsible === 'Chief Engineer';
                              const shipboard = isEng ? 'Engine' : 'Deck';
                              return (
                                <tr key={row.sfi}>
                                  <td className="pms-raci-sfi">{row.sfi}</td>
                                  <td className="pms-raci-task">
                                    {row.isMain ? <strong>{row.title}</strong> : row.title}
                                  </td>
                                  <td>
                                    <span className={isEng ? 'pms-role pms-role--ce' : 'pms-role'}>
                                      {row.responsible}
                                    </span>
                                  </td>
                                  <td className="pms-raci-ship">{shipboard}</td>
                                  <td className="pms-raci-td-center">
                                    <span className="pms-raci-cell pms-raci-r">R</span>
                                  </td>
                                  <td className="pms-raci-td-center">
                                    <span className="pms-raci-cell pms-raci-a">A</span>
                                  </td>
                                  <td className="pms-raci-td-center">
                                    {isEng ? (
                                      <span className="pms-raci-cell pms-raci-c">C</span>
                                    ) : (
                                      <span className="pms-raci-dash">—</span>
                                    )}
                                  </td>
                                  <td className="pms-raci-td-center">
                                    <span className="pms-raci-cell pms-raci-i">I</span>
                                  </td>
                                  <td className="pms-raci-confirm-td">
                                    <input
                                      type="checkbox"
                                      className="pms-raci-confirm-cb"
                                      checked={!!eqData[row.sfi]?.raciConfirmed}
                                      onChange={(e) =>
                                        setRaciConfirmedForSfi(row.sfi, e.target.checked)
                                      }
                                      aria-label={`Confirmed ${row.sfi}`}
                                    />
                                  </td>
                                </tr>
                              );
                            })}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {detailTab === 'service' && (
                <div id="t-service">
                  <div className="card">
                    <div className="card-hdr">
                      <div className="card-title">Service History</div>
                      <button type="button" className="act-btn" style={{ fontSize: 10 }} onClick={openSvc}>
                        + Add Service
                      </button>
                    </div>
                    <div className="card-body">
                      {!ed.serviceHistory?.length ? (
                        <div style={{ textAlign: 'center', padding: 18, color: 'var(--muted2)', fontSize: 11 }}>
                          No service records yet.
                        </div>
                      ) : (
                        ed.serviceHistory.map((s, idx) => (
                          <div key={idx} className="svc-row">
                            <div className="svc-date">{s.date}</div>
                            <div className="svc-info">
                              <div className="svc-title">{s.type}</div>
                              <div className="svc-meta">
                                {s.by || 'Unknown'}
                                {s.notes ? ` · ${s.notes.substring(0, 80)}` : ''}
                              </div>
                            </div>
                            <div className="svc-hrs">{s.hrs ? `${s.hrs.toLocaleString()} hrs` : '—'}</div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                </div>
              )}

              {detailTab === 'children' && (
                <div id="t-children">
                  <div className="card">
                    <div className="card-hdr">
                      <div className="card-title">Child Components ({childrenList.length})</div>
                    </div>
                    <table className="ctbl">
                      <thead>
                        <tr>
                          <th>SFI Code</th>
                          <th>Component</th>
                          <th>Level</th>
                          <th>Status</th>
                          <th>Last Service</th>
                          <th />
                        </tr>
                      </thead>
                      <tbody>
                        {!childrenList.length ? (
                          <tr>
                            <td colSpan={6} className="ctbl-empty">
                              No child components.
                            </td>
                          </tr>
                        ) : (
                          childrenList.map((c) => {
                            const ced = eqData[c.c] || {};
                            const cst = ced.status || 'none';
                            const bClr = { good: 'bg', due: 'ba', urgent: 'bo', over: 'br', none: 'bm' };
                            const bLbl = { good: 'Good', due: 'Due', urgent: 'Urgent', over: 'Overdue', none: 'No Data' };
                            return (
                              <tr key={c.c}>
                                <td className="ctbl-code">
                                  {c.c}
                                </td>
                                <td className="ctbl-component">{c.n}</td>
                                <td className="ctbl-level">{LVL_NAMES[c.l] || '—'}</td>
                                <td>
                                  <span className={`badge ${bClr[cst]}`}>{bLbl[cst]}</span>
                                </td>
                                <td className="ctbl-last-service">{ced.lastService || '—'}</td>
                                <td className="ctbl-action">
                                  <button
                                    type="button"
                                    className="ctbl-view-btn"
                                    onClick={() => selectItem(c)}
                                    disabled={!clickableCodes.has(c.c)}
                                  >
                                    View
                                  </button>
                                </td>
                              </tr>
                            );
                          })
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {detailTab === 'workorders' && (
                <div id="t-workorders">
                  <div className="card">
                    <div className="card-hdr">
                      <div className="card-title">Work Orders</div>
                      <div className="wo-act-group">
                        <button
                          type="button"
                          className="act-btn primary"
                          style={{ fontSize: 10 }}
                          onClick={openCreateWorkOrderModal}
                          title="Full form — saved to database"
                        >
                          + Create Work Order
                        </button>
                        <button
                          type="button"
                          className="act-btn"
                          style={{ fontSize: 10 }}
                          onClick={createWorkOrderAuto}
                          title="Instant draft on this SFI (PMS equipment state)"
                        >
                          + Auto
                        </button>
                      </div>
                    </div>
                    <div className="card-body">
                      {!displayWorkOrders.length ? (
                        <div style={{ textAlign: 'center', padding: 16, color: 'var(--muted2)', fontSize: 11 }}>
                          No work orders yet. Use <strong>Create Work Order</strong> for the database form,{' '}
                          <strong>Auto</strong> for a quick local draft on this SFI, or Run Check for automation.
                        </div>
                      ) : (
                        displayWorkOrders.map((w) => {
                          const priBg = {
                            Critical: '#FEE2E2',
                            Essential: '#FEF0E7',
                            High: '#FEF0E7',
                            Routine: '#FEF3C7',
                            Medium: '#FEF3C7',
                            Low: '#F0FDF4'
                          }[w.priority] || '#F4F6FB';
                          const priCol = {
                            Critical: '#991B1B',
                            Essential: '#C2410C',
                            High: '#C2410C',
                            Routine: '#92400E',
                            Medium: '#92400E',
                            Low: '#166534'
                          }[w.priority] || '#6B7894';
                          const key = w._id || w.id || w.workOrderId;
                          const trackKey = String(key || '');
                          const isTrackingSelected = !!trackKey && String(selectedTrackingWoKey) === trackKey;
                          const clientMessageCount = getClientMessageCount(w);
                          const isCritical = w.priorityRaw === 'Critical' || w.priority === 'Critical';
                          const approvalOk = !isCritical || w.clientApproval?.status === 'Approved';
                          const canStart = approvalOk && (w.status === 'Approved' || w.status === 'Open' || w.status === 'Overdue');
                          const canEvidence = approvalOk && w.status === 'In Progress';
                          const canClose = approvalOk && w.status === 'Evidence Required';
                          const hasAction = canStart || canEvidence || canClose;
                          const statusClosed =
                            w.status === 'Completed' ||
                            w.status === 'Closed' ||
                            w.status === 'Rejected';
                          const showViewClosure =
                            statusClosed &&
                            (w.source === 'database' ||
                              (w.source === 'local' && w.status === 'Closed'));
                          return (
                            <div
                              key={key}
                              className="svc-row"
                              onClick={() => {
                                if (trackKey) setSelectedTrackingWoKey(trackKey);
                              }}
                              style={{
                                cursor: 'pointer',
                                borderLeft: isTrackingSelected ? '3px solid #0d9488' : undefined,
                                background: isTrackingSelected ? 'rgba(13, 148, 136, 0.05)' : undefined
                              }}
                              title="Click to track this work order above"
                            >
                              <div className="svc-date">{w.date}</div>
                              <div className="svc-info">
                                <div className="svc-title">
                                  {w.id}
                                  {w.source === 'auto' ? <span className="wo-auto-badge">AUTO</span> : null}
                                  {w.source === 'database' ? <span className="pms-wo-badge-api">DB</span> : null} — {w.title}
                                </div>
                                <div className="svc-meta">
                                  Priority:{' '}
                                  <b style={{ color: priCol, background: priBg, padding: '0 4px', borderRadius: 4 }}>
                                    {w.priority}
                                  </b>
                                </div>
                              </div>
                              <div className="wo-status-row">
                                <span className={`badge ${hasAction ? 'ba' : 'bg'}`}>
                                  {statusClosed ? (w.status === 'Rejected' ? 'Rejected' : 'Closed') : w.status}
                                </span>
                                {showViewClosure ? (
                                  <button
                                    type="button"
                                    className="wo-view-btn"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setClosureViewWo(w);
                                    }}
                                    title="View closure details"
                                  >
                                    <Eye size={12} strokeWidth={2.2} aria-hidden />
                                    View
                                  </button>
                                ) : null}
                                {hasAction ? (
                                  <button
                                    type="button"
                                    className="wo-close-btn"
                                    disabled={closingWoKey === key}
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleWoProgressAction(w);
                                    }}
                                  >
                                    {closingWoKey === key ? '…' : canStart ? 'Start' : canEvidence ? 'Evidence' : 'Close'}
                                  </button>
                                ) : null}
                                {clientMessageCount > 0 ? (
                                  <span
                                    style={{
                                      display: 'inline-flex',
                                      alignItems: 'center',
                                      gap: 4,
                                      fontSize: 10,
                                      fontWeight: 700,
                                      color: '#0f766e',
                                      background: 'rgba(13, 148, 136, 0.14)',
                                      borderRadius: 999,
                                      padding: '2px 8px',
                                      cursor: 'pointer'
                                    }}
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      openClientMessageModal(w);
                                    }}
                                    title={`Client messages: ${clientMessageCount}`}
                                  >
                                    <Bell size={11} strokeWidth={2.3} aria-hidden />
                                    {clientMessageCount}
                                  </span>
                                ) : null}
                              </div>
                            </div>
                          );
                        })
                      )}
                    </div>
                  </div>
                </div>
              )}

              <div className="pc-sec">
                <div className="pc-lbl">PARENT & CHILD COMPONENTS</div>
                <div className="pc-sub">FOR: {selectedItem?.n}</div>
                <div className="pc-grid">
                  <div className="pc-card">
                    <div className="pc-card-t">Parent Component</div>
                    <div id="pc-par" style={{ fontSize: 12, color: 'var(--muted2)' }}>
                      {!parItem ? (
                        <span style={{ color: 'var(--muted2)' }}>None (top level)</span>
                      ) : (
                        <>
                          <span style={{ fontFamily: 'JetBrains Mono,monospace', fontSize: 10, color: 'var(--teal)' }}>
                            {selectedItem.p}
                          </span>{' '}
                          {parItem.n}
                        </>
                      )}
                    </div>
                  </div>
                  <div className="pc-card">
                    <div className="pc-card-t">
                      Direct Children (<span id="pc-cnt">{childrenList.length}</span>)
                    </div>
                    <div id="pc-kids" style={{ fontSize: 11, color: 'var(--muted2)', lineHeight: 1.8 }}>
                      {!childrenList.length ? (
                        <span style={{ color: 'var(--muted2)' }}>None</span>
                      ) : (
                        <>
                          {childrenList.slice(0, 8).map((c) => (
                            <div key={c.c}>
                              <span style={{ fontFamily: 'JetBrains Mono,monospace', fontSize: 10, color: 'var(--teal)' }}>
                                {c.c}
                              </span>{' '}
                              {c.n}
                            </div>
                          ))}
                          {childrenList.length > 8 ? (
                            <span style={{ color: 'var(--muted2)' }}>+{childrenList.length - 8} more</span>
                          ) : null}
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
          </div>
        </div>
      </div>

      <div
        className={`overlay${!!clientMessageWo ? ' show' : ''}`}
        style={{ zIndex: 620 }}
        onClick={(e) => {
          if (e.target === e.currentTarget) setClientMessageWo(null);
        }}
      >
        <div className="modal modal--service" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 560 }}>
          <div className="modal-hdr">
            <div className="modal-title modal-title--service">
              <span className="service-title-icon" aria-hidden>
                <MessageSquare size={14} strokeWidth={2.4} color="#0f172a" />
              </span>
              <span>Client messages</span>
            </div>
            <button type="button" className="modal-close" onClick={() => setClientMessageWo(null)} aria-label="Close">
              <X size={16} strokeWidth={2} />
            </button>
          </div>
          <div className="modal-body modal-body--service">
            {clientMessageWo ? (
              <>
                <p style={{ fontSize: 11, color: 'var(--muted)', marginBottom: 10 }}>
                  {clientMessageWo.workOrderId || 'WO'} — {clientMessageWo.title || 'Work Order'}
                </p>
                {getClientMessages(clientMessageWo).map((m, idx) => {
                  const when = m.at
                    ? new Date(m.at).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })
                    : '';
                  const approved = String(m.status || '').toLowerCase().includes('approve');
                  return (
                    <div
                      key={`${clientMessageWo._id || clientMessageWo.id}-msg-${idx}`}
                      style={{
                        marginBottom: 10,
                        border: '1px solid rgba(14, 116, 144, 0.26)',
                        background: 'rgba(14, 116, 144, 0.06)',
                        borderRadius: 8,
                        padding: '10px 12px'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                        <span
                          style={{
                            fontSize: 10,
                            fontWeight: 700,
                            padding: '2px 8px',
                            borderRadius: 999,
                            background: approved ? 'rgba(22, 163, 74, 0.15)' : 'rgba(220, 38, 38, 0.12)',
                            color: approved ? '#15803d' : '#b91c1c'
                          }}
                        >
                          {m.status}
                        </span>
                        {when ? <span style={{ fontSize: 10, color: 'var(--muted)' }}>{when}</span> : null}
                      </div>
                      <div style={{ fontSize: 12, lineHeight: 1.55, whiteSpace: 'pre-wrap' }}>{m.note}</div>
                    </div>
                  );
                })}
              </>
            ) : null}
          </div>
        </div>
      </div>

      <div
        className={`overlay${addModalOpen ? ' show' : ''}`}
        onClick={(e) => e.target === e.currentTarget && setAddModalOpen(false)}
      >
        <div className="modal modal--equipment" onClick={(e) => e.stopPropagation()}>
          <div className="modal-hdr">
            <div className="modal-hdr-inner">
              <div className="modal-title-icon" aria-hidden>
                {getForm(modalTargetItem)?.icon || '⚙'}
              </div>
              <div className="modal-title-block">
                <div className="modal-title">
                  {equipModalMode === 'edit'
                    ? `Edit — ${equipForm.name || items.find((i) => i.c === curCode)?.n || ''}`
                    : equipModalMode === 'child'
                      ? `Add child equipment`
                      : 'Add equipment'}
                </div>
                <div className="modal-subtitle">
                  {equipModalMode === 'edit'
                    ? 'Update equipment details and maintenance settings.'
                    : equipModalMode === 'child'
                      ? items.find((i) => i.c === addModalParentCode)?.n || 'Parent component'
                      : 'Register a new component for planned maintenance tracking.'}
                </div>
              </div>
            </div>
            <button type="button" className="modal-close" onClick={() => setAddModalOpen(false)} aria-label="Close">
              ✕
            </button>
          </div>
          <div className="modal-body">
            <div className="equip-form-section">
              <div className="equip-form-section-head">
                <span className="equip-form-section-num">1</span>
                <span className="equip-form-section-title">Identification</span>
              </div>
              <div className="equip-form-section-body">
                <div className="frow">
                  <div className="fg fg--tight">
                    <div className="fl">
                      SFI code <span className="req">*</span>
                    </div>
                    <input
                      className="fi-inp fi-inp--readonly"
                      readOnly
                      value={equipForm.sfi}
                      onChange={(e) => setEquipForm((f) => ({ ...f, sfi: e.target.value }))}
                    />
                  </div>
                  <div className="fg fg--tight">
                    <div className="fl">
                      Component name <span className="req">*</span>
                    </div>
                    <input
                      className="fi-inp"
                      placeholder="e.g. Main engine lubrication pump"
                      value={equipForm.name}
                      onChange={(e) => setEquipForm((f) => ({ ...f, name: e.target.value }))}
                    />
                  </div>
                </div>
                <div className="frow">
                  <div className="fg fg--tight">
                    <div className="fl">Manufacturer (MFR)</div>
                    <input
                      className="fi-inp"
                      placeholder="e.g. MAN Energy Solutions"
                      value={equipForm.mfr}
                      onChange={(e) => setEquipForm((f) => ({ ...f, mfr: e.target.value }))}
                    />
                  </div>
                  <div className="fg fg--tight">
                    <div className="fl">Model / serial number</div>
                    <input
                      className="fi-inp"
                      placeholder="Model / SN-XXXXXX"
                      value={equipForm.serial}
                      onChange={(e) => setEquipForm((f) => ({ ...f, serial: e.target.value }))}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="equip-form-section">
              <div className="equip-form-section-head">
                <span className="equip-form-section-num">2</span>
                <span className="equip-form-section-title">Installation &amp; runtime</span>
              </div>
              <div className="equip-form-section-body">
                <div className="frow">
                  <div className="fg fg--tight">
                    <div className="fl">Installation date</div>
                    <input
                      className="fi-inp"
                      type="date"
                      value={equipForm.install}
                      onChange={(e) => setEquipForm((f) => ({ ...f, install: e.target.value }))}
                    />
                  </div>
                  <div className="fg fg--tight">
                    <div className="fl">Current running hours</div>
                    <input
                      className="fi-inp"
                      type="number"
                      placeholder="e.g. 14820"
                      min={0}
                      value={equipForm.hrs}
                      onChange={(e) => setEquipForm((f) => ({ ...f, hrs: e.target.value }))}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="form-panel teal">
              <div className="form-panel-title">⏱ Service interval</div>
              <div className="frow">
                <div className="fg" style={{ marginBottom: 0 }}>
                  <div className="fl">
                    Interval type <span className="req">*</span>
                  </div>
                  <select
                    className="fi-sel"
                    value={equipForm.itype}
                    onChange={(e) => setEquipForm((f) => ({ ...f, itype: e.target.value }))}
                  >
                    <option value="days">By Calendar Days</option>
                    <option value="hours">By Running Hours</option>
                    <option value="both">Both (whichever comes first)</option>
                  </select>
                </div>
                <div className="fg" style={{ marginBottom: 0 }}>
                  <div className="fl">
                    Interval value <span className="req">*</span>
                  </div>
                  <input
                    className="fi-inp"
                    type="number"
                    placeholder="e.g. 365"
                    min={1}
                    value={equipForm.ival}
                    onChange={(e) => setEquipForm((f) => ({ ...f, ival: e.target.value }))}
                  />
                  <div className="interval-hint">{intervalHint}</div>
                </div>
              </div>
            </div>
            <div className="form-panel green">
              <div className="form-panel-title">🔧 Last service record</div>
              <div className="frow">
                <div className="fg" style={{ marginBottom: 0 }}>
                  <div className="fl">Last service date</div>
                  <input
                    className="fi-inp"
                    type="date"
                    value={equipForm.lsvc}
                    onChange={(e) => setEquipForm((f) => ({ ...f, lsvc: e.target.value }))}
                  />
                </div>
                <div className="fg" style={{ marginBottom: 0 }}>
                  <div className="fl">Running hours at last service</div>
                  <input
                    className="fi-inp"
                    type="number"
                    placeholder="Hours at last service"
                    min={0}
                    value={equipForm.lhrs}
                    onChange={(e) => setEquipForm((f) => ({ ...f, lhrs: e.target.value }))}
                  />
                </div>
              </div>
            </div>
            <ModalSectionFields form={getForm(modalTargetItem)} extraFields={modalExtraFields} setExtraFields={setModalExtraFields} />
            <div className="equip-form-section equip-form-section--notes">
              <div className="equip-form-section-head equip-form-section-head--plain">
                <span className="equip-form-section-title">Additional notes</span>
              </div>
              <div className="equip-form-section-body">
                <div className="fg fg--tight" style={{ marginBottom: 0 }}>
                  <div className="fl">Technical notes</div>
                  <textarea
                    className="fi-ta"
                    placeholder="Optional — maintenance context, part numbers, vendor contacts…"
                    value={equipForm.notes}
                    onChange={(e) => setEquipForm((f) => ({ ...f, notes: e.target.value }))}
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="modal-footer modal-footer--equipment">
            <button type="button" className="cancel-btn" onClick={() => setAddModalOpen(false)}>
              Cancel
            </button>
            <button type="button" className="save-btn" onClick={saveEquip}>
              Save equipment
            </button>
          </div>
        </div>
      </div>

      <div
        className={`overlay${svcModalOpen ? ' show' : ''}`}
        onClick={(e) => e.target === e.currentTarget && setSvcModalOpen(false)}
      >
        <div className="modal modal--service" onClick={(e) => e.stopPropagation()}>
          <div className="modal-hdr">
            <div className="modal-title modal-title--service">
              <span className="service-title-icon" aria-hidden>🔧</span>
              <span>Add Service Entry</span>
            </div>
            <button type="button" className="modal-close" onClick={() => setSvcModalOpen(false)}>
              ✕
            </button>
          </div>
          <div className="modal-body modal-body--service">
            <div className="frow">
              <div className="fg">
                <div className="fl">
                  Service Date <span className="req">★</span>
                </div>
                <input
                  className="fi-inp"
                  type="date"
                  value={svcForm.date}
                  onChange={(e) => setSvcForm((f) => ({ ...f, date: e.target.value }))}
                />
              </div>
              <div className="fg">
                <div className="fl">
                  Running Hours at Service <span className="req">★</span>
                </div>
                <input
                  className="fi-inp"
                  type="number"
                  placeholder="e.g. 14820"
                  min={0}
                  value={svcForm.hrs}
                  onChange={(e) => setSvcForm((f) => ({ ...f, hrs: e.target.value }))}
                />
              </div>
            </div>
            <div className="frow">
              <div className="fg">
                <div className="fl">
                  Service Type <span className="req">★</span>
                </div>
                <select
                  className="fi-sel"
                  value={svcForm.type}
                  onChange={(e) => setSvcForm((f) => ({ ...f, type: e.target.value }))}
                >
                  {SERVICE_TYPES.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </div>
              <div className="fg">
                <div className="fl">Performed By</div>
                <input
                  className="fi-inp"
                  placeholder="Engineer / Technician name"
                  value={svcForm.by}
                  onChange={(e) => setSvcForm((f) => ({ ...f, by: e.target.value }))}
                />
              </div>
            </div>
            <div className="fg">
              <div className="fl">
                Work Done / Notes <span className="req">★</span>
              </div>
              <textarea
                className="fi-ta"
                placeholder="Describe work done, parts replaced, observations..."
                value={svcForm.notes}
                onChange={(e) => setSvcForm((f) => ({ ...f, notes: e.target.value }))}
              />
            </div>
            <div className="frow">
              <div className="fg">
                <div className="fl">Next Service Date</div>
                <input
                  className="fi-inp"
                  type="date"
                  value={svcForm.ndate}
                  onChange={(e) => setSvcForm((f) => ({ ...f, ndate: e.target.value }))}
                />
              </div>
              <div className="fg">
                <div className="fl">Next Service Running Hours</div>
                <input
                  className="fi-inp"
                  type="number"
                  placeholder="e.g. 15320"
                  min={0}
                  value={svcForm.nhrs}
                  onChange={(e) => setSvcForm((f) => ({ ...f, nhrs: e.target.value }))}
                />
              </div>
            </div>
          </div>
          <div className="modal-footer modal-footer--service">
            <button type="button" className="cancel-btn" onClick={() => setSvcModalOpen(false)}>
              Cancel
            </button>
            <button type="button" className="save-btn" onClick={saveSvc}>
              Save Service Entry
            </button>
          </div>
        </div>
      </div>

      <div
        className={`overlay${investigateModalOpen ? ' show' : ''}`}
        style={{ zIndex: 600 }}
        onClick={(e) => {
          if (e.target === e.currentTarget && !investigateSubmitting) {
            setInvestigateModalOpen(false);
            setWoPendingClose(null);
          }
        }}
      >
        <div className="modal modal--service" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 520 }}>
          <div className="modal-hdr">
            <div className="modal-title modal-title--service">
              <span className="service-title-icon" aria-hidden>
                <Search size={14} strokeWidth={2.5} color="#0f172a" />
              </span>
              <span>Investigate & close</span>
            </div>
            <button
              type="button"
              className="modal-close"
              disabled={investigateSubmitting}
              onClick={() => {
                if (!investigateSubmitting) {
                  setInvestigateModalOpen(false);
                  setWoPendingClose(null);
                }
              }}
              aria-label="Close"
            >
              <X size={16} strokeWidth={2} />
            </button>
          </div>
          <div className="modal-body modal-body--service">
            <p style={{ fontSize: 11, color: 'var(--muted)', marginBottom: 12, lineHeight: 1.5 }}>
              Add investigation notes and optional evidence. After closure, the owning client can review this on{' '}
              <strong>Maintenance → Work Orders</strong> for this vessel.
            </p>
            {(() => {
              const ca = woPendingClose?.clientApproval;
              const note = String(ca?.decisionNote || '').trim();
              const st = ca?.status;
              const hasClientDecision =
                note &&
                (st === 'Approved' || st === 'Rejected') &&
                (ca?.required || woPendingClose?.priorityRaw === 'Critical' || woPendingClose?.priority === 'Critical');
              if (!hasClientDecision) return null;
              const when = ca?.decidedAt
                ? new Date(ca.decidedAt).toLocaleString(undefined, {
                    dateStyle: 'medium',
                    timeStyle: 'short'
                  })
                : '';
              const label = st === 'Approved' ? 'Approved — shore message' : 'Rejected — shore message';
              const msgCount = getClientMessageCount(woPendingClose);
              return (
                <div
                  className="fg"
                  style={{
                    marginBottom: 16,
                    padding: '12px 12px',
                    borderRadius: 8,
                    border: '1px solid rgba(14, 116, 144, 0.35)',
                    background: 'rgba(14, 116, 144, 0.06)'
                  }}
                >
                  <div className="fl" style={{ marginBottom: 8, gap: 8 }}>
                    <MessageSquare size={14} strokeWidth={2.2} style={{ color: 'var(--teal)', flexShrink: 0 }} aria-hidden />
                    <span>View client message</span>
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 4,
                        fontSize: 10,
                        fontWeight: 700,
                        color: '#0f766e',
                        background: 'rgba(13, 148, 136, 0.14)',
                        borderRadius: 999,
                        padding: '2px 8px'
                      }}
                      title={`Client messages: ${msgCount}`}
                    >
                      <Bell size={11} strokeWidth={2.3} aria-hidden />
                      {msgCount}
                    </span>
                    <span
                      style={{
                        marginLeft: 'auto',
                        fontSize: 10,
                        fontWeight: 600,
                        padding: '2px 8px',
                        borderRadius: 999,
                        background: st === 'Approved' ? 'rgba(22, 163, 74, 0.15)' : 'rgba(220, 38, 38, 0.12)',
                        color: st === 'Approved' ? '#15803d' : '#b91c1c'
                      }}
                    >
                      {label}
                    </span>
                  </div>
                  {when ? (
                    <div style={{ fontSize: 10, color: 'var(--muted)', marginBottom: 8 }}>{when}</div>
                  ) : null}
                  <div
                    style={{
                      fontSize: 12,
                      lineHeight: 1.55,
                      color: 'var(--text, #0f172a)',
                      whiteSpace: 'pre-wrap',
                      wordBreak: 'break-word'
                    }}
                  >
                    {note}
                  </div>
                </div>
              );
            })()}
            <div className="fg">
              <div className="fl">
                Notes <span className="req">★</span>
              </div>
              <textarea
                className="fi-ta"
                placeholder="Findings, actions taken, verification…"
                value={investigateNotes}
                onChange={(e) => setInvestigateNotes(e.target.value)}
                rows={5}
              />
            </div>
            <div className="fg" style={{ marginTop: 14 }}>
              <div className="fl">
                <Camera size={14} strokeWidth={2} style={{ color: 'var(--teal)', flexShrink: 0 }} aria-hidden />
                <span>Incident photos</span>
              </div>
              <input
                className="fi-inp"
                type="file"
                accept="image/*"
                multiple
                disabled={investigateSubmitting}
                onChange={(e) => {
                  const add = Array.from(e.target.files || []);
                  if (add.length) setInvestigatePhotoFiles((prev) => [...prev, ...add]);
                  e.target.value = '';
                }}
              />
              {investigatePhotoFiles.length > 0 ? (
                <ul style={{ fontSize: 11, marginTop: 8, paddingLeft: 16, color: 'var(--muted2)' }}>
                  {investigatePhotoFiles.map((f, i) => (
                    <li key={`${f.name}-${i}`} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                      <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis' }}>{f.name}</span>
                      <button
                        type="button"
                        className="wo-close-btn"
                        style={{ fontSize: 10 }}
                        disabled={investigateSubmitting}
                        onClick={() =>
                          setInvestigatePhotoFiles((prev) => prev.filter((_, j) => j !== i))
                        }
                      >
                        Remove
                      </button>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
            <div className="fg" style={{ marginTop: 14 }}>
              {(() => {
                const marpolRef = String(woPendingClose?.pmsMetadata?.marpolRef || '').trim();
                const confinedRisk = String(woPendingClose?.pmsMetadata?.confinedSpaceRisk || '').trim().toLowerCase();
                const classRefs = woPendingClose?.pmsMetadata?.classRefs || {};
                const hasClassRef = !!(classRefs?.dnv || classRefs?.abs || classRefs?.lr || classRefs?.bv);
                const hasSurveyWindow = !!String(woPendingClose?.pmsMetadata?.surveyWindow || '').trim();
                return (
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 10 }}>
                    {marpolRef && marpolRef.toUpperCase() !== 'N/A' ? (
                      <div className="fg" style={{ marginTop: 0 }}>
                        <div className="fl">
                          ORB reference <span className="req">★</span>
                        </div>
                        <input
                          className="fi-inp"
                          type="text"
                          placeholder="e.g. ORB-I/2026/041"
                          value={investigateOrbRef}
                          disabled={investigateSubmitting}
                          onChange={(e) => setInvestigateOrbRef(e.target.value)}
                        />
                      </div>
                    ) : null}
                    {confinedRisk === 'high' ? (
                      <div className="fg" style={{ marginTop: 0 }}>
                        <div className="fl">
                          PTW reference <span className="req">★</span>
                        </div>
                        <input
                          className="fi-inp"
                          type="text"
                          placeholder="Permit number / link"
                          value={investigatePtwRef}
                          disabled={investigateSubmitting}
                          onChange={(e) => setInvestigatePtwRef(e.target.value)}
                        />
                      </div>
                    ) : null}
                    {hasClassRef && hasSurveyWindow ? (
                      <label className="fl" style={{ gap: 8 }}>
                        <input
                          type="checkbox"
                          checked={investigateClassAttendance}
                          disabled={investigateSubmitting}
                          onChange={(e) => setInvestigateClassAttendance(e.target.checked)}
                        />
                        Confirm class survey attendance
                      </label>
                    ) : null}
                  </div>
                );
              })()}
            </div>
            <div className="fg" style={{ marginTop: 14 }}>
              <div className="fl">Advance reports (max 5 files)</div>
              <input
                className="fi-inp"
                type="file"
                multiple
                disabled={investigateSubmitting}
                onChange={(e) => {
                  const add = Array.from(e.target.files || []);
                  setInvestigateReportFiles((prev) => [...prev, ...add].slice(0, 5));
                  e.target.value = '';
                }}
              />
              {investigateReportFiles.length > 0 ? (
                <ul style={{ fontSize: 11, marginTop: 8, paddingLeft: 16, color: 'var(--muted2)' }}>
                  {investigateReportFiles.map((f, i) => (
                    <li key={`r-${f.name}-${i}`} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                      <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis' }}>{f.name}</span>
                      <button
                        type="button"
                        className="wo-close-btn"
                        style={{ fontSize: 10 }}
                        disabled={investigateSubmitting}
                        onClick={() =>
                          setInvestigateReportFiles((prev) => prev.filter((_, j) => j !== i))
                        }
                      >
                        Remove
                      </button>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </div>
          <div className="modal-footer modal-footer--service">
            <button
              type="button"
              className="cancel-btn"
              disabled={investigateSubmitting}
              onClick={() => {
                setInvestigateModalOpen(false);
                setWoPendingClose(null);
              }}
            >
              Cancel
            </button>
            <button
              type="button"
              className="save-btn"
              disabled={investigateSubmitting || !investigateNotes.trim()}
              onClick={() => void submitInvestigateClose()}
            >
              {investigateSubmitting ? 'Saving…' : 'Close work order'}
            </button>
          </div>
        </div>
      </div>

      <div
        className={`overlay${closureViewWo ? ' show' : ''}`}
        style={{ zIndex: 610 }}
        onClick={(e) => {
          if (e.target === e.currentTarget) setClosureViewWo(null);
        }}
      >
        <div className="modal modal--service" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 520 }}>
          <div className="modal-hdr">
            <div className="modal-title modal-title--service">
              <span className="service-title-icon" aria-hidden>
                <Eye size={14} strokeWidth={2.5} color="#0f172a" />
              </span>
              <span>
                Closure —{' '}
                {closureViewWo
                  ? closureViewWo.workOrderId || closureViewWo.id || '—'
                  : '—'}
              </span>
            </div>
            <button
              type="button"
              className="modal-close"
              onClick={() => setClosureViewWo(null)}
              aria-label="Close"
            >
              <X size={16} strokeWidth={2} />
            </button>
          </div>
          <div className="modal-body modal-body--service">
            {closureViewWo ? (
              <>
                <div className="fg" style={{ marginBottom: 12 }}>
                  <div className="fl" style={{ fontSize: 10, marginBottom: 6 }}>
                    Task
                  </div>
                  <p style={{ fontSize: 13, fontWeight: 600, margin: 0, color: 'var(--text, #0f172a)' }}>
                    {closureViewWo.title || '—'}
                  </p>
                  {closureViewWo.pmsSfiCode ? (
                    <p style={{ fontSize: 11, color: 'var(--muted)', margin: '6px 0 0' }}>
                      PMS SFI {closureViewWo.pmsSfiCode}
                    </p>
                  ) : null}
                </div>
                <div className="fg" style={{ marginBottom: 12 }}>
                  <div className="fl" style={{ fontSize: 10, marginBottom: 6 }}>
                    Current status
                  </div>
                  <span
                    style={{
                      display: 'inline-block',
                      fontSize: 10,
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      letterSpacing: '0.04em',
                      padding: '4px 10px',
                      borderRadius: 999,
                      background:
                        closureViewWo.status === 'Rejected'
                          ? 'rgba(220, 38, 38, 0.12)'
                          : 'rgba(22, 163, 74, 0.15)',
                      color: closureViewWo.status === 'Rejected' ? '#b91c1c' : '#15803d'
                    }}
                  >
                    {closureViewWo.status}
                  </span>
                </div>
                {(() => {
                  const ca = closureViewWo.clientApproval;
                  const note = String(ca?.decisionNote || '').trim();
                  const msgCount = getClientMessageCount(closureViewWo);
                  if (
                    !note ||
                    !(ca?.status === 'Approved' || ca?.status === 'Rejected')
                  ) {
                    return null;
                  }
                  return (
                    <div
                      className="fg"
                      style={{
                        marginBottom: 14,
                        padding: '10px 12px',
                        borderRadius: 8,
                        border: '1px solid rgba(14, 116, 144, 0.3)',
                        background: 'rgba(14, 116, 144, 0.06)'
                      }}
                    >
                      <div className="fl" style={{ marginBottom: 6, gap: 6 }}>
                        <MessageSquare size={14} style={{ color: 'var(--teal)' }} aria-hidden />
                        <span style={{ fontSize: 10, fontWeight: 700 }}>Shore / client message</span>
                        <span
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 4,
                            fontSize: 10,
                            fontWeight: 700,
                            color: '#0f766e',
                            background: 'rgba(13, 148, 136, 0.14)',
                            borderRadius: 999,
                            padding: '2px 8px'
                          }}
                          title={`Client messages: ${msgCount}`}
                        >
                          <Bell size={11} strokeWidth={2.3} aria-hidden />
                          {msgCount}
                        </span>
                      </div>
                      <p style={{ fontSize: 12, margin: 0, whiteSpace: 'pre-wrap', lineHeight: 1.5 }}>{note}</p>
                    </div>
                  );
                })()}
                <div className="fg" style={{ marginBottom: 12 }}>
                  <div className="fl" style={{ fontSize: 10, marginBottom: 6 }}>
                    Notes
                  </div>
                  <div
                    style={{
                      fontSize: 12,
                      lineHeight: 1.55,
                      whiteSpace: 'pre-wrap',
                      wordBreak: 'break-word',
                      padding: '10px 12px',
                      borderRadius: 8,
                      background: 'rgba(15, 23, 42, 0.04)',
                      border: '1px solid rgba(15, 23, 42, 0.08)'
                    }}
                  >
                    {String(
                      closureViewWo.completionNotes ||
                        closureViewWo.closureInvestigation?.notes ||
                        ''
                    ).trim() || '—'}
                  </div>
                </div>
                {(() => {
                  const cc = closureViewWo.closureCompliance || {};
                  const orb = String(cc.orbReference || '').trim();
                  const ptw = String(cc.ptwReference || '').trim();
                  const cls = !!cc.classSurveyAttendanceConfirmed;
                  if (!orb && !ptw && !cls) return null;
                  return (
                    <div className="fg" style={{ marginBottom: 14 }}>
                      <div className="fl" style={{ fontSize: 10, marginBottom: 6 }}>
                        Closure compliance
                      </div>
                      <ul style={{ fontSize: 11, margin: 0, paddingLeft: 18, color: 'var(--muted2)', lineHeight: 1.7 }}>
                        {orb ? <li>ORB reference: {orb}</li> : null}
                        {ptw ? <li>PTW reference: {ptw}</li> : null}
                        {cls ? <li>Class survey attendance confirmed</li> : null}
                      </ul>
                    </div>
                  );
                })()}
                {closureViewWo.source === 'local' &&
                closureViewWo.closureInvestigation &&
                !closureViewWo.completionNotes ? (
                  <p style={{ fontSize: 11, color: 'var(--muted)', marginBottom: 12 }}>
                    Local draft: {closureViewWo.closureInvestigation.photoCount || 0} photo(s),{' '}
                    {closureViewWo.closureInvestigation.reportCount || 0} report file(s) attached at close (not
                    uploaded to server).
                  </p>
                ) : null}
                {Array.isArray(closureViewWo.investigationPhotoUrls) &&
                closureViewWo.investigationPhotoUrls.length > 0 ? (
                  <div className="fg" style={{ marginBottom: 12 }}>
                    <div className="fl" style={{ fontSize: 10, marginBottom: 8 }}>
                      Incident photos
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                      {closureViewWo.investigationPhotoUrls.map((url, i) => (
                        <a
                          key={i}
                          href={url}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            fontSize: 11,
                            fontWeight: 600,
                            padding: '6px 10px',
                            borderRadius: 8,
                            background: 'rgba(14, 165, 233, 0.12)',
                            color: '#0369a1',
                            border: '1px solid rgba(14, 165, 233, 0.25)',
                            textDecoration: 'none'
                          }}
                        >
                          Open photo {i + 1}
                        </a>
                      ))}
                    </div>
                  </div>
                ) : null}
                {Array.isArray(closureViewWo.advanceReportUrls) && closureViewWo.advanceReportUrls.length > 0 ? (
                  <div className="fg" style={{ marginBottom: 8 }}>
                    <div className="fl" style={{ fontSize: 10, marginBottom: 8 }}>
                      Advance reports
                    </div>
                    <ul style={{ margin: 0, paddingLeft: 18, fontSize: 12 }}>
                      {closureViewWo.advanceReportUrls.map((url, i) => (
                        <li key={i} style={{ marginBottom: 6 }}>
                          <a
                            href={url}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{ color: 'var(--teal)', fontWeight: 600 }}
                          >
                            Report file {i + 1}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </>
            ) : null}
          </div>
          <div className="modal-footer modal-footer--service">
            <button type="button" className="save-btn" style={{ width: '100%' }} onClick={() => setClosureViewWo(null)}>
              Close
            </button>
          </div>
        </div>
      </div>

      <PmsWorkOrderModal
        open={woModalOpen}
        onClose={() => {
          setWoModalOpen(false);
          setWoModalTask(null);
        }}
        vesselId={vesselId}
        sfiCode={woModalTask?.sfi || curCode || ''}
        taskTitle={woModalTask?.title || selectedItem?.n || ''}
        defaultIntervalLabel={intervalLabelFromEq(woModalTask ? eqData[woModalTask.sfi] || {} : ed)}
        onSuccess={() => {
          void loadPmsWorkOrders();
          setDetailTab('workorders');
        }}
      />
    </div>
  );
}
