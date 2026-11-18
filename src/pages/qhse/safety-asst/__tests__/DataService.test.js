import { DataService } from "../shared/services/DataService";
import { L1_FORMS } from "../portals/l1_assistant/forms";
import { seedInitialStore, buildDemoRecords, upgradeLegacyTraining } from "../shared/mocks/seed";
import { buildReferencePortal } from "../shared/mocks/referencePortal";
import { WF } from "../shared/constants/data";
import { REFERENCE_WORKFLOWS } from "../shared/constants/referenceWorkflows";

beforeEach(() => {
  DataService.store = { recs: [], certs: [], seq: {}, profile: { name: 'Test Assistant' } };
});

const escalation = () => DataService.createRecord(L1_FORMS['m-escalate'], {
  to: 'Fleet Safety Officer', subj: 'Expired equipment', vessel: 'Test vessel',
});

test('certificate submission updates the tracker and closes the standalone record', () => {
  const rec = DataService.createRecord(L1_FORMS['f-cert'], {
    vessel: 'Test vessel', cert: 'HRU', done: '2026-01-01', exp: '2099-01-01',
  });
  expect(DataService.getCerts()).toEqual([expect.objectContaining({ id: rec.id, expires: '2099-01-01', status: 'Valid' })]);
  expect(rec.status).toBe('Closed');
});

test('a certificate draft persists and updates the tracker only on submission', () => {
  const rec = DataService.saveDraft(L1_FORMS['f-cert'], { vessel: 'Test vessel' });
  expect(rec.status).toBe('Draft');
  expect(rec.formId).toBe('f-cert');
  expect(DataService.getCerts()).toHaveLength(0);
  expect(JSON.parse(localStorage.getItem('dexcentral_l1_qhse_v4')).recs[0].id).toBe(rec.id);
  DataService.act(rec.id, 'submit', 'Submit', { cert: 'HRU', exp: '2099-01-01' });
  expect(DataService.getCerts()).toHaveLength(1);
  expect(rec.status).toBe('Closed');
});

test('attachment contents and metadata survive draft storage and submission', () => {
  const attachment = { label: 'Certificate scan', files: [{ name: 'scan.png', type: 'image/png', size: 3, url: 'data:image/png;base64,YWJj' }] };
  const rec = DataService.saveDraft(L1_FORMS['f-cert'], { _attachments: { scan: attachment }, scan: ['scan.png'] });
  const saved = JSON.parse(localStorage.getItem('dexcentral_l1_qhse_v4')).recs[0];
  expect(saved.data._attachments.scan).toEqual(attachment);
  DataService.act(rec.id, 'submit', 'Submit', { exp: '2099-01-01' });
  expect(DataService.getCerts()[0]._attachments.scan).toEqual(attachment);
});

test('saving an assigned record does not reroute or demote it to a new draft', () => {
  const rec = escalation();
  DataService.saveDraft(L1_FORMS['f-esc-ack'], { ack_note: 'Working on it' }, 'FSO', rec.id);
  expect(rec.idx).toBe(1);
  expect(rec.status).toBe('In Progress');
  expect(DataService.roleAt(rec)).toBe('FSO');
});

test('escalations return, resubmit, resolve, reopen and close with the correct owner', () => {
  const rec = escalation();
  expect(rec.data.raiser).toBe('Test Assistant');
  DataService.act(rec.id, 'acknowledge', 'Acknowledge', {}, 'FSO');
  DataService.act(rec.id, 'return', 'Return', { reason: 'Need serial number' }, 'FSO');
  expect(rec.idx).toBe(0);
  expect(DataService.roleAt(rec)).toBe('SA');
  expect(rec.data.last_reason).toBe('Need serial number');
  DataService.act(rec.id, 'send', 'Resubmit', { more: 'Serial 123' });
  expect(rec.idx).toBe(1);
  DataService.act(rec.id, 'acknowledge', 'Acknowledge', {}, 'FSO');
  DataService.act(rec.id, 'approve', 'Resolve', { resolution: 'Service arranged' }, 'FSO');
  expect(rec.idx).toBe(3);
  expect(DataService.roleAt(rec)).toBe('SA');
  DataService.act(rec.id, 'return', 'Reopen', { reason: 'Still outstanding' });
  expect(rec.idx).toBe(2);
  expect(DataService.roleAt(rec)).toBe('FSO');
  DataService.act(rec.id, 'approve', 'Resolve', {}, 'FSO');
  DataService.act(rec.id, 'close', 'Close', {});
  expect(rec.status).toBe('Closed');
});

