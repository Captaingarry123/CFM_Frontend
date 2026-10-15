/**
 * F29 — Shared Meetings & Management Review (live API + Socket.IO)
 */
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import toast from 'react-hot-toast';
import {
  subscribeToMeetingLiveRefresh,
  MEETING_LIVE_DEBOUNCE_MS,
  meetingSocketPatchFields,
} from '../../services/socket';
import ScreenTabs from '../shared/ScreenTabs';
import PortalStyledSelect from '../shared/PortalStyledSelect';
import PortalKpiCard from '../shared/PortalKpiCard';
import '../shared/sharedPortalForm.css';
import '../shared/sharedLiveScreens.css';
import './MeetingsHubScreen.css';
import {
  loadMeetings,
  loadMeetingDetail,
  loadMeetingVessels,
  tabsForPreset,
  applyTabToListParams,
  flattenActionItems,
  meetingsWithMinutes,
  REVIEW_PERIODS,
  DPA_LOCATIONS,
  CM_LOCATIONS,
  CHAIRED_BY_OPTIONS,
  DPA_ATTENDEES,
  MEETING_TYPES,
  PRIORITIES,
  DURATIONS,
  RECURRING,
  ACTION_STATUSES,
  STATUS_FILTERS,
  statusLabel,
  statusTone,
  createMeeting,
  patchMeeting,
  publishMeetingMinutes,
  patchMeetingActionItem,
  completeMeeting,
  closeMeeting,
} from '../../services/meetingsWiring';

function Badge({ tone = 'gy', children }) {
  return <span className={`meeting-f29-badge meeting-f29-badge--${tone}`}>{children}</span>;
}

function Stat({ name, value, rail = 'default' }) {
  const tone = rail === 'brand' ? 'brand' : rail === 'success' ? 'success' : rail === 'warn' ? 'warn' : 'default';
  const railClass = rail && rail !== 'default' ? `meeting-f29-kpi--rail-${rail}` : '';
  return (
    <PortalKpiCard
      className={`meeting-f29-kpi ${railClass}`.trim()}
      name={name}
      value={value}
      tone={tone}
    />
  );
}

function emptyForm(preset) {
  return {
    title: preset === 'dpa' ? 'Q2 2026' : '',
    date: new Date().toISOString().slice(0, 10),
    time: '09:00',
    location: preset === 'dpa' ? 'Head Office' : 'Microsoft Teams',
    chairedBy: 'MD Director',
    attendees: preset === 'dpa' ? ['DPA', 'MD Director', 'Safety Manager'] : [],
    attendeesText: '',
    invitedRoles: [],
    agenda: '',
    minutes: '',
    meetingType: preset === 'dpa' ? 'Management' : 'Operations',
    priority: 'Normal',
    duration: '1 hour',
    recurring: 'No',
    preMeetingMaterials: '',
    vesselId: '',
  };
}

