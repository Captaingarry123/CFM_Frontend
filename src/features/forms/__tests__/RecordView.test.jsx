import React from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import RecordView from '../RecordView';
import { onOpenForm } from '../formDialogs';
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

test('an officer of the watch signs the orders, and everybody sees who did not', async () => {
  getFormRecord.mockResolvedValue({
    id: 'n1', reference: 'TST-MA-NOR-26-0001', status: 'closed', createdBy: { name: 'Asha Rao' }, createdAt: '2026-12-25T18:00:00Z', closedAt: '2026-12-25T18:00:00Z',
    template: { title: 'Night orders', category: 'Voyage', code: 'NOR' }, templateVersion: { number: 1 }, fields: [], values: {}, history: [], receipts: [], canAcknowledge: true,
    signatures: [{ userId: 'a', name: 'Ben Lee', roleName: 'Second Officer', at: '2026-12-25T19:00:00Z' }, { userId: 'b', name: 'Cho Kim', roleName: 'Third Officer', at: null }],
  });
  signCircular.mockResolvedValue({});
  render(<RecordView recordId="n1" onClose={jest.fn()} />);
  expect(await screen.findByText('Read by 1 of 2 officers of the watch')).toBeInTheDocument();
  expect(screen.getByText('Cho Kim, Third Officer: not signed yet')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'I have read these orders' }));
  await waitFor(() => expect(signCircular).toHaveBeenCalledWith('n1'));
});

test('a certificate that ends can be renewed from its record', async () => {
  const opened = jest.fn();
  const stop = onOpenForm(opened);
  getFormRecord.mockResolvedValue({ ...circular, id: 's1', template: { title: 'Ship certificate', code: 'SCT', starterKey: 'ship-certificate' }, receipts: [] });
  render(<RecordView recordId="s1" onClose={jest.fn()} />);
  fireEvent.click(await screen.findByRole('button', { name: 'Renew or endorse' }));
  expect(opened).toHaveBeenCalledWith('shipCertificate');
  stop();
});