test('escalating further requires a new acknowledgement and records the chain', () => {
  const rec = escalation();
  DataService.act(rec.id, 'acknowledge', 'Acknowledge', {}, 'FSO');
  DataService.act(rec.id, 'escalate', 'Escalate further', { reason: 'Above authority' }, 'FSO');
  expect(rec.idx).toBe(1);
  expect(DataService.roleAt(rec)).toBe('SUPT');
  expect(rec.data.chain).toEqual(['FSO']);
});

test('withdrawn escalations are marked withdrawn; automatic ones close on resolution', () => {
  const rec = escalation();
  DataService.act(rec.id, 'return', 'Return', {}, 'FSO');
  DataService.act(rec.id, 'reject', 'Withdraw', { reason: 'Duplicate' });
  expect(rec.data.withdrawn).toBe(true);
  expect(DataService.isOpen(rec)).toBe(false);
  const auto = escalation();
  auto.data.auto = true;
  DataService.act(auto.id, 'acknowledge', 'Acknowledge', {}, 'FSO');
  DataService.act(auto.id, 'approve', 'Resolve', {}, 'FSO');
  expect(auto.status).toBe('Closed');
});

test('return skips conditional workflow steps and scheduler resolves to the creator', () => {
  const rec = DataService.createRecord(L1_FORMS['f-drill-sched'], { vessel: 'Test vessel' });
  expect(DataService.resolveRole(rec, 'SCHED')).toBe('SA');
  rec.idx = 6;
  rec.data.shore_rating = 'Good';
  DataService.act(rec.id, 'return', 'Return', {});
  expect(rec.idx).toBe(4);
});

test('SLA check creates one linked escalation per overdue step and leaves its source in place', () => {
  const rec = DataService.createRecord(L1_FORMS['f-drill-sched'], { vessel: 'Test vessel', plan_date: '2026-04-20' });
  expect(DataService.checkSla('2026-04-28')).toBe(1);
  const auto = DataService.listRecords({ wf: 'WF-ESC' })[0];
  expect(auto.data).toMatchObject({ auto: true, rel: rec.id, raiser_role: 'MASTER', esc_to_role: 'SUPT' });
  expect(rec.idx).toBe(2);
  expect(DataService.checkSla('2026-04-28')).toBe(0);
  expect(DataService.formForRecord(auto)).toBe('f-esc-ack');
});

test('SLA check excludes drafts and not-yet-overdue records', () => {
  DataService.saveDraft(L1_FORMS['f-drill-sched'], { plan_date: '2026-04-01' });
  DataService.createRecord(L1_FORMS['f-drill-sched'], { plan_date: '2026-04-28' });
  expect(DataService.checkSla('2026-04-28')).toBe(0);
});

test('vessel and office portal steps cannot be simulated; external steps can', () => {
  const rec = DataService.createRecord(L1_FORMS['f-drill-sched'], { vessel: 'Test vessel' });
  expect(DataService.simulateStep(rec.id)).toBe(false);
  expect(rec.idx).toBe(2);
  const external = { ...rec, id: 'BUD-TEST', wf: 'WF-BUD', idx: 9, data: {}, hist: [] };
  DataService.store.recs.push(external);
  // Unknown records and closed records cannot be simulated either.
  expect(DataService.simulateStep('missing')).toBe(false);
  expect(DataService.simulateStep(external.id)).toBe(true);
  expect(external.status).toBe('Closed');
  external.status = 'Closed';
  expect(DataService.simulateStep(external.id)).toBe(false);
});

test('ledger movements calculate allocation, released commitments and running availability', () => {
  DataService.store.budgetLines = [{ id: 'S-LSA', div: 'S', name: 'Safety', plan: 2000 }, { id: 'Q-AUD', div: 'Q' }];
  DataService.store.ledger = [
    { line: 'S-LSA', type: 'ALLOCATE', amt: 1000 },
    { line: 'S-LSA', type: 'COMMIT', amt: 400 },
    { line: 'S-LSA', type: 'PAY', amt: 350, release: 400 },
    { line: 'S-LSA', type: 'TRANSFER_OUT', amt: 100 },
    { line: 'Q-AUD', type: 'ALLOCATE', amt: 9999 },
  ];
  expect(DataService.getLedger('S-LSA').map((entry) => entry.available)).toEqual([1000, 600, 650, 550]);
  expect(DataService.getBudgetLines()).toEqual([expect.objectContaining({ id: 'S-LSA', allocated: 900, committed: 0, spent: 350 })]);
});

