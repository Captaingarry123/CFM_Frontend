import React from 'react';
import { RL } from '../shared/constants/data';
import { L1_FORMS } from '../portals/l1_assistant/forms';
import { recordDocuments, documentChecklist, documentBlob, downloadBlob, viewDocument } from '../shared/services/recordDocuments';
import { useUiStore } from '../stores/uiStore';

const fieldLabel = (key) => {
  for (const form of Object.values(L1_FORMS)) {
    for (const section of form.sections || []) {
      const field = section.f?.find((item) => (item.k || item.l.toLowerCase().replace(/[^a-z0-9]+/g, '_')) === key);
      if (field) return field.l;
    }
  }
  return key.replace(/_/g, ' ').replace(/^./, (letter) => letter.toUpperCase());
};

function Value({ value }) {
  if (Array.isArray(value)) {
    if (value.some(Array.isArray)) return <table className="w-full border-collapse"><tbody>{value.map((row, index) => <tr key={index}>{(Array.isArray(row) ? row : [row]).map((cell, column) => <td className="border border-border p-1" key={column}>{String(cell ?? '')}</td>)}</tr>)}</tbody></table>;
    return value.map((item) => typeof item === 'object' ? JSON.stringify(item) : String(item)).join(', ');
  }
  return String(value ?? '—');
}

export function RecordDetails({ record }) {
  const toast = useUiStore((state) => state.setToast);
  const docs = recordDocuments(record);
  const fields = Object.entries(record.data || {}).filter(([key, value]) => !key.startsWith('_')
    && !['ref', 'esc_idx', 'chain'].includes(key) && value != null && value !== ''
    && (!Array.isArray(value) || value.length) && (typeof value !== 'object' || Array.isArray(value)));
  const checklist = documentChecklist(record);
  const download = (doc) => {
    const blob = documentBlob(record, doc);
    if (!blob) { toast(`${doc.name}: contents are not stored; filename only.`); return; }
    downloadBlob(blob, doc.gen ? doc.name.replace(/\.[^.]+$/, '') + '.html' : doc.name);
  };

  return <div className="space-y-4 text-xs text-text">
    <section>
      <h4 className="mb-2 font-bold text-text-strong">Record details</h4>
      <p className="mb-2">{record.title} · {record.vessel} · Created by {RL[record.by] || record.by} · {record.created}</p>
      {fields.length ? <table className="w-full border-collapse"><tbody>{fields.map(([key, value]) => <tr key={key}>
        <th className="w-1/3 border border-border p-2 text-left font-semibold text-text2">{fieldLabel(key)}</th>
        <td className="whitespace-pre-wrap break-words border border-border p-2">{key === 'acct_no' ? `•••• ${String(value).replace(/\s/g, '').slice(-4)}` : <Value value={value} />}</td>
      </tr>)}</tbody></table> : <p className="text-text2">No form data on this record.</p>}
    </section>
    {checklist.length > 0 && <section><h4 className="mb-2 font-bold">Document checklist</h4><ul className="flex flex-wrap gap-2">{checklist.map((item) => <li key={item.label} className={`rounded border border-border px-2 py-1 ${!item.present && item.due && item.required && !item.notApplicable ? 'text-danger' : 'text-text2'}`}>
      {item.label}: {item.present ? 'Attached' : item.notApplicable ? 'Not applicable' : item.due ? item.required ? 'Required document missing' : 'Optional document missing' : `Due at step ${item.step}`}
    </li>)}</ul></section>}
    <section>
      <h4 className="mb-2 font-bold text-text-strong">Documents ({docs.length})</h4>
      {docs.length ? <div className="overflow-x-auto"><table className="w-full border-collapse"><thead><tr>{['Document', 'Type', 'Attached at step', 'By / Date', 'Actions'].map((label) => <th className="border border-border p-2 text-left" key={label}>{label}</th>)}</tr></thead>
        <tbody>{docs.map((doc, index) => <tr key={doc.n || index}>
          <td className="border border-border p-2">{doc.name}{doc.gen && ' (demo)'}{!doc.gen && !doc.url && ' (filename only)'}</td>
          <td className="border border-border p-2">{doc.field || doc.type || '—'}</td><td className="border border-border p-2">{doc.step || '—'}</td>
          <td className="border border-border p-2">{RL[doc.by] || doc.by || '—'} · {doc.date || '—'}</td>
          <td className="space-x-2 whitespace-nowrap border border-border p-2"><button type="button" className="text-brand-light underline" onClick={() => { if (!viewDocument(record, doc)) toast(`${doc.name}: contents are not stored; filename only.`); }}>View</button><button type="button" className="text-brand-light underline" onClick={() => download(doc)}>Download</button></td>
        </tr>)}</tbody></table></div> : <p className="text-text2">No documents attached yet.</p>}
    </section>
    <section><h4 className="mb-2 font-bold text-text-strong">Step-by-step submissions</h4>
      {(record.subs || []).length ? record.subs.map((submission, index) => <details key={index} open={index === record.subs.length - 1} className="mb-2 rounded border border-border p-2">
        <summary>{RL[submission.by] || submission.by} — {submission.action} · {submission.step} · {submission.date}</summary>
        <table className="mt-2 w-full"><tbody>{(submission.vals || []).map(([label, value], idx) => <tr key={idx}><th className="border border-border p-2 text-left">{label}</th><td className="whitespace-pre-wrap border border-border p-2"><Value value={/account no|iban|acct_no/i.test(label) ? `•••• ${String(value).replace(/\s/g, '').slice(-4)}` : value} /></td></tr>)}</tbody></table>
      </details>) : <p className="text-text2">Earlier steps are recorded in the event history. New submissions include the values entered at each step.</p>}
    </section>
  </div>;
}
