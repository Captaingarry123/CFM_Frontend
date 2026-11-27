import React, { useMemo, useState } from 'react';
import { WF, RL } from '../shared/constants/data';
import { DataService } from '../shared/services/DataService';
import { L1_FORMS } from '../portals/l1_assistant/forms';
import { PagedTable } from './PagedTable';

/**
 * WorkflowsScreen - Safety workflows (core + TBT/MTG/ESC)
 * Reference: Doc 00 Section 9.4 · Doc 04 SA-relevant set
 *
 * UX: segmented control (Where I act | All workflows) + Choose workflow dropdown.
 * Selection drives the middle detail (steps + live records). No chip wall / tall list.
 */
export function WorkflowsScreen({ currentRole, onStartWorkflow, onShowTrail }) {
  const [segment, setSegment] = useState('mine');
  const [chosen, setChosen] = useState('');
  const allRecords = DataService.listRecords();
  const workflowEntries = useMemo(() => Object.entries(WF), []);

  const isRoleInWorkflow = (steps, wfId) => {
    // SA acts on drill/TBT/MTG close steps, bulletin chase, tasks as assignee, and escalations as raiser.
    if (['WF-DRILL', 'WF-TBT', 'WF-MTG', 'WF-BUL', 'WF-TSK', 'WF-ESC'].includes(wfId)) {
      return steps.some(
        (s) =>
          s[0] === currentRole ||
          s[0] === 'ASSIGNEE' ||
          s[0] === 'RAISER' ||
          (wfId === 'WF-BUL' && s[0] === 'SA')
      );
    }
    return steps.some(
      (s) =>
        s[0] === currentRole ||
        (s[0] === 'ASSIGNER' && currentRole !== 'SA') ||
        s[0] === 'ASSIGNEE'
    );
  };

  const setSegmentMode = (next) => {
    setSegment(next);
    setChosen('');
  };

  const onChooseWorkflow = (e) => {
    const id = e.target.value;
    setChosen(id);
  };

  const visibleEntries = useMemo(() => {
    if (chosen) {
      return workflowEntries.filter(([id]) => id === chosen);
    }
    if (segment === 'mine') {
      return workflowEntries.filter(([id, w]) => isRoleInWorkflow(w.steps, id));
    }
    return workflowEntries;
  }, [chosen, segment, workflowEntries, currentRole]);

  return (
    <div className="block animate-[fadeIn_0.15s_ease-in-out]">
      <div className="mb-[18px] flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-extrabold tracking-[-0.2px] text-text-strong">Safety Workflows</h2>
          <div className="mt-0.5 text-[11.5px] text-text2">Your steps are highlighted</div>
        </div>
      </div>

      <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
        <div
          className="inline-flex items-stretch gap-0.5 rounded-[10px] border border-border bg-card p-[3px]"
          role="group"
          aria-label="Workflow view"
        >
          <button
            type="button"
            className={segment === 'mine' ? 'cursor-pointer whitespace-nowrap rounded-lg border-none bg-brand px-3.5 py-2 text-xs font-bold leading-tight text-white' : 'cursor-pointer whitespace-nowrap rounded-lg border-none bg-transparent px-3.5 py-2 text-xs font-bold leading-tight text-text2 transition-[background,color] hover:bg-navy3/70 hover:text-text'}
            onClick={() => setSegmentMode('mine')}
            aria-pressed={segment === 'mine'}
          >
            Where I act
          </button>
          <button
            type="button"
            className={segment === 'all' ? 'cursor-pointer whitespace-nowrap rounded-lg border-none bg-brand px-3.5 py-2 text-xs font-bold leading-tight text-white' : 'cursor-pointer whitespace-nowrap rounded-lg border-none bg-transparent px-3.5 py-2 text-xs font-bold leading-tight text-text2 transition-[background,color] hover:bg-navy3/70 hover:text-text'}
            onClick={() => setSegmentMode('all')}
            aria-pressed={segment === 'all'}
          >
            All workflows
          </button>
        </div>

        <div className="flex min-w-[min(100%,320px)] flex-[1_1_260px] items-center justify-end gap-2.5">
          <label className="whitespace-nowrap text-[11px] font-bold tracking-[0.2px] text-text2" htmlFor="wf-choose-select">
            Choose workflow
          </label>
          <select
            id="wf-choose-select"
            className="min-w-[220px] max-w-[360px] flex-[1_1_220px] cursor-pointer rounded-[7px] border border-border bg-card2 px-[11px] py-2 font-[inherit] text-xs text-text outline-none focus:border-brand"
            value={chosen}
            onChange={onChooseWorkflow}
            aria-label="Select a workflow"
          >
            <option value="">Select a workflow</option>
            {workflowEntries.map(([id, w]) => (
              <option key={id} value={id}>
                {w.short} · {w.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="min-w-0">
        {visibleEntries.length === 0 ? (
          <div className="rounded-[11px] border border-border bg-card p-[18px] " style={{ padding: 18, textAlign: 'center' }}>
            <span className="text-text2">No workflows match this view</span>
          </div>
        ) : (
          visibleEntries.map(([id, w]) => {
            const liveRecords = allRecords.filter((r) => r.wf === id && DataService.isOpen(r));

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
                  {w.form && L1_FORMS[w.form] && !L1_FORMS[w.form].blocked && (
                    <button className="inline-flex items-center gap-[5px] whitespace-nowrap rounded-[7px] border border-brand bg-brand px-3 py-1.5 text-[11px] text-white cursor-pointer transition-all hover:bg-brand-dark hover:text-white" onClick={() => onStartWorkflow(w.form)}>
                      <i className="fa-solid fa-plus"></i> Start
                    </button>
                  )}
                  {w.form && L1_FORMS[w.form]?.blocked && (
                    <span className="inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-[rgba(152,175,199,0.18)] bg-[rgba(152,175,199,0.1)] text-text2">
                      <i className="fa-solid fa-ship"></i> Started by the vessel
                    </span>
                  )}
                </div>

                <div className="flex items-stretch gap-0 overflow-x-auto py-1 pb-1.5">
                  {w.steps.map((s, idx) => {
                    const isMyStep =
                      s[0] === currentRole ||
                      (s[0] === 'ASSIGNER' && currentRole !== 'SA') ||
                      s[0] === 'ASSIGNEE' ||
                      (s[0] === 'RAISER' && currentRole === 'SA') ||
                      (id === 'WF-DRILL' && s[0] === 'SA') ||
                      (id === 'WF-TBT' && s[0] === 'SA') ||
                      (id === 'WF-MTG' && s[0] === 'SA') ||
                      (id === 'WF-BUL' && s[0] === 'SA');

                    return (
                      <React.Fragment key={idx}>
                        <div className={isMyStep ? 'relative flex-[1_0_128px] rounded-[9px] border border-brand bg-brand-glow px-2.5 py-2.5' : 'relative flex-[1_0_128px] rounded-[9px] border border-border bg-card2 px-2.5 py-2.5'}>
                          <div className={isMyStep ? 'mb-1.5 flex h-5 w-5 items-center justify-center rounded-full border border-brand bg-brand text-[10px] font-extrabold text-white' : 'mb-1.5 flex h-5 w-5 items-center justify-center rounded-full border border-border bg-navy3 text-[10px] font-extrabold'}>{idx + 1}</div>
                          <div className="text-[10.5px] font-bold text-text-strong">
                            {RL[s[0]] || s[0]}
                            {isMyStep && <span className="ml-[3px] rounded bg-brand px-[5px] py-px text-[8.5px] text-white">YOU</span>}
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
                  items={liveRecords}
                  pageSize={8}
                  emptyLabel="No open records"
                  emptyColSpan={7}
                  headers={['Ref', 'Vessel', 'Subject', 'Current Step', 'Waiting On', 'SLA', 'Progress']}
                  renderRow={(r) => {
                    const step = DataService.stepAt(r);
                    const waitingRole = DataService.roleAt(r);
                    const isWaitingOnMe = waitingRole === currentRole;
                    const progressPct = Math.round((r.idx / (w.steps.length - 1)) * 100);
                    return (
                      <tr key={r.id}>
                        <td>
                          <strong className="cursor-pointer text-brand-light underline decoration-dotted underline-offset-[3px]" onClick={() => onShowTrail(r.id)}>
                            {r.id}
                          </strong>
                        </td>
                        <td>{r.vessel}</td>
                        <td>{r.title}</td>
                        <td>
                          <span className={`${isWaitingOnMe ? 'inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-white/20 bg-brand-glow text-brand-light' : 'inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-[rgba(26,143,227,0.28)] bg-[rgba(26,143,227,0.14)] text-[#1a8fe3]'}`}>
                            Step {r.idx + 1} · {step[1].split(' — ')[0]}
                          </span>
                        </td>
                        <td>
                          {RL[waitingRole] || waitingRole}{' '}
                          {isWaitingOnMe && <span className="inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-white/20 bg-brand-glow text-brand-light">You</span>}
                        </td>
                        <td>
                          <span className="inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-[rgba(152,175,199,0.18)] bg-[rgba(152,175,199,0.1)] text-text2">{step[2]}</span>
                        </td>
                        <td>
                          <div className="mt-1 h-[5px] overflow-hidden rounded-[3px] bg-border" style={{ width: 110 }}>
                            <div
                              className="h-full rounded-[3px] bg-success"
                              style={{ width: `${Math.min(100, progressPct)}%` }}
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
