/**
 * HR Director — Recruitment & Talent
 * Flow after Officer Move to Screening:
 *   Pending Screening → Pass → Interview → Schedule Interview
 *   → Upcoming Interviews → Evaluation Forms → Outcome saved (actedBy = Interviewer)
 */
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { useAuth } from '../contexts/AuthContext';
import {
  loadAllPipelineCandidates,
  loadPendingForHr,
  passToInterview,
  rejectWithPrompt,
  acceptWithConfirm,
  currentStaffIdentity,
  buildInterviewSchedulePayload,
  mapRecommendationToOutcome,
} from '../services/recruitmentWiring';
import {
  listInterviews,
  listRejections,
  listAccepted,
  moveCandidateStage,
  scheduleInterview,
  recordInterviewOutcome,
} from '../services/recruitmentApi';

const TABS = [
  { id: 'pipeline', label: 'Pipeline' },
  { id: 'pending', label: 'Pending Screening' },
  { id: 'interviews', label: 'Interview Schedule' },
  { id: 'evaluation', label: 'Evaluation Forms' },
  { id: 'rejections', label: 'Rejection Reports' },
  { id: 'accepted', label: 'Accepted Candidates' },
];

function stageBadge(stage) {
  const s = String(stage || '');
  if (s === 'rejected') return 'b b-red';
  if (s === 'accepted') return 'b b-green';
  if (s === 'interview') return 'b b-gold';
  if (s === 'screening') return 'b b-blue';
  return 'b b-gray';
}

function formatInterviewWhen(scheduledAt) {
  if (!scheduledAt) return { date: '—', time: '—' };
  const when = new Date(scheduledAt);
  if (Number.isNaN(when.getTime())) return { date: '—', time: '—' };
  return {
    date: when.toLocaleDateString(),
    time: when.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  };
}

