import React, { useCallback, useEffect, useState } from 'react';
import {
  bookTravel,
  createTravel,
  fetchPhase1Vessels,
  fetchTravel
} from '../../services/crewingPhase1Api';

const STATUS_CLASS = {
  draft: 'b-gray',
  pending: 'b-gold',
  approved: 'b-blue',
  booked: 'b-green',
  completed: 'b-green',
  cancelled: 'b-gray',
  rejected: 'b-red'
};

const Phase1TravelPanel = ({
  title = 'Travel & Logistics (Live)',
  canCreate = true,
  canBook = false,
}) => {
  const [rows, setRows] = useState([]);
  const [vessels, setVessels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState('');
  const [form, setForm] = useState({
    title: '',
    type: 'flight',
    crewName: '',
    from: '',
    to: '',
    departureDate: '',
    visaCountry: '',
    vessel: '',
    notes: '',
    submit: true
  });

  const load = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const [travelRes, fleetRes] = await Promise.allSettled([
        fetchTravel({ limit: 50 }),
        canCreate ? fetchPhase1Vessels() : Promise.resolve(null)
      ]);
      if (travelRes.status === 'fulfilled') setRows(travelRes.value?.data || []);
      else setError(travelRes.reason?.response?.data?.error || 'Failed to load travel');
      if (fleetRes.status === 'fulfilled' && fleetRes.value) {
        setVessels(fleetRes.value?.data || []);
      }
    } finally {
      setLoading(false);
    }
  }, [canCreate]);

  useEffect(() => {
    load();
  }, [load]);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) {
      setError('Title is required');
      return;
    }
    try {
      setBusy('create');
      setError('');
      await createTravel({
        title: form.title.trim(),
        type: form.type,
        crewName: form.crewName.trim(),
        from: form.from.trim(),
        to: form.to.trim(),
        departureDate: form.departureDate || undefined,
        visaCountry: form.visaCountry.trim(),
        vessel: form.vessel || undefined,
        notes: form.notes.trim(),
        submit: form.submit
      });
      setForm((p) => ({
        ...p,
        title: '',
        crewName: '',
        from: '',
        to: '',
        departureDate: '',
        visaCountry: '',
        notes: ''
      }));
      await load();
    } catch (err) {
      setError(err?.response?.data?.error || err.message || 'Create failed');
    } finally {
      setBusy('');
    }
  };

  const handleBook = async (id) => {
    try {
      setBusy(id);
      await bookTravel(id);
      await load();
    } catch (err) {
      setError(err?.response?.data?.error || err.message || 'Book failed');
    } finally {
      setBusy('');
    }
  };

  return (
    <div className="phase1-travel">
      {canCreate ? (
        <div className="card" style={{ marginBottom: 16 }}>
          <div className="ch">
            <h3 style={{ margin: 0 }}>
              <i className="fa-solid fa-plane" style={{ marginRight: 8, color: 'var(--brand)' }} />
              New Travel / Visa Request
            </h3>
          </div>
          <form
            onSubmit={handleCreate}
            style={{ display: 'grid', gap: 10, gridTemplateColumns: 'repeat(auto-fit,minmax(160px,1fr))' }}
          >
            <label style={{ fontSize: 12, gridColumn: '1 / -1' }}>
              Title
              <input
                value={form.title}
                onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
                style={{ display: 'block', width: '100%', marginTop: 4 }}
              />
            </label>
            <label style={{ fontSize: 12 }}>
              Type
              <select
                value={form.type}
                onChange={(e) => setForm((p) => ({ ...p, type: e.target.value }))}
                style={{ display: 'block', width: '100%', marginTop: 4 }}
              >
                <option value="flight">Flight</option>
                <option value="visa">Visa</option>
                <option value="hotel">Hotel</option>
                <option value="transfer">Transfer</option>
                <option value="other">Other</option>
              </select>
            </label>
            <label style={{ fontSize: 12 }}>
              Crew name
              <input
                value={form.crewName}
                onChange={(e) => setForm((p) => ({ ...p, crewName: e.target.value }))}
                style={{ display: 'block', width: '100%', marginTop: 4 }}
              />
            </label>
            <label style={{ fontSize: 12 }}>
              From
              <input
                value={form.from}
                onChange={(e) => setForm((p) => ({ ...p, from: e.target.value }))}
                style={{ display: 'block', width: '100%', marginTop: 4 }}
              />
            </label>
            <label style={{ fontSize: 12 }}>
              To
              <input
                value={form.to}
                onChange={(e) => setForm((p) => ({ ...p, to: e.target.value }))}
                style={{ display: 'block', width: '100%', marginTop: 4 }}
              />
            </label>
            <label style={{ fontSize: 12 }}>
              Departure
              <input
                type="date"
                value={form.departureDate}
                onChange={(e) => setForm((p) => ({ ...p, departureDate: e.target.value }))}
                style={{ display: 'block', width: '100%', marginTop: 4 }}
              />
            </label>
            <label style={{ fontSize: 12 }}>
              Visa country
              <input
                value={form.visaCountry}
                onChange={(e) => setForm((p) => ({ ...p, visaCountry: e.target.value }))}
                style={{ display: 'block', width: '100%', marginTop: 4 }}
              />
            </label>
            <label style={{ fontSize: 12 }}>
              Vessel
              <select
                value={form.vessel}
                onChange={(e) => setForm((p) => ({ ...p, vessel: e.target.value }))}
                style={{ display: 'block', width: '100%', marginTop: 4 }}
              >
                <option value="">—</option>
                {vessels.map((v) => (
                  <option key={v._id} value={v._id}>
                    {v.name}
                  </option>
                ))}
              </select>
            </label>
            <label style={{ fontSize: 12, displayColumn: '1 / -1' }}>
              <input
                type="checkbox"
                checked={form.submit}
                onChange={(e) => setForm((p) => ({ ...p, submit: e.target.checked }))}
              />{' '}
              Submit for Superintendent approval
            </label>
            <div>
              <button type="submit" className="tbtn pri" disabled={busy === 'create'}>
                {busy === 'create' ? 'Saving…' : 'Save'}
              </button>
            </div>
          </form>
        </div>
      ) : null}

      <div className="card">
        <div className="ch" style={{ display: 'flex', justifyContent: 'space-between' }}>
          <h3 style={{ margin: 0 }}>{title}</h3>
          <button type="button" className="tbtn" onClick={load} disabled={loading}>
            Refresh
          </button>
        </div>
        {error ? <div className="info-bar">{error}</div> : null}
        {loading ? (
          <p style={{ fontSize: 13, color: 'var(--text2)' }}>Loading…</p>
        ) : rows.length === 0 ? (
          <p style={{ fontSize: 13, color: 'var(--text2)' }}>No travel records.</p>
        ) : (
          <div className="tw">
            <table className="tbl" style={{ width: '100%' }}>
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Type</th>
                  <th>Crew</th>
                  <th>Route</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r._id}>
                    <td>{r.title}</td>
                    <td>{r.type}</td>
                    <td>{r.crewName || r.crew?.fullName || '—'}</td>
                    <td>
                      {r.from || '—'} → {r.to || r.visaCountry || '—'}
                    </td>
                    <td>
                      {r.departureDate
                        ? new Date(r.departureDate).toISOString().slice(0, 10)
                        : '—'}
                    </td>
                    <td>
                      <span className={`b ${STATUS_CLASS[r.status] || 'b-gray'}`}>{r.status}</span>
                    </td>
                    <td>
                      {canBook && r.status === 'approved' ? (
                        <button
                          type="button"
                          className="tbtn green"
                          disabled={busy === r._id}
                          onClick={() => handleBook(r._id)}
                        >
                          Mark booked
                        </button>
                      ) : null}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Phase1TravelPanel;
