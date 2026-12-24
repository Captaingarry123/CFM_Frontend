/** The nine portals with sample data: every screen draws, every form opens, and buttons follow the position. */
import React from 'react';
import '@testing-library/jest-dom';
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { createSampleApi } from '../../../services/finance/sampleApi';
import { CREATE_TILES } from '../../../components/finance/roles';
import { createFinancePortal } from '../createFinancePortal';
import definitions from '../definitions';

jest.mock('../../../contexts/AuthContext', () => ({ useAuth: () => ({ user: { staffName: 'Asha Rao' }, logout: jest.fn() }) }));
jest.mock('../../../utils/portalConfigHelper', () => ({ isSectionPermitted: () => true }));
jest.mock('../../../components/shared/PortalGlobalSearch', () => () => null);
jest.mock('../../../components/notifications/NotificationQuickPanel', () => () => null);
jest.mock('../../../components/notifications/EscalationNotificationsScreen', () => ({ useNotificationUnread: () => 0 }));
jest.mock('../../../components/PortalSidebarLogo', () => () => null);
jest.mock('../../../components/PortalLogoutButton', () => () => null);

const definitionOf = (role) => definitions.find((definition) => definition.role === role);
const screensOf = (definition) => definition.nav.flatMap((section) => section.items.map((item) => item.id));
const main = () => screen.getByRole('main');

async function open(role, screenId, api = createSampleApi()(role)) {
  const definition = definitionOf(role);
  const Portal = createFinancePortal({ ...definition, api, isSample: true });
  render(
    <MemoryRouter initialEntries={[`/client/${definition.portalId}/${screenId}`]}>
      <Routes>
        <Route path={`/client/${definition.portalId}/*`} element={<Portal />} />
      </Routes>
    </MemoryRouter>
  );
  await screen.findByText(/Sample data, not live/);
  await waitFor(() => expect(screen.queryByText('Loading…')).not.toBeInTheDocument());
}

let errors;
beforeEach(() => {
  errors = jest.spyOn(console, 'error').mockImplementation(() => {});
});
afterEach(() => errors.mockRestore());

const printedErrors = () =>
  // The installed testing library itself prints one deprecation warning about act().
  errors.mock.calls.map(([message]) => String(message)).filter((message) => !message.includes('ReactDOMTestUtils.act'));

describe.each(definitions.map((definition) => [definition.portalId, definition]))('%s', (_, definition) => {
  test.each(screensOf(definition))('%s draws, and its first View button opens a window', async (screenId) => {
    await open(definition.role, screenId);
    expect(screen.queryByText('Something went wrong')).not.toBeInTheDocument();
    const views = within(main()).queryAllByRole('button', { name: /^View/ }).slice(0, 1);
    views.forEach((view) => fireEvent.click(view));
    expect(screen.queryAllByRole('dialog')).toHaveLength(views.length); // some lists are empty
    expect(printedErrors()).toEqual([]);
  });

  test('every tile on the Create screen opens its form', async () => {
    await open(definition.role, 'create');
    CREATE_TILES[definition.role].forEach((tile) => {
      fireEvent.click(within(main()).getByRole('button', { name: new RegExp(`^${tile.label}`) }));
      fireEvent.click(within(screen.getByRole('dialog')).getByRole('button', { name: 'Cancel' }));
    });
    expect(printedErrors()).toEqual([]);
  });

  test('every step waiting on this position opens its form', async () => {
    await open(definition.role, 'inbox');
    within(main()).queryAllByRole('button', { name: 'Act' }).forEach((button) => {
      fireEvent.click(button);
      const dialog = screen.getByRole('dialog');
      expect(within(dialog).getByLabelText(/^Notes/)).toBeInTheDocument();
      fireEvent.click(within(dialog).getByRole('button', { name: 'Cancel' }));
    });
    expect(printedErrors()).toEqual([]);
  });
});

test('a step needs every check ticked, unless it is returned', async () => {
  await open('AP', 'payments');
  fireEvent.click(screen.getByRole('button', { name: 'Act' }));
  const dialog = screen.getByRole('dialog');
  const ticks = within(dialog).getAllByRole('checkbox');
  fireEvent.click(ticks[0]);
  fireEvent.click(within(dialog).getByRole('button', { name: 'Send to Treasury' }));
  expect(within(dialog).getByText('All checks are required')).toBeInTheDocument();

  fireEvent.click(within(dialog).getByRole('button', { name: 'Return to Invoice Controller' }));
  expect(within(dialog).queryByText('All checks are required')).not.toBeInTheDocument();
  expect(within(dialog).getByText(/A reason is required/)).toBeInTheDocument();
});

test('a cash call adds up while it is typed', async () => {
  await open('VAC', 'cash-calls');
  fireEvent.click(screen.getByRole('button', { name: 'Prepare cash call' }));
  const dialog = screen.getByRole('dialog');
  fireEvent.change(within(dialog).getByLabelText(/^Crew wages/), { target: { value: '90000' } });
  fireEvent.change(within(dialog).getByLabelText(/^Insurance/), { target: { value: '500' } });
  expect(within(dialog).getByText('$105,000')).toBeInTheDocument(); // with the management fee of 14,500
});

test('a transfer says who has to approve it, by the limit of the company', async () => {
  const limits = { gifts: { limit: 100, reviewer: 'CMP', approver: 'RISK', approverForOwn: 'MD' }, amounts: [{ id: 'fund-transfer', what: 'Fund transfer', limit: 1000, within: 'FC', above: 'FD' }] };
  await open('TRS', 'fund-transfers', createSampleApi(limits)('TRS'));
  fireEvent.click(screen.getByRole('button', { name: 'Request transfer' }));
  const dialog = screen.getByRole('dialog');
  fireEvent.change(within(dialog).getByLabelText(/^Amount/), { target: { value: '1000' } });
  expect(within(dialog).getByText('Financial Controller')).toBeInTheDocument();
  fireEvent.change(within(dialog).getByLabelText(/^Amount/), { target: { value: '1001' } });
  expect(within(dialog).getByText('Financial Controller + Finance Director')).toBeInTheDocument();
});

test('only the position that starts a workflow has the button for it', async () => {
  await open('FC', 'cash-calls');
  expect(screen.queryByRole('button', { name: 'Prepare cash call' })).not.toBeInTheDocument();
});
