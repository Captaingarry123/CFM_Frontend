/**
 * Builds the portal of one position from its nav list and its department.
 *
 * WHY: the positions of a department work on the same records with the same
 * screens. What differs is which screens they see and what is waiting on them, so
 * a portal here is only a nav list and a first screen. Everything else (data,
 * windows, badges, loading and error handling) is set up once in this file.
 */
import React from 'react';
import { definePortal } from '../../layout/PortalShell';
import { RiskWorkspaceProvider } from '../../components/risk/RiskWorkspace';
import { roleLabel } from '../../components/risk/roles';
import { withWorkspaceState } from './withWorkspaceState';
import WorkspaceTopbarActions from './WorkspaceTopbarActions';

/**
 * `definition` is one position: { portalId, role, nav, extraScreens }. `extraScreens`
 * holds the screens it does not share, such as its dashboard.
 * `shared` is the same for the whole department: { department, api, screens, screenNeeds, screenFallbacks, useNavBadges },
 * and optionally `topbarActions` when its shortcuts differ from those of the offices.
 * `account` is who is signed in to the new backend; the sample preview has none.
 */
export function createDepartmentPortal(definition, shared, { basePath, account, api = shared.api, isSample = false }) {
  const { portalId, role, nav, extraScreens } = definition;
  const { department, screens, screenNeeds = {}, screenFallbacks = {}, useNavBadges, topbarActions } = shared;
  const all = { ...screens, ...extraScreens };
  const items = nav.flatMap((section) => section.items);
  const title = definition.title || `${roleLabel(role)} Portal`;

  const WorkspaceProvider = ({ children }) => (
    <RiskWorkspaceProvider department={department} api={api} isSample={isSample}>{children}</RiskWorkspaceProvider>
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
      items.map(({ id, label }) => [id, withWorkspaceState(all[id], { title: label, needs: screenNeeds[id], Fallback: screenFallbacks[id] })])
    ),
    Provider: WorkspaceProvider,
    useNavBadges,
    topbarActions: topbarActions || (({ goTo }) => <WorkspaceTopbarActions goTo={goTo} />),
  });
}
