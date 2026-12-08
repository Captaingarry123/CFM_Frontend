import { availableActions, needsActionFrom, validateAction, canEdit, ACTIONS, STAGES } from '../workflow';

const doc = (stage) => ({ id: 'c1', stage });

test('the chain is Officer -> Superintendent -> Manager -> crew', () => {
  expect(availableActions('crewing-officer', doc('draft')).map((a) => a.id)).toEqual(['submit', 'cancel']);
  expect(availableActions('crew-supt', doc('supt_review')).map((a) => a.id)).toEqual(['supt_approve', 'return']);
  expect(availableActions('crewing-manager', doc('manager_approval')).map((a) => a.id)).toEqual(['manager_approve', 'return', 'cancel']);
  expect(availableActions('crew', doc('with_crew')).map((a) => a.id)).toEqual(['record_signed', 'crew_decline']);
});

test('nobody can skip a step', () => {
  expect(availableActions('crewing-manager', doc('supt_review')).map((a) => a.id)).toEqual(['cancel']);
  expect(availableActions('crew-supt', doc('draft'))).toEqual([]);
  expect(availableActions('crewing-officer', doc('supt_review')).map((a) => a.id)).toEqual(['cancel']);
});

test('signed and cancelled documents are final', () => {
  for (const role of ['crewing-officer', 'crew-supt', 'crewing-manager', 'crew']) {
    expect(availableActions(role, doc('signed'))).toEqual([]);
    expect(availableActions(role, doc('cancelled'))).toEqual([]);
  }
});

test('oversight roles only view', () => {
  for (const role of ['hr-director', 'md-director', 'crewing-asst']) {
    for (const s of STAGES) expect(availableActions(role, doc(s.id))).toEqual([]);
  }
});

test('going backwards or stopping needs a reason', () => {
  expect(validateAction('return', '')).toMatch(/reason/);
  expect(validateAction('cancel', 'dup')).toMatch(/reason/);
  expect(validateAction('return', 'Wage does not match CBA')).toBe('');
  expect(validateAction('submit', '')).toBe('');
  expect(Object.values(ACTIONS).filter((a) => a.to === 'draft' || a.to === 'cancelled').every((a) => a.reason)).toBe(true);
});

test('only drafts can be edited, only by the Officer; "needs action" ignores cancel', () => {
  expect(canEdit('crewing-officer', doc('draft'))).toBe(true);
  expect(canEdit('crewing-officer', doc('supt_review'))).toBe(false);
  expect(canEdit('crewing-manager', doc('draft'))).toBe(false);
  expect(needsActionFrom('crewing-officer', doc('supt_review'))).toBe(false);
  expect(needsActionFrom('crew-supt', doc('supt_review'))).toBe(true);
});
