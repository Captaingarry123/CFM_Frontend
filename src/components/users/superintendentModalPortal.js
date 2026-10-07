import { createPortal } from 'react-dom';

export const FD_PORTAL_MODAL_ROOT_ID = 'fd-portal-modal-root';

export function getSuperintendentModalRoot() {
  if (typeof document === 'undefined') return null;
  return document.getElementById(FD_PORTAL_MODAL_ROOT_ID) || document.body;
}

/** Renders superintendent modals outside `.screen` so fixed overlay centers on viewport. */
export default function SuperintendentModalPortal({ children }) {
  const root = getSuperintendentModalRoot();
  if (!root || !children) return null;
  return createPortal(children, root);
}