export default function MeetingsHubScreen({
  preset = 'cm',
  title = 'Meetings',
  subtitle = 'Live shared meetings',
}) {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [vessels, setVessels] = useState([]);
  const [filters, setFilters] = useState({
    status: 'all', meetingType: 'all', vesselId: '', search: '', dateFrom: '', dateTo: '',
  });
  const [tabId, setTabId] = useState('');
  const screenTabs = useMemo(() => tabsForPreset(preset), [preset]);
  const activeTab = useMemo(
    () => screenTabs.find((t) => t.id === tabId) || screenTabs[0],
    [screenTabs, tabId],
  );

  useEffect(() => {
    setTabId(screenTabs[0]?.id || 'list');
  }, [preset, screenTabs]);

  const caps = useMemo(() => ({
    canCreate: preset === 'dpa' || preset === 'cm',
    readOnlyPortal: preset === 'supt',
    dpaForm: preset === 'dpa',
  }), [preset]);

  const listParams = useMemo(
    () => applyTabToListParams(activeTab, filters),
    [activeTab, filters],
  );

  const fetchSeqRef = useRef(0);
  const fileIdempotencyKeyRef = useRef(null);

  const fetchList = useCallback(async ({ silent = false } = {}) => {
    const seq = ++fetchSeqRef.current;
    if (!silent) setLoading(true);
    try {
      const data = await loadMeetings(listParams);
      if (seq !== fetchSeqRef.current) return;
      setRows(data);
    } catch (err) {
      if (seq !== fetchSeqRef.current) return;
      toast.error(err.response?.data?.error || err.message || 'Failed to load meetings');
    } finally {
      if (seq === fetchSeqRef.current && !silent) setLoading(false);
    }
  }, [listParams]);

  useEffect(() => { fetchList(); }, [fetchList]);

  useEffect(() => {
    loadMeetingVessels().then(setVessels).catch(() => setVessels([]));
  }, []);

  const [fileOpen, setFileOpen] = useState(false);
  const [form, setForm] = useState(() => emptyForm(preset));
  const [submitting, setSubmitting] = useState(false);
  const [selectedId, setSelectedId] = useState('');
  const [detail, setDetail] = useState(null);
  const [detailOpen, setDetailOpen] = useState(false);
  const [detailLoading, setDetailLoading] = useState(false);
  const [editMinutes, setEditMinutes] = useState('');

  const applySocketPatch = useCallback((payload) => {
    const patch = meetingSocketPatchFields(payload);
    if (!patch) return;
    const { id, ...fields } = patch;
    setRows((prev) => prev.map((r) => (String(r.meetingId) === id ? { ...r, ...fields } : r)));
    setDetail((prev) => (prev && String(prev.meetingId) === id ? { ...prev, ...fields } : prev));
  }, []);

  const reloadDetail = useCallback(async (id) => {
    const target = id || selectedId;
    if (!target) return;
    try {
      const d = await loadMeetingDetail(target);
      setDetail(d);
      setEditMinutes(d?.minutes || '');
    } catch (err) {
      toast.error(err.response?.data?.error || 'Cannot refresh meeting');
    }
  }, [selectedId]);

  const liveRefresh = useCallback(() => {
    fetchList({ silent: true });
    if (detailOpen && selectedId) reloadDetail(selectedId);
  }, [fetchList, detailOpen, selectedId, reloadDetail]);

  useEffect(() => {
    return subscribeToMeetingLiveRefresh(liveRefresh, MEETING_LIVE_DEBOUNCE_MS, applySocketPatch);
  }, [liveRefresh, applySocketPatch]);

  const openDetail = async (id) => {
    setSelectedId(id);
    setDetail(null);
    setDetailOpen(true);
    setDetailLoading(true);
    try {
      const d = await loadMeetingDetail(id);
      setDetail(d);
      setEditMinutes(d?.minutes || '');
    } catch (err) {
      toast.error(err.response?.data?.error || 'Cannot open meeting');
      setDetailOpen(false);
    } finally {
      setDetailLoading(false);
    }
  };

  const closeDetail = () => {
    setDetailOpen(false);
    setDetail(null);
    setSelectedId('');
  };

  const openCreate = () => {
    fileIdempotencyKeyRef.current = `mtg-${typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : Date.now()}`;
    setForm(emptyForm(preset));
    setFileOpen(true);
  };

  const onSaveNew = async (e) => {
    e.preventDefault();
    if (submitting) return;
    const attendees = caps.dpaForm
      ? form.attendees
      : String(form.attendeesText || '').split(/[,\n]+/).map((s) => s.trim()).filter(Boolean);
    if (!form.date || !attendees.length) {
      toast.error('Date and attendees are required');
      return;
    }
    const titleVal = caps.dpaForm ? form.title : String(form.title || '').trim();
    if (!titleVal) {
      toast.error('Meeting title is required');
      return;
    }
    setSubmitting(true);
    try {
      const payload = {
        title: titleVal,
        date: form.date,
        time: form.time,
        location: form.location,
        chairedBy: form.chairedBy,
        attendees,
        invitedRoles: form.invitedRoles,
        agenda: form.agenda,
        meetingType: form.meetingType,
        priority: form.priority,
        duration: form.duration,
        recurring: form.recurring,
        preMeetingMaterials: form.preMeetingMaterials,
        vesselId: form.vesselId || undefined,
      };
      const idem = fileIdempotencyKeyRef.current;
      const res = await createMeeting(payload, idem ? { 'Idempotency-Key': idem } : {});
      const data = res.data?.data;
      toast.success(`Meeting saved · ${data?.referenceCode || ''}`);
      fileIdempotencyKeyRef.current = null;
      setFileOpen(false);
      await fetchList();
    } catch (err) {
      toast.error(err.response?.data?.error || err.message || 'Failed to create meeting');
    } finally {
      setSubmitting(false);
    }
  };

  const displayMeetings = useMemo(() => {
    if (activeTab?.mode === 'minutes') return meetingsWithMinutes(rows);
    return rows;
  }, [rows, activeTab]);

  const actionRows = useMemo(() => flattenActionItems(rows), [rows]);

  const kpis = useMemo(() => {
    const scheduled = rows.filter((r) => r.status === 'scheduled').length;
    const completed = rows.filter((r) => r.status === 'completed' || r.status === 'closed').length;
    const openAi = actionRows.filter((a) => a.status !== 'Completed').length;
    return { scheduled, completed, openAi };
  }, [rows, actionRows]);

  const nextScheduled = useMemo(() => {
    const upcoming = rows
      .filter((r) => r.status === 'scheduled' && r.date)
      .sort((a, b) => String(a.date).localeCompare(String(b.date)));
    return upcoming[0] || null;
  }, [rows]);

  const tableRows = activeTab?.mode === 'actions' ? null : displayMeetings;

  const toggleDpaAttendee = (name) => {
    setForm((p) => {
      const set = new Set(p.attendees || []);
      if (set.has(name)) set.delete(name);
      else set.add(name);
      return { ...p, attendees: [...set] };
    });
  };

  const renderMeetingsTable = () => (
    <div className="meeting-f29-table-wrap">
      <table className="meeting-f29-table">
        <thead>
          <tr>
            <th>Reference</th>
            <th>Title</th>
            <th>Date</th>
            <th>Type</th>
            <th>Vessel</th>
            <th>Status</th>
            <th>Minutes</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {(tableRows || []).map((row) => (
            <tr key={row.meetingId}>
              <td>{row.referenceCode}</td>
              <td>{row.title}</td>
              <td>{row.date}{row.time ? ` ${row.time}` : ''}</td>
              <td>{row.meetingType}</td>
              <td>{row.vesselName || 'Fleet'}</td>
              <td><Badge tone={statusTone(row.status)}>{statusLabel(row.status)}</Badge></td>
              <td>{row.minutesPublished ? 'Published' : row.hasMinutes ? 'Draft' : '—'}</td>
              <td className="meeting-f29-actions-cell">
                <div className="meeting-f29-row-actions">
                  <button type="button" className="tbtn tbtn-sm meeting-f29-view-btn" onClick={() => openDetail(row.meetingId)}>
                    <i className="fa-solid fa-eye" aria-hidden="true" />
                    View
                  </button>
                </div>
              </td>
            </tr>
          ))}
          {!tableRows?.length && !loading && (
            <tr><td colSpan={8}>No meetings found</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );

  const renderActionTable = () => (
    <div className="meeting-f29-table-wrap">
      <table className="meeting-f29-table">
        <thead>
          <tr>
            <th>Ref</th>
            <th>Meeting</th>
            <th>Action</th>
            <th>Owner</th>
            <th>Due</th>
            <th>Status</th>
            <th>Update</th>
          </tr>
        </thead>
        <tbody>
          {actionRows.map((ai) => (
            <tr key={`${ai.meetingId}-${ai.ref}`}>
              <td>{ai.ref}</td>
              <td>{ai.referenceCode} — {ai.meetingTitle}</td>
              <td>{ai.description || '—'}</td>
              <td>{ai.owner || '—'}</td>
              <td>{ai.dueDate || '—'}</td>
              <td>{ai.status}</td>
              <td>
                {ai.status !== 'Completed' ? (
                  <PortalStyledSelect
                    compact
                    ariaLabel="Action status"
                    value={ai.status}
                    onChange={async (status) => {
                      try {
                        await patchMeetingActionItem(ai.meetingId, ai.ref, { status });
                        toast.success('Action item updated');
                        await fetchList();
                      } catch (err) {
                        toast.error(err.response?.data?.error || 'Update failed');
                      }
                    }}
                    options={ACTION_STATUSES}
                  />
                ) : (
                  '—'
                )}
              </td>
            </tr>
          ))}
          {!actionRows.length && !loading && (
            <tr><td colSpan={7}>No action items</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );

  return (
    <div className={`meeting-f29-screen meeting-f29-screen--${preset}`}>
      <h2 className="meeting-f29-title">{title}</h2>
      <p className="meeting-f29-subtitle">{subtitle}</p>
      {nextScheduled && (
        <p className="meeting-f29-subtitle">
          Next scheduled: <strong>{nextScheduled.referenceCode}</strong> — {nextScheduled.title} on {nextScheduled.date}
        </p>
      )}

      <div className="portal-kpi-row portal-kpi-grid meeting-f29-kpi-grid">
        <Stat name="Scheduled" value={kpis.scheduled} rail="brand" />
        <Stat name="Completed / closed" value={kpis.completed} rail="success" />
        <Stat name="Open action items" value={kpis.openAi} rail="warn" />
      </div>
      <p className="meeting-f29-kpi-scope">Counts reflect current tab and filters.</p>

      <ScreenTabs
        tabs={screenTabs.map((t) => ({ id: t.id, label: t.label }))}
        current={tabId}
        onChange={setTabId}
        actions={caps.canCreate ? (
          <button type="button" className="tbtn pri" onClick={openCreate}>
            <i className="fa-solid fa-plus" aria-hidden="true" />
            {preset === 'dpa' ? ' Schedule Review' : ' New Meeting'}
          </button>
        ) : null}
      />

      <div className="meeting-f29-records-toolbar">
        <div className="meeting-f29-records-filters">
          <PortalStyledSelect
            className="pss--filter"
            compact
            ariaLabel="Status filter"
            value={filters.status}
            onChange={(status) => setFilters((p) => ({ ...p, status }))}
            options={STATUS_FILTERS}
          />
          <PortalStyledSelect
            className="pss--filter"
            compact
            ariaLabel="Meeting type"
            value={filters.meetingType}
            onChange={(meetingType) => setFilters((p) => ({ ...p, meetingType }))}
            options={[{ value: 'all', label: 'All types' }, ...MEETING_TYPES]}
          />
          <input
            className="meeting-f29-search"
            type="search"
            placeholder="Search ref or title"
            value={filters.search}
            onChange={(e) => setFilters((p) => ({ ...p, search: e.target.value }))}
          />
          <input
            className="meeting-f29-date"
            type="date"
            aria-label="From date"
            value={filters.dateFrom}
            onChange={(e) => setFilters((p) => ({ ...p, dateFrom: e.target.value }))}
          />
          <input
            className="meeting-f29-date"
            type="date"
            aria-label="To date"
            value={filters.dateTo}
            onChange={(e) => setFilters((p) => ({ ...p, dateTo: e.target.value }))}
          />
          <button
            type="button"
            className="tbtn meeting-f29-clear-filters"
            onClick={() => setFilters({ status: 'all', meetingType: 'all', vesselId: '', search: '', dateFrom: '', dateTo: '' })}
          >
            Clear filters
          </button>
        </div>
      </div>

      {loading && <p className="meeting-f29-loading">Loading…</p>}
      {!loading && activeTab?.mode === 'actions' ? renderActionTable() : renderMeetingsTable()}

      {fileOpen && typeof document !== 'undefined' && createPortal(
        <div
          className="meeting-f29-modal-backdrop meeting-f29-modal-backdrop--light"
          role="presentation"
          onClick={(e) => e.target === e.currentTarget && !submitting && setFileOpen(false)}
        >
          <div className={`meeting-f29-modal meeting-f29-modal--${preset} portal-shared-form`} role="dialog" aria-modal="true">
            <header className="meeting-f29-modal-header">
              <h3>{preset === 'dpa' ? 'Schedule Management Review' : 'Schedule Meeting'}</h3>
              <button type="button" className="tbtn meeting-f29-modal-close" onClick={() => !submitting && setFileOpen(false)} aria-label="Close">
                <i className="fa-solid fa-xmark" aria-hidden="true" />
              </button>
            </header>
            <form className="meeting-f29-modal-body spf-form meeting-f29-form-stack" onSubmit={onSaveNew}>
              <div className="spf-field">
                <span className="spf-label">{caps.dpaForm ? 'Review period' : 'Meeting title'}</span>
                {caps.dpaForm ? (
                  <PortalStyledSelect className="pss--field" compact={false} ariaLabel="Review period" value={form.title} onChange={(title) => setForm((p) => ({ ...p, title }))} options={REVIEW_PERIODS} />
                ) : (
                  <input className="spf-input" required placeholder="Meeting title" value={form.title} onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))} />
                )}
              </div>
              <div className="spf-grid spf-grid--2">
                <div className="spf-field">
                  <span className="spf-label">Date</span>
                  <input className="spf-input" type="date" required value={form.date} onChange={(e) => setForm((p) => ({ ...p, date: e.target.value }))} />
                </div>
                <div className="spf-field">
                  <span className="spf-label">Time</span>
                  <input className="spf-input" type="time" value={form.time} onChange={(e) => setForm((p) => ({ ...p, time: e.target.value }))} />
                </div>
              </div>
              <div className="spf-field">
                <span className="spf-label">Location</span>
                <PortalStyledSelect className="pss--field" compact={false} ariaLabel="Location" value={form.location} onChange={(location) => setForm((p) => ({ ...p, location }))} options={caps.dpaForm ? DPA_LOCATIONS : CM_LOCATIONS} />
              </div>
              <div className="spf-field">
                <span className="spf-label">Chaired by</span>
                <PortalStyledSelect className="pss--field" compact={false} ariaLabel="Chaired by" value={form.chairedBy} onChange={(chairedBy) => setForm((p) => ({ ...p, chairedBy }))} options={CHAIRED_BY_OPTIONS} />
              </div>
              {caps.dpaForm ? (
                <div className="spf-field">
                  <span className="spf-label">Attendees *</span>
                  <div className="meeting-f29-attendee-list">
                    {DPA_ATTENDEES.map((name) => (
                      <label key={name}>
                        <input type="checkbox" checked={(form.attendees || []).includes(name)} onChange={() => toggleDpaAttendee(name)} />
                        {name}
                      </label>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="spf-field">
                  <span className="spf-label">Attendees *</span>
                  <textarea className="spf-textarea" rows={3} placeholder="Comma or newline separated" value={form.attendeesText} onChange={(e) => setForm((p) => ({ ...p, attendeesText: e.target.value }))} />
                </div>
              )}
              <div className="spf-field">
                <span className="spf-label">Meeting type</span>
                <PortalStyledSelect className="pss--field" compact={false} ariaLabel="Meeting type" value={form.meetingType} onChange={(meetingType) => setForm((p) => ({ ...p, meetingType }))} options={MEETING_TYPES} />
              </div>
              <div className="spf-field">
                <span className="spf-label">Agenda</span>
                <textarea className="spf-textarea" rows={4} placeholder="Agenda items" value={form.agenda} onChange={(e) => setForm((p) => ({ ...p, agenda: e.target.value }))} />
              </div>
            </form>
            <footer className="meeting-f29-modal-footer meeting-f29-modal-footer--form">
              <div className="meeting-f29-modal-footer-dismiss">
                <button type="button" className="tbtn" disabled={submitting} onClick={() => setFileOpen(false)}>Cancel</button>
                <button type="button" className="tbtn pri" disabled={submitting} onClick={onSaveNew}>
                  <i className="fa-solid fa-floppy-disk" aria-hidden="true" />
                  {submitting ? 'Saving…' : 'Save'}
                </button>
              </div>
            </footer>
          </div>
        </div>,
        document.body,
      )}

      {detailOpen && typeof document !== 'undefined' && createPortal(
        <div
          className="meeting-f29-modal-backdrop meeting-f29-modal-backdrop--light"
          role="presentation"
          onClick={(e) => e.target === e.currentTarget && closeDetail()}
        >
          <div className={`meeting-f29-modal meeting-f29-modal--${preset} portal-shared-form`} role="dialog" aria-modal="true">
            <header className="meeting-f29-modal-header">
              <div>
                <h3>{detail?.referenceCode || 'Meeting'}</h3>
                {detail && <Badge tone={statusTone(detail.status)}>{statusLabel(detail.status)}</Badge>}
              </div>
              <button type="button" className="tbtn meeting-f29-modal-close" onClick={closeDetail} aria-label="Close">
                <i className="fa-solid fa-xmark" aria-hidden="true" />
              </button>
            </header>
            <div className="meeting-f29-modal-body">
              {detailLoading && <p>Loading…</p>}
              {!detailLoading && detail && (
                <>
                  <p><strong>{detail.title}</strong> — {detail.date} {detail.time} · {detail.location}</p>
                  <p>Chair: {detail.chairedBy || '—'} · Type: {detail.meetingType} · Vessel: {detail.vesselName || 'Fleet'}</p>
                  <p>Attendees: {(detail.attendees || []).join(', ') || '—'}</p>
                  {detail.agenda ? (<><h4>Agenda</h4><p>{detail.agenda}</p></>) : null}
                  <h4>Minutes</h4>
                  {detail.canManage && !caps.readOnlyPortal ? (
                    <textarea className="spf-textarea" rows={5} value={editMinutes} onChange={(e) => setEditMinutes(e.target.value)} disabled={detail.status === 'closed'} />
                  ) : (
                    <p>{detail.minutes || (detail.minutesPublished ? '—' : 'Not published')}</p>
                  )}
                  {(detail.actionItems || []).length > 0 && (
                    <>
                      <h4>Action items</h4>
                      <ul>
                        {detail.actionItems.map((ai) => (
                          <li key={ai.ref}>{ai.ref}: {ai.description} — {ai.owner} ({ai.status})</li>
                        ))}
                      </ul>
                    </>
                  )}
                </>
              )}
            </div>
            <footer className="meeting-f29-modal-footer">
              <div className="meeting-f29-modal-footer-workflow">
                {detail?.canManage && !caps.readOnlyPortal && detail?.status !== 'closed' && (
                  <>
                    <button type="button" className="tbtn" disabled={submitting} onClick={async () => {
                      setSubmitting(true);
                      try {
                        await patchMeeting(selectedId, { minutes: editMinutes, agenda: detail.agenda });
                        toast.success('Saved');
                        await reloadDetail(selectedId);
                        await fetchList();
                      } catch (err) { toast.error(err.response?.data?.error || 'Save failed'); }
                      finally { setSubmitting(false); }
                    }}>
                      <i className="fa-solid fa-floppy-disk" aria-hidden="true" />
                      Save draft
                    </button>
                    <button type="button" className="tbtn pri" disabled={submitting} onClick={async () => {
                      setSubmitting(true);
                      try {
                        await publishMeetingMinutes(selectedId, { minutes: editMinutes });
                        toast.success('Minutes published');
                        await reloadDetail(selectedId);
                        await fetchList();
                      } catch (err) { toast.error(err.response?.data?.error || 'Publish failed'); }
                      finally { setSubmitting(false); }
                    }}>
                      <i className="fa-solid fa-file-circle-check" aria-hidden="true" />
                      Publish minutes
                    </button>
                    {detail.status === 'scheduled' && (
                      <button type="button" className="tbtn pri" disabled={submitting} onClick={async () => {
                        setSubmitting(true);
                        try {
                          await completeMeeting(selectedId, {});
                          toast.success('Meeting completed');
                          await reloadDetail(selectedId);
                          await fetchList();
                        } catch (err) { toast.error(err.response?.data?.error || 'Complete failed'); }
                        finally { setSubmitting(false); }
                      }}>
                        <i className="fa-solid fa-circle-check" aria-hidden="true" />
                        Mark completed
                      </button>
                    )}
                    {detail.status === 'completed' && (
                      <button type="button" className="tbtn pri" disabled={submitting || !detail.minutesPublished} onClick={async () => {
                        setSubmitting(true);
                        try {
                          await closeMeeting(selectedId, {});
                          toast.success('Meeting closed');
                          await reloadDetail(selectedId);
                          await fetchList();
                        } catch (err) { toast.error(err.response?.data?.error || 'Close failed'); }
                        finally { setSubmitting(false); }
                      }}>
                        <i className="fa-solid fa-folder-closed" aria-hidden="true" />
                        Close meeting
                      </button>
                    )}
                  </>
                )}
              </div>
              <div className="meeting-f29-modal-footer-dismiss">
                <button type="button" className="tbtn" onClick={closeDetail}>
                  <i className="fa-solid fa-xmark" aria-hidden="true" />
                  Close
                </button>
              </div>
            </footer>
          </div>
        </div>,
        document.body,
      )}
    </div>
  );
}
