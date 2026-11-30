import React from 'react';
import { RL } from '../shared/constants/data';
import { DataService } from '../shared/services/DataService';
import { STEPFORM } from '../shared/constants/data';
import { PagedTable } from './PagedTable';

/**
 * Escalations — Doc 04 §5.10 / HTML s-escalations
 * Raise → Acknowledge → Resolve → Raiser confirms.
 */
export function EscalationsScreen({ currentRole = 'SA', onOpenForm, onShowTrail, onNavMatrix, onToast }) {
  const all = DataService.listRecords({ wf: 'WF-ESC' });
  const openFirst = (a, b) => Number(DataService.isOpen(b)) - Number(DataService.isOpen(a));
  const toMe = all.filter((r) => r.data?.esc_to_role === currentRole || r.data?.chain?.includes(currentRole)).sort(openFirst);
  const byMe = all.filter((r) => (r.by === currentRole || r.data?.raiser_role === currentRole) && !toMe.includes(r)).sort(openFirst);
  const actionable = all.filter((r) => DataService.isOpen(r) && DataService.roleAt(r) === currentRole);

  const ackCount = actionable.filter((r) => r.idx === 1).length;
  const resolveCount = actionable.filter((r) => r.idx === 2).length;
  const needAnswer = byMe.filter(
    (r) => DataService.isOpen(r) && DataService.roleAt(r) === currentRole && (r.idx === 0 || r.idx === 3)
  ).length;
  const autoCount = toMe.filter((r) => r.data?.auto && DataService.isOpen(r)).length;

  const formFor = (r) => {
    const map = STEPFORM['WF-ESC'] || [];
    return map[r.idx];
  };

  const statusBadge = (r) => {
    const returned = r.status === 'Returned';
    const [label, tone] = r.data?.withdrawn || r.status === 'Rejected' ? ['Withdrawn', 'bg-card2 text-text2']
      : r.status === 'Closed' ? ['Closed', 'bg-green-500/15 text-success']
        : r.idx === 0 ? ['Returned', 'bg-yellow-500/15 text-gold']
          : r.idx === 1 ? ['Escalated', 'bg-brand-glow text-brand-light']
            : r.idx === 2 ? (returned ? ['Reopened', 'bg-yellow-500/15 text-gold'] : ['Acknowledged', 'bg-teal-500/15 text-[#2dd4bf]'])
              : ['Resolved · Pending Confirmation', 'bg-brand-glow text-brand-light'];
    return <span className={`inline-flex rounded-full border border-current px-2 py-0.5 text-[10.5px] font-semibold ${tone}`}>{label}</span>;
  };

  const pri = (p) => {
    if (p === 'Critical') return <span className="inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-[rgba(232,69,69,0.28)] bg-[rgba(232,69,69,0.14)] text-[#e84545]">Critical</span>;
    if (p === 'High') return <span className="inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-[rgba(244,185,66,0.28)] bg-[rgba(244,185,66,0.14)] text-gold">High</span>;
    return <span className="inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-[rgba(152,175,199,0.18)] bg-[rgba(152,175,199,0.1)] text-text2">Normal</span>;
  };

  const runSlaDemo = () => {
    const count = DataService.checkOverdue();
    onToast?.(count ? `${count} SLA breach(es) auto-escalated` : 'No new SLA breaches');
  };

  const fromCell = (r) => {
    if (r.data?.auto) {
      return (
        <>
          <span className="inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-[rgba(232,69,69,0.28)] bg-[rgba(232,69,69,0.14)] text-[#e84545]">AUTO</span>{' '}
          <span className="text-text2">{RL[r.data?.raiser_role] || ''}</span>
        </>
      );
    }
    return RL[r.data?.raiser_role] || RL[r.by] || r.by || '—';
  };

  const renderEscRow = (r, secondCol) => (
    <tr key={r.id}>
      <td>
        <strong className="cursor-pointer text-brand-light underline decoration-dotted underline-offset-[3px]" onClick={() => onShowTrail?.(r.id)}>
          {r.id}
        </strong>
      </td>
      <td>
        {secondCol === 'from'
          ? fromCell(r)
          : RL[r.data?.esc_to_role] || r.data?.to || '—'}
      </td>
      <td>{r.title}</td>
      <td>
        {r.data?.rel && DataService.getRecord(r.data.rel) ? (
          <button type="button" className="text-brand-light underline" onClick={() => onShowTrail?.(r.data.rel)}>{r.data.rel}</button>
        ) : r.data?.rel || '—'}
      </td>
      <td>{pri(r.data?.pri)}</td>
      <td>
        {statusBadge(r)}
        {r.data?.chain?.length > 0 && (
          <div className="text-[10px] text-text2">via {r.data.chain.map((role) => RL[role] || role).join(' → ')}</div>
        )}
      </td>
      <td>{DataService.isOpen(r) ? RL[DataService.roleAt(r)] || DataService.roleAt(r) : '—'}</td>
      <td>
        {DataService.isOpen(r) && DataService.roleAt(r) === currentRole ? (
          <button type="button" className="inline-flex items-center gap-[5px] whitespace-nowrap rounded-[7px] border border-brand bg-brand px-2.5 py-1 text-[10.5px] text-white cursor-pointer transition-all hover:bg-brand-dark hover:text-white" onClick={() => onOpenForm(formFor(r), r.id)}>
            {['Resubmit / Withdraw', 'Acknowledge', 'Resolve', 'Confirm'][r.idx]}
          </button>
        ) : (
          <button type="button" className="inline-flex items-center gap-[5px] whitespace-nowrap rounded-[7px] border border-border bg-card2 px-2.5 py-1 text-[10.5px] text-text2 cursor-pointer transition-all hover:border-brand hover:text-brand-light" onClick={() => onShowTrail?.(r.id)}>
            View
          </button>
        )}
      </td>
    </tr>
  );

  return (
    <div className="block animate-[fadeIn_0.15s_ease-in-out]" id="s-escalations">
      <div className="mb-[18px] flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-extrabold tracking-[-0.2px] text-text-strong">Escalations</h2>
          <div className="mt-0.5 text-[11.5px] text-text2">
            Escalated to you: Acknowledge, then Resolve — or Return / Escalate further with a reason.
            Raised by you: confirm the resolution or reopen it.
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <button className="inline-flex items-center gap-[5px] whitespace-nowrap rounded-[7px] border border-border bg-card2 px-3 py-1.5 text-[11px] text-text2 cursor-pointer transition-all hover:border-brand hover:text-brand-light" onClick={() => onNavMatrix?.()}>
            <i className="fa-solid fa-table-cells"></i> Matrix
          </button>
          <button className="inline-flex items-center gap-[5px] whitespace-nowrap rounded-[7px] border border-border bg-card2 px-3 py-1.5 text-[11px] text-text2 cursor-pointer transition-all hover:border-brand hover:text-brand-light" onClick={runSlaDemo}>
            <i className="fa-solid fa-stopwatch"></i> Run SLA check (demo)
          </button>
          <button className="inline-flex items-center gap-[5px] whitespace-nowrap rounded-[7px] border border-[rgba(230,81,0,0.4)] bg-[rgba(230,81,0,0.15)] px-3 py-1.5 text-[11px] text-[#EF6C00] cursor-pointer transition-all" onClick={() => onOpenForm('m-escalate')}>
            <i className="fa-solid fa-arrow-up"></i> Escalate
          </button>
        </div>
      </div>

      <div className="mb-2.5 flex items-start gap-2.5 rounded-[9px] border border-[rgba(26,143,227,0.25)] bg-[rgba(26,143,227,0.08)] px-3.5 py-2.5 text-xs leading-normal text-[#7cc0f5]" style={{ marginBottom: 14 }}>
        <i className="fa-solid fa-scale-balanced"></i>
        <div>
          Every escalation is a record: <strong>Raise → Acknowledge → Resolve → Raiser confirms</strong>.
          Return, Escalate further, Reopen and Withdraw always need a reason. When a step&apos;s SLA is
          breached DexCentral raises an <strong>AUTO</strong> escalation to the next level.
        </div>
      </div>

      <div className="mb-[18px] flex flex-wrap gap-3.5">
        <div className="min-w-[150px] flex-1 rounded-[11px] border border-border bg-card px-4 py-3.5">
          <div className="text-[10px] font-semibold uppercase tracking-[0.5px] text-text2">To acknowledge</div>
          <div className="my-1 text-[26px] font-extrabold leading-[1.15] text-text-strong" style={{ color: 'var(--brand-light, var(--brand))' }}>
            {ackCount}
          </div>
          <div className="text-[10.5px] text-text2">Escalated to me</div>
        </div>
        <div className="min-w-[150px] flex-1 rounded-[11px] border border-border bg-card px-4 py-3.5">
          <div className="text-[10px] font-semibold uppercase tracking-[0.5px] text-text2">To resolve</div>
          <div className="my-1 text-[26px] font-extrabold leading-[1.15] text-text-strong" style={{ color: 'var(--gold)' }}>
            {resolveCount}
          </div>
          <div className="text-[10.5px] text-text2">Acknowledged / Reopened</div>
        </div>
        <div className="min-w-[150px] flex-1 rounded-[11px] border border-border bg-card px-4 py-3.5">
          <div className="text-[10px] font-semibold uppercase tracking-[0.5px] text-text2">Raised by me — open</div>
          <div className="my-1 text-[26px] font-extrabold leading-[1.15] text-text-strong">{byMe.filter(DataService.isOpen.bind(DataService)).length}</div>
          <div className="text-[10.5px] text-text2">{needAnswer} need my answer</div>
        </div>
        <div className="min-w-[150px] flex-1 rounded-[11px] border border-border bg-card px-4 py-3.5">
          <div className="text-[10px] font-semibold uppercase tracking-[0.5px] text-text2">Auto-escalations (SLA)</div>
          <div className="my-1 text-[26px] font-extrabold leading-[1.15] text-text-strong" style={{ color: 'var(--danger)' }}>
            {autoCount}
          </div>
          <div className="text-[10.5px] text-text2">Open, to me</div>
        </div>
      </div>

      <div className="rounded-[11px] border border-border bg-card p-[18px] " style={{ marginBottom: 14 }}>
        <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-[13px] font-bold text-text-strong">Escalated to me — action required</h3>
        </div>
        <PagedTable
          items={toMe}
          pageSize={8}
          emptyLabel="Nothing escalated to you"
          emptyColSpan={8}
          headers={['Ref', 'From', 'Subject', 'Related', 'Priority', 'Status', 'With', 'Action']}
          renderRow={(r) => renderEscRow(r, 'from')}
        />
      </div>

      <div className="rounded-[11px] border border-border bg-card p-[18px] ">
        <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-[13px] font-bold text-text-strong">Raised by me</h3>
        </div>
        <PagedTable
          items={byMe}
          pageSize={8}
          emptyLabel="You have not raised any escalations"
          emptyColSpan={8}
          headers={['Ref', 'Escalated to', 'Subject', 'Related', 'Priority', 'Status', 'With', 'Action']}
          renderRow={(r) => renderEscRow(r, 'to')}
        />
      </div>
    </div>
  );
}
