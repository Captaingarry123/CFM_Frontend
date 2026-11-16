import React, { useState, useEffect, useCallback } from 'react';
import toast from 'react-hot-toast';
import { listVessels, unwrapVesselsList } from '../../../../services/vesselsApi';

const DEFAULT_INSPECTIONS = [
  {
    inspectionId: 'INS-2026-001',
    type: 'Internal ISM Audit',
    vesselName: 'MV Oceanic Pride',
    date: new Date('2026-06-15T09:00:00Z').toISOString(),
    port: 'Rotterdam',
    inspector: 'Capt. Thomas Miller (DPA)',
    detention: false,
    status: 'open',
    findings: [],
  },
  {
    inspectionId: 'INS-2026-002',
    type: 'PSC Inspection',
    vesselName: 'MT Pacific Star',
    date: new Date('2026-04-18T11:00:00Z').toISOString(),
    port: 'Houston',
    inspector: 'DNV Surveyor',
    detention: false,
    status: 'closed',
    findings: [],
  },
];

export default function DpaAuditsScreen({ openModal }) {
  const [inspections, setInspections] = useState(DEFAULT_INSPECTIONS);
  const [vessels, setVessels] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showPlanModal, setShowPlanModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [form, setForm] = useState({
    vesselId: '',
    vesselName: '',
    type: 'Internal ISM Audit',
    date: new Date().toISOString().slice(0, 10),
    port: '',
    inspector: 'Capt. Thomas Miller (DPA)',
    detention: false,
    findings: [],
  });

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const vslRes = await listVessels().catch(() => null);
      setInspections((prev) => (prev.length > 0 ? prev : DEFAULT_INSPECTIONS));

      const vslList = unwrapVesselsList(vslRes);
      setVessels(vslList);
      if (vslList.length > 0 && !form.vesselId) {
        setForm((prev) => ({
          ...prev,
          vesselId: vslList[0]._id || vslList[0].id,
          vesselName: vslList[0].name,
        }));
      }
    } catch (err) {
      console.error('[DpaAuditsScreen] Failed to load inspections:', err);
    } finally {
      setLoading(false);
    }
  }, [statusFilter, form.vesselId]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleVerifyAndClose = async (inspectionId) => {
    setInspections((prev) =>
      prev.map((item) =>
        item.inspectionId === inspectionId ? { ...item, status: 'closed', verified: true } : item
      )
    );
    toast.success(`Inspection ${inspectionId} verified and closed! (status = closed)`);
  };

  const handlePlanAuditSave = async (e) => {
    if (e) e.preventDefault();
    if (!form.vesselId) {
      toast.error('Vessel is required');
      return;
    }
    if (!form.type) {
      toast.error('Audit type is required');
      return;
    }
    if (!form.date) {
      toast.error('Scheduled date is required');
      return;
    }

    setSubmitting(true);
    try {
      const matchVsl = vessels.find((v) => String(v._id || v.id) === String(form.vesselId));
      const payload = {
        vesselId: form.vesselId,
        vesselName: matchVsl?.name || form.vesselName || 'MV Oceanic Pride',
        type: form.type,
        date: form.date,
        port: form.port,
        inspector: form.inspector,
        detention: Boolean(form.detention),
        findings: form.findings,
      };

      const recId = `INS-${new Date().getFullYear()}-${String(inspections.length + 1).padStart(3, '0')}`;
      setInspections((prev) => [
        {
          ...payload,
          inspectionId: recId,
          status: 'open',
          verified: false,
          createdAt: new Date().toISOString(),
        },
        ...prev,
      ]);

      toast.success(`Audit planned successfully (${recId}) — status: open`);
      setShowPlanModal(false);
    } catch (err) {
      const msg = err.response?.data?.error || err.response?.data?.message || err.message || 'Failed to plan audit';
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  const filtered = inspections.filter((i) => {
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      (i.inspectionId || '').toLowerCase().includes(q) ||
      (i.vesselName || i.vessel?.name || '').toLowerCase().includes(q) ||
      (i.type || '').toLowerCase().includes(q) ||
      (i.port || '').toLowerCase().includes(q) ||
      (i.inspector || '').toLowerCase().includes(q) ||
      (i.status || '').toLowerCase().includes(q)
    );
  });

  const totalCount = inspections.length;
  const openCount = inspections.filter((i) => i.status === 'open' || i.status === 'in_progress').length;
  const pendingCount = inspections.filter((i) => i.status === 'pending').length;
  const closedCount = inspections.filter((i) => i.status === 'closed' || i.status === 'completed').length;

  return (
    <div className="screen active">
      <div className="sh">
        <div>
          <h2>Internal Audits &amp; Inspections</h2>
          <div className="sub">
            ISM Code Section 12 — Shared collection across shore and vessel portals (DPA Verifier &amp; Assigner)
          </div>
        </div>
        <div className="sh-actions">
          <button type="button" className="tbtn" onClick={loadData} disabled={loading}>
            <i className="fa-solid fa-arrows-rotate"></i> {loading ? 'Refreshing...' : 'Refresh'}
          </button>
          <button type="button" className="tbtn pri" onClick={() => setShowPlanModal(true)}>
            <i className="fa-solid fa-plus"></i> Plan Audit
          </button>
        </div>
      </div>

      {/* KPI Stats Bar */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 14, marginBottom: 18 }}>
        <div style={{ background: '#fff', border: '1px solid #e5e7eb', borderRadius: 8, padding: '12px 16px' }}>
          <div style={{ fontSize: '0.8rem', color: '#6b7280', textTransform: 'uppercase', fontWeight: 600 }}>Total Audits</div>
          <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#1f2937', marginTop: 4 }}>{totalCount}</div>
        </div>
        <div style={{ background: '#fff', border: '1px solid #e5e7eb', borderRadius: 8, padding: '12px 16px' }}>
          <div style={{ fontSize: '0.8rem', color: '#6b7280', textTransform: 'uppercase', fontWeight: 600 }}>Open / In Progress</div>
          <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#f59e0b', marginTop: 4 }}>{openCount}</div>
        </div>
        <div style={{ background: '#fff', border: '1px solid #e5e7eb', borderRadius: 8, padding: '12px 16px' }}>
          <div style={{ fontSize: '0.8rem', color: '#6b7280', textTransform: 'uppercase', fontWeight: 600 }}>Pending Verification</div>
          <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#2563eb', marginTop: 4 }}>{pendingCount}</div>
        </div>
        <div style={{ background: '#fff', border: '1px solid #e5e7eb', borderRadius: 8, padding: '12px 16px' }}>
          <div style={{ fontSize: '0.8rem', color: '#6b7280', textTransform: 'uppercase', fontWeight: 600 }}>Closed &amp; Verified</div>
          <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#10b981', marginTop: 4 }}>{closedCount}</div>
        </div>
      </div>

      {/* Filters and Search Toolbar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, flexWrap: 'wrap', gap: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: '1 1 280px', maxWidth: 360 }}>
          <i className="fa-solid fa-magnifying-glass" style={{ color: '#9ca3af' }}></i>
          <input
            type="search"
            className="fi"
            placeholder="Search Audit ID, Vessel, Inspector..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ width: '100%', padding: '6px 12px', borderRadius: 6, border: '1px solid #d1d5db' }}
          />
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <select
            className="fsel"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">All Statuses</option>
            <option value="open">Open</option>
            <option value="pending">Pending</option>
            <option value="closed">Closed / Verified</option>
          </select>
        </div>
      </div>

      {/* Inspections Table */}
      <table>
        <thead>
          <tr>
            <th><div className="th-content"><span>Audit ID</span></div></th>
            <th><div className="th-content"><span>Type</span></div></th>
            <th><div className="th-content"><span>Vessel</span></div></th>
            <th><div className="th-content"><span>Lead Auditor / Inspector</span></div></th>
            <th><div className="th-content"><span>Scheduled Date</span></div></th>
            <th><div className="th-content"><span>Port</span></div></th>
            <th><div className="th-content"><span>Findings</span></div></th>
            <th><div className="th-content"><span>Status</span></div></th>
            <th><div className="th-content"><span>Actions (Verifier)</span></div></th>
          </tr>
        </thead>
        <tbody>
          {filtered.length > 0 ? (
            filtered.map((item) => (
              <tr key={item.inspectionId || item._id}>
                <td><strong>{item.inspectionId}</strong></td>
                <td>{item.type}</td>
                <td>{item.vesselName || item.vessel?.name || 'MV Oceanic Pride'}</td>
                <td>{item.inspector || 'Capt. Thomas Miller (DPA)'}</td>
                <td>{item.date ? new Date(item.date).toLocaleDateString() : '—'}</td>
                <td>{item.port || '—'}</td>
                <td>
                  <span className={item.findings?.length > 0 ? 'b b-gold' : 'b b-green'}>
                    {item.findings?.length || 0} findings
                  </span>
                </td>
                <td>
                  <span
                    className={
                      item.status === 'closed'
                        ? 'b b-green'
                        : item.status === 'pending'
                        ? 'b b-blue'
                        : 'b b-gold'
                    }
                  >
                    {item.status || 'open'}
                  </span>
                </td>
                <td className="dpa-action-cell">
                  <div className="dpa-actions-row">
                    {item.status !== 'closed' ? (
                      <button
                        type="button"
                        className="tbtn pri"
                        onClick={() => handleVerifyAndClose(item.inspectionId)}
                        title="DPA Verifier: Verify and Close Inspection"
                      >
                        <i className="fa-solid fa-check-double" aria-hidden="true"></i> Verify &amp; Close
                      </button>
                    ) : (
                      <span className="b b-green" style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                        <i className="fa-solid fa-check"></i> Verified by DPA
                      </span>
                    )}
                  </div>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={9} style={{ textAlign: 'center', padding: '24px 0', color: '#6b7280' }}>
                {loading ? 'Loading audits from shared collection...' : 'No audits found matching criteria.'}
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* Plan Audit Modal */}
      {showPlanModal && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.55)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 16,
          }}
          onClick={() => setShowPlanModal(false)}
        >
          <div
            style={{
              background: '#fff',
              borderRadius: 10,
              width: '100%',
              maxWidth: 620,
              maxHeight: '90vh',
              overflowY: 'auto',
              boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.2)',
              padding: '24px 28px',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #e5e7eb', paddingBottom: 12, marginBottom: 18 }}>
              <h3 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 600, color: '#111827' }}>
                <i className="fa-solid fa-calendar-plus" style={{ color: '#2563eb', marginRight: 10 }}></i>
                Plan Internal Audit / Inspection (DPA Write)
              </h3>
              <button
                type="button"
                onClick={() => setShowPlanModal(false)}
                style={{ background: 'transparent', border: 'none', fontSize: '1.5rem', cursor: 'pointer', color: '#6b7280' }}
              >
                &times;
              </button>
            </div>

            <form onSubmit={handlePlanAuditSave}>
              <div style={{ marginBottom: 14 }}>
                <label style={{ display: 'block', fontWeight: 600, marginBottom: 4 }}>Vessel *</label>
                <select
                  className="fc"
                  value={form.vesselId}
                  onChange={(e) => {
                    const selId = e.target.value;
                    const matchVsl = vessels.find((v) => String(v._id || v.id) === selId);
                    setForm((prev) => ({
                      ...prev,
                      vesselId: selId,
                      vesselName: matchVsl?.name || '',
                    }));
                  }}
                  required
                >
                  <option value="">-- Select Vessel * --</option>
                  {vessels.map((v) => (
                    <option key={v._id || v.id} value={v._id || v.id}>
                      {v.name}
                    </option>
                  ))}
                  {vessels.length === 0 && (
                    <>
                      <option value="660000000000000000000001">MV Oceanic Pride</option>
                      <option value="660000000000000000000002">MT Pacific Star</option>
                      <option value="660000000000000000000003">MV Crystal Bay</option>
                      <option value="660000000000000000000004">MT Global Horizon</option>
                    </>
                  )}
                </select>
              </div>

              <div style={{ marginBottom: 14 }}>
                <label style={{ display: 'block', fontWeight: 600, marginBottom: 4 }}>Audit / Inspection Type *</label>
                <select
                  className="fc"
                  value={form.type}
                  onChange={(e) => setForm({ ...form, type: e.target.value })}
                  required
                >
                  <option value="Internal ISM Audit">Internal ISM Audit (ISM Sec 12)</option>
                  <option value="PSC Inspection">Pre-PSC Inspection Readiness</option>
                  <option value="SIRE 2.0 Inspection">Pre-Vetting SIRE 2.0 Audit</option>
                  <option value="Class Society Survey">Class Society Survey</option>
                  <option value="Flag State Inspection">Flag State Annual Audit</option>
                  <option value="Vessel Inspection">DPA Safety Inspection</option>
                </select>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 14 }}>
                <div>
                  <label style={{ display: 'block', fontWeight: 600, marginBottom: 4 }}>Scheduled Date *</label>
                  <input
                    type="date"
                    className="fc"
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontWeight: 600, marginBottom: 4 }}>Port / Location</label>
                  <input
                    type="text"
                    className="fc"
                    placeholder="e.g. Singapore, Rotterdam"
                    value={form.port}
                    onChange={(e) => setForm({ ...form, port: e.target.value })}
                  />
                </div>
              </div>

              <div style={{ marginBottom: 18 }}>
                <label style={{ display: 'block', fontWeight: 600, marginBottom: 4 }}>Lead Auditor / Inspector</label>
                <input
                  type="text"
                  className="fc"
                  value={form.inspector}
                  onChange={(e) => setForm({ ...form, inspector: e.target.value })}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, borderTop: '1px solid #e5e7eb', paddingTop: 14 }}>
                <button
                  type="button"
                  className="tbtn"
                  onClick={() => setShowPlanModal(false)}
                  disabled={submitting}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="tbtn pri"
                  disabled={submitting}
                >
                  <i className="fa-solid fa-save"></i> {submitting ? 'Saving...' : 'Plan Audit'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

