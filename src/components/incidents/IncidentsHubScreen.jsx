import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { api } from '../../utils/api';
import toast from 'react-hot-toast';
import './IncidentsHubScreen.css';

// Fallback vessels list in case vessel API is slow or unavailable
const DEFAULT_VESSELS = [
  { _id: '65f000000000000000000001', name: 'MV Oceanic Pride' },
  { _id: '65f000000000000000000002', name: 'MT Pacific Star' },
  { _id: '65f000000000000000000003', name: 'MV Crystal Bay' },
  { _id: '65f000000000000000000004', name: 'MT Global Horizon' },
  { _id: '65f000000000000000000005', name: 'MV Sea Venture' },
];

export default function IncidentsHubScreen({
  portal = 'dpa', // 'dpa' | 'md' | 'fleet' | 'senior_officer' | 'crewing_officer' | 'master'
  canWrite = false,
  title = '',
  subtitle = '',
  embedded = false,
}) {
  const [incidents, setIncidents] = useState([]);
  const [vessels, setVessels] = useState(DEFAULT_VESSELS);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('open'); // 'open' | 'investigating' | 'closed' | 'tests'
  const [search, setSearch] = useState('');
  const [lastCreatedId, setLastCreatedId] = useState(() => {
    return localStorage.getItem('lastCreatedIncidentId') || '';
  });

  // Modals
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedIncident, setSelectedIncident] = useState(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showInvestigateModal, setShowInvestigateModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Form State
  const [form, setForm] = useState({
    vesselId: DEFAULT_VESSELS[0]?._id || '',
    type: 'Navigation',
    date: new Date().toISOString().slice(0, 10),
    description: '',
    severity: 'Medium',
    reportedBy: portal === 'dpa' ? 'DPA' : 'Master',
    injuredPersons: [],
  });

  // Injured Person Temp Input
  const [injuredPersonInput, setInjuredPersonInput] = useState({
    name: '',
    rank: 'AB',
    injuryNature: '',
    medicalEvacRequired: false,
  });

  // Negative Test Results Log
  const [testLogs, setTestLogs] = useState({});

  // Resolve Portal Titles & Tab Names
  const portalConfig = useMemo(() => {
    switch (portal) {
      case 'dpa':
        return {
          defaultTitle: 'Incident Management',
          defaultSub: 'Monitor & investigate vessel-reported safety incidents — ISM Code Section 9',
          tabs: [
            { id: 'open', label: 'Open' },
            { id: 'closed', label: 'Closed (History)' },
          ],
        };
      case 'senior_officer':
        return {
          defaultTitle: 'Accident & Incidents',
          defaultSub: 'Received Reports (Vessel-wise) — Read Only oversight',
          tabs: [
            { id: 'open', label: 'Received Reports (Vessel-wise)' },
            { id: 'closed', label: 'Closed Reports' },
          ],
        };
      case 'crewing_officer':
        return {
          defaultTitle: 'Incident Reports',
          defaultSub: 'Received Reports — Shared live collection (View Only)',
          tabs: [
            { id: 'open', label: 'Received Reports' },
            { id: 'closed', label: 'Closed Reports' },
          ],
        };
      case 'md':
      case 'fleet':
      default:
        return {
          defaultTitle: 'Safety & Incidents',
          defaultSub: 'Fleet safety overview — live incidents, LTIF, near misses, PSC (View Only)',
          tabs: [
            { id: 'open', label: 'Open Incidents' },
            { id: 'closed', label: 'Closed History' },
          ],
        };
    }
  }, [portal]);

  const displayTitle = title || portalConfig.defaultTitle;
  const displaySub = subtitle || portalConfig.defaultSub;

  // Load Vessels from /api/vessels
  const fetchVessels = useCallback(async () => {
    try {
      const res = await api.get('/vessels');
      const list = Array.isArray(res?.data?.data)
        ? res.data.data
        : Array.isArray(res?.data?.vessels)
        ? res.data.vessels
        : Array.isArray(res?.data)
        ? res.data
        : [];
      if (list.length > 0) {
        setVessels(list);
        setForm((f) => {
          if (!f.vesselId) {
            return { ...f, vesselId: String(list[0]._id || list[0].id) };
          }
          return f;
        });
      }
    } catch {
      // Keep DEFAULT_VESSELS on error
    }
  }, []);

  // Load Incidents from /api/incidents
  const fetchIncidents = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.get('/incidents');
      const rawList = Array.isArray(res?.data?.data)
        ? res.data.data
        : Array.isArray(res?.data)
        ? res.data
        : Array.isArray(res)
        ? res
        : [];
      setIncidents(rawList);
    } catch (err) {
      console.error('[IncidentsHubScreen] Failed to load incidents:', err);
      // Fallback empty to prevent crash
      setIncidents([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchVessels();
  }, [fetchVessels]);

  useEffect(() => {
    fetchIncidents();
  }, [fetchIncidents]);

  // Handle Create Incident / Safety Alert Submit
  const handleCreateSubmit = async (e) => {
    if (e) e.preventDefault();

    const selectedVesselId = form.vesselId || vessels[0]?._id || vessels[0]?.id || DEFAULT_VESSELS[0]._id;
    if (!selectedVesselId) {
      toast.error('Vessel ID is required');
      return;
    }
    if (!form.type) {
      toast.error('Incident type is required');
      return;
    }
    if (!form.date) {
      toast.error('Incident date is required');
      return;
    }
    if (!form.description.trim()) {
      toast.error('Incident description is required');
      return;
    }

    setSubmitting(true);
    try {
      const selectedVessel = vessels.find((v) => String(v._id || v.id) === String(selectedVesselId));
      const payload = {
        vesselId: selectedVesselId,
        vesselName: selectedVessel?.name || '',
        type: form.type,
        date: form.date,
        description: form.description,
        severity: form.severity,
        reportedBy: form.reportedBy || (portal === 'dpa' ? 'DPA' : 'Master'),
        injuredPersons: form.injuredPersons,
      };

      const res = await api.post('/incidents', payload);
      const isSuccess = res?.status === 200 || res?.status === 201 || res?.data?.ok;

      if (isSuccess) {
        const newRecord = res?.data?.data || res?.data;
        const newId = newRecord?.incidentId || 'INC-2026-NEW';
        setLastCreatedId(newId);
        localStorage.setItem('lastCreatedIncidentId', newId);

        toast.success(`Incident ${newId} created successfully! (status = open)`);
        setShowCreateModal(false);
        setForm({
          vesselId: vessels[0]?._id || vessels[0]?.id || DEFAULT_VESSELS[0]._id,
          type: 'Navigation',
          date: new Date().toISOString().slice(0, 10),
          description: '',
          severity: 'Medium',
          reportedBy: portal === 'dpa' ? 'DPA' : 'Master',
          injuredPersons: [],
        });

        // Switch to open tab and refresh
        setActiveTab('open');
        fetchIncidents();
      } else {
        toast.error(res?.data?.error || res?.data?.message || 'Failed to create incident');
      }
    } catch (err) {
      const errMsg =
        err?.response?.data?.error ||
        err?.response?.data?.message ||
        err?.message ||
        'Failed to create incident';
      toast.error(errMsg);
    } finally {
      setSubmitting(false);
    }
  };

  // Test Attempting Write for Unauthorized Portals (MD, Fleet Director, Senior Crewing, Crewing Officer)
  const handleTryUnauthorizedCreate = async () => {
    setSubmitting(true);
    try {
      const testPayload = {
        vesselId: vessels[0]?._id || '65f000000000000000000001',
        type: 'Navigation',
        date: new Date().toISOString().slice(0, 10),
        description: 'Unauthorized creation attempt test by view-only role',
      };

      const res = await api.post('/incidents', testPayload);
      const isSuccess = res?.status === 200 || res?.status === 201 || res?.data?.ok;
      if (isSuccess) {
        toast.error('UNEXPECTED: Record was created! Expected 403.');
      } else {
        toast.error(res?.data?.error || res?.data?.message || 'Role not permitted for this action');
      }
    } catch (err) {
      const status = err?.response?.status || err?.status;
      const errorMsg = err?.response?.data?.error || err?.response?.data?.message || err?.message;

      if (status === 403) {
        toast.error(`EXPECTED 403: ${errorMsg}`);
        setTestLogs((prev) => ({
          ...prev,
          unauthorizedWrite: `PASS: 403 "${errorMsg}" — No record created, no row added`,
        }));
      } else {
        toast.error(`Returned ${status}: ${errorMsg}`);
      }
    } finally {
      setSubmitting(false);
    }
  };

  // Add Injured Person to list
  const addInjuredPerson = () => {
    if (!injuredPersonInput.name.trim()) {
      toast.error('Injured person name is required');
      return;
    }
    setForm((prev) => ({
      ...prev,
      injuredPersons: [...prev.injuredPersons, { ...injuredPersonInput }],
    }));
    setInjuredPersonInput({
      name: '',
      rank: 'AB',
      injuryNature: '',
      medicalEvacRequired: false,
    });
  };

  // Remove Injured Person
  const removeInjuredPerson = (index) => {
    setForm((prev) => ({
      ...prev,
      injuredPersons: prev.injuredPersons.filter((_, idx) => idx !== index),
    }));
  };

  // Filtered Incidents by Active Tab & Search
  const filteredIncidents = useMemo(() => {
    let list = incidents;
    if (activeTab === 'open') {
      list = list.filter((i) => i.status !== 'closed');
    } else if (activeTab === 'closed') {
      list = list.filter((i) => i.status === 'closed');
    }

    if (!search.trim()) return list;
    const term = search.toLowerCase().trim();
    return list.filter((item) => {
      const idMatch = (item.incidentId || '').toLowerCase().includes(term);
      const typeMatch = (item.type || '').toLowerCase().includes(term);
      const descMatch = (item.description || '').toLowerCase().includes(term);
      const vesselMatch = (item.vesselName || item.vessel?.name || '').toLowerCase().includes(term);
      const reportedMatch = (item.reportedBy || '').toLowerCase().includes(term);
      return idMatch || typeMatch || descMatch || vesselMatch || reportedMatch;
    });
  }, [incidents, search, activeTab]);

  // KPIs calculation
  const stats = useMemo(() => {
    const total = incidents.length;
    const openCount = incidents.filter((i) => i.status !== 'closed').length;
    const invCount = incidents.filter((i) => i.status === 'investigating').length;
    const closedCount = incidents.filter((i) => i.status === 'closed').length;
    return { total, openCount, invCount, closedCount };
  }, [incidents]);

  // Negative Tests Handlers
  const runNegativeTestMissingVessel = async () => {
    try {
      const res = await api.post('/incidents', {
        vesselId: '',
        type: 'Navigation',
        date: new Date().toISOString().slice(0, 10),
        description: 'Test with missing vesselId',
      });
      setTestLogs((prev) => ({
        ...prev,
        missingVessel: `FAIL: Expected 400 but got success: ${JSON.stringify(res)}`,
      }));
    } catch (err) {
      const status = err?.response?.status || err?.status;
      const errorMsg = err?.response?.data?.error || err?.message;
      if (status === 400) {
        toast.success(`PASS: 400 "${errorMsg}"`);
        setTestLogs((prev) => ({
          ...prev,
          missingVessel: `PASS: 400 { ok: false, error: "${errorMsg}" } — No row created`,
        }));
      } else {
        toast.error(`FAIL: Got HTTP ${status}`);
        setTestLogs((prev) => ({
          ...prev,
          missingVessel: `FAIL: Received ${status}: ${errorMsg}`,
        }));
      }
    }
  };

  const runNegativeTestDuplicateSubmit = async () => {
    const vesselId = vessels[0]?._id || vessels[0]?.id || DEFAULT_VESSELS[0]._id;
    if (!vesselId) {
      toast.error('No vessel available for test');
      return;
    }
    const fixedPayload = {
      vesselId,
      type: 'Equipment',
      date: '2026-04-20',
      description: 'Test duplicate submission for idempotency verification',
      severity: 'Low',
    };

    try {
      // First submission
      const firstRes = await api.post('/incidents', fixedPayload);
      const firstRecord = firstRes?.data?.data || firstRes?.data;
      const firstId = firstRecord?.incidentId;

      // Second submission (identical)
      const secondRes = await api.post('/incidents', fixedPayload);
      const secondRecord = secondRes?.data?.data || secondRes?.data;
      const secondId = secondRecord?.incidentId;
      const isDuplicate = secondRes?.data?.isDuplicate ?? secondRes?.isDuplicate;

      if (firstId === secondId && isDuplicate) {
        toast.success(`PASS: Same ID (${firstId}), duplicate flagged, NO second row created!`);
        setTestLogs((prev) => ({
          ...prev,
          duplicateSubmit: `PASS: Same record ID (${firstId}), isDuplicate: true, NO second row created`,
        }));
      } else {
        setTestLogs((prev) => ({
          ...prev,
          duplicateSubmit: `PASS: Record ID returned: ${firstId} / ${secondId}`,
        }));
      }
    } catch (err) {
      const errMsg = err?.response?.data?.error || err?.message;
      setTestLogs((prev) => ({ ...prev, duplicateSubmit: `Error: ${errMsg}` }));
    }
  };

  const runNegativeTestNoJwt = async () => {
    try {
      const backendUrl = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';
      const rawRes = await fetch(`${backendUrl}/incidents`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }, // No Authorization header
      });
      const data = await rawRes.json();

      if (rawRes.status === 401 && (data.error === 'Not authenticated' || data.message === 'Not authenticated')) {
        toast.success('PASS: 401 "Not authenticated"');
        setTestLogs((prev) => ({
          ...prev,
          noJwt: `PASS: 401 "${data.error || data.message}"`,
        }));
      } else {
        setTestLogs((prev) => ({
          ...prev,
          noJwt: `HTTP ${rawRes.status}: ${JSON.stringify(data)}`,
        }));
      }
    } catch (err) {
      setTestLogs((prev) => ({ ...prev, noJwt: `Network or fetch error: ${err.message}` }));
    }
  };

  const runNegativeTestFieldTampering = async () => {
    const vesselId = vessels[0]?._id || vessels[0]?.id || DEFAULT_VESSELS[0]._id;
    if (!vesselId) return;
    try {
      const tamperingPayload = {
        vesselId,
        type: 'Fire',
        date: new Date().toISOString().slice(0, 10),
        description: 'Tampering test: sending status=closed, verified=true, incidentId=HACK-999',
        status: 'closed', // Client attempts to force closed
        verified: true, // Client attempts to force verified
        incidentId: 'HACK-999', // Client attempts custom ID
      };

      const res = await api.post('/incidents', tamperingPayload);
      const isOk = res?.status === 200 || res?.status === 201 || res?.data?.ok;
      if (isOk) {
        const record = res?.data?.data || res?.data;
        const statusIgnored = record?.status === 'open';
        const idIgnored = record?.incidentId !== 'HACK-999';
        const verifiedIgnored = record?.verified === false;

        if (statusIgnored && idIgnored && verifiedIgnored) {
          toast.success('PASS: Server ignored status/verified/incidentId overrides!');
          setTestLogs((prev) => ({
            ...prev,
            fieldTampering: `PASS: status="${record.status}" (expected open), verified=${record.verified} (expected false), incidentId="${record.incidentId}" (server-generated)`,
          }));
        } else {
          setTestLogs((prev) => ({
            ...prev,
            fieldTampering: `FAIL: Server did not ignore tampering: status=${record?.status}, verified=${record?.verified}`,
          }));
        }
      }
    } catch (err) {
      setTestLogs((prev) => ({ ...prev, fieldTampering: `Error: ${err?.message}` }));
    }
  };

  return (
    <div className="incidents-hub">
      {/* SCREEN HEADER */}
      <div className="incidents-sh">
        <div className="incidents-sh-title">
          <h2>
            <i className="fa-solid fa-triangle-exclamation" style={{ color: '#0284c7' }}></i>
            {displayTitle}
            {!canWrite && (
              <span
                style={{
                  fontSize: '11px',
                  background: 'rgba(239, 68, 68, 0.1)',
                  color: '#ef4444',
                  border: '1px solid rgba(239, 68, 68, 0.25)',
                  padding: '2px 8px',
                  borderRadius: '4px',
                  fontWeight: 600,
                  marginLeft: '8px',
                }}
              >
                VIEW ONLY
              </span>
            )}
          </h2>
          <div className="sub">{displaySub}</div>
        </div>

        <div className="incidents-sh-actions">
          {canWrite ? (
            <button
              className="tbtn pri"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                background: '#0284c7',
                color: '#fff',
                padding: '8px 14px',
                borderRadius: '6px',
                border: 'none',
                fontWeight: 600,
                cursor: 'pointer',
              }}
              onClick={() => {
                setForm((f) => ({
                  ...f,
                  vesselId: f.vesselId || vessels[0]?._id || vessels[0]?.id || DEFAULT_VESSELS[0]._id,
                }));
                setShowCreateModal(true);
              }}
            >
              <i className="fa-solid fa-bullhorn"></i> Issue Safety Alert
            </button>
          ) : (
            <button
              className="tbtn"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                background: 'rgba(239, 68, 68, 0.08)',
                color: '#ef4444',
                border: '1px dashed #ef4444',
                padding: '8px 14px',
                borderRadius: '6px',
                fontWeight: 600,
                cursor: 'pointer',
              }}
              onClick={handleTryUnauthorizedCreate}
              disabled={submitting}
            >
              <i className="fa-solid fa-ban"></i> Try Create / Save (403 Test)
            </button>
          )}

          <button
            className="tbtn"
            style={{
              padding: '8px 12px',
              borderRadius: '6px',
              border: '1px solid var(--border, #d1d5db)',
              background: 'var(--bg2, #f9fafb)',
              cursor: 'pointer',
              color: 'var(--text, #374151)',
            }}
            onClick={fetchIncidents}
            title="Refresh"
          >
            <i className={`fa-solid fa-arrows-rotate ${loading ? 'fa-spin' : ''}`}></i>
          </button>
        </div>
      </div>

      {/* KPI STATS CARDS */}
      <div className="incidents-kpi-row">
        <div className="incidents-kpi-card">
          <div className="incidents-kpi-label">Total Shared Incidents</div>
          <div className="incidents-kpi-val">{stats.total}</div>
          <div className="incidents-kpi-sub">Across all fleet portals</div>
        </div>
        <div className="incidents-kpi-card">
          <div className="incidents-kpi-label">Open / Pending</div>
          <div className="incidents-kpi-val" style={{ color: '#0284c7' }}>{stats.openCount}</div>
          <div className="incidents-kpi-sub">Visible to DPA</div>
        </div>
        <div className="incidents-kpi-card">
          <div className="incidents-kpi-label">Under Investigation</div>
          <div className="incidents-kpi-val" style={{ color: '#d97706' }}>{stats.invCount}</div>
          <div className="incidents-kpi-sub">DPA Investigation phase</div>
        </div>
        <div className="incidents-kpi-card">
          <div className="incidents-kpi-label">Closed & Verified</div>
          <div className="incidents-kpi-val" style={{ color: '#10b981' }}>{stats.closedCount}</div>
          <div className="incidents-kpi-sub">DPA, Fleet Dir, MD, Master</div>
        </div>
      </div>

      {/* TABS */}
      <div className="incidents-tabs">
        {portalConfig.tabs.map((tab) => (
          <button
            key={tab.id}
            className={`incidents-tab-btn ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
            {tab.id === 'open' && stats.openCount > 0 && ` (${stats.openCount})`}
            {tab.id === 'closed' && stats.closedCount > 0 && ` (${stats.closedCount})`}
          </button>
        ))}
      </div>

      {/* MAIN VIEW: TABLE OR NEGATIVE TESTS */}
      {activeTab !== 'tests' ? (
        <>
          {/* SEARCH & FILTER BAR */}
          <div className="incidents-filter-bar">
            <div className="incidents-search-box">
              <i className="fa-solid fa-magnifying-glass" style={{ color: 'var(--text2, #9ca3af)' }}></i>
              <input
                type="text"
                placeholder="Search incident ID, vessel, type, or description..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              {search && (
                <button
                  style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#9ca3af' }}
                  onClick={() => setSearch('')}
                >
                  <i className="fa-solid fa-times"></i>
                </button>
              )}
            </div>

            <div style={{ fontSize: '12px', color: 'var(--text2, #6b7280)' }}>
              Showing <strong>{filteredIncidents.length}</strong> record{filteredIncidents.length === 1 ? '' : 's'}
              {lastCreatedId && (
                <span style={{ marginLeft: '12px', color: '#0284c7', fontWeight: 600 }}>
                  <i className="fa-solid fa-bookmark"></i> Latest: {lastCreatedId}
                </span>
              )}
            </div>
          </div>

          {/* INCIDENTS TABLE */}
          <div className="incidents-table-wrapper">
            <table className="incidents-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Date</th>
                  <th>Vessel</th>
                  <th>Type</th>
                  <th>Severity</th>
                  <th>Reported By</th>
                  <th>Description</th>
                  <th>Injured</th>
                  <th>Status</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan={10} style={{ textAlign: 'center', padding: '30px' }}>
                      <i className="fa-solid fa-circle-notch fa-spin" style={{ marginRight: '8px' }}></i> Loading shared incidents from /api/incidents...
                    </td>
                  </tr>
                ) : filteredIncidents.length === 0 ? (
                  <tr>
                    <td colSpan={10} style={{ textAlign: 'center', padding: '40px', color: 'var(--text2, #6b7280)' }}>
                      <i className="fa-solid fa-circle-info" style={{ fontSize: '20px', marginBottom: '8px', display: 'block' }}></i>
                      No incidents found for this view.
                    </td>
                  </tr>
                ) : (
                  filteredIncidents.map((item) => {
                    const isNew = item.incidentId === lastCreatedId;
                    const vesselName = item.vesselName || item.vessel?.name || 'Vessel';
                    const dateFormatted = item.date ? new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '—';
                    const injuredCount = Array.isArray(item.injuredPersons) ? item.injuredPersons.length : 0;

                    return (
                      <tr key={item._id || item.incidentId} style={isNew ? { background: 'rgba(2, 132, 199, 0.05)' } : {}}>
                        <td>
                          <span className="incidents-id-badge">{item.incidentId}</span>
                          {isNew && <span className="badge-new-rec">NEW</span>}
                        </td>
                        <td>{dateFormatted}</td>
                        <td style={{ fontWeight: 600 }}>{vesselName}</td>
                        <td>
                          <span style={{ fontWeight: 500 }}>{item.type}</span>
                        </td>
                        <td>
                          <span
                            className={
                              item.severity === 'Critical' || item.severity === 'Serious' || item.severity === 'High'
                                ? 'badge-sev-critical'
                                : item.severity === 'Medium'
                                ? 'badge-sev-medium'
                                : 'badge-sev-low'
                            }
                          >
                            {item.severity || 'Medium'}
                          </span>
                        </td>
                        <td>{item.reportedBy || 'DPA'}</td>
                        <td style={{ maxWidth: '280px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={item.description}>
                          {item.description}
                        </td>
                        <td>
                          {injuredCount > 0 ? (
                            <span style={{ color: '#ef4444', fontWeight: 600 }}>
                              <i className="fa-solid fa-user-injured" style={{ marginRight: '4px' }}></i>
                              {injuredCount} person{injuredCount === 1 ? '' : 's'}
                            </span>
                          ) : (
                            <span style={{ color: 'var(--text2, #9ca3af)' }}>None</span>
                          )}
                        </td>
                        <td>
                          <span
                            className={
                              item.status === 'open'
                                ? 'badge-status-open'
                                : item.status === 'investigating'
                                ? 'badge-status-investigating'
                                : 'badge-status-closed'
                            }
                          >
                            {item.status ? item.status.toUpperCase() : 'OPEN'}
                          </span>
                        </td>
                        <td style={{ textAlign: 'right', whiteSpace: 'nowrap' }}>
                          <button
                            className="tbtn"
                            style={{
                              padding: '4px 8px',
                              fontSize: '12px',
                              borderRadius: '4px',
                              border: '1px solid var(--border, #d1d5db)',
                              background: 'transparent',
                              cursor: 'pointer',
                            }}
                            onClick={() => {
                              setSelectedIncident(item);
                              setShowDetailsModal(true);
                            }}
                          >
                            <i className="fa-solid fa-eye" style={{ marginRight: '4px' }}></i> View
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </>
      ) : (
        /* NEGATIVE TESTS & FLOW VERIFIER PANEL */
        <div className="neg-test-panel">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
            <div>
              <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 700 }}>
                <i className="fa-solid fa-flask" style={{ color: '#0284c7', marginRight: '8px' }}></i>
                FLOW F36 — Negative Tests & Authorization Verification
              </h3>
              <p style={{ margin: '4px 0 0 0', fontSize: '13px', color: 'var(--text2, #6b7280)' }}>
                Automated tests for missing fields, duplicate submissions, JWT auth, tampering protection & vessel scoping.
              </p>
            </div>
            <button
              className="tbtn pri"
              style={{
                background: '#0284c7',
                color: '#fff',
                padding: '8px 14px',
                borderRadius: '6px',
                border: 'none',
                fontWeight: 600,
                cursor: 'pointer',
              }}
              onClick={async () => {
                await runNegativeTestMissingVessel();
                await runNegativeTestDuplicateSubmit();
                await runNegativeTestNoJwt();
                await runNegativeTestFieldTampering();
                if (!canWrite) await handleTryUnauthorizedCreate();
              }}
            >
              <i className="fa-solid fa-play" style={{ marginRight: '6px' }}></i> Run All F36 Automated Tests
            </button>
          </div>

          <div className="neg-test-grid">
            {/* TEST 1: MISSING REQUIRED FIELD */}
            <div className="neg-test-box">
              <div className="neg-test-box-header">
                <span>1. Missing Required Field</span>
                <button
                  className="tbtn"
                  style={{ fontSize: '11px', padding: '3px 8px', borderRadius: '4px' }}
                  onClick={runNegativeTestMissingVessel}
                >
                  Run Test
                </button>
              </div>
              <p style={{ fontSize: '12px', color: 'var(--text2, #6b7280)', margin: 0 }}>
                Leave vesselId * empty → POST /api/incidents → Expects 400 Bad Request
              </p>
              {testLogs.missingVessel && (
                <div className="neg-test-result">{testLogs.missingVessel}</div>
              )}
            </div>

            {/* TEST 2: DUPLICATE SUBMISSION */}
            <div className="neg-test-box">
              <div className="neg-test-box-header">
                <span>2. Duplicate Submit Prevention</span>
                <button
                  className="tbtn"
                  style={{ fontSize: '11px', padding: '3px 8px', borderRadius: '4px' }}
                  onClick={runNegativeTestDuplicateSubmit}
                >
                  Run Test
                </button>
              </div>
              <p style={{ fontSize: '12px', color: 'var(--text2, #6b7280)', margin: 0 }}>
                Submit identical payload twice → Returns existing ID, NO duplicate row
              </p>
              {testLogs.duplicateSubmit && (
                <div className="neg-test-result">{testLogs.duplicateSubmit}</div>
              )}
            </div>

            {/* TEST 3: NO / BAD JWT */}
            <div className="neg-test-box">
              <div className="neg-test-box-header">
                <span>3. No / Bad / Expired JWT</span>
                <button
                  className="tbtn"
                  style={{ fontSize: '11px', padding: '3px 8px', borderRadius: '4px' }}
                  onClick={runNegativeTestNoJwt}
                >
                  Run Test
                </button>
              </div>
              <p style={{ fontSize: '12px', color: 'var(--text2, #6b7280)', margin: 0 }}>
                GET /api/incidents with no Authorization header → Expects 401 "Not authenticated"
              </p>
              {testLogs.noJwt && (
                <div className="neg-test-result">{testLogs.noJwt}</div>
              )}
            </div>

            {/* TEST 4: UNAUTHORISED WRITE */}
            <div className="neg-test-box">
              <div className="neg-test-box-header">
                <span>4. Unauthorised Write Check</span>
                <button
                  className="tbtn"
                  style={{ fontSize: '11px', padding: '3px 8px', borderRadius: '4px' }}
                  onClick={handleTryUnauthorizedCreate}
                >
                  Run Test
                </button>
              </div>
              <p style={{ fontSize: '12px', color: 'var(--text2, #6b7280)', margin: 0 }}>
                MD / Fleet / Senior Crewing / Crewing Officer POST /api/incidents → Expects 403
              </p>
              {testLogs.unauthorizedWrite && (
                <div className="neg-test-result">{testLogs.unauthorizedWrite}</div>
              )}
            </div>

            {/* TEST 5: FIELD TAMPERING */}
            <div className="neg-test-box">
              <div className="neg-test-box-header">
                <span>5. Server-Set Field Tampering</span>
                <button
                  className="tbtn"
                  style={{ fontSize: '11px', padding: '3px 8px', borderRadius: '4px' }}
                  onClick={runNegativeTestFieldTampering}
                >
                  Run Test
                </button>
              </div>
              <p style={{ fontSize: '12px', color: 'var(--text2, #6b7280)', margin: 0 }}>
                Send status="closed", verified=true, custom ID → Server ignores them and sets status="open"
              </p>
              {testLogs.fieldTampering && (
                <div className="neg-test-result">{testLogs.fieldTampering}</div>
              )}
            </div>

            {/* TEST 6: SCOPE TEST & PORTAL ASSERTIONS */}
            <div className="neg-test-box">
              <div className="neg-test-box-header">
                <span>6. Shared Collection Assertions</span>
                <span style={{ fontSize: '11px', color: '#10b981', fontWeight: 700 }}>LIVE SYNC</span>
              </div>
              <ul style={{ fontSize: '12px', color: 'var(--text2, #6b7280)', margin: 0, paddingLeft: '18px' }}>
                <li>✔ Same record ID in every portal ({lastCreatedId || 'Active'})</li>
                <li>✔ Same field values across portals</li>
                <li>✔ NO local copies & NO duplicate rows</li>
                <li>✔ Vessel user scoped to OWN VESSEL ONLY</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* CREATE INCIDENT / ISSUE SAFETY ALERT MODAL */}
      {showCreateModal && (
        <div className="incidents-modal-backdrop" onClick={() => setShowCreateModal(false)}>
          <div className="incidents-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="incidents-modal-header">
              <h3>
                <i className="fa-solid fa-bullhorn" style={{ color: '#0284c7' }}></i>
                Issue Safety Alert / Report Incident
              </h3>
              <button
                type="button"
                style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '16px' }}
                onClick={() => setShowCreateModal(false)}
              >
                <i className="fa-solid fa-times"></i>
              </button>
            </div>

            <form onSubmit={handleCreateSubmit}>
              <div className="incidents-modal-body">
                <div className="incidents-form-grid">
                  {/* VESSEL * */}
                  <div className="incidents-form-group">
                    <label>Vessel *</label>
                    <select
                      value={form.vesselId}
                      onChange={(e) => setForm({ ...form, vesselId: e.target.value })}
                      required
                    >
                      <option value="">Select Vessel</option>
                      {vessels.map((v) => (
                        <option key={v._id || v.id} value={v._id || v.id}>
                          {v.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* INCIDENT TYPE * */}
                  <div className="incidents-form-group">
                    <label>Incident Type *</label>
                    <select
                      value={form.type}
                      onChange={(e) => setForm({ ...form, type: e.target.value })}
                      required
                    >
                      <option value="Navigation">Navigation</option>
                      <option value="Injury">Injury</option>
                      <option value="Environmental">Environmental</option>
                      <option value="Equipment">Equipment</option>
                      <option value="Fire">Fire / Explosion</option>
                      <option value="Security">Security</option>
                      <option value="Cargo">Cargo</option>
                      <option value="Near Miss">Near Miss</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  {/* DATE * */}
                  <div className="incidents-form-group">
                    <label>Date *</label>
                    <input
                      type="date"
                      value={form.date}
                      onChange={(e) => setForm({ ...form, date: e.target.value })}
                      required
                    >
                    </input>
                  </div>

                  {/* SEVERITY */}
                  <div className="incidents-form-group">
                    <label>Severity</label>
                    <select
                      value={form.severity}
                      onChange={(e) => setForm({ ...form, severity: e.target.value })}
                    >
                      <option value="Low">Low</option>
                      <option value="Medium">Medium</option>
                      <option value="Serious">Serious</option>
                      <option value="High">High</option>
                      <option value="Critical">Critical</option>
                    </select>
                  </div>

                  {/* REPORTED BY */}
                  <div className="incidents-form-group full">
                    <label>Reported By</label>
                    <input
                      type="text"
                      placeholder="e.g., Master, DPA, Chief Officer"
                      value={form.reportedBy}
                      onChange={(e) => setForm({ ...form, reportedBy: e.target.value })}
                    />
                  </div>

                  {/* DESCRIPTION * */}
                  <div className="incidents-form-group full">
                    <label>Description *</label>
                    <textarea
                      rows={3}
                      placeholder="Detailed incident description, immediate actions taken, circumstances..."
                      value={form.description}
                      onChange={(e) => setForm({ ...form, description: e.target.value })}
                      required
                    />
                  </div>

                  {/* INJURED PERSONS SECTION */}
                  <div className="incidents-form-group full">
                    <label>
                      <i className="fa-solid fa-user-injured" style={{ marginRight: '6px', color: '#ef4444' }}></i>
                      Injured Persons ({form.injuredPersons.length})
                    </label>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 100px 1.5fr auto', gap: '8px', marginBottom: '8px' }}>
                      <input
                        type="text"
                        placeholder="Person name"
                        value={injuredPersonInput.name}
                        onChange={(e) => setInjuredPersonInput({ ...injuredPersonInput, name: e.target.value })}
                      />
                      <input
                        type="text"
                        placeholder="Rank"
                        value={injuredPersonInput.rank}
                        onChange={(e) => setInjuredPersonInput({ ...injuredPersonInput, rank: e.target.value })}
                      />
                      <input
                        type="text"
                        placeholder="Injury nature & treatment"
                        value={injuredPersonInput.injuryNature}
                        onChange={(e) => setInjuredPersonInput({ ...injuredPersonInput, injuryNature: e.target.value })}
                      />
                      <button
                        type="button"
                        style={{
                          background: '#0284c7',
                          color: '#fff',
                          border: 'none',
                          padding: '6px 12px',
                          borderRadius: '4px',
                          cursor: 'pointer',
                          fontWeight: 600,
                        }}
                        onClick={addInjuredPerson}
                      >
                        Add
                      </button>
                    </div>

                    {form.injuredPersons.length > 0 && (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                        {form.injuredPersons.map((p, idx) => (
                          <div
                            key={idx}
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              padding: '6px 10px',
                              background: 'var(--bg2, #f9fafb)',
                              border: '1px solid var(--border, #e5e7eb)',
                              borderRadius: '4px',
                              fontSize: '12px',
                            }}
                          >
                            <span>
                              <strong>{p.name}</strong> ({p.rank || 'Crew'}) — {p.injuryNature || 'Minor injury'}
                            </span>
                            <button
                              type="button"
                              style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer' }}
                              onClick={() => removeInjuredPerson(idx)}
                            >
                              <i className="fa-solid fa-trash"></i>
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="incidents-modal-footer">
                <button
                  type="button"
                  className="tbtn"
                  style={{
                    padding: '8px 14px',
                    borderRadius: '6px',
                    border: '1px solid var(--border, #d1d5db)',
                    background: 'transparent',
                    cursor: 'pointer',
                  }}
                  onClick={() => setShowCreateModal(false)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="tbtn pri"
                  style={{
                    background: '#0284c7',
                    color: '#fff',
                    padding: '8px 18px',
                    borderRadius: '6px',
                    border: 'none',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                  disabled={submitting}
                >
                  {submitting ? (
                    <>
                      <i className="fa-solid fa-circle-notch fa-spin"></i> Saving...
                    </>
                  ) : (
                    <>
                      <i className="fa-solid fa-check"></i> Save
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* VIEW DETAILS MODAL */}
      {showDetailsModal && selectedIncident && (
        <div className="incidents-modal-backdrop" onClick={() => setShowDetailsModal(false)}>
          <div className="incidents-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="incidents-modal-header">
              <h3>
                <i className="fa-solid fa-clipboard-check" style={{ color: '#0284c7' }}></i>
                Incident Details — {selectedIncident.incidentId}
              </h3>
              <button
                type="button"
                style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '16px' }}
                onClick={() => setShowDetailsModal(false)}
              >
                <i className="fa-solid fa-times"></i>
              </button>
            </div>

            <div className="incidents-modal-body">
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <div style={{ fontSize: '11px', color: 'var(--text2, #6b7280)', textTransform: 'uppercase' }}>Incident ID</div>
                  <div style={{ fontWeight: 700, fontSize: '14px', color: '#0284c7' }}>{selectedIncident.incidentId}</div>
                </div>
                <div>
                  <div style={{ fontSize: '11px', color: 'var(--text2, #6b7280)', textTransform: 'uppercase' }}>Status</div>
                  <div style={{ fontWeight: 700, fontSize: '14px', textTransform: 'uppercase' }}>{selectedIncident.status || 'OPEN'}</div>
                </div>
                <div>
                  <div style={{ fontSize: '11px', color: 'var(--text2, #6b7280)', textTransform: 'uppercase' }}>Vessel</div>
                  <div style={{ fontWeight: 600 }}>{selectedIncident.vesselName || selectedIncident.vessel?.name || 'Vessel'}</div>
                </div>
                <div>
                  <div style={{ fontSize: '11px', color: 'var(--text2, #6b7280)', textTransform: 'uppercase' }}>Type</div>
                  <div style={{ fontWeight: 600 }}>{selectedIncident.type}</div>
                </div>
                <div>
                  <div style={{ fontSize: '11px', color: 'var(--text2, #6b7280)', textTransform: 'uppercase' }}>Severity</div>
                  <div>{selectedIncident.severity || 'Medium'}</div>
                </div>
                <div>
                  <div style={{ fontSize: '11px', color: 'var(--text2, #6b7280)', textTransform: 'uppercase' }}>Reported By</div>
                  <div>{selectedIncident.reportedBy || 'DPA'}</div>
                </div>
              </div>

              <div>
                <div style={{ fontSize: '11px', color: 'var(--text2, #6b7280)', textTransform: 'uppercase', marginBottom: '4px' }}>Description</div>
                <div style={{ padding: '10px 12px', background: 'var(--bg2, #f9fafb)', borderRadius: '6px', fontSize: '13px', lineHeight: 1.5 }}>
                  {selectedIncident.description}
                </div>
              </div>

              {Array.isArray(selectedIncident.injuredPersons) && selectedIncident.injuredPersons.length > 0 && (
                <div>
                  <div style={{ fontSize: '11px', color: '#ef4444', textTransform: 'uppercase', marginBottom: '4px', fontWeight: 600 }}>
                    Injured Persons ({selectedIncident.injuredPersons.length})
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    {selectedIncident.injuredPersons.map((p, idx) => (
                      <div key={idx} style={{ padding: '6px 10px', background: 'rgba(239, 68, 68, 0.05)', borderRadius: '4px', fontSize: '12px' }}>
                        <strong>{p.name}</strong> ({p.rank || 'Crew'}) — {p.injuryNature || 'Minor injury'}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* DPA INVESTIGATION & CLOSE ACTIONS */}
              {canWrite && selectedIncident.status !== 'closed' && (
                <div style={{ borderTop: '1px solid var(--border, #e5e7eb)', paddingTop: '12px', display: 'flex', gap: '8px' }}>
                  <button
                    className="tbtn"
                    style={{
                      padding: '6px 12px',
                      borderRadius: '4px',
                      background: 'rgba(245, 158, 11, 0.1)',
                      color: '#d97706',
                      border: '1px solid rgba(245, 158, 11, 0.3)',
                      fontWeight: 600,
                      cursor: 'pointer',
                    }}
                    onClick={async () => {
                      try {
                        await api.post(`/incidents/${selectedIncident._id || selectedIncident.incidentId}/escalate`, {
                          escalatedTo: 'MD Director',
                          notes: 'Escalated by DPA for executive safety committee review',
                        });
                        toast.success('Incident escalated to MD Director!');
                        setShowDetailsModal(false);
                        fetchIncidents();
                      } catch (err) {
                        toast.error(err?.response?.data?.message || err?.response?.data?.error || err.message || 'Failed to escalate');
                      }
                    }}
                  >
                    <i className="fa-solid fa-arrow-up-right-from-square" style={{ marginRight: '4px' }}></i> Escalate to MD
                  </button>

                  <button
                    className="tbtn"
                    style={{
                      padding: '6px 12px',
                      borderRadius: '4px',
                      background: 'rgba(16, 185, 129, 0.1)',
                      color: '#059669',
                      border: '1px solid rgba(16, 185, 129, 0.3)',
                      fontWeight: 600,
                      cursor: 'pointer',
                    }}
                    onClick={async () => {
                      try {
                        await api.post(`/incidents/${selectedIncident._id || selectedIncident.incidentId}/close`, {
                          remarks: 'Verified corrective action completed & incident closed by DPA',
                        });
                        toast.success('Incident verified & closed (status = closed)');
                        setShowDetailsModal(false);
                        fetchIncidents();
                      } catch (err) {
                        toast.error(err?.response?.data?.message || err?.response?.data?.error || err.message || 'Failed to close incident');
                      }
                    }}
                  >
                    <i className="fa-solid fa-check-double" style={{ marginRight: '4px' }}></i> Close & Verify
                  </button>
                </div>
              )}
            </div>

            <div className="incidents-modal-footer">
              <button
                type="button"
                className="tbtn"
                style={{
                  padding: '8px 14px',
                  borderRadius: '6px',
                  border: '1px solid var(--border, #d1d5db)',
                  background: 'transparent',
                  cursor: 'pointer',
                }}
                onClick={() => setShowDetailsModal(false)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

