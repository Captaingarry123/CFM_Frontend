/**
 * F25 — Shore Accommodation & Cabins (live /api/accommodations)
 */
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../../contexts/AuthContext';
import { subscribeToAccommodationLiveRefresh, LIVE_REFRESH_DEBOUNCE_MS } from '../../services/socket';
import { loadClientCrewList } from '../../services/clientCrewWiring';
import {
  loadAccommodations,
  loadAccommodationVesselOptions,
  createAccommodation,
  updateAccommodation,
  activateAccommodation,
  completeAccommodation,
  reviewAccommodation,
  verifyAccommodation,
  KIND_OPTIONS,
  kindLabel,
  locationLabel,
  occupantsLabel,
  occupantsForRow,
  reviewCellDisplay,
  filterAccommodationRows,
  hasActiveAccommodationFilters,
  statusTone,
  patchAccommodationList,
  mergeAccommodationRecord,
  extractAccommodationRecordFromPayload,
  accommodationRecordKey,
} from '../../services/accommodationsWiring';
import ShoreAccommodationSelect from './ShoreAccommodationSelect';
import usePortalModalTheme from '../../hooks/usePortalModalTheme';
import './ShoreAccommodationScreen.css';

function normalizeRoleKey(user) {
  const fromLogin = String(user?.loginRole || '')
    .trim()
    .toLowerCase()
    .replace(/-/g, '_');
  if (fromLogin) return fromLogin;
  return String(user?.portalRole || '')
    .trim()
    .toLowerCase()
    .replace(/-/g, '_');
}

function resolvePortalCapabilities(user) {
  const roleKey = normalizeRoleKey(user);
  const d = String(user?.staffDesignation || user?.designation || user?.role || '').toLowerCase();
  const loginPortal = String(user?.loginPortal || '').toLowerCase();
  const userType = String(user?.userType || '').toLowerCase();

  const isMaster =
    userType === 'vessel' ||
    roleKey === 'master' ||
    /\bmaster\b/.test(d);

  const isCoordinator =
    !isMaster &&
    (roleKey === 'crewing_coordinator' ||
      roleKey === 'crewing_assistant' ||
      roleKey === 'crewing_assist' ||
      /coordinator/.test(d) ||
      (loginPortal === 'hr-crewing' && /coordinator|assistant|asst/.test(d)));

  const isOfficer =
    !isCoordinator &&
    !isMaster &&
    (roleKey === 'crewing_officer' ||
      roleKey === 'senior_crewing_officer' ||
      loginPortal.includes('crewing-officer') ||
      ((/crewing\s*officer/.test(d) && !/senior/.test(d)) || /senior\s*crewing/.test(d)));

  const isSupt =
    !isCoordinator &&
    !isMaster &&
    (roleKey === 'crewing_superintendent' ||
      /crew(ing)?\s*sup(erintendent)?|crew\s*supt/.test(d));

  const isManager =
    !isCoordinator &&
    !isOfficer &&
    !isSupt &&
    !isMaster &&
    (roleKey === 'crewing_manager' || /crewing\s*manager|crew\s*manager/.test(d));

  return {
    canCreate: isCoordinator,
    canActivate: isCoordinator,
    canComplete: isCoordinator,
    canReview: isOfficer,
    canVerify: isSupt,
    isCoordinator,
    isOfficer,
    isSupt,
    isMaster,
    isManager,
    showPendingStatusFilter: isCoordinator,
    showActiveStatusFilter: isOfficer,
    showVesselFilter: !isMaster,
  };
}

function workflowHint(caps, tab) {
  if (tab === 'transit') {
    return 'Transit Log — completed accommodations (Coordinator lifecycle: Complete moves records here).';
  }
  if (caps.isCoordinator) {
    return 'Coordinator: New Check-In → Pending → Activate (occupied yes) → Officer Review & Supt Verify on active → Complete → Transit Log.';
  }
  if (caps.isOfficer) {
    return 'Officer: Pending records are hidden. Review active accommodations only (View → Review).';
  }
  if (caps.isSupt) {
    return 'Superintendent: Verify active accommodations (View → Verify). Create/Activate/Complete are Coordinator-only.';
  }
  if (caps.isMaster) {
    return 'Master: View-only — active and completed records for your vessel (pending is coordinator-only). Use Transit Log for history.';
  }
  if (caps.isManager) {
    return 'Crewing Manager: Read-only oversight — search and filter fleet accommodation records.';
  }
  return 'View accommodation records for your role.';
}

function emptyViewMessage(caps, tab, loading, loadError, filtersActive) {
  if (loadError) return loadError;
  if (filtersActive) return 'No records match your filters. Try Clear Filters or broaden your search.';
  if (tab === 'transit') return 'No completed records in Transit Log.';
  if (caps.isCoordinator) return 'No pending or active records. Use + New Check-In to start.';
  if (caps.isOfficer) {
    return 'No active records yet. On Coordinator portal: Save check-in → Activate (Pending records never appear here until Active).';
  }
  if (caps.isSupt) return 'No active records to verify.';
  if (caps.isMaster) return 'No accommodation records for your vessel in this view.';
  if (caps.isManager) return 'No accommodation records match your filters.';
  return 'No records in this view.';
}

