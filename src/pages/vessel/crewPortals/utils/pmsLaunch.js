/** Set to `true` when TechDex PMS launch should be available from crew portals. */
export const PMS_LAUNCH_ENABLED = false;

/** TechDex PMS React workspace opened after crew re-verifies Contract ID. */
export const PMS_LAUNCH_PATH = '/vessel/techdex-pms';

export function openPmsApplication() {
  const url = `${window.location.origin}${PMS_LAUNCH_PATH}`;
  window.open(url, '_blank', 'noopener,noreferrer');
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
    (text.includes('pms') || text.includes('techdex') || text.includes('deckdex'));

  if (isLaunch) return candidate;

  if (PMS_LAUNCH_ENABLED && text.includes('open techdex')) return candidate;

  return null;
}

export function contractIdsMatch(a, b) {
  return norm(a) === norm(b);
}
