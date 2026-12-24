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
import screens from './screens';
import { withWorkspaceState } from './withWorkspaceState';
import { useNavBadges } from './useNavBadges';
import RiskTopbarActions from './RiskTopbarActions';

/** `extraScreens` holds the screens a portal does not share, such as its dashboard. */
export function createRiskPortal({ portalId, role, nav, extraScreens, basePath, api, isSample = false }) {
  const all = { ...screens, ...extraScreens };
  const ids = nav.flatMap((section) => section.items.map((item) => item.id));
  const title = `${roleLabel(role)} Portal`;

  const WorkspaceProvider = ({ children }) => (
    <RiskWorkspaceProvider api={api} isSample={isSample}>{children}</RiskWorkspaceProvider>
  );

  return definePortal({
    portalId,
    title,
    basePath: basePath || `/client/${portalId}`,
    defaultScreen: 'dashboard',
    nav,
    screens: Object.fromEntries(ids.map((id) => [id, withWorkspaceState(all[id])])),
    profile: { loginRole: portalId, chips: ['Risk & Compliance', roleLabel(role)], stats: [] },
    Provider: WorkspaceProvider,
    useNavBadges,
    topbarActions: ({ goTo }) => <RiskTopbarActions goTo={goTo} />,
  });
}
