import React, { useState } from 'react';
import { DataService, useSafetyAssistantDataStore } from '../shared/services/DataService';
import { FY, RL } from '../shared/constants/data';
import { AuditTrailModal } from './AuditTrailModal';
import { BudgetRecordDetails, budgetMoney as money } from './BudgetRecordDetails';
import { documentChecklist, recordDocuments, downloadBlob } from '../shared/services/recordDocuments';
import { ledgerCsv, budgetAuditHtml } from '../shared/services/budgetExports';

function LedgerHistory({ line, onShowTrail }) {
  const entries = DataService.getLedger(line.id);
  return <div className="sa-budget-detail">
    <h5 className="sa-budget-subheading"><i className="fa-solid fa-book" /> {line.id} — every movement of money ({entries.length})</h5>
    <div className="overflow-x-auto"><table className="sa-budget-table sa-budget-docs"><thead><tr>{['Date', 'Movement', 'Record', 'Note', 'By', 'Amount', 'Available after', 'Documents'].map((heading) => <th key={heading}>{heading}</th>)}</tr></thead><tbody>
      {entries.length ? entries.map((entry, index) => {
        const record = DataService.getRecord(entry.ref);
        return <tr key={entry.n || index}><td>{entry.date}</td><td><span className="sa-budget-chip sa-budget-chip-gray">{entry.type}</span></td>
          <td>{record ? <button type="button" className="text-brand-light underline" onClick={() => onShowTrail(entry.ref)}>{entry.ref}</button> : entry.ref}</td>
          <td>{entry.note}</td><td>{RL[entry.by] || entry.by}</td><td>{money(entry.amt)}</td><td><strong>{money(entry.available)}</strong></td>
          <td>{record && recordDocuments(record).length ? <button type="button" className="text-brand-light underline" onClick={() => onShowTrail(entry.ref)}>{recordDocuments(record).length} documents</button> : '—'}</td>
        </tr>;
      }) : <tr><td colSpan={8}>No ledger movements recorded. Summary balances are stored separately.</td></tr>}
    </tbody></table></div>
  </div>;
}

