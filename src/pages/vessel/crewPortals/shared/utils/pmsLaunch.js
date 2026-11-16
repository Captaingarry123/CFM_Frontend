import { createPmsAuthHandoff } from '../../../../../utils/authStorage';
import { isSectionPermitted } from '../../../../../utils/portalConfigHelper';
import toast from 'react-hot-toast';

/** Set to `true` when TechDex PMS launch should be available from crew portals. */
export const PMS_LAUNCH_ENABLED = true;

/** TechDex PMS React workspace opened after crew re-verifies Contract ID. */
export const PMS_LAUNCH_PATH = '/vessel/techdex-pms';

export function openPmsApplication(portalSession) {
  if (!isSectionPermitted('vessel', 'techdex-pms')) {
    toast.error('TechDex PMS module has been disabled or removed by Super Administrator.');
    return;
  }

  if (portalSession) {
    try {
      const serialized = JSON.stringify(portalSession);
      sessionStorage.setItem('crewPortalSession', serialized);
      localStorage.setItem('crewPortalSession', serialized);
    } catch {
      /* ignore quota errors */
    }
  }

  const nonce = createPmsAuthHandoff(portalSession);
  const url = new URL(PMS_LAUNCH_PATH, window.location.origin);
  if (nonce) url.searchParams.set('pmsHandoff', nonce);
  window.open(url.toString(), '_blank', 'noopener,noreferrer');
}

const norm = (value) => String(value || '').trim().toLowerCase();

export function isPmsLaunchTrigger(target) {
  if (!target?.closest) return null;

  const explicit = target.closest('[data-action="launchPms"]');
  if (explicit) return explicit;

  const candidate = target.closest(
    '.pms-launch-btn, .pms-launch button, .launch-btn, a.tbtn-p, button.tbtn-p'
  );
  if (!candidate) return null;

  const text = (candidate.textContent || '').toLowerCase();
  const isLaunch =
    text.includes('launch') &&
    (text.includes('pms') || text.includes('techdex'));

  if (isLaunch) return candidate;

  if (PMS_LAUNCH_ENABLED && text.includes('open techdex')) return candidate;

  return null;
}

export function contractIdsMatch(a, b) {
  return norm(a) === norm(b);
}
