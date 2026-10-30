/**
 * F07 — Shared Crew Change / Sign-On-Off planning screen
 * GET/POST /api/crew-changes — same records across all portals
 */
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../../contexts/AuthContext';
import ScreenTabs from '../shared/ScreenTabs';
import useLiveSocketRefresh from '../../hooks/useLiveSocketRefresh';
import {
  CREW_CHANGE_REFRESH_EVENTS,
  subscribeToCrewChanges,
  mergeCrewChangeRecord,
} from '../../services/socket';
import {
  listCrewChanges,
  createCrewChange,
  submitCrewChange,
} from '../../services/crewChangesApi';
import {
  formatDateShort,
  formatStatusLabel,
  signerDisplay,
  statusBadgeClass,
  vesselNameOf,
} from '../../services/crewChangeWiring';
import { ALL_CREW_RANKS } from '../../constants/crewRanks';
import { loadCrewOptions, crewOptionLabel, crewIdOf } from '../../services/onboardingWiring';
import { loadLiveVesselOptions, subscribeClientVessels } from '../../constants/clientFleet';
import { vesselSelectLabel } from '../../utils/entityReferenceIds';
import usePortalModalTheme from '../../hooks/usePortalModalTheme';
import { enhanceCoModalSelects, resetCoCustomSelectEnhancement } from '../../pages/hr-crewing/crewing-officer/shared/coModalSelects';
import { enhanceDateInputs } from '../../utils/enhanceDateInputs';
import './CrewChangePlanningScreen.css';
import '../shared/portalModalLight.css';

const CHANGE_TYPES = [
  'Planned Rotation',
  'Relief Rotation',
  'Emergency Replacement',
  'Sign On',
  'Sign Off',
];

const PRESET_SECTIONS = {
  officer: [
    { id: 'records', label: 'Sign On/Off Records', query: {} },
    { id: 'upcoming', label: 'Upcoming Changes', query: { tab: 'upcoming' } },
    { id: 'pending', label: 'Pending', query: { status: 'pending' } },
    { id: 'completed', label: 'History', query: { status: 'completed', includeHistory: true } },
  ],
  senior: [
    { id: 'records', label: 'All Records', query: {} },
    { id: 'pending', label: 'Pending', query: { status: 'pending' } },
    { id: 'completed', label: 'History', query: { status: 'completed', includeHistory: true } },
  ],
  superintendent: [
    { id: 'records', label: 'Events List', query: {} },
    { id: 'pending', label: 'Pending', query: { status: 'pending' } },
    { id: 'completed', label: 'Completed', query: { status: 'completed', includeHistory: true } },
  ],
  manager: [
    { id: 'records', label: 'All Changes', query: {} },
    { id: 'pending', label: 'Pending Approval', query: { status: 'pending' } },
    { id: 'progress', label: 'In Progress', query: { tab: 'in_progress' } },
    { id: 'completed', label: 'Completed', query: { status: 'completed', includeHistory: true } },
  ],
  fleet: [
    { id: 'records', label: 'All Changes', query: {} },
    { id: 'overdue', label: 'Overdue', query: { overdue: true } },
    { id: 'completed', label: 'History', query: { status: 'completed', includeHistory: true } },
  ],
  coordinator: [
    { id: 'records', label: 'Checklist', query: {} },
    { id: 'pending', label: 'Pending', query: { status: 'pending' } },
    { id: 'completed', label: 'History', query: { status: 'completed', includeHistory: true } },
  ],
};

const COMPOSE_LABEL_BY_PRESET = {
  officer: 'New Crew Change',
  senior: 'New Crew Change',
  superintendent: 'Plan New Change',
  manager: 'Plan New Change',
  fleet: 'Plan New Change',
  coordinator: 'Plan New Change',
};

const emptyForm = {
  vesselId: '',
  port: '',
  plannedDate: '',
  country: '',
  changeType: 'Planned Rotation',
  onSignerName: '',
  onSignerRank: '',
  onSignerCrewId: '',
  offSignerName: '',
  offSignerRank: '',
  offSignerCrewId: '',
  agentId: '',
  estimatedCostUSD: '',
  notes: '',
};

