import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import RecordView from '../RecordView';
import { getFormRecord, signCircular } from '../../../services/v2/formsApi';

jest.mock('../../../services/v2/formsApi');

const circular = {
  id: 'c1', reference: 'QHS-CIR-26-000001', status: 'closed', closedAt: '2026-12-20T00:00:00Z', createdAt: '2026-12-19T00:00:00Z',
  template: { title: 'Safety circular', code: 'CIR', category: 'Safety' }, templateVersion: { number: 1 }, createdBy: { name: 'Anna Lee' },
  fields: [{ key: 'title', label: 'Subject', type: 'text' }], values: { title: 'Test gas meters' }, history: [], raisedRecords: [],
  receipts: [{ vesselId: 'v1', vesselName: 'MV One', acknowledgedAt: null }], canEdit: false, canReview: false,
};

test('the Master reads a circular and signs it, without the tools of the office', async () => {
  getFormRecord.mockResolvedValueOnce({ ...circular, shipCopy: true, canAcknowledge: true });
  getFormRecord.mockResolvedValue({ ...circular, shipCopy: true, receipts: [{ ...circular.receipts[0], acknowledgedAt: '2026-12-21T00:00:00Z', acknowledgedBy: 'Ben Roy' }] });
  signCircular.mockResolvedValue({});
  render(<RecordView recordId="c1" onClose={jest.fn()} />);
  const sign = await screen.findByRole('button', { name: 'Sign as read on board' });
  expect(screen.getByText('MV One: not signed yet')).toBeInTheDocument();
  expect(screen.queryByText('History')).not.toBeInTheDocument();
  expect(screen.queryByRole('button', { name: 'Forward' })).not.toBeInTheDocument();
  fireEvent.click(sign);
  expect(await screen.findByText(/signed by Ben Roy/)).toBeInTheDocument();
  expect(signCircular).toHaveBeenCalledWith('c1');
  expect(screen.queryByRole('button', { name: 'Sign as read on board' })).not.toBeInTheDocument();
});

test('the office sees on how many ships it was read', async () => {
  getFormRecord.mockResolvedValue({ ...circular, receipts: [...circular.receipts, { vesselId: 'v2', vesselName: 'MV Two', acknowledgedAt: '2026-12-21T00:00:00Z', acknowledgedBy: 'Ben Roy' }] });
  render(<RecordView recordId="c1" onClose={jest.fn()} />);
  expect(await screen.findByText('Read on 1 of 2 ships')).toBeInTheDocument();
  expect(screen.getByText('History')).toBeInTheDocument();
});
