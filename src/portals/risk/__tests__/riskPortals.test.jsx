/** The three portals with sample data: every screen draws, every window opens, and steps are handed over. */
import React from 'react';
import '@testing-library/jest-dom';
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { createSampleApi } from '../../../services/risk/sampleApi';
import { CREATE_TILES } from '../../../components/risk/roles';
import { createRiskPortal } from '../createRiskPortal';
import riskManager from '../risk-manager/definition';
import riskAnalyst from '../risk-analyst/definition';
import complianceOfficer from '../compliance-officer/definition';

jest.mock('../../../contexts/AuthContext', () => ({ useAuth: () => ({ user: { staffName: 'Asha Rao' }, logout: jest.fn() }) }));
jest.mock('../../../utils/portalConfigHelper', () => ({ isSectionPermitted: () => true }));
jest.mock('../../../components/shared/PortalGlobalSearch', () => () => null);
jest.mock('../../../components/notifications/NotificationQuickPanel', () => () => null);
jest.mock('../../../components/notifications/EscalationNotificationsScreen', () => ({ useNotificationUnread: () => 0 }));
jest.mock('../../../components/PortalSidebarLogo', () => () => null);
jest.mock('../../../components/PortalLogoutButton', () => () => null);

const DEFINITIONS = [riskManager, riskAnalyst, complianceOfficer];

function open(definition, screenId, api = createSampleApi()(definition.role)) {
  const Portal = createRiskPortal({ ...definition, api, isSample: true });
  return render(
    <MemoryRouter initialEntries={[`/client/${definition.portalId}/${screenId}`]}>
      <Routes>
        <Route path={`/client/${definition.portalId}/*`} element={<Portal />} />
      </Routes>
    </MemoryRouter>
  );
}

const screensOf = (definition) => definition.nav.flatMap((section) => section.items.map((item) => item.id));
const main = () => document.querySelector('main') || document.body;
const loaded = () => screen.findByText(/Sample data, not live/);

let errors;
beforeEach(() => {
  errors = jest.spyOn(console, 'error').mockImplementation(() => {});
});
afterEach(() => errors.mockRestore());

describe.each(DEFINITIONS.map((definition) => [definition.portalId, definition]))('%s', (_, definition) => {
  test.each(screensOf(definition))('%s draws, and its first View button opens a window', async (screenId) => {
    open(definition, screenId);
    await loaded();
    await waitFor(() => expect(screen.queryByText('Loading…')).not.toBeInTheDocument());
    expect(screen.queryByText('Something went wrong')).not.toBeInTheDocument();
    const [view] = within(main()).queryAllByRole('button', { name: 'View' });
    if (view) {
      fireEvent.click(view);
      expect(await screen.findByRole('dialog')).toBeInTheDocument();
    }
    // The installed testing library itself prints one deprecation warning about act().
    const messages = errors.mock.calls.map(([message]) => String(message)).filter((message) => !message.includes('ReactDOMTestUtils.act'));
    expect(messages).toEqual([]);
  });
});

test.each(DEFINITIONS.filter(({ role }) => CREATE_TILES[role]).map((definition) => [definition.portalId, definition]))(
  '%s can open every form on the Create screen',
  async (_, definition) => {
    if (!screensOf(definition).includes('create')) return;
    open(definition, 'create');
    await loaded();
    CREATE_TILES[definition.role].forEach((tile) => {
      fireEvent.click(within(main()).getByRole('button', { name: new RegExp(`^${tile.label}`) }));
      fireEvent.click(within(screen.getByRole('dialog')).getByRole('button', { name: 'Cancel' }));
    });
  }
);

test('approving needs a note, returning needs a reason, and a finished step leaves the inbox', async () => {
  open(riskManager, 'inbox');
  await loaded();
  const row = () => screen.queryByRole('row', { name: /^KCH-/ });
  fireEvent.click(within(row()).getByRole('button', { name: 'Act' }));

  const dialog = screen.getByRole('dialog');
  fireEvent.click(within(dialog).getByRole('button', { name: /^Approve/ }));
  expect(within(dialog).getByText('Please complete this field')).toBeInTheDocument();
  fireEvent.click(within(dialog).getByRole('button', { name: /^Reject/ }));
  expect(within(dialog).getByText(/A reason is required/)).toBeInTheDocument();

  fireEvent.change(within(dialog).getByLabelText(/^Notes/), { target: { value: 'Agreed with the analyst' } });
  fireEvent.click(within(dialog).getByRole('button', { name: /^Approve/ }));
  await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
  expect(row()).not.toBeInTheDocument();
});

test('a failed save keeps the form open with what was typed', async () => {
  const api = createSampleApi()('RISK');
  open(riskManager, 'escalations', { ...api, submitForm: () => Promise.reject(new Error('offline')) });
  await loaded();
  fireEvent.click(screen.getByRole('button', { name: 'Raise escalation' }));
  const dialog = screen.getByRole('dialog');
  within(dialog).queryAllByRole('combobox').forEach((select) =>
    fireEvent.change(select, { target: { value: select.options[1]?.value } })
  );
  within(dialog).queryAllByRole('textbox').forEach((input) => fireEvent.change(input, { target: { value: 'Typed text' } }));
  fireEvent.click(within(dialog).getByRole('button', { name: /Escalate|Submit|Raise/ }));
  await waitFor(() => expect(within(dialog).getByRole('button', { name: /Escalate|Submit|Raise/ })).toBeEnabled());
  expect(within(dialog).getAllByDisplayValue('Typed text').length).toBeGreaterThan(0);
});

test('a failed load offers a retry that works', async () => {
  const api = createSampleApi()('RISK');
  const loadWorkspace = jest.fn().mockRejectedValueOnce(new Error('offline')).mockImplementation(api.loadWorkspace);
  open(riskManager, 'dashboard', { ...api, loadWorkspace });
  fireEvent.click(await screen.findByRole('button', { name: 'Try again' }));
  await loaded();
});
