import { actionBody, answerRows, canAnswerHere, dueText, inboxRows, isReady, words } from '../inboxRules';

const record = (over = {}) => ({
  id: 'r1', ref: 'RSK-TSK-26-000001', workflow: 'TSK', workflowName: 'Task', stepLabel: 'Do and close out', status: 'open',
  title: 'Check the crane certificate', vesselName: 'MV Test', raisedBy: { name: 'Anna Lee' }, owner: { name: 'Ben Roy' },
  dueAt: '2026-12-20T00:00:00Z', overdue: false, ...over,
});
const form = { source: 'form', id: 'f1', ref: 'V-26-1', title: 'Garbage handover', step: 'Master review, step 1 of 2', dueAt: null, overdue: false };

test('records and forms become one list, overdue first and undated last', () => {
  const { waiting } = inboxRows({
    inbox: { waitingForMe: [record(), record({ id: 'r2', dueAt: '2026-12-28T00:00:00Z', overdue: true })], waitingForms: [form] },
  });
  expect(waiting.map((r) => r.key)).toEqual(['record:r2', 'record:r1', 'form:f1']);
  expect(waiting[2]).toMatchObject({ type: 'Form', step: 'Master review, step 1 of 2' });
});

test('in progress is what I raised or acted on and that waits on somebody else', () => {
  const inbox = { waitingForMe: [record()], raisedByMe: [record({ id: 'r3' })] };
  const keys = (rows) => rows.inProgress.map((r) => r.key);
  expect(keys(inboxRows({ inbox, open: [record(), record({ id: 'r3' }), record({ id: 'r4' })] }))).toEqual(['record:r3', 'record:r4']);
  expect(keys(inboxRows({ inbox, open: null }))).toEqual(['record:r3']);
});

test('people who can read every record only see their own in the lists', () => {
  const mine = record({ id: 'r5', raisedBy: { id: 'u1', name: 'Me' } });
  const rows = inboxRows({ open: [record(), mine], closed: [record(), { ...mine, status: 'done' }] }, { userId: 'u1', raisedOnly: true });
  expect(rows.inProgress.map((r) => r.id)).toEqual(['r5']);
  expect(rows.completed).toMatchObject([{ id: 'r5', outcome: 'Closed' }]);
});

test('completed shows the latest change first', () => {
  const { completed } = inboxRows({
    closed: [record({ status: 'done', updatedAt: '2026-12-01T00:00:00Z' }), record({ id: 'r2', status: 'rejected', updatedAt: '2026-12-05T00:00:00Z' })],
  });
  expect(completed.map((r) => r.outcome)).toEqual(['Rejected', 'Closed']);
});

test('an inbox that has not loaded gives empty lists', () => {
  expect(inboxRows()).toEqual({ waiting: [], inProgress: [], completed: [] });
});

test('overdue is written in words', () => {
  expect(dueText({ dueAt: null })).toBe('—');
  expect(dueText({ dueAt: '2026-12-20T00:00:00Z', overdue: true })).toMatch(/overdue$/);
  expect(words('partly-implemented')).toBe('Partly implemented');
});

test('internal ids are left out of the details', () => {
  const rows = answerRows({ task: 'Check it', assigneeId: '3f2a1b4c-1111-4222-8333-123456789abc', accepted: false, relatedRef: 'X-1' });
  expect(rows).toEqual([
    { key: 'task', label: 'Task', text: 'Check it' },
    { key: 'accepted', label: 'Accepted', text: 'No' },
    { key: 'relatedRef', label: 'Related ref', text: 'X-1' },
  ]);
});

test('the figures of a department report each get a row', () => {
  expect(answerRows({ figures: [{ key: 'tce', label: 'TCE per day', value: 14500 }] })).toEqual([
    { key: 'figures.tce', label: 'TCE per day', text: '14500' },
  ]);
});

test('codes and times of a record read as words', () => {
  const startedAt = '2026-12-23T10:19:00.000Z';
  expect(answerRows({ reportKey: 'technical-monthly', cause: 'machinery-breakdown', startedAt }).map((r) => r.text)).toEqual([
    'Machinery breakdown',
    new Date(startedAt).toLocaleString(),
  ]);
});

test('a local date and time is sent with its time zone', () => {
  const action = { id: 'end', fields: ['endedAt'] };
  expect(actionBody(action, { values: { endedAt: '2026-12-24T08:30' } }).values.endedAt).toBe(new Date('2026-12-24T08:30').toISOString());
});

test('steps with specialist risk questions are not offered here', () => {
  expect(canAnswerHere({ fields: ['workDone'] })).toBe(true);
  expect(canAnswerHere({ fields: [] })).toBe(true);
  expect(canAnswerHere({ fields: ['listsChecked', 'nextScreening'] })).toBe(false);
});

test('an action is ready only with its required answers, note and evidence', () => {
  const action = { id: 'implemented', fields: ['result', 'workDone', 'newDueDate'], needsNote: false, needsEvidence: true };
  const input = { values: { result: 'implemented', workDone: 'Done' }, note: '', evidence: [{ id: 'f1', name: 'photo.jpg' }] };
  expect(isReady(action, input)).toBe(true);
  expect(isReady(action, { ...input, evidence: [] })).toBe(false);
  expect(isReady(action, { ...input, values: { workDone: 'Done' } })).toBe(false);
  expect(isReady({ id: 'return', fields: [], needsNote: true }, { note: 'no' })).toBe(false);
  expect(actionBody(action, input)).toEqual({
    action: 'implemented', values: { result: 'implemented', workDone: 'Done' }, evidence: [{ fileId: 'f1' }],
  });
});

test('forms of others, returned to their author and finished ones are in the lists, once', () => {
  const sent = (over) => ({
    id: 'f2', reference: 'QHS-INC-26-000001', status: 'submitted', template: { title: 'Incident report' }, values: { title: 'Winch failure' },
    vessel: { name: 'MV Test' }, createdBy: { name: 'Anna Lee' }, waitingOn: { roleName: 'Safety Manager', step: 1, of: 2 }, ...over,
  });
  const rows = inboxRows({
    inbox: { waitingForms: [{ ...form, id: 'f3', subject: 'Oil on deck', vesselName: 'MV Two', from: 'Ben Roy' }] },
    openForms: [sent(), sent({ id: 'f3' }), sent({ id: 'f4', status: 'returned', waitingOn: null })],
    closedForms: [sent({ id: 'f5', status: 'void', waitingOn: null, updatedAt: '2026-12-01T00:00:00Z' }), sent({ id: 'f6', status: 'closed', updatedAt: '2026-12-05T00:00:00Z' })],
  });
  expect(rows.waiting).toMatchObject([{ id: 'f3', subject: 'Oil on deck', vessel: 'MV Two', from: 'Ben Roy', type: 'Garbage handover' }]);
  expect(rows.inProgress).toMatchObject([
    { id: 'f2', kind: 'form', subject: 'Winch failure', type: 'Incident report', with: 'Safety Manager', step: 'Review step 1 of 2' },
    { id: 'f4', with: 'Anna Lee', step: 'Returned to its author' },
  ]);
  expect(rows.completed.map((r) => [r.id, r.outcome])).toEqual([['f6', 'Closed'], ['f5', 'Cancelled']]);
});
