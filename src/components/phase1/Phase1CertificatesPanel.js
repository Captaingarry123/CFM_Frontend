import React, { useCallback, useEffect, useState } from 'react';
import {
  broadcastExpiringCertificates,
  createCertificate,
  fetchExpiringCertificates,
  fetchPhase1Vessels
} from '../../services/crewingPhase1Api';

const formatDate = (value) => {
  if (!value) return '—';
  try {
    return new Date(value).toISOString().slice(0, 10);
  } catch {
    return '—';
  }
};

const Phase1CertificatesPanel = ({
  title = 'Certificate Expiry Tracker (Live)',
  days = 90,
  canBroadcast = true,
  canCreate = true,
}) => {
  const [rows, setRows] = useState([]);
  const [vessels, setVessels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [form, setForm] = useState({
    name: '',
    category: 'stcw',
    number: '',
    expiryDate: '',
    vessel: '',
    remarks: ''
  });

  const load = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const [certs, fleet] = await Promise.allSettled([
        fetchExpiringCertificates(days),
        fetchPhase1Vessels()
      ]);
      if (certs.status === 'fulfilled') setRows(certs.value?.data || []);
      else setError(certs.reason?.response?.data?.error || 'Failed to load certificates');
      if (fleet.status === 'fulfilled') setVessels(fleet.value?.data || []);
    } finally {
      setLoading(false);
    }
  }, [days]);

  useEffect(() => {
    load();
  }, [load]);

  const handleCreate = async (event) => {
    event.preventDefault();
    if (!form.name || !form.expiryDate) {
      setError('Name and expiry date are required.');
      return;
    }
    if (!form.vessel) {
      setError('Select a vessel (or add crew-linked certs later).');
      return;
    }
    try {
      setBusy(true);
      setError('');
      await createCertificate({
        name: form.name.trim(),
        category: form.category,
        number: form.number.trim(),
        expiryDate: form.expiryDate,
        vessel: form.vessel,
        remarks: form.remarks.trim()
      });
      setForm({ name: '', category: 'stcw', number: '', expiryDate: '', vessel: form.vessel, remarks: '' });
      await load();
    } catch (err) {
      setError(err?.response?.data?.error || err.message || 'Create failed');
    } finally {
      setBusy(false);
    }
  };

  const handleBroadcast = async () => {
    try {
      setBusy(true);
      setError('');
      const res = await broadcastExpiringCertificates();
      setError('');
      alert(`Broadcast sent for ${res?.notified ?? 0} certificate(s).`);
    } catch (err) {
      setError(err?.response?.data?.error || err.message || 'Broadcast failed');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="phase1-certificates-panel">
      <div className="fg" style={{ marginBottom: 16 }}>
        <div className="sc" style={{ borderLeft: '3px solid var(--gold, #f39c12)' }}>
          <div className="sl">Expiring ≤ {days}d</div>
          <div className="sv" style={{ color: 'var(--gold, #f39c12)' }}>
            {rows.filter((r) => (r.daysToExpiry ?? 0) >= 0).length}
          </div>
        </div>
        <div className="sc" style={{ borderLeft: '3px solid var(--danger, #e84545)' }}>
          <div className="sl">Already Expired</div>
          <div className="sv" style={{ color: 'var(--danger, #e84545)' }}>
            {rows.filter((r) => (r.daysToExpiry ?? 0) < 0).length}
          </div>
        </div>
      </div>

      <div className="card" style={{ marginBottom: 16 }}>
        <div className="ch" style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
          <h3 style={{ margin: 0 }}>
            <i className="fa-solid fa-certificate" style={{ marginRight: 8, color: 'var(--brand)' }} />
            {title}
          </h3>
          <div style={{ display: 'flex', gap: 8 }}>
            <button type="button" className="tbtn" onClick={load} disabled={loading}>
              <i className="fa-solid fa-rotate" /> Refresh
            </button>
            {canBroadcast ? (
              <button type="button" className="tbtn danger" onClick={handleBroadcast} disabled={busy}>
                <i className="fa-solid fa-bell" /> Broadcast ≤30d
              </button>
            ) : null}
          </div>
        </div>

        {error ? (
          <div style={{ padding: 12, color: 'var(--danger, #e84545)', fontSize: 13 }}>{error}</div>
        ) : null}

        {loading ? (
          <div style={{ padding: 24, opacity: 0.7 }}>Loading…</div>
        ) : rows.length === 0 ? (
          <div style={{ padding: 24, opacity: 0.7 }}>
            No expiring certificates yet. Add one below to start the tracker.
          </div>
        ) : (
          <div className="tbl-wrap tw">
            <table className="tbl" style={{ width: '100%' }}>
              <thead>
                <tr>
                  <th>Certificate</th>
                  <th>Category</th>
                  <th>Crew / Vessel</th>
                  <th>Expiry</th>
                  <th>Days</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row._id}>
                    <td>
                      {row.name}
                      {row.number ? <div style={{ fontSize: 11, opacity: 0.65 }}>{row.number}</div> : null}
                    </td>
                    <td>{row.category}</td>
                    <td>{row.crew?.fullName || row.vessel?.name || '—'}</td>
                    <td>{formatDate(row.expiryDate)}</td>
                    <td>{row.daysToExpiry ?? '—'}</td>
                    <td>
                      <span
                        className={`b ${
                          row.status === 'expired' ? 'b-red' : row.status === 'expiring' ? 'b-gold' : 'b-green'
                        }`}
                      >
                        {row.status || '—'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {canCreate ? (
        <div className="card">
          <div className="ch">
            <h3 style={{ margin: 0 }}>Add Certificate</h3>
          </div>
          <form onSubmit={handleCreate} style={{ padding: 12 }}>
            <div className="form-row" style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <div className="fi" style={{ flex: 1, minWidth: 160 }}>
                <label>Name</label>
                <input
                  value={form.name}
                  onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                  placeholder="e.g. GMDSS GOC"
                  required
                />
              </div>
              <div className="fi" style={{ flex: 1, minWidth: 120 }}>
                <label>Category</label>
                <select
                  value={form.category}
                  onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
                >
                  <option value="stcw">STCW</option>
                  <option value="medical">Medical</option>
                  <option value="visa">Visa</option>
                  <option value="flag">Flag</option>
                  <option value="vessel_statutory">Vessel Statutory</option>
                  <option value="vessel_class">Vessel Class</option>
                  <option value="training">Training</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div className="fi" style={{ flex: 1, minWidth: 120 }}>
                <label>Number</label>
                <input
                  value={form.number}
                  onChange={(e) => setForm((p) => ({ ...p, number: e.target.value }))}
                />
              </div>
              <div className="fi" style={{ flex: 1, minWidth: 140 }}>
                <label>Expiry</label>
                <input
                  type="date"
                  value={form.expiryDate}
                  onChange={(e) => setForm((p) => ({ ...p, expiryDate: e.target.value }))}
                  required
                />
              </div>
              <div className="fi" style={{ flex: 1, minWidth: 160 }}>
                <label>Vessel</label>
                <select
                  value={form.vessel}
                  onChange={(e) => setForm((p) => ({ ...p, vessel: e.target.value }))}
                  required
                >
                  <option value="">Select vessel</option>
                  {vessels.map((v) => (
                    <option key={v._id} value={v._id}>
                      {v.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div style={{ marginTop: 12 }}>
              <button type="submit" className="tbtn tbtn-primary" disabled={busy}>
                <i className="fa-solid fa-plus" /> Add Certificate
              </button>
            </div>
          </form>
        </div>
      ) : null}
    </div>
  );
};

export default Phase1CertificatesPanel;