export function BudgetScreen() {
  useSafetyAssistantDataStore((state) => state.revision);
  const lines = DataService.getBudgetLines();
  const [expanded, setExpanded] = useState(() => new Set());
  const [recordId, setRecordId] = useState(null);
  const toggle = (key) => setExpanded((current) => { const next = new Set(current); if (next.has(key)) next.delete(key); else next.add(key); return next; });
  const totals = lines.reduce((sum, line) => {
    const allocated = Number(line.allocated) || 0, committed = Number(line.committed) || 0, spent = Number(line.spent) || 0;
    return { plan: sum.plan + Number(line.plan ?? allocated), allocated: sum.allocated + allocated, committed: sum.committed + committed, spent: sum.spent + spent, available: sum.available + allocated - committed - spent };
  }, { plan: 0, allocated: 0, committed: 0, spent: 0, available: 0 });
  const usedPct = totals.allocated ? Math.round((totals.committed + totals.spent) / totals.allocated * 100) : 0;
  const spendRecs = DataService.listRecords().filter((record) => ['WF-BUD', 'WF-CLM'].includes(record.wf) && record.status !== 'Draft' && lines.some((line) => line.id === record.data?.line_id))
    .sort((left, right) => Number(DataService.isOpen(right)) - Number(DataService.isOpen(left)) || Number(left.wf === 'WF-CLM') - Number(right.wf === 'WF-CLM'));
  const cards = [
    [`Annual plan FY${FY}`, money(totals.plan), `Safety Division — holder ${lines[0]?.holder || RL.SM}`],
    ['Allocated by DPA', money(totals.allocated), 'From released funds', 'text-brand-light'],
    ['Committed (approved, unpaid)', money(totals.committed), 'Approved, not yet paid', 'text-gold'],
    ['Spent (paid)', money(totals.spent), 'Invoices paid by Finance'],
    ['Available', money(totals.available), `${usedPct}% of allocation used`, 'text-success'],
  ];

  return <div id="s-budget" className="sa-budget block animate-[fadeIn_0.15s_ease-in-out]">
    <div className="mb-[18px]"><h2 className="text-lg font-extrabold text-text-strong">Safety Budget (view)</h2><p className="mt-0.5 text-[11.5px] text-text2">Safety Division lines — allocated by the DPA, committed, spent and available. Open any row to see its bills, reports and history. You do not raise or approve spend.</p></div>
    <div className="mb-[18px] flex flex-wrap gap-3.5">{cards.map(([label, value, note, color]) => <div className="relative min-w-[150px] flex-1 rounded-xl border border-border bg-card px-4 py-4 pl-[22px] before:absolute before:bottom-2.5 before:left-0 before:top-2.5 before:w-1 before:rounded-r before:bg-brand" key={label}>
      <div className="text-[10px] font-semibold uppercase tracking-[0.5px] text-text2">{label}</div><div className={`my-1 text-[26px] font-extrabold leading-[1.15] ${color || 'text-text-strong'}`}>{value}</div><div className="text-[10.5px] text-text2">{note}</div>
    </div>)}</div>
    <section className="sa-budget-card">
      <div className="sa-budget-card-heading"><h3><i className="fa-solid fa-layer-group text-brand" /> Budget lines — FY{FY}</h3><span>Available = allocated − committed − spent</span></div>
      <div className="overflow-x-auto"><table className="sa-budget-table"><thead><tr>{['Line', 'Description', 'Holder', 'Annual plan', 'Allocated', 'Committed', 'Spent', 'Available', 'Used', 'Action'].map((heading) => <th key={heading}>{heading}</th>)}</tr></thead><tbody>
        {lines.map((line) => {
          const allocated = line.allocated || 0, committed = line.committed || 0, spent = line.spent || 0;
          const available = allocated - committed - spent, percent = allocated ? Math.min(100, Math.round((committed + spent) / allocated * 100)) : 0;
          const key = 'line:' + line.id, open = expanded.has(key);
          return <React.Fragment key={line.id}><tr>
            <td className="whitespace-nowrap"><strong>{line.id}</strong></td><td>{line.name}</td><td>{line.holder}</td><td>{money(line.plan ?? allocated)}</td><td>{money(allocated)}</td><td className="text-gold">{money(committed)}</td><td>{money(spent)}</td><td><strong className={available < 5000 ? 'text-danger' : 'text-success'}>{money(available)}</strong></td>
            <td><div className="h-[5px] w-[90px] overflow-hidden rounded bg-border"><div className={percent > 85 ? 'h-full bg-danger' : percent > 60 ? 'h-full bg-gold' : 'h-full bg-success'} style={{ width: percent + '%' }} /></div><div className="mt-0.5 text-[10px] text-text2">{percent}%</div></td>
            <td><button type="button" className="sa-budget-button" aria-label={`History for ${line.id}`} aria-expanded={open} onClick={() => toggle(key)}><i className={`fa-solid fa-chevron-${open ? 'up' : 'down'}`} /> History</button></td>
          </tr>{open && <tr className="sa-budget-expanded-row"><td colSpan={10}><LedgerHistory line={line} onShowTrail={setRecordId} /></td></tr>}</React.Fragment>;
        })}
      </tbody></table></div>
    </section>
    <section className="sa-budget-card">
      <div className="sa-budget-card-heading"><h3><i className="fa-solid fa-sack-dollar text-brand" /> Spend requests &amp; already-paid claims</h3></div>
      <div className="overflow-x-auto"><table className="sa-budget-table"><thead><tr>{['Ref', 'Item', 'Line', 'Vessel', 'Amount', 'Requested by', 'Status', 'With', 'Action'].map((heading) => <th key={heading}>{heading}</th>)}</tr></thead><tbody>
        {spendRecs.map((record) => {
          const open = expanded.has(record.id), docs = recordDocuments(record);
          const missing = documentChecklist(record).filter((item) => item.required && item.due && !item.present && !item.notApplicable).length;
          const status = !DataService.isOpen(record) ? record.status : record.status === 'Returned' ? 'Returned' : DataService.stepAt(record)[1].split(' — ')[0].split(' (')[0];
          return <React.Fragment key={record.id}><tr>
            <td className="whitespace-nowrap"><strong>{record.id}</strong></td><td>{record.wf === 'WF-CLM' && <span className="sa-budget-chip sa-budget-chip-gold mr-1">Claim</span>}{record.title.length > 38 ? record.title.slice(0, 37) + '…' : record.title}</td><td>{record.data?.line_id || '—'}</td><td>{record.vessel}</td><td className="whitespace-nowrap">{money(record.data?.amt)}</td><td>{RL[record.by] || record.by}</td>
            <td><span className={`sa-budget-chip ${record.status === 'Closed' ? 'sa-budget-chip-green' : record.status === 'Rejected' ? 'sa-budget-chip-red' : record.status === 'Returned' ? 'sa-budget-chip-gold' : 'sa-budget-chip-blue'}`}>{status}</span>{record.data?.po && <span className="ml-1 text-[10px] text-text2">{record.data.po}</span>}{record.data?.pv_no && <span className="ml-1 text-[10px] text-text2">{record.data.pv_no}</span>}</td>
            <td>{DataService.isOpen(record) ? RL[DataService.roleAt(record)] || DataService.roleAt(record) : '—'}</td>
            <td><button type="button" className={`sa-budget-button ${open ? 'sa-budget-button-open' : ''}`} aria-label={`Details for ${record.id}`} aria-expanded={open} title="Show details, documents and history in this row" onClick={() => toggle(record.id)}><i className={`fa-solid fa-chevron-${open ? 'up' : 'down'}`} /><i className="fa-solid fa-paperclip" /> {docs.length > 0 ? docs.length : ''}{missing > 0 && <i className="fa-solid fa-triangle-exclamation text-danger" title={missing + ' required documents missing'} />}</button></td>
          </tr>{open && <tr className="sa-budget-expanded-row"><td colSpan={9}><BudgetRecordDetails record={record} /></td></tr>}</React.Fragment>;
        })}
        {!spendRecs.length && <tr><td colSpan={9} className="text-center text-text2">No spend requests</td></tr>}
      </tbody></table></div>
    </section>
    <div className="mb-4 flex flex-wrap gap-2">
      <button type="button" className="sa-budget-button" onClick={() => downloadBlob(new Blob([ledgerCsv(lines, (id) => DataService.getLedger(id))], { type: 'text/csv;charset=utf-8' }), 'safety-budget-ledger.csv')}>Export ledger CSV</button>
      <button type="button" className="sa-budget-button" onClick={() => downloadBlob(new Blob([budgetAuditHtml(lines, spendRecs, (id) => DataService.getLedger(id))], { type: 'text/html' }), 'safety-budget-audit-pack.html')}>Download audit pack</button>
    </div>
    {recordId && <AuditTrailModal recordId={recordId} onClose={() => setRecordId(null)} />}
  </div>;
}