test('submission snapshots are independent of later edits and documents are not duplicated', () => {
  const attachments = { evidence: { label: 'Evidence', files: [{ name: 'proof.pdf', type: 'application/pdf', url: 'data:application/pdf;base64,YWJj' }] } };
  const rec = escalation();
  const values = { resolution: 'Initial decision', _attachments: attachments };
  DataService.act(rec.id, 'acknowledge', 'Acknowledge', values, 'FSO', L1_FORMS['f-esc-resolve']);
  values.resolution = 'Changed';
  expect(rec.subs[1].vals).toContainEqual(['Action taken / instructions', 'Initial decision']);
  DataService.act(rec.id, 'approve', 'Resolve', values, 'FSO', L1_FORMS['f-esc-resolve']);
  expect(rec.docs).toHaveLength(1);
  expect(rec.docs[0]).toMatchObject({ field: 'Evidence', by: 'FSO' });
});

test('workflow notifications follow ownership and drafts do not notify recipients', () => {
  const draft = DataService.saveDraft(L1_FORMS['m-escalate'], { to: 'Fleet Safety Officer' });
  expect(DataService.notificationsFor('FSO')).toHaveLength(0);
  const rec = escalation();
  expect(DataService.notificationsFor('FSO')[0].ref).toBe(rec.id);
  DataService.act(rec.id, 'return', 'Return', { reason: 'More information' }, 'FSO');
  expect(DataService.notificationsFor('SA')[0].ref).toBe(rec.id);
  DataService.markNotificationsRead('SA');
  expect(DataService.notificationsFor('SA')[0].read).toContain('SA');
  expect(DataService.notificationsFor('FSO')[0].read).not.toContain('FSO');
  expect(draft.status).toBe('Draft');
});

test('fresh seed includes reference budget documents, movements, notification and linked overdue drill', () => {
  const seed = seedInitialStore();
  expect(seed.profile.name).toBe('Maria Santos');
  expect(seed.paperQueue).toEqual([]);
  expect(seed.ledger.length).toBeGreaterThan(10);
  expect(seed.recs.find((rec) => rec.id === 'BUD-2026-059').docs.length).toBeGreaterThan(2);
  expect(seed.recs.some((rec) => rec.id === 'DRL-2026-115')).toBe(true);
  expect(seed.notes.some((note) => note.to.includes('SA'))).toBe(true);
  expect(seed.certs.every((cert) => cert.expires)).toBe(true);
});

test('seed upgrade is additive, preserves edits and drafts, and runs only once', () => {
  const key = 'dexcentral_l1_qhse_v4';
  const existing = { recs: [{ id: 'MY-DRAFT', status: 'Draft', data: { note: 'Keep this' } },
    { id: 'BUD-2026-055', title: 'User edited title', data: {} }], seq: { BUD: 999 }, profile: { name: 'My Assistant' } };
  localStorage.setItem(key, JSON.stringify(existing));
  const upgraded = DataService.loadStore();
  expect(upgraded.schemaVersion).toBe(5);
  expect(upgraded.recs.find((rec) => rec.id === 'MY-DRAFT').data.note).toBe('Keep this');
  expect(upgraded.recs.find((rec) => rec.id === 'BUD-2026-055').title).toBe('User edited title');
  expect(upgraded.seq.BUD).toBe(999);
  expect(upgraded.profile.name).toBe('My Assistant');
  expect(DataService.loadStore().recs).toHaveLength(upgraded.recs.length);
});

test('seed covers every HTML live record and every static workflow example without duplicate IDs', () => {
  const seed = seedInitialStore();
  const ids = new Set(seed.recs.map((record) => record.id));
  expect(ids.size).toBe(seed.recs.length);
  buildReferencePortal().recs.forEach((record) => expect(ids.has(record.id)).toBe(true));
  Object.entries(REFERENCE_WORKFLOWS).forEach(([id, workflow]) => {
    expect(WF[id]).toBeDefined();
    workflow.inst.forEach(([ref]) => expect(ids.has(ref)).toBe(true));
  });
  seed.recs.filter((record) => record.wf).forEach((record) => expect(WF[record.wf]).toBeDefined());
  expect(seed.recs.find((record) => record.id === 'SB-2026-014').data.missing).toHaveLength(2);
  expect(seed.seq.DRL).toBeGreaterThanOrEqual(120);
});

test('training upgrade corrects untouched demo rows and preserves recorded work', () => {
  const untouched = buildDemoRecords().find((record) => record.id === 'TBT-2026-064');
  const edited = buildDemoRecords().find((record) => record.id === 'MTG-2026-019');
  edited.hist.push(['SA', 'Saved my work', 'Today']);
  const store = { recs: [untouched, edited] };
  upgradeLegacyTraining(store);
  expect(untouched.vessel).toBe('MV Crystal Bay');
  expect(untouched.idx).toBe(4);
  expect(untouched.title).toBe('Galley fire extinguishers — use & checks');
  expect(edited.hist[edited.hist.length - 1][1]).toBe('Saved my work');
});
