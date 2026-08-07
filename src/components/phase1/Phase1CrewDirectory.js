import React, { useCallback, useEffect, useState } from 'react';
import { fetchPhase1Crew } from '../../services/crewingPhase1Api';

const STATUS_CLASS = {
  Assigned: 'b-green',
  'On Leave': 'b-gold',
  Unassigned: 'b-blue',
  Swapped: 'b-purple',
  'Pending Joining': 'b-teal'
};

/**
 * Live Crew Database / Pool directory — shared across Phase 1 portals.
 */
const Phase1CrewDirectory = ({
  title = 'Crew Database (Live)',
  subtitle = 'Client-scoped crew from the shared Crew collection.',
  defaultAssignmentStatus = '',
  onSelectCrew,
}) => {
  const [rows, setRows] = useState([]);
  const [stats, setStats] = useState({ total: 0, assigned: 0, onLeave: 0, pool: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [q, setQ] = useState('');
  const [assignmentStatus, setAssignmentStatus] = useState(defaultAssignmentStatus);

  const load = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const res = await fetchPhase1Crew({
        limit: 100,
        q: q.trim() || undefined,
        assignmentStatus: assignmentStatus || undefined
      });
      setRows(res?.data || []);
      setStats(res?.stats || { total: res?.total || 0, assigned: 0, onLeave: 0, pool: 0 });
    } catch (err) {
      setError(err?.response?.data?.error || err.message || 'Failed to load crew');
      setRows([]);
    } finally {
      setLoading(false);
    }
  }, [q, assignmentStatus]);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <div className="phase1-crew-directory">
      <div className="row" style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginBottom: 14 }}>
        <div className="sc" style={{ minWidth: 120, flex: 1 }}>
          <div className="sl">Total</div>
          <div className="sv">{stats.total ?? '—'}</div>
        </div>
        <div className="sc" style={{ minWidth: 120, flex: 1 }}>
          <div className="sl">On Board</div>
          <div className="sv">{stats.assigned ?? '—'}</div>
        </div>
        <div className="sc" style={{ minWidth: 120, flex: 1 }}>
          <div className="sl">On Leave</div>
          <div className="sv">{stats.onLeave ?? '—'}</div>
        </div>
        <div className="sc" style={{ minWidth: 120, flex: 1 }}>
          <div className="sl">Pool / Available</div>
          <div className="sv">{stats.pool ?? '—'}</div>
        </div>
      </div>

      <div className="card">
        <div className="ch" style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
          <div>
            <h3 style={{ margin: 0 }}>
              <i className="fa-solid fa-database" style={{ marginRight: 8, color: 'var(--brand)' }} />
              {title}
            </h3>
            {subtitle ? (
              <p style={{ margin: '6px 0 0', fontSize: 12, color: 'var(--text2)' }}>{subtitle}</p>
            ) : null}
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
            <input
              type="search"
              placeholder="Search name, rank, email…"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              style={{ minWidth: 180, fontSize: 12 }}
            />
            <select
              value={assignmentStatus}
              onChange={(e) => setAssignmentStatus(e.target.value)}
              style={{ fontSize: 12 }}
            >
              <option value="">All statuses</option>
              <option value="Assigned">On Board / Assigned</option>
              <option value="On Leave">On Leave</option>
              <option value="Unassigned">Unassigned (Pool)</option>
              <option value="Pending Joining">Pending Joining</option>
            </select>
            <button type="button" className="tbtn" onClick={load} disabled={loading}>
              Refresh
            </button>
          </div>
        </div>

        {error ? (
          <div className="info-bar" style={{ marginBottom: 12, borderColor: 'rgba(232,69,69,.4)' }}>
            {error}
          </div>
        ) : null}

        {loading ? (
          <p style={{ fontSize: 13, color: 'var(--text2)' }}>Loading…</p>
        ) : rows.length === 0 ? (
          <p style={{ fontSize: 13, color: 'var(--text2)' }}>No crew records for this client yet.</p>
        ) : (
          <div className="tw">
            <table className="tbl" style={{ width: '100%' }}>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Rank</th>
                  <th>Nationality</th>
                  <th>Assignment</th>
                  <th>Vessel</th>
                  <th>Available</th>
                  <th>Admin status</th>
                  {onSelectCrew ? <th /> : null}
                </tr>
              </thead>
              <tbody>
                {rows.map((c) => (
                  <tr key={c._id}>
                    <td>
                      <strong>{c.fullName}</strong>
                      <div style={{ fontSize: 11, color: 'var(--text2)' }}>{c.email}</div>
                    </td>
                    <td>{c.rank || '—'}</td>
                    <td>{c.nationality || '—'}</td>
                    <td>
                      <span className={`b ${STATUS_CLASS[c.assignmentStatus] || 'b-gray'}`}>
                        {c.assignmentStatus || '—'}
                      </span>
                    </td>
                    <td>{c.currentVessel?.name || '—'}</td>
                    <td>
                      {c.availabilityDate
                        ? new Date(c.availabilityDate).toISOString().slice(0, 10)
                        : '—'}
                    </td>
                    <td>
                      <span className="b b-gray">{c.status || '—'}</span>
                    </td>
                    {onSelectCrew ? (
                      <td>
                        <button type="button" className="tbtn" onClick={() => onSelectCrew(c)}>
                          View
                        </button>
                      </td>
                    ) : null}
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

export default Phase1CrewDirectory;
