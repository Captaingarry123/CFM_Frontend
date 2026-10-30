/**
 * F11 — Shared Emergency Response screen
 */
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../../contexts/AuthContext';
import ScreenTabs from '../shared/ScreenTabs';
import useLiveSocketRefresh from '../../hooks/useLiveSocketRefresh';
import {
  EMERGENCY_REFRESH_EVENTS,
  mergeEmergencyRecord,
  subscribeToEmergencyUpdates,
} from '../../services/socket';
import {
  listEmergencies,
  createEmergency,
  completeEmergency,
} from '../../services/emergencyApi';
import { loadLiveVesselOptions, subscribeClientVessels } from '../../constants/clientFleet';
import { vesselSelectLabel } from '../../utils/entityReferenceIds';
import usePortalModalTheme from '../../hooks/usePortalModalTheme';
import { enhanceCoModalSelects, resetCoCustomSelectEnhancement } from '../../pages/hr-crewing/crewing-officer/shared/coModalSelects';
import './EmergencyResponseScreen.css';
import '../shared/portalModalLight.css';

const PRESET_SECTIONS = {
  dpa: [
    { id: 'active', label: 'Active Emergencies', query: { status: 'pending' } },
    { id: 'history', label: 'History', query: { status: 'completed', includeHistory: true } },
  ],
  officer: [
    { id: 'active', label: 'Active Emergencies', query: { status: 'pending' } },
    { id: 'history', label: 'Acknowledged', query: { status: 'completed', includeHistory: true } },
  ],
  senior: [
    { id: 'active', label: 'Active Emergencies', query: { status: 'pending' } },
    { id: 'history', label: 'Acknowledged', query: { status: 'completed', includeHistory: true } },
  ],
  manager: [
    { id: 'active', label: 'Active', query: { status: 'pending' } },
    { id: 'history', label: 'Completed History', query: { status: 'completed', includeHistory: true } },
  ],
  fleet: [
    { id: 'active', label: 'Active', query: { status: 'pending' } },
    { id: 'history', label: 'History', query: { status: 'completed', includeHistory: true } },
  ],
  master: [
    { id: 'active', label: 'Emergency Alerts', query: { status: 'pending' } },
    { id: 'history', label: 'Acknowledged', query: { status: 'completed', includeHistory: true } },
  ],
};

const COMPOSE_LABEL_BY_PRESET = {
  dpa: 'New Emergency',
};

const EMERGENCY_SEVERITY_OPTIONS = [
  { value: 'critical', label: 'Critical' },
  { value: 'high', label: 'High' },
  { value: 'medium', label: 'Medium' },
  { value: 'low', label: 'Low' },
];

const emptyForm = {
  vesselId: '',
  title: '',
  severity: 'critical',
  body: '',
};

function severityBadgeClass(severity, skin = '') {
  const key = String(severity || 'critical').toLowerCase();
  const clsBySeverity = {
    critical: skin === 'vessel' ? 'b rd' : 'b b-red',
    high: skin === 'vessel' ? 'b yl' : 'b b-gold',
    medium: skin === 'vessel' ? 'b bl' : 'b b-blue',
    low: skin === 'vessel' ? 'b gy' : 'b b-gray',
  };
  return clsBySeverity[key] || clsBySeverity.critical;
}

function severityLabel(severity) {
  const key = String(severity || 'critical').toLowerCase();
  const match = EMERGENCY_SEVERITY_OPTIONS.find((opt) => opt.value === key);
  return match?.label || key.charAt(0).toUpperCase() + key.slice(1);
}

function unwrapRows(res) {
  const body = res?.data;
  if (Array.isArray(body?.data)) return body.data;
  return [];
}

function statusBadge(status, skin = '') {
  const s = String(status || '').toLowerCase();
  let badge;
  if (s === 'acknowledged' || s === 'completed') badge = { cls: 'b b-green', label: 'Acknowledged' };
  else if (s === 'approved' || s === 'sent') badge = { cls: 'b b-gold', label: 'Active' };
  else if (s === 'draft') badge = { cls: 'b b-blue', label: 'Draft' };
  else badge = { cls: 'b b-gray', label: status || '—' };

  if (skin === 'vessel') {
    const map = {
      'b b-green': 'b gn',
      'b b-gold': 'b yl',
      'b b-blue': 'b bl',
      'b b-gray': 'b gy',
      'b b-red': 'b rd',
    };
    return { ...badge, cls: map[badge.cls] || badge.cls };
  }
  return badge;
}

