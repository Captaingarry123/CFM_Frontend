import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ALL_CREW_RANKS } from '../../constants/crewRanks';
import { getClientVessels, subscribeClientVessels } from '../../constants/clientFleet';
import { enhanceCoModalSelects } from './coModalSelects';
import { api } from '../../utils/api';

const CREW_OPTIONS = [
  'Andrei Kozlov — C/O',
  'Michael Torres — AB',
  'Pedro Garcia — 2/E',
  'Liam O\u2019Connor — Master',
  'Wei Chen — 3/E',
  'Carlos Mendez — Bosun',
];

const DURATION_OPTIONS = [
  { label: '3 months (+/- 1 month)', months: 3 },
  { label: '4 months (+/- 1 month)', months: 4 },
  { label: '6 months (+/- 1 month)', months: 6 },
  { label: '9 months (+/- 1 month)', months: 9 },
  { label: '12 months', months: 12 },
];

const CONTRACT_TYPES = [
  'SEA Contract (MLC 2006)',
  'Fixed Term Contract',
  'Relief Contract',
];

const CBA_OPTIONS = [
  'Company Standard',
  'ITF IBF TCC',
  'National CBA',
  'Custom',
];

const INSURANCE_OPTIONS = ['Company P&I', 'Additional Personal'];

const SEED_ACTIVE_CONTRACTS = [
  {
    id: 'SEA-2026-0451',
    crewMember: 'Capt. J. Smith',
    rank: 'Master',
    vessel: 'MV Nordic Spirit',
    startDate: '2026-02-15',
    endDate: '2026-08-15',
    durationLabel: '6 mo',
    contractType: 'SEA/MLC',
    status: 'Active',
    seed: true,
  },
  {
    id: 'SEA-2026-0503',
    crewMember: 'Wei Chen',
    rank: '3/E',
    vessel: 'MV Gulf Pioneer',
    startDate: '2025-12-15',
    endDate: '2026-06-15',
    durationLabel: '6 mo',
    contractType: 'SEA/MLC',
    status: 'Expiring',
    seed: true,
  },
  {
    id: 'SEA-2026-0521',
    crewMember: 'C. Mendez',
    rank: 'Bosun',
    vessel: 'MV Nordic Spirit',
    startDate: '2026-02-01',
    endDate: '2026-08-01',
    durationLabel: '6 mo',
    contractType: 'SEA/MLC',
    status: 'Active',
    seed: true,
  },
];

const todayKey = () => {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d.getTime();
};

const dateKey = (yyyyMmDd) => {
  if (!yyyyMmDd) return null;
  const [y, m, d] = yyyyMmDd.split('-').map(Number);
  if (!y || !m || !d) return null;
  return new Date(y, m - 1, d).getTime();
};

const formatDate = (yyyyMmDd) => {
  const ts = dateKey(yyyyMmDd);
  if (!ts) return '—';
  const d = new Date(ts);
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const day = String(d.getDate()).padStart(2, '0');
  return `${day}-${months[d.getMonth()]}-${d.getFullYear()}`;
};

const addMonths = (yyyyMmDd, months) => {
  const ts = dateKey(yyyyMmDd);
  if (!ts || !months) return '';
  const d = new Date(ts);
  d.setMonth(d.getMonth() + Number(months));
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
};

const daysUntil = (yyyyMmDd) => {
  const ts = dateKey(yyyyMmDd);
  if (!ts) return null;
  return Math.round((ts - todayKey()) / (1000 * 60 * 60 * 24));
};

const emptyForm = () => ({
  crewMember: '',
  vessel: '',
  rank: '',
  startDate: '',
  durationLabel: DURATION_OPTIONS[2].label,
  contractType: CONTRACT_TYPES[0],
  basicWage: '',
  leavePay: '8',
  fixedOvertime: '',
  cba: CBA_OPTIONS[0],
  allotment: '70',
  insurance: INSURANCE_OPTIONS[0],
  specialConditions: '',
});

const tabDefs = (hasUpcoming) => {
  const base = [
    { key: 'active', label: 'Active Contracts' },
    { key: 'generate', label: 'Generate New Contract' },
    { key: 'expiring', label: 'Expiring Contracts' },
    { key: 'templates', label: 'Contract Templates' },
  ];
  if (hasUpcoming) {
    base.push({ key: 'upcoming', label: 'Upcoming Joinings' });
  }
  return base;
};

