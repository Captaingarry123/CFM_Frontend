/**
 * HR Director — Phase 2 Recruitment & Talent
 * Tabs: Pipeline | Pending Screening | Interview Schedule | Rejection Reports | Accepted
 */
import React, { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import {
  loadAllPipelineCandidates,
  loadPendingForHr,
  passToInterview,
  rejectWithPrompt,
  acceptWithConfirm,
} from '../services/recruitmentWiring';
import {
  listInterviews,
  listRejections,
  listAccepted,
  moveCandidateStage,
} from '../services/recruitmentApi';

const TABS = [
  { id: 'pipeline', label: 'Pipeline' },
  { id: 'pending', label: 'Pending Screening' },
  { id: 'interviews', label: 'Interview Schedule' },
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

export default function HRRecruitmentTalentScreen({ onNavigateCrewDb }) {
  const [tab, setTab] = useState('pending');
  const [loading, setLoading] = useState(false);
  const [pipeline, setPipeline] = useState([]);
  const [pending, setPending] = useState([]);
  const [interviews, setInterviews] = useState([]);
  const [rejections, setRejections] = useState({ detailed: [], summary: {} });
  const [accepted, setAccepted] = useState([]);
  const [tick, setTick] = useState(0);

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

  const refresh = () => setTick((n) => n + 1);

  const onPass = async (id) => {
    try {
      await passToInterview(id);
      refresh();
    } catch (err) {
      console.error(err);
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

  const counts = {
    total: pipeline.length,
    pending: pending.length,
    interviews: interviews.length,
    rejected: rejections?.summary?.totalRejected ?? (rejections?.detailed || []).length,
    accepted: accepted.length,
  };

  return (
    <div className="screen active">
      <div className="sh">
        <div>
          <h2>Recruitment &amp; Talent</h2>
          <div className="sub">Phase 2 — Candidate pipeline, screening, interviews, accept/reject</div>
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
        <div className="kpi"><div className="kl">Interviews</div><div className="kv">{counts.interviews}</div></div>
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
                            <button type="button" className="tbtn green" onClick={() => onPass(c.id)}>Pass</button>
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
            <div className="ca" style={{ fontSize: 12, opacity: 0.75 }}>GET /api/recruitment?status=pending</div>
          </div>
          <div className="tw">
            <table>
              <thead>
                <tr>
                  <th>Name</th><th>Rank</th><th>Nationality</th><th>Email</th><th>Phone</th><th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {!pending.length && (
                  <tr><td colSpan={6} style={{ textAlign: 'center', opacity: 0.7 }}>No pending screening candidates</td></tr>
                )}
                {pending.map((c) => (
                  <tr key={c.id}>
                    <td style={{ fontWeight: 600 }}>{c.fullName}</td>
                    <td>{c.rank || '—'}</td>
                    <td>{c.nationality || '—'}</td>
                    <td>{c.email || '—'}</td>
                    <td>{c.phone || '—'}</td>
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
        <div className="card">
          <div className="ch"><h3>Interview Schedule</h3></div>
          <div className="tw">
            <table>
              <thead>
                <tr>
                  <th>Scheduled</th><th>Candidate</th><th>Rank</th><th>Mode</th><th>Interviewer</th><th>Outcome</th><th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {!interviews.length && (
                  <tr><td colSpan={7} style={{ textAlign: 'center', opacity: 0.7 }}>No interviews scheduled</td></tr>
                )}
                {interviews.map((c) => {
                  const when = c.interview?.scheduledAt ? new Date(c.interview.scheduledAt) : null;
                  return (
                    <tr key={c.id}>
                      <td>{when ? when.toLocaleString() : '—'}</td>
                      <td style={{ fontWeight: 600 }}>{c.fullName}</td>
                      <td>{c.rank || '—'}</td>
                      <td>{c.interview?.mode || '—'}</td>
                      <td>{c.interview?.interviewerName || c.interview?.interviewerId || '—'}</td>
                      <td>{c.interview?.outcome || 'Pending'}</td>
                      <td>
                        <div className="ca">
                          <button type="button" className="tbtn green" onClick={() => onAccept(c.id)}>Accept</button>
                          <button type="button" className="tbtn danger" onClick={() => onReject(c.id)}>Reject</button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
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
