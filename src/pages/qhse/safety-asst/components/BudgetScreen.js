import React, { useState } from 'react';
import { DataService } from '../shared/services/DataService';
import { FY, RL } from '../shared/constants/data';
import { PagedTable } from './PagedTable';

const emptyBalance = { allocated: 0, committed: 0, spent: 0, available: 0 };
const smallButton = 'sa-budget-button';
const movementNames = {
  ALLOCATE: 'Allocated', TOPUP: 'Top-up', TRANSFER_IN: 'Transfer in',
  UNALLOCATE: 'Allocation reversed', TRANSFER_OUT: 'Transfer out', COMMIT: 'Committed', PAY: 'Paid',
};
const spendDocuments = [
  ['Quotation', /quot/i, 1, false], ['Purchase order', /purchase order/i, 6, true],
  ['Invoice / bill', /invoice|bill/i, 7, true], ['Delivery note / completion report', /delivery|completion|report/i, 7, true],
  ['Payment voucher', /voucher/i, 7, true], ['Payment advice', /payment advice/i, 10, true],
];
const claimDocuments = [
  ['Receipts / bills', /receipt|bill/i, 1, true], ['Completion evidence', /completion/i, 1, false],
  ['Payment voucher', /voucher/i, 1, true], ['Settlement advice', /payment advice/i, 7, true],
];

const amount = (value) => Number(String(value ?? '').replace(/[^\d.-]/g, '')) || 0;
const money = (value) => '$' + Math.round(amount(value)).toLocaleString('en-US');
const roleName = (role) => RL[role] || role || '—';

function applyMovement(balance, entry) {
  const value = amount(entry.amt);
  if (['ALLOCATE', 'TOPUP', 'TRANSFER_IN'].includes(entry.type)) balance.allocated += value;
  if (['UNALLOCATE', 'TRANSFER_OUT'].includes(entry.type)) balance.allocated -= value;
  if (entry.type === 'COMMIT') balance.committed += value;
  if (entry.type === 'PAY') {
    balance.spent += value;
    balance.committed -= amount(entry.release);
  }
  balance.available = balance.allocated - balance.committed - balance.spent;
}

function documentsFor(record) {
  const data = record.data || {};
  const first = record.hist[0];
  const finance = record.hist.find(([role]) => role === 'FIN');
  const receipt = record.hist.find(([, event]) => /confirm receipt/i.test(event));
  return [
    ...(data.quotes || []).map(([supplier, quoteAmount, lead]) => ({
      name: `Quotation — ${supplier}`, value: `${money(quoteAmount)} · Lead time: ${lead || '—'}`, event: first,
    })),
    ...(record.wf === 'WF-CLM' && data.supplier ? [{ name: `Receipts — ${data.supplier}`, value: data.just, event: first }] : []),
    ...(data.po ? [{ name: `Purchase order ${data.po}`, value: data.supplier, event: finance }] : []),
    ...(data.inv_no ? [{ name: `Invoice ${data.inv_no}`, value: money(data.inv_amt), event: receipt }] : []),
    ...(data.recv_ok ? [{ name: 'Completion report', value: data.recv_ok, event: receipt }] : []),
    ...(data.pv_no ? [{ name: `Payment voucher ${data.pv_no}`, value: `${data.payee || '—'} · ${money(data.pay_amt)}`, event: receipt || first }] : []),
    ...(data.pay_ref ? [{ name: `Payment advice ${data.pay_ref}`, value: data.paid_on, event: finance }] : []),
  ].map(({ name, value, event }) => ({ name, value, by: event?.[0], step: event?.[1]?.split(' — ')[0], date: event?.[2] }));
}

const countBudgetDocuments = (record) => documentsFor(record).length
  + (record.submissions || []).reduce((count, submission) => count + (submission.attachments?.length || 0), 0);

function documentChecks(record) {
  const names = [
    ...documentsFor(record).map(({ name }) => name),
    ...(record.submissions || []).flatMap((submission) => (submission.attachments || []).map(({ name }) => name)),
  ];
  return (record.wf === 'WF-CLM' ? claimDocuments : spendDocuments).map(([label, pattern, step, required]) => ({
    label, step, required, count: names.filter((name) => pattern.test(name)).length,
    due: record.status === 'Closed' || record.idx + 1 > step,
  }));
}

