import React from 'react';
import { WF, RL, DEMO_TODAY } from '../shared/constants/data';
import { DataService, useSafetyAssistantDataStore } from '../shared/services/DataService';
import { PagedTable } from './PagedTable';

const VESSEL_ROLES = ['MASTER', 'VSO', 'CREW', 'CO', '2O', '3O', 'BSN', 'ABOS', 'CE', '2E', '3E', 'ETO', 'OW', 'CCK'];

export function ActivityTable({ items, headers, renderRow, emptyColSpan, emptyLabel, tableId }) {
  return <div className="sa-activity-table-wrap overflow-x-auto"><table id={tableId} className="sa-activity-table">
    <thead><tr>{headers.map((heading) => <th key={heading}>{heading}</th>)}</tr></thead>
    <tbody>{items.length ? items.map(renderRow) : <tr><td colSpan={emptyColSpan} className="text-center text-text2">{emptyLabel}</td></tr>}</tbody>
  </table></div>;
}

/**
 * SchedRoot — HTML `.sched-root` schedule / live activity block
 * Used on Drill Register (WF-DRILL) and Training Records & Meetings (WF-TBT, WF-MTG).
 */
export function SchedRoot({ kinds, currentRole = 'SA', onAct, onShowTrail, paginate = true }) {
  useSafetyAssistantDataStore((state) => state.revision);
  const Table = paginate ? PagedTable : ActivityTable;
  const kindList = Array.isArray(kinds) ? kinds : String(kinds || '').split(',').filter(Boolean);
  const recs = DataService.listRecords()
    .filter((r) => kindList.includes(r.wf) && r.status !== 'Draft')
    .sort((a, b) => Number(DataService.isOpen(b)) - Number(DataService.isOpen(a)));

  const isVessel = (r) => DataService.isOpen(r) && VESSEL_ROLES.includes(DataService.roleAt(r));

  const what = (r) => {
    if (r.wf === 'WF-DRILL') return `${r.data?.drill || ''} drill`.trim() || r.title;
    if (r.wf === 'WF-TBT') return r.data?.topic || r.title;
    return r.title;
  };

  const scheduledBy = (r) => {
    if (r.data?.unsched || r.wf === 'WF-MTG') {
      return <span className="text-text2">Vessel-initiated</span>;
    }
    return RL[r.by] || r.by || '—';
  };

  const stepBadge = (r) => {
    if (!DataService.isOpen(r)) return <span className="inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-[rgba(46,204,113,0.28)] bg-[rgba(46,204,113,0.14)] text-[#2ecc71]">Closed</span>;
    if (r.status === 'Returned') return <span className="inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-[rgba(244,185,66,0.28)] bg-[rgba(244,185,66,0.14)] text-gold">Returned</span>;
    const step = (DataService.stepAt(r)[1] || '').split(' — ')[0];
    const label = isVessel(r) ? step : step.split(' (')[0];
    if (isVessel(r)) return <span className="inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-[rgba(244,185,66,0.28)] bg-[rgba(244,185,66,0.14)] text-gold">{label}</span>;
    const cls = DataService.roleAt(r) === currentRole ? 'inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-white/20 bg-brand-glow text-brand-light' : 'inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-[rgba(26,143,227,0.28)] bg-[rgba(26,143,227,0.14)] text-[#1a8fe3]'
    return <span className={cls}>{label}</span>;
  };

  const overdue = (r) =>
    isVessel(r) && r.data?.plan_date && r.data.plan_date < DEMO_TODAY ? (
      <>
        {' '}
        <span className="inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-[rgba(232,69,69,0.28)] bg-[rgba(232,69,69,0.14)] text-[#e84545]">Overdue</span>
      </>
    ) : null;

  const photos = (r) => {
    const n = (r.data?.photos || []).length;
    if (!n) return <span className="text-text2">—</span>;
    return (
      <>
        <i className="fa-solid fa-image"></i> {n}
      </>
    );
  };

  const cnt = (fn) => recs.filter(fn).length;

  return (
    <div className="mb-3">
      <div className="mb-[18px] flex flex-wrap gap-3.5">
        <div className="sa-kpi relative min-w-[150px] flex-1 rounded-xl border border-border bg-card px-4 pb-3.5 pl-[22px] pt-4 shadow-[0_4px_14px_rgba(13,27,42,0.12)] before:pointer-events-none before:absolute before:bottom-2.5 before:left-0 before:top-2.5 before:w-1 before:rounded-r-[3px] before:bg-brand">
          <div className="text-[10px] font-semibold uppercase tracking-[0.5px] text-text2">With vessel</div>
          <div className="sa-kpi-num my-1 text-[26px] font-extrabold leading-[1.15] text-text-strong" style={{ color: 'var(--gold)' }}>
            {cnt(isVessel)}
          </div>
          <div className="text-[10.5px] text-text2">Acknowledge / conduct &amp; report</div>
        </div>
        <div className="sa-kpi relative min-w-[150px] flex-1 rounded-xl border border-border bg-card px-4 pb-3.5 pl-[22px] pt-4 shadow-[0_4px_14px_rgba(13,27,42,0.12)] before:pointer-events-none before:absolute before:bottom-2.5 before:left-0 before:top-2.5 before:w-1 before:rounded-r-[3px] before:bg-brand">
          <div className="text-[10px] font-semibold uppercase tracking-[0.5px] text-text2">Waiting on me</div>
          <div className="sa-kpi-num my-1 text-[26px] font-extrabold leading-[1.15] text-text-strong" style={{ color: 'var(--brand-light)' }}>
            {cnt((r) => DataService.isOpen(r) && DataService.roleAt(r) === currentRole)}
          </div>
          <div className="text-[10.5px] text-text2">{RL[currentRole]}</div>
        </div>
        <div className="sa-kpi relative min-w-[150px] flex-1 rounded-xl border border-border bg-card px-4 pb-3.5 pl-[22px] pt-4 shadow-[0_4px_14px_rgba(13,27,42,0.12)] before:pointer-events-none before:absolute before:bottom-2.5 before:left-0 before:top-2.5 before:w-1 before:rounded-r-[3px] before:bg-brand">
          <div className="text-[10px] font-semibold uppercase tracking-[0.5px] text-text2">In office review</div>
          <div className="sa-kpi-num my-1 text-[26px] font-extrabold leading-[1.15] text-text-strong">
            {cnt((r) => DataService.isOpen(r) && !isVessel(r) && DataService.roleAt(r) !== currentRole)}
          </div>
          <div className="text-[10.5px] text-text2">Evaluate / repeat / register</div>
        </div>
        <div className="sa-kpi relative min-w-[150px] flex-1 rounded-xl border border-border bg-card px-4 pb-3.5 pl-[22px] pt-4 shadow-[0_4px_14px_rgba(13,27,42,0.12)] before:pointer-events-none before:absolute before:bottom-2.5 before:left-0 before:top-2.5 before:w-1 before:rounded-r-[3px] before:bg-brand">
          <div className="text-[10px] font-semibold uppercase tracking-[0.5px] text-text2">Closed</div>
          <div className="sa-kpi-num my-1 text-[26px] font-extrabold leading-[1.15] text-text-strong" style={{ color: 'var(--success)' }}>
            {cnt((r) => !DataService.isOpen(r))}
          </div>
          <div className="text-[10.5px] text-text2">This period</div>
        </div>
      </div>

      <Table
        items={recs}
        pageSize={8}
        emptyLabel="No records"
        emptyColSpan={10}
        headers={[
          'Ref',
          'Type',
          'Vessel',
          'Activity',
          'Planned / held',
          'Scheduled by',
          'Current step',
          'With',
          'Photos',
          'Action',
        ]}
        renderRow={(r) => {
          const openMine = DataService.isOpen(r) && DataService.roleAt(r) === currentRole;
          return (
            <tr key={r.id}>
              <td style={{ whiteSpace: 'nowrap' }}>
                <strong className="cursor-pointer text-brand-light underline decoration-dotted underline-offset-[3px]" onClick={() => onShowTrail?.(r.id)}>
                  {r.id}
                </strong>
              </td>
              <td>{WF[r.wf]?.short || r.wf}</td>
              <td>{r.vessel}</td>
              <td title={what(r)}>{what(r).length > 40 ? what(r).slice(0, 39) + '…' : what(r)}</td>
              <td>{r.data?.date_done || r.data?.plan_date || '—'}</td>
              <td>{scheduledBy(r)}</td>
              <td>
                {stepBadge(r)}
                {overdue(r)}
              </td>
              <td>{DataService.isOpen(r) ? RL[DataService.roleAt(r)] || DataService.roleAt(r) : '—'}</td>
              <td>{photos(r)}</td>
              <td>
                {openMine ? (
                  <button type="button" className="inline-flex items-center gap-[5px] whitespace-nowrap rounded-[7px] border border-brand bg-brand px-2.5 py-1 text-[10.5px] text-white cursor-pointer transition-all hover:bg-brand-dark hover:text-white" onClick={() => onAct?.(r.id)}>
                    Act
                  </button>
                ) : (
                  <button type="button" className="inline-flex items-center gap-[5px] whitespace-nowrap rounded-[7px] border border-border bg-card2 px-2.5 py-1 text-[10.5px] text-text2 cursor-pointer transition-all hover:border-brand hover:text-brand-light" onClick={() => onShowTrail?.(r.id)}>
                    View
                  </button>
                )}
              </td>
            </tr>
          );
        }}
      />
    </div>
  );
}
