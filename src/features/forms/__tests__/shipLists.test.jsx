import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import FormRecordsScreen from '../FormRecordsScreen';
import { FORM_DIALOGS } from '../formDialogs';
import { answersOfLast, localToday } from '../postedLists';
import { certificateMatches, expiryText, stockText, surveyText } from '../shipLists';
import { shipRecords } from '../../../pages/vessel/crewPortals/shared/shipRecords';
import { clearSession, setSession } from '../../../services/v2/apiV2Client';
import { listFormRecords, listFormTemplates, listShipCertificates } from '../../../services/v2/formsApi';

jest.mock('../../../services/v2/formsApi');

const TODAY = '2026-12-25';
const count = (key, id, validFrom, items) => ({
  id, reference: `TST-${id}`, status: 'closed', closedAt: `${validFrom}T08:00:00Z`, createdBy: { name: 'Ben Roy' }, vessel: { id: 'v1', name: 'MV Test' },
  template: { starterKey: key, title: key }, values: { validFrom, items, remarks: 'Two tins lost' },
});

beforeEach(() => {
  jest.resetAllMocks();
  listFormTemplates.mockResolvedValue({ items: [] });
  setSession('token', { id: 'u1', fullName: 'Asha Rao' });
});
afterEach(clearSession);

test('certificates and stores are described in words', () => {
  expect(expiryText('2026-12-13', TODAY)).toBe('2026-12-13, expired 12 days ago');
  expect(expiryText('2026-12-26', TODAY)).toBe('2026-12-26, 1 day left');
  expect(expiryText('2028-01-01', TODAY)).toBe('2028-01-01');
  expect(expiryText(null, TODAY)).toBe('No expiry date');
  expect(surveyText({ surveyFrom: '2026-10-01', surveyUntil: '2027-01-10' }, TODAY)).toBe('Open until 2027-01-10');
  expect(surveyText({ surveyFrom: '2026-06-01', surveyUntil: '2026-12-01' }, TODAY)).toBe('Overdue: closed 2026-12-01');
  expect(certificateMatches({ expiresOn: '2027-03-01' }, 'expiry', TODAY)).toBe(true);
  expect(certificateMatches({ expiresOn: null }, 'expiry', TODAY)).toBe(false);
  expect(stockText({ onBoard: 1, minimum: 2, bestBefore: '2026-12-01' }, TODAY)).toBe('Below minimum. Date passed');
  expect(stockText({ onBoard: 0 }, TODAY)).toBe('In order');
});

test('the stores page shows the newest count of each store, and filters what is short', async () => {
  const counts = {
    'stock-deck': [count('stock-deck', 'OLD', '2026-01-01', [{ item: 'Old rope', onBoard: 1, unit: 'pcs' }]), count('stock-deck', 'NEW', '2026-12-01', [{ item: 'Paint', onBoard: 5, unit: 'l', minimum: 20 }, { item: 'Brush', onBoard: 9, unit: 'pcs' }])],
  };
  listFormRecords.mockImplementation(async ({ starterKeys }) => ({ items: counts[starterKeys] || [], total: 0 }));
  render(<FormRecordsScreen {...shipRecords('chief-officer', 's-stores')} />);
  expect(await screen.findByText('Paint')).toBeInTheDocument();
  expect(screen.queryByText('Old rope')).not.toBeInTheDocument();
  expect(screen.getByText(/Deck stores: counted on 2026-12-01 by Ben Roy/)).toBeInTheDocument();
  expect(screen.getByText('Provisions: no accepted count yet')).toBeInTheDocument();
  fireEvent.change(screen.getByLabelText('Search items'), { target: { value: 'bru' } });
  expect(screen.queryByText('Paint')).not.toBeInTheDocument();
  expect(screen.getByText('Brush')).toBeInTheDocument();
  expect((await answersOfLast('stock-deck', 'v1')).answers).toEqual({ items: counts['stock-deck'][1].values.items });
});

test('the certificates page says which are not checked, and never shows a failed list as empty', async () => {
  listFormRecords.mockResolvedValue({ items: [], total: 0 });
  const cert = { id: 'c1', vessel: { id: 'v1', name: 'MV Test' }, certificate: 'Cargo gear certificate', item: 'Crane 1', kind: 'Full term', number: 'CG-1', issuedBy: 'Class', expiresOn: localToday(), checked: false, waitingOn: 'Master' };
  listShipCertificates.mockResolvedValue({ items: [cert] });
  const { unmount } = render(<FormRecordsScreen {...shipRecords('master', 's-shipcerts')} />);
  expect(await screen.findByText('Cargo gear certificate, Crane 1')).toBeInTheDocument();
  expect(screen.getByText(/last day today/)).toBeInTheDocument();
  expect(screen.getByText('Waiting: Master')).toBeInTheDocument();
  unmount();
  listShipCertificates.mockRejectedValue(new Error('offline'));
  render(<FormRecordsScreen {...shipRecords('master', 's-shipcerts')} />);
  expect(await screen.findByRole('alert')).toHaveTextContent('Cannot reach the server');
  expect(screen.queryByText(/No certificates recorded/)).not.toBeInTheDocument();
});