function recordMatchesSection(row, section) {
  const status = String(row?.status || '').toLowerCase();
  const activeStatuses = ['sent', 'approved', 'draft'];
  const doneStatuses = ['completed', 'acknowledged'];
  const q = section?.query || {};

  if (q.includeHistory || q.status === 'completed' || section?.id === 'history') {
    return doneStatuses.includes(status);
  }
  if (q.status === 'pending' || section?.id === 'active') {
    return activeStatuses.includes(status);
  }
  return true;
}

function rowMatchesSearch(row, term) {
  if (!term.trim()) return true;
  const q = term.trim().toLowerCase();
  return (
    String(row.notificationId || row.id || '').toLowerCase().includes(q)
    || String(row.title || '').toLowerCase().includes(q)
    || String(row.body || '').toLowerCase().includes(q)
  );
}

function Btn({ tone, icon, disabled, onClick, children, className = '', skin = '' }) {
  let cls;
  if (skin === 'vessel') {
    if (tone === 'p') cls = 'tbtn tbtn-g tbtn-sm';
    else if (tone === 'd') cls = 'tbtn tbtn-d tbtn-sm';
    else cls = 'tbtn tbtn-s tbtn-sm';
  } else if (skin === 'co') {
    if (tone === 'p') cls = 'tbtn pri';
    else if (tone === 'd') cls = 'tbtn danger';
    else cls = 'tbtn';
  } else {
    cls = tone === 'p' ? 'tbtn pri' : tone === 'd' ? 'tbtn danger' : 'tbtn';
  }
  return (
    <button type="button" className={`${cls}${className ? ` ${className}` : ''}`} disabled={disabled} onClick={onClick}>
      {icon ? <i className={`fa-solid ${icon}`} /> : null} {children}
    </button>
  );
}

function FormField({ label, required, children }) {
  return (
    <div className="fg">
      <label className="fl">
        {label}
        {required ? ' *' : ''}
      </label>
      {children}
    </div>
  );
}

