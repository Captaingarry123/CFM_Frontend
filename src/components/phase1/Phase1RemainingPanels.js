import React, { useCallback, useEffect, useState } from 'react';
import {
  createAgent,
  createOnboarding,
  fetchAgents,
  fetchAuditLog,
  fetchPhase1Reports,
  fetchSettings,
  fetchOnboarding,
  fetchVesselPositions,
  updateOnboarding,
  upsertSetting
} from '../../services/crewingPhase1Api';

export function Phase1ReportsPanel({ title = 'Reports & Analytics (Live)' }) {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const res = await fetchPhase1Reports();
      setData(res?.data || null);
    } catch (err) {
      setError(err?.response?.data?.error || err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const kpis = data?.kpis || {};

  return (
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
      ) : (
        <div className="row" style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
          {Object.entries(kpis).map(([key, val]) => (
            <div key={key} className="sc" style={{ minWidth: 130, flex: 1 }}>
              <div className="sl">{key.replace(/([A-Z])/g, ' $1')}</div>
              <div className="sv">{val}</div>
            </div>
          ))}
        </div>
      )}
      {data?.generatedAt ? (
        <p style={{ fontSize: 11, color: 'var(--text2)', marginTop: 12 }}>
          Generated {new Date(data.generatedAt).toLocaleString()}
        </p>
      ) : null}
    </div>
  );
}

