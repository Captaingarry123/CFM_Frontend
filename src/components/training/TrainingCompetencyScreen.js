/**
 * STEP 22 — Shared Training & Competency screen
 *
 * Used by: Officer / Master / HOD (write),
 * DPA, HR Director, Crew Manager, Crew Superintendent,
 * Senior Officer, Coordinator (read)
 *
 * Training Overview / Enrollment & Matrix / Training Matrix / Scheduled / Records
 *   → GET /api/training
 * Pending Approval → GET /api/training?status=pending
 * Familiarization History → GET /api/training?includeHistory=true
 * Register Training / Records / Schedule New Training → POST /api/training
 */
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import useLiveSocketRefresh from '../../hooks/useLiveSocketRefresh';
import { TRAINING_REFRESH_EVENTS, LIVE_REFRESH_DEBOUNCE_MS } from '../../services/socket';
import LiveSocketBadge from '../common/LiveSocketBadge';
import toast from 'react-hot-toast';
import ScreenTabs from '../shared/ScreenTabs';
import {
  loadTraining,
  createTrainingRecord,
  formatDate,
  statusTone,
  statusLabel,
  costOf,
  courseOf,
  providerOf,
} from '../../services/trainingWiring';

const PRESET_SECTIONS = {
  full: [
    { id: 'overview', label: 'Training Overview' },
    { id: 'register', label: 'Register Training' },
    { id: 'enrollment', label: 'Enrollment & Matrix' },
    { id: 'matrix', label: 'Training Matrix' },
    { id: 'pending', label: 'Pending Approval' },
    { id: 'scheduled', label: 'Scheduled' },
    { id: 'records', label: 'Records' },
    { id: 'schedule-new', label: 'Schedule New Training' },
    { id: 'compliance', label: 'Compliance Matrix' },
    { id: 'familiarization', label: 'Familiarization & Eval' },
    { id: 'competency', label: 'Competency Management' },
  ],
  'officer-schedule': [
    { id: 'overview', label: 'Training Overview' },
    { id: 'register', label: 'Register Training' },
    { id: 'enrollment', label: 'Enrollment & Matrix' },
    { id: 'scheduled', label: 'Training Calendar' },
    { id: 'schedule-new', label: 'Schedule New Training' },
    { id: 'records', label: 'Records' },
    { id: 'compliance', label: 'Compliance Matrix' },
  ],
  'officer-eval': [
    { id: 'familiarization', label: 'Familiarization & Eval' },
  ],
  assistant: [
    { id: 'overview', label: 'Training Overview' },
    { id: 'register', label: 'Register Training' },
    { id: 'enrollment', label: 'Enrollment & Matrix' },
  ],
  manager: [
    { id: 'matrix', label: 'Training Matrix' },
    { id: 'pending', label: 'Pending Approval' },
    { id: 'scheduled', label: 'Scheduled' },
    { id: 'records', label: 'Records' },
  ],
  competency: [
    { id: 'competency', label: 'Competency Management' },
  ],
  dpa: [
    { id: 'overview', label: 'Overview' },
    { id: 'matrix', label: 'Training Matrix' },
    { id: 'records', label: 'Records' },
  ],
  hr: [
    { id: 'overview', label: 'Overview' },
    { id: 'matrix', label: 'STCW Matrix' },
    { id: 'scheduled', label: 'Training Calendar' },
  ],
};

const COURSES = [
  'BST (Basic Safety Training)',
  'BST Refresher',
  'AFF (Advanced Fire Fighting)',
  'AFF Refresher',
  'MFA (Medical First Aid)',
  'SSO (Ship Security Officer)',
  'ECDIS Generic',
  'ECDIS Type-Specific',
  'BRM',
  'ERM',
  'Tanker Familiarization',
];

const emptyRegister = {
  crewMember: '',
  course: 'ECDIS Type-Specific',
  institute: '',
  completionDate: '',
  certificateNumber: '',
  expiryDate: '',
  grade: 'Pass',
  notes: '',
};

const emptySchedule = {
  crewMember: '',
  trainingCategory: 'STCW Mandatory (BST, AFF, MFA)',
  course: '',
  provider: 'Manila Training Center',
  startDate: '',
  duration: '3 days',
  cost: '',
  notes: '',
};

const emptyRecord = {
  crewMember: '',
  course: 'ECDIS Generic',
  provider: '',
  completionDate: '',
  result: 'Pass',
  certificateNumber: '',
  expiryDate: '',
};