function BudgetDocuments({ record, onShowTrail, compact = false }) {
  const [preview, setPreview] = useState(null);
  if (!record) return '—';
  const documents = documentsFor(record);
  const attachments = (record.submissions || []).flatMap((submission) =>
    (submission.attachments || []).map(({ name }) => ({
      name, date: submission.date?.slice(0, 10), by: submission.role, step: submission.title, attachment: true,
    })),
  );
  const rows = [...documents, ...attachments];
  if (!rows.length) return <span className="text-text2">{compact ? '—' : 'No documents attached yet.'}</span>;
  const selected = rows[preview];
  const open = (document, index) => {
    if (document.attachment) onShowTrail(record.id);
    else setPreview((previous) => previous === index ? null : index);
  };

  return (
    <div className="text-[11px]">
      {compact ? (
        <div className="flex flex-wrap gap-1.5">
          {rows.map((document, index) => (
            <button key={index} type="button" title={document.name} aria-label={`Open ${document.name}`} className="text-brand-light" onClick={() => open(document, index)}>
              <i className="fa-solid fa-file-lines" aria-hidden="true"></i>
            </button>
          ))}
        </div>
      ) : (
        <div className="sa-budget-detail-table overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr>{['Document', 'Type', 'Attached at step', 'By', 'Date', 'Open'].map((header) => <th key={header} scope="col">{header}</th>)}</tr>
            </thead>
            <tbody>
              {rows.map((document, index) => (
                <tr key={index}>
                  <td><i className="fa-solid fa-file-lines mr-1.5 text-brand-light" aria-hidden="true"></i>{document.name}</td>
                  <td>{document.attachment ? 'Attachment' : 'Demo'}</td>
                  <td>{document.step || '—'}</td><td>{roleName(document.by)}</td><td>{document.date || '—'}</td>
                  <td><button type="button" className={smallButton} onClick={() => open(document, index)}>Open</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {selected && (
        <div className="mt-2 rounded border border-border bg-card p-2 text-text2">
          <strong className="block text-text">{selected.name}</strong>
          <div>Demo document · {record.id}</div>
          {selected.value && <div>{selected.value}</div>}
        </div>
      )}
    </div>
  );
}

function LineHistory({ line, entries, onShowTrail }) {
  const balance = { ...emptyBalance };
  const movements = entries.map((entry) => {
    applyMovement(balance, entry);
    return { ...entry, available: balance.available };
  });

  return (
    <div className="sa-budget-details">
      <h4><i className="fa-solid fa-book mr-1.5" aria-hidden="true"></i>{line.id} — every movement of money ({entries.length})</h4>
      <PagedTable className="sa-budget-detail-table overflow-x-auto" items={movements} emptyLabel="No movements"
        headers={['Date', 'Movement', 'Record', 'Note', 'By', 'Amount', 'Available after', 'Documents']}
        renderRow={(entry, index) => {
          const record = DataService.getRecord(entry.ref);
          return (
            <tr key={entry.n ?? index}>
              <td className="whitespace-nowrap">{entry.date}</td><td>{movementNames[entry.type] || entry.type}</td>
              <td>{record ? <button type="button" className="font-semibold text-brand-light underline" onClick={() => onShowTrail(record.id)}>{record.id}</button> : entry.ref}</td>
              <td>{entry.note}</td><td>{roleName(entry.by)}</td>
              <td className="whitespace-nowrap">{money(entry.amt)}</td><td className="whitespace-nowrap font-bold">{money(entry.available)}</td>
              <td><BudgetDocuments record={record} onShowTrail={onShowTrail} compact /></td>
            </tr>
          );
        }}
      />
    </div>
  );
}

function SpendDetails({ record, line, onShowTrail }) {
  const data = record.data || {};
  const approval = record.hist.find(([, event]) => /approve/i.test(event) && !/reject|return/i.test(event));
  const fields = [
    [record.wf === 'WF-CLM' ? 'Claimed (already paid)' : 'Requested', money(data.amt)],
    ['Approved by', approval ? `${roleName(approval[0])} · ${approval[2]}` : 'Pending'],
    ['Committed', data.committed && !data.paid ? money(data.committed) : '—'],
    ['Invoice', data.inv_no ? `${data.inv_no} · ${money(data.inv_amt)}` : '—'],
    ['Paid', data.paid ? `${money(data.paid)}${data.pay_ref ? ' · ' + data.pay_ref : ''}` : '—'],
    [`${line.id} available now`, money(line.available)],
  ];
  const voucher = data.pv_no ? [
      ['Payment voucher', data.pv_no], ['Pay to', data.payee], ['Method', data.pay_method],
      ['Account', data.acct_no ? `•••• ${String(data.acct_no).slice(-4)}` : '—'], ['Amount to pay', money(data.pay_amt)],
  ] : [];

  return (
    <div className="sa-budget-details">
      {[fields, voucher].filter((group) => group.length).map((group, index) => (
      <dl className="sa-budget-facts" key={index}>
        {group.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt><dd>{value || '—'}</dd>
          </div>
        ))}
      </dl>
      ))}
      <div className="sa-budget-document-checks">
        {documentChecks(record).map(({ label, step, required, count, due }) => {
          const rejected = record.status === 'Rejected';
          const tone = count ? 'text-success' : rejected || !due ? 'text-text2' : required ? 'text-danger' : 'text-gold';
          return (
            <span key={label} className={`rounded-full border border-current px-2 py-0.5 text-[10.5px] ${tone}`}>
              {count ? `✓ ${label}${count > 1 ? ` ×${count}` : ''}` : rejected ? `${label} — n/a` : due ? `${label} missing` : `${label} — due at step ${step}`}
            </span>
          );
        })}
      </div>
      <div className="sa-budget-columns">
        <div>
          <h4><i className="fa-solid fa-paperclip mr-1.5" aria-hidden="true"></i>Documents ({countBudgetDocuments(record)})</h4>
          <BudgetDocuments record={record} onShowTrail={onShowTrail} />
        </div>
        <div>
          <h4><i className="fa-solid fa-clock-rotate-left mr-1.5" aria-hidden="true"></i>History</h4>
          <ol className="sa-budget-trail">
            {record.hist.map(([role, event, date], index) => (
              <li key={index}><strong>{roleName(role)}</strong> — {event} <span className="text-text2">{date}</span></li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}

export function BudgetScreen({ onShowTrail }) {
  const [expanded, setExpanded] = useState({});
  const ledger = DataService.getSnapshot().ledger;
  const lines = DataService.getBudgetLines().map((line) => {
    const movements = (ledger || []).filter((entry) => entry.line === line.id);
    const balance = { ...emptyBalance };
    if (ledger) movements.forEach((entry) => applyMovement(balance, entry));
    else {
      balance.allocated = amount(line.allocated);
      balance.committed = amount(line.committed);
      balance.spent = amount(line.spent);
      balance.available = balance.allocated - balance.committed - balance.spent;
    }
    return { ...line, ...balance, movements };
  });
  const byId = new Map(lines.map((line) => [line.id, line]));
  const totals = lines.reduce((result, line) => {
    for (const key of Object.keys(result)) result[key] += amount(line[key]);
    return result;
  }, { plan: 0, ...emptyBalance });
  const used = totals.allocated ? Math.round((totals.committed + totals.spent) / totals.allocated * 100) : 0;
  const spend = DataService.listRecords().filter((record) =>
    ['WF-BUD', 'WF-CLM'].includes(record.wf) && byId.has(record.data?.line_id),
  ).sort((a, b) => Number(DataService.isOpen(b)) - Number(DataService.isOpen(a)));

  const toggle = (id) => setExpanded((previous) => ({ ...previous, [id]: !previous[id] }));
  const expandButton = (id, label, documentCount = 0, missing = 0) => (
    <button
      type="button"
      className={smallButton}
      aria-label={label ? `${label} for ${id}` : `Details and documents for ${id}`}
      title={label ? 'Show line history' : 'Show details, documents and history'}
      aria-expanded={Boolean(expanded[id])}
      onClick={() => toggle(id)}
    >
      <i className={`fa-solid fa-chevron-${expanded[id] ? 'up' : 'down'}`} aria-hidden="true"></i>
      {label || <><i className={`fa-solid fa-paperclip${documentCount ? '' : ' opacity-35'}`} aria-hidden="true"></i>{documentCount || null}</>}
      {missing > 0 && <i className="fa-solid fa-triangle-exclamation text-danger" title={`${missing} required documents missing`}></i>}
    </button>
  );

  return (
    <section id="s-budget" className="space-y-3.5">
      <header>
        <h2 className="text-lg font-extrabold text-text-strong">Safety Budget (view)</h2>
        <p className="text-xs text-text2">Safety Division lines — allocated by the DPA, committed, spent and available. Open any row to see its bills, reports and history. You do not raise or approve spend.</p>
      </header>

      <div className="flex flex-wrap gap-3.5">
        {[
          [`Annual plan FY${FY}`, totals.plan, `Safety Division — holder ${lines[0]?.holder || RL.SM}`],
          ['Allocated by DPA', totals.allocated, 'From released funds', 'var(--brand-light)'],
          ['Committed (approved, unpaid)', totals.committed, 'Approved, not yet paid', 'var(--gold)'],
          ['Spent (paid)', totals.spent, 'Invoices paid by Finance'],
          ['Available', totals.available, `${used}% of allocation used`, 'var(--success)'],
        ].map(([label, value, note, color]) => (
          <div key={label} className="min-w-[150px] flex-1 rounded-[11px] border border-border bg-card px-4 py-3.5">
            <div className="text-[10px] font-semibold uppercase tracking-[0.5px] text-text2">{label}</div>
            <div className="my-0.5 text-[26px] font-extrabold leading-tight text-text-strong" style={{ color }}>{money(value)}</div>
            <div className="text-[10.5px] text-text2">{note}</div>
          </div>
        ))}
      </div>

      <div className="rounded-[11px] border border-border bg-card p-[18px]">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-[13px] font-bold"><i className="fa-solid fa-layer-group mr-1.5 text-brand"></i> Budget lines — FY{FY}</h3>
          <span className="text-[11px] text-text2">Available = allocated − committed − spent</span>
        </div>
        <PagedTable className="overflow-x-auto" items={lines}
          headers={['Line', 'Description', 'Holder', 'Annual plan', 'Allocated', 'Committed', 'Spent', 'Available', 'Used', 'Action']}
          renderRow={(line) => {
            const percent = line.allocated ? Math.min(100, Math.round((line.committed + line.spent) / line.allocated * 100)) : 0;
            return (
              <React.Fragment key={line.id}>
                <tr>
                  <td className="whitespace-nowrap font-bold">{line.id}</td><td>{line.name}</td><td>{line.holder}</td>
                  <td>{money(line.plan)}</td><td>{money(line.allocated)}</td><td className="text-gold">{money(line.committed)}</td>
                  <td>{money(line.spent)}</td><td className={`font-bold ${line.available < 5000 ? 'text-danger' : 'text-success'}`}>{money(line.available)}</td>
                  <td><div className="mt-1 h-[5px] w-[90px] overflow-hidden rounded-[3px] bg-border"><div className={`h-full rounded-[3px] ${percent > 85 ? 'bg-danger' : percent > 60 ? 'bg-brand' : 'bg-success'}`} style={{ width: `${percent}%` }} /></div><span className="text-[10px] text-text2">{percent}%</span></td>
                  <td>{expandButton(line.id, 'History')}</td>
                </tr>
                {expanded[line.id] && <tr className="sa-budget-expanded-row"><td colSpan={10}><LineHistory line={line} entries={line.movements} onShowTrail={onShowTrail} /></td></tr>}
              </React.Fragment>
            );
          }}
        />
      </div>

      <div className="rounded-[11px] border border-border bg-card p-[18px]">
        <h3 className="mb-3 text-[13px] font-bold"><i className="fa-solid fa-sack-dollar mr-1.5 text-brand"></i> Spend requests &amp; already-paid claims</h3>
        <PagedTable className="overflow-x-auto" items={spend} emptyLabel="No spend requests"
          headers={['Ref', 'Item', 'Line', 'Vessel', 'Amount', 'Requested by', 'Status', 'With', 'Action']}
          renderRow={(record) => {
            const data = record.data;
            const status = DataService.isOpen(record) && record.status !== 'Returned'
              ? DataService.stepAt(record)[1].split(/[—(]/)[0].trim() : record.status;
            const tone = { Closed: 'text-success', Rejected: 'text-danger', Returned: 'text-gold' }[status] || 'text-[#1a8fe3]';
            const missing = record.status === 'Rejected' ? 0 : documentChecks(record).filter((doc) => doc.required && doc.due && !doc.count).length;
            return (
              <React.Fragment key={record.id}>
                <tr>
                  <td className="whitespace-nowrap"><button type="button" className="font-bold text-brand-light underline" onClick={() => onShowTrail(record.id)}>{record.id}</button></td>
                  <td>{record.wf === 'WF-CLM' && <span className="mr-1 rounded-full bg-yellow-500/15 px-2 py-0.5 text-gold">Claim</span>}{record.title}</td>
                  <td>{data.line_id}</td><td>{record.vessel}</td><td>{money(data.amt)}</td><td>{roleName(record.by)}</td>
                  <td>
                    <span className={tone}>{status}</span>
                    {(data.po || data.pv_no) && <div className="text-[10px] text-text2">{[data.po, data.pv_no].filter(Boolean).join(' · ')}</div>}
                  </td>
                  <td>{DataService.isOpen(record) ? roleName(DataService.roleAt(record)) : '—'}</td>
                  <td>{expandButton(record.id, '', countBudgetDocuments(record), missing)}</td>
                </tr>
                {expanded[record.id] && <tr className="sa-budget-expanded-row"><td colSpan={9}><SpendDetails record={record} line={byId.get(data.line_id)} onShowTrail={onShowTrail} /></td></tr>}
              </React.Fragment>
            );
          }}
        />
      </div>
    </section>
  );
}