function unwrapRows(res) {
  const body = res?.data;
  if (Array.isArray(body?.data)) return body.data;
  return [];
}

function recordMatchesSection(row, section) {
  const q = section?.query || {};
  const status = String(row?.status || '').toLowerCase();
  if (q.status === 'pending') return status === 'pending_approval';
  if (q.status === 'completed') return status === 'completed';
  if (q.tab === 'upcoming') return ['draft', 'pending_approval', 'approved'].includes(status);
  if (q.tab === 'in_progress') return status === 'pending_approval' || status === 'approved';
  if (q.overdue === true || q.overdue === 'true') {
    const due = row?.targetDate ? new Date(row.targetDate) : null;
    return Boolean(
      due
      && due < new Date()
      && ['draft', 'pending_approval', 'approved'].includes(status)
    );
  }
  return true;
}

function rowMatchesSearch(row, term) {
  if (!term.trim()) return true;
  const q = term.trim().toLowerCase();
  return (
    String(row.referenceCode || '').toLowerCase().includes(q)
    || String(vesselNameOf(row)).toLowerCase().includes(q)
    || String(row.port || '').toLowerCase().includes(q)
    || signerDisplay(row.onSigners).toLowerCase().includes(q)
    || signerDisplay(row.offSigners).toLowerCase().includes(q)
  );
}