const CrewContractsScreen = ({ screenId = 's-contracts' }) => {
  const rootRef = useRef(null);
  const [vessels, setVessels] = useState(() => getClientVessels());
  const [contracts, setContracts] = useState(() => [...SEED_ACTIVE_CONTRACTS]);
  const [activeTabKey, setActiveTabKey] = useState('active');
  const [form, setForm] = useState(emptyForm());
  const [errors, setErrors] = useState({});
  const [flash, setFlash] = useState(null);
  const [vesselFilter, setVesselFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [previewOpen, setPreviewOpen] = useState(false);
  const [pendingDelete, setPendingDelete] = useState(null);
  const [generating, setGenerating] = useState(false);

  useEffect(() => {
    const unsub = subscribeClientVessels((next) => setVessels(next));
    setVessels(getClientVessels());
    return unsub;
  }, []);

  // Fetch crew contracts from backend on mount + merge with the seed/demo rows.
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await api.get('/client/crewing/crew-contracts');
        if (cancelled) return;
        const fromApi = (res.data?.contracts || []).map((c) => ({
          ...c,
          seed: false,
        }));
        const seedIds = new Set(SEED_ACTIVE_CONTRACTS.map((c) => c.id));
        setContracts([
          ...SEED_ACTIVE_CONTRACTS,
          ...fromApi.filter((c) => !seedIds.has(c.id)),
        ]);
      } catch (err) {
        if (!cancelled) {
          // eslint-disable-next-line no-console
          console.warn('[CONTRACTS] Failed to load from API', err?.response?.data || err.message);
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const todayTs = todayKey();

  const classifyContract = useCallback((c) => {
    if (c.status === 'Upcoming' || (c.startDate && dateKey(c.startDate) > todayTs)) {
      return 'upcoming';
    }
    const end = dateKey(c.endDate);
    if (end != null && end < todayTs) return 'expired';
    return 'active';
  }, [todayTs]);

  const isExpiringSoon = useCallback((c) => {
    const end = dateKey(c.endDate);
    if (end == null) return false;
    const days = Math.round((end - todayTs) / (1000 * 60 * 60 * 24));
    return days >= 0 && days <= 60;
  }, [todayTs]);

  const grouped = useMemo(() => {
    const out = { active: [], upcoming: [], expiring: [], expired: [] };
    contracts.forEach((c) => {
      const bucket = classifyContract(c);
      out[bucket].push(c);
      if (bucket === 'active' && isExpiringSoon(c)) {
        out.expiring.push(c);
      }
    });
    return out;
  }, [contracts, classifyContract, isExpiringSoon]);

  const hasUpcoming = grouped.upcoming.length > 0;
  const tabs = useMemo(() => tabDefs(hasUpcoming), [hasUpcoming]);

  useEffect(() => {
    if (!hasUpcoming && activeTabKey === 'upcoming') {
      setActiveTabKey('active');
    }
  }, [hasUpcoming, activeTabKey]);

  // Run select enhancement after render, so dropdowns get the custom UI.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const cleanup = enhanceCoModalSelects(root);
    return cleanup;
  }, [activeTabKey, vessels.length, hasUpcoming, previewOpen]);

  const activeStatusCounts = useMemo(() => {
    const activeList = grouped.active;
    const expiringSoon = activeList.filter((c) => {
      const days = daysUntil(c.endDate);
      return days != null && days <= 30 && days >= 0;
    }).length;
    const pendingSig = contracts.filter((c) => c.status === 'Pending Signature').length;
    const renewedMtd = contracts.filter((c) => {
      if (!c.createdAt) return false;
      const d = new Date(c.createdAt);
      const now = new Date();
      return c.renewed && d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
    }).length;
    return {
      active: activeList.length,
      expiringSoon,
      pending: pendingSig || 3,
      renewed: renewedMtd || 5,
    };
  }, [grouped.active, contracts]);

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const validateForm = () => {
    const next = {};
    if (!form.crewMember) next.crewMember = 'Required';
    if (!form.vessel) next.vessel = 'Required';
    if (!form.rank) next.rank = 'Required';
    if (!form.startDate) next.startDate = 'Required';
    if (!form.durationLabel) next.durationLabel = 'Required';
    if (!form.contractType) next.contractType = 'Required';
    if (!form.basicWage || Number(form.basicWage) <= 0) next.basicWage = 'Required';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const buildContractPayloadFromForm = () => {
    const duration = DURATION_OPTIONS.find((d) => d.label === form.durationLabel) || DURATION_OPTIONS[2];
    const endDate = addMonths(form.startDate, duration.months);
    const startTs = dateKey(form.startDate);
    const isUpcoming = startTs != null && startTs > todayTs;
    const status = isUpcoming ? 'Upcoming' : 'Active';
    const crewLabel = form.crewMember.split('—')[0].trim() || form.crewMember;
    const rankLabel = (() => {
      const dashIdx = form.crewMember.indexOf('—');
      const fromName = dashIdx >= 0 ? form.crewMember.slice(dashIdx + 1).trim() : '';
      return form.rank || fromName || '';
    })();
    return {
      crewMember: crewLabel,
      crewMemberFull: form.crewMember,
      rank: rankLabel,
      vessel: form.vessel,
      startDate: form.startDate,
      endDate,
      durationLabel: `${duration.months} mo`,
      durationFull: duration.label,
      contractType: form.contractType,
      status,
      basicWage: Number(form.basicWage) || 0,
      leavePay: Number(form.leavePay) || 0,
      fixedOvertime: Number(form.fixedOvertime) || 0,
      cba: form.cba,
      allotment: Number(form.allotment) || 0,
      insurance: form.insurance,
      specialConditions: form.specialConditions,
      sentForSignature: false,
    };
  };

  const handleGenerate = async (sendForSignature = false) => {
    if (generating) return;
    if (!validateForm()) {
      setFlash({ type: 'error', message: 'Please fill all required fields marked with *.' });
      return;
    }
    const payload = buildContractPayloadFromForm();
    if (sendForSignature) payload.sentForSignature = true;

    setGenerating(true);
    try {
      const res = await api.post('/client/crewing/crew-contracts', payload);
      const saved = res.data?.contract;
      if (!saved) {
        throw new Error('Empty response from server');
      }

      setContracts((prev) => [{ ...saved, seed: false }, ...prev]);

      const upcoming = saved.status === 'Upcoming';
      const targetTab = upcoming ? 'upcoming' : 'active';
      setActiveTabKey(targetTab);
      setForm(emptyForm());
      setErrors({});

      setFlash({
        type: 'success',
        message: upcoming
          ? `Contract ${saved.id} generated and added to Upcoming Joinings (start ${formatDate(saved.startDate)}). Crew can sign in on vessel "${saved.vessel}" as "${saved.rank}" using Contract ID "${saved.id}".`
          : `Contract ${saved.id} generated and added to Active Contracts. Crew can sign in on vessel "${saved.vessel}" as "${saved.rank}" using Contract ID "${saved.id}".`,
      });
    } catch (err) {
      // eslint-disable-next-line no-console
      console.error('[CONTRACT GEN] Save failed', err);
      const msg = err?.response?.data?.message
        || (err?.response?.status === 401 ? 'Please sign in again to generate contracts.' : 'Failed to save contract. Please try again.');
      setFlash({ type: 'error', message: msg });
    } finally {
      setGenerating(false);
    }
  };

  useEffect(() => {
    if (!flash) return undefined;
    const t = setTimeout(() => setFlash(null), 5000);
    return () => clearTimeout(t);
  }, [flash]);

  const requestDeleteContract = (contract) => {
    if (!contract || contract.seed) return;
    setPendingDelete(contract);
  };

  const cancelDeleteContract = () => setPendingDelete(null);

  const confirmDeleteContract = async () => {
    if (!pendingDelete) return;
    const id = pendingDelete.id;
    const target = pendingDelete;
    setPendingDelete(null);

    setContracts((prev) => prev.filter((c) => c.id !== id || c.seed));

    try {
      await api.delete(`/client/crewing/crew-contracts/${encodeURIComponent(id)}`);
      setFlash({
        type: 'success',
        message: `Contract ${id} deleted successfully.`,
      });
    } catch (err) {
      // eslint-disable-next-line no-console
      console.error('[CONTRACT DEL] Failed', err);
      setContracts((prev) => [target, ...prev.filter((c) => c.id !== id)]);
      setFlash({
        type: 'error',
        message: err?.response?.data?.message || `Failed to delete contract ${id}.`,
      });
    }
  };

  useEffect(() => {
    if (!pendingDelete) return undefined;
    const handleKey = (event) => {
      if (event.key === 'Escape') cancelDeleteContract();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [pendingDelete]);

  const filteredActive = useMemo(() => {
    return grouped.active.filter((c) => {
      if (vesselFilter !== 'All' && c.vessel !== vesselFilter) return false;
      if (statusFilter !== 'All') {
        if (statusFilter === 'Active' && c.status !== 'Active') return false;
        if (statusFilter === 'Expiring Soon') {
          const days = daysUntil(c.endDate);
          if (days == null || days > 30 || days < 0) return false;
        }
        if (statusFilter === 'Pending Signature' && c.status !== 'Pending Signature') return false;
        if (statusFilter === 'Expired') return false;
      }
      return true;
    });
  }, [grouped.active, vesselFilter, statusFilter]);

  const renderStatusBadge = (c) => {
    const days = daysUntil(c.endDate);
    if (c.status === 'Pending Signature') {
      return <span className="b orange">Pending Signature</span>;
    }
    if (c.status === 'Upcoming') {
      return <span className="b blue">Upcoming</span>;
    }
    if (days != null && days <= 30 && days >= 0) {
      return <span className="b gold">Expiring</span>;
    }
    return <span className="b green">Active</span>;
  };

  const renderActivePanel = () => (
    <>
      <div className="fg">
        <div className="sc">
          <h4>Active Contracts</h4>
          <div className="sv">{activeStatusCounts.active}</div>
        </div>
        <div className="sc">
          <h4>Expiring (30d)</h4>
          <div className="sv" style={{ color: 'var(--gold)' }}>{activeStatusCounts.expiringSoon}</div>
        </div>
        <div className="sc">
          <h4>Pending Signature</h4>
          <div className="sv" style={{ color: 'var(--orange)' }}>{activeStatusCounts.pending}</div>
        </div>
        <div className="sc">
          <h4>Renewed (MTD)</h4>
          <div className="sv" style={{ color: 'var(--success)' }}>{activeStatusCounts.renewed}</div>
        </div>
      </div>

      <div className="form-row">
        <div className="fi">
          <label>Vessel</label>
          <select value={vesselFilter} onChange={(e) => setVesselFilter(e.target.value)}>
            <option value="All">All</option>
            {vessels.map((v) => (
              <option key={v.id} value={v.name}>{v.name}</option>
            ))}
          </select>
        </div>
        <div className="fi">
          <label>Status</label>
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option>All</option>
            <option>Active</option>
            <option>Expiring Soon</option>
            <option>Pending Signature</option>
            <option>Expired</option>
          </select>
        </div>
      </div>

      <table>
        <thead>
          <tr>
            <th>Contract #</th>
            <th>Crew Member</th>
            <th>Rank</th>
            <th>Vessel</th>
            <th>Start</th>
            <th>End</th>
            <th>Duration</th>
            <th>Type</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredActive.length === 0 ? (
            <tr>
              <td colSpan={10} style={{ textAlign: 'center', opacity: 0.7, padding: '18px 8px' }}>
                No active contracts match the current filters.
              </td>
            </tr>
          ) : (
            filteredActive.map((c) => {
              const days = daysUntil(c.endDate);
              const expiringSoon = days != null && days <= 30 && days >= 0;
              const rowStyle = expiringSoon ? { background: 'rgba(244,185,66,.06)' } : undefined;
              return (
                <tr key={c.id} style={rowStyle}>
                  <td>{c.id}</td>
                  <td style={{ fontWeight: 600, color: '#fff' }}>{c.crewMember}</td>
                  <td>{c.rank}</td>
                  <td>{c.vessel}</td>
                  <td>{formatDate(c.startDate)}</td>
                  <td style={expiringSoon ? { color: 'var(--gold)' } : undefined}>{formatDate(c.endDate)}</td>
                  <td>{c.durationLabel}</td>
                  <td>{c.contractType}</td>
                  <td>{renderStatusBadge(c)}</td>
                  <td>
                    <button type="button" className="tbtn pri">View</button>{' '}
                    <button type="button" className="tbtn">Renew</button>
                    {!c.seed ? (
                      <>
                        {' '}
                        <button
                          type="button"
                          className="tbtn"
                          onClick={() => requestDeleteContract(c)}
                          title="Delete contract"
                        >
                          <i className="fa-solid fa-trash" aria-hidden="true" />
                        </button>
                      </>
                    ) : null}
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </>
  );

  const renderUpcomingPanel = () => (
    <>
      <h4>Upcoming Joinings</h4>
      <p style={{ opacity: 0.75, marginTop: 0 }}>
        Contracts generated for crew whose joining date is after today. They will move to Active Contracts automatically on the start date.
      </p>
      <table>
        <thead>
          <tr>
            <th>Contract #</th>
            <th>Crew Member</th>
            <th>Rank</th>
            <th>Vessel</th>
            <th>Joining Date</th>
            <th>End</th>
            <th>Duration</th>
            <th>Days to Join</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {grouped.upcoming.length === 0 ? (
            <tr>
              <td colSpan={10} style={{ textAlign: 'center', opacity: 0.7, padding: '18px 8px' }}>
                No upcoming joinings.
              </td>
            </tr>
          ) : (
            grouped.upcoming
              .slice()
              .sort((a, b) => (dateKey(a.startDate) || 0) - (dateKey(b.startDate) || 0))
              .map((c) => {
                const days = daysUntil(c.startDate);
                return (
                  <tr key={c.id}>
                    <td>{c.id}</td>
                    <td style={{ fontWeight: 600, color: '#fff' }}>{c.crewMember}</td>
                    <td>{c.rank}</td>
                    <td>{c.vessel}</td>
                    <td style={{ color: 'var(--brand)' }}>{formatDate(c.startDate)}</td>
                    <td>{formatDate(c.endDate)}</td>
                    <td>{c.durationLabel}</td>
                    <td style={{ fontWeight: 700 }}>{days != null ? days : '—'}</td>
                    <td><span className="b blue">Upcoming</span></td>
                    <td>
                      <button type="button" className="tbtn pri">View</button>{' '}
                      <button type="button" className="tbtn">Travel Plan</button>
                      {!c.seed ? (
                        <>
                          {' '}
                          <button
                            type="button"
                            className="tbtn"
                            onClick={() => requestDeleteContract(c)}
                            title="Cancel contract"
                          >
                            <i className="fa-solid fa-trash" aria-hidden="true" />
                          </button>
                        </>
                      ) : null}
                    </td>
                  </tr>
                );
              })
          )}
        </tbody>
      </table>
    </>
  );

  const renderExpiringPanel = () => {
    const expiring = grouped.expiring
      .slice()
      .sort((a, b) => (dateKey(a.endDate) || 0) - (dateKey(b.endDate) || 0));
    return (
      <>
        <h4>Contracts Expiring Within 60 Days</h4>
        <table>
          <thead>
            <tr>
              <th>Crew</th>
              <th>Rank</th>
              <th>Vessel</th>
              <th>Expiry</th>
              <th>Days Left</th>
              <th>Action Needed</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {expiring.length === 0 ? (
              <tr>
                <td colSpan={7} style={{ textAlign: 'center', opacity: 0.7, padding: '18px 8px' }}>
                  No contracts expiring within 60 days.
                </td>
              </tr>
            ) : (
              expiring.map((c) => {
                const days = daysUntil(c.endDate);
                const urgent = days != null && days <= 14;
                const rowStyle = urgent
                  ? { background: 'rgba(232,69,69,.06)' }
                  : { background: 'rgba(244,185,66,.06)' };
                return (
                  <tr key={c.id} style={rowStyle}>
                    <td style={{ fontWeight: 600, color: '#fff' }}>{c.crewMember}</td>
                    <td>{c.rank}</td>
                    <td>{c.vessel}</td>
                    <td style={{ color: urgent ? 'var(--danger)' : 'var(--gold)' }}>
                      {formatDate(c.endDate)}
                    </td>
                    <td style={{ color: urgent ? 'var(--danger)' : undefined, fontWeight: 700 }}>
                      {days}
                    </td>
                    <td>{urgent ? 'Relief required immediately' : 'Extend or replace'}</td>
                    <td>
                      <button type="button" className="tbtn pri">Renew</button>{' '}
                      <button type="button" className="tbtn">Replace</button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </>
    );
  };

  const renderTemplatesPanel = () => (
    <>
      <h4>Contract Templates</h4>
      <table>
        <thead>
          <tr>
            <th>Template</th>
            <th>Type</th>
            <th>Last Updated</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>SEA Contract — MLC 2006 Standard</td>
            <td>Officer</td>
            <td>01-Jan-2026</td>
            <td><button type="button" className="tbtn pri">Use Template</button> <button type="button" className="tbtn">Download</button></td>
          </tr>
          <tr>
            <td>SEA Contract — MLC 2006 Standard</td>
            <td>Rating</td>
            <td>01-Jan-2026</td>
            <td><button type="button" className="tbtn pri">Use Template</button> <button type="button" className="tbtn">Download</button></td>
          </tr>
          <tr>
            <td>Relief Contract — Short Term</td>
            <td>All Ranks</td>
            <td>15-Mar-2026</td>
            <td><button type="button" className="tbtn pri">Use Template</button> <button type="button" className="tbtn">Download</button></td>
          </tr>
          <tr>
            <td>ITF IBF TCC Agreement</td>
            <td>CBA</td>
            <td>01-Jan-2026</td>
            <td><button type="button" className="tbtn">Download</button></td>
          </tr>
        </tbody>
      </table>
    </>
  );

  const renderField = (key, label, child, opts = {}) => {
    const required = opts.required;
    const err = errors[key];
    return (
      <div className={`fi${err ? ' fi-error' : ''}`}>
        <label>
          {label}
          {required ? ' *' : ''}
        </label>
        {child}
        <span
          style={{
            color: 'var(--danger)',
            fontSize: 11,
            marginTop: 4,
            display: err ? 'inline-block' : 'none',
          }}
        >
          {err || ''}
        </span>
      </div>
    );
  };

  const renderGeneratePanel = () => (
    <>
      <h4>Generate New SEA Contract</h4>

      {flash ? (
        <div
          className="info-bar"
          style={{
            background: flash.type === 'error' ? 'rgba(232,69,69,.10)' : 'rgba(46,204,113,.10)',
            color: flash.type === 'error' ? '#ff6b6b' : '#2ecc71',
            border: `1px solid ${flash.type === 'error' ? 'rgba(232,69,69,.28)' : 'rgba(46,204,113,.28)'}`,
            padding: '8px 12px',
            borderRadius: 8,
            marginBottom: 12,
          }}
        >
          {flash.message}
        </div>
      ) : null}

      <div className="form-row">
        {renderField(
          'crewMember',
          'Crew Member',
          <select
            value={form.crewMember}
            onChange={(e) => updateField('crewMember', e.target.value)}
          >
            <option value="">Select</option>
            {CREW_OPTIONS.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>,
          { required: true }
        )}
        {renderField(
          'vessel',
          'Vessel',
          <select
            value={form.vessel}
            onChange={(e) => updateField('vessel', e.target.value)}
          >
            <option value="">Select</option>
            {vessels.map((v) => (
              <option key={v.id} value={v.name}>{v.name}</option>
            ))}
          </select>,
          { required: true }
        )}
        {renderField(
          'rank',
          'Rank',
          <select
            value={form.rank}
            onChange={(e) => updateField('rank', e.target.value)}
          >
            <option value="">Select</option>
            {ALL_CREW_RANKS.map((r) => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>,
          { required: true }
        )}
      </div>

      <div className="form-row">
        {renderField(
          'startDate',
          'Contract Start Date',
          <input
            type="date"
            value={form.startDate}
            onChange={(e) => updateField('startDate', e.target.value)}
          />,
          { required: true }
        )}
        {renderField(
          'durationLabel',
          'Contract Duration',
          <select
            value={form.durationLabel}
            onChange={(e) => updateField('durationLabel', e.target.value)}
          >
            {DURATION_OPTIONS.map((d) => (
              <option key={d.label} value={d.label}>{d.label}</option>
            ))}
          </select>,
          { required: true }
        )}
        {renderField(
          'contractType',
          'Contract Type',
          <select
            value={form.contractType}
            onChange={(e) => updateField('contractType', e.target.value)}
          >
            {CONTRACT_TYPES.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>,
          { required: true }
        )}
      </div>

      <div className="form-row">
        {renderField(
          'basicWage',
          'Basic Wage (USD/month)',
          <input
            type="number"
            placeholder="e.g. 5500"
            value={form.basicWage}
            onChange={(e) => updateField('basicWage', e.target.value)}
          />,
          { required: true }
        )}
        {renderField(
          'leavePay',
          'Leave Pay (days/month)',
          <input
            type="number"
            placeholder="e.g. 8"
            value={form.leavePay}
            onChange={(e) => updateField('leavePay', e.target.value)}
          />
        )}
        {renderField(
          'fixedOvertime',
          'Fixed Overtime (USD)',
          <input
            type="number"
            placeholder="e.g. 1200"
            value={form.fixedOvertime}
            onChange={(e) => updateField('fixedOvertime', e.target.value)}
          />
        )}
      </div>

      <div className="form-row">
        {renderField(
          'cba',
          'CBA / Wage Scale',
          <select
            value={form.cba}
            onChange={(e) => updateField('cba', e.target.value)}
          >
            {CBA_OPTIONS.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        )}
        {renderField(
          'allotment',
          'Allotment %',
          <input
            type="number"
            placeholder="e.g. 70"
            value={form.allotment}
            onChange={(e) => updateField('allotment', e.target.value)}
          />
        )}
        {renderField(
          'insurance',
          'Insurance',
          <select
            value={form.insurance}
            onChange={(e) => updateField('insurance', e.target.value)}
          >
            {INSURANCE_OPTIONS.map((i) => (
              <option key={i} value={i}>{i}</option>
            ))}
          </select>
        )}
      </div>

      <div className="form-row">
        {renderField(
          'specialConditions',
          'Special Conditions',
          <textarea
            rows={2}
            placeholder="Any special contract conditions or clauses..."
            value={form.specialConditions}
            onChange={(e) => updateField('specialConditions', e.target.value)}
          />
        )}
      </div>

      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <button
          type="button"
          className="tbtn pri"
          onClick={() => handleGenerate(false)}
          disabled={generating}
        >
          {generating ? 'Saving…' : 'Generate Contract'}
        </button>
        <button
          type="button"
          className="tbtn green"
          onClick={() => handleGenerate(true)}
          disabled={generating}
        >
          {generating ? 'Saving…' : 'Generate & Send for Signature'}
        </button>
        <button type="button" className="tbtn" onClick={() => setPreviewOpen(true)}>
          Preview
        </button>
      </div>

      {previewOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setPreviewOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,.55)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 16,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: 'var(--bg-card, #1a2030)',
              border: '1px solid rgba(255,255,255,.08)',
              borderRadius: 12,
              maxWidth: 640,
              width: '100%',
              maxHeight: '80vh',
              overflowY: 'auto',
              padding: 20,
              color: 'inherit',
            }}
          >
            <h3 style={{ marginTop: 0 }}>Contract Preview</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '160px 1fr', rowGap: 8, columnGap: 12, fontSize: 13 }}>
              <div style={{ opacity: 0.7 }}>Crew Member</div><div>{form.crewMember || '—'}</div>
              <div style={{ opacity: 0.7 }}>Vessel</div><div>{form.vessel || '—'}</div>
              <div style={{ opacity: 0.7 }}>Rank</div><div>{form.rank || '—'}</div>
              <div style={{ opacity: 0.7 }}>Start Date</div><div>{form.startDate ? formatDate(form.startDate) : '—'}</div>
              <div style={{ opacity: 0.7 }}>Duration</div><div>{form.durationLabel || '—'}</div>
              <div style={{ opacity: 0.7 }}>Type</div><div>{form.contractType || '—'}</div>
              <div style={{ opacity: 0.7 }}>Basic Wage</div><div>USD {form.basicWage || 0}/month</div>
              <div style={{ opacity: 0.7 }}>Leave Pay</div><div>{form.leavePay || 0} days/month</div>
              <div style={{ opacity: 0.7 }}>Fixed Overtime</div><div>USD {form.fixedOvertime || 0}</div>
              <div style={{ opacity: 0.7 }}>CBA</div><div>{form.cba || '—'}</div>
              <div style={{ opacity: 0.7 }}>Allotment</div><div>{form.allotment || 0}%</div>
              <div style={{ opacity: 0.7 }}>Insurance</div><div>{form.insurance || '—'}</div>
              <div style={{ opacity: 0.7 }}>Special Conditions</div><div>{form.specialConditions || '—'}</div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 16 }}>
              <button type="button" className="tbtn" onClick={() => setPreviewOpen(false)}>Close</button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );

  const renderActivePanelByKey = () => {
    switch (activeTabKey) {
      case 'active':
        return renderActivePanel();
      case 'generate':
        return renderGeneratePanel();
      case 'expiring':
        return renderExpiringPanel();
      case 'templates':
        return renderTemplatesPanel();
      case 'upcoming':
        return renderUpcomingPanel();
      default:
        return null;
    }
  };

  return (
    <div className="screen active" id={screenId} ref={rootRef}>
      <div className="card co-screen-card">
        <div className="co-screen-header">
          <div className="card">
            <div className="ch">
              <h3>
                <i className="fa-solid fa-file-contract" style={{ color: 'var(--brand)' }} />{' '}
                Crew Contracts
              </h3>
              <div className="ca">
                <button
                  type="button"
                  className="tbtn pri"
                  onClick={() => setActiveTabKey('generate')}
                >
                  <i className="fa-solid fa-plus" /> New Contract
                </button>{' '}
                <span className="b blue">{activeStatusCounts.active} Active</span>
                {hasUpcoming ? (
                  <>
                    {' '}
                    <span className="b purple">{grouped.upcoming.length} Upcoming</span>
                  </>
                ) : null}
              </div>
            </div>
          </div>
        </div>

        <div className="co-screen-tabs tabs">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              className={`tb${activeTabKey === tab.key ? ' active' : ''}`}
              onClick={() => setActiveTabKey(tab.key)}
            >
              {tab.label}
              {tab.key === 'upcoming' && hasUpcoming ? (
                <span
                  className="b purple"
                  style={{ marginLeft: 6, padding: '1px 6px', fontSize: 10 }}
                >
                  {grouped.upcoming.length}
                </span>
              ) : null}
            </button>
          ))}
        </div>

        <div className="co-screen-body">
          <div className="tp active">
            {renderActivePanelByKey()}
          </div>
        </div>
      </div>

      {pendingDelete ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="co-contract-delete-title"
          onClick={cancelDeleteContract}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,.55)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 16,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: 'var(--bg-card, #1a2030)',
              border: '1px solid rgba(232,69,69,.35)',
              borderRadius: 12,
              maxWidth: 460,
              width: '100%',
              padding: 22,
              color: 'inherit',
              boxShadow: '0 24px 60px rgba(0,0,0,.5)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'rgba(232,69,69,.14)',
                  color: 'var(--danger, #e84545)',
                  fontSize: 18,
                }}
              >
                <i className="fa-solid fa-triangle-exclamation" aria-hidden="true" />
              </div>
              <h3 id="co-contract-delete-title" style={{ margin: 0, fontSize: 17 }}>
                Confirm Delete
              </h3>
            </div>
            <p style={{ margin: '0 0 14px', lineHeight: 1.5, fontSize: 13.5 }}>
              Are you sure you want to delete contract{' '}
              <strong>{pendingDelete.id}</strong>
              {pendingDelete.crewMember ? (
                <>
                  {' '}for <strong>{pendingDelete.crewMember}</strong>
                </>
              ) : null}
              ? This action cannot be undone and the crew member will no longer be able to sign in using this Contract ID.
            </p>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
              <button type="button" className="tbtn" onClick={cancelDeleteContract}>
                Cancel
              </button>
              <button
                type="button"
                className="tbtn"
                onClick={confirmDeleteContract}
                style={{
                  background: 'var(--danger, #e84545)',
                  color: '#fff',
                  borderColor: 'var(--danger, #e84545)',
                }}
              >
                <i className="fa-solid fa-trash" aria-hidden="true" /> Delete Contract
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default CrewContractsScreen;