export default function EmergencyResponseScreen({
  preset = 'officer',
  canWrite = false,
  canComplete = false,
  title = 'Emergency Response',
  subtitle = '',
  defaultSection = '',
  embedded = false,
  skin: skinProp = '',
  screenRootId = '',
}) {
  const { user } = useAuth();
  const skin = skinProp || (embedded && preset === 'master'
    ? 'vessel'
    : (['officer', 'senior'].includes(preset) ? 'co' : ''));
  const sections = PRESET_SECTIONS[preset] || PRESET_SECTIONS.officer;
  const composeLabel = COMPOSE_LABEL_BY_PRESET[preset] || 'New Emergency';
  const showComposeButton = canWrite && Boolean(COMPOSE_LABEL_BY_PRESET[preset]);

  const initialSection = defaultSection && sections.some((s) => s.id === defaultSection)
    ? defaultSection
    : (sections[0]?.id || 'active');

  const [section, setSection] = useState(initialSection);
  const [rows, setRows] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [completingId, setCompletingId] = useState(null);
  const [search, setSearch] = useState('');
  const [composeOpen, setComposeOpen] = useState(false);
  const [detailRow, setDetailRow] = useState(null);
  const [vesselOptions, setVesselOptions] = useState([]);
  const [optionsLoading, setOptionsLoading] = useState(false);
  const modalBodyRef = useRef(null);
  const modalOpen = composeOpen || Boolean(detailRow);
  const { portalHost, themeClass: modalThemeClass } = usePortalModalTheme(modalOpen);

  const activeSection = useMemo(
    () => sections.find((s) => s.id === section) || sections[0],
    [sections, section]
  );
  const boundVesselId = useMemo(() => {
    if (preset !== 'master') return null;
    const v = user?.vessel;
    const id = v && typeof v === 'object' ? (v._id || v.id) : v;
    return String(id || user?.vesselId || '').trim() || null;
  }, [user, preset]);

  const recordMatchesVessel = useCallback((row) => {
    if (!boundVesselId) return true;
    const rowVessel = String(row?.vesselId || '').trim();
    return !rowVessel || rowVessel === boundVesselId;
  }, [boundVesselId]);

  const fetchRows = useCallback(async () => {
    const params = { limit: 200, ...(activeSection?.query || {}) };
    const res = await listEmergencies(params);
    let items = unwrapRows(res);
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      items = items.filter((row) => (
        String(row.notificationId || row.id || '').toLowerCase().includes(q)
        || String(row.title || '').toLowerCase().includes(q)
        || String(row.body || '').toLowerCase().includes(q)
      ));
    }
    if (boundVesselId) {
      items = items.filter(recordMatchesVessel);
    }
    return items;
  }, [activeSection, search, boundVesselId, recordMatchesVessel]);

  const applyRowPatch = useCallback((record) => {
    if (!record) return;
    const id = String(record.notificationId || record.id || record._id || '').trim();
    if (!id) return;
    setRows((prev) => {
      const without = prev.filter(
        (row) => String(row.notificationId || row.id || row._id || '') !== id
      );
      if (!recordMatchesVessel(record)) return without;
      if (!recordMatchesSection(record, activeSection)) return without;
      if (!rowMatchesSearch(record, search)) return without;
      return mergeEmergencyRecord(without, record);
    });
  }, [activeSection, search, recordMatchesVessel]);

  const loadRows = useCallback(async ({ showError = false } = {}) => {
    try {
      const items = await fetchRows();
      setRows(items);
    } catch (err) {
      console.warn('[emergency] load failed', err);
      if (showError) {
        toast.error(err?.response?.data?.error || err?.response?.data?.message || 'Failed to load emergencies');
      }
    }
  }, [fetchRows]);

  const silentRefresh = useCallback(() => loadRows(), [loadRows]);

  useEffect(() => { loadRows({ showError: true }); }, [loadRows]);

  useEffect(() => {
    const unsub = subscribeToEmergencyUpdates(({ record }) => {
      if (record) applyRowPatch(record);
    });
    return () => {
      if (typeof unsub === 'function') unsub();
    };
  }, [applyRowPatch]);

  useLiveSocketRefresh(silentRefresh, EMERGENCY_REFRESH_EVENTS, 500);

  useEffect(() => {
    if (defaultSection && sections.some((s) => s.id === defaultSection)) {
      setSection(defaultSection);
    }
  }, [defaultSection, sections]);

  useEffect(() => {
    if (preset === 'master') return undefined;
    let cancelled = false;
    loadLiveVesselOptions()
      .then((vessels) => {
        if (!cancelled) setVesselOptions(Array.isArray(vessels) ? vessels : []);
      })
      .catch(() => {});
    const unsub = subscribeClientVessels((cached) => {
      if (cached.length) {
        setVesselOptions(cached.map((v) => ({ _id: v.id, id: v.id, name: v.name })));
      }
    });
    return () => {
      cancelled = true;
      unsub();
    };
  }, [preset]);

  useEffect(() => {
    if (!composeOpen) return undefined;
    let cancelled = false;
    setOptionsLoading(true);

    const applyVessels = (vessels) => {
      if (cancelled) return;
      setVesselOptions(Array.isArray(vessels) ? vessels : []);
    };

    loadLiveVesselOptions()
      .then(applyVessels)
      .catch(() => {
        if (!cancelled) toast.error('Could not load vessel list');
      })
      .finally(() => {
        if (!cancelled) setOptionsLoading(false);
      });

    const unsub = subscribeClientVessels((cached) => {
      if (cached.length) {
        applyVessels(cached.map((v) => ({ _id: v.id, id: v.id, name: v.name })));
      }
    });

    return () => {
      cancelled = true;
      unsub();
    };
  }, [composeOpen]);

  useEffect(() => {
    if (!composeOpen || optionsLoading) return undefined;
    const panel = modalBodyRef.current;
    if (!panel) return undefined;

    let cleanup = () => {};
    const frame = window.requestAnimationFrame(() => {
      resetCoCustomSelectEnhancement(panel);
      cleanup = enhanceCoModalSelects(panel) || (() => {});
    });

    return () => {
      window.cancelAnimationFrame(frame);
      cleanup();
    };
  }, [composeOpen, optionsLoading, vesselOptions.length, form.vesselId, form.severity]);

  const closeCompose = useCallback(() => {
    if (saving) return;
    setComposeOpen(false);
    setForm(emptyForm);
  }, [saving]);

  const openCompose = useCallback(() => {
    if (!canWrite) {
      toast.error('Your role cannot create emergency broadcasts');
      return;
    }
    setForm(emptyForm);
    setComposeOpen(true);
  }, [canWrite]);

  const handleSave = async () => {
    if (!canWrite) {
      toast.error('Your role cannot create emergency broadcasts');
      return;
    }
    if (!form.vesselId) {
      toast.error('Vessel is required');
      return;
    }
    if (!form.title.trim()) {
      toast.error('Title is required');
      return;
    }
    if (!form.severity.trim()) {
      toast.error('Severity is required');
      return;
    }
    setSaving(true);
    try {
      const res = await createEmergency({
        vesselId: form.vesselId,
        title: form.title.trim(),
        severity: form.severity.trim(),
        body: form.body.trim(),
      });
      const saved = res?.data?.data;
      toast.success(res?.data?.duplicate ? 'Emergency already broadcast' : 'Emergency broadcast sent');
      setForm(emptyForm);
      setComposeOpen(false);
      setSection('active');
      if (saved?.notificationId) sessionStorage.setItem('lastEmergencyId', saved.notificationId);
      if (saved) applyRowPatch(saved);
    } catch (err) {
      toast.error(err?.response?.data?.error || err?.response?.data?.message || 'Failed to save emergency');
    } finally {
      setSaving(false);
    }
  };

  const handleComplete = async (row) => {
    const id = row?.notificationId || row?.id || row?._id;
    if (!id) return;
    setCompletingId(id);
    try {
      const res = await completeEmergency(id);
      const updated = res?.data?.data;
      if (updated) applyRowPatch(updated);
      else applyRowPatch({ ...row, status: 'acknowledged' });
      toast.success('Emergency acknowledged — crewing office notified');
    } catch (err) {
      toast.error(err?.response?.data?.error || err?.response?.data?.message || 'Complete failed');
    } finally {
      setCompletingId(null);
    }
  };

  const activeCount = rows.filter((r) => ['approved', 'sent'].includes(String(r.status).toLowerCase())).length;

  const vesselLabelForRow = useCallback((row) => {
    if (row?.vesselName) {
      return vesselSelectLabel({
        name: row.vesselName,
        vesselCode: row.vesselCode,
        _id: row.vesselId,
      });
    }
    const vid = String(row?.vesselId || '').trim();
    if (vid && boundVesselId && vid === boundVesselId && user?.vessel) {
      const v = user.vessel;
      if (typeof v === 'object' && v.name) return vesselSelectLabel(v);
    }
    const match = vesselOptions.find((v) => String(v._id || v.id || '') === vid);
    if (match) return vesselSelectLabel(match);
    return '—';
  }, [vesselOptions, boundVesselId, user]);

  const isAwaitingVesselAck = (row) => {
    const status = String(row?.status || '').toLowerCase();
    return status === 'approved' || status === 'sent';
  };

  const renderComposeForm = () => (
    <div className="ers-emergency-form">
      <div className="form-row">
        <FormField label="Vessel" required>
          <select
            className="fi"
            value={form.vesselId}
            onChange={(e) => setForm((p) => ({ ...p, vesselId: e.target.value }))}
            disabled={saving || optionsLoading}
          >
            <option value="">Select vessel</option>
            {vesselOptions.map((v) => {
              const id = String(v._id || v.id || '');
              return <option key={id} value={id}>{vesselSelectLabel(v)}</option>;
            })}
          </select>
        </FormField>
        <FormField label="Title" required>
          <input
            className="fi"
            value={form.title}
            onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
            placeholder="e.g. Man overboard drill escalation"
            disabled={saving}
          />
        </FormField>
        <FormField label="Severity" required>
          <select
            className="fi"
            value={form.severity}
            onChange={(e) => setForm((p) => ({ ...p, severity: e.target.value }))}
            disabled={saving}
          >
            {EMERGENCY_SEVERITY_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </FormField>
      </div>
      <div className="form-row ers-form-row-full">
        <FormField label="Body">
          <textarea
            className="fi"
            rows={4}
            value={form.body}
            onChange={(e) => setForm((p) => ({ ...p, body: e.target.value }))}
            placeholder="Emergency details, actions required…"
            disabled={saving}
          />
        </FormField>
      </div>
    </div>
  );

  const composeModal = composeOpen && portalHost ? createPortal(
    <div
      className={`co-modal-overlay ers-modal-overlay open${modalThemeClass}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="ers-compose-title"
      onClick={closeCompose}
    >
      <div className="co-modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="co-modal-content">
          <div className="co-modal-header">
            <h3 id="ers-compose-title">
              <i className="fa-solid fa-truck-medical" style={{ color: 'var(--brand, #e65100)' }} />
              Activate Emergency
            </h3>
            <button type="button" className="co-modal-close" aria-label="Close" onClick={closeCompose}>
              <i className="fa-solid fa-xmark" />
            </button>
          </div>
          <div className="co-modal-body" ref={modalBodyRef}>
            {renderComposeForm()}
          </div>
          <div className="co-modal-footer">
            <button type="button" className="tbtn co-modal-cancel" onClick={closeCompose} disabled={saving}>
              Cancel
            </button>
            <button
              type="button"
              className="ers-broadcast-btn"
              onClick={handleSave}
              disabled={saving || !canWrite || optionsLoading}
            >
              <i className={`fa-solid ${saving ? 'fa-spinner fa-spin' : 'fa-bell'}`} />
              {saving ? 'Broadcasting…' : 'Broadcast Emergency'}
            </button>
          </div>
        </div>
      </div>
    </div>,
    portalHost
  ) : null;

  const detailModal = detailRow && portalHost ? createPortal(
    <div
      className={`co-modal-overlay ers-modal-overlay open${modalThemeClass}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="ers-detail-title"
      onClick={() => setDetailRow(null)}
    >
      <div className="co-modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="co-modal-content">
          <div className="co-modal-header">
            <h3 id="ers-detail-title">
              <i className="fa-solid fa-truck-medical" style={{ color: 'var(--brand, #e65100)' }} />
              {detailRow.notificationId || detailRow.id || 'Emergency'}
            </h3>
            <button type="button" className="co-modal-close" aria-label="Close" onClick={() => setDetailRow(null)}>
              <i className="fa-solid fa-xmark" />
            </button>
          </div>
          <div className="co-modal-body ers-detail-body">
            <div className="ers-detail-grid">
              <div><span className="ers-detail-label">Title</span><strong>{detailRow.title || '—'}</strong></div>
              <div><span className="ers-detail-label">Vessel</span><strong>{vesselLabelForRow(detailRow)}</strong></div>
              <div><span className="ers-detail-label">Severity</span><span className={severityBadgeClass(detailRow.severity, skin)}>{severityLabel(detailRow.severity)}</span></div>
              <div><span className="ers-detail-label">Status</span><span className={statusBadge(detailRow.status).cls}>{statusBadge(detailRow.status).label}</span></div>
              <div><span className="ers-detail-label">Sent</span><span>{detailRow.sentAt || detailRow.createdAt ? new Date(detailRow.sentAt || detailRow.createdAt).toLocaleString() : '—'}</span></div>
              {detailRow.createdByName ? (
                <div><span className="ers-detail-label">Broadcast by</span><span>{detailRow.createdByName}</span></div>
              ) : null}
            </div>
            {detailRow.body ? (
              <div className="ers-detail-message">
                <span className="ers-detail-label">Details</span>
                <p>{detailRow.body}</p>
              </div>
            ) : null}
          </div>
          <div className="co-modal-footer">
            <button type="button" className="tbtn co-modal-cancel" onClick={() => setDetailRow(null)}>
              Close
            </button>
          </div>
        </div>
      </div>
    </div>,
    portalHost
  ) : null;

  const rootProps = screenRootId ? { id: screenRootId } : {};

  const isHistoryTab = activeSection?.id === 'history';

  const emptyMessage = isHistoryTab
    ? (preset === 'master'
      ? 'No acknowledged emergencies yet. After you acknowledge an active alert, it appears here.'
      : 'No acknowledged emergencies yet. Records appear here after the vessel Master acknowledges.')
    : preset === 'master'
      ? 'No emergency alerts for this vessel. Alerts appear here when DPA broadcasts for your ship.'
      : `No active emergencies.${showComposeButton ? ` Click "${composeLabel}" to broadcast.` : ' Records appear when DPA activates an emergency.'}`;

  const showVesselColumn = preset !== 'master';

  const renderEmergencyTable = () => (
    <div className={`ers-table-wrap${skin === 'vessel' ? ' tbl-wrap' : ' tw'}`}>
      <table className={skin === 'vessel' ? 'tbl' : undefined}>
        <thead>
          <tr>
            <th>Ref / ID</th>
            <th>Title</th>
            {showVesselColumn ? <th>Vessel</th> : null}
            <th>Severity</th>
            <th>Status</th>
            <th>Sent</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {!rows.length ? (
            <tr>
              <td colSpan={showVesselColumn ? 7 : 6} className="ers-table-empty">
                {emptyMessage}
              </td>
            </tr>
          ) : rows.map((row) => {
            const id = row.notificationId || row.id || row._id;
            const badge = statusBadge(row.status, skin);
            const canAck = canComplete && String(row.status || '').toLowerCase() === 'approved';
            const awaitingAck = !isHistoryTab && !canComplete && isAwaitingVesselAck(row);
            return (
              <tr key={id}>
                <td>{id}</td>
                <td>{row.title || '—'}</td>
                {showVesselColumn ? <td>{vesselLabelForRow(row)}</td> : null}
                <td><span className={severityBadgeClass(row.severity, skin)}>{severityLabel(row.severity)}</span></td>
                <td><span className={badge.cls}>{badge.label}</span></td>
                <td>{row.sentAt || row.createdAt ? new Date(row.sentAt || row.createdAt).toLocaleString() : '—'}</td>
                <td>
                  <div className="ers-row-actions">
                    <Btn icon="fa-eye" onClick={() => setDetailRow(row)} skin={skin}>View</Btn>
                    {canAck ? (
                      <Btn
                        tone="p"
                        icon="fa-check"
                        disabled={completingId === id}
                        onClick={() => handleComplete(row)}
                        skin={skin}
                      >
                        Acknowledge
                      </Btn>
                    ) : null}
                    {awaitingAck ? (
                      <span className="ers-awaiting-label" title="Waiting for vessel Master to acknowledge">
                        Awaiting vessel
                      </span>
                    ) : null}
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );

  return (
    <div
      {...rootProps}
      className={`ers-root${embedded ? '' : ' card'}${skin === 'vessel' ? ' ers-root--vessel' : ''}${skin === 'co' ? ' ers-root--co' : ''}`}
      style={embedded ? undefined : { padding: 16 }}
    >
      {!embedded && (
        <div className="sh" style={{ marginBottom: 12 }}>
          <div>
            <h2>{title}</h2>
            {subtitle ? <div className="sub">{subtitle}</div> : null}
          </div>
        </div>
      )}

      {embedded && subtitle ? (
        <p className="ers-embedded-sub">{subtitle}</p>
      ) : null}

      {skin === 'vessel' ? (
        <div className="info-bar ers-live-bar" style={{ background: '#FFF3E0', borderColor: '#FF9800' }}>
          <i className="fa-solid fa-truck-medical" style={{ color: '#E65100' }} />
          <span>
            Live emergency broadcasts for your vessel — updates sync automatically across all portals.
            {activeCount > 0 ? ` ${activeCount} active alert${activeCount === 1 ? '' : 's'}.` : ''}
          </span>
        </div>
      ) : (
        <div className="cert-action-notice" data-state="info" style={{ marginBottom: 12 }}>
          <i className="fa-solid fa-truck-medical" />
          <span>
            Live F11 emergency broadcasts — updates appear across all portals within ~1 second.
            {user?.staffDesignation ? ` Signed in as ${user.staffDesignation}.` : ''}
            {activeCount > 0 ? ` ${activeCount} active.` : ''}
          </span>
        </div>
      )}

      <ScreenTabs
        tabs={sections.map((s) => ({ id: s.id, label: s.label }))}
        current={section}
        onChange={setSection}
        actions={(
          <>
            <input
              type="search"
              className={skin === 'vessel' ? 'ers-vessel-search' : ''}
              placeholder="Search ref, title…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={skin === 'vessel' ? undefined : { padding: '6px 10px', borderRadius: 6, border: '1px solid var(--border, #cbd5e1)', minWidth: 180 }}
            />
            {showComposeButton ? (
              <Btn tone="d" icon="fa-plus" onClick={openCompose} skin={skin}>{composeLabel}</Btn>
            ) : null}
          </>
        )}
      />

      {renderEmergencyTable()}

      {composeModal}
      {detailModal}
    </div>
  );
}
