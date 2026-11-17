import React from 'react';
import { RL } from '../shared/constants/data';
import { DataService } from '../shared/services/DataService';
import { documentChecklist, recordDocuments, documentBlob, downloadBlob, viewDocument } from '../shared/services/recordDocuments';
import { useUiStore } from '../stores/uiStore';

export const budgetMoney = (value) => '$' + Math.round(Number(String(value || 0).replace(/[^0-9.-]/g, '')) || 0).toLocaleString('en-US');

export function BudgetRecordDetails({ record }) {
  const toast = useUiStore((state) => state.setToast);
  const data = record.data || {};
  const docs = recordDocuments(record);
  const line = DataService.getBudgetLines().find((item) => item.id === data.line_id);
  const approver = DataService.resolveRole(record, 'APPROVER');
  const approval = (record.hist || []).find(([role, action]) => role === approver && /Approve/.test(action) && !/Return|Reject|Raise|Submit/.test(action));
  const summaries = [
    [record.wf === 'WF-CLM' ? 'Claimed (already paid)' : 'Requested', budgetMoney(data.amt)],
    ['Approved by', approval ? `${RL[approval[0]] || approval[0]} · ${approval[2]}` : DataService.isOpen(record) ? 'pending' : '—'],
    ['Committed', data.committed && !data.paid ? budgetMoney(data.committed) : '—'],
    ['Invoice', data.inv_no ? `${data.inv_no} · ${budgetMoney(data.inv_amt)}` : '—'],
    ['Paid', data.paid ? `${budgetMoney(data.paid)}${data.pay_ref ? ' · ' + data.pay_ref : ''}` : '—'],
    [`${data.line_id} available now`, line ? budgetMoney((line.allocated || 0) - (line.committed || 0) - (line.spent || 0)) : '—', true],
  ];
  const download = (doc) => {
    const blob = documentBlob(record, doc);
    if (!blob) { toast(`${doc.name}: contents are not stored; filename only.`); return; }
    downloadBlob(blob, doc.gen ? doc.name.replace(/\.[^.]+$/, '') + '.html' : doc.name);
  };
  return <div className="sa-budget-detail">
    <div className="sa-budget-summary">{summaries.map(([label, value, positive]) => <div key={label}><span>{label}</span><strong className={positive ? 'text-success' : ''}>{value}</strong></div>)}</div>
    {data.pv_no && <div className="sa-budget-summary mt-2">{[
      ['Payment voucher', data.pv_no], ['Pay to', data.payee || '—'], ['Method', data.pay_method || '—'],
      ['Account', data.acct_no ? '•••• ' + String(data.acct_no).replace(/\s/g, '').slice(-4) : '—'],
      ['Amount to pay', budgetMoney(data.pay_amt)], ['Pay by', data.pay_by || '—'],
    ].map(([label, value]) => <div key={label}><span>{label}</span><strong>{value}</strong></div>)}</div>}
    <div className="my-2 flex flex-wrap gap-1.5">{documentChecklist(record).map((item) => {
      const count = docs.filter((doc) => {
        const check = documentChecklist({ ...record, docs: [doc], data: { ...data, _attachments: {} } }).find((entry) => entry.label === item.label);
        return check?.present;
      }).length;
      const color = item.present ? 'sa-budget-chip-green' : item.notApplicable || !item.due ? 'sa-budget-chip-gray' : item.required ? 'sa-budget-chip-red' : 'sa-budget-chip-gold';
      return <span className={`sa-budget-chip ${color}`} key={item.label}>
        {item.present && <i className="fa-solid fa-check" aria-hidden="true" />} {item.label}{item.present ? count > 1 ? ` ×${count}` : '' : item.notApplicable ? ' — n/a' : item.due ? ' missing' : ` — due at step ${item.step}`}
      </span>;
    })}</div>
    <div className="grid min-w-0 grid-cols-1 gap-4 xl:grid-cols-[1.25fr_1fr]">
      <section className="min-w-0"><h5 className="sa-budget-subheading"><i className="fa-solid fa-paperclip" /> Documents ({docs.length})</h5>
        {docs.length ? <div className="overflow-x-auto"><table className="sa-budget-table sa-budget-docs"><thead><tr>{['Document', 'Type', 'Attached at step', 'By', 'Date', 'Open'].map((heading) => <th key={heading}>{heading}</th>)}</tr></thead><tbody>{docs.map((doc, index) => <tr key={doc.n || index}>
          <td><i className="fa-solid fa-file-lines mr-1 text-brand-light" />{doc.name}{doc.gen && <span className="sa-budget-chip sa-budget-chip-gray ml-1">demo</span>}{!doc.gen && !doc.url && <span className="text-gold"> filename only</span>}</td>
          <td>{doc.field || '—'}</td><td>{doc.step || '—'}</td><td>{RL[doc.by] || doc.by || '—'}</td><td>{doc.date || '—'}</td>
          <td className="whitespace-nowrap"><button type="button" className="sa-budget-button" onClick={() => { if (!viewDocument(record, doc)) toast(`${doc.name}: contents are not stored; filename only.`); }}><i className="fa-solid fa-eye" /> View</button>{' '}<button type="button" className="sa-budget-button" aria-label={`Download ${doc.name}`} onClick={() => download(doc)}><i className="fa-solid fa-download" /></button></td>
        </tr>)}</tbody></table></div> : <p className="text-xs text-text2">No documents attached yet.</p>}
      </section>
      <section className="min-w-0"><h5 className="sa-budget-subheading"><i className="fa-solid fa-clock-rotate-left" /> History</h5>
        <ol className="list-decimal space-y-1 pl-4 text-[11px]">{(record.hist || []).map(([role, action, date], index) => <li key={index}><strong>{RL[role] || role}</strong> — {action} <span className="text-text2">{date}</span></li>)}</ol>
      </section>
    </div>
  </div>;
}
