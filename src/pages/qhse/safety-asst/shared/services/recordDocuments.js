export function recordDocuments(record) {
  const docs = [...(record.docs || [])];
  Object.entries(record.data?._attachments || {}).forEach(([key, group]) => {
    (group.files || []).forEach((file) => {
      if (!docs.some((doc) => doc.name === file.name && doc.url === file.url && (doc.key === key || doc.field === group.label))) {
        docs.push({ ...file, key, field: group.label || key, by: record.by, date: record.created });
      }
    });
  });
  return docs;
}

const SPEND_DOCS = [
  ['Quotation', /quot/i, 1, false],
  ['Purchase order', /purchase order/i, 6, true],
  ['Invoice / bill', /invoice/i, 7, true],
  ['Delivery note / completion report', /delivery|completion|report/i, 7, true],
  ['Payment voucher', /voucher/i, 7, true],
  ['Payment advice', /payment advice/i, 10, true],
];
const CLAIM_DOCS = [
  ['Receipts / bills', /receipt|bill/i, 1, true],
  ['Completion evidence', /completion/i, 1, false],
  ['Payment voucher', /voucher/i, 1, true],
  ['Settlement advice', /payment advice|settlement/i, 7, true],
];

export function documentChecklist(record) {
  const rules = record.wf === 'WF-BUD' ? SPEND_DOCS : record.wf === 'WF-CLM' ? CLAIM_DOCS : [];
  const docs = recordDocuments(record);
  return rules.map(([label, pattern, step, required]) => ({
    label, step, required,
    present: docs.some((doc) => pattern.test(doc.field || '')),
    due: record.status !== 'Draft' && (record.status === 'Closed' || record.idx + 1 > step),
    notApplicable: record.status === 'Rejected',
  }));
}

export const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[char]));

export function documentBlob(record, doc) {
  if (doc.gen) {
    const data = record.data || {};
    const title = doc.field || 'Document';
    const rows = [['Reference', record.id], ['Subject', record.title], ['Vessel', record.vessel],
      ['Budget line', data.line_id], ['Supplier / payee', data.supplier || data.payee],
      ['Requested amount (USD)', data.amt], ['Invoice', data.inv_no], ['Invoice amount (USD)', data.inv_amt],
      ['Payment voucher', data.pv_no], ['Payment reference', data.pay_ref], ['Paid amount (USD)', data.paid],
      ['Date', doc.date]];
    const html = `<!doctype html><html><head><meta charset="utf-8"><title>${escapeHtml(doc.name)}</title></head><body><p>DEMO DOCUMENT — fictional data from the DexCentral prototype.</p><h1>${escapeHtml(title)}</h1><table>${rows.filter(([, value]) => value != null && value !== '').map(([label, value]) => `<tr><th>${escapeHtml(label)}</th><td>${escapeHtml(value)}</td></tr>`).join('')}</table></body></html>`;
    return new Blob([html], { type: 'text/html' });
  }
  if (!doc.url || !/^data:[^,]*;base64,/.test(doc.url)) return null;
  const [header, encoded] = doc.url.split(',');
  try {
    const binary = atob(encoded);
    return new Blob([Uint8Array.from(binary, (char) => char.charCodeAt(0))], {
      type: header.slice(5).split(';')[0] || 'application/octet-stream',
    });
  } catch { return null; }
}

export function downloadBlob(blob, name) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = name;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function viewDocument(record, doc) {
  const blob = documentBlob(record, doc);
  if (!blob) return false;
  const url = URL.createObjectURL(blob);
  const opened = window.open(url, '_blank', 'noopener,noreferrer');
  // Browsers may return null for a successful noopener window.
  setTimeout(() => URL.revokeObjectURL(url), 60000);
  return opened !== undefined;
}
