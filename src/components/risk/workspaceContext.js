/**
 * How screens and windows reach the shared state of RiskWorkspace.jsx.
 *
 * WHY its own file: the workspace draws the windows and the windows read the
 * workspace. Without this file they would import each other, and whether that
 * works depends on which one happens to load first.
 */
import { createContext, useContext } from 'react';

export const WorkspaceContext = createContext(null);

export function useWorkspace() {
  const workspace = useContext(WorkspaceContext);
  if (!workspace) throw new Error('useWorkspace must be used inside RiskWorkspaceProvider');
  return workspace;
}
