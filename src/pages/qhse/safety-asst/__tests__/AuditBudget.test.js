import React from 'react';
import { render, screen, fireEvent, within } from '@testing-library/react';
import { BudgetScreen } from "../components/BudgetScreen";
import { AuditTrailModal } from "../components/AuditTrailModal";
import { DataService } from "../shared/services/DataService";
import { documentBlob, recordDocuments, documentChecklist } from "../shared/services/recordDocuments";
import { ledgerCsv, budgetAuditHtml } from "../shared/services/budgetExports";
import { seedInitialStore } from "../shared/mocks/seed";

const proof = { name: 'invoice.pdf', field: 'Invoice', url: 'data:application/pdf;base64,YWJj', type: 'application/pdf', by: 'FSO' };
beforeEach(() => {
  DataService.store = {
    recs: [{ id: 'BUD-1', wf: 'WF-BUD', title: 'Liferaft service', vessel: 'Test vessel', by: 'FSO', idx: 7, status: 'In Progress', created: '28 Apr',
      data: { line_id: 'S-LSA', amt: 400, acct_no: '1234567890' }, docs: [proof], hist: [['FSO', 'Approved service', '28 Apr']] },
    { id: 'BUD-Q', wf: 'WF-BUD', title: 'Quality audit', idx: 1, status: 'In Progress', data: { line_id: 'Q-AUD' }, hist: [] }],
    budgetLines: [{ id: 'S-LSA', div: 'S', name: 'Safety equipment', holder: 'Safety Manager', plan: 2000, allocated: 1000, committed: 400, spent: 0 },
      { id: 'Q-AUD', div: 'Q', name: 'Quality audits' }],
    ledger: [{ n: 1, line: 'S-LSA', date: '20 Apr', type: 'ALLOCATE', amt: 1000, by: 'DPA', ref: 'ALC-1' },
      { n: 2, line: 'S-LSA', date: '28 Apr', type: 'COMMIT', amt: 400, by: 'FSO', ref: 'BUD-1', note: 'Service approval' }],
  };
});

test('budget details expand inline with documents and history and exclude Quality Division records', () => {
  render(<BudgetScreen />);
  expect(screen.queryByText('Quality audit')).toBeNull();
  fireEvent.click(screen.getByRole('button', { name: 'Details for BUD-1' }));
  expect(screen.queryByRole('dialog')).toBeNull();
  expect(screen.getByText('invoice.pdf')).toBeTruthy();
  expect(screen.queryByText('1234567890')).toBeNull();
  expect(screen.getByText(/Approved service/)).toBeTruthy();
  expect(screen.getByRole('button', { name: 'Details for BUD-1' }).getAttribute('aria-expanded')).toBe('true');
  fireEvent.click(screen.getByRole('button', { name: 'Details for BUD-1' }));
  expect(screen.queryByText('invoice.pdf')).toBeNull();
});

test('ledger shows real movements and links the request to its audit trail', () => {
  render(<BudgetScreen />);
  fireEvent.click(screen.getByRole('button', { name: 'History for S-LSA' }));
  expect(screen.queryByRole('dialog')).toBeNull();
  expect(screen.getByText('Service approval')).toBeTruthy();
  expect(screen.getAllByText('$600').length).toBeGreaterThan(0);
  fireEvent.click(screen.getByRole('button', { name: 'BUD-1' }));
  expect(screen.getByRole('dialog', { name: 'BUD-1 Audit Trail' })).toBeTruthy();
});

test('legacy balances without transactions show no fabricated ledger movements', () => {
  DataService.store.ledger = [];
  render(<BudgetScreen />);
  fireEvent.click(screen.getByRole('button', { name: 'History for S-LSA' }));
  expect(screen.getByText('No ledger movements recorded. Summary balances are stored separately.')).toBeTruthy();
});

test('document adapter handles earlier uploads, generated documents and missing file contents', () => {
  const rec = DataService.getRecord('BUD-1');
  rec.data._attachments = { invoice: { label: 'Invoice', files: [{ ...proof }] } };
  expect(recordDocuments(rec)).toHaveLength(1);
  expect(documentBlob(rec, proof).size).toBe(3);
  expect(documentBlob(rec, { name: 'missing.pdf' })).toBeNull();
  expect(documentBlob(rec, { gen: 'pv', name: 'voucher.pdf', field: 'Payment voucher' }).type).toBe('text/html');
  expect(documentChecklist(rec).find((item) => item.label === 'Payment voucher')).toMatchObject({ present: false, due: true, required: true });
});

test('exports contain scoped ledger movements and escaped record details with masked accounts', () => {
  const lines = DataService.getBudgetLines();
  const rec = DataService.getRecord('BUD-1');
  rec.title = '<script>alert(1)</script>';
  const csv = ledgerCsv(lines, (id) => DataService.getLedger(id));
  expect(csv).toContain('Service approval');
  expect(csv).not.toContain('Q-AUD');
  const html = budgetAuditHtml(lines, [rec], (id) => DataService.getLedger(id));
  expect(html).toContain('&lt;script&gt;');
  expect(html).not.toContain('<script>');
  expect(html).not.toContain('1234567890');
});

test('audit displays saved submission values', () => {
  const rec = DataService.getRecord('BUD-1');
  rec.subs = [{ by: 'FSO', action: 'Approve', step: 'Review request', date: '28 Apr', vals: [['Decision note', 'Approved within authority']] }];
  render(<AuditTrailModal recordId={rec.id} onClose={jest.fn()} />);
  expect(screen.getByText('Approved within authority')).toBeTruthy();
});

test('the reference liferaft row expands with the screenshot financial values and three documents', () => {
  DataService.store = seedInitialStore();
  render(<BudgetScreen />);
  expect(screen.getAllByText('Confirm receipt, upload invoice & prepare payment voucher').length).toBeGreaterThan(0);
  expect(screen.getByText('PO-2026-455')).toBeTruthy();
  fireEvent.click(screen.getByRole('button', { name: 'Details for BUD-2026-055' }));
  expect(screen.getByText('DPA · 07 Apr, 16:10')).toBeTruthy();
  expect(screen.getByRole('heading', { name: 'Documents (3)' })).toBeTruthy();
  expect(screen.getAllByText('$7,000').length).toBeGreaterThan(0);
  expect(screen.getByText('PO-2026-455.pdf')).toBeTruthy();
  expect(screen.queryByRole('dialog')).toBeNull();
});

test('historical PPE entries open read-only details without inventing workflow history', () => {
  DataService.store.ppe = [{ id: 'PPE-140', vessel: 'MV Sea Venture', crew: 'R. Dela Cruz', rank: 'AB', item: 'Full-body harness', qty: 1, date: 'Apr 21', status: 'Issued' }];
  render(<AuditTrailModal recordId="PPE-140" onClose={jest.fn()} />);
  expect(screen.getByText('PPE-140 — Record Details')).toBeTruthy();
  expect(screen.getByText('R. Dela Cruz')).toBeTruthy();
  expect(screen.getByText('Historical register entry — no workflow history is stored for this record.')).toBeTruthy();
  expect(DataService.isOpen(DataService.getRecord('PPE-140'))).toBe(false);
  expect(DataService.store.recs.some((record) => record.id === 'PPE-140')).toBe(false);
});
