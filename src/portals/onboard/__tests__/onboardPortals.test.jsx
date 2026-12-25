/** The four on-board portals with sample data: every screen draws and every form on it opens. */
import React from 'react';
import '@testing-library/jest-dom';
import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { createSampleApi } from '../../../services/onboard/sampleApi';
import { ALL_CREW_RANKS } from '../../../constants/crewRanks';
import OnboardPortal from '..';
import { createOnboardPortal } from '../createOnboardPortal';
import PermitsToSign from '../PermitsToSign';
import definitions, { definitionForRank } from '../definitions';

jest.mock('../../../contexts/AuthContext', () => ({ useAuth: () => ({ user: null, logout: jest.fn() }) }));
jest.mock('../../../utils/portalConfigHelper', () => ({ isSectionPermitted: () => true }));
jest.mock('../../../components/shared/PortalGlobalSearch', () => () => null);
jest.mock('../../../components/notifications/NotificationQuickPanel', () => () => null);
jest.mock('../../../components/notifications/EscalationNotificationsScreen', () => ({ useNotificationUnread: () => 0 }));
jest.mock('../../../components/PortalSidebarLogo', () => () => null);
jest.mock('../../../components/PortalLogoutButton', () => () => null);
jest.mock('../../../pages/vessel/crewPortals/shared/usePmsLaunch', () => ({
  usePmsLaunch: () => ({ handleLaunchClick: jest.fn(), pmsLaunchOverlay: null }),
}));

const screensOf = (definition) => definition.nav.flatMap((section) => section.items.map((item) => item.id));
const main = () => screen.getByRole('main');

async function open(definition, screenId) {
  const basePath = `/dev/onboard/${definition.portalId}`;
  const Portal = createOnboardPortal({ ...definition, basePath, api: createSampleApi()(definition.role), isSample: true });
  render(
    <MemoryRouter initialEntries={[`${basePath}/${screenId}`]}>
      <Routes>
        <Route path={`${basePath}/*`} element={<Portal />} />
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

/** Buttons of the screen itself: not the top bar, nor the icons, headers and pages of a table. */
const opensWindow = (button) => {
  const label = button.textContent.trim();
  return !button.disabled && label && button.closest('section') && !button.closest('th') && !/^(Print|PDF|Excel|Prev|Next|[‹›]|\d+$)/.test(label);
};

describe.each(definitions.map((definition) => [definition.portalId, definition]))('%s', (_, definition) => {
  test.each(screensOf(definition))('%s draws, and every button on it opens a window', async (screenId) => {
    await open(definition, screenId);
    expect(screen.queryByText('Something went wrong')).not.toBeInTheDocument();
    if (screenId !== 'dashboard') {
      within(main())
        .queryAllByRole('button')
        .filter(opensWindow)
        .forEach((button) => {
          fireEvent.click(button);
          const dialogs = screen.queryAllByRole('dialog');
          expect([button.textContent, dialogs.length]).toEqual([button.textContent, 1]);
          fireEvent.click(within(dialogs[0]).getAllByRole('button', { name: /Cancel|Close/ })[0]);
        });
    }
    expect(printedErrors()).toEqual([]);
  });

  test('has the Live Inbox second, and its rank can be chosen at the crew login', () => {
    expect(definition.nav[0].items[1]).toMatchObject({ id: 'inbox', label: 'Live Inbox' });
    expect(ALL_CREW_RANKS).toContain(definition.crewRank);
    expect(definitionForRank(definition.crewRank)).toBe(definition);
  });
});

const signIn = (session, screenId = 'dashboard') => {
  const [definition] = definitions;
  render(
    <MemoryRouter initialEntries={[`/vessel/crew-portal/3/${screenId}`]}>
      <Routes>
        <Route
          path="/vessel/crew-portal/3/*"
          element={<OnboardPortal definition={definition} basePath="/vessel/crew-portal/3" session={session} onSignOut={jest.fn()} />}
        />
      </Routes>
    </MemoryRouter>
  );
};

test('the demo login shows sample data and says so', async () => {
  signIn({ demoLogin: true, crewMember: 'Asha Rao', rank: 'Safety Officer' });
  expect(await screen.findByText(/Sample data, not live/)).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /TechDex PMS/ })).toBeInTheDocument();
});

