import React, { useState } from 'react';
import { DEMO_TODAY, WF, RL } from '../shared/constants/data';
import { DataService } from '../shared/services/DataService';
import { L1_FORMS } from '../portals/l1_assistant/forms';
import { PagedTable } from './PagedTable';

const vesselForms = new Set([
  'f-inc', 'f-nm', 'f-obs', 'f-ra', 'f-jsa', 'f-eq', 'f-ppe',
  'f-drill-report', 'f-tbt-report', 'f-mtg-report', 'f-emr-data',
]);

function getSla(record) {
  const due = record.data?.due || record.data?.plan_date;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(due)) return '';
  const days = Math.round((Date.parse(due) - Date.parse(DEMO_TODAY)) / 86400000);
  if (!Number.isFinite(days)) return '';
  return days === 0 ? 'Due today' : days < 0 ? `-${Math.abs(days)}d` : `${days}d`;
}

export function WorkflowsScreen({ currentRole, onStartWorkflow, onShowTrail }) {
  const [filter, setFilter] = useState('mine');
  const records = DataService.listRecords();
  const recordIds = new Set(records.map((record) => record.id));
  const workflows = Object.entries(WF);
  const isMyStep = (role) => role === currentRole || ['ASSIGNEE', 'REQUESTER'].includes(role)
    || (role === 'SCHED' && ['FSO', 'SUPT', 'SM'].includes(currentRole));
  const visibleEntries = workflows.filter(([id, workflow]) =>
    filter === 'all' || filter === id || (filter === 'mine' && workflow.steps.some(([role]) => isMyStep(role))),
  );

  return (
    <div className="block animate-[fadeIn_0.15s_ease-in-out]">
      <div className="mb-[18px] flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-extrabold tracking-[-0.2px] text-text-strong">Safety Workflows</h2>
          <div className="mt-0.5 text-[11.5px] text-text2">Your steps are highlighted</div>
        </div>
      </div>

      <div className="mb-4 flex flex-wrap gap-1.5" role="group" aria-label="Workflow filters">
        {[
          ['mine', 'Where I act'],
          ['all', 'All workflows'],
          ...workflows.map(([id, workflow]) => [id, workflow.short]),
        ].map(([id, label]) => (
          <button
            key={id}
            type="button"
            aria-pressed={filter === id}
            onClick={() => setFilter(id)}
            className={`rounded-full border px-3 py-1.5 text-xs ${filter === id ? 'border-brand bg-brand text-white' : 'border-border bg-card2 text-text2 hover:border-brand hover:text-brand-light'}`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="min-w-0">
        {visibleEntries.length === 0 ? (
          <div className="rounded-[11px] border border-border bg-card p-[18px] " style={{ padding: 18, textAlign: 'center' }}>
            <span className="text-text2">No workflows match this view</span>
          </div>
        ) : (
          visibleEntries.map(([id, w]) => {
            const liveRecords = records.filter((record) => record.wf === id && DataService.isOpen(record));
            const examples = (w.examples || []).filter(([ref]) => !recordIds.has(ref))
              .map(([ref, vessel, title, idx, sla, owner]) => ({
                id: ref, wf: id, vessel, title, idx, sla, owner, example: true,
              }));
            const vesselStarted = vesselForms.has(w.form);

            return (
              <div className="rounded-[11px] border border-border bg-card p-[18px] " key={id} style={{ marginBottom: 14 }}>
                <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-[13px] font-bold text-text-strong">
                      <i
                        className={`fa-solid ${w.icon}`}
                        style={{ color: 'var(--brand)', marginRight: 6 }}
                      ></i>{' '}
                      {w.name}{' '}
                      <span className="text-text2" style={{ fontWeight: 500 }}>
                        · {id}
                      </span>
                    </h3>
                    <div className="text-text2" style={{ fontSize: 11, marginTop: 3 }}>
                      Trigger: {w.trigger}
                    </div>
                  </div>
                  {vesselStarted && (
                    <span className="rounded-full border border-border bg-card2 px-2 py-0.5 text-[11px] text-text2">
                      <i className="fa-solid fa-ship" aria-hidden="true"></i> Started by the vessel
                    </span>
                  )}
                  {!vesselStarted && L1_FORMS[w.form] && (
                    <button type="button" className="inline-flex items-center gap-[5px] whitespace-nowrap rounded-[7px] border border-brand bg-brand px-3 py-1.5 text-[11px] text-white cursor-pointer transition-all hover:bg-brand-dark hover:text-white" onClick={() => onStartWorkflow(w.form)}>
                      <i className="fa-solid fa-plus"></i> Start
                    </button>
                  )}
                </div>

                <div className="flex items-stretch gap-0 overflow-x-auto py-1 pb-1.5">
                  {w.steps.map((s, idx) => {
                    const mine = isMyStep(s[0]);
                    return (
                      <React.Fragment key={idx}>
                        <div className={mine ? 'relative flex-[1_0_128px] rounded-[9px] border border-brand bg-brand-glow px-2.5 py-2.5' : 'relative flex-[1_0_128px] rounded-[9px] border border-border bg-card2 px-2.5 py-2.5'}>
                          <div className={mine ? 'mb-1.5 flex h-5 w-5 items-center justify-center rounded-full border border-brand bg-brand text-[10px] font-extrabold text-white' : 'mb-1.5 flex h-5 w-5 items-center justify-center rounded-full border border-border bg-navy3 text-[10px] font-extrabold'}>{idx + 1}</div>
                          <div className="text-[10.5px] font-bold text-text-strong">
                            {RL[s[0]] || s[0]}
                            {mine && <span className="ml-[3px] rounded bg-brand px-[5px] py-px text-[8.5px] text-white">YOU</span>}
                          </div>
                          <div className="mt-[3px] text-[10.5px] leading-[1.35] text-text2">{s[1]}</div>
                          <div className="mt-[5px] text-[9.5px] text-gold">
                            <i className="fa-regular fa-clock"></i> {s[2]}
                          </div>
                        </div>
                        {idx < w.steps.length - 1 && (
                          <div className="flex items-center px-1 text-[10px] text-text2">
                            <i className="fa-solid fa-chevron-right"></i>
                          </div>
                        )}
                      </React.Fragment>
                    );
                  })}
                </div>

                {w.note && (
                  <div className="mb-2.5 flex items-start gap-2.5 rounded-[9px] border border-[rgba(243,156,18,0.25)] bg-[rgba(243,156,18,0.1)] px-3.5 py-2.5 text-xs leading-normal text-[#f5c842]" style={{ margin: '12px 0 0' }}>
                    <i className="fa-solid fa-code-branch"></i>
                    <div>{w.note}</div>
                  </div>
                )}

                <h4 className="mb-2 mt-3.5 text-[10.5px] uppercase tracking-[0.6px] text-text2">Live records in this workflow</h4>
                <PagedTable
                  className="overflow-x-auto rounded-lg border border-border"
                  items={[...liveRecords, ...examples]}
                  pageSize={8}
                  emptyLabel="No open records"
                  emptyColSpan={7}
                  headers={['Ref', 'Vessel', 'Subject', 'Current Step', 'Waiting On', 'SLA', 'Progress']}
                  renderRow={(r) => {
                    const step = w.steps[r.idx] || DataService.stepAt(r);
                    const waitingRole = r.example ? r.owner || step[0] : DataService.roleAt(r);
                    const isWaitingOnMe = waitingRole === currentRole;
                    const progressPct = Math.min(100, Math.round((r.idx / Math.max(1, w.steps.length - 1)) * 100));
                    const sla = r.example ? r.sla : getSla(r) || w.examples?.find(([ref, , , idx]) => ref === r.id && idx === r.idx)?.[4];
                    const overdue = /^-\d/.test(sla);
                    const remaining = /^\d+d$/.test(sla);
                    return (
                      <tr key={r.id}>
                        <td>
                          {r.example ? <strong>{r.id}</strong> : (
                            <button type="button" className="font-semibold text-brand-light underline decoration-dotted underline-offset-[3px]" onClick={() => onShowTrail(r.id)}>
                              {r.id}
                            </button>
                          )}
                        </td>
                        <td>{r.vessel}</td>
                        <td>{r.title}</td>
                        <td>
                          <span className={`${isWaitingOnMe ? 'inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-white/20 bg-brand-glow text-brand-light' : 'inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-[rgba(26,143,227,0.28)] bg-[rgba(26,143,227,0.14)] text-[#1a8fe3]'}`}>
                            Step {r.idx + 1} · {step[1].split(/[—(,;]/)[0].trim()}
                          </span>
                        </td>
                        <td>
                          {RL[waitingRole] || waitingRole}{' '}
                          {isWaitingOnMe && <span className="inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-white/20 bg-brand-glow text-brand-light">You</span>}
                        </td>
                        <td>
                          <span className={overdue ? 'text-danger' : remaining ? 'text-success' : 'text-text2'}>
                            {overdue ? `${sla.slice(1)} overdue` : remaining ? `${sla} left` : sla || '—'}
                          </span>
                        </td>
                        <td>
                          <div className="mt-1 h-[5px] overflow-hidden rounded-[3px] bg-border" style={{ width: 110 }}>
                            <div
                              className={`h-full rounded-[3px] ${overdue ? 'bg-danger' : 'bg-success'}`}
                              style={{ width: `${progressPct}%` }}
                            ></div>
                          </div>
                        </td>
                      </tr>
                    );
                  }}
                />
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