const emptyFam = {
  crewMember: '',
  crewRank: 'Chief Officer',
  vesselName: '',
  familiarizationType: 'Vessel Familiarization',
  joinDate: '',
  notes: '',
};

const emptyAssess = {
  crewMember: '',
  crewRank: 'Master',
  vesselName: '',
  assessmentType: 'Initial (New Joiner)',
  competencyArea: 'ECDIS',
  assessedBy: '',
};

const emptyEnrollment = {
  crewMember: 'Bosun Fernandes — AFF Refresher due',
  course: 'BST Refresher',
  institute: 'MERI Mumbai',
  preferredDate: '',
  budgetEstimate: '',
  notes: '',
};

const ENROLL_CREW = [
  'Bosun Fernandes — AFF Refresher due',
  'Capt. A. Mehta — ECDIS Type-Specific due',
  'C/O R. Desai — BST Refresher due',
  '2/E Ramesh K. — MFA Refresher due',
  'AB D. Nair — PST Refresher due',
];

const INSTITUTES = [
  'MERI Mumbai',
  'MMTI Mumbai',
  'Tolani Maritime Institute',
  'Great Eastern Academy',
  'Manila Training Center',
];

function Badge({ tone = 'gy', children }) {
  const colors = {
    gn: { bg: 'rgba(34,197,94,.15)', color: '#16a34a' },
    yl: { bg: 'rgba(234,179,8,.15)', color: '#ca8a04' },
    rd: { bg: 'rgba(239,68,68,.15)', color: '#dc2626' },
    bl: { bg: 'rgba(59,130,246,.15)', color: '#2563eb' },
    gy: { bg: 'rgba(148,163,184,.2)', color: '#64748b' },
  };
  const c = colors[tone] || colors.gy;
  return (
    <span
      style={{
        display: 'inline-block',
        padding: '2px 8px',
        borderRadius: 4,
        fontSize: 11,
        fontWeight: 600,
        background: c.bg,
        color: c.color,
      }}
    >
      {children}
    </span>
  );
}

function Btn({ tone = 's', icon, disabled, onClick, children }) {
  const styles = {
    p: { background: 'var(--brand, #2E7D32)', color: '#fff', border: '1px solid var(--brand, #2E7D32)' },
    s: { background: 'transparent', color: 'inherit', border: '1px solid var(--border, #cbd5e1)' },
    w: { background: '#FFF3E0', color: '#E65100', border: '1px solid #FB8C00' },
  };
  const s = styles[tone] || styles.s;
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      style={{
        ...s,
        padding: '8px 14px',
        borderRadius: 6,
        fontSize: 13,
        fontWeight: 600,
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.55 : 1,
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
      }}
    >
      {icon ? <i className={`fa-solid ${icon}`} /> : null}
      {children}
    </button>
  );
}

function Stat({ name, value, color }) {
  return (
    <div
      style={{
        flex: '1 1 140px',
        minWidth: 140,
        padding: '12px 14px',
        borderRadius: 8,
        border: '1px solid var(--border, #e2e8f0)',
        background: 'var(--card2, var(--card, #fff))',
        color: 'var(--text, inherit)',
      }}
    >
      <div style={{ fontSize: 11, color: 'var(--text2, #94a3b8)', fontWeight: 600 }}>{name}</div>
      <div style={{ fontSize: 22, fontWeight: 700, color: color || 'var(--text, inherit)', marginTop: 4 }}>{value}</div>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <label style={{ display: 'flex', flexDirection: 'column', gap: 6, flex: '1 1 180px', minWidth: 160, fontSize: 12, fontWeight: 600 }}>
      {label}
      {children}
    </label>
  );
}

function inputStyle() {
  return {
    padding: '8px 10px',
    borderRadius: 6,
    border: '1px solid var(--border, #cbd5e1)',
    background: 'var(--card, #fff)',
    color: 'inherit',
    fontSize: 13,
    fontWeight: 400,
  };
}