function Btn({ tone, icon, disabled, onClick, children }) {
  const cls = tone === 'p' ? 'tbtn pri' : 'tbtn';
  return (
    <button type="button" className={cls} disabled={disabled} onClick={onClick}>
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

export default function CrewChangePlanningScreen({
  preset = 'officer',
  canWrite = true,
  title = 'Crew Change Plan',
  subtitle = '',
  defaultSection = '',
  screenRootId = '',
  composeLabel: composeLabelProp,
}) {
  const { user } = useAuth();
  const sections = PRESET_SECTIONS[preset] || PRESET_SECTIONS.officer;
  const composeLabel = composeLabelProp || COMPOSE_LABEL_BY_PRESET[preset] || 'Plan New Change';

  const initialSection = defaultSection && sections.some((s) => s.id === defaultSection)
    ? defaultSection
    : (sections[0]?.id || 'records');

  const [section, setSection] = useState(initialSection);
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [submittingId, setSubmittingId] = useState(null);
  const [search, setSearch] = useState('');
  const [composeOpen, setComposeOpen] = useState(false);
  const [vesselOptions, setVesselOptions] = useState([]);
  const [crewOptions, setCrewOptions] = useState([]);
  const [optionsLoading, setOptionsLoading] = useState(false);
  const modalBodyRef = useRef(null);
  const { portalHost, themeClass: modalThemeClass } = usePortalModalTheme(composeOpen);

  const activeSection = useMemo(
    () => sections.find((s) => s.id === section) || sections[0],
    [sections, section]
  );

  const fetchRows = useCallback(async () => {
    const params = { limit: 200, ...(activeSection?.query || {}) };
    const res = await listCrewChanges(params);
    let items = unwrapRows(res);
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      items = items.filter((row) => (
        String(row.referenceCode || '').toLowerCase().includes(q)
        || String(vesselNameOf(row)).toLowerCase().includes(q)
        || String(row.port || '').toLowerCase().includes(q)
        || signerDisplay(row.onSigners).toLowerCase().includes(q)
        || signerDisplay(row.offSigners).toLowerCase().includes(q)
      ));
    }
    return items;
  }, [activeSection, search]);

  const applyRowPatch = useCallback((record) => {
    if (!record) return;
    const id = String(record._id || record.id || '').trim();
    if (!id) return;
    setRows((prev) => {
      const without = prev.filter((r) => String(r._id || r.id || '') !== id);
      if (!recordMatchesSection(record, activeSection)) return without;
      if (!rowMatchesSearch(record, search)) return without;
      return mergeCrewChangeRecord(without, record);
    });
  }, [activeSection, search]);

  const silentRefresh = useCallback(async () => {
    try {
      const items = await fetchRows();
      setRows(items);
    } catch (err) {
      console.warn('[crew-change] live refresh failed', err);
    }
  }, [fetchRows]);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const items = await fetchRows();
      setRows(items);
    } catch (err) {
      toast.error(err?.response?.data?.error || err?.response?.data?.message || 'Failed to load crew changes');
      setRows([]);
    } finally {
      setLoading(false);
    }
  }, [fetchRows]);

  useEffect(() => { refresh(); }, [refresh]);

  /* Instant row patch — status + action buttons update without manual Refresh */
  useEffect(() => {
    const unsub = subscribeToCrewChanges(({ type, data }) => {
      if (type === 'deleted') {
        const id = String(data?.id || data?._id || '').trim();
        if (!id) return;
        setRows((prev) => prev.filter((r) => String(r._id || r.id || '') !== id));
        return;
      }
      if ((type === 'created' || type === 'updated') && data) {
        applyRowPatch(data);
      }
    });
    return () => {
      if (typeof unsub === 'function') unsub();
    };
  }, [applyRowPatch]);

  /* Fallback full resync (~500ms debounce) for approval side-effects */
  useLiveSocketRefresh(silentRefresh, CREW_CHANGE_REFRESH_EVENTS, 500);

  useEffect(() => {
    if (defaultSection && sections.some((s) => s.id === defaultSection)) {
      setSection(defaultSection);
    }
  }, [defaultSection, sections]);

  useEffect(() => {
    if (!composeOpen) return undefined;
    let cancelled = false;
    setOptionsLoading(true);

    const applyVessels = (vessels) => {
      if (cancelled) return;
      setVesselOptions(Array.isArray(vessels) ? vessels : []);
    };

    Promise.all([loadCrewOptions(), loadLiveVesselOptions()])
      .then(([crews, vessels]) => {
        if (cancelled) return;
        setCrewOptions(Array.isArray(crews) ? crews : []);
        applyVessels(vessels);
      })
      .catch(() => {
        if (!cancelled) toast.error('Could not load crew or vessel list');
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
      enhanceDateInputs(panel);
      cleanup = enhanceCoModalSelects(panel) || (() => {});
    });

    return () => {
      window.cancelAnimationFrame(frame);
      cleanup();
    };
  }, [
    composeOpen,
    optionsLoading,
    crewOptions.length,
    vesselOptions.length,
    form.vesselId,
    form.plannedDate,
    form.changeType,
    form.onSignerRank,
    form.offSignerRank,
  ]);

  const closeCompose = useCallback(() => {
    if (saving) return;
    setComposeOpen(false);
    setForm(emptyForm);
  }, [saving]);

  const openCompose = useCallback(() => {
    if (!canWrite) {
      toast.error('Your role cannot create crew changes from this screen');
      return;
    }
    setForm(emptyForm);
    setComposeOpen(true);
  }, [canWrite]);

  const handleOnCrewPick = (crewId) => {
    const crew = crewOptions.find((c) => crewIdOf(c) === crewId);
    const name = crew
      ? String(crew.fullName || crew.name || [crew.firstName, crew.lastName].filter(Boolean).join(' ') || '').trim()
      : '';
    setForm((prev) => ({
      ...prev,
      onSignerCrewId: crewId,
      onSignerName: name || prev.onSignerName,
      onSignerRank: crew?.rank || prev.onSignerRank,
    }));
  };

  const handleOffCrewPick = (crewId) => {
    const crew = crewOptions.find((c) => crewIdOf(c) === crewId);
    const name = crew
      ? String(crew.fullName || crew.name || [crew.firstName, crew.lastName].filter(Boolean).join(' ') || '').trim()
      : '';
    setForm((prev) => ({
      ...prev,
      offSignerCrewId: crewId,
      offSignerName: name || prev.offSignerName,
      offSignerRank: crew?.rank || prev.offSignerRank,
    }));
  };

  const buildSigners = () => {
    const onSigners = [];
    const offSigners = [];
    if (form.onSignerName.trim() || form.onSignerCrewId.trim()) {
      onSigners.push({
        crew: form.onSignerCrewId.trim() || undefined,
        name: form.onSignerName.trim(),
        rank: form.onSignerRank.trim(),
      });
    }
    if (form.offSignerName.trim() || form.offSignerCrewId.trim()) {
      offSigners.push({
        crew: form.offSignerCrewId.trim() || undefined,
        name: form.offSignerName.trim(),
        rank: form.offSignerRank.trim(),
      });
    }
    return { onSigners, offSigners };
  };

  const handleSave = async () => {
    if (!canWrite) {
      toast.error('Your role cannot create crew changes from this screen');
      return;
    }
    if (!form.vesselId) {
      toast.error('Vessel is required');
      return;
    }
    if (!form.port.trim()) {
      toast.error('Port is required');
      return;
    }
    if (!form.plannedDate) {
      toast.error('Planned date is required');
      return;
    }
    const { onSigners, offSigners } = buildSigners();
    if (!onSigners.length && !offSigners.length) {
      toast.error('Add at least one on-signer or off-signer');
      return;
    }

    setSaving(true);
    try {
      const payload = {
        vesselId: form.vesselId,
        changeType: form.changeType,
        port: form.port.trim(),
        plannedDate: form.plannedDate,
        targetDate: form.plannedDate,
        country: form.country.trim() || undefined,
        agentId: form.agentId.trim() || undefined,
        estimatedCostUSD: form.estimatedCostUSD || undefined,
        notes: form.notes.trim() || undefined,
        onSigners,
        offSigners,
      };
      const res = await createCrewChange(payload);
      const saved = res?.data?.data || res?.data;
      toast.success(res?.data?.duplicate ? 'Crew change already saved' : 'Crew change saved — status draft');
      setForm(emptyForm);
      setComposeOpen(false);
      setSection(sections.find((s) => s.id === 'records')?.id || sections[0].id);
      if (saved?._id) sessionStorage.setItem('lastCrewChangeId', saved._id);
      applyRowPatch(saved);
    } catch (err) {
      toast.error(err?.response?.data?.error || err?.response?.data?.message || 'Failed to save crew change');
    } finally {
      setSaving(false);
    }
  };

  const handleSubmit = async (row) => {
    const id = row?._id || row?.id;
    if (!id) return;
    setSubmittingId(id);
    try {
      const res = await submitCrewChange(id);
      const updated = res?.data?.data;
      if (updated) applyRowPatch(updated);
      else {
        applyRowPatch({ ...row, status: 'pending_approval' });
      }
      toast.success('Submitted for approval');
    } catch (err) {
      toast.error(err?.response?.data?.error || err?.response?.data?.message || 'Submit failed');
    } finally {
      setSubmittingId(null);
    }
  };

  const tableColumns = [
    'Ref / ID',
    'Vessel',
    'Port',
    'Date',
    'Off',
    'On',
    'Status',
    'Actions',
  ];

  const renderComposeForm = () => (
    <div className="ccp-change-form">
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
              return (
                <option key={id} value={id}>{vesselSelectLabel(v)}</option>
              );
            })}
          </select>
        </FormField>
        <FormField label="Port" required>
          <input
            className="fi"
            value={form.port}
            onChange={(e) => setForm((p) => ({ ...p, port: e.target.value }))}
            placeholder="e.g. Singapore"
            disabled={saving}
          />
        </FormField>
        <FormField label="Planned Date" required>
          <input
            className="fi"
            type="date"
            value={form.plannedDate}
            onChange={(e) => setForm((p) => ({ ...p, plannedDate: e.target.value }))}
            disabled={saving}
          />
        </FormField>
      </div>

      <div className="form-row">
        <FormField label="Country">
          <input
            className="fi"
            value={form.country}
            onChange={(e) => setForm((p) => ({ ...p, country: e.target.value }))}
            placeholder="e.g. Singapore"
            disabled={saving}
          />
        </FormField>
        <FormField label="Change Type">
          <select
            className="fi"
            value={form.changeType}
            onChange={(e) => setForm((p) => ({ ...p, changeType: e.target.value }))}
            disabled={saving}
          >
            {CHANGE_TYPES.map((type) => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </FormField>
        <FormField label="Agent ID">
          <input
            className="fi"
            value={form.agentId}
            onChange={(e) => setForm((p) => ({ ...p, agentId: e.target.value }))}
            placeholder="Optional"
            disabled={saving}
          />
        </FormField>
      </div>

      <div className="form-row">
        <FormField label="Est. Cost USD">
          <input
            className="fi"
            type="number"
            min="0"
            step="1"
            placeholder="e.g. 2500"
            value={form.estimatedCostUSD}
            onChange={(e) => setForm((p) => ({ ...p, estimatedCostUSD: e.target.value }))}
            disabled={saving}
          />
        </FormField>
      </div>

      <div className="form-row ccp-form-row-full">
        <div className="ccp-signer-block">
          <span className="fl">On-Signer</span>
          <div className="ccp-signer-grid">
            <div className="ccp-signer-field">
              <select
                className="fi"
                value={form.onSignerCrewId}
                onChange={(e) => handleOnCrewPick(e.target.value)}
                disabled={saving || optionsLoading}
              >
                <option value="">Select crew (optional)</option>
                {crewOptions.map((c) => {
                  const id = crewIdOf(c);
                  return <option key={id} value={id}>{crewOptionLabel(c)}</option>;
                })}
              </select>
            </div>
            <div className="ccp-signer-field">
              <input
                className="fi"
                placeholder="Name"
                value={form.onSignerName}
                onChange={(e) => setForm((p) => ({ ...p, onSignerName: e.target.value }))}
                disabled={saving}
              />
            </div>
            <div className="ccp-signer-field">
              <select
                className="fi"
                value={form.onSignerRank}
                onChange={(e) => setForm((p) => ({ ...p, onSignerRank: e.target.value }))}
                disabled={saving}
              >
                <option value="">Rank</option>
                {ALL_CREW_RANKS.map((rank) => (
                  <option key={rank} value={rank}>{rank}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="form-row ccp-form-row-full">
        <div className="ccp-signer-block">
          <span className="fl">Off-Signer</span>
          <div className="ccp-signer-grid">
            <div className="ccp-signer-field">
              <select
                className="fi"
                value={form.offSignerCrewId}
                onChange={(e) => handleOffCrewPick(e.target.value)}
                disabled={saving || optionsLoading}
              >
                <option value="">Select crew (optional)</option>
                {crewOptions.map((c) => {
                  const id = crewIdOf(c);
                  return <option key={id} value={id}>{crewOptionLabel(c)}</option>;
                })}
              </select>
            </div>
            <div className="ccp-signer-field">
              <input
                className="fi"
                placeholder="Name"
                value={form.offSignerName}
                onChange={(e) => setForm((p) => ({ ...p, offSignerName: e.target.value }))}
                disabled={saving}
              />
            </div>
            <div className="ccp-signer-field">
              <select
                className="fi"
                value={form.offSignerRank}
                onChange={(e) => setForm((p) => ({ ...p, offSignerRank: e.target.value }))}
                disabled={saving}
              >
                <option value="">Rank</option>
                {ALL_CREW_RANKS.map((rank) => (
                  <option key={rank} value={rank}>{rank}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="form-row ccp-form-row-full">
        <FormField label="Notes">
          <textarea
            className="fi"
            rows={3}
            value={form.notes}
            onChange={(e) => setForm((p) => ({ ...p, notes: e.target.value }))}
            placeholder="Handover, travel, or logistics notes…"
            disabled={saving}
          />
        </FormField>
      </div>
    </div>
  );

  const composeModal = composeOpen && portalHost ? createPortal(
    <div
      className={`co-modal-overlay open${modalThemeClass}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="ccp-compose-title"
      onClick={closeCompose}
    >
      <div className="co-modal-panel" style={{ maxWidth: 860 }} onClick={(e) => e.stopPropagation()}>
        <div className="co-modal-content">
          <div className="co-modal-header">
            <h3 id="ccp-compose-title">
              <i className="fa-solid fa-right-left" style={{ color: 'var(--brand)' }} />
              {composeLabel}
            </h3>
            <button type="button" className="co-modal-close" aria-label="Close" onClick={closeCompose}>
              <i className="fa-solid fa-xmark" />
            </button>
          </div>
          <div className="co-modal-body" ref={modalBodyRef}>
            {optionsLoading ? (
              <div style={{ padding: '12px 0', color: 'var(--text2)', fontSize: 13 }}>
                <i className="fa-solid fa-spinner fa-spin" /> Loading crew and vessels…
              </div>
            ) : null}
            {renderComposeForm()}
          </div>
          <div className="co-modal-footer">
            <button type="button" className="tbtn co-modal-cancel" onClick={closeCompose} disabled={saving}>
              Cancel
            </button>
            <button
              type="button"
              className="tbtn pri tbtn-primary"
              onClick={handleSave}
              disabled={saving || !canWrite || optionsLoading}
            >
              <i className={`fa-solid ${saving ? 'fa-spinner fa-spin' : 'fa-floppy-disk'}`} />
              {saving ? 'Saving…' : 'Save'}
            </button>
          </div>
        </div>
      </div>
    </div>,
    portalHost
  ) : null;

  const rootProps = screenRootId ? { id: screenRootId } : {};

  return (
    <div {...rootProps} className="ccp-root card" style={{ padding: 16 }}>
      <div className="sh" style={{ marginBottom: 12 }}>
        <div>
          <h2>{title}</h2>
          {subtitle ? <div className="sub">{subtitle}</div> : null}
        </div>
      </div>

      <div className="cert-action-notice" data-state="info" style={{ marginBottom: 12 }}>
        <i className="fa-solid fa-right-left" />
        <span>
          Live shared crew changes — updates appear across all portals within ~1 second.
          {user?.staffDesignation ? ` Signed in as ${user.staffDesignation}.` : ''}
        </span>
      </div>

      <ScreenTabs
        tabs={sections.map((s) => ({ id: s.id, label: s.label }))}
        current={section}
        onChange={setSection}
        actions={(
          <>
            <input
              type="search"
              placeholder="Search ref, vessel, port, crew…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ padding: '6px 10px', borderRadius: 6, border: '1px solid var(--border, #cbd5e1)', minWidth: 180 }}
            />
            {canWrite ? (
              <Btn tone="p" icon="fa-plus" onClick={openCompose}>{composeLabel}</Btn>
            ) : null}
          </>
        )}
      />

      {loading ? (
        <div className="card" style={{ padding: 20 }}>Loading crew changes…</div>
      ) : (
        <div className="tw ccp-table-wrap">
          <table>
            <thead>
              <tr>
                {tableColumns.map((col) => <th key={col}>{col}</th>)}
              </tr>
            </thead>
            <tbody>
              {!rows.length ? (
                <tr>
                  <td colSpan={tableColumns.length} className="ccp-table-empty">
                    No crew change records yet.
                    {canWrite ? ` Click "${composeLabel}" to create one.` : ' Records appear when crewing office creates them.'}
                  </td>
                </tr>
              ) : rows.map((row) => {
                const id = row._id || row.id;
                const canSubmit = canWrite && row.status === 'draft';
                return (
                  <tr key={id}>
                    <td>{row.referenceCode || String(id).slice(-8).toUpperCase()}</td>
                    <td>{vesselNameOf(row)}</td>
                    <td>{row.port || '—'}</td>
                    <td>{formatDateShort(row.targetDate || row.createdAt)}</td>
                    <td>{signerDisplay(row.offSigners)}</td>
                    <td>{signerDisplay(row.onSigners)}</td>
                    <td><span className={statusBadgeClass(row.status)}>{formatStatusLabel(row.status)}</span></td>
                    <td>
                      <div className="ccp-row-actions">
                        {canSubmit ? (
                          <Btn
                            tone="p"
                            icon="fa-paper-plane"
                            disabled={submittingId === id}
                            onClick={() => handleSubmit(row)}
                          >
                            Submit
                          </Btn>
                        ) : null}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {composeModal}
    </div>
  );
}