export default function HRRecruitmentTalentScreen({ onNavigateCrewDb, user: userProp }) {
  const { user: authUser } = useAuth();
  const user = userProp || authUser || {};
  const identity = useMemo(() => currentStaffIdentity(user), [user]);

  const [tab, setTab] = useState('pending');
  const [loading, setLoading] = useState(false);
  const [pipeline, setPipeline] = useState([]);
  const [pending, setPending] = useState([]);
  const [interviews, setInterviews] = useState([]);
  const [rejections, setRejections] = useState({ detailed: [], summary: {} });
  const [accepted, setAccepted] = useState([]);
  const [tick, setTick] = useState(0);
  const [lastOutcome, setLastOutcome] = useState(null);

  const [scheduleForm, setScheduleForm] = useState({
    candidateId: '',
    date: '',
    time: '',
    mode: 'online',
    interviewerId: '',
    interviewerName: '',
  });
  const [evalForm, setEvalForm] = useState({
    candidateId: '',
    recommendation: 'Recommend — Hire',
    remarks: '',
  });
  const [scheduling, setScheduling] = useState(false);
  const [evaluating, setEvaluating] = useState(false);

  const reload = useCallback(async () => {
    setLoading(true);
    try {
      const [all, pend, iv, rej, acc] = await Promise.all([
        loadAllPipelineCandidates().catch(() => []),
        loadPendingForHr().catch(() => []),
        listInterviews({ limit: 100 }).then((r) => r?.data?.interviews || []).catch(() => []),
        listRejections().then((r) => r?.data || { detailed: [], summary: {} }).catch(() => ({ detailed: [], summary: {} })),
        listAccepted({ limit: 100 }).then((r) => r?.data?.accepted || []).catch(() => []),
      ]);
      setPipeline(all);
      setPending(pend);
      setInterviews(iv);
      setRejections(rej);
      setAccepted(acc);
    } catch (err) {
      console.error('[HR Recruitment] load failed', err);
      toast.error(err?.response?.data?.message || 'Failed to load recruitment data');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    reload();
  }, [reload, tick]);

  useEffect(() => {
    setScheduleForm((prev) => ({
      ...prev,
      interviewerId: prev.interviewerId || identity.staffId || '',
      interviewerName: prev.interviewerName || identity.staffName || '',
    }));
  }, [identity.staffId, identity.staffName]);

  const refresh = () => setTick((n) => n + 1);

  const onPass = async (id) => {
    try {
      await passToInterview(id);
      refresh();
      setTab('interviews');
      setScheduleForm((prev) => ({
        ...prev,
        candidateId: id,
        interviewerId: prev.interviewerId || identity.staffId || '',
        interviewerName: prev.interviewerName || identity.staffName || '',
      }));
    } catch (err) {
      console.error(err);
      toast.error(err?.response?.data?.message || 'Pass to Interview failed');
    }
  };

  const onReject = async (id) => {
    try {
      await rejectWithPrompt(id);
      refresh();
    } catch (err) {
      console.error(err);
    }
  };

  const onAccept = async (id) => {
    try {
      const result = await acceptWithConfirm(id);
      if (result) {
        refresh();
        if (typeof onNavigateCrewDb === 'function') onNavigateCrewDb();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const onToScreening = async (id) => {
    try {
      await moveCandidateStage(id, { stage: 'screening' });
      toast.success('Moved to screening');
      refresh();
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Move failed');
    }
  };

  const scheduleable = interviews.filter((c) => !c.interview?.outcome);
  const upcoming = interviews.filter((c) => c.interview?.scheduledAt && !c.interview?.outcome);
  const evalCandidates = interviews.filter((c) => c.interview?.scheduledAt);

  const onSchedule = async (event) => {
    event.preventDefault();
    if (!scheduleForm.candidateId) {
      toast.error('Select a candidate');
      return;
    }
    const payload = buildInterviewSchedulePayload({
      date: scheduleForm.date,
      time: scheduleForm.time,
      modeRaw: scheduleForm.mode,
      interviewerId: scheduleForm.interviewerId || identity.staffId,
      interviewerName: scheduleForm.interviewerName || identity.staffName,
      currentUser: user,
    });
    if (!payload) return;
    setScheduling(true);
    try {
      await scheduleInterview(scheduleForm.candidateId, payload);
      toast.success('Interview scheduled — shown in Upcoming Interviews');
      setEvalForm((prev) => ({ ...prev, candidateId: scheduleForm.candidateId }));
      setScheduleForm((prev) => ({ ...prev, date: '', time: '' }));
      refresh();
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed to schedule interview');
    } finally {
      setScheduling(false);
    }
  };

  const onSubmitEvaluation = async (event) => {
    event.preventDefault();
    if (!evalForm.candidateId) {
      toast.error('Select a candidate');
      return;
    }
    if (!String(evalForm.remarks || '').trim()) {
      toast.error('Remarks are required');
      return;
    }
    const outcome = mapRecommendationToOutcome(evalForm.recommendation);
    setEvaluating(true);
    try {
      const { data } = await recordInterviewOutcome(evalForm.candidateId, {
        outcome,
        notes: evalForm.remarks.trim(),
        reject: outcome === 'rejected',
        rejectionReason: outcome === 'rejected' ? evalForm.remarks.trim() : undefined,
      });
      const candidate = data?.candidate || data;
      const actedBy =
        candidate?.interview?.actedByName
        || candidate?.interview?.actedBy
        || identity.staffName
        || 'Interviewer';
      setLastOutcome({
        name: candidate?.fullName || 'Candidate',
        outcome: candidate?.interview?.outcome || outcome,
        actedBy,
      });
      toast.success(`Outcome saved — actedBy = ${actedBy}`);
      setEvalForm({ candidateId: '', recommendation: 'Recommend — Hire', remarks: '' });
      refresh();
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed to submit evaluation');
    } finally {
      setEvaluating(false);
    }
  };

  const counts = {
    total: pipeline.length,
    pending: pending.length,
    interviews: upcoming.length,
    rejected: rejections?.summary?.totalRejected ?? (rejections?.detailed || []).length,
    accepted: accepted.length,
  };

  return (
    <div className="screen active">
      <div className="sh">
        <div>
          <h2>Recruitment &amp; Talent</h2>
          <div className="sub">Pending Screening → Pass to Interview → Schedule → Evaluate (actedBy = Interviewer)</div>
        </div>
        <div className="sh-actions">
          <button type="button" className="tbtn" onClick={refresh} disabled={loading}>
            <i className="fa-solid fa-rotate"></i> Refresh
          </button>
        </div>
      </div>

      <div className="kpi-row">
        <div className="kpi"><div className="kl">Pipeline</div><div className="kv" style={{ color: 'var(--brand)' }}>{counts.total}</div></div>
        <div className="kpi"><div className="kl">Pending Screening</div><div className="kv" style={{ color: 'var(--gold)' }}>{counts.pending}</div></div>
        <div className="kpi"><div className="kl">Upcoming Interviews</div><div className="kv">{counts.interviews}</div></div>
        <div className="kpi"><div className="kl">Rejected</div><div className="kv" style={{ color: 'var(--danger)' }}>{counts.rejected}</div></div>
        <div className="kpi"><div className="kl">Accepted</div><div className="kv" style={{ color: 'var(--success)' }}>{counts.accepted}</div></div>
      </div>

      <div className="tabs">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            className={`tb ${tab === t.id ? 'active' : ''}`}
            onClick={() => setTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {loading && <div style={{ padding: 12, opacity: 0.7 }}>Loading recruitment data…</div>}

      {tab === 'pipeline' && (
        <div className="card">
          <div className="ch"><h3>Candidate Pipeline</h3></div>
          <div className="tw">
            <table>
              <thead>
                <tr>
                  <th>Name</th><th>Rank</th><th>Nationality</th><th>Stage</th><th>Email</th><th>Updated</th><th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {!pipeline.length && (
                  <tr><td colSpan={7} style={{ textAlign: 'center', opacity: 0.7 }}>No candidates</td></tr>
                )}
                {pipeline.map((c) => (
                  <tr key={c.id}>
                    <td style={{ fontWeight: 600 }}>{c.fullName}</td>
                    <td>{c.rank || '—'}</td>
                    <td>{c.nationality || '—'}</td>
                    <td><span className={stageBadge(c.stage)}>{c.stage}</span></td>
                    <td>{c.email || '—'}</td>
                    <td>{c.updatedAt ? new Date(c.updatedAt).toLocaleDateString() : '—'}</td>
                    <td>
                      <div className="ca">
                        {c.stage === 'applied' && (
                          <button type="button" className="tbtn" onClick={() => onToScreening(c.id)}>Move to Screening</button>
                        )}
                        {c.stage === 'screening' && (
                          <>
                            <button type="button" className="tbtn green" onClick={() => onPass(c.id)}>Pass → Interview</button>
                            <button type="button" className="tbtn danger" onClick={() => onReject(c.id)}>Reject</button>
                          </>
                        )}
                        {['interview', 'offer'].includes(c.stage) && (
                          <>
                            <button type="button" className="tbtn green" onClick={() => onAccept(c.id)}>Accept</button>
                            <button type="button" className="tbtn danger" onClick={() => onReject(c.id)}>Reject</button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'pending' && (
        <div className="card">
          <div className="ch">
            <h3>Pending Screening</h3>
            <div className="ca" style={{ fontSize: 12, opacity: 0.75 }}>
              Candidates moved to Screening by Crewing Officer
            </div>
          </div>
          <div className="tw">
            <table>
              <thead>
                <tr>
                  <th>Name</th><th>Rank</th><th>Nationality</th><th>Email</th><th>Phone</th><th>Stage</th><th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {!pending.length && (
                  <tr><td colSpan={7} style={{ textAlign: 'center', opacity: 0.7 }}>No pending screening candidates</td></tr>
                )}
                {pending.map((c) => (
                  <tr key={c.id}>
                    <td style={{ fontWeight: 600 }}>{c.fullName}</td>
                    <td>{c.rank || '—'}</td>
                    <td>{c.nationality || '—'}</td>
                    <td>{c.email || '—'}</td>
                    <td>{c.phone || '—'}</td>
                    <td><span className={stageBadge(c.stage)}>{c.stage}</span></td>
                    <td>
                      <div className="ca">
                        <button type="button" className="tbtn green" onClick={() => onPass(c.id)}>Pass → Interview</button>
                        <button type="button" className="tbtn danger" onClick={() => onReject(c.id)}>Reject</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'interviews' && (
        <>
          <div className="card">
            <div className="ch"><h3>Schedule Interview</h3></div>
            <form onSubmit={onSchedule}>
              <div className="form-row">
                <div className="fi">
                  <label>Select Candidate *</label>
                  <select
                    value={scheduleForm.candidateId}
                    onChange={(e) => setScheduleForm((p) => ({ ...p, candidateId: e.target.value }))}
                  >
                    <option value="">Select</option>
                    {scheduleable.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.fullName}{c.rank ? ` — ${c.rank}` : ''} {c.interview?.scheduledAt ? '(reschedule)' : ''}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="fi">
                  <label>Date *</label>
                  <input
                    type="date"
                    value={scheduleForm.date}
                    onChange={(e) => setScheduleForm((p) => ({ ...p, date: e.target.value }))}
                  />
                </div>
                <div className="fi">
                  <label>Time *</label>
                  <input
                    type="time"
                    value={scheduleForm.time}
                    onChange={(e) => setScheduleForm((p) => ({ ...p, time: e.target.value }))}
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="fi">
                  <label>Mode *</label>
                  <select
                    value={scheduleForm.mode}
                    onChange={(e) => setScheduleForm((p) => ({ ...p, mode: e.target.value }))}
                  >
                    <option value="online">Online</option>
                    <option value="in_person">In-Person</option>
                    <option value="phone">Phone</option>
                  </select>
                </div>
              <div className="fi">
                <label>Interviewer *</label>
                <select
                  value={scheduleForm.interviewerId || identity.staffId || ''}
                  onChange={(e) => {
                      const id = e.target.value;
                      setScheduleForm((p) => ({
                        ...p,
                        interviewerId: id,
                        interviewerName: id === identity.staffId ? identity.staffName : p.interviewerName,
                      }));
                    }}
                  >
                    <option value="">Select</option>
                    {identity.staffId && (
                      <option value={identity.staffId}>{identity.staffName} (Me)</option>
                    )}
                  </select>
                </div>
              </div>
              <div className="ca" style={{ marginTop: 12 }}>
                <button type="submit" className="tbtn pri" disabled={scheduling}>
                  {scheduling ? 'Scheduling…' : 'Schedule Interview'}
                </button>
              </div>
            </form>
          </div>

          <div className="card" style={{ marginTop: 16 }}>
            <div className="ch"><h3>Upcoming Interviews</h3></div>
            <div className="tw">
              <table>
                <thead>
                  <tr>
                    <th>Candidate</th><th>Date</th><th>Time</th><th>Mode</th><th>Interviewer</th><th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {!upcoming.length && (
                    <tr><td colSpan={6} style={{ textAlign: 'center', opacity: 0.7 }}>No upcoming interviews</td></tr>
                  )}
                  {upcoming.map((c) => {
                    const when = formatInterviewWhen(c.interview?.scheduledAt);
                    return (
                      <tr key={c.id}>
                        <td style={{ fontWeight: 600 }}>{c.fullName}</td>
                        <td>{when.date}</td>
                        <td>{when.time}</td>
                        <td>{c.interview?.mode || '—'}</td>
                        <td>{c.interview?.interviewerName || '—'}</td>
                        <td>
                          <div className="ca">
                            <button
                              type="button"
                              className="tbtn"
                              onClick={() => {
                                setEvalForm((p) => ({ ...p, candidateId: c.id }));
                                setTab('evaluation');
                              }}
                            >
                              Evaluate
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {tab === 'evaluation' && (
        <div className="card">
          <div className="ch"><h3>Evaluation Forms</h3></div>
          {lastOutcome && (
            <div className="info-bar" style={{ marginBottom: 12, padding: 10, borderRadius: 6 }}>
              Outcome saved for <strong>{lastOutcome.name}</strong>
              {' — '}recommendation: <strong>{lastOutcome.outcome}</strong>
              {' — '}actedBy = <strong>{lastOutcome.actedBy}</strong>
            </div>
          )}
          <form onSubmit={onSubmitEvaluation}>
            <div className="form-row">
              <div className="fi">
                <label>Select Candidate *</label>
                <select
                  value={evalForm.candidateId}
                  onChange={(e) => setEvalForm((p) => ({ ...p, candidateId: e.target.value }))}
                >
                  <option value="">Select</option>
                  {evalCandidates.map((c) => {
                    const when = formatInterviewWhen(c.interview?.scheduledAt);
                    return (
                      <option key={c.id} value={c.id}>
                        {c.fullName}{c.rank ? ` — ${c.rank}` : ''} ({when.date} {when.time})
                      </option>
                    );
                  })}
                </select>
              </div>
              <div className="fi">
                <label>Overall Recommendation *</label>
                <select
                  value={evalForm.recommendation}
                  onChange={(e) => setEvalForm((p) => ({ ...p, recommendation: e.target.value }))}
                >
                  <option>Strongly Recommend — Hire</option>
                  <option>Recommend — Hire</option>
                  <option>Reserve — Consider Later</option>
                  <option>Do Not Recommend</option>
                </select>
              </div>
            </div>
            <div className="form-row">
              <div className="fi">
                <label>Remarks *</label>
                <textarea
                  rows={3}
                  placeholder="Interview observations, strengths, areas of concern..."
                  value={evalForm.remarks}
                  onChange={(e) => setEvalForm((p) => ({ ...p, remarks: e.target.value }))}
                />
              </div>
            </div>
            <div className="ca" style={{ marginTop: 12 }}>
              <button type="submit" className="tbtn green" disabled={evaluating}>
                {evaluating ? 'Submitting…' : 'Submit Evaluation & Recommend'}
              </button>
            </div>
          </form>
        </div>
      )}

      {tab === 'rejections' && (
        <div className="card">
          <div className="ch">
            <h3>Rejection Reports</h3>
            <div className="ca">Total: {counts.rejected}</div>
          </div>
          <div className="tw">
            <table>
              <thead>
                <tr>
                  <th>Name</th><th>Rank</th><th>Rejected At Stage</th><th>Reason</th><th>By</th><th>Date</th>
                </tr>
              </thead>
              <tbody>
                {!(rejections.detailed || []).length && (
                  <tr><td colSpan={6} style={{ textAlign: 'center', opacity: 0.7 }}>No rejections</td></tr>
                )}
                {(rejections.detailed || []).map((c) => (
                  <tr key={c.id}>
                    <td style={{ fontWeight: 600 }}>{c.fullName}</td>
                    <td>{c.rank || '—'}</td>
                    <td>{c.rejectedAtStage || '—'}</td>
                    <td>{c.rejectionReason || '—'}</td>
                    <td>{c.rejectedByName || '—'}</td>
                    <td>{c.rejectedAt ? new Date(c.rejectedAt).toLocaleDateString() : '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'accepted' && (
        <div className="card">
          <div className="ch">
            <h3>Accepted Candidates → Crew Database (Available)</h3>
            <div className="ca">
              <button type="button" className="tbtn brand" onClick={() => onNavigateCrewDb?.()}>
                Open Crew Database
              </button>
            </div>
          </div>
          <div className="tw">
            <table>
              <thead>
                <tr>
                  <th>Name</th><th>Rank</th><th>Email</th><th>CrewMember ID</th><th>Archived</th><th>Accepted At</th>
                </tr>
              </thead>
              <tbody>
                {!accepted.length && (
                  <tr><td colSpan={6} style={{ textAlign: 'center', opacity: 0.7 }}>No accepted candidates</td></tr>
                )}
                {accepted.map((c) => (
                  <tr key={c.id}>
                    <td style={{ fontWeight: 600 }}>{c.fullName}</td>
                    <td>{c.rank || '—'}</td>
                    <td>{c.email || '—'}</td>
                    <td>{c.crewMemberId || '—'}</td>
                    <td>{c.archived ? 'Yes' : 'No'}</td>
                    <td>{c.archivedAt ? new Date(c.archivedAt).toLocaleDateString() : '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
