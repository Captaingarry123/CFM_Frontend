import { actionBody, answerRows, canAnswerHere, dueText, filterRows, inboxRows, isReady, words } from '../inboxRules';

const record = (over = {}) => ({
  id: 'r1', ref: 'RSK-TSK-26-000001', workflow: 'TSK', workflowName: 'Task', stepLabel: 'Do and close out', status: 'open',
  title: 'Check the crane certificate', vesselName: 'MV Test', raisedBy: { name: 'Anna Lee' }, owner: { name: 'Ben Roy' },
  dueAt: '2026-12-20T00:00:00Z', overdue: false, ...over,
});
const form = { source: 'form', id: 'f1', ref: 'V-26-1', title: 'Garbage handover', step: 'Master review, step 1 of 2', dueAt: null, overdue: false };

test('records and forms become one list, overdue first and undated last', () => {
  const rows = inboxRows({
    waitingForMe: [record(), record({ id: 'r2', dueAt: '2026-12-28T00:00:00Z', overdue: true })],
    waitingForms: [form],
    raisedByMe: [record({ id: 'r3' })],
  });
  expect(rows.waiting.map((r) => r.key)).toEqual(['record:r2', 'record:r1', 'form:f1']);
  expect(rows.raised.map((r) => r.with)).toEqual(['Ben Roy']);
  expect(rows.waiting[2]).toMatchObject({ type: 'Form', step: 'Master review, step 1 of 2' });
});

test('an inbox that has not loaded gives empty lists', () => {
  expect(inboxRows(null)).toEqual({ waiting: [], raised: [] });
});

test('search covers reference, subject, vessel and people; overdue narrows further', () => {
  const { waiting } = inboxRows({ waitingForMe: [record(), record({ id: 'r2', title: 'Other', overdue: true })] });
  expect(filterRows(waiting, { search: ' anna ' })).toHaveLength(2);
  expect(filterRows(waiting, { search: 'CRANE' }).map((r) => r.id)).toEqual(['r1']);
  expect(filterRows(waiting, { overdueOnly: true }).map((r) => r.id)).toEqual(['r2']);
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

test('steps with specialist risk questions are not offered here', () => {
  expect(canAnswerHere({ fields: ['workDone'] })).toBe(true);
  expect(canAnswerHere({ fields: [] })).toBe(true);
  expect(canAnswerHere({ fields: ['listsChecked', 'nextScreening'] })).toBe(false);
});

test('an action is ready only with its required answers, note and evidence', () => {
  const action = { id: 'implemented', fields: ['result', 'workDone', 'newDueDate'], needsNote: false, needsEvidence: true };
  const input = { values: { result: 'implemented', workDone: 'Done' }, note: '', evidence: ' photo.jpg \n\n' };
  expect(isReady(action, input)).toBe(true);
  expect(isReady(action, { ...input, evidence: ' ' })).toBe(false);
  expect(isReady(action, { ...input, values: { workDone: 'Done' } })).toBe(false);
  expect(isReady({ id: 'return', fields: [], needsNote: true }, { note: 'no' })).toBe(false);
  expect(actionBody(action, input)).toEqual({
    action: 'implemented', values: { result: 'implemented', workDone: 'Done' }, evidence: [{ name: 'photo.jpg' }],
  });
});
