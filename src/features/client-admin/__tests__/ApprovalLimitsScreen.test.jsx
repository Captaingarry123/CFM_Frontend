import React from 'react';
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import * as api from '../../../services/v2/clientAdminApi';
import ApprovalLimitsScreen, { changeFrom, limitLines } from '../ApprovalLimitsScreen';

jest.mock('../../../services/v2/clientAdminApi');

const spending = {
  key: 'spending-requests', name: 'Spending in the budget', perPosition: true, defaultApprover: 'md-director', approverRole: null,
  currency: 'USD', limitAmount: null, roleLimits: { 'ops-manager': 10000 }, waiting: null,
};
const gifts = { ...spending, key: 'gifts', name: 'Gifts and hospitality', perPosition: false, roleLimits: {}, limitAmount: 0 };
const positions = [{ key: 'ops-manager', name: 'Operations Manager', held: true }, { key: 'tech-director', name: 'Technical Director', held: false }];
const approvers = [{ key: 'md-director', name: 'Managing Director' }];

test('an empty limit is shown as no limit, and 0 as 0', () => {
  expect(limitLines(spending, positions).map((l) => l.amount)).toEqual(['USD 10,000', 'No limit set: always goes higher']);
  expect(limitLines(gifts, positions)[0].amount).toBe('USD 0');
});

test('an empty amount is left out of the change, a wrong one blocks it', () => {
  const form = { amounts: { 'ops-manager': '0', 'tech-director': '' }, currency: 'eur', approverRole: 'md-director' };
  expect(changeFrom(spending, form)).toEqual({ ruleKey: 'spending-requests', currency: 'EUR', limitAmount: null, roleLimits: { 'ops-manager': 0 }, approverRole: null });
  expect(changeFrom(spending, { ...form, amounts: { 'ops-manager': '-5' } })).toBeNull();
  expect(changeFrom(spending, { ...form, currency: '$' })).toBeNull();
  expect(changeFrom(gifts, { ...form, amounts: { all: '250' } })).toMatchObject({ limitAmount: 250, roleLimits: {} });
});

test('a change needs a reason and goes to the Managing Director', async () => {
  api.getApprovalRules.mockResolvedValue({ items: [spending], positions, approvers });
  api.askLimitChange.mockResolvedValue({ ref: 'ADM-APL-26-000001' });
  render(<ApprovalLimitsScreen />);
  fireEvent.click(await screen.findByRole('button', { name: 'Change limits' }));
  const send = screen.getByRole('button', { name: 'Send to the Managing Director' });
  fireEvent.change(screen.getByLabelText('Technical Director'), { target: { value: '50000' } });
  expect(send).toBeDisabled();
  fireEvent.change(screen.getByLabelText('Reason (required)'), { target: { value: 'Policy 2027' } });
  fireEvent.click(send);
  await waitFor(() => expect(api.askLimitChange).toHaveBeenCalledWith(
    'New limits: Spending in the budget', expect.objectContaining({ roleLimits: { 'ops-manager': 10000, 'tech-director': 50000 } }), 'Policy 2027'));
  await waitFor(() => expect(api.getApprovalRules).toHaveBeenCalledTimes(2));
});

test('a rule with a waiting change shows it and cannot be changed again', async () => {
  const waiting = { ref: 'ADM-APL-26-000002', askedBy: 'Anna Lee', figures: [{ key: 'a', label: 'Operations Manager', value: 'USD 20,000 (now: USD 10,000)' }] };
  api.getApprovalRules.mockResolvedValue({ items: [{ ...spending, waiting }], positions, approvers });
  render(<ApprovalLimitsScreen />);
  expect(within(await screen.findByRole('status')).getByText(/USD 20,000 \(now: USD 10,000\)/)).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Change limits' })).toBeDisabled();
});
