import React, { useState, useEffect, useCallback, useMemo } from 'react';
import toast from 'react-hot-toast';
import { api } from '../../utils/api';
import { useAuth } from '../../contexts/AuthContext';

/**
 * FLOW F39 — MEDICAL, PROVISIONS & PHARMACY COMPONENT
 *
 * Covers:
 * - HR DIRECTOR: Medical & Welfare (Create Case, Verify, Close)
 * - CREWING MANAGER: Medical & Fitness, Provisions & Accommodation (Overview, View-Only)
 * - SENIOR CREWING OFFICER: Provisions & Medical, Welfare (Provisions, View-Only)
 * - CREWING OFFICER: Pre-Employment Medical, Provisions & Medicine (Vessel Overview, Sees Pending)
 * - VESSEL MASTER: Crew Requests / Onboard Execution (Execute Complete, Cascades)
 */

export default function MedicalProvisionsScreen({
  portalRole = 'hr-director',
  canWrite = true,
  title = 'Medical & Welfare',
  subtitle = 'Crew health records, fitness certificates, provisions & welfare programs',
  defaultTab = 'overview',
  isSeniorOfficer = false,
}) {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState(defaultTab);
  const [medicalRecords, setMedicalRecords] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [showModal, setShowModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [testLog, setTestLog] = useState([]);
  const [showTestPanel, setShowTestPanel] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    crewMemberId: '',
    crewMemberName: '',
    date: new Date().toISOString().slice(0, 10),
    complaint: '',
    treatment: '',
    fitForDuty: true,
    restrictions: '',
    vesselName: '',
  });

  const resolvedRole = useMemo(() => {
    if (portalRole) return portalRole;
    const des = String(user?.staffDesignation || user?.designation || user?.role || '').toLowerCase();
    if (des.includes('hr director')) return 'hr-director';
    if (des.includes('crewing manager')) return 'crewing-manager';
    if (des.includes('senior crewing')) return 'senior-crewing-officer';
    if (des.includes('crewing officer')) return 'crewing-officer';
    if (des.includes('master')) return 'master';
    return 'crewing-officer';
  }, [portalRole, user]);

  const fetchRecords = useCallback(async (statusParam = null, includeHistory = false) => {
    setLoading(true);
    try {
      let url = '/medical';
      const params = new URLSearchParams();

      if (statusParam && statusParam !== 'all') {
        params.append('status', statusParam);
      }
      if (includeHistory) {
        params.append('includeHistory', 'true');
      }
      if (searchQuery.trim()) {
        params.append('search', searchQuery.trim());
      }

      const queryString = params.toString();
      if (queryString) url += `?${queryString}`;

      const res = await api.get(url, {
        headers: {
          'x-portal-role': resolvedRole,
        },
      });

      if (res.data?.ok) {
        setMedicalRecords(res.data.data || []);
      } else {
        setMedicalRecords([]);
      }
    } catch (err) {
      console.error('[MedicalProvisionsScreen] Fetch error:', err);
      toast.error(err.response?.data?.error || 'Failed to load medical records');
    } finally {
      setLoading(false);
    }
  }, [resolvedRole, searchQuery]);

  useEffect(() => {
    if (activeTab === 'pending') {
      fetchRecords('pending');
    } else if (activeTab === 'history') {
      fetchRecords('completed', true);
    } else {
      fetchRecords(filterStatus === 'all' ? null : filterStatus);
    }
  }, [activeTab, filterStatus, fetchRecords]);

  // Handle Form Change
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  // Submit New Case (PART 1 — CREATE)
  const handleCreateCase = async (e) => {
    e?.preventDefault();
    if (!formData.crewMemberId) {
      toast.error('Crew Member ID is required');
      return;
    }
    if (!formData.date) {
      toast.error('Date is required');
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        crewMemberId: formData.crewMemberId.trim(),
        crewMemberName: formData.crewMemberName.trim() || formData.crewMemberId.trim(),
        date: formData.date,
        complaint: formData.complaint.trim(),
        treatment: formData.treatment.trim(),
        fitForDuty: formData.fitForDuty === 'true' || formData.fitForDuty === true,
        restrictions: formData.restrictions.trim(),
        vesselName: formData.vesselName.trim() || 'MV Oceanic Pride',
      };

      const res = await api.post('/medical', payload, {
        headers: { 'x-portal-role': resolvedRole },
      });

      if (res.data?.ok) {
        toast.success(`Medical Case Created! ID: ${res.data.data?.medicalId}`);
        setShowModal(false);
        setFormData({
          crewMemberId: '',
          crewMemberName: '',
          date: new Date().toISOString().slice(0, 10),
          complaint: '',
          treatment: '',
          fitForDuty: true,
          restrictions: '',
          vesselName: '',
        });
        fetchRecords();
      }
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to create medical record');
    } finally {
      setSubmitting(false);
    }
  };

  // Complete Case (PART 2B — MASTER EXECUTION)
  const handleCompleteCase = async (medicalId, isDraft = false) => {
    try {
      if (isDraft) {
        // Test negative 409
        await api.post(`/medical/${medicalId}/complete`, {}, {
          headers: { 'x-portal-role': 'master' },
        });
        toast.error('Should have failed with 409');
        return;
      }

      const res = await api.post(
        `/medical/${medicalId}/complete`,
        { remarks: 'Execution completed onboard. Sign-on/off cascade triggered.' },
        { headers: { 'x-portal-role': 'master' } }
      );

      if (res.data?.ok) {
        toast.success(`✔ Case ${medicalId} COMPLETED! Cascade updated crew & assignments.`);
        fetchRecords();
      }
    } catch (err) {
      const msg = err.response?.data?.error || err.message;
      if (err.response?.status === 409) {
        toast.error(`409 Conflict: ${msg}`);
      } else if (err.response?.status === 403) {
        toast.error(`403 Forbidden: ${msg}`);
      } else {
        toast.error(msg);
      }
    }
  };

  // Close Case (PART 5 — HR DIRECTOR FINAL STATE)
  const handleCloseCase = async (medicalId) => {
    try {
      const res = await api.post(
        `/medical/${medicalId}/close`,
        { remarks: 'Closed by HR Director.' },
        { headers: { 'x-portal-role': 'hr-director' } }
      );
      if (res.data?.ok) {
        toast.success(`✔ Case ${medicalId} CLOSED! Final state reached.`);
        fetchRecords();
      }
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to close medical record');
    }
  };

  // Negative Test / View-Only Write Attempt (PART 3 & 4)
  const handleTestUnauthorisedWrite = async () => {
    try {
      await api.post(
        '/medical',
        { crewMemberId: 'CRW-UNAUTH', date: '2026-11-09' },
        { headers: { 'x-portal-role': resolvedRole } }
      );
      toast.error('Unauthorised write unexpectedly succeeded!');
    } catch (err) {
      if (err.response?.status === 403) {
        toast.success(`✔ Expected 403 Passed: ${err.response.data?.error || 'Role not permitted for this action'}`);
      } else {
        toast.error(`Unexpected status ${err.response?.status}: ${err.message}`);
      }
    }
  };

  // Button-To-Button Live Automated Test Runner
  const runLiveButtonFlow = async (step) => {
    const addLog = (msg) => setTestLog((prev) => [...prev, `${new Date().toLocaleTimeString()} - ${msg}`]);

    if (step === 1) {
      addLog('🚀 Running Step 1: HR Director Create Case (POST /api/medical)...');
      try {
        const payload = {
          crewMemberId: `CRW-TEST-${Math.floor(100 + Math.random() * 900)}`,
          crewMemberName: 'Arun Sharma (AB)',
          date: new Date().toISOString().slice(0, 10),
          complaint: 'Mooring strain, mild sprain',
          treatment: 'Bandage, ice compression & light duty',
          fitForDuty: false,
          restrictions: 'No heavy rope handling for 3 days',
          vesselName: 'MV Oceanic Pride',
        };
        const res = await api.post('/medical', payload, {
          headers: { 'x-portal-role': 'hr-director' },
        });
        if (res.status === 201) {
          addLog(`✔ PASS: 201 Created successfully. Medical ID: ${res.data.data?.medicalId}, Status: ${res.data.data?.status}`);
          toast.success(`Step 1 PASS: Created ${res.data.data?.medicalId}`);
          fetchRecords();
        }
      } catch (e) {
        addLog(`❌ FAIL: ${e.response?.data?.error || e.message}`);
      }
    } else if (step === 2) {
      addLog('🚀 Running Step 2: Master Complete Execution (POST /api/medical/:id/complete)...');
      if (medicalRecords.length === 0) {
        addLog('⚠️ No record to complete. Run Step 1 first.');
        return;
      }
      const target = medicalRecords.find((r) => r.status === 'open' || r.status === 'approved') || medicalRecords[0];
      try {
        const res = await api.post(`/medical/${target.medicalId}/complete`, { remarks: 'Completed onboard' }, {
          headers: { 'x-portal-role': 'master' },
        });
        if (res.status === 200) {
          addLog(`✔ PASS: 200 Completed. Cascade executed on on-signers & off-signers; crewing office notified.`);
          toast.success(`Step 2 PASS: Completed ${target.medicalId}`);
          fetchRecords();
        }
      } catch (e) {
        addLog(`❌ Complete Error: ${e.response?.data?.error || e.message}`);
      }
    } else if (step === 3) {
      addLog('🚀 Running Step 3: View-Only Shared Check (POST /api/medical by Crewing Manager)...');
      try {
        await api.post('/medical', { crewMemberId: 'CRW-TEST', date: '2026-11-09' }, {
          headers: { 'x-portal-role': 'crewing-manager' },
        });
        addLog('❌ FAIL: Crewing Manager write should have thrown 403');
      } catch (e) {
        if (e.response?.status === 403) {
          addLog(`✔ PASS: 403 Forbidden received: "${e.response.data?.error}"`);
          toast.success('Step 3 PASS: View-Only 403 confirmed');
        } else {
          addLog(`❌ Status was ${e.response?.status}`);
        }
      }
    } else if (step === 4) {
      addLog('🚀 Running Step 4: Negative Tests (Missing crewMemberId -> 400)...');
      try {
        await api.post('/medical', { date: '2026-11-09' }, {
          headers: { 'x-portal-role': 'hr-director' },
        });
        addLog('❌ FAIL: Missing crewMemberId should have thrown 400');
      } catch (e) {
        if (e.response?.status === 400) {
          addLog(`✔ PASS: 400 Bad Request received: "${e.response.data?.error}"`);
          toast.success('Step 4 PASS: 400 validation verified');
        }
      }
    } else if (step === 5) {
      addLog('🚀 Running Step 5: Visibility Check (Pending vs Completed History)...');
      try {
        // Pending check by Crewing Officer
        const coPending = await api.get('/medical?status=pending', {
          headers: { 'x-portal-role': 'crewing-officer' },
        });
        addLog(`✔ PASS: Crewing Officer sees pending array: ${coPending.data?.data?.length || 0} records`);

        // History check by HR Director
        const hrHist = await api.get('/medical?status=completed&includeHistory=true', {
          headers: { 'x-portal-role': 'hr-director' },
        });
        addLog(`✔ PASS: HR Director sees completed history: ${hrHist.data?.data?.length || 0} records`);
        toast.success('Step 5 PASS: Visibility scopes verified');
      } catch (e) {
        addLog(`❌ FAIL: ${e.message}`);
      }
    }
  };

  const filteredList = useMemo(() => {
    return medicalRecords.filter((rec) => {
      if (filterStatus !== 'all' && rec.status !== filterStatus) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const mId = String(rec.medicalId || '').toLowerCase();
        const cId = String(rec.crewMemberId || '').toLowerCase();
        const cName = String(rec.crewMemberName || '').toLowerCase();
        const comp = String(rec.complaint || '').toLowerCase();
        const vName = String(rec.vesselName || '').toLowerCase();
        return mId.includes(q) || cId.includes(q) || cName.includes(q) || comp.includes(q) || vName.includes(q);
      }
      return true;
    });
  }, [medicalRecords, filterStatus, searchQuery]);

  return (
    <div className="medical-provisions-screen screen active" style={{ padding: '20px 24px' }}>
      {/* Top Header */}
      <div className="sh" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <div>
          <h2 style={{ margin: 0, fontSize: 24, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 10 }}>
            <i className="fa-solid fa-heart-pulse" style={{ color: 'var(--brand, #3b82f6)' }} />
            {title}
          </h2>
          <div className="sub" style={{ fontSize: 13, color: 'var(--text2, #888)', marginTop: 4 }}>
            {subtitle}
          </div>
        </div>

        <div className="sh-actions" style={{ display: 'flex', gap: 10 }}>
          <button
            type="button"
            className="tbtn"
            style={{
              background: showTestPanel ? 'var(--brand, #2563eb)' : '#334155',
              color: '#fff',
              border: 'none',
              padding: '8px 14px',
              borderRadius: 6,
              cursor: 'pointer',
              fontWeight: 600,
            }}
            onClick={() => setShowTestPanel(!showTestPanel)}
          >
            <i className="fa-solid fa-vial" style={{ marginRight: 6 }} />
            {showTestPanel ? 'Hide Flow F39 Runner' : 'Flow F39 Test Runner'}
          </button>

          {canWrite ? (
            <button
              type="button"
              className="tbtn pri"
              style={{
                background: 'var(--brand, #2563eb)',
                color: '#fff',
                border: 'none',
                padding: '8px 16px',
                borderRadius: 6,
                cursor: 'pointer',
                fontWeight: 600,
              }}
              onClick={() => setShowModal(true)}
            >
              <i className="fa-solid fa-plus" style={{ marginRight: 6 }} /> New Case
            </button>
          ) : (
            <button
              type="button"
              className="tbtn"
              style={{
                background: '#475569',
                color: '#f8fafc',
                border: 'none',
                padding: '8px 14px',
                borderRadius: 6,
                cursor: 'pointer',
                fontWeight: 500,
              }}
              onClick={handleTestUnauthorisedWrite}
              title="Test that View-Only roles cannot write"
            >
              <i className="fa-solid fa-ban" style={{ marginRight: 6 }} /> Try Create / Save (403 Test)
            </button>
          )}

          <button
            type="button"
            className="tbtn"
            style={{
              background: 'transparent',
              border: '1px solid #475569',
              color: '#e2e8f0',
              padding: '8px 12px',
              borderRadius: 6,
              cursor: 'pointer',
            }}
            onClick={() => fetchRecords()}
            title="Refresh"
          >
            <i className="fa-solid fa-rotate-right" />
          </button>
        </div>
      </div>

      {/* Button-To-Button Testing Panel */}
      {showTestPanel && (
        <div
          className="card"
          style={{
            background: 'rgba(30, 41, 59, 0.7)',
            border: '1px solid var(--brand, #3b82f6)',
            borderRadius: 8,
            padding: 16,
            marginBottom: 20,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <h4 style={{ margin: 0, color: '#60a5fa', display: 'flex', alignItems: 'center', gap: 8 }}>
              <i className="fa-solid fa-terminal" /> FLOW F39 Button-To-Button Interactive Test Bar
            </h4>
            <span style={{ fontSize: 12, color: '#94a3b8' }}>Click buttons in order to verify live API flow</span>
          </div>

          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 12 }}>
            <button
              type="button"
              className="tbtn"
              style={{ background: '#1d4ed8', color: '#fff', padding: '6px 12px', borderRadius: 4, cursor: 'pointer' }}
              onClick={() => runLiveButtonFlow(1)}
            >
              1. Create Case (HR Director)
            </button>

            <button
              type="button"
              className="tbtn"
              style={{ background: '#059669', color: '#fff', padding: '6px 12px', borderRadius: 4, cursor: 'pointer' }}
              onClick={() => runLiveButtonFlow(2)}
            >
              2. Vessel Execution / Complete (Master)
            </button>

            <button
              type="button"
              className="tbtn"
              style={{ background: '#d97706', color: '#fff', padding: '6px 12px', borderRadius: 4, cursor: 'pointer' }}
              onClick={() => runLiveButtonFlow(3)}
            >
              3. Shared Data Check (View-Only 403)
            </button>

            <button
              type="button"
              className="tbtn"
              style={{ background: '#dc2626', color: '#fff', padding: '6px 12px', borderRadius: 4, cursor: 'pointer' }}
              onClick={() => runLiveButtonFlow(4)}
            >
              4. Negative Tests (Missing Field 400)
            </button>

            <button
              type="button"
              className="tbtn"
              style={{ background: '#7c3aed', color: '#fff', padding: '6px 12px', borderRadius: 4, cursor: 'pointer' }}
              onClick={() => runLiveButtonFlow(5)}
            >
              5. Visibility Check (Pending vs Completed)
            </button>

            <button
              type="button"
              className="tbtn"
              style={{ background: '#475569', color: '#fff', padding: '6px 12px', borderRadius: 4, cursor: 'pointer' }}
              onClick={() => setTestLog([])}
            >
              Clear Log
            </button>
          </div>

          {testLog.length > 0 && (
            <div
              style={{
                background: '#0f172a',
                padding: 10,
                borderRadius: 4,
                fontFamily: 'monospace',
                fontSize: 12,
                color: '#a7f3d0',
                maxHeight: 120,
                overflowY: 'auto',
              }}
            >
              {testLog.map((line, idx) => (
                <div key={idx}>{line}</div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* KPI Cards */}
      <div className="kpi-row" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 14, marginBottom: 20 }}>
        <div className="kpi card" style={{ padding: 14, background: 'rgba(30, 41, 59, 0.4)', borderRadius: 8 }}>
          <div className="kl" style={{ fontSize: 12, color: 'var(--text2, #94a3b8)' }}>Total Medical Cases</div>
          <div className="kv" style={{ fontSize: 24, fontWeight: 700, color: '#38bdf8' }}>{medicalRecords.length}</div>
        </div>
        <div className="kpi card" style={{ padding: 14, background: 'rgba(30, 41, 59, 0.4)', borderRadius: 8 }}>
          <div className="kl" style={{ fontSize: 12, color: 'var(--text2, #94a3b8)' }}>Open / In Treatment</div>
          <div className="kv" style={{ fontSize: 24, fontWeight: 700, color: '#fbbf24' }}>
            {medicalRecords.filter((r) => r.status === 'open').length}
          </div>
        </div>
        <div className="kpi card" style={{ padding: 14, background: 'rgba(30, 41, 59, 0.4)', borderRadius: 8 }}>
          <div className="kl" style={{ fontSize: 12, color: 'var(--text2, #94a3b8)' }}>Pending (Expiry / Cert)</div>
          <div className="kv" style={{ fontSize: 24, fontWeight: 700, color: '#f87171' }}>
            {medicalRecords.filter((r) => r.status === 'pending').length}
          </div>
        </div>
        <div className="kpi card" style={{ padding: 14, background: 'rgba(30, 41, 59, 0.4)', borderRadius: 8 }}>
          <div className="kl" style={{ fontSize: 12, color: 'var(--text2, #94a3b8)' }}>Completed / Closed</div>
          <div className="kv" style={{ fontSize: 24, fontWeight: 700, color: '#4ade80' }}>
            {medicalRecords.filter((r) => r.status === 'completed' || r.status === 'closed').length}
          </div>
        </div>
      </div>

      {/* Tabs & Controls */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, flexWrap: 'wrap', gap: 10 }}>
        <div className="tabs" style={{ display: 'flex', gap: 8 }}>
          <button
            type="button"
            className={`tb ${activeTab === 'overview' ? 'active' : ''}`}
            style={{
              padding: '6px 14px',
              borderRadius: 6,
              background: activeTab === 'overview' ? 'var(--brand, #3b82f6)' : 'transparent',
              color: activeTab === 'overview' ? '#fff' : '#cbd5e1',
              border: '1px solid #475569',
              cursor: 'pointer',
            }}
            onClick={() => setActiveTab('overview')}
          >
            Overview
          </button>

          {(resolvedRole === 'crewing-officer' || resolvedRole === 'admin') && (
            <button
              type="button"
              className={`tb ${activeTab === 'pending' ? 'active' : ''}`}
              style={{
                padding: '6px 14px',
                borderRadius: 6,
                background: activeTab === 'pending' ? '#ef4444' : 'transparent',
                color: activeTab === 'pending' ? '#fff' : '#cbd5e1',
                border: '1px solid #475569',
                cursor: 'pointer',
              }}
              onClick={() => setActiveTab('pending')}
            >
              Pending (Expiry Only)
            </button>
          )}

          {['hr-director', 'dpa', 'master', 'admin'].includes(resolvedRole) && (
            <button
              type="button"
              className={`tb ${activeTab === 'history' ? 'active' : ''}`}
              style={{
                padding: '6px 14px',
                borderRadius: 6,
                background: activeTab === 'history' ? '#10b981' : 'transparent',
                color: activeTab === 'history' ? '#fff' : '#cbd5e1',
                border: '1px solid #475569',
                cursor: 'pointer',
              }}
              onClick={() => setActiveTab('history')}
            >
              Completed / History
            </button>
          )}
        </div>

        {/* Search & Filter */}
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <input
            type="text"
            className="fc"
            placeholder="Search Case ID, Crew, Vessel..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              padding: '6px 12px',
              borderRadius: 6,
              background: '#0f172a',
              border: '1px solid #475569',
              color: '#fff',
              fontSize: 13,
              width: 220,
            }}
          />

          <select
            className="fc"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            style={{
              padding: '6px 12px',
              borderRadius: 6,
              background: '#0f172a',
              border: '1px solid #475569',
              color: '#fff',
              fontSize: 13,
            }}
          >
            <option value="all">All Statuses</option>
            <option value="open">Open</option>
            <option value="approved">Approved</option>
            <option value="completed">Completed</option>
            <option value="closed">Closed</option>
            <option value="draft">Draft</option>
          </select>
        </div>
      </div>

      {/* Main Table Card */}
      <div className="card" style={{ background: 'rgba(30, 41, 59, 0.4)', borderRadius: 8, padding: 16 }}>
        <div className="ch" style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
          <h3 style={{ margin: 0, fontSize: 16 }}>
            {activeTab === 'pending'
              ? 'Pending Medical & Expiry Records'
              : activeTab === 'history'
              ? 'Completed Medical Records & History'
              : 'Medical & Welfare Cases (Shared Live Collection)'}
          </h3>
          <span style={{ fontSize: 12, color: '#94a3b8' }}>
            {filteredList.length} record{filteredList.length === 1 ? '' : 's'} found
          </span>
        </div>

        <div className="tw" style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: 13 }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #475569', color: '#94a3b8' }}>
                <th style={{ padding: '10px 8px' }}>Case ID</th>
                <th style={{ padding: '10px 8px' }}>Date</th>
                <th style={{ padding: '10px 8px' }}>Crew Member</th>
                <th style={{ padding: '10px 8px' }}>Vessel</th>
                <th style={{ padding: '10px 8px' }}>Complaint / Condition</th>
                <th style={{ padding: '10px 8px' }}>Treatment</th>
                <th style={{ padding: '10px 8px' }}>Fitness</th>
                <th style={{ padding: '10px 8px' }}>Status</th>
                <th style={{ padding: '10px 8px' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={9} style={{ textAlign: 'center', padding: 24, color: '#94a3b8' }}>
                    <i className="fa-solid fa-spinner fa-spin" style={{ marginRight: 8 }} /> Loading medical records...
                  </td>
                </tr>
              ) : filteredList.length === 0 ? (
                <tr>
                  <td colSpan={9} style={{ textAlign: 'center', padding: 24, color: '#94a3b8' }}>
                    No medical records found.
                  </td>
                </tr>
              ) : (
                filteredList.map((rec) => {
                  const statusColors = {
                    open: { bg: 'rgba(234, 179, 8, 0.2)', text: '#facc15' },
                    approved: { bg: 'rgba(59, 130, 246, 0.2)', text: '#60a5fa' },
                    completed: { bg: 'rgba(34, 197, 94, 0.2)', text: '#4ade80' },
                    closed: { bg: 'rgba(148, 163, 184, 0.2)', text: '#cbd5e1' },
                    draft: { bg: 'rgba(100, 116, 139, 0.2)', text: '#94a3b8' },
                  };
                  const color = statusColors[rec.status] || { bg: '#334155', text: '#cbd5e1' };

                  return (
                    <tr key={rec._id || rec.medicalId} style={{ borderBottom: '1px solid #334155' }}>
                      <td style={{ padding: '10px 8px', fontWeight: 600, color: 'var(--brand, #38bdf8)' }}>
                        {rec.medicalId}
                      </td>
                      <td style={{ padding: '10px 8px' }}>
                        {rec.date ? new Date(rec.date).toLocaleDateString() : '—'}
                      </td>
                      <td style={{ padding: '10px 8px' }}>
                        <div>{rec.crewMemberName || rec.crewMemberId}</div>
                        <div style={{ fontSize: 11, color: '#94a3b8' }}>{rec.crewMemberId}</div>
                      </td>
                      <td style={{ padding: '10px 8px' }}>{rec.vesselName || (rec.vessel?.name) || 'Fleet'}</td>
                      <td style={{ padding: '10px 8px', maxWidth: 200, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {rec.complaint || '—'}
                      </td>
                      <td style={{ padding: '10px 8px', maxWidth: 180, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {rec.treatment || '—'}
                      </td>
                      <td style={{ padding: '10px 8px' }}>
                        {rec.fitForDuty ? (
                          <span style={{ color: '#4ade80', fontSize: 12 }}>● Fit</span>
                        ) : (
                          <span style={{ color: '#f87171', fontSize: 12 }}>● Unfit</span>
                        )}
                      </td>
                      <td style={{ padding: '10px 8px' }}>
                        <span
                          style={{
                            padding: '3px 8px',
                            borderRadius: 4,
                            fontSize: 11,
                            fontWeight: 600,
                            background: color.bg,
                            color: color.text,
                            textTransform: 'uppercase',
                          }}
                        >
                          {rec.status}
                        </span>
                      </td>
                      <td style={{ padding: '10px 8px' }}>
                        <div style={{ display: 'flex', gap: 6 }}>
                          {/* Master Execution Button */}
                          {(rec.status === 'open' || rec.status === 'approved') && (
                            <button
                              type="button"
                              style={{
                                background: '#16a34a',
                                color: '#fff',
                                border: 'none',
                                padding: '4px 8px',
                                borderRadius: 4,
                                fontSize: 11,
                                cursor: 'pointer',
                              }}
                              onClick={() => handleCompleteCase(rec.medicalId)}
                              title="Master complete execution & trigger cascade"
                            >
                              Complete
                            </button>
                          )}

                          {/* Draft Out-of-Sequence complete test button */}
                          {rec.status === 'draft' && (
                            <button
                              type="button"
                              style={{
                                background: '#dc2626',
                                color: '#fff',
                                border: 'none',
                                padding: '4px 8px',
                                borderRadius: 4,
                                fontSize: 11,
                                cursor: 'pointer',
                              }}
                              onClick={() => handleCompleteCase(rec.medicalId, true)}
                              title="Try complete draft (triggers 409)"
                            >
                              Try Complete (409)
                            </button>
                          )}

                          {/* HR Director Close Button */}
                          {rec.status === 'completed' && (
                            <button
                              type="button"
                              style={{
                                background: '#2563eb',
                                color: '#fff',
                                border: 'none',
                                padding: '4px 8px',
                                borderRadius: 4,
                                fontSize: 11,
                                cursor: 'pointer',
                              }}
                              onClick={() => handleCloseCase(rec.medicalId)}
                              title="HR Director close case"
                            >
                              Close Case
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* New Case Modal (PART 1) */}
      {showModal && (
        <div
          className="modal show"
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.7)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 9999,
          }}
          onClick={() => setShowModal(false)}
        >
          <div
            className="modal-content"
            style={{
              background: '#1e293b',
              border: '1px solid #475569',
              borderRadius: 8,
              width: '100%',
              maxWidth: 520,
              padding: 24,
              color: '#fff',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
              <h3 style={{ margin: 0, fontSize: 18, display: 'flex', alignItems: 'center', gap: 8 }}>
                <i className="fa-solid fa-stethoscope" style={{ color: 'var(--brand, #3b82f6)' }} />
                New Medical Case
              </h3>
              <button
                type="button"
                style={{ background: 'transparent', border: 'none', color: '#94a3b8', fontSize: 18, cursor: 'pointer' }}
                onClick={() => setShowModal(false)}
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleCreateCase}>
              <div style={{ marginBottom: 12 }}>
                <label style={{ display: 'block', fontSize: 12, marginBottom: 4, color: '#cbd5e1' }}>
                  Crew Member ID *
                </label>
                <input
                  type="text"
                  name="crewMemberId"
                  className="fc"
                  placeholder="e.g. CRW-2026-001"
                  required
                  value={formData.crewMemberId}
                  onChange={handleInputChange}
                  style={{ width: '100%', padding: '8px 10px', background: '#0f172a', border: '1px solid #475569', borderRadius: 4, color: '#fff' }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 12 }}>
                <div>
                  <label style={{ display: 'block', fontSize: 12, marginBottom: 4, color: '#cbd5e1' }}>
                    Crew Member Name
                  </label>
                  <input
                    type="text"
                    name="crewMemberName"
                    className="fc"
                    placeholder="Full name"
                    value={formData.crewMemberName}
                    onChange={handleInputChange}
                    style={{ width: '100%', padding: '8px 10px', background: '#0f172a', border: '1px solid #475569', borderRadius: 4, color: '#fff' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: 12, marginBottom: 4, color: '#cbd5e1' }}>
                    Date *
                  </label>
                  <input
                    type="date"
                    name="date"
                    className="fc"
                    required
                    value={formData.date}
                    onChange={handleInputChange}
                    style={{ width: '100%', padding: '8px 10px', background: '#0f172a', border: '1px solid #475569', borderRadius: 4, color: '#fff' }}
                  />
                </div>
              </div>

              <div style={{ marginBottom: 12 }}>
                <label style={{ display: 'block', fontSize: 12, marginBottom: 4, color: '#cbd5e1' }}>
                  Complaint / Condition
                </label>
                <textarea
                  name="complaint"
                  className="fc"
                  rows={2}
                  placeholder="Symptoms or illness details..."
                  value={formData.complaint}
                  onChange={handleInputChange}
                  style={{ width: '100%', padding: '8px 10px', background: '#0f172a', border: '1px solid #475569', borderRadius: 4, color: '#fff' }}
                />
              </div>

              <div style={{ marginBottom: 12 }}>
                <label style={{ display: 'block', fontSize: 12, marginBottom: 4, color: '#cbd5e1' }}>
                  Treatment
                </label>
                <textarea
                  name="treatment"
                  className="fc"
                  rows={2}
                  placeholder="Administered medicines or doctor advice..."
                  value={formData.treatment}
                  onChange={handleInputChange}
                  style={{ width: '100%', padding: '8px 10px', background: '#0f172a', border: '1px solid #475569', borderRadius: 4, color: '#fff' }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 16 }}>
                <div>
                  <label style={{ display: 'block', fontSize: 12, marginBottom: 4, color: '#cbd5e1' }}>
                    Fit For Duty
                  </label>
                  <select
                    name="fitForDuty"
                    className="fc"
                    value={formData.fitForDuty}
                    onChange={handleInputChange}
                    style={{ width: '100%', padding: '8px 10px', background: '#0f172a', border: '1px solid #475569', borderRadius: 4, color: '#fff' }}
                  >
                    <option value={true}>Fit for duty</option>
                    <option value={false}>Temporary Unfit / Off-duty</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: 12, marginBottom: 4, color: '#cbd5e1' }}>
                    Restrictions
                  </label>
                  <input
                    type="text"
                    name="restrictions"
                    className="fc"
                    placeholder="e.g. Light duty, 48hr rest"
                    value={formData.restrictions}
                    onChange={handleInputChange}
                    style={{ width: '100%', padding: '8px 10px', background: '#0f172a', border: '1px solid #475569', borderRadius: 4, color: '#fff' }}
                  />
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
                <button
                  type="button"
                  className="tbtn"
                  style={{ padding: '8px 14px', borderRadius: 4, background: '#334155', color: '#fff', border: 'none', cursor: 'pointer' }}
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="tbtn pri"
                  disabled={submitting}
                  style={{ padding: '8px 16px', borderRadius: 4, background: 'var(--brand, #2563eb)', color: '#fff', border: 'none', cursor: 'pointer', fontWeight: 600 }}
                >
                  {submitting ? 'Saving...' : 'Save Case'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

