/**
 * Crew Manager — Recruitment Oversight (read-only Phase 2 view)
 */
import React, { useEffect, useState } from 'react';
import {
  loadAllPipelineCandidates,
  loadPendingForHr,
} from '../services/recruitmentWiring';
import { listInterviews, listRejections, listAccepted } from '../services/recruitmentApi';

export default function CMRecruitmentOversightScreen() {
  const [tab, setTab] = useState('pipeline');
  const [pipeline, setPipeline] = useState([]);
  const [pending, setPending] = useState([]);
  const [interviews, setInterviews] = useState([]);
  const [rejections, setRejections] = useState([]);
  const [accepted, setAccepted] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      try {
        const [all, pend, iv, rej, acc] = await Promise.all([
          loadAllPipelineCandidates().catch(() => []),
          loadPendingForHr().catch(() => []),
          listInterviews({ limit: 100 }).then((r) => r?.data?.interviews || []).catch(() => []),
          listRejections().then((r) => r?.data?.detailed || []).catch(() => []),
          listAccepted({ limit: 100 }).then((r) => r?.data?.accepted || []).catch(() => []),
        ]);
        if (cancelled) return;
        setPipeline(all);
        setPending(pend);
        setInterviews(iv);
        setRejections(rej);
        setAccepted(acc);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <>
      <div className="info-bar" style={{ background: 'rgba(48,63,159,.08)', borderColor: 'rgba(48,63,159,.25)', marginBottom: 12, padding: 10, borderRadius: 6 }}>
        <i className="fa-solid fa-eye" /> <strong>Read-only oversight:</strong> Crew Manager can view recruitment data. Write actions (create / pass / reject / accept) are for Senior Officer, Officer, and HR Director.
      </div>

      <div className="row">
        <div className="c4"><div className="sc"><div className="sl">Pipeline</div><div className="sv">{pipeline.length}</div></div></div>
        <div className="c4"><div className="sc"><div className="sl">Pending Screening</div><div className="sv">{pending.length}</div></div></div>
        <div className="c4"><div className="sc"><div className="sl">Interviews</div><div className="sv">{interviews.length}</div></div></div>
        <div className="c4"><div className="sc"><div className="sl">Accepted</div><div className="sv">{accepted.length}</div></div></div>
      </div>

      <div className="tabs">
        {[
          ['pipeline', 'Pipeline Overview'],
          ['pending', 'Pending Screening'],
          ['interviews', 'Interview Schedule'],
          ['rejections', 'Rejection Reports'],
          ['accepted', 'Accepted'],
        ].map(([id, label]) => (
          <button
            key={id}
            type="button"
            className={`tb ${tab === id ? 'active' : ''}`}
            onClick={() => setTab(id)}
          >
            {label}
          </button>
        ))}
      </div>

      {loading && <div style={{ padding: 12, opacity: 0.7 }}>Loading…</div>}

      {tab === 'pipeline' && (
        <div className="card">
          <div className="ch"><h3>Pipeline Overview (view only)</h3></div>
          <div className="tw">
            <table>
              <thead><tr><th>Name</th><th>Rank</th><th>Stage</th><th>Email</th><th>Updated</th></tr></thead>
              <tbody>
                {!pipeline.length && <tr><td colSpan={5} style={{ textAlign: 'center', opacity: 0.7 }}>No candidates</td></tr>}
                {pipeline.map((c) => (
                  <tr key={c.id}>
                    <td style={{ fontWeight: 600 }}>{c.fullName}</td>
                    <td>{c.rank || '—'}</td>
                    <td><span className="b b-blue">{c.stage}</span></td>
                    <td>{c.email || '—'}</td>
                    <td>{c.updatedAt ? new Date(c.updatedAt).toLocaleDateString() : '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'pending' && (
        <div className="card">
          <div className="ch"><h3>Pending Screening (view only)</h3></div>
          <div className="tw">
            <table>
              <thead><tr><th>Name</th><th>Rank</th><th>Nationality</th><th>Email</th></tr></thead>
              <tbody>
                {!pending.length && <tr><td colSpan={4} style={{ textAlign: 'center', opacity: 0.7 }}>None</td></tr>}
                {pending.map((c) => (
                  <tr key={c.id}>
                    <td style={{ fontWeight: 600 }}>{c.fullName}</td>
                    <td>{c.rank || '—'}</td>
                    <td>{c.nationality || '—'}</td>
                    <td>{c.email || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'interviews' && (
        <div className="card">
          <div className="ch"><h3>Interview Schedule (view only)</h3></div>
          <div className="tw">
            <table>
              <thead><tr><th>When</th><th>Candidate</th><th>Mode</th><th>Interviewer</th><th>Outcome</th></tr></thead>
              <tbody>
                {!interviews.length && <tr><td colSpan={5} style={{ textAlign: 'center', opacity: 0.7 }}>None</td></tr>}
                {interviews.map((c) => (
                  <tr key={c.id}>
                    <td>{c.interview?.scheduledAt ? new Date(c.interview.scheduledAt).toLocaleString() : '—'}</td>
                    <td style={{ fontWeight: 600 }}>{c.fullName}</td>
                    <td>{c.interview?.mode || '—'}</td>
                    <td>{c.interview?.interviewerName || '—'}</td>
                    <td>{c.interview?.outcome || 'Pending'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'rejections' && (
        <div className="card">
          <div className="ch"><h3>Rejection Reports (view only)</h3></div>
          <div className="tw">
            <table>
              <thead><tr><th>Name</th><th>Reason</th><th>Stage</th><th>Date</th></tr></thead>
              <tbody>
                {!rejections.length && <tr><td colSpan={4} style={{ textAlign: 'center', opacity: 0.7 }}>None</td></tr>}
                {rejections.map((c) => (
                  <tr key={c.id}>
                    <td style={{ fontWeight: 600 }}>{c.fullName}</td>
                    <td>{c.rejectionReason || '—'}</td>
                    <td>{c.rejectedAtStage || '—'}</td>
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
          <div className="ch"><h3>Accepted → Available Crew (view only)</h3></div>
          <div className="tw">
            <table>
              <thead><tr><th>Name</th><th>Rank</th><th>CrewMember</th><th>Archived</th></tr></thead>
              <tbody>
                {!accepted.length && <tr><td colSpan={4} style={{ textAlign: 'center', opacity: 0.7 }}>None</td></tr>}
                {accepted.map((c) => (
                  <tr key={c.id}>
                    <td style={{ fontWeight: 600 }}>{c.fullName}</td>
                    <td>{c.rank || '—'}</td>
                    <td>{c.crewMemberId || '—'}</td>
                    <td>{c.archived ? 'Yes' : 'No'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </>
  );
}
