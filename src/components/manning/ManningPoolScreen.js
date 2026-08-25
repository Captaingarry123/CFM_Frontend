import React, { useCallback, useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { fetchAgentsByType } from '../../services/agentsApi';
import { loadManning, formatDate } from '../../services/manningWiring';

const TABS = [
  { id: 'overview', label: 'Pool Overview' },
  { id: 'submissions', label: 'Agent Submissions' },
  { id: 'standby', label: 'Standby Crew' },
  { id: 'request', label: 'Request from Agent' },
];

const FALLBACK_AGENTS = [
  'Manila Maritime Agency',
  'Mumbai Crew Solutions',
  'Odessa Ship Management',
];

const RANK_OPTIONS = ['Master', 'C/O', '2/O', '3/O', 'C/E', '2/E', '3/E', 'ETO', 'Bosun', 'AB', 'OS'];

const VESSEL_TYPE_OPTIONS = ['Any', 'Tanker', 'Bulk', 'Container', 'LNG'];

const OIL_MAJOR_OPTIONS = ['Not Required', 'ADNOC', 'Saudi Aramco', 'Shell', 'BP'];

const EMPTY_REQUEST = {
  agent: '',
  rank: 'C/E',
  quantity: '',
  requiredBy: '',
  vesselType: 'Any',
  oilMajor: 'Not Required',
  specialRequirements: '',
};

const DRAFT_KEY = 'co-manning-pool-request-draft';
const SENT_KEY = 'co-manning-pool-agent-requests';

const SEED_SUBMISSIONS = [
  {
    id: 'seed-1',
    date: '24-May',
    agent: 'Manila Maritime Agency',
    candidates: '5 candidates',
    forRank: 'AB (3), OS (2)',
    status: 'Under Review',
    people: [
      { name: 'Juan Dela Cruz', rank: 'AB', nationality: 'Filipino', experience: '8 yrs' },
      { name: 'Rico Santos', rank: 'AB', nationality: 'Filipino', experience: '6 yrs' },
      { name: 'Mark Villanueva', rank: 'AB', nationality: 'Filipino', experience: '5 yrs' },
      { name: 'Paolo Reyes', rank: 'OS', nationality: 'Filipino', experience: '2 yrs' },
      { name: 'Carlo Mendoza', rank: 'OS', nationality: 'Filipino', experience: '3 yrs' },
    ],
  },
  {
    id: 'seed-2',
    date: '20-May',
    agent: 'Mumbai Crew Solutions',
    candidates: '3 candidates',
    forRank: '3/E (2), ETO (1)',
    status: 'Reviewed',
    people: [
      { name: 'Rajesh Kumar', rank: '3/E', nationality: 'Indian', experience: '7 yrs' },
      { name: 'Amit Sharma', rank: '3/E', nationality: 'Indian', experience: '4 yrs' },
      { name: 'Vikram Patel', rank: 'ETO', nationality: 'Indian', experience: '9 yrs' },
    ],
  },
];

const SEED_STANDBY = [
  { id: 'sb-1', name: 'Andrei Kozlov', rank: 'C/O', lastVessel: 'MV Gulf Pioneer', since: '22-Apr-2026', location: 'Manila' },
  { id: 'sb-2', name: 'Ivan Popov', rank: 'Master', lastVessel: 'MV Pacific Star', since: '01-May-2026', location: 'Vladivostok' },
];

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function statusClass(status) {
  const s = String(status || '').toLowerCase();
  if (s === 'sent' || s === 'reviewed' || s === 'now') return 'b green';
  if (s === 'under review' || s === 'draft') return 'b blue';
  return 'b gray';
}

function formatShortDate(value) {
  if (!value) return '—';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return String(value);
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' });
}

export default function ManningPoolScreen() {
  const [tab, setTab] = useState('overview');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [agents, setAgents] = useState(FALLBACK_AGENTS);
  const [form, setForm] = useState(() => ({ ...EMPTY_REQUEST, ...readJson(DRAFT_KEY, {}) }));
  const [sentRequests, setSentRequests] = useState(() => {
    const saved = readJson(SENT_KEY, []);
    return Array.isArray(saved) ? saved : [];
  });
  const [saving, setSaving] = useState(false);
  const [selectedSubmission, setSelectedSubmission] = useState(null);
  const [filters, setFilters] = useState({ rank: 'All', availability: 'Available Now', oilMajor: 'Any', source: 'All' });

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const [payload, agentsRes] = await Promise.all([
        loadManning({ page: 1, limit: 100 }),
        fetchAgentsByType('manning', { limit: 100 }).catch(() => null),
      ]);
      setData(payload);
      const names = (agentsRes?.data?.agents || [])
        .map((a) => a.name)
        .filter(Boolean);
      setAgents(names.length ? names : FALLBACK_AGENTS);
    } catch (err) {
      toast.error(err.response?.data?.error || err.message || 'Failed to load Manning Pool');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const analytics = data?.analytics || {};
  const availableCount = analytics.available ?? 45;
  const poolCrew = data?.pool?.crew || [];
  const availableCrew = data?.pool?.available || [];

  const overviewRows = useMemo(() => {
    let rows = filters.availability === 'Available Now' ? (availableCrew.length ? availableCrew : poolCrew) : poolCrew;
    if (filters.rank !== 'All') {
      rows = rows.filter((c) => String(c.rank || '').toLowerCase().includes(filters.rank.toLowerCase()));
    }
    return rows;
  }, [availableCrew, poolCrew, filters]);

  const submissions = useMemo(
    () => [...(Array.isArray(sentRequests) ? sentRequests : []), ...SEED_SUBMISSIONS],
    [sentRequests]
  );

  const updateField = (field) => (event) => {
    const value = event?.target?.value ?? '';
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const validateRequest = () => {
    if (!form.agent) {
      toast.error('Manning Agent is required');
      return false;
    }
    if (!form.rank) {
      toast.error('Rank Required is required');
      return false;
    }
    if (!form.quantity || Number(form.quantity) < 1) {
      toast.error('Quantity is required');
      return false;
    }
    if (!form.requiredBy) {
      toast.error('Required By date is required');
      return false;
    }
    return true;
  };

  const handleSend = (event) => {
    event.preventDefault();
    if (!validateRequest()) return;
    setSaving(true);
    const next = {
      id: `req-${Date.now()}`,
      date: formatShortDate(new Date()),
      agent: form.agent,
      candidates: `${form.quantity} requested`,
      forRank: form.rank,
      status: 'Sent',
      requiredBy: form.requiredBy,
      notes: form.specialRequirements,
    };
    const list = [next, ...sentRequests];
    setSentRequests(list);
    localStorage.setItem(SENT_KEY, JSON.stringify(list));
    localStorage.removeItem(DRAFT_KEY);
    setForm(EMPTY_REQUEST);
    setSaving(false);
    toast.success(`Request sent to ${next.agent}`);
    setTab('submissions');
    setSelectedSubmission(null);
  };

  const handleSaveDraft = () => {
    localStorage.setItem(DRAFT_KEY, JSON.stringify(form));
    toast.success('Draft saved');
  };

  const markReviewed = (row) => {
    if (String(row.id).startsWith('seed-')) {
      toast.success(`${row.agent} marked as Reviewed`);
      setSelectedSubmission({ ...row, status: 'Reviewed' });
      return;
    }
    const list = sentRequests.map((item) => (
      item.id === row.id ? { ...item, status: 'Reviewed' } : item
    ));
    setSentRequests(list);
    localStorage.setItem(SENT_KEY, JSON.stringify(list));
    setSelectedSubmission({ ...row, status: 'Reviewed' });
    toast.success(`${row.agent} marked as Reviewed`);
  };

  return (
    <div id="s-manningpool" className="screen active">
      <div className="card co-screen-card">
        <div className="ch">
          <h3>
            <i className="fa-solid fa-people-group" style={{ color: 'var(--brand)' }} />
            Manning Pool (Available Crew)
          </h3>
          <div className="ca">
            <span className="b green" style={{ whiteSpace: 'nowrap' }}>{availableCount} Available</span>
          </div>
        </div>

      <div className="tabs co-screen-tabs" role="tablist">
        {TABS.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={tab === item.id}
            className={`tb${tab === item.id ? ' active' : ''}`}
            onClick={() => {
              setTab(item.id);
              if (item.id !== 'submissions') setSelectedSubmission(null);
            }}
          >
            {item.label}
          </button>
        ))}
      </div>

      {tab === 'overview' && (
        <div>
          <div className="fg">
            <div className="sc">
              <h4>Total in Pool</h4>
              <div className="sv">{analytics.totalCrew ?? poolCrew.length ?? 0}</div>
            </div>
            <div className="sc">
              <h4>Available Now</h4>
              <div className="sv" style={{ color: 'var(--success)' }}>{availableCount}</div>
            </div>
            <div className="sc">
              <h4>Officers</h4>
              <div className="sv" style={{ color: 'var(--brand)' }}>{analytics.officers ?? 0}</div>
            </div>
            <div className="sc">
              <h4>From Agents</h4>
              <div className="sv">{submissions.length}</div>
            </div>
          </div>

          <div className="form-row">
            <div className="fi">
              <label>Rank</label>
              <select value={filters.rank} onChange={(e) => setFilters((p) => ({ ...p, rank: e.target.value }))}>
                <option>All</option>
                {RANK_OPTIONS.map((rank) => (
                  <option key={rank}>{rank}</option>
                ))}
              </select>
            </div>
            <div className="fi">
              <label>Availability</label>
              <select value={filters.availability} onChange={(e) => setFilters((p) => ({ ...p, availability: e.target.value }))}>
                <option>Available Now</option>
                <option>Available in 30 Days</option>
                <option>All</option>
              </select>
            </div>
            <div className="fi">
              <label>Oil Major</label>
              <select value={filters.oilMajor} onChange={(e) => setFilters((p) => ({ ...p, oilMajor: e.target.value }))}>
                {['Any', ...OIL_MAJOR_OPTIONS.filter((o) => o !== 'Not Required')].map((opt) => (
                  <option key={opt}>{opt}</option>
                ))}
              </select>
            </div>
            <div className="fi">
              <label>Source</label>
              <select value={filters.source} onChange={(e) => setFilters((p) => ({ ...p, source: e.target.value }))}>
                <option>All</option>
                <option>Direct</option>
                {agents.map((name) => (
                  <option key={name}>{name}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="tw">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Rank</th>
                  <th>Nationality</th>
                  <th>Status</th>
                  <th>Vessel</th>
                  <th>Available</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {loading && !data ? (
                  <tr><td colSpan={7}>Loading pool…</td></tr>
                ) : overviewRows.length ? (
                  overviewRows.map((c) => (
                    <tr key={c.id}>
                      <td style={{ fontWeight: 600 }}>{c.fullName}</td>
                      <td>{c.rank || '—'}</td>
                      <td>{c.nationality || '—'}</td>
                      <td><span className={statusClass(c.operationalStatus)}>{c.operationalStatus || '—'}</span></td>
                      <td>{c.vesselName || '—'}</td>
                      <td>{formatDate(c.availabilityDate)}</td>
                      <td>
                        <button type="button" className="tbtn pri">Select</button>{' '}
                        <button type="button" className="tbtn">Profile</button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr><td colSpan={7}>No crew in this pool view</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'submissions' && (
        <div className="co-screen-body">
          <h4>Recent Agent Submissions</h4>
          <div className="tw">
            <table>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Agent</th>
                  <th>Candidates</th>
                  <th>For Rank</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {submissions.map((row) => {
                  const current = selectedSubmission?.id === row.id ? selectedSubmission : row;
                  const isReviewed = current.status === 'Reviewed';
                  return (
                    <tr key={row.id}>
                      <td>{row.date}</td>
                      <td>{row.agent}</td>
                      <td>{row.candidates}</td>
                      <td>{row.forRank}</td>
                      <td><span className={statusClass(current.status)}>{current.status}</span></td>
                      <td>
                        <button
                          type="button"
                          className={isReviewed ? 'tbtn' : 'tbtn pri'}
                          onClick={() => setSelectedSubmission(current)}
                        >
                          {isReviewed ? 'View' : 'Review'}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {selectedSubmission ? (
            <div className="card" style={{ marginTop: 16, marginBottom: 0 }}>
              <div className="ch">
                <h3>
                  {selectedSubmission.status === 'Reviewed' ? 'View' : 'Review'} — {selectedSubmission.agent}
                </h3>
                <div className="ca">
                  <span className={statusClass(selectedSubmission.status)}>{selectedSubmission.status}</span>
                  <button type="button" className="tbtn" onClick={() => setSelectedSubmission(null)}>Close</button>
                </div>
              </div>
              <p style={{ color: 'var(--text2)', fontSize: 12, margin: '0 0 12px' }}>
                {selectedSubmission.candidates} for {selectedSubmission.forRank}
                {selectedSubmission.requiredBy ? ` · Required by ${selectedSubmission.requiredBy}` : ''}
              </p>
              <div className="tw">
                <table>
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Rank</th>
                      <th>Nationality</th>
                      <th>Experience</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(selectedSubmission.people || []).length ? (
                      selectedSubmission.people.map((person) => (
                        <tr key={`${person.name}-${person.rank}`}>
                          <td style={{ fontWeight: 600 }}>{person.name}</td>
                          <td>{person.rank}</td>
                          <td>{person.nationality || '—'}</td>
                          <td>{person.experience || '—'}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={4}>
                          {selectedSubmission.notes || 'No candidate CVs attached yet — request sent to agent.'}
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
              {selectedSubmission.status !== 'Reviewed' ? (
                <div style={{ marginTop: 12 }}>
                  <button type="button" className="tbtn pri" onClick={() => markReviewed(selectedSubmission)}>
                    Mark Reviewed
                  </button>
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
      )}

      {tab === 'standby' && (
        <div>
          <h4>Standby Crew — Ready for Immediate Deployment</h4>
          <div className="tw">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Rank</th>
                  <th>Last Vessel</th>
                  <th>Standby Since</th>
                  <th>Location</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {(availableCrew.length ? availableCrew.slice(0, 8).map((c) => ({
                  id: c.id,
                  name: c.fullName,
                  rank: c.rank || '—',
                  lastVessel: c.vesselName || '—',
                  since: formatDate(c.availabilityDate),
                  location: c.nationality || '—',
                })) : SEED_STANDBY).map((row) => (
                  <tr key={row.id}>
                    <td style={{ fontWeight: 600 }}>{row.name}</td>
                    <td>{row.rank}</td>
                    <td>{row.lastVessel}</td>
                    <td>{row.since}</td>
                    <td>{row.location}</td>
                    <td><button type="button" className="tbtn pri">Deploy</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'request' && (
        <form onSubmit={handleSend}>
          <h4>Request Crew from Manning Agent</h4>

          <div className="form-row">
            <div className="fi">
              <label>Manning Agent *</label>
              <select value={form.agent} onChange={updateField('agent')} required>
                <option value="">Select</option>
                {agents.map((name) => (
                  <option key={name} value={name}>{name}</option>
                ))}
              </select>
            </div>
            <div className="fi">
              <label>Rank Required *</label>
              <select value={form.rank} onChange={updateField('rank')} required>
                {RANK_OPTIONS.map((rank) => (
                  <option key={rank} value={rank}>{rank}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="fi">
              <label>Quantity *</label>
              <input
                type="number"
                min="1"
                placeholder="e.g. 2"
                value={form.quantity}
                onChange={updateField('quantity')}
                required
              />
            </div>
            <div className="fi">
              <label>Required By *</label>
              <input
                type="date"
                value={form.requiredBy}
                onChange={updateField('requiredBy')}
                required
              />
            </div>
            <div className="fi">
              <label>Vessel Type Experience</label>
              <select value={form.vesselType} onChange={updateField('vesselType')}>
                {VESSEL_TYPE_OPTIONS.map((opt) => (
                  <option key={opt}>{opt}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="fi">
              <label>Oil Major Required</label>
              <select value={form.oilMajor} onChange={updateField('oilMajor')}>
                {OIL_MAJOR_OPTIONS.map((opt) => (
                  <option key={opt}>{opt}</option>
                ))}
              </select>
            </div>
            <div className="fi">
              <label>Special Requirements</label>
              <textarea
                rows={2}
                placeholder="Min experience, certifications, language..."
                value={form.specialRequirements}
                onChange={updateField('specialRequirements')}
              />
            </div>
          </div>

          <button type="submit" className="tbtn pri" disabled={saving}>
            Send Request to Agent
          </button>{' '}
          <button type="button" className="tbtn" onClick={handleSaveDraft}>
            Save Draft
          </button>
        </form>
      )}
      </div>
    </div>
  );
}