test('every store and every screen of this kind names real forms', () => {
  ['s-stores', 's-engstores', 's-spareparts', 's-inventory', 's-medlocker', 's-psc', 's-sire', 's-shipcerts', 's-navequip', 's-bridgeequip', 's-charts', 's-nautpubs', 's-weather', 's-medequip', 's-comms', 's-auxsys', 's-workshop', 's-calibration',
    's-readings', 's-maineng', 's-elecoverview', 's-mainswitch', 's-emergswitch', 's-powermgmt', 's-shorepower', 's-ups', 's-lighting', 's-motors', 's-automation', 's-itnetwork', 's-dailyreport'].forEach((id) => {
    const { forms, posted = [], stock = [], equipment = [] } = shipRecords('eto', id);
    [...forms, ...posted].forEach((name) => expect(FORM_DIALOGS).toHaveProperty(name));
    [...stock, ...equipment].forEach((name) => expect(FORM_DIALOGS[name].listed).toBeTruthy());
  });
});

test('the radio page shows what is not in order and what expires, from the last check', async () => {
  const items = [{ equipment: 'EPIRB', state: 'In order', validUntil: localToday() }, { equipment: 'VHF 2', state: 'Out of order', finding: 'No sound, spare ordered' }];
  listFormRecords.mockImplementation(async ({ starterKeys }) => ({ items: starterKeys === 'equipment-radio' ? [count('equipment-radio', 'E1', '2026-12-01', items)] : [], total: 0 }));
  render(<FormRecordsScreen {...shipRecords('eto', 's-comms')} />);
  expect(await screen.findByText('EPIRB')).toBeInTheDocument();
  expect(screen.getByText(/last day today/)).toBeInTheDocument();
  expect(screen.getByText(/Radio: checked on 2026-12-01 by Ben Roy/)).toBeInTheDocument();
  fireEvent.change(screen.getByLabelText('Show'), { target: { value: 'defect' } });
  expect(screen.queryByText('EPIRB')).not.toBeInTheDocument();
  expect(screen.getByText('No sound, spare ordered')).toBeInTheDocument();
});

test('a new chart correction asks again if the charts are complete', async () => {
  const last = { ...count('chart-status', 'C1', '2026-12-01'), values: { validFrom: '2026-12-01', noticeWeek: '2026/48', everyEcdis: true, voyageCovered: true, permitUntil: '2027-06-01' } };
  listFormRecords.mockResolvedValue({ items: [last] });
  expect((await answersOfLast('chart-status', 'v1')).answers).toEqual({ permitUntil: '2027-06-01' });
});

test('new readings keep the limits of the last ones, but never their values', async () => {
  const line = { equipment: 'Main engine', reading: 'Oil pressure', value: 3.1, unit: 'bar', lowest: 2.5, remarks: 'Filter changed over' };
  const last = { ...count('engine-readings', 'R1', '2026-12-01'), values: { validFrom: '2026-12-01', time: '08:00', mode: 'Running', items: [line] } };
  listFormRecords.mockResolvedValue({ items: [last] });
  expect((await answersOfLast('engine-readings', 'v1')).answers).toEqual({ items: [{ equipment: 'Main engine', reading: 'Oil pressure', unit: 'bar', lowest: 2.5 }] });
});

test('cabins show which are free, and crew documents the first to expire on top', async () => {
  const cabins = { ...count('cabin-list', 'C1', '2026-12-01'), values: { validFrom: '2026-12-01', cabins: [{ cabin: '301', name: 'Asha Rao', rank: 'Master', state: 'In order' }, { cabin: '302', state: 'In order' }, { cabin: '303', state: 'Out of use' }] } };
  const documents = { ...count('crew-documents', 'D1', '2026-12-01'), values: { validFrom: '2026-12-01', documents: [{ name: 'Asha Rao', document: 'Passport', expiresOn: '9000-01-01' }, { name: 'Ben Roy', document: 'Visa', expiresOn: '2020-01-01', remarks: 'Agent asked' }] } };
  listFormRecords.mockImplementation(async ({ starterKeys }) => ({ items: { 'cabin-list': [cabins], 'crew-documents': [documents] }[starterKeys] || [], total: 0 }));
  const { unmount } = render(<FormRecordsScreen {...shipRecords('master', 's-cabins')} />);
  expect(await screen.findByText('301')).toBeInTheDocument();
  fireEvent.change(screen.getByLabelText('Show'), { target: { value: 'free' } });
  expect(screen.getByText('302')).toBeInTheDocument();
  ['301', '303'].forEach((cabin) => expect(screen.queryByText(cabin)).not.toBeInTheDocument());
  unmount();
  render(<FormRecordsScreen {...shipRecords('master', 's-crewdocs')} />);
  const first = await screen.findByText('Visa');
  expect(first.compareDocumentPosition(screen.getByText('Passport')) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
});
