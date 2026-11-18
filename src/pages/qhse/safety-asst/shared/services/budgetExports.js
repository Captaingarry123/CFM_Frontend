import { escapeHtml, recordDocuments, documentChecklist } from './recordDocuments';

const csvCell = (value) => {
  const text = String(value ?? '');
  // Prevent spreadsheet formulas when exporting user-entered notes or references.
  return '"' + (/^[=+@-]/.test(text) ? "'" + text : text).replace(/"/g, '""') + '"';
};

export function ledgerCsv(lines, getLedger) {
  return [['Line', 'Date', 'Movement', 'Reference', 'Note', 'By', 'Amount (USD)', 'Available after (USD)'],
    ...lines.flatMap((line) => getLedger(line.id).map((entry) => [line.id, entry.date, entry.type, entry.ref, entry.note, entry.by, entry.amt, entry.available]))]
    .map((row) => row.map(csvCell).join(',')).join('\r\n');
}

export function budgetAuditHtml(lines, records, getLedger) {
  const e = escapeHtml;
  const table = (headers, rows) => `<table><thead><tr>${headers.map((header) => `<th>${e(header)}</th>`).join('')}</tr></thead><tbody>${rows.map((row) => `<tr>${row.map((cell) => `<td>${e(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  return `<!doctype html><html><head><meta charset="utf-8"><title>Safety Budget Audit Pack</title><style>body{font:13px Arial;margin:30px}table{border-collapse:collapse;width:100%;margin:12px 0}th,td{border:1px solid #bbb;padding:6px;text-align:left}section{break-inside:avoid}h2{margin-top:28px}</style></head><body><h1>Safety Budget Audit Pack</h1><p>Read-only export of stored Safety Division data. Generated ${e(new Date().toISOString())}.</p>
    ${lines.map((line) => `<section><h2>${e(line.id)} — ${e(line.name)}</h2>${table(['Holder', 'Plan', 'Allocated', 'Committed', 'Spent', 'Available'], [[line.holder, line.plan, line.allocated, line.committed, line.spent, (line.allocated || 0) - (line.committed || 0) - (line.spent || 0)]])}<h3>Ledger</h3>${table(['Date', 'Movement', 'Reference', 'Note', 'Amount', 'Available after'], getLedger(line.id).map((entry) => [entry.date, entry.type, entry.ref, entry.note, entry.amt, entry.available]))}</section>`).join('')}
    ${records.map((record) => `<section><h2>${e(record.id)} — ${e(record.title)}</h2><p>${e(record.vessel)} · ${e(record.status)}</p>${table(['Field', 'Value'], Object.entries(record.data || {}).filter(([key, value]) => !key.startsWith('_') && (typeof value !== 'object' || value == null)).map(([key, value]) => [key, key === 'acct_no' ? '•••• ' + String(value).replace(/\s/g, '').slice(-4) : value]))}<h3>Documents</h3>${table(['Name', 'Type', 'Step', 'By', 'Date', 'Stored contents'], recordDocuments(record).map((doc) => [doc.name, doc.field, doc.step, doc.by, doc.date, doc.gen ? 'Generated demo' : doc.url ? 'Available in portal' : 'Filename only']))}${table(['Expected document', 'Status'], documentChecklist(record).map((item) => [item.label, item.present ? 'Attached' : item.notApplicable ? 'Not applicable' : item.due ? 'Missing' : 'Not yet due']))}<h3>History</h3>${table(['By', 'Action', 'Date'], record.hist || [])}</section>`).join('')}
    </body></html>`;
}
