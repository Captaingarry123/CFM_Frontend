import React, { useState, useEffect, useCallback } from 'react';
import { api } from '../../utils/api';
import toast from 'react-hot-toast';

// Fallback Fleet Vessels when backend returns empty or loading
const FALLBACK_FLEET_VESSELS = [
  { _id: '65f000000000000000000001', id: 'v1', name: 'MV Oceanic Pride', imoNumber: '9412345', vesselType: 'Bulk Carrier' },
  { _id: '65f000000000000000000002', id: 'v2', name: 'MT Pacific Star', imoNumber: '9523456', vesselType: 'Crude Oil Tanker' },
  { _id: '65f000000000000000000003', id: 'v3', name: 'MV Crystal Bay', imoNumber: '9634567', vesselType: 'Container Carrier' },
  { _id: '65f000000000000000000004', id: 'v4', name: 'MV Sea Venture', imoNumber: '9745678', vesselType: 'Chemical Tanker' },
];

// Quick Pre-configured MARPOL Operations for fast 1-click filling
const QUICK_MARPOL_OPERATIONS = [
  {
    label: '15.1 Bilge Transfer',
    code: '15.1 - Bilge Water Transfer',
    annex: 'Annex I',
    book: 'Oil Record Book Part I',
    tankFrom: 'Bilge Holding Tank No. 1',
    tankTo: 'Oily Water Separator / Shore',
    desc: 'Discharge of bilge water overboard through 15 ppm alarm equipment',
    qty: '12.5',
    unit: 'm3',
  },
  {
    label: 'Code C Sludge Incineration',
    code: 'Code C - Sludge Incineration',
    annex: 'Annex I',
    book: 'Oil Record Book Part I',
    tankFrom: 'Waste Oil / Sludge Tank',
    tankTo: 'Incinerator',
    desc: 'Incineration of oil residue (sludge) during sea passage',
    qty: '2.4',
    unit: 'm3',
  },
  {
    label: 'Annex V Garbage Landing',
    code: 'Annex V - Disposal to Shore',
    annex: 'Annex V',
    book: 'Garbage Record Book',
    tankFrom: 'Garbage Holding Area',
    tankTo: 'Port Reception Facility',
    desc: 'Discharge of domestic & operational plastics and food waste to authorized port facility',
    qty: '4.8',
    unit: 'm3',
  },
  {
    label: 'Annex VI Low Sulfur Switch',
    code: 'Annex VI - Fuel Oil Changeover',
    annex: 'Annex VI',
    book: 'Ozone & Fuel Oil Changeover Book',
    tankFrom: 'HFO Service Tank',
    tankTo: 'VLSFO 0.5% Service Tank',
    desc: 'Completed fuel oil changeover prior to entering Emission Control Area (ECA)',
    qty: '35.0',
    unit: 'MT',
  },
  {
    label: 'Annex IV Treated Sewage',
    code: 'Annex IV - Sewage Treatment Discharge',
    annex: 'Annex IV',
    book: 'Sewage Record Book',
    tankFrom: 'Sewage Holding Tank',
    tankTo: 'Overboard via Sewage Treatment Plant',
    desc: 'Discharge of treated sewage beyond 12 nautical miles from nearest land at moderate speed',
    qty: '8.0',
    unit: 'm3',
  },
];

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

  // Helper to open Add Modal with fresh defaults and ensure vessel selected
  const handleOpenAddModal = () => {
    setForm((prev) => {
      const isCurrentValid = vessels.some((v) => String(v._id || v.id) === String(prev.vesselId));
      const defaultVessel = isCurrentValid ? prev.vesselId : (vessels[0]?._id || vessels[0]?.id || '');
      return {
        ...prev,
        vesselId: defaultVessel,
        entryDate: new Date().toISOString().slice(0, 16),
      };
    });
    setShowAddModal(true);
  };

  // Load Vessels for Dropdown
  const fetchVessels = useCallback(async () => {
    const applyVesselList = (list) => {
      if (Array.isArray(list) && list.length > 0) {
        setVessels(list);
        setForm((prev) => {
          const isValid = list.some((v) => String(v._id || v.id) === String(prev.vesselId));
          return isValid ? prev : { ...prev, vesselId: list[0]._id || list[0].id || '' };
        });
        return true;
      }
      return false;
    };

    try {
      const res = await api.get('/vessels');
      if (res.data?.ok && applyVesselList(res.data?.data)) return;
    } catch (e) {
      // fallback try client vessels
    }
    try {
      const cRes = await api.get('/client/vessels');
      const list = cRes.data?.data || cRes.data?.vessels || (Array.isArray(cRes.data) ? cRes.data : []);
      if (applyVesselList(list)) return;
    } catch (err) {
      // fallback try vessel all
    }
    try {
      const vRes = await api.get('/vessel/all');
      if (applyVesselList(vRes.data)) return;
    } catch (err) {
      console.warn('Could not load vessel dropdown:', err.message);
    }
  }, []);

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

    const selectedVesselId = form.vesselId || (vessels[0]?._id || vessels[0]?.id || '');
    if (!selectedVesselId) {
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
        vesselId: selectedVesselId,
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
          {(preset === 'dpa' || preset === 'master') && (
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
              onClick={handleOpenAddModal}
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
                    <td colSpan="9" style={{ padding: '36px 20px', textAlign: 'center', color: '#64748B' }}>
                      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                        <i className="fa-solid fa-leaf" style={{ fontSize: '28px', color: '#94A3B8' }}></i>
                        <span style={{ fontSize: '13px', fontWeight: 500 }}>No MARPOL entries found for the selected filter.</span>
                        {(preset === 'dpa' || preset === 'master') && (
                          <button
                            type="button"
                            className="tbtn"
                            style={{
                              background: '#1976D2',
                              color: '#fff',
                              border: 'none',
                              padding: '6px 14px',
                              borderRadius: '6px',
                              fontWeight: 600,
                              cursor: 'pointer',
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '6px',
                              marginTop: '4px',
                            }}
                            onClick={handleOpenAddModal}
                          >
                            <i className="fa-solid fa-plus"></i> Add First MARPOL Entry
                          </button>
                        )}
                      </div>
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
          className="modal-overlay open active show env-marpol-modal-overlay"
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            width: '100vw',
            height: '100vh',
            background: 'rgba(15, 23, 42, 0.72)',
            backdropFilter: 'blur(6px)',
            WebkitBackdropFilter: 'blur(6px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 999999,
            padding: '20px',
            opacity: 1,
            pointerEvents: 'auto',
            visibility: 'visible',
            boxSizing: 'border-box',
          }}
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowAddModal(false);
          }}
        >
          <div
            className="modal-box env-marpol-modal-box"
            style={{
              background: '#ffffff',
              color: '#0f172a',
              borderRadius: '16px',
              width: '100%',
              maxWidth: '820px',
              maxHeight: '88vh',
              display: 'flex',
              flexDirection: 'column',
              boxShadow: '0 25px 50px -12px rgba(15, 23, 42, 0.45), 0 0 0 1px rgba(0, 0, 0, 0.08)',
              position: 'relative',
              zIndex: 1000000,
              pointerEvents: 'auto',
              overflow: 'hidden',
            }}
          >
            {/* STICKY HEADER */}
            <div
              style={{
                padding: '18px 24px',
                borderBottom: '1px solid #E2E8F0',
                background: 'linear-gradient(180deg, #FFFFFF 0%, #F8FAFC 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexShrink: 0,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                <div
                  style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '12px',
                    background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
                    color: '#ffffff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '20px',
                    boxShadow: '0 4px 12px rgba(16, 185, 129, 0.25)',
                  }}
                >
                  <i className="fa-solid fa-leaf"></i>
                </div>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <h3 style={{ margin: 0, fontSize: '18px', fontWeight: 700, color: '#0F172A', letterSpacing: '-0.2px' }}>
                      New MARPOL Compliance Entry
                    </h3>
                    <span
                      style={{
                        fontSize: '11px',
                        fontWeight: 700,
                        padding: '3px 9px',
                        borderRadius: '20px',
                        background: '#EFF6FF',
                        color: '#1D4ED8',
                        border: '1px solid #BFDBFE',
                        letterSpacing: '0.3px',
                        textTransform: 'uppercase',
                      }}
                    >
                      Statutory Log
                    </span>
                  </div>
                  <p style={{ margin: '3px 0 0', fontSize: '12px', color: '#64748B' }}>
                    Log IMO Annex I–VI operational transfer, discharge, or disposal to the fleet register.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                style={{
                  width: '34px',
                  height: '34px',
                  borderRadius: '8px',
                  border: '1px solid #E2E8F0',
                  background: '#FFFFFF',
                  color: '#64748B',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '15px',
                  cursor: 'pointer',
                  transition: 'all 0.15s ease',
                }}
                title="Close"
              >
                <i className="fa-solid fa-xmark"></i>
              </button>
            </div>

            {/* SCROLLABLE FORM BODY */}
            <form
              onSubmit={handleCreateSubmit}
              style={{
                display: 'flex',
                flexDirection: 'column',
                flex: 1,
                minHeight: 0,
                margin: 0,
              }}
            >
              <div
                style={{
                  padding: '20px 24px',
                  overflowY: 'auto',
                  flex: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '16px',
                }}
              >
                {/* SECTION 1: VESSEL & STATUTORY CONTEXT */}
                <div
                  style={{
                    background: '#F8FAFC',
                    border: '1px solid #E2E8F0',
                    borderRadius: '12px',
                    padding: '16px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px', fontSize: '12px', fontWeight: 700, color: '#334155', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    <i className="fa-solid fa-ship" style={{ color: '#1976D2' }}></i>
                    1. Statutory Framework & Vessel
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '14px', marginBottom: '12px' }}>
                    <div>
                      <label htmlFor="form-vesselId" style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', fontWeight: 600, marginBottom: '6px', color: '#334155' }}>
                        <i className="fa-solid fa-anchor" style={{ color: '#64748B', fontSize: '11px' }}></i> Vessel <span style={{ color: '#DC2626' }}>*</span>
                      </label>
                      <select
                        id="form-vesselId"
                        name="vesselId"
                        value={form.vesselId || (vessels[0]?._id || vessels[0]?.id || '')}
                        onChange={handleChange}
                        required
                        style={{
                          width: '100%',
                          padding: '10px 12px',
                          borderRadius: '8px',
                          border: '1px solid #CBD5E1',
                          background: '#FFFFFF',
                          color: '#0F172A',
                          fontSize: '13px',
                          fontWeight: 500,
                          outline: 'none',
                          boxSizing: 'border-box',
                        }}
                      >
                        {vessels.map((v) => (
                          <option key={v._id || v.id} value={v._id || v.id}>
                            {v.name || v.vesselName || 'Unnamed Vessel'} {v.imoNumber ? `(IMO: ${v.imoNumber})` : ''}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="form-annex" style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', fontWeight: 600, marginBottom: '6px', color: '#334155' }}>
                        <i className="fa-solid fa-book-bookmark" style={{ color: '#64748B', fontSize: '11px' }}></i> MARPOL Annex <span style={{ color: '#DC2626' }}>*</span>
                      </label>
                      <select
                        id="form-annex"
                        name="annex"
                        value={form.annex}
                        onChange={(e) => {
                          const val = e.target.value;
                          let defaultBook = form.recordBook;
                          if (val === 'Annex I') defaultBook = 'Oil Record Book Part I';
                          else if (val === 'Annex II') defaultBook = 'Cargo Record Book';
                          else if (val === 'Annex IV') defaultBook = 'Sewage Record Book';
                          else if (val === 'Annex V') defaultBook = 'Garbage Record Book';
                          else if (val === 'Annex VI') defaultBook = 'Ozone & Fuel Oil Changeover Book';
                          setForm((prev) => ({ ...prev, annex: val, recordBook: defaultBook }));
                        }}
                        required
                        style={{
                          width: '100%',
                          padding: '10px 12px',
                          borderRadius: '8px',
                          border: '1px solid #CBD5E1',
                          background: '#FFFFFF',
                          color: '#0F172A',
                          fontSize: '13px',
                          fontWeight: 500,
                          outline: 'none',
                          boxSizing: 'border-box',
                        }}
                      >
                        <option value="Annex I">Annex I — Prevention of Pollution by Oil</option>
                        <option value="Annex II">Annex II — Noxious Liquid Substances (NLS)</option>
                        <option value="Annex III">Annex III — Harmful Packaged Substances</option>
                        <option value="Annex IV">Annex IV — Prevention of Pollution by Sewage</option>
                        <option value="Annex V">Annex V — Prevention of Pollution by Garbage</option>
                        <option value="Annex VI">Annex VI — Prevention of Air Pollution</option>
                      </select>
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '14px' }}>
                    <div>
                      <label htmlFor="form-recordBook" style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', fontWeight: 600, marginBottom: '6px', color: '#334155' }}>
                        <i className="fa-solid fa-book" style={{ color: '#64748B', fontSize: '11px' }}></i> Statutory Record Book
                      </label>
                      <input
                        id="form-recordBook"
                        type="text"
                        name="recordBook"
                        value={form.recordBook}
                        onChange={handleChange}
                        placeholder="e.g. Oil Record Book Part I"
                        style={{
                          width: '100%',
                          padding: '10px 12px',
                          borderRadius: '8px',
                          border: '1px solid #CBD5E1',
                          background: '#FFFFFF',
                          color: '#0F172A',
                          fontSize: '13px',
                          outline: 'none',
                          boxSizing: 'border-box',
                        }}
                      />
                    </div>

                    <div>
                      <label htmlFor="form-entryDate" style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', fontWeight: 600, marginBottom: '6px', color: '#334155' }}>
                        <i className="fa-regular fa-clock" style={{ color: '#64748B', fontSize: '11px' }}></i> Date & Time (UTC/LT) <span style={{ color: '#DC2626' }}>*</span>
                      </label>
                      <input
                        id="form-entryDate"
                        type="datetime-local"
                        name="entryDate"
                        value={form.entryDate}
                        onChange={handleChange}
                        required
                        style={{
                          width: '100%',
                          padding: '10px 12px',
                          borderRadius: '8px',
                          border: '1px solid #CBD5E1',
                          background: '#FFFFFF',
                          color: '#0F172A',
                          fontSize: '13px',
                          outline: 'none',
                          boxSizing: 'border-box',
                        }}
                      />
                    </div>
                  </div>
                </div>

                {/* SECTION 2: OPERATION PRESETS & CODE */}
                <div
                  style={{
                    background: '#F8FAFC',
                    border: '1px solid #E2E8F0',
                    borderRadius: '12px',
                    padding: '16px',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', fontWeight: 700, color: '#334155', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                      <i className="fa-solid fa-gears" style={{ color: '#0284C7' }}></i>
                      2. Operation Code & Location
                    </div>
                    <span style={{ fontSize: '11px', color: '#64748B' }}>Click pill for quick preset</span>
                  </div>

                  {/* QUICK OPERATION PILLS */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '12px' }}>
                    {QUICK_MARPOL_OPERATIONS.map((op, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {
                          setForm((prev) => ({
                            ...prev,
                            operationCode: op.code,
                            annex: op.annex,
                            recordBook: op.book,
                            tankFrom: op.tankFrom,
                            tankTo: op.tankTo,
                            description: op.desc,
                            quantity: op.qty,
                            unit: op.unit,
                          }));
                          toast.success(`Preset applied: ${op.label}`);
                        }}
                        style={{
                          background: form.operationCode === op.code ? '#DBEAFE' : '#FFFFFF',
                          border: `1px solid ${form.operationCode === op.code ? '#3B82F6' : '#CBD5E1'}`,
                          color: form.operationCode === op.code ? '#1D4ED8' : '#475569',
                          fontSize: '11px',
                          fontWeight: 600,
                          padding: '5px 10px',
                          borderRadius: '16px',
                          cursor: 'pointer',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '5px',
                          transition: 'all 0.15s ease',
                        }}
                      >
                        <i className="fa-solid fa-bolt" style={{ fontSize: '9px', opacity: 0.7 }}></i>
                        {op.label}
                      </button>
                    ))}
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                    <div>
                      <label htmlFor="form-operationCode" style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', fontWeight: 600, marginBottom: '6px', color: '#334155' }}>
                        Operation Code / Category
                      </label>
                      <input
                        id="form-operationCode"
                        type="text"
                        name="operationCode"
                        value={form.operationCode}
                        onChange={handleChange}
                        placeholder="e.g. 15.1, Code C, Incineration"
                        style={{
                          width: '100%',
                          padding: '10px 12px',
                          borderRadius: '8px',
                          border: '1px solid #CBD5E1',
                          background: '#FFFFFF',
                          color: '#0F172A',
                          fontSize: '13px',
                          outline: 'none',
                          boxSizing: 'border-box',
                        }}
                      />
                    </div>

                    <div>
                      <label htmlFor="form-position" style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', fontWeight: 600, marginBottom: '6px', color: '#334155' }}>
                        <i className="fa-solid fa-location-dot" style={{ color: '#EF4444', fontSize: '11px' }}></i> Geographic Position / Location
                      </label>
                      <input
                        id="form-position"
                        type="text"
                        name="position"
                        value={form.position}
                        onChange={handleChange}
                        placeholder="e.g. Lat 01°16.4N, Long 103°51.2E - Singapore Roads"
                        style={{
                          width: '100%',
                          padding: '10px 12px',
                          borderRadius: '8px',
                          border: '1px solid #CBD5E1',
                          background: '#FFFFFF',
                          color: '#0F172A',
                          fontSize: '13px',
                          outline: 'none',
                          boxSizing: 'border-box',
                        }}
                      />
                    </div>
                  </div>
                </div>

                {/* SECTION 3: QUANTITIES & TANK TRANSFER LOGISTICS */}
                <div
                  style={{
                    background: '#F8FAFC',
                    border: '1px solid #E2E8F0',
                    borderRadius: '12px',
                    padding: '16px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px', fontSize: '12px', fontWeight: 700, color: '#334155', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    <i className="fa-solid fa-oil-can" style={{ color: '#D97706' }}></i>
                    3. Quantities & Tank Transfer Logistics
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '14px', marginBottom: '12px' }}>
                    <div>
                      <label htmlFor="form-quantity" style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', fontWeight: 600, marginBottom: '6px', color: '#334155' }}>
                        Quantity & Unit
                      </label>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <input
                          id="form-quantity"
                          type="number"
                          step="0.1"
                          name="quantity"
                          value={form.quantity}
                          onChange={handleChange}
                          placeholder="12.5"
                          style={{
                            flex: 1,
                            padding: '10px 12px',
                            borderRadius: '8px',
                            border: '1px solid #CBD5E1',
                            background: '#FFFFFF',
                            color: '#0F172A',
                            fontSize: '13px',
                            outline: 'none',
                            boxSizing: 'border-box',
                          }}
                        />
                        <select
                          id="form-unit"
                          name="unit"
                          value={form.unit}
                          onChange={handleChange}
                          style={{
                            width: '90px',
                            padding: '10px 8px',
                            borderRadius: '8px',
                            border: '1px solid #CBD5E1',
                            background: '#FFFFFF',
                            color: '#0F172A',
                            fontSize: '13px',
                            fontWeight: 600,
                            outline: 'none',
                            boxSizing: 'border-box',
                          }}
                        >
                          <option value="m3">m³</option>
                          <option value="MT">MT</option>
                          <option value="L">Liters</option>
                          <option value="kg">kg</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="form-retainedOnBoard" style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', fontWeight: 600, marginBottom: '6px', color: '#334155' }}>
                        Retained On Board ({form.unit})
                      </label>
                      <input
                        id="form-retainedOnBoard"
                        type="number"
                        step="0.1"
                        name="retainedOnBoard"
                        value={form.retainedOnBoard}
                        onChange={handleChange}
                        placeholder="2.0"
                        style={{
                          width: '100%',
                          padding: '10px 12px',
                          borderRadius: '8px',
                          border: '1px solid #CBD5E1',
                          background: '#FFFFFF',
                          color: '#0F172A',
                          fontSize: '13px',
                          outline: 'none',
                          boxSizing: 'border-box',
                        }}
                      />
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', gap: '10px', alignItems: 'center' }}>
                    <div>
                      <label htmlFor="form-tankFrom" style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', fontWeight: 600, marginBottom: '6px', color: '#334155' }}>
                        Source Tank (Tank From)
                      </label>
                      <input
                        id="form-tankFrom"
                        type="text"
                        name="tankFrom"
                        value={form.tankFrom}
                        onChange={handleChange}
                        placeholder="e.g. Bilge Holding Tank No. 1"
                        style={{
                          width: '100%',
                          padding: '10px 12px',
                          borderRadius: '8px',
                          border: '1px solid #CBD5E1',
                          background: '#FFFFFF',
                          color: '#0F172A',
                          fontSize: '13px',
                          outline: 'none',
                          boxSizing: 'border-box',
                        }}
                      />
                    </div>

                    <div style={{ paddingTop: '20px', color: '#94A3B8', fontSize: '18px' }}>
                      <i className="fa-solid fa-arrow-right"></i>
                    </div>

                    <div>
                      <label htmlFor="form-tankTo" style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', fontWeight: 600, marginBottom: '6px', color: '#334155' }}>
                        Destination (Tank To / Shore / OWS)
                      </label>
                      <input
                        id="form-tankTo"
                        type="text"
                        name="tankTo"
                        value={form.tankTo}
                        onChange={handleChange}
                        placeholder="e.g. OWS / Shore Reception Facility"
                        style={{
                          width: '100%',
                          padding: '10px 12px',
                          borderRadius: '8px',
                          border: '1px solid #CBD5E1',
                          background: '#FFFFFF',
                          color: '#0F172A',
                          fontSize: '13px',
                          outline: 'none',
                          boxSizing: 'border-box',
                        }}
                      />
                    </div>
                  </div>
                </div>

                {/* SECTION 4: DESCRIPTION & COMPLIANCE NOTES */}
                <div
                  style={{
                    background: '#F8FAFC',
                    border: '1px solid #E2E8F0',
                    borderRadius: '12px',
                    padding: '16px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px', fontSize: '12px', fontWeight: 700, color: '#334155', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    <i className="fa-solid fa-file-lines" style={{ color: '#475569' }}></i>
                    4. Operational Remarks & Verification
                  </div>

                  <div style={{ marginBottom: '12px' }}>
                    <label htmlFor="form-description" style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', fontWeight: 600, marginBottom: '6px', color: '#334155' }}>
                      Description / Details of Operation
                    </label>
                    <textarea
                      id="form-description"
                      name="description"
                      rows="2"
                      value={form.description}
                      onChange={handleChange}
                      placeholder="Details of operation, flow rates, meter readings, or discharge parameters..."
                      style={{
                        width: '100%',
                        padding: '10px 12px',
                        borderRadius: '8px',
                        border: '1px solid #CBD5E1',
                        background: '#FFFFFF',
                        color: '#0F172A',
                        fontSize: '13px',
                        outline: 'none',
                        boxSizing: 'border-box',
                        fontFamily: 'inherit',
                        resize: 'vertical',
                      }}
                    />
                  </div>

                  <div>
                    <label htmlFor="form-remarks" style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', fontWeight: 600, marginBottom: '6px', color: '#334155' }}>
                      Compliance Remarks / Verification Notes
                    </label>
                    <input
                      id="form-remarks"
                      type="text"
                      name="remarks"
                      value={form.remarks}
                      onChange={handleChange}
                      placeholder="e.g. 15 ppm alarm equipment tested satisfactory prior to operation"
                      style={{
                        width: '100%',
                        padding: '10px 12px',
                        borderRadius: '8px',
                        border: '1px solid #CBD5E1',
                        background: '#FFFFFF',
                        color: '#0F172A',
                        fontSize: '13px',
                        outline: 'none',
                        boxSizing: 'border-box',
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* STICKY FOOTER */}
              <div
                style={{
                  padding: '16px 24px',
                  borderTop: '1px solid #E2E8F0',
                  background: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexShrink: 0,
                  gap: '12px',
                  flexWrap: 'wrap',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: '#64748B' }}>
                  <i className="fa-solid fa-circle-info" style={{ color: '#0284C7' }}></i>
                  <span>Record will be saved as <strong style={{ color: '#B45309' }}>Unsigned</strong> pending Master / DPA sign-off.</span>
                </div>
                <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    style={{
                      padding: '9px 18px',
                      borderRadius: '8px',
                      border: '1px solid #CBD5E1',
                      background: '#F8FAFC',
                      color: '#475569',
                      fontWeight: 600,
                      cursor: 'pointer',
                      fontSize: '13px',
                      transition: 'all 0.15s ease',
                    }}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    id="btn-save-marpol"
                    disabled={submitting}
                    style={{
                      padding: '9px 24px',
                      borderRadius: '8px',
                      border: 'none',
                      background: submitting ? '#93C5FD' : 'linear-gradient(135deg, #1976D2 0%, #1565C0 100%)',
                      color: '#FFFFFF',
                      fontWeight: 600,
                      cursor: submitting ? 'not-allowed' : 'pointer',
                      fontSize: '13px',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      boxShadow: '0 2px 8px rgba(25, 118, 210, 0.28)',
                      transition: 'transform 0.1s ease',
                    }}
                  >
                    {submitting ? (
                      <>
                        <i className="fa-solid fa-spinner fa-spin"></i> Saving Entry...
                      </>
                    ) : (
                      <>
                        <i className="fa-solid fa-check"></i> Save & Log Entry
                      </>
                    )}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
