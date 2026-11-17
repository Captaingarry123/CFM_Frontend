import React from 'react';
import { render, screen, fireEvent, within } from '@testing-library/react';
import { AuditTrailModal } from "../components/AuditTrailModal";
import { FormModal } from "../components/FormModal";
import { SchedRoot } from "../components/SchedRoot";
import { DataService } from "../shared/services/DataService";
import { seedInitialStore } from "../shared/mocks/seed";
import { L1_FORMS } from "../portals/l1_assistant/forms";
import { useUiStore } from "../stores/uiStore";

beforeEach(() => { DataService.store = seedInitialStore(); useUiStore.getState().closeForm(); });

test('open drill details provide a linked escalation prefilled for the Fleet Safety Officer', () => {
  const source = DataService.getRecord('DRL-2026-115');
  const index = source.idx;
  const close = jest.fn();
  render(<AuditTrailModal recordId={source.id} onClose={close} />);
  fireEvent.click(screen.getByRole('button', { name: 'Escalate' }));
  expect(close).toHaveBeenCalled();
  expect(useUiStore.getState()).toMatchObject({ formId: 'm-escalate', formRecordId: null, formInitialValues: {
    rel: source.id, vessel: source.vessel, subj: `${source.id}: ${source.title}`, to: 'Fleet Safety Officer',
  } });
  const escalation = DataService.createRecord(L1_FORMS['m-escalate'], { ...useUiStore.getState().formInitialValues, why: 'Safety concern', pri: 'High', details: 'Report overdue' });
  expect(escalation.data.rel).toBe(source.id);
  expect(source.idx).toBe(index);
  expect(source.hist.some((entry) => entry[1].includes(escalation.id))).toBe(true);
  useUiStore.getState().openForm('f-cert');
  expect(useUiStore.getState().formInitialValues).toBeUndefined();
});

test('closed drills do not offer escalation', () => {
  render(<AuditTrailModal recordId="DRL-2026-110" onClose={jest.fn()} />);
  expect(screen.queryByRole('button', { name: 'Escalate' })).toBeNull();
});

test('register update includes conducted date, shore evaluation and photos on file', () => {
  render(<FormModal formConfig={L1_FORMS['f-reg-update']} recordId="DRL-2026-113" onClose={jest.fn()} onToast={jest.fn()} />);
  expect(screen.getByLabelText('Date conducted').value).toBe('2026-04-24');
  expect(screen.getByLabelText('Shore rating').value).toBe('Good');
  expect(screen.getByText('muster.jpg')).toBeTruthy();
  expect(screen.getByText('boat_deck.jpg')).toBeTruthy();
  expect(screen.getByRole('button', { name: 'Return to FSO' })).toBeTruthy();
});

test('drill activities show all reference records and route evaluated drill actions', () => {
  const onAct = jest.fn();
  render(<SchedRoot kinds={['WF-DRILL']} currentRole="SA" paginate={false} onAct={onAct} onShowTrail={jest.fn()} />);
  expect(screen.queryByRole('navigation', { name: 'Table pagination' })).toBeNull();
  expect(screen.getByText('DRL-2026-120')).toBeTruthy();
  const row = screen.getByText('DRL-2026-113').closest('tr');
  fireEvent.click(within(row).getByRole('button', { name: 'Act' }));
  expect(onAct).toHaveBeenCalledWith('DRL-2026-113');
  const overdue = screen.getByText('DRL-2026-115').closest('tr');
  expect(within(overdue).getByText('Overdue')).toBeTruthy();
});
