import { useEffect, useMemo, useState } from 'react';
import {
  budgetModalThemeClass,
  findPortalHost,
  f25ModalThemeClass,
  getPortalBrandInlineStyle,
  isLightPortal,
} from '../utils/portalTheme';

/**
 * Portal host + light/dark class for modals portaled outside React trees.
 * Re-reads when the portal theme toggles (e.g. DPA data-theme).
 */
export default function usePortalModalTheme(active = true) {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!active || typeof document === 'undefined') return undefined;

    const bump = () => setTick((n) => n + 1);
    const host = findPortalHost();
    const observers = [];

    if (host) {
      const obs = new MutationObserver(bump);
      obs.observe(host, { attributes: true, attributeFilter: ['data-theme', 'class'] });
      observers.push(obs);
    }

    const rootObs = new MutationObserver(bump);
    rootObs.observe(document.documentElement, {
      attributes: true,
      subtree: true,
      attributeFilter: ['data-theme', 'class'],
    });
    observers.push(rootObs);

    return () => observers.forEach((obs) => obs.disconnect());
  }, [active]);

  return useMemo(() => {
    const portalHost = typeof document !== 'undefined' ? findPortalHost() : null;
    const isLight = portalHost ? isLightPortal(portalHost) : true;
    return {
      portalHost,
      isLight,
      themeClass: isLight ? ' co-theme-light' : '',
      f25ThemeClass: f25ModalThemeClass(portalHost),
      budgetThemeClass: budgetModalThemeClass(portalHost),
      portalBrandStyle: getPortalBrandInlineStyle(portalHost),
    };
  }, [active, tick]);
}