export function Phase1AgentsPanel({
  title = 'Agents (Live)',
  defaultType = 'manning',
  canCreate = true,
}) {
  const [rows, setRows] = useState([]);
  const [type, setType] = useState(defaultType);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [form, setForm] = useState({ name: '', country: '', city: '', email: '', phone: '' });

  const load = useCallback(async () => {
    try {
      setError('');
      const res = await fetchAgents({ type });
      setRows(res?.data || []);
    } catch (err) {
      setError(err?.response?.data?.error || err.message);
    }
  }, [type]);

  useEffect(() => {
    load();
  }, [load]);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) return setError('Name required');
    try {
      setBusy(true);
      await createAgent({ ...form, type, name: form.name.trim() });
      setForm({ name: '', country: '', city: '', email: '', phone: '' });
      await load();
    } catch (err) {
      setError(err?.response?.data?.error || err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div>
      {canCreate ? (
        <div className="card" style={{ marginBottom: 16 }}>
          <h3 style={{ marginTop: 0 }}>Add {type} agent</h3>
          <form
            onSubmit={handleCreate}
            style={{ display: 'grid', gap: 8, gridTemplateColumns: 'repeat(auto-fit,minmax(140px,1fr))' }}
          >
            <input
              placeholder="Name"
              value={form.name}
              onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
            />
            <input
              placeholder="Country"
              value={form.country}
              onChange={(e) => setForm((p) => ({ ...p, country: e.target.value }))}
            />
            <input
              placeholder="City"
              value={form.city}
              onChange={(e) => setForm((p) => ({ ...p, city: e.target.value }))}
            />
            <input
              placeholder="Email"
              value={form.email}
              onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
            />
            <input
              placeholder="Phone"
              value={form.phone}
              onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
            />
            <button type="submit" className="tbtn pri" disabled={busy}>
              Save
            </button>
          </form>
        </div>
      ) : null}
      <div className="card">
        <div className="ch" style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
          <h3 style={{ margin: 0 }}>{title}</h3>
          <select value={type} onChange={(e) => setType(e.target.value)}>
            <option value="manning">Manning</option>
            <option value="port">Port</option>
            <option value="vendor">Vendor</option>
          </select>
        </div>
        {error ? <div className="info-bar">{error}</div> : null}
        <div className="tw">
          <table className="tbl" style={{ width: '100%' }}>
            <thead>
              <tr>
                <th>Name</th>
                <th>Location</th>
                <th>Contact</th>
                <th>Active</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((a) => (
                <tr key={a._id}>
                  <td>{a.name}</td>
                  <td>
                    {[a.city, a.country].filter(Boolean).join(', ') || '—'}
                  </td>
                  <td style={{ fontSize: 11 }}>
                    {a.email || a.phone || '—'}
                  </td>
                  <td>
                    <span className={`b ${a.active ? 'b-green' : 'b-gray'}`}>
                      {a.active ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export function Phase1AuditPanel({ title = 'Audit Trail (Live)' }) {
  const [rows, setRows] = useState([]);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    try {
      setError('');
      const res = await fetchAuditLog({ limit: 80 });
      setRows(res?.data || []);
    } catch (err) {
      setError(err?.response?.data?.error || err.message);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <div className="card">
      <div className="ch" style={{ display: 'flex', justifyContent: 'space-between' }}>
        <h3 style={{ margin: 0 }}>{title}</h3>
        <button type="button" className="tbtn" onClick={load}>
          Refresh
        </button>
      </div>
      {error ? <div className="info-bar">{error}</div> : null}
      <div className="tw">
        <table className="tbl" style={{ width: '100%' }}>
          <thead>
            <tr>
              <th>When</th>
              <th>Actor</th>
              <th>Action</th>
              <th>Entity</th>
              <th>Summary</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r._id}>
                <td style={{ fontSize: 11 }}>
                  {r.createdAt ? new Date(r.createdAt).toLocaleString() : '—'}
                </td>
                <td style={{ fontSize: 11 }}>
                  {r.actorName || r.actorRole || '—'}
                </td>
                <td>{r.action}</td>
                <td>{r.entityType || '—'}</td>
                <td style={{ fontSize: 12 }}>{r.summary || '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function Phase1SettingsPanel({ title = 'Settings (Live)' }) {
  const [rows, setRows] = useState([]);
  const [key, setKey] = useState('crewing.defaultCurrency');
  const [value, setValue] = useState('USD');
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    try {
      setError('');
      const res = await fetchSettings();
      setRows(res?.data || []);
    } catch (err) {
      setError(err?.response?.data?.error || err.message);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const save = async (e) => {
    e.preventDefault();
    try {
      await upsertSetting(key, { value, category: 'crewing' });
      await load();
    } catch (err) {
      setError(err?.response?.data?.error || err.message);
    }
  };

  return (
    <div>
      <div className="card" style={{ marginBottom: 16 }}>
        <h3 style={{ marginTop: 0 }}>{title}</h3>
        <form onSubmit={save} style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <input value={key} onChange={(e) => setKey(e.target.value)} placeholder="key" />
          <input value={value} onChange={(e) => setValue(e.target.value)} placeholder="value" />
          <button type="submit" className="tbtn pri">
            Upsert
          </button>
        </form>
        {error ? <div className="info-bar">{error}</div> : null}
      </div>
      <div className="card">
        <div className="tw">
          <table className="tbl" style={{ width: '100%' }}>
            <thead>
              <tr>
                <th>Key</th>
                <th>Value</th>
                <th>Category</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r._id}>
                  <td>{r.key}</td>
                  <td>{typeof r.value === 'object' ? JSON.stringify(r.value) : String(r.value)}</td>
                  <td>{r.category}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export function Phase1OnboardingPanel({ title = 'Onboarding (Live)' }) {
  const [rows, setRows] = useState([]);
  const [error, setError] = useState('');
  const [form, setForm] = useState({ crewName: '', rank: '', joiningPort: '', joiningDate: '' });

  const load = useCallback(async () => {
    try {
      setError('');
      const res = await fetchOnboarding();
      setRows(res?.data || []);
    } catch (err) {
      setError(err?.response?.data?.error || err.message);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const create = async (e) => {
    e.preventDefault();
    if (!form.crewName.trim()) return setError('Crew name required');
    try {
      await createOnboarding(form);
      setForm({ crewName: '', rank: '', joiningPort: '', joiningDate: '' });
      await load();
    } catch (err) {
      setError(err?.response?.data?.error || err.message);
    }
  };

  const toggle = async (row, field) => {
    try {
      await updateOnboarding(row._id, {
        checklist: { [field]: !row.checklist?.[field] },
        status: 'in_progress'
      });
      await load();
    } catch (err) {
      setError(err?.response?.data?.error || err.message);
    }
  };

  return (
    <div>
      <div className="card" style={{ marginBottom: 16 }}>
        <h3 style={{ marginTop: 0 }}>{title}</h3>
        <form onSubmit={create} style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <input
            placeholder="Crew name"
            value={form.crewName}
            onChange={(e) => setForm((p) => ({ ...p, crewName: e.target.value }))}
          />
          <input
            placeholder="Rank"
            value={form.rank}
            onChange={(e) => setForm((p) => ({ ...p, rank: e.target.value }))}
          />
          <input
            placeholder="Port"
            value={form.joiningPort}
            onChange={(e) => setForm((p) => ({ ...p, joiningPort: e.target.value }))}
          />
          <input
            type="date"
            value={form.joiningDate}
            onChange={(e) => setForm((p) => ({ ...p, joiningDate: e.target.value }))}
          />
          <button type="submit" className="tbtn pri">
            Open case
          </button>
        </form>
        {error ? <div className="info-bar">{error}</div> : null}
      </div>
      <div className="card">
        <div className="tw">
          <table className="tbl" style={{ width: '100%' }}>
            <thead>
              <tr>
                <th>Crew</th>
                <th>Rank</th>
                <th>Port</th>
                <th>Status</th>
                <th>Checklist</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r._id}>
                  <td>{r.crewName}</td>
                  <td>{r.rank || '—'}</td>
                  <td>{r.joiningPort || '—'}</td>
                  <td>
                    <span className="b b-gold">{r.status}</span>
                  </td>
                  <td style={{ fontSize: 11 }}>
                    {['passport', 'medical', 'visa', 'contract', 'travel'].map((f) => (
                      <button
                        key={f}
                        type="button"
                        className="tbtn"
                        style={{ marginRight: 4, marginBottom: 4 }}
                        onClick={() => toggle(r, f)}
                      >
                        {f}:{r.checklist?.[f] ? '✓' : '○'}
                      </button>
                    ))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export function Phase1PositionsPanel({ title = 'Fleet Positions (Live)' }) {
  const [rows, setRows] = useState([]);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    try {
      setError('');
      const res = await fetchVesselPositions();
      setRows(res?.data || []);
    } catch (err) {
      setError(err?.response?.data?.error || err.message);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <div className="card">
      <div className="ch" style={{ display: 'flex', justifyContent: 'space-between' }}>
        <h3 style={{ margin: 0 }}>{title}</h3>
        <button type="button" className="tbtn" onClick={load}>
          Refresh
        </button>
      </div>
      {error ? <div className="info-bar">{error}</div> : null}
      <p style={{ fontSize: 12, color: 'var(--text2)' }}>
        Positions come from vesselPortalExtras.lastPosition when set; otherwise lat/lng show empty.
      </p>
      <div className="tw">
        <table className="tbl" style={{ width: '100%' }}>
          <thead>
            <tr>
              <th>Vessel</th>
              <th>IMO</th>
              <th>Status</th>
              <th>Port</th>
              <th>Lat</th>
              <th>Lng</th>
              <th>Updated</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.vesselId}>
                <td>{r.name}</td>
                <td>{r.imo || '—'}</td>
                <td>{r.status}</td>
                <td>{r.currentPort || '—'}</td>
                <td>{r.lat ?? '—'}</td>
                <td>{r.lng ?? '—'}</td>
                <td style={{ fontSize: 11 }}>
                  {r.updatedAt ? new Date(r.updatedAt).toLocaleString() : '—'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
