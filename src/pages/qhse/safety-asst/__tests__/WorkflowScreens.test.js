import React from 'react';
import { act, render, screen, fireEvent, within } from '@testing-library/react';
import { LiveInboxScreen } from "../components/LiveInboxScreen";
import { EscalationsScreen } from "../components/EscalationsScreen";
import { DataService } from "../shared/services/DataService";
import { L1_FORMS } from "../portals/l1_assistant/forms";
import { WorkflowsScreen } from "../components/WorkflowsScreen";
import { seedInitialStore } from "../shared/mocks/seed";

beforeEach(() => {
  DataService.store = { recs: [], certs: [], seq: {}, profile: {} };
});

test('inbox treats Master as another portal, hides other roles drafts, and prevents simulation', () => {
  const drill = DataService.createRecord(L1_FORMS['f-drill-sched'], { vessel: 'Test vessel' });
  DataService.saveDraft(L1_FORMS['m-escalate'], { subj: 'Private draft' }, 'FSO');
  render(<LiveInboxScreen currentRole="SA" onAct={jest.fn()} onShowTrail={jest.fn()} />);
  expect(within(screen.getByRole('region', { name: 'With other QHSE portals' })).getByRole('button', { name: drill.id })).toBeTruthy();
  expect(screen.queryByText('Private draft')).toBeNull();
  expect(screen.queryByRole('button', { name: 'Simulate' })).toBeNull();
});

test('completed table contains only records created or acted on by me', () => {
  DataService.store.recs = [
    { id: 'MY-CERT', status: 'Closed', title: 'My certificate', by: 'SA', hist: [], data: {} },
    { id: 'OTHER-CERT', status: 'Closed', title: 'Other certificate', by: 'FSO', hist: [], data: {} },
  ];
  render(<LiveInboxScreen currentRole="SA" onAct={jest.fn()} onShowTrail={jest.fn()} />);
  expect(within(screen.getByRole('region', { name: 'My completed records' })).getByRole('button', { name: 'MY-CERT' })).toBeTruthy();
  expect(screen.queryByText('OTHER-CERT')).toBeNull();
});

test('escalation actions refresh as workflow ownership changes and remain visible afterward', () => {
  const rec = DataService.createRecord(L1_FORMS['m-escalate'], { subj: 'Service issue', esc_to_role: 'SA' }, 'FSO');
  const onOpenForm = jest.fn();
  render(<EscalationsScreen currentRole="SA" onOpenForm={onOpenForm} onShowTrail={jest.fn()} />);
  fireEvent.click(screen.getByRole('button', { name: 'Acknowledge' }));
  expect(onOpenForm).toHaveBeenCalledWith('f-esc-ack', rec.id);
  act(() => { DataService.act(rec.id, 'acknowledge', 'Acknowledge', {}, 'SA'); });
  fireEvent.click(screen.getByRole('button', { name: 'Resolve' }));
  expect(onOpenForm).toHaveBeenLastCalledWith('f-esc-resolve', rec.id);
  act(() => { DataService.act(rec.id, 'approve', 'Resolve', { resolution: 'Done' }, 'SA'); });
  expect(screen.getByText('Resolved · Pending Confirmation')).toBeTruthy();
  expect(screen.getByText(rec.id)).toBeTruthy();
  expect(screen.queryByRole('button', { name: 'Resolve' })).toBeNull();
});

test('returned escalations open resubmission and SLA check reports real results', () => {
  const rec = DataService.createRecord(L1_FORMS['m-escalate'], { to: 'Fleet Safety Officer', subj: 'Service issue' });
  DataService.act(rec.id, 'return', 'Return', {}, 'FSO');
  DataService.createRecord(L1_FORMS['f-drill-sched'], { plan_date: '2026-04-20' });
  const onOpenForm = jest.fn();
  const onToast = jest.fn();
  render(<EscalationsScreen currentRole="SA" onOpenForm={onOpenForm} onShowTrail={jest.fn()} onToast={onToast} />);
  fireEvent.click(screen.getByRole('button', { name: 'Resubmit / Withdraw' }));
  expect(onOpenForm).toHaveBeenCalledWith('f-esc-resubmit', rec.id);
  fireEvent.click(screen.getByRole('button', { name: 'Run SLA check (demo)' }));
  expect(onToast).toHaveBeenCalledWith('1 SLA breach(es) auto-escalated');
  fireEvent.click(screen.getByRole('button', { name: 'Run SLA check (demo)' }));
  expect(onToast).toHaveBeenLastCalledWith('No new SLA breaches');
});

test('workflows display HTML example rows as well as live drill records', () => {
  DataService.store = seedInitialStore();
  render(<WorkflowsScreen currentRole="SA" onStartWorkflow={jest.fn()} onShowTrail={jest.fn()} />);
  fireEvent.change(screen.getByRole('combobox', { name: 'Select a workflow' }), { target: { value: 'WF-INC' } });
  expect(screen.getByText('INC-2026-041')).toBeTruthy();
  fireEvent.change(screen.getByRole('combobox', { name: 'Select a workflow' }), { target: { value: 'WF-DRILL' } });
  expect(screen.getByText('DRL-2026-113')).toBeTruthy();
  fireEvent.change(screen.getByRole('combobox', { name: 'Select a workflow' }), { target: { value: 'WF-MTG' } });
  expect(screen.getByText('MTG-2026-019')).toBeTruthy();
  expect(screen.queryByRole('button', { name: 'Start' })).toBeNull();
});

test('live workflow rows refresh after a new record is created', () => {
  render(<WorkflowsScreen currentRole="SA" onStartWorkflow={jest.fn()} onShowTrail={jest.fn()} />);
  fireEvent.change(screen.getByRole('combobox', { name: 'Select a workflow' }), { target: { value: 'WF-ESC' } });
  act(() => { DataService.createRecord(L1_FORMS['m-escalate'], { subj: 'New workflow entry', to: 'Fleet Safety Officer' }); });
  expect(screen.getByText('New workflow entry')).toBeTruthy();
});
