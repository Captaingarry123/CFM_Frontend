import React from 'react';
import { DataService } from '../shared/services/DataService';
import { RL, TEAM_MEMBERS } from '../shared/constants/data';
import { PagedTable } from './PagedTable';

/**
 * TasksScreen - Unified Tasks Module
 * Reference: Doc 00 Section 10
 * 
 * Rules:
 * - Who may assign: L4 -> L3,L2,L1 | L3 -> L2,L1 | L2 -> L1 | L1 cannot assign
 * - 4-Step Lifecycle:
 *   1. Assigner: Assign Task
 *   2. Assignee: Acknowledge or Request Clarification
 *   3. Assignee: Close Out (work done, evidence attached)
 *   4. Assigner: Verify & Close or Reopen
 */
export function TasksScreen({ currentRole, myLevel, onOpenForm, onShowTrail }) {
  const allTasks = DataService.listRecords({ wf: 'WF-TSK' });

  // Tasks assigned to this role
  const toMe = allTasks.filter((r) => r.data?.assignee_role === currentRole);

  // Tasks this role assigned to subordinates
  const byMe = allTasks.filter((r) => r.by === currentRole);

  const getTaskStatusBadge = (r) => {
    if (r.status === 'Closed') return <span className="inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-[rgba(46,204,113,0.28)] bg-[rgba(46,204,113,0.14)] text-[#2ecc71]">Closed</span>;
    if (r.idx === 0) return <span className="inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-[rgba(244,185,66,0.28)] bg-[rgba(244,185,66,0.14)] text-gold">Clarification Requested</span>;
    if (r.idx === 1) return <span className="inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-[rgba(26,143,227,0.28)] bg-[rgba(26,143,227,0.14)] text-[#1a8fe3]">Assigned</span>;
    if (r.idx === 2) {
      return r.status === 'Returned' ? (
        <span className="inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-[rgba(244,185,66,0.28)] bg-[rgba(244,185,66,0.14)] text-gold">Reopened</span>
      ) : (
        <span className="inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-[rgba(15,196,181,0.28)] bg-[rgba(15,196,181,0.14)] text-[#0fc4b5]">Acknowledged</span>
      );
    }
    return <span className="inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-[rgba(142,68,173,0.28)] bg-[rgba(142,68,173,0.14)] text-[#a855f7]">Closed Out · Pending Verification</span>;
  };

  const getPriorityBadge = (pri) => {
    const p = pri || 'Normal';
    const cls = p === 'Critical' ? 'inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-[rgba(232,69,69,0.28)] bg-[rgba(232,69,69,0.14)] text-[#e84545]' : p === 'High' ? 'inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-[rgba(244,185,66,0.28)] bg-[rgba(244,185,66,0.14)] text-gold' : 'inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-[rgba(26,143,227,0.28)] bg-[rgba(26,143,227,0.14)] text-[#1a8fe3]'
    return <span className={cls}>{p}</span>;
  };

  const getNextActionBtn = (r) => {
    if (!DataService.isOpen(r) || DataService.roleAt(r) !== currentRole) {
      return <span className="text-text2">—</span>;
    }
    const labelMap = {
      0: 'Clarify & Re-issue',
      1: 'Acknowledge',
      2: 'Close Out',
      3: 'Verify Close-Out'
    };
    const formMap = {
      0: 'm-assign',
      1: 'f-task-ack',
      2: 'f-task-close',
      3: 'f-task-verify'
    };
    return (
      <button
        className="inline-flex items-center gap-[5px] whitespace-nowrap rounded-[7px] border border-brand bg-brand px-2.5 py-1 text-[10.5px] text-white cursor-pointer transition-all hover:bg-brand-dark hover:text-white"
        onClick={() => onOpenForm(formMap[r.idx] || 'f-task-ack', r.id)}
      >
        {labelMap[r.idx]}
      </button>
    );
  };

  const canAssign = myLevel > 1;

  return (
    <div className="block animate-[fadeIn_0.15s_ease-in-out]">
      <div className="mb-[18px] flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-extrabold tracking-[-0.2px] text-text-strong">My Tasks</h2>
          <div className="mt-0.5 text-[11.5px] text-text2">
            Acknowledge within 24h, then Close Out with evidence. The assigner Verifies &amp; Closes.
          </div>
        </div>
        {canAssign && (
          <div className="flex flex-wrap gap-2">
            <button className="inline-flex items-center gap-[5px] whitespace-nowrap rounded-[7px] border border-brand bg-brand px-3 py-1.5 text-[11px] text-white cursor-pointer transition-all hover:bg-brand-dark hover:text-white" onClick={() => onOpenForm('m-assign')}>
              <i className="fa-solid fa-user-plus"></i> Assign Task
            </button>
          </div>
        )}
      </div>

      {/* KPI Tiles */}
      <div className="mb-[18px] flex flex-wrap gap-3.5">
        <div className="relative min-w-[150px] flex-1 rounded-xl border border-border bg-card px-4 pb-3.5 pl-[22px] pt-4 shadow-[0_4px_14px_rgba(13,27,42,0.12)] before:pointer-events-none before:absolute before:bottom-2.5 before:left-0 before:top-2.5 before:w-1 before:rounded-r-[3px] before:bg-brand">
          <div className="text-[10px] font-semibold uppercase tracking-[0.5px] text-text2">To Acknowledge</div>
          <div className="my-1 text-[26px] font-extrabold leading-[1.15] text-text-strong">{toMe.filter((r) => DataService.isOpen(r) && r.idx === 1).length}</div>
          <div className="text-[10.5px] text-text2">Within 24h</div>
        </div>
        <div className="relative min-w-[150px] flex-1 rounded-xl border border-border bg-card px-4 pb-3.5 pl-[22px] pt-4 shadow-[0_4px_14px_rgba(13,27,42,0.12)] before:pointer-events-none before:absolute before:bottom-2.5 before:left-0 before:top-2.5 before:w-1 before:rounded-r-[3px] before:bg-brand">
          <div className="text-[10px] font-semibold uppercase tracking-[0.5px] text-text2">To Close Out</div>
          <div className="my-1 text-[26px] font-extrabold leading-[1.15] text-text-strong" style={{ color: 'var(--gold)' }}>
            {toMe.filter((r) => DataService.isOpen(r) && r.idx === 2).length}
          </div>
          <div className="text-[10.5px] text-text2">Acknowledged / Reopened</div>
        </div>
        {canAssign && (
          <>
            <div className="relative min-w-[150px] flex-1 rounded-xl border border-border bg-card px-4 pb-3.5 pl-[22px] pt-4 shadow-[0_4px_14px_rgba(13,27,42,0.12)] before:pointer-events-none before:absolute before:bottom-2.5 before:left-0 before:top-2.5 before:w-1 before:rounded-r-[3px] before:bg-brand">
              <div className="text-[10px] font-semibold uppercase tracking-[0.5px] text-text2">To Verify &amp; Close</div>
              <div className="my-1 text-[26px] font-extrabold leading-[1.15] text-text-strong" style={{ color: 'var(--brand-light)' }}>
                {byMe.filter((r) => DataService.isOpen(r) && r.idx === 3).length}
              </div>
              <div className="text-[10.5px] text-text2">Closed Out by team</div>
            </div>
            <div className="relative min-w-[150px] flex-1 rounded-xl border border-border bg-card px-4 pb-3.5 pl-[22px] pt-4 shadow-[0_4px_14px_rgba(13,27,42,0.12)] before:pointer-events-none before:absolute before:bottom-2.5 before:left-0 before:top-2.5 before:w-1 before:rounded-r-[3px] before:bg-brand">
              <div className="text-[10px] font-semibold uppercase tracking-[0.5px] text-text2">Assigned by me — open</div>
              <div className="my-1 text-[26px] font-extrabold leading-[1.15] text-text-strong">{byMe.filter((r) => DataService.isOpen(r)).length}</div>
              <div className="text-[10.5px] text-text2">Pending completion</div>
            </div>
          </>
        )}
      </div>

      {/* Table 1: Tasks assigned to me */}
      <div className="rounded-[11px] border border-border bg-card p-[18px] " style={{ marginBottom: 14 }}>
        <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-[13px] font-bold text-text-strong">
            <i className="fa-solid fa-inbox" style={{ color: 'var(--brand)', marginRight: 6 }}></i>{' '}
            Tasks assigned to me
          </h3>
        </div>
        <PagedTable
          items={toMe}
          pageSize={8}
          emptyLabel="No tasks assigned to you"
          emptyColSpan={8}
          headers={['Task', 'Title', 'Related', 'Assigned By', 'Due', 'Priority', 'Status', 'Action']}
          renderRow={(r) => (
            <tr key={r.id}>
              <td>
                <strong className="cursor-pointer text-brand-light underline decoration-dotted underline-offset-[3px]" onClick={() => onShowTrail(r.id)}>
                  {r.id}
                </strong>
              </td>
              <td>{r.title}</td>
              <td>{r.data?.rel || '—'}</td>
              <td>{RL[r.by] || r.by}</td>
              <td>{r.data?.due || '—'}</td>
              <td>{getPriorityBadge(r.data?.pri)}</td>
              <td>{getTaskStatusBadge(r)}</td>
              <td>{getNextActionBtn(r)}</td>
            </tr>
          )}
        />
      </div>

      {/* Table 2: Tasks I assigned (Hidden for L1 Safety Assistant per Doc 00 Section 10.1) */}
      {canAssign && (
        <div className="rounded-[11px] border border-border bg-card p-[18px] ">
          <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-[13px] font-bold text-text-strong">
              <i className="fa-solid fa-user-plus" style={{ color: 'var(--brand)', marginRight: 6 }}></i>{' '}
              Tasks I assigned
            </h3>
            <button className="inline-flex items-center gap-[5px] whitespace-nowrap rounded-[7px] border border-brand bg-brand px-2.5 py-1 text-[10.5px] text-white cursor-pointer transition-all hover:bg-brand-dark hover:text-white" onClick={() => onOpenForm('m-assign')}>
              <i className="fa-solid fa-plus"></i> Assign Task
            </button>
          </div>
          <PagedTable
            items={byMe}
            pageSize={8}
            emptyLabel="You have not assigned any tasks"
            emptyColSpan={7}
            headers={['Task', 'Title', 'Assigned To', 'Due', 'Priority', 'Status', 'Action']}
            renderRow={(r) => (
              <tr key={r.id}>
                <td>
                  <strong className="cursor-pointer text-brand-light underline decoration-dotted underline-offset-[3px]" onClick={() => onShowTrail(r.id)}>
                    {r.id}
                  </strong>
                </td>
                <td>{r.title}</td>
                <td>{RL[r.data?.assignee_role] || r.data?.assignee_role}</td>
                <td>{r.data?.due || '—'}</td>
                <td>{getPriorityBadge(r.data?.pri)}</td>
                <td>{getTaskStatusBadge(r)}</td>
                <td>{getNextActionBtn(r)}</td>
              </tr>
            )}
          />
        </div>
      )}
    </div>
  );
}
