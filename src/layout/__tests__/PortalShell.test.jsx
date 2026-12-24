import React from 'react';
import '@testing-library/jest-dom';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { definePortal } from '../PortalShell';

jest.mock('../../contexts/AuthContext', () => ({
  useAuth: () => ({ user: { staffName: 'Asha Rao', staffDesignation: 'Crewing Officer' }, logout: jest.fn() }),
}));
jest.mock('../../utils/portalConfigHelper', () => ({
  isSectionPermitted: (portalId, id) => id !== 'hidden',
}));
jest.mock('../../components/shared/PortalGlobalSearch', () => () => null);
jest.mock('../../components/notifications/NotificationQuickPanel', () => () => null);
jest.mock('../../components/notifications/EscalationNotificationsScreen', () => ({ useNotificationUnread: () => 2 }));
jest.mock('../../components/PortalSidebarLogo', () => ({ portalTitle }) => <div>{portalTitle}</div>);
jest.mock('../../components/PortalLogoutButton', () => ({ onClick }) => (
  <button type="button" onClick={onClick}>Logout</button>
));

const Home = ({ goTo }) => <button type="button" onClick={() => goTo('second')}>home screen</button>;
const Second = () => <div>second screen</div>;
const Broken = () => {
  throw new Error('boom');
};

const TestPortal = definePortal({
  portalId: 'test',
  title: 'Test Portal',
  basePath: '/client/test',
  defaultScreen: 'home',
  nav: [{ category: 'Main', items: [
    { id: 'home', label: 'Home', icon: 'x' },
    { id: 'second', label: 'Second', icon: 'x' },
    { id: 'broken', label: 'Broken', icon: 'x' },
    { id: 'hidden', label: 'Hidden', icon: 'x' },
  ] }],
  screens: { home: Home, second: Second, broken: Broken, hidden: Second },
});

const renderAt = (path) => render(
  <MemoryRouter initialEntries={[path]}>
    <Routes>
      <Route path="/client/test/*" element={<TestPortal />} />
    </Routes>
  </MemoryRouter>
);

test('renders the screen for the URL and navigates between screens', () => {
  renderAt('/client/test/home');
  expect(screen.getByText('home screen')).toBeInTheDocument();
  fireEvent.click(screen.getByText('home screen'));
  expect(screen.getByText('second screen')).toBeInTheDocument();
});

test('hides screens the portal config does not permit', () => {
  renderAt('/client/test/home');
  expect(screen.queryByTitle('Hidden')).not.toBeInTheDocument();
  expect(screen.getByTitle('Second')).toBeInTheDocument();
});

test('a crashing screen shows the error message, not a blank page, and the sidebar survives', () => {
  jest.spyOn(console, 'error').mockImplementation(() => {});
  renderAt('/client/test/broken');
  expect(screen.getByRole('alert')).toHaveTextContent('Something went wrong');
  fireEvent.click(screen.getByTitle('Home'));
  expect(screen.getByText('home screen')).toBeInTheDocument();
  console.error.mockRestore();
});

test('badges, top bar buttons and shared data reach the shell', () => {
  const Count = React.createContext(0);
  const Portal = definePortal({
    portalId: 'test',
    title: 'Test Portal',
    basePath: '/client/test',
    defaultScreen: 'home',
    nav: [{ category: 'Main', items: [{ id: 'home', label: 'Home', icon: 'x' }, { id: 'second', label: 'Second', icon: 'x' }] }],
    screens: { home: Home, second: Second },
    Provider: ({ children }) => <Count.Provider value={3}>{children}</Count.Provider>,
    useNavBadges: () => ({ home: React.useContext(Count), second: 0 }),
    topbarActions: ({ goTo }) => <button type="button" onClick={() => goTo('second')}>shortcut</button>,
  });
  render(
    <MemoryRouter initialEntries={['/client/test/home']}>
      <Routes>
        <Route path="/client/test/*" element={<Portal />} />
      </Routes>
    </MemoryRouter>
  );
  expect(screen.getByTitle('Home')).toHaveTextContent('Home3');
  expect(screen.getByTitle('Second')).toHaveTextContent(/^Second$/); // nothing waiting: no "0"
  fireEvent.click(screen.getByText('shortcut'));
  expect(screen.getByText('second screen')).toBeInTheDocument();
});

test('account overrides the shown name and the logout action; showNotifications=false hides the bell', async () => {
  const onLogout = jest.fn();
  const OwnLoginPortal = definePortal({
    portalId: 'own',
    title: 'Own Login Portal',
    basePath: '/own',
    defaultScreen: 'home',
    nav: [{ category: 'Main', items: [{ id: 'home', label: 'Home', icon: 'x' }] }],
    screens: { home: Home },
    account: { displayName: 'Priya Nair', roleLabel: 'Client administrator', onLogout },
    showNotifications: false,
  });
  render(
    <MemoryRouter initialEntries={['/own/home']}>
      <Routes>
        <Route path="/own/*" element={<OwnLoginPortal />} />
      </Routes>
    </MemoryRouter>
  );
  expect(screen.getByText('Priya Nair')).toBeInTheDocument();
  expect(screen.getByText('Client administrator')).toBeInTheDocument();
  expect(screen.queryByTitle('Notifications')).not.toBeInTheDocument();
  fireEvent.click(screen.getByText('Logout'));
  expect(onLogout).toHaveBeenCalledTimes(1);
});

test('without account the shell keeps today\'s behaviour: user from AuthContext and the bell', () => {
  renderAt('/client/test/home');
  expect(screen.getByText('Asha Rao')).toBeInTheDocument();
  expect(screen.getByTitle('Notifications')).toBeInTheDocument();
});