test('a real crew login never gets sample data', async () => {
  signIn({ crewMember: 'Asha Rao', rank: 'Safety Officer' });
  expect(await screen.findByText(/not connected/i)).toBeInTheDocument();
  expect(screen.queryByText(/Sample data/)).not.toBeInTheDocument();
  expect(screen.queryByRole('button', { name: /TechDex PMS/ })).not.toBeInTheDocument();
});

test('the shared Live Inbox opens for a real login, and is left out of the sample data', async () => {
  signIn({ crewMember: 'Asha Rao', rank: 'Safety Officer' }, 'inbox');
  expect(await screen.findByText(/Sign in with your new DexCentral login/)).toBeInTheDocument();
  expect(screen.getByText(/Permits, jobs and injury notices are not connected/)).toBeInTheDocument();
  cleanup();
  signIn({ demoLogin: true, crewMember: 'Asha Rao', rank: 'Safety Officer' }, 'inbox');
  expect(await screen.findByText('On-board work')).toBeInTheDocument();
  expect(screen.queryByText(/Sign in with your new DexCentral login/)).not.toBeInTheDocument();
});

test('a permit is not sent for signature on bad air', async () => {
  await open(definitionForRank('Safety Officer'), 'permits');
  fireEvent.click(within(main()).getAllByRole('button', { name: 'Safety checks' })[0]);
  const dialog = screen.getByRole('dialog');
  const type = (label, value) => fireEvent.change(within(dialog).getByLabelText(label), { target: { value } });
  type(/^O2 %/, '18');
  type(/^LEL %/, '0');
  type(/^H2S/, '0');
  type(/^CO ppm/, '0');
  type(/^Gas detector used/, 'GD-01');
  type(/^To be signed by/, 'CE');
  within(dialog).getAllByRole('checkbox').forEach((box) => fireEvent.click(box));
  fireEvent.click(within(dialog).getByRole('button', { name: 'Send for signature' }));
  expect(await within(dialog).findByText(/Oxygen 18% is outside/)).toBeInTheDocument();
});

test('the Safety Officer can ask for a permit, as in the prototype', async () => {
  await open(definitionForRank('Safety Officer'), 'permits');
  fireEvent.click(within(main()).getByRole('button', { name: 'Request permit' }));
  expect(screen.getByRole('dialog', { name: /Request Permit to Work/ })).toBeInTheDocument();
});

test.each([['CE'], ['MASTER']])('%s signs a permit with a PIN', async (role) => {
  render(<PermitsToSign session={{ demoLogin: true }} role={role} />);
  fireEvent.click(await screen.findByRole('button', { name: 'Act' }));
  const dialog = screen.getByRole('dialog');
  const press = (name) => fireEvent.click(within(dialog).getByRole('button', { name }));
  within(dialog).getAllByRole('checkbox').forEach((box) => fireEvent.click(box));
  press('Sign and issue');
  expect(within(dialog).getByText('Please complete this field')).toBeInTheDocument(); // the PIN

  const pin = within(dialog).getByLabelText(/^Sign-off PIN/);
  expect(pin).toHaveAttribute('type', 'password');
  fireEvent.change(pin, { target: { value: '1234' } });
  press('Sign and issue');
  expect(await screen.findByText('Waiting for my signature (0)')).toBeInTheDocument();
  expect(printedErrors()).toEqual([]);
});

test('a real login of the Chief Engineer gets no sample permits', async () => {
  render(<PermitsToSign session={{ crewMember: 'Asha Rao' }} role="CE" />);
  expect(await screen.findByText(/not connected/i)).toBeInTheDocument();
});

test('on the computer of the Safety Officer the signer is asked to type the PIN in person', async () => {
  await open(definitionForRank('Safety Officer'), 'permits');
  fireEvent.click(within(main()).getByRole('button', { name: 'Chief Engineer signs here' }));
  expect(within(screen.getByRole('dialog')).getByText(/Erik Haugen \(Chief Engineer\) types their own PIN here, in person/)).toBeInTheDocument();
});
