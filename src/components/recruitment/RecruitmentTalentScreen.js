/**
 * STEP 24 — Shared Recruitment & Talent screen
 *
 * Used by: Senior Officer / Officer / HR Director (write),
 * Crew Manager (read)
 *
 * Pipeline Overview / Candidate Review / Onboarding → GET /api/recruitment
 * Open Positions → GET /api/recruitment?status=open
 * Add Candidate → POST /api/recruitment (existing Officer UI write; not invented)
 */
import React, { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import {
  loadRecruitmentDashboard,
  loadOpenPositions,
  createCandidateRecord,
} from '../../services/recruitmentWiring';

const PRESET_SECTIONS = {
  full: [
    { id: 'pipeline', label: 'Pipeline Overview' },
    { id: 'open', label: 'Open Positions' },
    { id: 'review', label: 'Candidate Review' },
    { id: 'onboarding', label: 'Onboarding' },
    { id: 'add', label: 'Add Candidate' },
  ],
  writer: [
    { id: 'pipeline', label: 'Pipeline Overview' },
    { id: 'open', label: 'Open Positions' },
    { id: 'review', label: 'Candidate Review' },
    { id: 'onboarding', label: 'Onboarding' },
    { id: 'add', label: 'Add Candidate' },
  ],
  reader: [
    { id: 'pipeline', label: 'Pipeline Overview' },
    { id: 'open', label: 'Open Positions' },
    { id: 'review', label: 'Candidate Review' },
    { id: 'onboarding', label: 'Onboarding' },
  ],
};

const OPEN_STAGES = ['applied', 'screening', 'interview', 'offer'];
const ONBOARDING_STAGES = ['offer', 'accepted'];
const TABLE_COLUMNS = ['Candidate ID', 'Candidate', 'Rank', 'Email', 'Stage', 'Interview', 'Source'];

const emptyCandidate = {
  firstName: '',
  lastName: '',
  fullName: '',
  email: '',
  phone: '',
  rank: '',
  nationality: '',
  dateOfBirth: '',
  source: '',
  notes: '',
};

const inputStyle = () => ({
  width: '100%',
  minWidth: 180,
  padding: '8px 10px',
  borderRadius: 6,
  border: '1px solid var(--border, #cbd5e1)',
  background: 'var(--surface, #fff)',
  color: 'inherit',
});

function Stat({ name, value, color }) {
  return (
    <div className="sc" style={{ minWidth: 140, flex: '1 1 140px' }}>
      <div className="sl">{name}</div>
      <div className="sv" style={color ? { color } : undefined}>{value}</div>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <label style={{ display: 'flex', flexDirection: 'column', gap: 6, minWidth: 180, flex: '1 1 220px' }}>
      <span style={{ fontSize: 12, fontWeight: 600 }}>{label}</span>
      {children}
    </label>
  );
}

function Badge({ tone, children }) {
  const cls = tone === 'gn' ? 'b b-green' : tone === 'yl' ? 'b b-gold' : tone === 'rd' ? 'b b-red' : 'b b-blue';
  return <span className={cls}>{children}</span>;
}

function Btn({ tone, icon, disabled, onClick, children }) {
  const cls = tone === 'p' ? 'tbtn pri' : 'tbtn';
  return (
    <button type="button" className={cls} disabled={disabled} onClick={onClick}>
      {icon ? <i className={`fa-solid ${icon}`} /> : null} {children}
    </button>
  );
}

function Table({ columns, rows, empty }) {
  return (
    <div className="tw" style={{ overflowX: 'auto' }}>
      <table>
        <thead>
          <tr>{columns.map((col) => <th key={col}>{col}</th>)}</tr>
        </thead>
        <tbody>
          {!rows.length ? (
            <tr>
              <td colSpan={columns.length} style={{ textAlign: 'center', padding: 16, color: 'var(--text2, #64748b)' }}>
                {empty}
              </td>
            </tr>
          ) : rows.map((row) => (
            <tr key={row.key}>{row.cells.map((cell, i) => <td key={i}>{cell}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function stageTone(stage) {
  const s = String(stage || '').toLowerCase();
  if (s === 'accepted' || s === 'offer') return 'gn';
  if (s === 'interview' || s === 'screening') return 'yl';
  if (s === 'rejected') return 'rd';
  return 'bl';
}

function formatDate(value) {
  if (!value) return '—';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return String(value);
  return d.toLocaleDateString(undefined, { day: '2-digit', month: 'short', year: 'numeric' });
}

function candidateRows(items) {
  return (items || []).map((row) => {
    const id = row.id || row._id || '';
    return {
      key: id,
      cells: [
        id || '—',
        row.fullName || `${row.firstName || ''} ${row.lastName || ''}`.trim() || '—',
        row.rank || row.screening?.positionApplied || '—',
        row.email || '—',
        <Badge key="st" tone={stageTone(row.stage)}>{row.stage || '—'}</Badge>,
        row.interview?.scheduledAt ? formatDate(row.interview.scheduledAt) : '—',
        row.source || '—',
      ],
    };
  });
}

export default function RecruitmentTalentScreen({
  canWrite = false,
  preset = 'full',
  embedded = false,
  title = 'Recruitment & Talent',
  subtitle = 'Shared GET/POST /api/recruitment — same Candidate records across Senior Officer, Officer, HR Director, and Crew Manager',
}) {
  const sections = (canWrite ? PRESET_SECTIONS[preset] : PRESET_SECTIONS.reader)
    || PRESET_SECTIONS.full;
  const [section, setSection] = useState(sections[0]?.id || 'pipeline');
  const [payload, setPayload] = useState(null);
  const [openPayload, setOpenPayload] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState(emptyCandidate);
  const [lastSavedId, setLastSavedId] = useState('');

  const refresh = useCallback(async (tab = section) => {
    setLoading(true);
    try {
      if (tab === 'open') {
        const open = await loadOpenPositions();
        setOpenPayload(open);
      } else {
        const dash = await loadRecruitmentDashboard();
        setPayload(dash);
      }
    } catch (err) {
      console.error('[Recruitment] load failed', err);
      toast.error(err?.response?.data?.error || err?.response?.data?.message || 'Failed to load recruitment data');
    } finally {
      setLoading(false);
    }
  }, [section]);

  useEffect(() => {
    refresh(section);
  }, [refresh, section]);

  const stats = payload?.stats || {};
  const pipeline = payload?.pipeline || payload?.records || [];
  const review = pipeline;
  const onboarding = (payload?.onboarding || []).filter((row) =>
    ONBOARDING_STAGES.includes(String(row.stage || '').toLowerCase())
  );
  const openRecords = (openPayload?.records || openPayload?.open || []).filter((row) =>
    OPEN_STAGES.includes(String(row.stage || '').toLowerCase()) && !row.archived
  );
  const openPositions = openPayload?.openPositions || [];

  const handleSave = async () => {
    if (!canWrite) {
      toast.error('Read-only role cannot write recruitment data');
      return;
    }
    const firstName = String(form.firstName || '').trim();
    const lastName = String(form.lastName || '').trim();
    const fullName = String(form.fullName || `${firstName} ${lastName}`).trim();
    const email = String(form.email || '').trim();
    if (!firstName || !lastName) {
      toast.error('First Name and Last Name are required');
      return;
    }
    if (!fullName) {
      toast.error('Name is required');
      return;
    }
    if (!email) {
      toast.error('Email is required');
      return;
    }
    if (!String(form.phone || '').trim()) {
      toast.error('Phone is required');
      return;
    }
    if (!String(form.rank || '').trim()) {
      toast.error('Rank is required');
      return;
    }
    if (!String(form.nationality || '').trim()) {
      toast.error('Nationality is required');
      return;
    }
    if (!form.dateOfBirth) {
      toast.error('Date of Birth is required');
      return;
    }
    setSaving(true);
    try {
      const saved = await createCandidateRecord({
        ...form,
        firstName,
        lastName,
        fullName,
        email,
        stage: 'applied',
      });
      const savedId = saved?.id || saved?._id || '';
      if (savedId) setLastSavedId(String(savedId));
      toast.success(
        savedId
          ? `Candidate saved — ID ${savedId} — stage = Applied`
          : 'Candidate saved — stage = Applied'
      );
      setForm(emptyCandidate);
      await refresh('pipeline');
      setSection('pipeline');
    } catch (err) {
      toast.error(err?.response?.data?.error || err?.response?.data?.message || 'Failed to save candidate');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className={embedded ? '' : 'card'} style={embedded ? undefined : { padding: 16 }}>
      {!embedded && (
        <div className="sh" style={{ marginBottom: 12 }}>
          <div>
            <h2>{title}</h2>
            <div className="sub">{subtitle}</div>
          </div>
        </div>
      )}
      {embedded && (
        <div style={{ marginBottom: 12 }}>
          <h3 style={{ margin: 0 }}>{title}</h3>
          <p style={{ color: 'var(--text2, #64748b)', fontSize: 13, marginTop: 4 }}>{subtitle}</p>
        </div>
      )}

      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 14 }}>
        {sections.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={`tb ${section === tab.id ? 'active' : ''}`}
            onClick={() => setSection(tab.id)}
            style={{
              padding: '8px 12px',
              borderRadius: 6,
              border: section === tab.id ? '1px solid var(--brand, #2563eb)' : '1px solid var(--border, #cbd5e1)',
              background: section === tab.id ? 'rgba(37,99,235,.08)' : 'transparent',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            {tab.label}
          </button>
        ))}
        <Btn icon="fa-rotate" onClick={() => refresh(section)}>Refresh</Btn>
      </div>

      {lastSavedId ? (
        <div className="card" style={{ padding: 12, marginBottom: 12, borderColor: 'var(--brand, #2563eb)' }}>
          <strong>Saved Candidate ID:</strong>{' '}
          <code style={{ fontSize: 13 }}>{lastSavedId}</code>
          <span style={{ marginLeft: 8, color: 'var(--text2, #64748b)', fontSize: 12 }}>
            Same ID is visible in HR Director, Crew Manager, Senior Officer, and Officer Pipeline Overview.
          </span>
        </div>
      ) : null}

      {loading && ((section === 'open' && !openPayload) || (section !== 'open' && !payload)) ? (
        <div className="card" style={{ padding: 20 }}>
          {section === 'open'
            ? 'Loading Open Positions from GET /api/recruitment?status=open…'
            : 'Loading Recruitment from GET /api/recruitment…'}
        </div>
      ) : (
        <>
          {section === 'pipeline' && (
            <div className="card">
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 16 }}>
                <Stat name="Pipeline" value={stats.total || pipeline.length || 0} color="var(--brand, #2563eb)" />
                <Stat name="Open" value={stats.open || 0} color="#2563eb" />
                <Stat name="Interviews" value={stats.interviews || 0} color="#ca8a04" />
                <Stat name="Onboarding" value={stats.onboarding || 0} color="#16a34a" />
              </div>
              <h3>Pipeline Overview</h3>
              <p style={{ color: 'var(--text2, #64748b)', fontSize: 13 }}>GET /api/recruitment — same Candidate collection across connected portals.</p>
              <Table
                columns={TABLE_COLUMNS}
                rows={candidateRows(pipeline)}
                empty="No recruitment pipeline records yet"
              />
            </div>
          )}

          {section === 'open' && (
            <div className="card">
              <h3>Open Positions</h3>
              <p style={{ color: 'var(--text2, #64748b)', fontSize: 13 }}>GET /api/recruitment?status=open — applied, screening, interview, and offer only.</p>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 16 }}>
                {openPositions.length ? openPositions.map((pos) => (
                  <Stat
                    key={pos.position}
                    name={pos.position}
                    value={pos.openings}
                    color="var(--brand, #2563eb)"
                  />
                )) : <Stat name="Open positions" value={openRecords.length} />}
              </div>
              <Table
                columns={TABLE_COLUMNS}
                rows={candidateRows(openRecords)}
                empty="No open recruitment positions"
              />
            </div>
          )}

          {section === 'review' && (
            <div className="card">
              <h3>Candidate Review</h3>
              <p style={{ color: 'var(--text2, #64748b)', fontSize: 13 }}>GET /api/recruitment — candidate information from the shared Candidate collection.</p>
              <Table
                columns={TABLE_COLUMNS}
                rows={candidateRows(review)}
                empty="No candidate records"
              />
            </div>
          )}

          {section === 'onboarding' && (
            <div className="card">
              <h3>Onboarding</h3>
              <p style={{ color: 'var(--text2, #64748b)', fontSize: 13 }}>GET /api/recruitment — offer and accepted candidates.</p>
              <Table
                columns={TABLE_COLUMNS}
                rows={candidateRows(onboarding)}
                empty="No onboarding records"
              />
            </div>
          )}

          {section === 'add' && canWrite && (
            <div className="card">
              <h3>Add Candidate</h3>
              <p style={{ color: 'var(--text2, #64748b)', fontSize: 13 }}>
                Existing write control — POST /api/recruitment. Creates a Candidate at stage applied. Nested Interview is stored on the same record.
              </p>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 12 }}>
                <Field label="First Name *">
                  <input style={inputStyle()} value={form.firstName} onChange={(e) => setForm((p) => ({ ...p, firstName: e.target.value }))} />
                </Field>
                <Field label="Last Name *">
                  <input style={inputStyle()} value={form.lastName} onChange={(e) => setForm((p) => ({ ...p, lastName: e.target.value }))} />
                </Field>
                <Field label="Full Name">
                  <input style={inputStyle()} value={form.fullName} onChange={(e) => setForm((p) => ({ ...p, fullName: e.target.value }))} placeholder="Optional if first+last set" />
                </Field>
                <Field label="Email *">
                  <input style={inputStyle()} type="email" value={form.email} onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))} />
                </Field>
                <Field label="Phone *">
                  <input style={inputStyle()} value={form.phone} onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))} />
                </Field>
                <Field label="Rank *">
                  <input style={inputStyle()} value={form.rank} onChange={(e) => setForm((p) => ({ ...p, rank: e.target.value }))} placeholder="e.g. C/O, AB" />
                </Field>
                <Field label="Nationality *">
                  <input style={inputStyle()} value={form.nationality} onChange={(e) => setForm((p) => ({ ...p, nationality: e.target.value }))} />
                </Field>
                <Field label="Date of Birth *">
                  <input style={inputStyle()} type="date" value={form.dateOfBirth} onChange={(e) => setForm((p) => ({ ...p, dateOfBirth: e.target.value }))} />
                </Field>
                <Field label="Source">
                  <input style={inputStyle()} value={form.source} onChange={(e) => setForm((p) => ({ ...p, source: e.target.value }))} placeholder="Agency / referral" />
                </Field>
                <Field label="Notes">
                  <textarea style={{ ...inputStyle(), minHeight: 72 }} value={form.notes} onChange={(e) => setForm((p) => ({ ...p, notes: e.target.value }))} />
                </Field>
              </div>
              <div style={{ marginTop: 16 }}>
                <Btn tone="p" icon="fa-floppy-disk" disabled={saving} onClick={handleSave}>
                  {saving ? 'Saving…' : 'Save Candidate'}
                </Btn>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
