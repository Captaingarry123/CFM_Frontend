/**
 * One contract or offer letter: its terms, where it is in the chain, what
 * this role can do next, and the full history (who, role, when, why).
 */
import React, { useState } from 'react';
import { availableActions, canEdit, validateAction, formatDay, DOCUMENT_KINDS, STAGES, STAGE_LABEL } from './workflow';
import { formatDateTime } from '../../ui/report/reportExport';

const btn = 'rounded border !px-3 !py-1.5 !text-xs font-medium disabled:opacity-60';

function StageTrack({ stage }) {
  const steps = STAGES.filter((s) => s.id !== 'cancelled');
  const idx = steps.findIndex((s) => s.id === stage);
  return (
    <ol className="flex flex-wrap items-center gap-1 !text-[11px]" aria-label="Approval steps">
      {steps.map((s, i) => (
        <li key={s.id} className="flex items-center gap-1">
          <span
            aria-current={s.id === stage ? 'step' : undefined}
            className={`rounded border !px-2 !py-0.5 ${
              s.id === stage ? 'border-dx-text font-semibold text-dx-text' : i < idx ? 'border-dx-border text-dx-muted' : 'border-dx-border text-dx-faint'
            }`}
          >
            {s.label}
          </span>
          {i < steps.length - 1 ? <span className="text-dx-faint">›</span> : null}
        </li>
      ))}
      {stage === 'cancelled' ? <li className="!ml-2 font-semibold text-dx-text">Cancelled</li> : null}
    </ol>
  );
}

const TERMS = [
  ['Document', (d) => DOCUMENT_KINDS[d.kind] || d.kind],
  ['Crew member', (d) => d.crewName],
  ['Rank', (d) => d.rank],
  ['Vessel', (d) => d.vesselName],
  ['Port of joining', (d) => d.joiningPort],
  ['Start date', (d) => formatDay(d.startDate)],
  ['Duration', (d) => (d.durationMonths ? `${d.durationMonths} months` : '')],
  ['Basic wage', (d) => (d.wage ? `${d.currency || ''} ${Number(d.wage).toLocaleString('en-GB')}` : '')],
  ['Collective agreement', (d) => d.agreement],
];

export default function ContractDetail({ doc, role, busy, onAction, onEdit, onClose }) {
  const [pending, setPending] = useState(null); // action waiting for a reason
  const [reason, setReason] = useState('');
  const [error, setError] = useState('');
  const actions = availableActions(role, doc);

  const run = (a) => {
    if (a.reason && pending?.id !== a.id) {
      setPending(a);
      setReason('');
      setError('');
      return;
    }
    const err = validateAction(a.id, reason);
    if (err) return setError(err);
    onAction(a.id, reason).then(() => setPending(null));
  };

  return (
    <section className="!space-y-4 rounded-[var(--dx-radius)] border border-dx-border bg-dx-surface !p-4 text-dx-text">
      <header className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h3 className="!text-sm font-semibold">
            {doc.ref || doc.id} · {doc.crewName || '—'}
          </h3>
          <p className="!text-xs text-dx-muted">{STAGE_LABEL[doc.stage] || doc.stage}</p>
        </div>
        <button type="button" onClick={onClose} className={`${btn} border-dx-border text-dx-text hover:bg-dx-surface-2`}>
          Close
        </button>
      </header>

      <StageTrack stage={doc.stage} />

      <dl className="grid grid-cols-1 gap-x-6 gap-y-1 !text-xs sm:grid-cols-2 lg:grid-cols-3">
        {TERMS.map(([label, get]) => (
          <div key={label} className="flex gap-2">
            <dt className="w-36 shrink-0 text-dx-muted">{label}</dt>
            <dd>{get(doc) || '—'}</dd>
          </div>
        ))}
      </dl>

      {actions.length || canEdit(role, doc) ? (
        <div className="!space-y-2 border-t border-dx-border !pt-3">
          <div className="flex flex-wrap gap-2">
            {canEdit(role, doc) ? (
              <button type="button" onClick={onEdit} className={`${btn} border-dx-border text-dx-text hover:bg-dx-surface-2`}>
                Edit draft
              </button>
            ) : null}
            {actions.map((a) => (
              <button
                key={a.id}
                type="button"
                disabled={busy}
                onClick={() => run(a)}
                className={
                  a.reason
                    ? `${btn} border-dx-border text-dx-text hover:bg-dx-surface-2`
                    : `${btn} border-dx-brand bg-dx-brand text-white hover:bg-dx-brand-dark`
                }
              >
                {a.label}
              </button>
            ))}
          </div>
          {pending ? (
            <div className="!space-y-2">
              <label className="flex flex-col gap-1">
                <span className="!text-[11px] font-medium text-dx-muted">Reason for “{pending.label}” (saved in the history) *</span>
                <textarea
                  rows={2}
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  className="w-full rounded border border-dx-border !px-2 !py-1.5 !text-xs"
                />
              </label>
              {error ? <p role="alert" className="!text-xs text-dx-danger">{error}</p> : null}
              <div className="flex gap-2">
                <button type="button" disabled={busy} onClick={() => run(pending)} className={`${btn} border-dx-text bg-dx-text text-white`}>
                  Confirm {pending.label.toLowerCase()}
                </button>
                <button type="button" onClick={() => setPending(null)} className={`${btn} border-dx-border text-dx-text`}>
                  Back
                </button>
              </div>
            </div>
          ) : null}
        </div>
      ) : null}

      <div className="!space-y-2 border-t border-dx-border !pt-3">
        <h4 className="!text-xs font-semibold uppercase tracking-wide text-dx-muted">History</h4>
        {(doc.history || []).length === 0 ? (
          <p className="!text-xs text-dx-muted">No history yet.</p>
        ) : (
          <table className="w-full !text-xs">
            <thead className="text-left text-dx-muted">
              <tr>
                <th className="!py-1 !pr-3 font-medium">When</th>
                <th className="!py-1 !pr-3 font-medium">Who</th>
                <th className="!py-1 !pr-3 font-medium">Step</th>
                <th className="!py-1 font-medium">Reason</th>
              </tr>
            </thead>
            <tbody>
              {doc.history.map((h, i) => (
                <tr key={i} className="border-t border-dx-border align-top">
                  <td className="whitespace-nowrap !py-1 !pr-3">{formatDateTime(h.at)}</td>
                  <td className="!py-1 !pr-3">
                    {h.by?.name || '—'}
                    {h.by?.role ? <span className="block text-dx-muted">{h.by.role}</span> : null}
                  </td>
                  <td className="!py-1 !pr-3">
                    {h.label || h.action}
                    {h.toStage ? <span className="block text-dx-muted">→ {STAGE_LABEL[h.toStage] || h.toStage}</span> : null}
                  </td>
                  <td className="!py-1">{h.reason || '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </section>
  );
}