function Table({ columns, rows, empty = 'No training records' }) {
  return (
    <div className="tw" style={{ overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, color: 'var(--text, inherit)' }}>
        <thead>
          <tr>
            {columns.map((col) => (
              <th
                key={col}
                style={{
                  textAlign: 'left',
                  padding: '8px 10px',
                  borderBottom: '1px solid var(--border, #e2e8f0)',
                  color: 'var(--text2, inherit)',
                  background: 'transparent',
                }}
              >
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length ? (
            rows.map((row, i) => (
              <tr key={row.key || i}>
                {row.cells.map((cell, j) => (
                  <td
                    key={j}
                    style={{
                      padding: '8px 10px',
                      borderBottom: '1px solid var(--border, #e2e8f0)',
                      color: 'var(--text, inherit)',
                    }}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={columns.length} style={{ padding: 16, color: 'var(--text2, inherit)' }}>
                {empty}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

function trainingRows(list = [], extra = []) {
  return list.map((row) => ({
    key: row.id,
    cells: [
      row.trainingCode || row.scheduleId || '—',
      row.crewMember || '—',
      row.crewRank || '—',
      courseOf(row),
      providerOf(row),
      formatDate(row.startDate || row.completionDate),
      ...extra.map((fn) => fn(row)),
      <Badge key="st" tone={statusTone(row.status)}>{statusLabel(row.status)}</Badge>,
    ],
  }));
}

export default function TrainingCompetencyScreen({
  title = 'Training & Competency',
  subtitle = 'Training records, schedules, and competency tracking.',
  canWrite = false,
  preset = 'full',
  initialSection,
  embedded = false,
}) {
  const sections = PRESET_SECTIONS[preset] || PRESET_SECTIONS.full;
  const [section, setSection] = useState(initialSection || sections[0]?.id || 'overview');
  const [famTab, setFamTab] = useState('overview');
  const [compTab, setCompTab] = useState('framework');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [registerForm, setRegisterForm] = useState(emptyRegister);
  const [scheduleForm, setScheduleForm] = useState(emptySchedule);
  const [recordForm, setRecordForm] = useState(emptyRecord);
  const [famForm, setFamForm] = useState(emptyFam);
  const [assessForm, setAssessForm] = useState(emptyAssess);
  const [enrollForm, setEnrollForm] = useState(emptyEnrollment);

  const queryForSection = useCallback((id) => {
    if (id === 'pending') return { status: 'pending' };
    if (id === 'familiarization' && famTab === 'history') return { includeHistory: true };
    return {};
  }, [famTab]);

  const refresh = useCallback(async (id = section) => {
    setLoading(true);
    try {
      const payload = await loadTraining(queryForSection(id));
      setData(payload);
    } catch (err) {
      console.error('[Training] load failed', err);
      toast.error(err.response?.data?.error || err.message || 'Failed to load training');
      setData(null);
    } finally {
      setLoading(false);
    }
  }, [section, queryForSection]);

  useEffect(() => {
    refresh(section);
  }, [section, famTab, refresh]);

  const silentRefresh = useCallback(async () => {
    try {
      const payload = await loadTraining(queryForSection(section));
      setData(payload);
    } catch (err) {
      console.error('[Training] silent refresh failed', err);
    }
  }, [section, queryForSection]);

  useLiveSocketRefresh(silentRefresh, TRAINING_REFRESH_EVENTS, LIVE_REFRESH_DEBOUNCE_MS);

  useEffect(() => {
    if (initialSection) setSection(initialSection);
  }, [initialSection]);

  const stats = data?.overview?.stats || {};
  const allRecords = data?.overview?.records || data?.records || [];
  const pending = data?.pending || [];
  const scheduled = data?.scheduled || data?.schedules || [];
  const matrix = data?.matrix || [];
  const enrollment = data?.enrollment || [];
  const recordsList = data?.recordsList || allRecords.filter((r) => r.kind === 'record');
  const compliance = data?.compliance || [];
  const familiarization = data?.familiarization?.overview || [];
  const famHistory = data?.familiarization?.history || data?.history || [];
  const assessments = data?.competency?.assessments || [];
  const framework = data?.competency?.framework || [];

  const handleSave = async (payload, successMessage) => {
    if (!canWrite) {
      toast.error('Not authorized to write Training (403)');
      return;
    }
    setSaving(true);
    try {
      const saved = await createTrainingRecord(payload);
      toast.success(saved?.message || successMessage || 'Training record created');
      await refresh(section);
      return saved;
    } catch (err) {
      const status = err.response?.status;
      toast.error(
        status === 403
          ? 'Not authorized to write Training (403)'
          : (err.response?.data?.error || err.message || 'Save failed')
      );
      return null;
    } finally {
      setSaving(false);
    }
  };

  const famSlice = useMemo(() => {
    if (famTab === 'vessel') return (data?.familiarization?.vessel || []).length ? data.familiarization.vessel : familiarization;
    if (famTab === 'offshore') return data?.familiarization?.offshore || [];
    if (famTab === 'assessment') return assessments;
    if (famTab === 'evaluation') return data?.familiarization?.evaluations || [];
    if (famTab === 'history') return famHistory;
    return familiarization;
  }, [famTab, data, familiarization, assessments, famHistory]);

  return (
    <div id="s-training-competency" style={{ padding: embedded ? 0 : '4px 0 24px' }}>
      {!embedded && (
        <div style={{ marginBottom: 14 }}>
          <h2 style={{ margin: 0 }}>{title}</h2>
          <div style={{ color: 'var(--text2, #64748b)', fontSize: 13, marginTop: 4 }}>{subtitle}</div>
        </div>
      )}

      {sections.length > 1 ? (
        <ScreenTabs
          tabs={sections}
          current={section}
          onChange={setSection}
          actions={<LiveSocketBadge compact />}
        />
      ) : (
        <div className="screen-tabs-row">
          <LiveSocketBadge compact />
        </div>
      )}

      {loading && !data ? (
        <div className="card" style={{ padding: 20 }}>Loading training records…</div>
      ) : (
        <>
          {section === 'overview' && (
            <div className="card">
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 16 }}>
                <Stat name="Training Records" value={stats.total || 0} color="var(--brand, #2563eb)" />
                <Stat name="Pending" value={stats.pending || 0} color="#ca8a04" />
                <Stat name="Scheduled" value={stats.scheduled || 0} />
                <Stat name="Completed" value={stats.completed || 0} color="#16a34a" />
              </div>
              <h3>Training Overview</h3>
              <Table
                columns={['ID', 'Crew', 'Rank', 'Course', 'Institute', 'Date', 'Status']}
                rows={trainingRows(allRecords)}
                empty="No training records yet"
              />
            </div>
          )}

          {section === 'register' && (
            <div className="card">
              <h3>Register Training</h3>
              <p style={{ color: 'var(--text2, #64748b)', fontSize: 13 }}>Register training for crew. Records sync immediately across connected portals.</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, margin: '12px 0' }}>
                <Field label="Crew Member">
                  <input style={inputStyle()} value={registerForm.crewMember} onChange={(e) => setRegisterForm((p) => ({ ...p, crewMember: e.target.value }))} placeholder="Crew name" />
                </Field>
                <Field label="Course / Training">
                  <select style={inputStyle()} value={registerForm.course} onChange={(e) => setRegisterForm((p) => ({ ...p, course: e.target.value }))}>
                    {COURSES.map((c) => <option key={c}>{c}</option>)}
                  </select>
                </Field>
                <Field label="Training Institute">
                  <input style={inputStyle()} value={registerForm.institute} onChange={(e) => setRegisterForm((p) => ({ ...p, institute: e.target.value }))} placeholder="Institute name and location" />
                </Field>
                <Field label="Completion Date">
                  <input type="date" style={inputStyle()} value={registerForm.completionDate} onChange={(e) => setRegisterForm((p) => ({ ...p, completionDate: e.target.value }))} />
                </Field>
                <Field label="Certificate Number">
                  <input style={inputStyle()} value={registerForm.certificateNumber} onChange={(e) => setRegisterForm((p) => ({ ...p, certificateNumber: e.target.value }))} placeholder="Certificate reference" />
                </Field>
                <Field label="Expiry Date">
                  <input type="date" style={inputStyle()} value={registerForm.expiryDate} onChange={(e) => setRegisterForm((p) => ({ ...p, expiryDate: e.target.value }))} />
                </Field>
                <Field label="Grade / Result">
                  <select style={inputStyle()} value={registerForm.grade} onChange={(e) => setRegisterForm((p) => ({ ...p, grade: e.target.value }))}>
                    <option>Pass</option>
                    <option>Pass with Distinction</option>
                    <option>Fail — Needs Re-attempt</option>
                    <option>Not Applicable</option>
                  </select>
                </Field>
                <Field label="Notes">
                  <textarea style={inputStyle()} value={registerForm.notes} onChange={(e) => setRegisterForm((p) => ({ ...p, notes: e.target.value }))} placeholder="Any remarks..." />
                </Field>
              </div>
              <Btn
                tone="p"
                icon="fa-save"
                disabled={saving}
                onClick={() => handleSave({ kind: 'record', ...registerForm }, 'Training record created')}
              >
                Register Training
              </Btn>
            </div>
          )}

          {section === 'enrollment' && (
            <div className="card trn-enroll">
              <h3>Enrollment Requests</h3>
              <div className="trn-enroll-grid">
                <Field label="Crew Member">
                  <select style={inputStyle()} value={enrollForm.crewMember} onChange={(e) => setEnrollForm((p) => ({ ...p, crewMember: e.target.value }))}>
                    {ENROLL_CREW.map((opt) => <option key={opt}>{opt}</option>)}
                  </select>
                </Field>
                <Field label="Course">
                  <select style={inputStyle()} value={enrollForm.course} onChange={(e) => setEnrollForm((p) => ({ ...p, course: e.target.value }))}>
                    {COURSES.map((c) => <option key={c}>{c}</option>)}
                  </select>
                </Field>
                <Field label="Preferred Institute">
                  <select style={inputStyle()} value={enrollForm.institute} onChange={(e) => setEnrollForm((p) => ({ ...p, institute: e.target.value }))}>
                    {INSTITUTES.map((opt) => <option key={opt}>{opt}</option>)}
                  </select>
                </Field>
                <Field label="Preferred Date">
                  <input type="date" style={inputStyle()} value={enrollForm.preferredDate} onChange={(e) => setEnrollForm((p) => ({ ...p, preferredDate: e.target.value }))} />
                </Field>
                <Field label="Budget Estimate">
                  <div className="trn-enroll-inr">
                    <span>INR</span>
                    <input
                      style={{ ...inputStyle(), border: 'none', boxShadow: 'none', background: 'transparent', flex: 1, minWidth: 0, padding: '8px 10px' }}
                      value={enrollForm.budgetEstimate}
                      onChange={(e) => setEnrollForm((p) => ({ ...p, budgetEstimate: e.target.value }))}
                      placeholder="0"
                    />
                  </div>
                </Field>
              </div>
              <div style={{ margin: '0 0 14px' }}>
                <Field label="Notes / Justification">
                  <textarea
                    style={{ ...inputStyle(), minHeight: 88, width: '100%' }}
                    value={enrollForm.notes}
                    onChange={(e) => setEnrollForm((p) => ({ ...p, notes: e.target.value }))}
                    placeholder="Why this training is needed now..."
                  />
                </Field>
              </div>
              {canWrite ? (
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 4 }}>
                  <Btn
                    tone="p"
                    icon="fa-graduation-cap"
                    disabled={saving}
                    onClick={() => handleSave({
                      kind: 'enrollment',
                      crewMember: enrollForm.crewMember,
                      course: enrollForm.course,
                      institute: enrollForm.institute,
                      preferredDate: enrollForm.preferredDate,
                      budgetEstimate: enrollForm.budgetEstimate,
                      notes: enrollForm.notes,
                    }, 'Training record created')}
                  >
                    Submit Enrollment Request
                  </Btn>
                  <Btn
                    tone="w"
                    icon="fa-arrow-up"
                    disabled={saving}
                    onClick={() => handleSave({
                      kind: 'enrollment',
                      crewMember: enrollForm.crewMember,
                      course: enrollForm.course,
                      institute: enrollForm.institute,
                      preferredDate: enrollForm.preferredDate,
                      budgetEstimate: enrollForm.budgetEstimate,
                      notes: enrollForm.notes,
                      approvalRequired: 'Crewing Officer',
                      status: 'pending',
                    }, 'CO approval requested')}
                  >
                    Request CO Approval
                  </Btn>
                </div>
              ) : (
                <p style={{ fontSize: 13, color: 'var(--text2, #64748b)' }}>Read-only. Officer / Coordinator submit enrollment requests.</p>
              )}

              <h3 style={{ marginTop: 28 }}>Enrollment &amp; Matrix</h3>
              <Table
                columns={['ID', 'Crew', 'Rank', 'Course', 'Institute', 'Date', 'Status']}
                rows={trainingRows(enrollment.length ? enrollment : allRecords)}
                empty="No enrollment records"
              />
              <h4 style={{ marginTop: 20 }}>Training Matrix — STCW Refresher Due</h4>
              <Table
                columns={['Crew', 'Rank', 'Vessel', 'Courses']}
                rows={matrix.map((row) => ({
                  key: row.crewMember,
                  cells: [
                    row.crewMember,
                    row.crewRank || '—',
                    row.vesselName || '—',
                    Object.keys(row.courses || {}).join(', ') || '—',
                  ],
                }))}
                empty="No matrix data"
              />
            </div>
          )}

          {section === 'matrix' && (
            <div className="card">
              <h3>Training Matrix</h3>
              <Table
                columns={['Crew', 'Rank', 'Vessel', 'Course', 'Status', 'Expiry']}
                rows={matrix.flatMap((row) => {
                  const courses = Object.entries(row.courses || {});
                  if (!courses.length) {
                    return [{ key: row.crewMember, cells: [row.crewMember, row.crewRank || '—', row.vesselName || '—', '—', '—', '—'] }];
                  }
                  return courses.map(([course, info]) => ({
                    key: `${row.crewMember}-${course}`,
                    cells: [
                      row.crewMember,
                      row.crewRank || '—',
                      row.vesselName || '—',
                      course,
                      <Badge key="st" tone={statusTone(info.status)}>{statusLabel(info.status)}</Badge>,
                      formatDate(info.expiryDate),
                    ],
                  }));
                })}
                empty="No competency data"
              />
            </div>
          )}

          {section === 'pending' && (
            <div className="card">
              <h3>Pending Approval</h3>
              <Table
                columns={['ID', 'Crew', 'Rank', 'Course', 'Provider', 'Date', 'Cost', 'Status']}
                rows={trainingRows(pending, [(row) => costOf(row)])}
                empty="No pending training records"
              />
            </div>
          )}

          {section === 'scheduled' && (
            <div className="card">
              <h3>Scheduled</h3>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 16 }}>
                <Stat name="Scheduled" value={scheduled.length} color="var(--brand, #2563eb)" />
                <Stat name="Overdue" value={stats.overdue || 0} color="#dc2626" />
                <Stat name="Completed" value={stats.completed || 0} color="#16a34a" />
              </div>
              <Table
                columns={['ID', 'Crew', 'Rank', 'Course', 'Provider', 'Date', 'Cost', 'Status']}
                rows={trainingRows(scheduled, [(row) => costOf(row)])}
                empty="No scheduled training"
              />
            </div>
          )}

          {section === 'records' && (
            <div className="card">
              <h3>Records</h3>
              {canWrite && (
                <>
                  <p style={{ color: 'var(--text2, #64748b)', fontSize: 13 }}>Save training records that sync immediately across connected portals.</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, margin: '12px 0' }}>
                    <Field label="Crew"><input style={inputStyle()} value={recordForm.crewMember} onChange={(e) => setRecordForm((p) => ({ ...p, crewMember: e.target.value }))} /></Field>
                    <Field label="Course"><input style={inputStyle()} value={recordForm.course} onChange={(e) => setRecordForm((p) => ({ ...p, course: e.target.value }))} /></Field>
                    <Field label="Provider"><input style={inputStyle()} value={recordForm.provider} onChange={(e) => setRecordForm((p) => ({ ...p, provider: e.target.value }))} /></Field>
                    <Field label="Date"><input type="date" style={inputStyle()} value={recordForm.completionDate} onChange={(e) => setRecordForm((p) => ({ ...p, completionDate: e.target.value }))} /></Field>
                    <Field label="Result">
                      <select style={inputStyle()} value={recordForm.result} onChange={(e) => setRecordForm((p) => ({ ...p, result: e.target.value }))}>
                        <option>Pass</option>
                        <option>Fail — Needs Re-attempt</option>
                      </select>
                    </Field>
                    <Field label="Certificate"><input style={inputStyle()} value={recordForm.certificateNumber} onChange={(e) => setRecordForm((p) => ({ ...p, certificateNumber: e.target.value }))} /></Field>
                    <Field label="Expiry"><input type="date" style={inputStyle()} value={recordForm.expiryDate} onChange={(e) => setRecordForm((p) => ({ ...p, expiryDate: e.target.value }))} /></Field>
                  </div>
                  <Btn tone="p" icon="fa-save" disabled={saving} onClick={() => handleSave({ kind: 'record', ...recordForm }, 'Training record created')}>Save Record</Btn>
                </>
              )}
              <Table
                columns={['Crew', 'Course', 'Provider', 'Date', 'Result', 'Certificate', 'Expiry']}
                rows={recordsList.map((row) => ({
                  key: row.id,
                  cells: [
                    row.crewMember || '—',
                    courseOf(row),
                    providerOf(row),
                    formatDate(row.completionDate),
                    row.result || row.grade || '—',
                    row.certificateNumber || '—',
                    formatDate(row.expiryDate),
                  ],
                }))}
                empty="No training records"
              />
            </div>
          )}

          {section === 'schedule-new' && (
            <div className="card">
              <h3>Schedule New Training</h3>
              <p style={{ color: 'var(--text2, #64748b)', fontSize: 13 }}>Scheduled training appears across connected management portals.</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, margin: '12px 0' }}>
                <Field label="Crew Member(s) *">
                  <input style={inputStyle()} value={scheduleForm.crewMember} onChange={(e) => setScheduleForm((p) => ({ ...p, crewMember: e.target.value }))} placeholder="Crew name" />
                </Field>
                <Field label="Training Category *">
                  <select style={inputStyle()} value={scheduleForm.trainingCategory} onChange={(e) => setScheduleForm((p) => ({ ...p, trainingCategory: e.target.value }))}>
                    <option>STCW Mandatory (BST, AFF, MFA)</option>
                    <option>CoC Revalidation</option>
                    <option>Equipment Type-Specific</option>
                    <option>Oil Major Approval Course</option>
                    <option>DP Training</option>
                    <option>Leadership</option>
                  </select>
                </Field>
                <Field label="Course Name *">
                  <input style={inputStyle()} value={scheduleForm.course} onChange={(e) => setScheduleForm((p) => ({ ...p, course: e.target.value }))} placeholder="e.g. BST Refresher" />
                </Field>
                <Field label="Provider *">
                  <select style={inputStyle()} value={scheduleForm.provider} onChange={(e) => setScheduleForm((p) => ({ ...p, provider: e.target.value }))}>
                    <option>Manila Training Center</option>
                    <option>Transas Academy</option>
                    <option>MAN PrimeServ</option>
                    <option>STCW Academy</option>
                  </select>
                </Field>
                <Field label="Start Date *">
                  <input type="date" style={inputStyle()} value={scheduleForm.startDate} onChange={(e) => setScheduleForm((p) => ({ ...p, startDate: e.target.value }))} />
                </Field>
                <Field label="Duration">
                  <select style={inputStyle()} value={scheduleForm.duration} onChange={(e) => setScheduleForm((p) => ({ ...p, duration: e.target.value }))}>
                    <option>1 day</option>
                    <option>2 days</option>
                    <option>3 days</option>
                    <option>5 days</option>
                    <option>1 week</option>
                  </select>
                </Field>
                <Field label="Cost (USD) *">
                  <input type="number" style={inputStyle()} value={scheduleForm.cost} onChange={(e) => setScheduleForm((p) => ({ ...p, cost: e.target.value }))} placeholder="e.g. 1200" />
                </Field>
                <Field label="Notes">
                  <textarea style={inputStyle()} value={scheduleForm.notes} onChange={(e) => setScheduleForm((p) => ({ ...p, notes: e.target.value }))} placeholder="Training details..." />
                </Field>
              </div>
              <Btn
                tone="p"
                icon="fa-calendar"
                disabled={saving}
                onClick={() => handleSave({ kind: 'schedule', status: 'scheduled', ...scheduleForm }, 'Training schedule saved')}
              >
                Schedule Training
              </Btn>
            </div>
          )}

          {section === 'compliance' && (
            <div className="card">
              <h3>Compliance Matrix</h3>
              <Table
                columns={['Training', 'Required', 'Completed', 'Expiring', 'Overdue', 'Compliance']}
                rows={compliance.map((row) => ({
                  key: row.training,
                  cells: [row.training, row.required, row.completed, row.expiring, row.overdue, row.compliance],
                }))}
                empty="No compliance data"
              />
            </div>
          )}

          {section === 'familiarization' && (
            <div className="card">
              <h3>Familiarization & Evaluation</h3>
              <ScreenTabs
                size="sm"
                tabs={[
                  { id: 'overview', label: 'Overview' },
                  { id: 'vessel', label: 'Vessel Familiarization Form' },
                  { id: 'offshore', label: 'Offshore / DP Familiarization' },
                  { id: 'assessment', label: 'Competency Assessment' },
                  { id: 'evaluation', label: 'Oil Major Evaluation' },
                  { id: 'history', label: 'History' },
                ]}
                current={famTab}
                onChange={setFamTab}
              />
              {canWrite && (famTab === 'vessel' || famTab === 'offshore') && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, margin: '12px 0' }}>
                  <Field label="Crew Member"><input style={inputStyle()} value={famForm.crewMember} onChange={(e) => setFamForm((p) => ({ ...p, crewMember: e.target.value }))} /></Field>
                  <Field label="Rank">
                    <select style={inputStyle()} value={famForm.crewRank} onChange={(e) => setFamForm((p) => ({ ...p, crewRank: e.target.value }))}>
                      <option>Master</option>
                      <option>Chief Officer</option>
                      <option>2nd Officer</option>
                      <option>Chief Engineer</option>
                    </select>
                  </Field>
                  <Field label="Vessel"><input style={inputStyle()} value={famForm.vesselName} onChange={(e) => setFamForm((p) => ({ ...p, vesselName: e.target.value }))} /></Field>
                  <Field label="Join Date"><input type="date" style={inputStyle()} value={famForm.joinDate} onChange={(e) => setFamForm((p) => ({ ...p, joinDate: e.target.value }))} /></Field>
                  <Btn
                    tone="p"
                    icon="fa-plus"
                    disabled={saving}
                    onClick={() => handleSave({
                      kind: 'familiarization',
                      ...famForm,
                      familiarizationType: famTab === 'offshore' ? 'Offshore / DP Familiarization' : 'Vessel Familiarization',
                      status: 'pending',
                    }, 'Training record created')}
                  >
                    Save Familiarization
                  </Btn>
                </div>
              )}
              {canWrite && famTab === 'assessment' && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, margin: '12px 0' }}>
                  <Field label="Crew Member *"><input style={inputStyle()} value={assessForm.crewMember} onChange={(e) => setAssessForm((p) => ({ ...p, crewMember: e.target.value }))} /></Field>
                  <Field label="Rank *">
                    <select style={inputStyle()} value={assessForm.crewRank} onChange={(e) => setAssessForm((p) => ({ ...p, crewRank: e.target.value }))}>
                      <option>Master</option>
                      <option>Chief Officer</option>
                      <option>2nd Officer</option>
                      <option>Chief Engineer</option>
                      <option>2nd Engineer</option>
                    </select>
                  </Field>
                  <Field label="Vessel *"><input style={inputStyle()} value={assessForm.vesselName} onChange={(e) => setAssessForm((p) => ({ ...p, vesselName: e.target.value }))} /></Field>
                  <Field label="Assessment Type">
                    <select style={inputStyle()} value={assessForm.assessmentType} onChange={(e) => setAssessForm((p) => ({ ...p, assessmentType: e.target.value }))}>
                      <option>Initial (New Joiner)</option>
                      <option>Periodic (Annual Review)</option>
                      <option>Post-Incident Re-assessment</option>
                      <option>Promotion Assessment</option>
                      <option>Oil Major Pre-Vetting</option>
                    </select>
                  </Field>
                  <Field label="Competency Area"><input style={inputStyle()} value={assessForm.competencyArea} onChange={(e) => setAssessForm((p) => ({ ...p, competencyArea: e.target.value }))} /></Field>
                  <Field label="Assessed By"><input style={inputStyle()} value={assessForm.assessedBy} onChange={(e) => setAssessForm((p) => ({ ...p, assessedBy: e.target.value }))} /></Field>
                  <Btn tone="p" icon="fa-save" disabled={saving} onClick={() => handleSave({ kind: 'assessment', ...assessForm, status: 'pending' }, 'Training record created')}>Save Assessment</Btn>
                </div>
              )}
              <Table
                columns={['Crew', 'Rank', 'Vessel', 'Type', 'Date', 'Status']}
                rows={famSlice.map((row) => ({
                  key: row.id,
                  cells: [
                    row.crewMember || '—',
                    row.crewRank || '—',
                    row.vesselName || '—',
                    row.familiarizationType || row.assessmentType || row.kind,
                    formatDate(row.joinDate || row.startDate || row.completionDate),
                    <Badge key="st" tone={statusTone(row.status)}>{statusLabel(row.status)}</Badge>,
                  ],
                }))}
                empty="No familiarization / evaluation records"
              />
            </div>
          )}

          {section === 'competency' && (
            <div className="card">
              <h3>Competency Management</h3>
              <ScreenTabs
                size="sm"
                tabs={[
                  { id: 'framework', label: 'Framework' },
                  { id: 'assessments', label: 'Assessments' },
                ]}
                current={compTab}
                onChange={setCompTab}
              />
              {compTab === 'framework' && (
                <Table
                  columns={['Competency Area', 'Regulation', 'Required', 'Total', 'Qualified', 'Gap']}
                  rows={framework.map((row) => ({
                    key: row.competencyArea,
                    cells: [
                      row.competencyArea,
                      row.regulation,
                      row.required ? 'Yes' : 'No',
                      row.total,
                      row.qualified,
                      row.gap,
                    ],
                  }))}
                  empty="No competency framework data"
                />
              )}
              {compTab === 'assessments' && (
                <Table
                  columns={['Crew', 'Rank', 'Vessel', 'Type', 'Competency', 'Assessed By', 'Status']}
                  rows={assessments.map((row) => ({
                    key: row.id,
                    cells: [
                      row.crewMember || '—',
                      row.crewRank || '—',
                      row.vesselName || '—',
                      row.assessmentType || '—',
                      row.competencyArea || courseOf(row),
                      row.assessedBy || '—',
                      <Badge key="st" tone={statusTone(row.status)}>{statusLabel(row.status)}</Badge>,
                    ],
                  }))}
                  empty="No assessments"
                />
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}
