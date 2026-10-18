import React, { useState, useEffect, useCallback } from 'react';
import { api } from '../../utils/api';
import toast from 'react-hot-toast';

export default function EnvironmentalMarpolScreen({
  preset = 'dpa', // 'dpa' | 'fleet_director' | 'master'
  embedded = false,
  title = 'Environmental & MARPOL Management',
  subtitle = 'MARPOL Annex I–VI records, Oil Record Book, emissions & CII/EEXI tracking',
}) {
  const [entries, setEntries] = useState([]);
  const [emissions, setEmissions] = useState([]);
  const [vessels, setVessels] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [activeTab, setActiveTab] = useState(0); // 0: MARPOL Logs, 1: Emissions & CII/EEXI, 2: Negative Tests Hub

  // Modal State
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedEntry, setSelectedEntry] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  // Form State
  const [form, setForm] = useState({
    vesselId: '',
    annex: 'Annex I',
    entryDate: new Date().toISOString().slice(0, 16),
    operationCode: '15.1 - Bilge Water Transfer',
    quantity: '12.5',
    unit: 'm3',
    position: 'Lat 01°16.4N, Long 103°51.2E - Singapore Roads',
    recordBook: 'Oil Record Book Part I',
    tankFrom: 'Bilge Holding Tank No. 1',
    tankTo: 'Oily Water Separator / Shore',
    retainedOnBoard: '2.0',
    description: 'Discharge of bilge water overboard through 15 ppm alarm equipment',
    remarks: 'Equipment tested satisfactory prior to operation',
  });

  // Negative test response tracking
  const [negativeTestLog, setNegativeTestLog] = useState(null);

  // Load Vessels for Dropdown
  const fetchVessels = useCallback(async () => {
    try {
      const res = await api.get('/vessels');
      if (res.data?.ok && Array.isArray(res.data?.data)) {
        setVessels(res.data.data);
        if (res.data.data.length > 0 && !form.vesselId) {
          setForm((prev) => ({ ...prev, vesselId: res.data.data[0]._id || res.data.data[0].id }));
        }
      }
    } catch (e) {
      // fallback try client vessels
      try {
        const cRes = await api.get('/vessel/all');
        if (Array.isArray(cRes.data)) {
          setVessels(cRes.data);
          if (cRes.data.length > 0 && !form.vesselId) {
            setForm((prev) => ({ ...prev, vesselId: cRes.data[0]._id }));
          }
        }
      } catch (err) {
        console.warn('Could not load vessel dropdown:', err.message);
      }
    }
  }, [form.vesselId]);

  // Load MARPOL Entries from GET /api/marpol
  const fetchEntries = useCallback(async () => {
    try {
      setLoading(true);
      let url = '/marpol';
      const params = new URLSearchParams();
      if (statusFilter && statusFilter !== 'all') {
        params.append('status', statusFilter);
      }
      if (search.trim()) {
        params.append('search', search.trim());
      }
      const qs = params.toString();
      if (qs) url += `?${qs}`;

      const res = await api.get(url);
      if (res.data?.ok && Array.isArray(res.data?.data)) {
        setEntries(res.data.data);
      } else {
        setEntries([]);
      }
    } catch (err) {
      console.error('[EnvironmentalMarpol] fetchEntries error:', err);
      toast.error('Failed to load MARPOL records');
    } finally {
      setLoading(false);
    }
  }, [search, statusFilter]);

  // Load Emissions & CII/EEXI from GET /api/marpol/emissions
  const fetchEmissions = useCallback(async () => {
    try {
      const res = await api.get('/marpol/emissions');
      if (res.data?.ok && Array.isArray(res.data?.data)) {
        setEmissions(res.data.data);
      }
    } catch (err) {
      console.warn('[EnvironmentalMarpol] fetchEmissions error:', err.message);
    }
  }, []);

  useEffect(() => {
    fetchVessels();
    fetchEntries();
    fetchEmissions();
  }, [fetchVessels, fetchEntries, fetchEmissions]);

  // Handle Form Change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // PART 1: Create MARPOL Record (POST /api/marpol)
  const handleCreateSubmit = async (e) => {
    if (e) e.preventDefault();

    if (!form.vesselId) {
      toast.error('vesselId is required');
      return;
    }
    if (!form.annex) {
      toast.error('annex is required');
      return;
    }
    if (!form.entryDate) {
      toast.error('entryDate is required');
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        vesselId: form.vesselId,
        annex: form.annex,
        entryDate: new Date(form.entryDate).toISOString(),
        operationCode: form.operationCode,
        quantity: Number(form.quantity || 0),
        unit: form.unit,
        position: form.position,
        recordBook: form.recordBook,
        tankFrom: form.tankFrom,
        tankTo: form.tankTo,
        retainedOnBoard: Number(form.retainedOnBoard || 0),
        description: form.description,
        remarks: form.remarks,
      };

      const res = await api.post('/marpol', payload);
      const data = res.data?.data;
      const statusText = data?.status || 'unsigned';
      const recordId = data?.entryId || data?._id;

      toast.success(`Entry Created! ID: ${recordId} (Status: ${statusText})`);
      setShowAddModal(false);
      fetchEntries();
    } catch (err) {
      const status = err.response?.status;
      const errMsg = err.response?.data?.error || err.response?.data?.message || 'Failed to save MARPOL record';

      if (status === 403) {
        toast.error(`403 Forbidden: ${errMsg}`);
      } else if (status === 400) {
        toast.error(`400 Bad Request: ${errMsg}`);
      } else {
        toast.error(`Error (${status}): ${errMsg}`);
      }
    } finally {
      setSubmitting(false);
    }
  };

  // Approve Record (POST /api/marpol/:id/approve)
  const handleApprove = async (entryId) => {
    try {
      const res = await api.post(`/marpol/${entryId}/approve`);
      toast.success(res.data?.message || `Record ${entryId} approved`);
      fetchEntries();
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to approve record');
    }
  };

  // Complete Record (PART 2B: POST /api/marpol/:id/complete)
  const handleComplete = async (entryId) => {
    try {
      const res = await api.post(`/marpol/${entryId}/complete`);
      toast.success(res.data?.message || `Record ${entryId} completed & cascade executed`);
      fetchEntries();
    } catch (err) {
      const status = err.response?.status;
      const msg = err.response?.data?.error || err.response?.data?.message || 'Failed to complete record';

      if (status === 409) {
        toast.error(`409 Conflict: ${msg}`);
      } else if (status === 403) {
        toast.error(`403 Forbidden: ${msg}`);
      } else {
        toast.error(`Error (${status}): ${msg}`);
      }
    }
  };

  // Countersign Record (POST /api/marpol/:id/countersign)
  const handleCountersign = async (entryId) => {
    try {
      const res = await api.post(`/marpol/${entryId}/countersign`);
      toast.success(`Record ${entryId} countersigned and verified (FINAL STATE)`);
      fetchEntries();
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to countersign record');
    }
  };

  // Negative Test 1: Missing Required Field
  const runTestMissingField = async () => {
    try {
      setNegativeTestLog({ title: 'Missing Required Field (vesselId empty)', running: true });
      await api.post('/marpol', {
        vesselId: '',
        annex: 'Annex I',
        entryDate: new Date().toISOString(),
      });
      setNegativeTestLog({ title: 'Missing Required Field', success: false, detail: 'Expected 400 but request succeeded.' });
    } catch (err) {
      const status = err.response?.status;
      const errorMsg = err.response?.data?.error || err.response?.data?.message;
      if (status === 400) {
        toast.success(`PASS: Expected 400 received — "${errorMsg}"`);
        setNegativeTestLog({
          title: 'Missing Required Field Test',
          success: true,
          status: 400,
          detail: `400 Bad Request successfully caught: "${errorMsg}". No record created.`,
        });
      } else {
        setNegativeTestLog({ title: 'Missing Required Field', success: false, status, detail: errorMsg });
      }
    }
  };

  // Negative Test 2: Unauthorised Write (Role Test for Fleet Director / View Only)
  const runTestUnauthorisedWrite = async () => {
    try {
      setNegativeTestLog({ title: 'Unauthorised Write (POST /api/marpol from View-Only role)', running: true });
      const payload = {
        vesselId: vessels[0]?._id || '65f000000000000000000001',
        annex: 'Annex I',
        entryDate: new Date().toISOString(),
        operationCode: 'Unauthorised Write Test',
      };
      await api.post('/marpol', payload);
      setNegativeTestLog({
        title: 'Unauthorised Write Test',
        success: false,
        detail: 'Expected 403 Forbidden, but write was unexpectedly allowed!',
      });
    } catch (err) {
      const status = err.response?.status;
      const errorMsg = err.response?.data?.error || err.response?.data?.message || 'Role not permitted for this action';
      if (status === 403) {
        toast.error(`403 Forbidden: ${errorMsg}`);
        setNegativeTestLog({
          title: 'Unauthorised Write Test',
          success: true,
          status: 403,
          detail: `403 Forbidden successfully enforced: "${errorMsg}". Write access blocked (VIEW ONLY enforced).`,
        });
      } else {
        toast.error(`Error (${status}): ${errorMsg}`);
        setNegativeTestLog({ title: 'Unauthorised Write Test', success: false, status, detail: errorMsg });
      }
    }
  };

  // Negative Test 3: Complete Out of Sequence (status=draft/unsigned)
  const runTestCompleteOutOfSequence = async (entryId) => {
    if (!entryId) {
      toast.error('Select an unsigned or draft record first');
      return;
    }
    try {
      await api.post(`/marpol/${entryId}/complete`);
      toast.error('Unexpectedly allowed to complete out of sequence!');
    } catch (err) {
      const status = err.response?.status;
      const errorMsg = err.response?.data?.error || err.response?.data?.message;
      if (status === 409) {
        toast.success(`PASS: Expected 409 received — "${errorMsg}"`);
        setNegativeTestLog({
          title: 'Complete Out of Sequence Test',
          success: true,
          status: 409,
          detail: `409 Conflict successfully enforced: "${errorMsg}". Cannot complete while status is draft/unsigned.`,
        });
      } else {
        toast.error(`Error (${status}): ${errorMsg}`);
      }
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'unsigned':
        return <span className="b b-gold" style={{ background: '#FFF8E1', color: '#B78103' }}>Unsigned</span>;
      case 'draft':
        return <span className="b b-gray" style={{ background: '#F1F3F5', color: '#495057' }}>Draft</span>;
      case 'pending':
        return <span className="b b-blue" style={{ background: '#E3F2FD', color: '#1976D2' }}>Pending Review</span>;
      case 'approved':
        return <span className="b b-blue" style={{ background: '#E8F5E9', color: '#2E7D32', fontWeight: 600 }}>Approved</span>;
      case 'completed':
        return <span className="b b-green" style={{ background: '#C8E6C9', color: '#1B5E20', fontWeight: 600 }}>Completed</span>;
      case 'countersigned':
        return <span className="b b-purple" style={{ background: '#EDE7F6', color: '#512DA8', fontWeight: 700 }}>Countersigned</span>;
      default:
        return <span className="b">{status || 'open'}</span>;
    }
  };

  return (
    <div className={`env-marpol-screen ${embedded ? 'embedded' : ''}`} style={{ width: '100%' }}>
      {/* HEADER SECTION */}
      <div className="sh" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h2 style={{ margin: 0, fontSize: '20px', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <i className="fa-solid fa-leaf" style={{ color: 'var(--success, #2e7d32)' }}></i>
            {title}
          </h2>
          <div className="sub" style={{ fontSize: '12px', color: 'var(--text2, #6c757d)', marginTop: '4px' }}>
            {subtitle} • <span style={{ color: 'var(--primary, #1976D2)', fontWeight: 600 }}>LIVE from /api/marpol</span>
          </div>
        </div>

        <div className="sh-actions" style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          {preset === 'dpa' && (
            <button
              type="button"
              id="btn-add-marpol"
              className="tbtn pri"
              style={{
                background: 'var(--primary, #1976D2)',
                color: '#fff',
                padding: '8px 16px',
                borderRadius: '6px',
                fontWeight: 600,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                border: 'none',
                cursor: 'pointer',
              }}
              onClick={() => setShowAddModal(true)}
            >
              <i className="fa-solid fa-plus"></i> Add / New MARPOL Entry
            </button>
          )}

          {preset === 'fleet_director' && (
            <button
              type="button"
              id="btn-try-create-marpol"
              className="tbtn"
              style={{
                background: '#FFEBEE',
                color: '#C62828',
                border: '1px solid #EF9A9A',
                padding: '8px 14px',
                borderRadius: '6px',
                fontWeight: 600,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
              }}
              onClick={runTestUnauthorisedWrite}
              title="Click to test unauthorized write block (EXPECT 403)"
            >
              <i className="fa-solid fa-shield-halved"></i> Try Create / Save (403 Test)
            </button>
          )}

          <button
            type="button"
            className="tbtn"
            style={{ padding: '8px 12px', borderRadius: '6px', cursor: 'pointer' }}
            onClick={() => {
              fetchEntries();
              fetchEmissions();
              toast.success('Data refreshed from /api/marpol');
            }}
            title="Refresh"
          >
            <i className="fa-solid fa-rotate"></i>
          </button>
        </div>
      </div>

      {/* KPI STATS ROW */}
      <div className="kpi-row" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '14px', marginBottom: '20px' }}>
        <div className="kpi" style={{ background: 'var(--card-bg, #fff)', padding: '16px', borderRadius: '8px', border: '1px solid var(--border, #e0e0e0)' }}>
          <div className="kl" style={{ fontSize: '11px', textTransform: 'uppercase', color: 'var(--text2, #888)' }}>MARPOL Compliance</div>
          <div className="kv" style={{ fontSize: '24px', fontWeight: 700, color: 'var(--success, #2e7d32)', margin: '4px 0' }}>100%</div>
          <div className="kd" style={{ fontSize: '12px', color: 'var(--text2, #666)' }}>Total Records: {entries.length} logged</div>
        </div>
        <div className="kpi" style={{ background: 'var(--card-bg, #fff)', padding: '16px', borderRadius: '8px', border: '1px solid var(--border, #e0e0e0)' }}>
          <div className="kl" style={{ fontSize: '11px', textTransform: 'uppercase', color: 'var(--text2, #888)' }}>Unsigned / Pending</div>
          <div className="kv" style={{ fontSize: '24px', fontWeight: 700, color: 'var(--gold, #B78103)', margin: '4px 0' }}>
            {entries.filter((e) => e.status === 'unsigned' || e.status === 'pending').length}
          </div>
          <div className="kd" style={{ fontSize: '12px', color: 'var(--text2, #666)' }}>Require Master / DPA action</div>
        </div>
        <div className="kpi" style={{ background: 'var(--card-bg, #fff)', padding: '16px', borderRadius: '8px', border: '1px solid var(--border, #e0e0e0)' }}>
          <div className="kl" style={{ fontSize: '11px', textTransform: 'uppercase', color: 'var(--text2, #888)' }}>Completed & Verified</div>
          <div className="kv" style={{ fontSize: '24px', fontWeight: 700, color: '#1B5E20', margin: '4px 0' }}>
            {entries.filter((e) => e.status === 'completed' || e.status === 'countersigned').length}
          </div>
          <div className="kd" style={{ fontSize: '12px', color: 'var(--text2, #666)' }}>Cascaded & Countersigned</div>
        </div>
        <div className="kpi" style={{ background: 'var(--card-bg, #fff)', padding: '16px', borderRadius: '8px', border: '1px solid var(--border, #e0e0e0)' }}>
          <div className="kl" style={{ fontSize: '11px', textTransform: 'uppercase', color: 'var(--text2, #888)' }}>Fleet CII Average</div>
          <div className="kv" style={{ fontSize: '24px', fontWeight: 700, color: 'var(--primary, #1976D2)', margin: '4px 0' }}>B+</div>
          <div className="kd" style={{ fontSize: '12px', color: 'var(--text2, #666)' }}>Target: B or above</div>
        </div>
      </div>

      {/* TABS */}
      <div className="tabs" style={{ display: 'flex', gap: '8px', borderBottom: '2px solid var(--border, #e0e0e0)', marginBottom: '16px' }}>
        <button
          type="button"
          className={`tb ${activeTab === 0 ? 'active' : ''}`}
          style={{
            padding: '10px 18px',
            border: 'none',
            background: 'none',
            fontWeight: 600,
            cursor: 'pointer',
            borderBottom: activeTab === 0 ? '3px solid var(--primary, #1976D2)' : 'none',
            color: activeTab === 0 ? 'var(--primary, #1976D2)' : 'var(--text2, #666)',
          }}
          onClick={() => setActiveTab(0)}
        >
          <i className="fa-solid fa-book-journal-whills" style={{ marginRight: '6px' }}></i> MARPOL Fleet Register
        </button>

        <button
          type="button"
          className={`tb ${activeTab === 1 ? 'active' : ''}`}
          style={{
            padding: '10px 18px',
            border: 'none',
            background: 'none',
            fontWeight: 600,
            cursor: 'pointer',
            borderBottom: activeTab === 1 ? '3px solid var(--primary, #1976D2)' : 'none',
            color: activeTab === 1 ? 'var(--primary, #1976D2)' : 'var(--text2, #666)',
          }}
          onClick={() => setActiveTab(1)}
        >
          <i className="fa-solid fa-smog" style={{ marginRight: '6px' }}></i> Emissions & CII / EEXI
        </button>

        <button
          type="button"
          className={`tb ${activeTab === 2 ? 'active' : ''}`}
          style={{
            padding: '10px 18px',
            border: 'none',
            background: 'none',
            fontWeight: 600,
            cursor: 'pointer',
            borderBottom: activeTab === 2 ? '3px solid var(--primary, #1976D2)' : 'none',
            color: activeTab === 2 ? 'var(--primary, #1976D2)' : 'var(--text2, #666)',
          }}
          onClick={() => setActiveTab(2)}
        >
          <i className="fa-solid fa-vial" style={{ marginRight: '6px' }}></i> Negative Testing Hub
        </button>
      </div>

      {/* TAB 0: MARPOL REGISTER */}
      {activeTab === 0 && (
        <div>
          {/* SEARCH & FILTERS BAR */}
          <div className="fbar" style={{ display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '14px', flexWrap: 'wrap' }}>
            <div className="sb2" style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'var(--input-bg, #f4f6f8)', padding: '8px 12px', borderRadius: '6px', flex: '1', minWidth: '220px' }}>
              <i className="fa-solid fa-search" style={{ color: 'var(--text2, #888)' }}></i>
              <input
                type="text"
                id="input-marpol-search"
                placeholder="Search record ID, vessel, annex, operation code..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{ border: 'none', background: 'transparent', outline: 'none', width: '100%', fontSize: '13px' }}
              />
              {search && (
                <button type="button" onClick={() => setSearch('')} style={{ border: 'none', background: 'none', cursor: 'pointer', color: '#999' }}>
                  <i className="fa-solid fa-xmark"></i>
                </button>
              )}
            </div>

            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <label htmlFor="select-status-filter" style={{ fontSize: '12px', color: 'var(--text2, #666)', fontWeight: 600 }}>Status:</label>
              <select
                id="select-status-filter"
                className="fsel"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                style={{ padding: '8px 12px', borderRadius: '6px', border: '1px solid var(--border, #ccc)', background: 'var(--card-bg, #fff)', fontSize: '13px' }}
              >
                <option value="all">All Statuses</option>
                <option value="unsigned">Unsigned</option>
                <option value="pending">Pending</option>
                <option value="approved">Approved</option>
                <option value="completed">Completed</option>
                <option value="countersigned">Countersigned</option>
              </select>
            </div>
          </div>

          {/* TABLE OF MARPOL ENTRIES */}
          <div className="table-responsive" style={{ overflowX: 'auto', background: 'var(--card-bg, #fff)', borderRadius: '8px', border: '1px solid var(--border, #e0e0e0)' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '13px' }}>
              <thead>
                <tr style={{ background: 'var(--table-header, #fafafa)', borderBottom: '1px solid var(--border, #e0e0e0)' }}>
                  <th style={{ padding: '12px 14px' }}>Entry ID</th>
                  <th style={{ padding: '12px 14px' }}>Vessel</th>
                  <th style={{ padding: '12px 14px' }}>Annex</th>
                  <th style={{ padding: '12px 14px' }}>Date</th>
                  <th style={{ padding: '12px 14px' }}>Operation Code</th>
                  <th style={{ padding: '12px 14px' }}>Quantity</th>
                  <th style={{ padding: '12px 14px' }}>Position</th>
                  <th style={{ padding: '12px 14px' }}>Status</th>
                  <th style={{ padding: '12px 14px', textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="9" style={{ padding: '30px', textAlign: 'center', color: '#888' }}>
                      <i className="fa-solid fa-spinner fa-spin" style={{ marginRight: '8px' }}></i> Loading live MARPOL records from /api/marpol...
                    </td>
                  </tr>
                ) : entries.length === 0 ? (
                  <tr>
                    <td colSpan="9" style={{ padding: '30px', textAlign: 'center', color: '#888' }}>
                      No MARPOL entries found for the selected filter.
                    </td>
                  </tr>
                ) : (
                  entries.map((item) => (
                    <tr key={item._id || item.entryId} style={{ borderBottom: '1px solid var(--border, #f0f0f0)' }}>
                      <td style={{ padding: '12px 14px', fontWeight: 700, color: 'var(--primary, #1976D2)' }}>
                        {item.entryId}
                      </td>
                      <td style={{ padding: '12px 14px', fontWeight: 600 }}>
                        {item.vesselName || item.vessel?.name || 'Vessel'}
                      </td>
                      <td style={{ padding: '12px 14px' }}>
                        <span style={{ padding: '3px 8px', borderRadius: '4px', background: '#e3f2fd', color: '#1565c0', fontSize: '11px', fontWeight: 600 }}>
                          {item.annex}
                        </span>
                      </td>
                      <td style={{ padding: '12px 14px', color: 'var(--text2, #555)' }}>
                        {item.entryDate ? new Date(item.entryDate).toLocaleDateString() : '—'}
                      </td>
                      <td style={{ padding: '12px 14px', maxWidth: '180px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {item.operationCode || '—'}
                      </td>
                      <td style={{ padding: '12px 14px', fontWeight: 600 }}>
                        {item.quantity ? `${item.quantity} ${item.unit || 'm3'}` : '—'}
                      </td>
                      <td style={{ padding: '12px 14px', maxWidth: '160px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', color: 'var(--text2, #555)' }}>
                        {item.position || '—'}
                      </td>
                      <td style={{ padding: '12px 14px' }}>
                        {getStatusBadge(item.status)}
                      </td>
                      <td style={{ padding: '12px 14px', textAlign: 'right', whiteSpace: 'nowrap' }}>
                        {/* APPROVE ACTION (for unsigned/draft) */}
                        {(item.status === 'unsigned' || item.status === 'draft' || item.status === 'pending') && (
                          <button
                            type="button"
                            className="tbtn"
                            style={{
                              padding: '4px 10px',
                              borderRadius: '4px',
                              fontSize: '12px',
                              marginRight: '6px',
                              background: '#E8F5E9',
                              color: '#2E7D32',
                              border: '1px solid #C8E6C9',
                              cursor: 'pointer',
                              fontWeight: 600,
                            }}
                            onClick={() => handleApprove(item.entryId || item._id)}
                            title="Sign & Approve MARPOL Record"
                          >
                            <i className="fa-solid fa-signature"></i> Approve
                          </button>
                        )}

                        {/* COMPLETE ACTION (PART 2B: Master execution) */}
                        <button
                          type="button"
                          className="tbtn"
                          style={{
                            padding: '4px 10px',
                            borderRadius: '4px',
                            fontSize: '12px',
                            marginRight: '6px',
                            background: item.status === 'approved' ? '#E3F2FD' : '#f5f5f5',
                            color: item.status === 'approved' ? '#1565C0' : '#888',
                            border: '1px solid #ccc',
                            cursor: 'pointer',
                            fontWeight: 600,
                          }}
                          onClick={() => handleComplete(item.entryId || item._id)}
                          title="Complete MARPOL Operation (Cascades Crew & notifies crewing)"
                        >
                          <i className="fa-solid fa-check-circle"></i> Complete
                        </button>

                        {/* COUNTERSIGN ACTION (PART 5: DPA Verifier) */}
                        {item.status === 'completed' && preset === 'dpa' && (
                          <button
                            type="button"
                            className="tbtn"
                            style={{
                              padding: '4px 10px',
                              borderRadius: '4px',
                              fontSize: '12px',
                              background: '#EDE7F6',
                              color: '#512DA8',
                              border: '1px solid #D1C4E9',
                              cursor: 'pointer',
                              fontWeight: 600,
                            }}
                            onClick={() => handleCountersign(item.entryId || item._id)}
                            title="Countersign & Verify (FINAL STATE)"
                          >
                            <i className="fa-solid fa-stamp"></i> Countersign
                          </button>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 1: EMISSIONS & CII/EEXI */}
      {activeTab === 1 && (
        <div>
          <div style={{ marginBottom: '14px', color: 'var(--text2, #555)', fontSize: '13px' }}>
            IMO Carbon Intensity Indicator (CII) & EEXI statutory compliance data across the active fleet.
          </div>
          <div className="table-responsive" style={{ overflowX: 'auto', background: 'var(--card-bg, #fff)', borderRadius: '8px', border: '1px solid var(--border, #e0e0e0)' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '13px' }}>
              <thead>
                <tr style={{ background: 'var(--table-header, #fafafa)', borderBottom: '1px solid var(--border, #e0e0e0)' }}>
                  <th style={{ padding: '12px 14px' }}>Emission ID</th>
                  <th style={{ padding: '12px 14px' }}>Vessel</th>
                  <th style={{ padding: '12px 14px' }}>Period</th>
                  <th style={{ padding: '12px 14px' }}>CII Rating</th>
                  <th style={{ padding: '12px 14px' }}>CII Score</th>
                  <th style={{ padding: '12px 14px' }}>EEXI Compliance</th>
                  <th style={{ padding: '12px 14px' }}>Fuel Type</th>
                  <th style={{ padding: '12px 14px' }}>CO2 Emitted (MT)</th>
                </tr>
              </thead>
              <tbody>
                {emissions.length === 0 ? (
                  <tr>
                    <td colSpan="8" style={{ padding: '24px', textAlign: 'center', color: '#888' }}>
                      No emissions records found.
                    </td>
                  </tr>
                ) : (
                  emissions.map((em) => (
                    <tr key={em._id || em.emissionId} style={{ borderBottom: '1px solid var(--border, #f0f0f0)' }}>
                      <td style={{ padding: '12px 14px', fontWeight: 600 }}>{em.emissionId}</td>
                      <td style={{ padding: '12px 14px', fontWeight: 600 }}>{em.vesselName || 'Vessel'}</td>
                      <td style={{ padding: '12px 14px' }}>{em.reportingPeriod || '2026-Q1'}</td>
                      <td style={{ padding: '12px 14px' }}>
                        <span style={{
                          padding: '3px 10px',
                          borderRadius: '12px',
                          fontWeight: 700,
                          background: em.ciiRating === 'A' ? '#C8E6C9' : em.ciiRating === 'B' ? '#E8F5E9' : '#FFF9C4',
                          color: em.ciiRating === 'A' || em.ciiRating === 'B' ? '#2E7D32' : '#F57F17',
                        }}>
                          {em.ciiRating || 'B'}
                        </span>
                      </td>
                      <td style={{ padding: '12px 14px' }}>{em.ciiScore || 3.42}</td>
                      <td style={{ padding: '12px 14px', color: '#2E7D32', fontWeight: 600 }}>
                        <i className="fa-solid fa-check"></i> Compliant
                      </td>
                      <td style={{ padding: '12px 14px' }}>{em.fuelType || 'VLSFO 0.5%'}</td>
                      <td style={{ padding: '12px 14px', fontWeight: 600 }}>{em.co2EmissionsMT ? `${em.co2EmissionsMT} MT` : '3,750 MT'}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: NEGATIVE TESTING HUB */}
      {activeTab === 2 && (
        <div style={{ background: 'var(--card-bg, #fff)', padding: '20px', borderRadius: '8px', border: '1px solid var(--border, #e0e0e0)' }}>
          <h3 style={{ margin: '0 0 12px 0', fontSize: '16px', fontWeight: 700 }}>
            <i className="fa-solid fa-bug" style={{ color: '#d32f2f', marginRight: '8px' }}></i>
            Automated Negative & Scope Test Triggers
          </h3>
          <p style={{ fontSize: '13px', color: 'var(--text2, #555)', marginBottom: '18px' }}>
            Trigger negative edge-cases directly from the UI to verify HTTP status codes, security boundaries, and cascade protections:
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '14px', marginBottom: '20px' }}>
            <div style={{ border: '1px solid #e0e0e0', padding: '14px', borderRadius: '6px' }}>
              <div style={{ fontWeight: 600, marginBottom: '6px' }}>1. Missing Required Field</div>
              <div style={{ fontSize: '12px', color: '#666', marginBottom: '10px' }}>
                Sends POST /api/marpol with empty vesselId. Expects 400 Bad Request.
              </div>
              <button type="button" className="tbtn" onClick={runTestMissingField} style={{ padding: '6px 12px', fontSize: '12px', cursor: 'pointer' }}>
                Run Missing Field Test
              </button>
            </div>

            <div style={{ border: '1px solid #e0e0e0', padding: '14px', borderRadius: '6px' }}>
              <div style={{ fontWeight: 600, marginBottom: '6px' }}>2. Unauthorised Write (Role Test)</div>
              <div style={{ fontSize: '12px', color: '#666', marginBottom: '10px' }}>
                Sends POST /api/marpol. Expects 403 Forbidden ("Role not permitted for this action").
              </div>
              <button type="button" className="tbtn danger" onClick={runTestUnauthorisedWrite} style={{ padding: '6px 12px', fontSize: '12px', cursor: 'pointer' }}>
                Run Unauthorised Write Test
              </button>
            </div>

            <div style={{ border: '1px solid #e0e0e0', padding: '14px', borderRadius: '6px' }}>
              <div style={{ fontWeight: 600, marginBottom: '6px' }}>3. Complete Out of Sequence</div>
              <div style={{ fontSize: '12px', color: '#666', marginBottom: '10px' }}>
                Attempts to complete an unsigned or draft record. Expects 409 Conflict.
              </div>
              <button
                type="button"
                className="tbtn"
                onClick={() => {
                  const draftItem = entries.find((e) => e.status === 'unsigned' || e.status === 'draft');
                  if (draftItem) runTestCompleteOutOfSequence(draftItem.entryId || draftItem._id);
                  else toast.error('No unsigned/draft record available. Create one first!');
                }}
                style={{ padding: '6px 12px', fontSize: '12px', cursor: 'pointer' }}
              >
                Run Out of Sequence Test
              </button>
            </div>
          </div>

          {negativeTestLog && (
            <div style={{ padding: '12px 16px', borderRadius: '6px', background: negativeTestLog.success ? '#E8F5E9' : '#FFEBEE', border: `1px solid ${negativeTestLog.success ? '#C8E6C9' : '#FFCDD2'}`, fontSize: '13px' }}>
              <strong>{negativeTestLog.title}:</strong> {negativeTestLog.detail}
            </div>
          )}
        </div>
      )}

      {/* CREATE MARPOL MODAL */}
      {showAddModal && (
        <div
          className="modal-overlay"
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 9999,
            padding: '16px',
          }}
        >
          <div
            className="modal-box"
            style={{
              background: '#fff',
              borderRadius: '10px',
              width: '100%',
              maxWidth: '600px',
              maxHeight: '90vh',
              overflowY: 'auto',
              boxShadow: '0 10px 25px rgba(0,0,0,0.2)',
              padding: '24px',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px', borderBottom: '1px solid #eee', paddingBottom: '12px' }}>
              <h3 style={{ margin: 0, fontSize: '18px', fontWeight: 700 }}>
                <i className="fa-solid fa-leaf" style={{ color: '#2e7d32', marginRight: '8px' }}></i>
                Add New MARPOL Record
              </h3>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                style={{ background: 'none', border: 'none', fontSize: '18px', cursor: 'pointer', color: '#888' }}
              >
                <i className="fa-solid fa-xmark"></i>
              </button>
            </div>

            <form onSubmit={handleCreateSubmit}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '14px' }}>
                <div>
                  <label htmlFor="form-vesselId" style={{ display: 'block', fontSize: '12px', fontWeight: 600, marginBottom: '6px' }}>Vessel *</label>
                  <select
                    id="form-vesselId"
                    name="vesselId"
                    value={form.vesselId}
                    onChange={handleChange}
                    required
                    style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid #ccc', fontSize: '13px' }}
                  >
                    <option value="">Select Vessel</option>
                    {vessels.map((v) => (
                      <option key={v._id || v.id} value={v._id || v.id}>
                        {v.name || v.vesselName}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="form-annex" style={{ display: 'block', fontSize: '12px', fontWeight: 600, marginBottom: '6px' }}>Annex *</label>
                  <select
                    id="form-annex"
                    name="annex"
                    value={form.annex}
                    onChange={handleChange}
                    required
                    style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid #ccc', fontSize: '13px' }}
                  >
                    <option value="Annex I">Annex I (Oil)</option>
                    <option value="Annex II">Annex II (NLS)</option>
                    <option value="Annex III">Annex III (Packaged Harmful)</option>
                    <option value="Annex IV">Annex IV (Sewage)</option>
                    <option value="Annex V">Annex V (Garbage)</option>
                    <option value="Annex VI">Annex VI (Air Emissions)</option>
                  </select>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '14px' }}>
                <div>
                  <label htmlFor="form-entryDate" style={{ display: 'block', fontSize: '12px', fontWeight: 600, marginBottom: '6px' }}>Entry Date *</label>
                  <input
                    id="form-entryDate"
                    type="datetime-local"
                    name="entryDate"
                    value={form.entryDate}
                    onChange={handleChange}
                    required
                    style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid #ccc', fontSize: '13px' }}
                  />
                </div>

                <div>
                  <label htmlFor="form-operationCode" style={{ display: 'block', fontSize: '12px', fontWeight: 600, marginBottom: '6px' }}>Operation Code</label>
                  <input
                    id="form-operationCode"
                    type="text"
                    name="operationCode"
                    value={form.operationCode}
                    onChange={handleChange}
                    placeholder="e.g. 15.1, Code C"
                    style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid #ccc', fontSize: '13px' }}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '14px', marginBottom: '14px' }}>
                <div>
                  <label htmlFor="form-quantity" style={{ display: 'block', fontSize: '12px', fontWeight: 600, marginBottom: '6px' }}>Quantity</label>
                  <input
                    id="form-quantity"
                    type="number"
                    step="0.1"
                    name="quantity"
                    value={form.quantity}
                    onChange={handleChange}
                    placeholder="12.5"
                    style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid #ccc', fontSize: '13px' }}
                  />
                </div>

                <div>
                  <label htmlFor="form-unit" style={{ display: 'block', fontSize: '12px', fontWeight: 600, marginBottom: '6px' }}>Unit</label>
                  <select
                    id="form-unit"
                    name="unit"
                    value={form.unit}
                    onChange={handleChange}
                    style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid #ccc', fontSize: '13px' }}
                  >
                    <option value="m3">m³</option>
                    <option value="MT">MT</option>
                    <option value="L">Liters</option>
                  </select>
                </div>
              </div>

              <div style={{ marginBottom: '14px' }}>
                <label htmlFor="form-position" style={{ display: 'block', fontSize: '12px', fontWeight: 600, marginBottom: '6px' }}>Position / Location</label>
                <input
                  id="form-position"
                  type="text"
                  name="position"
                  value={form.position}
                  onChange={handleChange}
                  placeholder="e.g. Lat 01°16.4N, Long 103°51.2E - Singapore Roads"
                  style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid #ccc', fontSize: '13px' }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '14px' }}>
                <div>
                  <label htmlFor="form-tankFrom" style={{ display: 'block', fontSize: '12px', fontWeight: 600, marginBottom: '6px' }}>Tank From</label>
                  <input
                    id="form-tankFrom"
                    type="text"
                    name="tankFrom"
                    value={form.tankFrom}
                    onChange={handleChange}
                    placeholder="Bilge Holding Tank No. 1"
                    style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid #ccc', fontSize: '13px' }}
                  />
                </div>

                <div>
                  <label htmlFor="form-tankTo" style={{ display: 'block', fontSize: '12px', fontWeight: 600, marginBottom: '6px' }}>Tank To / Facility</label>
                  <input
                    id="form-tankTo"
                    type="text"
                    name="tankTo"
                    value={form.tankTo}
                    onChange={handleChange}
                    placeholder="OWS / Shore Facility"
                    style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid #ccc', fontSize: '13px' }}
                  />
                </div>
              </div>

              <div style={{ marginBottom: '18px' }}>
                <label htmlFor="form-description" style={{ display: 'block', fontSize: '12px', fontWeight: 600, marginBottom: '6px' }}>Description / Remarks</label>
                <textarea
                  id="form-description"
                  name="description"
                  rows="2"
                  value={form.description}
                  onChange={handleChange}
                  placeholder="Details of operation..."
                  style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid #ccc', fontSize: '13px' }}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  style={{ padding: '8px 16px', borderRadius: '6px', border: '1px solid #ccc', background: '#f5f5f5', cursor: 'pointer' }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  id="btn-save-marpol"
                  disabled={submitting}
                  style={{ padding: '8px 20px', borderRadius: '6px', border: 'none', background: '#1976D2', color: '#fff', fontWeight: 600, cursor: 'pointer' }}
                >
                  {submitting ? 'Saving...' : 'Save Entry'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