function newIdempotencyKey() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID();
  return `acc-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function formatDate(value) {
  if (!value) return '—';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleString(undefined, { dateStyle: 'short', timeStyle: 'short' });
}

function formatTableDate(value) {
  if (!value) return '—';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleString(undefined, {
    month: 'numeric',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function formatUsd(value) {
  if (value == null || value === '') return '—';
  const num = Number(value);
  if (!Number.isFinite(num)) return '—';
  return new Intl.NumberFormat(undefined, { style: 'currency', currency: 'USD' }).format(num);
}

function DetailField({ label, children, wide }) {
  return (
    <div className={`f25-detail-field${wide ? ' f25-detail-field--wide' : ''}`}>
      <span className="f25-detail-field-label">{label}</span>
      <div className="f25-detail-field-value">{children}</div>
    </div>
  );
}

function YesNoPill({ yes, yesLabel = 'Yes', noLabel = 'No' }) {
  return (
    <span className={`f25-detail-pill${yes ? ' f25-detail-pill--yes' : ' f25-detail-pill--no'}`}>
      {yes ? yesLabel : noLabel}
    </span>
  );
}

function RowActionButton({ icon, label, onClick, tone = 'default' }) {
  return (
    <button
      type="button"
      className={`f25-row-btn f25-row-btn--${tone}`}
      onClick={onClick}
      title={label}
      aria-label={label}
    >
      <i className={`fa-solid ${icon}`} aria-hidden="true" />
      <span>{label}</span>
    </button>
  );
}

function recordId(row) {
  return row?.id || row?._id;
}

function f25ModalPortal(content) {
  if (!content || typeof document === 'undefined') return null;
  return createPortal(content, document.body);
}

function createdAccommodationId(res) {
  const rec = res?.data?.data || res?.data || res;
  return rec?.accommodationId || '';
}

const emptyForm = {
  kind: 'hotel',
  vesselId: '',
  hotelName: '',
  deck: '',
  cabinNo: '',
  berths: '',
  costPerNightUSD: '',
  occupantIds: [],
};

export default function ShoreAccommodationScreen({ title = 'Shore Accommodation' }) {
  const { user } = useAuth();
  const caps = useMemo(() => resolvePortalCapabilities(user), [user]);
  const [tab, setTab] = useState('current');
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [searchInput, setSearchInput] = useState('');
  const [search, setSearch] = useState('');
  const [kindFilter, setKindFilter] = useState('');
  const [vesselFilter, setVesselFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [occupiedFilter, setOccupiedFilter] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [vessels, setVessels] = useState([]);
  const [vesselsLoading, setVesselsLoading] = useState(false);
  const [crewOptions, setCrewOptions] = useState([]);
  const [crewLoading, setCrewLoading] = useState(false);
  const [crewPickId, setCrewPickId] = useState('');
  const [crewSearch, setCrewSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingRow, setEditingRow] = useState(null);
  const [detailRow, setDetailRow] = useState(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const idempotencyRef = useRef(newIdempotencyKey());
  const screenRef = useRef(null);
  const fetchSeqRef = useRef(0);
  const modalThemeActive = modalOpen || Boolean(detailRow);
  const { f25ThemeClass } = usePortalModalTheme(modalThemeActive);

  useEffect(() => {
    const t = setTimeout(() => setSearch(searchInput.trim()), 350);
    return () => clearTimeout(t);
  }, [searchInput]);

  /** Portal-wide select/date DOM enhancers break React-controlled F25 controls — strip if present. */
  useEffect(() => {
    const roots = [
      screenRef.current,
      document.querySelector('.f25-modal-backdrop--form'),
    ].filter(Boolean);
    if (!roots.length) return undefined;
    roots.forEach((root) => {
      root.querySelectorAll('.portal-select-shell').forEach((shell) => shell.remove());
      root.querySelectorAll('select.native-select-hidden').forEach((select) => {
        select.classList.remove('native-select-hidden');
      });
      root.querySelectorAll('.date-input-wrap').forEach((wrap) => {
        const input = wrap.querySelector('input');
        if (input?.parentNode === wrap && wrap.parentNode) {
          wrap.parentNode.insertBefore(input, wrap);
          wrap.remove();
          delete input.dataset.dateEnhanced;
          input.classList.remove('date-input-enhanced');
        }
      });
    });
    return undefined;
  }, [modalOpen]);

  const filterCriteria = useMemo(
    () => ({
      tab,
      search,
      kindFilter,
      vesselFilter,
      statusFilter,
      occupiedFilter,
      dateFrom,
      dateTo,
      allowPending: caps.isCoordinator,
    }),
    [tab, search, kindFilter, vesselFilter, statusFilter, occupiedFilter, dateFrom, dateTo, caps.isCoordinator],
  );

  const filtersActive = useMemo(
    () => hasActiveAccommodationFilters(filterCriteria),
    [filterCriteria],
  );

  const listParams = useMemo(() => {
    const params = {};
    if (search) {
      params.q = search;
      params.search = search;
    }
    if (tab === 'transit') {
      params.status = 'completed';
      params.includeHistory = 'true';
    } else if (statusFilter) {
      params.status = statusFilter;
    } else if (tab === 'current' && (caps.isOfficer || caps.isSupt || caps.isMaster)) {
      params.status = 'active';
    }
    if (kindFilter) params.kind = kindFilter;
    if (vesselFilter) params.vesselId = vesselFilter;
    if (occupiedFilter === 'yes') params.occupied = 'true';
    if (occupiedFilter === 'no') params.occupied = 'false';
    if (dateFrom) params.dateFrom = dateFrom;
    if (dateTo) params.dateTo = dateTo;
    return params;
  }, [tab, search, kindFilter, vesselFilter, statusFilter, occupiedFilter, dateFrom, dateTo, caps.isOfficer, caps.isSupt, caps.isMaster]);

  const applyAccommodationPatch = useCallback((incoming) => {
    if (!incoming) return;
    setRows((prev) => patchAccommodationList(prev, incoming));
    setDetailRow((prev) => {
      if (!prev) return prev;
      const match =
        accommodationRecordKey(prev) === accommodationRecordKey(incoming)
        || (incoming.accommodationId && prev.accommodationId === incoming.accommodationId);
      return match ? mergeAccommodationRecord(prev, incoming) : prev;
    });
  }, []);

  const fetchList = useCallback(async () => {
    const seq = ++fetchSeqRef.current;
    setLoading(true);
    setLoadError('');
    try {
      const list = await loadAccommodations(listParams);
      if (seq !== fetchSeqRef.current) return;
      const filtered = filterAccommodationRows(list, filterCriteria, vessels);
      setRows(filtered);
    } catch (err) {
      if (seq !== fetchSeqRef.current) return;
      setRows([]);
      const msg = err?.response?.data?.error || err?.message || 'Failed to load accommodations';
      setLoadError(msg);
      if (err?.response?.status !== 401) toast.error(msg);
    } finally {
      if (seq === fetchSeqRef.current) setLoading(false);
    }
  }, [listParams, filterCriteria, vessels]);

  useEffect(() => {
    fetchList();
  }, [fetchList]);

  useEffect(() => {
    if (!detailRow && !modalOpen) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [detailRow, modalOpen]);

  useEffect(() => {
    return subscribeToAccommodationLiveRefresh(
      fetchList,
      LIVE_REFRESH_DEBOUNCE_MS,
      (payload) => {
        const rec = extractAccommodationRecordFromPayload(payload);
        if (rec) applyAccommodationPatch(rec);
      },
    );
  }, [fetchList, applyAccommodationPatch]);

  const loadVessels = useCallback(() => {
    if (caps.isMaster) {
      const v = user?.vessel;
      const id = v && typeof v === 'object' ? v._id || v.id : v;
      const name = v && typeof v === 'object' ? v.name || v.vesselName : user?.vesselName;
      if (id) {
        setVessels([{ _id: id, id, name: name || 'My vessel' }]);
      } else {
        setVessels([]);
      }
      return;
    }
    setVesselsLoading(true);
    loadAccommodationVesselOptions(user)
      .then((list) => {
        setVessels(list);
        if (!list.length && caps.canCreate) {
          toast.error('No vessels available for your account');
        }
      })
      .catch(() => {
        setVessels([]);
        if (caps.showVesselFilter && caps.canCreate) {
          toast.error('Could not load vessels');
        }
      })
      .finally(() => setVesselsLoading(false));
  }, [user, caps.isMaster, caps.canCreate, caps.showVesselFilter]);

  const loadCrew = useCallback(() => {
    setCrewLoading(true);
    loadClientCrewList({ limit: 500 })
      .then(({ crews }) => setCrewOptions(Array.isArray(crews) ? crews : []))
      .catch(() => {
        setCrewOptions([]);
        toast.error('Could not load crew list');
      })
      .finally(() => setCrewLoading(false));
  }, []);

  useEffect(() => {
    loadVessels();
    if (caps.canCreate) loadCrew();
  }, [loadVessels, loadCrew, caps.canCreate]);

  useEffect(() => {
    if (tab === 'transit') {
      setStatusFilter('');
      setOccupiedFilter('');
    }
  }, [tab]);

  const filteredCrewOptions = useMemo(() => {
    const q = crewSearch.trim().toLowerCase();
    if (!q) return crewOptions;
    return crewOptions.filter((c) => {
      const label = `${c.fullName || c.name || ''} ${c.rank || c.designation || ''}`.toLowerCase();
      return label.includes(q);
    });
  }, [crewOptions, crewSearch]);

  const kindFilterOptions = useMemo(
    () => [{ value: '', label: 'All kinds' }, ...KIND_OPTIONS],
    [],
  );

  const vesselFilterOptions = useMemo(
    () => [
      { value: '', label: vesselsLoading ? 'Loading…' : 'All vessels' },
      ...vessels.map((v) => ({
        value: String(v._id || v.id),
        label: v.name || v.vesselName || 'Vessel',
      })),
    ],
    [vessels, vesselsLoading],
  );

  const formVesselOptions = useMemo(
    () => vessels.map((v) => ({
      value: String(v._id || v.id),
      label: v.name || v.vesselName || 'Vessel',
    })),
    [vessels],
  );

  const coordinatorStatusOptions = useMemo(
    () => [
      { value: '', label: 'Pending + Active' },
      { value: 'pending', label: 'Pending only' },
      { value: 'active', label: 'Active only' },
    ],
    [],
  );

  const officerStatusOptions = useMemo(
    () => [
      { value: '', label: 'All active' },
      { value: 'active', label: 'Active only' },
    ],
    [],
  );

  const occupiedFilterOptions = useMemo(
    () => [
      { value: '', label: 'All' },
      { value: 'yes', label: 'Occupied' },
      { value: 'no', label: 'Not occupied' },
    ],
    [],
  );

  const crewPickOptions = useMemo(
    () => filteredCrewOptions.map((c) => {
      const cid = String(c._id || c.id);
      return {
        value: cid,
        label: `${c.fullName || c.name} — ${c.rank || c.designation || ''}`.trim(),
      };
    }),
    [filteredCrewOptions],
  );

  const clearFilters = () => {
    setSearchInput('');
    setSearch('');
    setKindFilter('');
    setVesselFilter('');
    setStatusFilter('');
    setOccupiedFilter('');
    setDateFrom('');
    setDateTo('');
  };

  const closeFormModal = () => {
    if (saving) return;
    setModalOpen(false);
    setEditingRow(null);
  };

  const openCreate = () => {
    idempotencyRef.current = newIdempotencyKey();
    setEditingRow(null);
    setForm(emptyForm);
    setCrewPickId('');
    setCrewSearch('');
    setModalOpen(true);
  };

  const openEdit = (row) => {
    setEditingRow(row);
    setForm({
      kind: row.kind || 'hotel',
      vesselId: row.vesselId || row.vessel || '',
      hotelName: row.hotelName || '',
      deck: row.deck || '',
      cabinNo: row.cabinNo || '',
      berths: row.berths != null && row.berths !== '' ? String(row.berths) : '',
      costPerNightUSD:
        row.costPerNightUSD != null && row.costPerNightUSD !== '' ? String(row.costPerNightUSD) : '',
      occupantIds: (row.occupants || [])
        .map((o) => o.crewId || o.crew)
        .filter(Boolean)
        .map(String),
    });
    setCrewPickId('');
    setCrewSearch('');
    setModalOpen(true);
  };

  const addOccupant = () => {
    if (!crewPickId) return;
    setForm((f) => {
      if (f.occupantIds.includes(crewPickId)) return f;
      return { ...f, occupantIds: [...f.occupantIds, crewPickId] };
    });
    setCrewPickId('');
  };

  const removeOccupant = (id) => {
    setForm((f) => ({ ...f, occupantIds: f.occupantIds.filter((x) => x !== id) }));
  };

  const occupantLabel = (id) => {
    const c = crewOptions.find((row) => String(row._id || row.id) === String(id));
    if (!c) return id;
    return `${c.fullName || c.name || 'Crew'}${c.rank || c.designation ? ` — ${c.rank || c.designation}` : ''}`;
  };

  const buildOccupantsPayload = (ids, savedOccupants = []) =>
    ids.map((id) => {
      const c = crewOptions.find((row) => String(row._id || row.id) === String(id));
      const saved = savedOccupants.find(
        (o) => String(o.crewId || o.crew) === String(id),
      );
      return {
        crew: id,
        crewId: id,
        name: c?.fullName || c?.name || saved?.name || '',
        rank: c?.rank || c?.designation || saved?.rank || '',
      };
    }).filter((o) => o.crew);

  const onSave = async (e) => {
    e.preventDefault();
    if (!form.kind) {
      toast.error('Kind is required');
      return;
    }
    if (form.kind === 'vessel' && !form.vesselId) {
      toast.error('Vessel is required for this kind');
      return;
    }
    if (form.kind !== 'vessel' && !form.vesselId && !form.hotelName.trim()) {
      toast.error('Vessel or hotel name is required');
      return;
    }
    setSaving(true);
    try {
      const occupantIds = [...form.occupantIds];
      if (crewPickId && !occupantIds.some((id) => String(id) === String(crewPickId))) {
        occupantIds.push(crewPickId);
      }
      const payload = {
        kind: form.kind,
        vesselId: form.vesselId || undefined,
        hotelName: form.hotelName.trim() || undefined,
        deck: form.deck.trim() || undefined,
        cabinNo: form.cabinNo.trim() || undefined,
        berths: form.berths !== '' ? Number(form.berths) : undefined,
        costPerNightUSD: form.costPerNightUSD !== '' ? Number(form.costPerNightUSD) : undefined,
        occupants: buildOccupantsPayload(
          occupantIds,
          editingRow?.occupants || [],
        ),
      };
      const editId = editingRow ? recordId(editingRow) : null;
      let res;
      if (editId) {
        res = await updateAccommodation(editId, payload);
        toast.success(`Updated ${res?.data?.accommodationId || editingRow.accommodationId || 'record'}`);
      } else {
        res = await createAccommodation(payload, idempotencyRef.current);
        const accId = createdAccommodationId(res);
        if (res.duplicate) {
          toast.success(accId ? `Record already saved (${accId})` : 'Record already saved (same check-in)');
        } else {
          toast.success(accId ? `Saved ${accId}` : 'Accommodation saved');
        }
      }
      closeFormModal();
      setTab('current');
      fetchList();
      if (detailRow && editId && String(recordId(detailRow)) === String(editId)) {
        setDetailRow(res?.data || detailRow);
      }
    } catch (err) {
      toast.error(err?.response?.data?.error || err?.message || 'Save failed');
    } finally {
      setSaving(false);
    }
  };

  const runAction = async (label, fn) => {
    try {
      const res = await fn();
      toast.success(label);
      const rec = res?.data;
      if (rec) applyAccommodationPatch(rec);
      fetchList();
    } catch (err) {
      toast.error(err?.response?.data?.error || err?.message || 'Action failed');
    }
  };

  const renderWorkflowActions = (row, { includeView = false, fromDetail = false } = {}) => {
    const id = recordId(row);
    return (
      <div className="f25-actions">
        {includeView && (
          <RowActionButton icon="fa-eye" label="View" tone="view" onClick={() => setDetailRow(row)} />
        )}
        {caps.canCreate && tab === 'current' && row.status !== 'completed' && (
          <RowActionButton
            icon="fa-pen"
            label="Edit"
            tone="edit"
            onClick={() => {
              openEdit(row);
              if (fromDetail) setDetailRow(null);
            }}
          />
        )}
        {caps.canActivate && row.status === 'pending' && (
          <RowActionButton
            icon="fa-circle-play"
            label="Activate"
            tone="activate"
            onClick={() => runAction('Activated', () => activateAccommodation(id))}
          />
        )}
        {caps.canComplete && row.status === 'active' && (
          <RowActionButton
            icon="fa-flag-checkered"
            label="Complete"
            tone="complete"
            onClick={() => runAction('Completed', () => completeAccommodation(id))}
          />
        )}
        {caps.canReview && row.status === 'active' && !row.reviewedAt && (
          <RowActionButton
            icon="fa-clipboard-check"
            label="Review"
            tone="review"
            onClick={() => runAction('Review recorded', () => reviewAccommodation(id))}
          />
        )}
        {caps.canVerify && row.status === 'active' && !row.verified && (
          <RowActionButton
            icon="fa-circle-check"
            label="Verify"
            tone="verify"
            onClick={() => runAction('Verified', () => verifyAccommodation(id))}
          />
        )}
      </div>
    );
  };

  const renderActions = (row) => renderWorkflowActions(row, { includeView: true });

  const detailOccupants = useMemo(
    () => (detailRow ? occupantsForRow(detailRow) : []),
    [detailRow],
  );

  return (
    <div className="f25-screen" ref={screenRef}>
      <div className="f25-head">
        <div className="f25-title-row">
          <h2>{title}</h2>
        </div>
        <p className="f25-flow-hint">{workflowHint(caps, tab)}</p>
        <div
          className={`f25-filters-card${tab === 'transit' ? ' f25-filters-card--transit' : ''}${filtersActive ? ' f25-filters-card--active' : ''}`}
        >
          <div className="f25-toolbar">
            <div className="f25-toolbar-filters">
            <div className="f25-filter-group f25-filter-group--search">
              <span className="f25-filter-label">Search</span>
              <input
                className="f25-search"
                type="search"
                aria-label="Search accommodations"
                placeholder="ID, vessel, hotel, cabin, occupant…"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
              />
            </div>
            <span className="f25-filter-divider" aria-hidden="true" />
            <div className="f25-filter-group">
              <span className="f25-filter-label">Kind</span>
              <ShoreAccommodationSelect
                ariaLabel="Filter by kind"
                value={kindFilter}
                onChange={setKindFilter}
                options={kindFilterOptions}
              />
            </div>
            {caps.showVesselFilter && (
              <div className="f25-filter-group">
                <span className="f25-filter-label">Vessel</span>
                <ShoreAccommodationSelect
                  className="shore-acc-select--vessel"
                  ariaLabel="Filter by vessel"
                  value={vesselFilter}
                  onChange={setVesselFilter}
                  options={vesselFilterOptions}
                  disabled={vesselsLoading}
                />
              </div>
            )}
            {caps.isMaster && vessels[0] && (
              <div className="f25-filter-group f25-filter-group--readonly">
                <span className="f25-filter-label">Vessel</span>
                <span className="f25-vessel-pill">{vessels[0].name || vessels[0].vesselName || 'My vessel'}</span>
              </div>
            )}
            {tab === 'current' && caps.showPendingStatusFilter && (
              <div className="f25-filter-group">
                <span className="f25-filter-label">Status</span>
                <ShoreAccommodationSelect
                  ariaLabel="Filter by status"
                  value={statusFilter}
                  onChange={setStatusFilter}
                  options={coordinatorStatusOptions}
                />
              </div>
            )}
            {tab === 'current' && caps.showActiveStatusFilter && (
              <div className="f25-filter-group">
                <span className="f25-filter-label">Status</span>
                <ShoreAccommodationSelect
                  ariaLabel="Filter by status"
                  value={statusFilter}
                  onChange={setStatusFilter}
                  options={officerStatusOptions}
                />
              </div>
            )}
            {tab === 'current' && (
              <div className="f25-filter-group">
                <span className="f25-filter-label">Occupied</span>
                <ShoreAccommodationSelect
                  ariaLabel="Filter by occupied"
                  value={occupiedFilter}
                  onChange={setOccupiedFilter}
                  options={occupiedFilterOptions}
                />
              </div>
            )}
            <span className="f25-filter-divider" aria-hidden="true" />
            <div className="f25-filter-group">
              <span className="f25-filter-label">From</span>
              <input
                className="f25-filter f25-filter--date"
                type="date"
                data-no-date-enhance="true"
                aria-label="Created from date"
                value={dateFrom}
                onChange={(e) => setDateFrom(e.target.value)}
              />
            </div>
            <div className="f25-filter-group">
              <span className="f25-filter-label">To</span>
              <input
                className="f25-filter f25-filter--date"
                type="date"
                data-no-date-enhance="true"
                aria-label="Created to date"
                value={dateTo}
                onChange={(e) => setDateTo(e.target.value)}
              />
            </div>
            <div className="f25-filter-group f25-filter-group--clear">
              <button type="button" className="f25-action f25-action--toolbar" onClick={clearFilters}>
                Clear Filters
              </button>
            </div>
            </div>
            {caps.canCreate && tab === 'current' && (
            <div className="f25-toolbar-actions">
                <button type="button" className="f25-btn primary" onClick={openCreate}>
                  + New Check-In
                </button>
            </div>
            )}
          </div>
        </div>
      </div>

      {(filtersActive || (!loading && rows.length > 0)) && (
        <p className="f25-filter-summary" aria-live="polite">
          {loading ? 'Updating list…' : `Showing ${rows.length} record${rows.length === 1 ? '' : 's'}${filtersActive ? ' (filters applied)' : ''}`}
        </p>
      )}

      <div className="f25-tabs">
        <button
          type="button"
          className={`f25-tab${tab === 'current' ? ' active' : ''}`}
          onClick={() => setTab('current')}
        >
          Current Occupants
        </button>
        <button
          type="button"
          className={`f25-tab${tab === 'transit' ? ' active' : ''}`}
          onClick={() => setTab('transit')}
        >
          Transit Log
        </button>
      </div>

      <div className="f25-table-wrap">
        <table className="f25-table">
          <colgroup>
            <col className="f25-col-id" />
            <col className="f25-col-kind" />
            <col className="f25-col-location" />
            <col className="f25-col-num" />
            <col className="f25-col-num" />
            <col className="f25-col-num" />
            <col className="f25-col-occupants" />
            <col className="f25-col-cost" />
            <col className="f25-col-status" />
            <col className="f25-col-flag" />
            <col className="f25-col-flag" />
            <col className="f25-col-flag" />
            <col className="f25-col-date" />
            <col className="f25-col-actions" />
          </colgroup>
          <thead>
            <tr>
              <th className="f25-th-id">ID</th>
              <th className="f25-th-compact">Kind</th>
              <th className="f25-th-location">Vessel / Hotel</th>
              <th className="f25-th-compact">Deck</th>
              <th className="f25-th-compact">Cabin</th>
              <th className="f25-th-compact">Berths</th>
              <th className="f25-th-occupants">Occupants</th>
              <th className="f25-th-compact">Cost</th>
              <th className="f25-th-status">Status</th>
              <th className="f25-th-flag">Occ.</th>
              <th className="f25-th-flag" title="Crewing Officer review on active records">Rev.</th>
              <th className="f25-th-flag" title="Crewing Superintendent verification">Ver.</th>
              <th className="f25-th-date">Created</th>
              <th className="f25-th-actions">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading && rows.length === 0 ? (
              <tr><td colSpan={14} className="f25-empty">Loading…</td></tr>
            ) : loadError && rows.length === 0 ? (
              <tr><td colSpan={14} className="f25-empty">{loadError}</td></tr>
            ) : rows.length === 0 ? (
              <tr><td colSpan={14} className="f25-empty">{emptyViewMessage(caps, tab, loading, loadError, filtersActive)}</td></tr>
            ) : (
              rows.map((row) => {
                const review = reviewCellDisplay(row);
                return (
                <tr key={String(recordId(row))}>
                  <td className="f25-cell-id" title={row.accommodationId || recordId(row)}>
                    {row.accommodationId || recordId(row)}
                  </td>
                  <td className="f25-cell-kind">{kindLabel(row.kind)}</td>
                  <td className="f25-cell-location">
                    <span className="f25-cell-clamp">{locationLabel(row)}</span>
                  </td>
                  <td className="f25-cell-num">{row.deck || '—'}</td>
                  <td className="f25-cell-num">{row.cabinNo || '—'}</td>
                  <td className="f25-cell-num">{row.berths ?? '—'}</td>
                  <td className="f25-cell-occupants" title={occupantsLabel(row)}>
                    <span className="f25-cell-clamp">{occupantsLabel(row)}</span>
                  </td>
                  <td className="f25-cell-num">{row.costPerNightUSD != null ? `$${row.costPerNightUSD}` : '—'}</td>
                  <td className="f25-cell-status">
                    <span className={`f25-badge ${statusTone(row.status)}`}>{row.status}</span>
                  </td>
                  <td className="f25-cell-flag">{row.occupied ? 'Yes' : 'No'}</td>
                  <td
                    className={`f25-cell-flag f25-cell-flag--${review.tone}`}
                    title={review.title || undefined}
                  >
                    {review.text}
                  </td>
                  <td
                    className={`f25-cell-flag${row.verified ? ' f25-cell-flag--yes' : ' f25-cell-flag--pending'}`}
                    title={row.verified ? 'Superintendent verified' : 'Awaiting Supt verify on active record'}
                  >
                    {row.verified ? 'Yes' : 'No'}
                  </td>
                  <td className="f25-cell-date">{formatTableDate(row.createdAt)}</td>
                  <td className="f25-cell-actions">{renderActions(row)}</td>
                </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {modalOpen && f25ModalPortal(
        <div className={`f25-modal-backdrop f25-modal-backdrop--form${f25ThemeClass}`} role="presentation" onClick={closeFormModal}>
          <div className="f25-modal" role="dialog" aria-labelledby="f25-checkin-title" onClick={(e) => e.stopPropagation()}>
            <div className="f25-modal-header">
              <h3 id="f25-checkin-title">{editingRow ? 'Edit Check-In' : 'New Check-In'}</h3>
              {editingRow?.accommodationId && (
                <p className="f25-modal-header-meta">{editingRow.accommodationId}</p>
              )}
            </div>
            <form className="f25-form" onSubmit={onSave}>
              <div className="f25-form-grid">
                <div className="f25-field">
                  <label>Kind *</label>
                  <ShoreAccommodationSelect
                    compact={false}
                    ariaLabel="Accommodation kind"
                    value={form.kind}
                    onChange={(kind) => setForm((f) => ({ ...f, kind }))}
                    options={KIND_OPTIONS}
                  />
                </div>
                <div className="f25-field">
                  <label>Vessel {form.kind === 'vessel' ? '*' : ''}</label>
                  <ShoreAccommodationSelect
                    compact={false}
                    ariaLabel="Vessel"
                    placeholder={vesselsLoading ? 'Loading…' : '— Select vessel —'}
                    emptyMessage={vesselsLoading ? 'Loading vessels…' : 'No vessels available'}
                    value={form.vesselId}
                    onChange={(vesselId) => setForm((f) => ({ ...f, vesselId }))}
                    options={formVesselOptions}
                    disabled={vesselsLoading}
                  />
                </div>
                <div className="f25-field full">
                  <label>Hotel name {form.kind !== 'vessel' ? '*' : ''}</label>
                  <input
                    className="f25-control"
                    value={form.hotelName}
                    onChange={(e) => setForm((f) => ({ ...f, hotelName: e.target.value }))}
                    placeholder="e.g. Harbour View Marine Hotel"
                  />
                </div>
                <div className="f25-field">
                  <label>Deck</label>
                  <input className="f25-control" value={form.deck} onChange={(e) => setForm((f) => ({ ...f, deck: e.target.value }))} />
                </div>
                <div className="f25-field">
                  <label>Cabin No</label>
                  <input className="f25-control" value={form.cabinNo} onChange={(e) => setForm((f) => ({ ...f, cabinNo: e.target.value }))} />
                </div>
                <div className="f25-field">
                  <label>Berths</label>
                  <input
                    className="f25-control"
                    type="number"
                    min="0"
                    value={form.berths}
                    onChange={(e) => setForm((f) => ({ ...f, berths: e.target.value }))}
                  />
                </div>
                <div className="f25-field">
                  <label>Cost per night (USD)</label>
                  <input
                    className="f25-control"
                    type="number"
                    min="0"
                    step="0.01"
                    value={form.costPerNightUSD}
                    onChange={(e) => setForm((f) => ({ ...f, costPerNightUSD: e.target.value }))}
                  />
                </div>
                <div className="f25-field full">
                  <label>Occupants</label>
                  <input
                    className="f25-control"
                    type="search"
                    placeholder="Search crew…"
                    value={crewSearch}
                    onChange={(e) => setCrewSearch(e.target.value)}
                    disabled={crewLoading}
                  />
                  <div className="f25-occupant-picker">
                    <ShoreAccommodationSelect
                      compact={false}
                      ariaLabel="Select crew member"
                      placeholder={crewLoading ? 'Loading crew…' : 'Select crew member'}
                      emptyMessage={crewLoading ? 'Loading crew…' : 'No crew match your search'}
                      value={crewPickId}
                      onChange={setCrewPickId}
                      options={crewPickOptions}
                      disabled={crewLoading}
                    />
                    <button type="button" className="f25-action" onClick={addOccupant}>
                      + Add
                    </button>
                  </div>
                  {form.occupantIds.length > 0 && (
                    <ul className="f25-occupant-list">
                      {form.occupantIds.map((oid) => (
                        <li key={oid}>
                          <span>{occupantLabel(oid)}</span>
                          <button type="button" className="f25-action" onClick={() => removeOccupant(oid)}>
                            Remove
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
              <div className="f25-modal-actions">
                <button type="button" className="f25-action" disabled={saving} onClick={closeFormModal}>
                  Cancel
                </button>
                <button type="submit" className="f25-btn primary" disabled={saving}>
                  {saving ? 'Saving…' : editingRow ? 'Update' : 'Save'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {detailRow && f25ModalPortal(
        <div className={`f25-modal-backdrop f25-modal-backdrop--detail${f25ThemeClass}`} role="presentation" onClick={() => setDetailRow(null)}>
          <div className="f25-modal f25-modal--detail" role="dialog" aria-labelledby="f25-detail-title" onClick={(e) => e.stopPropagation()}>
            <div className="f25-detail-hero">
              <div className="f25-detail-hero-text">
                <p className="f25-detail-eyebrow">{kindLabel(detailRow.kind)}</p>
                <h3 id="f25-detail-title">{detailRow.accommodationId || 'Accommodation'}</h3>
                <p className="f25-detail-subtitle">{locationLabel(detailRow)}</p>
              </div>
              <span className={`f25-badge f25-detail-status ${statusTone(detailRow.status)}`}>{detailRow.status}</span>
            </div>
            <div className="f25-detail-body">
              <section className="f25-detail-card">
                <h4 className="f25-detail-card-title">
                  <i className="fa-solid fa-location-dot" aria-hidden="true" />
                  Location & cabin
                </h4>
                <div className="f25-detail-fields">
                  {detailRow.vesselName && (
                    <DetailField label="Vessel">{detailRow.vesselName}</DetailField>
                  )}
                  {detailRow.hotelName && (
                    <DetailField label="Hotel / shore">{detailRow.hotelName}</DetailField>
                  )}
                  {!detailRow.vesselName && !detailRow.hotelName && (
                    <DetailField label="Location">—</DetailField>
                  )}
                  <DetailField label="Deck">{detailRow.deck || '—'}</DetailField>
                  <DetailField label="Cabin">{detailRow.cabinNo || '—'}</DetailField>
                  <DetailField label="Berths">{detailRow.berths ?? '—'}</DetailField>
                  <DetailField label="Cost / night">
                    <span className="f25-detail-cost">{formatUsd(detailRow.costPerNightUSD)}</span>
                  </DetailField>
                </div>
              </section>
              <section className="f25-detail-card">
                <h4 className="f25-detail-card-title">
                  <i className="fa-solid fa-users" aria-hidden="true" />
                  Occupants
                </h4>
                {detailOccupants.length ? (
                  <ul className="f25-detail-occupants">
                    {detailOccupants.map((o, idx) => (
                      <li key={`${o.name}-${o.rank}-${idx}`} className="f25-detail-occupant-chip">
                        <span className="f25-detail-occupant-name">{o.name}</span>
                        {o.rank ? <span className="f25-detail-occupant-rank">{o.rank}</span> : null}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="f25-detail-empty">No occupants on this record.</p>
                )}
              </section>
              <section className="f25-detail-card">
                <h4 className="f25-detail-card-title">
                  <i className="fa-solid fa-clipboard-check" aria-hidden="true" />
                  Workflow
                </h4>
                <div className="f25-detail-fields">
                  <DetailField label="Occupied">
                    <YesNoPill yes={detailRow.occupied} />
                  </DetailField>
                  <DetailField label="Reviewed" wide>
                    {detailRow.reviewedAt ? (
                      <span className="f25-detail-inline-meta">
                        {formatDate(detailRow.reviewedAt)}
                        {detailRow.reviewedByName ? ` · ${detailRow.reviewedByName}` : ''}
                      </span>
                    ) : (
                      <span className="f25-detail-muted">Not yet</span>
                    )}
                  </DetailField>
                  <DetailField label="Verified" wide>
                    {detailRow.verified ? (
                      <span className="f25-detail-inline-meta">
                        <YesNoPill yes />
                        {detailRow.verifiedByName ? ` · ${detailRow.verifiedByName}` : ''}
                        {detailRow.verifiedAt ? ` · ${formatDate(detailRow.verifiedAt)}` : ''}
                      </span>
                    ) : (
                      <YesNoPill yes={false} />
                    )}
                  </DetailField>
                  {detailRow.completedAt && (
                    <DetailField label="Completed">{formatDate(detailRow.completedAt)}</DetailField>
                  )}
                  <DetailField label="Created" wide>
                    {formatDate(detailRow.createdAt)}
                    {detailRow.createdByName ? ` · ${detailRow.createdByName}` : ''}
                  </DetailField>
                  {detailRow.updatedAt && (
                    <DetailField label="Updated" wide>
                      {formatDate(detailRow.updatedAt)}
                    </DetailField>
                  )}
                </div>
              </section>
            </div>
            <div className="f25-modal-actions f25-modal-actions--detail">
              <button type="button" className="f25-action" onClick={() => setDetailRow(null)}>Close</button>
              {renderWorkflowActions(detailRow, { fromDetail: true })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
