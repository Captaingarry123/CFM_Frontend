import React, { useMemo, useState } from 'react';
import { WF, RL } from '../shared/constants/data';
import { DataService } from '../shared/services/DataService';
import { usePagination, PaginationBar } from './PaginationBar';
import { CollapsibleNotice } from './CollapsibleNotice';

/** Roles that have a DexCentral portal (HTML PORTALS). */
const PORTALS = ['SA', 'FSO', 'SUPT', 'SM', 'QM', 'VC', 'PSC', 'ENV', 'DPA'];

const FILTERS = {
  waiting: 'waiting',
  all: 'all',
  portals: 'portals',
  noPortal: 'noPortal',
  closed: 'closed',
};

/**
 * Live Inbox — DPA-style segregation:
 * summary badges + filter pills switch one paginated table (no .tw scrollbars).
 */
export function LiveInboxScreen({ currentRole, onAct, onShowTrail, onToast }) {
  const [filterQ, setFilterQ] = useState('');
  const [bucket, setBucket] = useState(FILTERS.waiting);
  const records = DataService.listRecords();
  const openRecords = records.filter((r) => DataService.isOpen(r));

  const waitingOnMe = openRecords.filter((r) => DataService.roleAt(r) === currentRole);
  const withOtherPortals = openRecords.filter(
    (r) => DataService.roleAt(r) !== currentRole && PORTALS.includes(DataService.roleAt(r))
  );
  const noPortal = openRecords.filter((r) => !PORTALS.includes(DataService.roleAt(r)));
  const myPart = (r) => (r.hist || []).some((h) => h[0] === currentRole);
  const completed = records.filter((r) => !DataService.isOpen(r) && myPart(r));
  const closedAll = records.filter((r) => !DataService.isOpen(r));

  const matchRow = (r) => {
    if (!filterQ.trim()) return true;
    const q = filterQ.trim().toLowerCase();
    return [r.id, r.title, r.vessel, WF[r.wf]?.short, RL[DataService.roleAt(r)]]
      .join(' ')
      .toLowerCase()
      .includes(q);
  };

  const handleSimulate = (id) => {
    DataService.simulateStep(id);
    const rec = DataService.getRecord(id);
    const roleNow = DataService.isOpen(rec) ? RL[DataService.roleAt(rec)] : 'Closed';
    onToast?.(`Simulated response for ${id} → now with ${roleNow}`);
  };

  const handleReset = () => {
    DataService.resetDemo();
    onToast?.('Demo data reset for all portals');
  };

  const lastActor = (r) => {
    const h = (r.hist || []).filter((x) => x[0] !== 'SYS').pop() || r.hist?.[0];
    if (!h) return '—';
    return (
      <>
        {RL[h[0]] || h[0]}
        <div className="text-text2" style={{ fontSize: 10 }}>
          {h[2]}
        </div>
      </>
    );
  };

  const myLast = (r) => {
    const h = [...(r.hist || [])].reverse().find((x) => x[0] === currentRole);
    return h ? `${h[1]} (${h[2]})` : '—';
  };

  const liveStatus = (r) => {
    if (r.status === 'Returned') return <span className="inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-[rgba(244,185,66,0.28)] bg-[rgba(244,185,66,0.14)] text-gold">Returned</span>;
    return (
      <span className="inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-[rgba(26,143,227,0.28)] bg-[rgba(26,143,227,0.14)] text-[#1a8fe3]">
        Step {r.idx + 1}/{WF[r.wf]?.steps?.length || '?'}
      </span>
    );
  };

  const viewBtn = (id) => (
    <button type="button" className="inline-flex items-center gap-[5px] whitespace-nowrap rounded-[7px] border border-border bg-card2 px-2.5 py-1 text-[10.5px] text-text2 cursor-pointer transition-all hover:border-brand hover:text-brand-light" onClick={() => onShowTrail(id)}>
      <i className="fa-solid fa-folder-open"></i> View
    </button>
  );

  const filtered = useMemo(() => {
    let base;
    switch (bucket) {
      case FILTERS.waiting:
        base = waitingOnMe;
        break;
      case FILTERS.portals:
        base = withOtherPortals;
        break;
      case FILTERS.noPortal:
        base = noPortal;
        break;
      case FILTERS.closed:
        base = completed;
        break;
      case FILTERS.all:
      default:
        base = [...waitingOnMe, ...withOtherPortals, ...noPortal];
        break;
    }
    return base.filter(matchRow);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bucket, filterQ, records, currentRole]);

  const { slice, ...pag } = usePagination(filtered, 8);

  const pills = [
    { key: FILTERS.waiting, label: 'Waiting on me', count: waitingOnMe.length },
    { key: FILTERS.all, label: 'All', count: openRecords.length },
    { key: FILTERS.portals, label: 'Other portals', count: withOtherPortals.length },
    { key: FILTERS.noPortal, label: 'No portal', count: noPortal.length },
    { key: FILTERS.closed, label: 'Closed', count: closedAll.length },
  ];

  const renderRow = (r) => {
    if (bucket === FILTERS.closed) {
      return (
        <tr key={r.id}>
          <td>
            <strong className="cursor-pointer text-brand-light underline decoration-dotted underline-offset-[3px]" onClick={() => onShowTrail(r.id)}>
              {r.id}
            </strong>
          </td>
          <td>{r.vessel}</td>
          <td>
            <div style={{ fontWeight: 600 }}>{r.title}</div>
            <div className="text-text2" style={{ fontSize: 10 }}>
              {WF[r.wf]?.short || r.wf}
            </div>
          </td>
          <td>
            <span className={`${r.status === 'Closed' ? 'inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-[rgba(46,204,113,0.28)] bg-[rgba(46,204,113,0.14)] text-[#2ecc71]' : 'inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-[rgba(232,69,69,0.28)] bg-[rgba(232,69,69,0.14)] text-[#e84545]'}`}>{r.status}</span>
          </td>
          <td>{myLast(r)}</td>
          <td>{viewBtn(r.id)}</td>
        </tr>
      );
    }

    if (bucket === FILTERS.portals) {
      return (
        <tr key={r.id}>
          <td>
            <strong className="cursor-pointer text-brand-light underline decoration-dotted underline-offset-[3px]" onClick={() => onShowTrail(r.id)}>
              {r.id}
            </strong>
          </td>
          <td>{r.vessel}</td>
          <td>
            <div style={{ fontWeight: 600 }}>{r.title}</div>
            <div className="text-text2" style={{ fontSize: 10 }}>
              {WF[r.wf]?.short || r.wf}
            </div>
          </td>
          <td>
            <span className="inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-[rgba(142,68,173,0.28)] bg-[rgba(142,68,173,0.14)] text-[#a855f7]">{RL[DataService.roleAt(r)]}</span>
          </td>
          <td>{liveStatus(r)}</td>
          <td>{viewBtn(r.id)}</td>
        </tr>
      );
    }

    if (bucket === FILTERS.noPortal) {
      return (
        <tr key={r.id}>
          <td>
            <strong className="cursor-pointer text-brand-light underline decoration-dotted underline-offset-[3px]" onClick={() => onShowTrail(r.id)}>
              {r.id}
            </strong>
          </td>
          <td>{r.vessel}</td>
          <td>
            <div style={{ fontWeight: 600 }}>{r.title}</div>
          </td>
          <td>
            <span className="inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-[rgba(152,175,199,0.18)] bg-[rgba(152,175,199,0.1)] text-text2">{RL[DataService.roleAt(r)] || 'Outside'}</span>
            <div className="text-text2" style={{ fontSize: 10 }}>
              {DataService.stepAt(r)[1]}
            </div>
          </td>
          <td style={{ whiteSpace: 'nowrap' }}>
            <button type="button" className="inline-flex items-center gap-[5px] whitespace-nowrap rounded-[7px] border border-border bg-card2 px-2.5 py-1 text-[10.5px] text-text2 cursor-pointer transition-all hover:border-brand hover:text-brand-light" onClick={() => handleSimulate(r.id)}>
              <i className="fa-solid fa-forward"></i> Simulate
            </button>{' '}
            {viewBtn(r.id)}
          </td>
        </tr>
      );
    }

    // waiting + all
    const step = DataService.stepAt(r);
    const mine = DataService.roleAt(r) === currentRole && DataService.isOpen(r);
    return (
      <tr key={r.id} className={mine ? '[&>td:first-child]:shadow-[inset_3px_0_0_var(--brand)]' : undefined}>
        <td>
          <strong className="cursor-pointer text-brand-light underline decoration-dotted underline-offset-[3px]" onClick={() => onShowTrail(r.id)}>
            {r.id}
          </strong>
        </td>
        <td>
          <i className="fa-solid fa-ship" style={{ marginRight: 6, opacity: 0.55 }}></i>
          {r.vessel}
        </td>
        <td>
          <div style={{ fontWeight: 600 }}>{r.title}</div>
          <div className="text-text2" style={{ fontSize: 10 }}>
            {WF[r.wf]?.short || r.wf}
          </div>
        </td>
        <td>
          {mine ? (
            <>
              <span className="inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-white/20 bg-brand-glow text-brand-light">{step[1]}</span>{' '}
              {r.status === 'Returned' && <span className="inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-[rgba(244,185,66,0.28)] bg-[rgba(244,185,66,0.14)] text-gold">Returned</span>}
              <div className="text-text2" style={{ fontSize: 10, marginTop: 2 }}>
                Waiting on: <strong>{RL[currentRole]} YOU</strong>
              </div>
            </>
          ) : (
            <>
              <span className="inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-[rgba(142,68,173,0.28)] bg-[rgba(142,68,173,0.14)] text-[#a855f7]">{RL[DataService.roleAt(r)]}</span>
              <div className="text-text2" style={{ fontSize: 10, marginTop: 2 }}>
                {step[1]}
              </div>
            </>
          )}
        </td>
        <td>
          <span className="inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-[rgba(152,175,199,0.18)] bg-[rgba(152,175,199,0.1)] text-text2">{step[2]}</span>
        </td>
        <td>{lastActor(r)}</td>
        <td style={{ whiteSpace: 'nowrap' }}>
          {mine ? (
            <button type="button" className="inline-flex items-center gap-[5px] whitespace-nowrap rounded-[7px] border border-brand bg-brand px-2.5 py-1 text-[10.5px] text-white cursor-pointer transition-all hover:bg-brand-dark hover:text-white" onClick={() => onAct(r.id)}>
              Act
            </button>
          ) : null}{' '}
          {viewBtn(r.id)}
        </td>
      </tr>
    );
  };

  const headersFor = () => {
    if (bucket === FILTERS.closed) {
      return ['Reference', 'Vessel', 'Subject', 'Outcome', 'My last action', 'Actions'];
    }
    if (bucket === FILTERS.portals) {
      return ['Reference', 'Vessel', 'Subject', 'Now with', 'Status', 'Actions'];
    }
    if (bucket === FILTERS.noPortal) {
      return ['Reference', 'Vessel', 'Subject', 'Waiting on', 'Actions'];
    }
    return ['Reference', 'Vessel', 'Subject', 'Current step', 'SLA', 'From', 'Actions'];
  };

  return (
    <div className="block animate-[fadeIn_0.15s_ease-in-out]" id="s-inbox">
      <div className="mb-[18px] flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-extrabold tracking-[-0.2px] text-text-strong">Live Inbox</h2>
          <div className="mt-0.5 text-[11.5px] text-text2">
            Steps routed to you by the workflows. Use the KPI cards to switch the table.
          </div>
        </div>
      </div>

      <CollapsibleNotice
        variant="alert"
        title={
          waitingOnMe.length
            ? `Action required: ${waitingOnMe.length} item(s) waiting for your decision (${RL[currentRole]}).`
            : 'No items waiting on you right now.'
        }
        count={waitingOnMe.length}
        defaultOpen={waitingOnMe.length > 0}
      >
        <div className="text-text2" style={{ fontSize: 12 }}>
          Items requiring your action are highlighted. Switch filters to see work with other portals,
          simulated roles, or closed flows.
        </div>
      </CollapsibleNotice>

      <div className="mb-[18px] flex flex-wrap gap-3.5" aria-label="Inbox summary">
        {[
          { key: FILTERS.waiting, label: 'Waiting on me', value: waitingOnMe.length, note: RL[currentRole], color: 'var(--brand-light)' },
          { key: FILTERS.portals, label: 'Other portals', value: withOtherPortals.length, note: 'Routed onwards', color: 'var(--text-strong)' },
          { key: FILTERS.noPortal, label: 'No portal', value: noPortal.length, note: 'Vessel / unassigned', color: 'var(--text-strong)' },
          { key: FILTERS.closed, label: 'Closed', value: closedAll.length, note: 'This period', color: 'var(--success)' },
        ].map((card) => (
          <button
            type="button"
            key={card.key}
            className={`sa-kpi relative min-w-[150px] flex-1 rounded-xl border bg-card px-4 pb-3.5 pl-[22px] pt-4 text-left shadow-[0_4px_14px_rgba(13,27,42,0.12)] before:pointer-events-none before:absolute before:bottom-2.5 before:left-0 before:top-2.5 before:w-1 before:rounded-r-[3px] before:bg-brand ${
              bucket === card.key ? 'border-brand' : 'border-border'
            }`}
            onClick={() => setBucket(card.key)}
            aria-pressed={bucket === card.key}
          >
            <div className="text-[10px] font-semibold uppercase tracking-[0.5px] text-text2">{card.label}</div>
            <div className="sa-kpi-num my-1 text-[26px] font-extrabold leading-[1.15]" style={{ color: card.color }}>
              {card.value}
            </div>
            <div className="text-[10.5px] text-text2">{card.note}</div>
          </button>
        ))}
      </div>

      {/* Filter bar: search + pills */}
      <div className="mb-3 flex flex-wrap items-center gap-2.5">
        <div className="flex max-w-[280px] min-w-[180px] flex-[1_1_200px] items-center gap-[7px] rounded-[7px] border border-border bg-card px-3 py-[7px]">
          <i className="fa-solid fa-search"></i>
          <input
            className="w-full border-none bg-transparent text-xs text-text outline-none placeholder:text-text2"
            placeholder="Search reference, vessel, subject…"
            value={filterQ}
            onChange={(e) => setFilterQ(e.target.value)}
            aria-label="Filter inbox rows"
          />
        </div>
        <div className="flex flex-[1_1_auto] flex-wrap gap-1.5" role="tablist" aria-label="Inbox filters">
          {pills.map((p) => (
            <button
              type="button"
              key={p.key}
              role="tab"
              aria-selected={bucket === p.key}
              className={bucket === p.key ? 'inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-brand bg-brand px-3 py-1.5 text-xs font-semibold text-white' : 'inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-semibold text-text2 hover:border-brand hover:text-text'}
              onClick={() => setBucket(p.key)}
            >
              {p.label} <span className={`text-[10.5px] font-extrabold opacity-90${bucket === p.key ? ' rounded-lg bg-white/22 px-1.5 py-px' : ''}`}>{p.count}</span>
            </button>
          ))}
        </div>
        <button type="button" className="inline-flex items-center gap-[5px] whitespace-nowrap rounded-[7px] border border-border bg-card2 px-2.5 py-1 text-[10.5px] text-text2 cursor-pointer transition-all hover:border-brand hover:text-brand-light" onClick={handleReset} title="Reset demo data">
          <i className="fa-solid fa-rotate-left"></i> Reset demo
        </button>
      </div>

      <div className="rounded-[11px] border border-border bg-card p-[18px] overflow-hidden rounded-[11px] border border-border bg-card p-0">
        <div className="overflow-visible rounded-lg border border-border bg-card">
          <table className="w-full border-collapse">
            <thead>
              <tr>
                {headersFor().map((h) => (
                  <th key={h} className="border-b border-border bg-card2 px-3 py-2.5 text-left text-[10.5px] font-bold uppercase tracking-[0.4px] text-text2 whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="[&_tr]:border-b [&_tr]:border-[rgba(30,58,88,0.45)] [&_td]:px-3 [&_td]:py-2.5 [&_td]:align-middle">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={headersFor().length} className="text-text2" style={{ textAlign: 'center', padding: 18 }}>
                    {bucket === FILTERS.waiting ? 'Nothing waiting on you' : 'No matching items'}
                  </td>
                </tr>
              ) : (
                slice.map(renderRow)
              )}
            </tbody>
          </table>
          <PaginationBar {...pag} label="items" />
        </div>
      </div>
    </div>
  );
}
