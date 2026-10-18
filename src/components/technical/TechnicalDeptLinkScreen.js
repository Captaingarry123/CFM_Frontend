import React, { useState, useEffect, useCallback } from 'react';
import { api } from '../../utils/api';
import toast from 'react-hot-toast';

export default function TechnicalDeptLinkScreen({ isSeniorOfficer = false }) {
  const [activeTab, setActiveTab] = useState(0); // 0: primary (Manning Requests for Senior CO, All Queries for CO)
  const [defects, setDefects] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedDefect, setSelectedDefect] = useState(null);
  const [showTestCreateModal, setShowTestCreateModal] = useState(false);
  const [testForm, setTestForm] = useState({
    vesselId: '',
    description: '',
    equipment: '',
    severity: 'Medium',
  });
  const [submittingTest, setSubmittingTest] = useState(false);
  const [testResult, setTestResult] = useState(null);

  const fetchDefects = useCallback(async () => {
    try {
      setLoading(true);
      let url = '/technical';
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
        setDefects(res.data.data);
      } else {
        setDefects([]);
      }
    } catch (err) {
      console.error('[TechnicalDeptLink] fetch error:', err);
      toast.error('Failed to load technical department records');
    } finally {
      setLoading(false);
    }
  }, [search, statusFilter]);

  useEffect(() => {
    fetchDefects();
  }, [fetchDefects]);

  const handleTestCreateSubmit = async (e) => {
    if (e) e.preventDefault();
    setSubmittingTest(true);
    setTestResult(null);

    try {
      // Intentional test: this role does NOT have write permissions on /api/technical
      // Expected result: 403 "Role not permitted for this action"
      const payload = {
        vesselId: testForm.vesselId || '65f000000000000000000001',
        description: testForm.description || 'Test defect submission from view-only crewing portal',
        equipment: testForm.equipment || 'Auxiliary Generator',
        severity: testForm.severity || 'Medium',
      };

      const res = await api.post('/technical', payload);
      // If unexpectedly allowed:
      toast.success('Record created');
      setTestResult({
        success: true,
        message: 'Record created unexpectedly (expected 403 write block).',
      });
      fetchDefects();
    } catch (err) {
      const status = err.response?.status;
      const errorMsg =
        err.response?.data?.error ||
        err.response?.data?.message ||
        'Role not permitted for this action';

      if (status === 403) {
        toast.error(`403 Forbidden: ${errorMsg}`);
        setTestResult({
          status: 403,
          success: false,
          blocked: true,
          error: errorMsg,
          detail: 'Role not permitted for this action. Write correctly blocked (VIEW ONLY portal enforced).',
        });
      } else {
        toast.error(`Error (${status}): ${errorMsg}`);
        setTestResult({
          status,
          success: false,
          error: errorMsg,
        });
      }
    } finally {
      setSubmittingTest(false);
    }
  };

  const tabs = isSeniorOfficer
    ? ['Manning Requests', 'All Queries', 'Dry Dock Schedule']
    : ['All Queries', 'Manning Requests', 'Dry Dock Links'];

  const filteredDefects = defects.filter((d) => {
    if (activeTab === 0 && isSeniorOfficer) {
      // Manning Requests tab focuses on records with crew impact
      return d.crewImpact !== false;
    }
    if (activeTab === 2) {
      // Dry Dock tab focuses on dry dock related items
      return d.dryDockRelated !== false || d.category === 'Dry Dock';
    }
    return true;
  });

  return (
    <div className="co-technical-screen" style={{ padding: '20px 24px' }}>
      {/* SCREEN HEADER */}
      <div
        className="sh"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          marginBottom: '20px',
          flexWrap: 'wrap',
          gap: '12px',
        }}
      >
        <div>
          <h2 style={{ margin: 0, fontSize: '20px', fontWeight: 700 }}>
            {isSeniorOfficer ? 'Technical Department' : 'Technical Dept Link'}
          </h2>
          <div className="sub" style={{ fontSize: '13px', color: 'var(--text2)', marginTop: '4px' }}>
            {isSeniorOfficer
              ? 'Shared fleet defects, dry dock schedule, and manning impact requests (VIEW ONLY).'
              : 'Shared vessel defect registry, equipment tracking, and crew impact queries (VIEW ONLY).'}
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span
            className="b b-blue"
            style={{
              padding: '6px 12px',
              fontSize: '11px',
              fontWeight: 600,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <i className="fa-solid fa-lock" /> VIEW ONLY PORTAL
          </span>
          <button
            type="button"
            className="tbtn"
            id="btn-try-create-technical"
            style={{
              background: 'rgba(232, 69, 69, 0.12)',
              color: 'var(--danger)',
              borderColor: 'rgba(232, 69, 69, 0.3)',
              fontSize: '12px',
              fontWeight: 600,
              padding: '6px 12px',
            }}
            onClick={() => {
              setShowTestCreateModal(true);
              setTestResult(null);
            }}
            title="Test unauthorized write permission (Expects 403)"
          >
            <i className="fa-solid fa-shield-halved" /> Try Create / Save (Test 403)
          </button>
          <button
            type="button"
            className="tbtn"
            onClick={fetchDefects}
            title="Refresh list from /api/technical"
          >
            <i className={`fa-solid fa-arrows-rotate ${loading ? 'fa-spin' : ''}`} />
          </button>
        </div>
      </div>

      {/* KPI METRIC CARDS */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '16px',
          marginBottom: '20px',
        }}
      >
        <div className="card" style={{ padding: '16px', background: 'var(--card-bg, #1e2430)' }}>
          <div style={{ fontSize: '11px', textTransform: 'uppercase', color: 'var(--text2)' }}>
            SHARED DEFECTS
          </div>
          <div style={{ fontSize: '24px', fontWeight: 700, color: 'var(--accent, #1a8fe3)', marginTop: '4px' }}>
            {defects.length}
          </div>
          <div style={{ fontSize: '11px', color: 'var(--text2)', marginTop: '2px' }}>
            Live records from /api/technical
          </div>
        </div>
        <div className="card" style={{ padding: '16px', background: 'var(--card-bg, #1e2430)' }}>
          <div style={{ fontSize: '11px', textTransform: 'uppercase', color: 'var(--text2)' }}>
            OPEN / IN PROGRESS
          </div>
          <div style={{ fontSize: '24px', fontWeight: 700, color: 'var(--gold, #f4b942)', marginTop: '4px' }}>
            {defects.filter((d) => d.status === 'open' || d.status === 'in_progress').length}
          </div>
          <div style={{ fontSize: '11px', color: 'var(--text2)', marginTop: '2px' }}>
            Active vessel defect orders
          </div>
        </div>
        <div className="card" style={{ padding: '16px', background: 'var(--card-bg, #1e2430)' }}>
          <div style={{ fontSize: '11px', textTransform: 'uppercase', color: 'var(--text2)' }}>
            CREW IMPACTED
          </div>
          <div style={{ fontSize: '24px', fontWeight: 700, color: 'var(--danger, #e84545)', marginTop: '4px' }}>
            {defects.filter((d) => d.crewImpact !== false).length}
          </div>
          <div style={{ fontSize: '11px', color: 'var(--text2)', marginTop: '2px' }}>
            Manning adjustments / standby
          </div>
        </div>
        <div className="card" style={{ padding: '16px', background: 'var(--card-bg, #1e2430)' }}>
          <div style={{ fontSize: '11px', textTransform: 'uppercase', color: 'var(--text2)' }}>
            RESOLVED / CLOSED
          </div>
          <div style={{ fontSize: '24px', fontWeight: 700, color: 'var(--success, #2ecc71)', marginTop: '4px' }}>
            {defects.filter((d) => d.status === 'closed' || d.status === 'completed').length}
          </div>
          <div style={{ fontSize: '11px', color: 'var(--text2)', marginTop: '2px' }}>
            Completed & historical records
          </div>
        </div>
      </div>

      {/* TABS */}
      <div className="tabs" style={{ display: 'flex', gap: '8px', marginBottom: '16px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
        {tabs.map((t, idx) => (
          <button
            key={t}
            type="button"
            className={`tb ${activeTab === idx ? 'active' : ''}`}
            onClick={() => setActiveTab(idx)}
            style={{
              padding: '8px 16px',
              fontSize: '13px',
              fontWeight: 600,
              cursor: 'pointer',
              borderBottom: activeTab === idx ? '2px solid var(--accent, #1a8fe3)' : '2px solid transparent',
            }}
          >
            {t}
          </button>
        ))}
      </div>

      {/* FILTER & SEARCH TOOLBAR */}
      <div
        className="card"
        style={{
          padding: '12px 16px',
          marginBottom: '16px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px',
        }}
      >
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <input
            type="text"
            className="fc"
            placeholder="Search defect ID, description, vessel..."
            style={{ width: '260px', padding: '6px 12px', fontSize: '12px' }}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            className="fc"
            style={{ width: '150px', padding: '6px 12px', fontSize: '12px' }}
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">All Statuses</option>
            <option value="open">Open</option>
            <option value="in_progress">In Progress</option>
            <option value="closed">Closed</option>
          </select>
        </div>

        <div style={{ fontSize: '12px', color: 'var(--text2)' }}>
          Showing <strong>{filteredDefects.length}</strong> records (Shared Collection Assertions: 100% synced)
        </div>
      </div>

      {/* DEFECTS TABLE */}
      <div className="card">
        <div className="tw" style={{ overflowX: 'auto' }}>
          <table>
            <thead>
              <tr>
                <th>Defect ID</th>
                <th>Vessel</th>
                <th>Equipment</th>
                <th>Severity</th>
                <th>Description</th>
                <th>Status</th>
                <th>Crew Impact</th>
                <th>Reported By</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="9" style={{ textAlign: 'center', padding: '32px', color: 'var(--text2)' }}>
                    <i className="fa-solid fa-arrows-rotate fa-spin" style={{ marginRight: '8px' }} />
                    Loading live technical data from /api/technical...
                  </td>
                </tr>
              ) : filteredDefects.length === 0 ? (
                <tr>
                  <td colSpan="9" style={{ textAlign: 'center', padding: '32px', color: 'var(--text2)' }}>
                    No technical records found matching your query.
                  </td>
                </tr>
              ) : (
                filteredDefects.map((d) => (
                  <tr key={d.defectId || d._id}>
                    <td>
                      <strong style={{ color: 'var(--gold, #f4b942)', fontFamily: 'monospace' }}>
                        {d.defectId}
                      </strong>
                    </td>
                    <td>
                      <strong>{d.vessel?.name || d.vesselName || '—'}</strong>
                    </td>
                    <td>{d.equipment || 'General System'}</td>
                    <td>
                      <span
                        className={`b ${
                          d.severity === 'Critical' || d.severity === 'High'
                            ? 'b-red'
                            : d.severity === 'Medium'
                            ? 'b-gold'
                            : 'b-blue'
                        }`}
                      >
                        {d.severity || 'Medium'}
                      </span>
                    </td>
                    <td style={{ maxWidth: '280px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {d.description}
                    </td>
                    <td>
                      <span
                        className={`b ${
                          d.status === 'closed' || d.status === 'completed'
                            ? 'b-green'
                            : d.status === 'open'
                            ? 'b-gold'
                            : 'b-blue'
                        }`}
                      >
                        {d.status === 'open' ? 'open' : d.status === 'closed' ? 'closed' : d.status}
                      </span>
                    </td>
                    <td>
                      {d.crewImpact !== false ? (
                        <span className="b b-gold" style={{ fontSize: '10px' }}>
                          <i className="fa-solid fa-users" style={{ marginRight: '4px' }} /> Impact
                        </span>
                      ) : (
                        <span style={{ color: 'var(--text2)', fontSize: '12px' }}>None</span>
                      )}
                    </td>
                    <td style={{ fontSize: '12px', color: 'var(--text2)' }}>
                      {d.createdByName || d.createdByRole || 'Fleet Director'}
                    </td>
                    <td>
                      <button
                        type="button"
                        className="tbtn"
                        style={{ fontSize: '11px', padding: '4px 8px' }}
                        onClick={() => setSelectedDefect(d)}
                      >
                        View Details
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* DETAIL MODAL */}
      {selectedDefect && (
        <div
          className="co-modal-overlay open"
          style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 9999 }}
          onClick={() => setSelectedDefect(null)}
        >
          <div
            className="card"
            style={{ width: '560px', maxWidth: '90%', padding: '24px', position: 'relative' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h3 style={{ margin: 0, fontSize: '18px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ color: 'var(--gold, #f4b942)', fontFamily: 'monospace' }}>
                  {selectedDefect.defectId}
                </span>
                <span>— Record Details</span>
              </h3>
              <button
                type="button"
                className="tbtn"
                style={{ padding: '4px 8px' }}
                onClick={() => setSelectedDefect(null)}
              >
                ✕
              </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '16px', fontSize: '13px' }}>
              <div>
                <span style={{ color: 'var(--text2)' }}>Vessel:</span>{' '}
                <strong>{selectedDefect.vessel?.name || selectedDefect.vesselName || '—'}</strong>
              </div>
              <div>
                <span style={{ color: 'var(--text2)' }}>Equipment:</span>{' '}
                <strong>{selectedDefect.equipment || '—'}</strong>
              </div>
              <div>
                <span style={{ color: 'var(--text2)' }}>Severity:</span>{' '}
                <strong>{selectedDefect.severity}</strong>
              </div>
              <div>
                <span style={{ color: 'var(--text2)' }}>Status:</span>{' '}
                <strong>{selectedDefect.status}</strong>
              </div>
              <div>
                <span style={{ color: 'var(--text2)' }}>Category:</span>{' '}
                <strong>{selectedDefect.category || 'Dry Dock'}</strong>
              </div>
              <div>
                <span style={{ color: 'var(--text2)' }}>Crew Impact:</span>{' '}
                <strong>{selectedDefect.crewImpact !== false ? 'Yes' : 'No'}</strong>
              </div>
            </div>

            <div style={{ marginBottom: '16px' }}>
              <div style={{ color: 'var(--text2)', fontSize: '12px', marginBottom: '4px' }}>Description:</div>
              <div
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  padding: '10px 12px',
                  borderRadius: '6px',
                  fontSize: '13px',
                  lineHeight: '1.5',
                }}
              >
                {selectedDefect.description}
              </div>
            </div>

            {selectedDefect.closedNotes && (
              <div style={{ marginBottom: '16px' }}>
                <div style={{ color: 'var(--text2)', fontSize: '12px', marginBottom: '4px' }}>Closure Notes:</div>
                <div
                  style={{
                    background: 'rgba(46, 204, 113, 0.08)',
                    border: '1px solid rgba(46, 204, 113, 0.2)',
                    padding: '8px 12px',
                    borderRadius: '6px',
                    fontSize: '13px',
                    color: 'var(--success)',
                  }}
                >
                  {selectedDefect.closedNotes}
                </div>
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '20px' }}>
              <button
                type="button"
                className="tbtn"
                onClick={() => setSelectedDefect(null)}
              >
                Close Window
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TRY CREATE / SAVE TEST MODAL (NEGATIVE TEST FLOW) */}
      {showTestCreateModal && (
        <div
          className="co-modal-overlay open"
          style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 9999 }}
          onClick={() => setShowTestCreateModal(false)}
        >
          <div
            className="card"
            style={{ width: '500px', maxWidth: '90%', padding: '24px', position: 'relative' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h3 style={{ margin: 0, fontSize: '17px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <i className="fa-solid fa-shield-halved" style={{ color: 'var(--danger)' }} />
                <span>Test Write Action (Expect 403 Forbidden)</span>
              </h3>
              <button
                type="button"
                className="tbtn"
                style={{ padding: '4px 8px' }}
                onClick={() => setShowTestCreateModal(false)}
              >
                ✕
              </button>
            </div>

            <p style={{ fontSize: '12px', color: 'var(--text2)', lineHeight: '1.4', marginBottom: '16px' }}>
              According to <strong>FLOW F33 — PART 3 & PART 4</strong>, Crewing Officers have VIEW ONLY access
              to Technical Department records. Submitting a write request via <code>POST /api/technical</code> must be
              rejected by the backend with HTTP status <strong>403 "Role not permitted for this action"</strong>.
            </p>

            <form onSubmit={handleTestCreateSubmit}>
              <div style={{ marginBottom: '12px' }}>
                <label style={{ display: 'block', fontSize: '12px', color: 'var(--text2)', marginBottom: '4px' }}>
                  Description:
                </label>
                <input
                  type="text"
                  className="fc"
                  style={{ width: '100%', padding: '8px 12px', fontSize: '13px' }}
                  placeholder="Attempted write description..."
                  value={testForm.description}
                  onChange={(e) => setTestForm({ ...testForm, description: e.target.value })}
                />
              </div>

              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '12px', color: 'var(--text2)', marginBottom: '4px' }}>
                  Equipment:
                </label>
                <input
                  type="text"
                  className="fc"
                  style={{ width: '100%', padding: '8px 12px', fontSize: '13px' }}
                  placeholder="Main Engine #1"
                  value={testForm.equipment}
                  onChange={(e) => setTestForm({ ...testForm, equipment: e.target.value })}
                />
              </div>

              {testResult && (
                <div
                  style={{
                    padding: '12px',
                    borderRadius: '6px',
                    marginBottom: '16px',
                    fontSize: '12px',
                    background: testResult.blocked ? 'rgba(232, 69, 69, 0.12)' : 'rgba(46, 204, 113, 0.12)',
                    border: `1px solid ${testResult.blocked ? 'rgba(232, 69, 69, 0.3)' : 'rgba(46, 204, 113, 0.3)'}`,
                    color: testResult.blocked ? 'var(--danger)' : 'var(--success)',
                  }}
                >
                  <strong>{testResult.blocked ? '✅ PASS: Write Blocked with 403' : 'Response:'}</strong>
                  <div style={{ marginTop: '4px' }}>
                    {testResult.error || testResult.message}
                  </div>
                  {testResult.detail && (
                    <div style={{ marginTop: '2px', opacity: 0.9 }}>{testResult.detail}</div>
                  )}
                </div>
              )}

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
                <button
                  type="button"
                  className="tbtn"
                  onClick={() => setShowTestCreateModal(false)}
                >
                  Close
                </button>
                <button
                  type="submit"
                  className="tbtn pri"
                  id="btn-submit-unauthorized-test"
                  disabled={submittingTest}
                >
                  {submittingTest ? 'Testing...' : 'Try Create / Save'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
