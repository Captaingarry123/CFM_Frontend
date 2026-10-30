import React, { useState } from 'react';
import { DataService } from '../shared/services/DataService';
import { FY, RL } from '../shared/constants/data';
import { PagedTable } from './PagedTable';

/**
 * Safety Budget (view) — HTML `#s-budget` / `renderBudget` scope S
 * SA: VIEW only — empty lines/requests until data exists.
 */
function money(n) {
  return '$' + Math.round(+n || 0).toLocaleString('en-US');
}

export function BudgetScreen() {
  const lines = DataService.getBudgetLines();
  const [openId, setOpenId] = useState(null);

  const totals = lines.reduce(
    (a, l) => {
      const allocated = l.allocated || 0;
      const committed = l.committed || 0;
      const spent = l.spent || 0;
      const plan = l.plan ?? allocated;
      return {
        plan: a.plan + plan,
        allocated: a.allocated + allocated,
        committed: a.committed + committed,
        spent: a.spent + spent,
        available: a.available + (allocated - committed - spent),
      };
    },
    { plan: 0, allocated: 0, committed: 0, spent: 0, available: 0 }
  );

  const usedPct = totals.allocated
    ? Math.round(((totals.committed + totals.spent) / totals.allocated) * 100)
    : 0;

  const open = lines.find((l) => l.id === openId);
  const spendRecs = DataService.listRecords().filter(
    (r) => r.wf === 'WF-BUD' || r.wf === 'WF-CLM'
  );

  return (
    <div className="block animate-[fadeIn_0.15s_ease-in-out]" id="s-budget">
      <div className="mb-[18px] flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-extrabold tracking-[-0.2px] text-text-strong">Safety Budget (view)</h2>
          <div className="mt-0.5 text-[11.5px] text-text2">
            Safety Division lines — allocated by the DPA, committed, spent and available. Open any row
            to see its bills, reports and history. You do not raise or approve spend.
          </div>
        </div>
      </div>

      <div className="mb-[18px] flex flex-wrap gap-3.5">
        <div className="relative min-w-[150px] flex-1 rounded-xl border border-border bg-card px-4 pb-3.5 pl-[22px] pt-4 shadow-[0_4px_14px_rgba(13,27,42,0.12)] before:pointer-events-none before:absolute before:bottom-2.5 before:left-0 before:top-2.5 before:w-1 before:rounded-r-[3px] before:bg-brand">
          <div className="text-[10px] font-semibold uppercase tracking-[0.5px] text-text2">Annual plan FY{FY}</div>
          <div className="my-1 text-[26px] font-extrabold leading-[1.15] text-text-strong">{money(totals.plan)}</div>
          <div className="text-[10.5px] text-text2">Safety Division — holder {RL.SA}</div>
        </div>
        <div className="relative min-w-[150px] flex-1 rounded-xl border border-border bg-card px-4 pb-3.5 pl-[22px] pt-4 shadow-[0_4px_14px_rgba(13,27,42,0.12)] before:pointer-events-none before:absolute before:bottom-2.5 before:left-0 before:top-2.5 before:w-1 before:rounded-r-[3px] before:bg-brand">
          <div className="text-[10px] font-semibold uppercase tracking-[0.5px] text-text2">Allocated by DPA</div>
          <div className="my-1 text-[26px] font-extrabold leading-[1.15] text-text-strong" style={{ color: 'var(--brand-light)' }}>
            {money(totals.allocated)}
          </div>
          <div className="text-[10.5px] text-text2">From released funds</div>
        </div>
        <div className="relative min-w-[150px] flex-1 rounded-xl border border-border bg-card px-4 pb-3.5 pl-[22px] pt-4 shadow-[0_4px_14px_rgba(13,27,42,0.12)] before:pointer-events-none before:absolute before:bottom-2.5 before:left-0 before:top-2.5 before:w-1 before:rounded-r-[3px] before:bg-brand">
          <div className="text-[10px] font-semibold uppercase tracking-[0.5px] text-text2">Committed (approved, unpaid)</div>
          <div className="my-1 text-[26px] font-extrabold leading-[1.15] text-text-strong" style={{ color: 'var(--gold)' }}>
            {money(totals.committed)}
          </div>
          <div className="text-[10.5px] text-text2">Approved, not yet paid</div>
        </div>
        <div className="relative min-w-[150px] flex-1 rounded-xl border border-border bg-card px-4 pb-3.5 pl-[22px] pt-4 shadow-[0_4px_14px_rgba(13,27,42,0.12)] before:pointer-events-none before:absolute before:bottom-2.5 before:left-0 before:top-2.5 before:w-1 before:rounded-r-[3px] before:bg-brand">
          <div className="text-[10px] font-semibold uppercase tracking-[0.5px] text-text2">Spent (paid)</div>
          <div className="my-1 text-[26px] font-extrabold leading-[1.15] text-text-strong">{money(totals.spent)}</div>
          <div className="text-[10.5px] text-text2">Invoices paid by Finance</div>
        </div>
        <div className="relative min-w-[150px] flex-1 rounded-xl border border-border bg-card px-4 pb-3.5 pl-[22px] pt-4 shadow-[0_4px_14px_rgba(13,27,42,0.12)] before:pointer-events-none before:absolute before:bottom-2.5 before:left-0 before:top-2.5 before:w-1 before:rounded-r-[3px] before:bg-brand">
          <div className="text-[10px] font-semibold uppercase tracking-[0.5px] text-text2">Available</div>
          <div className="my-1 text-[26px] font-extrabold leading-[1.15] text-text-strong" style={{ color: 'var(--success)' }}>
            {money(totals.available)}
          </div>
          <div className="text-[10.5px] text-text2">{usedPct}% of allocation used</div>
        </div>
      </div>

      <div className="rounded-[11px] border border-border bg-card p-[18px] " style={{ marginBottom: 14 }}>
        <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-[13px] font-bold text-text-strong">
            <i className="fa-solid fa-layer-group" style={{ color: 'var(--brand)', marginRight: 6 }}></i>{' '}
            Budget lines — FY{FY}
          </h3>
          <span className="text-text2" style={{ fontSize: 11 }}>
            Available = allocated − committed − spent
          </span>
        </div>
        <PagedTable
          items={lines}
          pageSize={8}
          emptyLabel="No records"
          emptyColSpan={10}
          headers={['Line', 'Description', 'Holder', 'Annual plan', 'Allocated', 'Committed', 'Spent', 'Available', 'Used', 'Action']}
          renderRow={(l) => {
            const allocated = l.allocated || 0;
            const committed = l.committed || 0;
            const spent = l.spent || 0;
            const avail = allocated - committed - spent;
            const plan = l.plan ?? allocated;
            const pc = allocated
              ? Math.min(100, Math.round(((committed + spent) / allocated) * 100))
              : 0;
            return (
              <tr key={l.id}>
                <td style={{ whiteSpace: 'nowrap' }}>
                  <strong>{l.id}</strong>
                </td>
                <td>{l.name}</td>
                <td>{l.holder}</td>
                <td>{money(plan)}</td>
                <td>{money(allocated)}</td>
                <td style={{ color: 'var(--gold)' }}>{money(committed)}</td>
                <td>{money(spent)}</td>
                <td>
                  <strong style={{ color: avail < 5000 ? 'var(--danger)' : 'var(--success)' }}>
                    {money(avail)}
                  </strong>
                </td>
                <td>{pc}%</td>
                <td>
                  <button type="button" className="inline-flex items-center gap-[5px] whitespace-nowrap rounded-[7px] border border-border bg-card2 px-2.5 py-1 text-[10.5px] text-text2 cursor-pointer transition-all hover:border-brand hover:text-brand-light" onClick={() => setOpenId(l.id)}>
                    Ledger
                  </button>
                </td>
              </tr>
            );
          }}
        />
      </div>

      <div className="rounded-[11px] border border-border bg-card p-[18px] " style={{ marginBottom: 14 }}>
        <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-[13px] font-bold text-text-strong">
            <i className="fa-solid fa-sack-dollar" style={{ color: 'var(--brand)', marginRight: 6 }}></i>{' '}
            Spend requests &amp; already-paid claims
          </h3>
        </div>
        <PagedTable
          items={spendRecs}
          pageSize={8}
          emptyLabel="No spend requests"
          emptyColSpan={9}
          headers={['Ref', 'Item', 'Line', 'Vessel', 'Amount', 'Requested by', 'Status', 'With', 'Action']}
          renderRow={(r) => (
            <tr key={r.id}>
              <td>
                <strong>{r.id}</strong>
              </td>
              <td>
                {r.wf === 'WF-CLM' && <span className="inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-[rgba(244,185,66,0.28)] bg-[rgba(244,185,66,0.14)] text-gold">Claim</span>} {r.title}
              </td>
              <td>{r.data?.line_id || '—'}</td>
              <td>{r.vessel}</td>
              <td>{money(r.data?.amt || 0)}</td>
              <td>{RL[r.by] || r.by}</td>
              <td>
                <span className="inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-[rgba(26,143,227,0.28)] bg-[rgba(26,143,227,0.14)] text-[#1a8fe3]">{r.status}</span>
              </td>
              <td>
                {DataService.isOpen(r) ? RL[DataService.roleAt(r)] || DataService.roleAt(r) : '—'}
              </td>
              <td>
                <button type="button" className="inline-flex items-center gap-[5px] whitespace-nowrap rounded-[7px] border border-border bg-card2 px-2.5 py-1 text-[10.5px] text-text2 cursor-pointer transition-all hover:border-brand hover:text-brand-light" onClick={() => setOpenId(null)}>
                  View
                </button>
              </td>
            </tr>
          )}
        />
      </div>

      {open && (
        <div className="fixed inset-0 z-[1000] flex animate-[fadeIn_0.15s_ease-out] items-center justify-center bg-black/65" onClick={() => setOpenId(null)}>
          <div className="flex max-h-[85vh] w-[90%] max-w-[680px] flex-col rounded-[14px] border border-border bg-navy2 shadow-[0_20px_50px_rgba(0,0,0,0.4)]" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <h3 className="text-[13px] font-bold text-text-strong">
                <i className="fa-solid fa-sack-dollar" style={{ color: 'var(--brand)' }}></i>{' '}
                {open.id} — Ledger
              </h3>
              <button className="inline-flex items-center gap-[5px] whitespace-nowrap rounded-[7px] border border-border bg-card2 px-3 py-1.5 text-[11px] text-text2 cursor-pointer transition-all hover:border-brand hover:text-brand-light" onClick={() => setOpenId(null)} aria-label="Close">
                <i className="fa-solid fa-times"></i>
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-5">
              <div className="text-text2" style={{ marginBottom: 10 }}>
                {open.name} · Holder: {open.holder}
              </div>
              <PagedTable
                items={[
                  { k: 'a', type: 'ALLOCATE / TOPUP', amt: open.allocated, note: 'DPA allocation' },
                  { k: 'c', type: 'COMMIT', amt: open.committed, note: 'Approved spend, unpaid' },
                  { k: 'p', type: 'PAY', amt: open.spent, note: 'Paid invoices' },
                  {
                    k: 'v',
                    type: 'Available',
                    amt: open.allocated - open.committed - open.spent,
                    note: 'Read-only for Safety Assistant',
                    strong: true,
                  },
                ]}
                pageSize={8}
                emptyColSpan={3}
                headers={['Type', 'Amount', 'Note']}
                renderRow={(row) => (
                  <tr key={row.k}>
                    <td>{row.strong ? <strong>{row.type}</strong> : row.type}</td>
                    <td>{row.strong ? <strong>{money(row.amt)}</strong> : money(row.amt)}</td>
                    <td>{row.note}</td>
                  </tr>
                )}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
