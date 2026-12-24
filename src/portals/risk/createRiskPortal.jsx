/**
 * Builds a Risk & Compliance portal from its nav list.
 *
 * WHY: the three positions work on the same records with the same screens. What
 * differs is which screens they see and what is waiting on them, so a portal
 * here is only a nav list and a first screen. Everything else (data, windows,
 * badges, loading and error handling) is set up once in this file.
 */
import React from 'react';
import { definePortal } from '../../layout/PortalShell';
import { RiskWorkspaceProvider } from '../../components/risk/RiskWorkspace';
import { roleLabel } from '../../components/risk/roles';
import screens, { SCREEN_NEEDS } from './screens';
import { withWorkspaceState } from './withWorkspaceState';
import { useNavBadges } from './useNavBadges';
import RiskTopbarActions from './RiskTopbarActions';

/**
 * `extraScreens` holds the screens a portal does not share, such as its dashboard.
 * `account` is who is signed in to the new backend; the sample preview has none.
 */
export function createRiskPortal({ portalId, role, nav, extraScreens, basePath, account, api, isSample = false }) {
  const all = { ...screens, ...extraScreens };
  const items = nav.flatMap((section) => section.items);
  const title = `${roleLabel(role)} Portal`;

  const WorkspaceProvider = ({ children }) => (
    <RiskWorkspaceProvider api={api} isSample={isSample}>{children}</RiskWorkspaceProvider>
  );

  return definePortal({
    portalId,
    title,
    basePath,
    account,
    showNotifications: false, // the bell reads the old backend, where these people have no account
    defaultScreen: 'dashboard',
    nav,
    screens: Object.fromEntries(
      items.map(({ id, label }) => [id, withWorkspaceState(all[id], { title: label, needs: SCREEN_NEEDS[id] })])
    ),
    Provider: WorkspaceProvider,
    useNavBadges,
    topbarActions: ({ goTo }) => <RiskTopbarActions goTo={goTo} />,
  });
}
