import { useState, useEffect } from 'react';
import { api } from './api';

const STORAGE_KEY = 'dexcentral_portal_config';
let cachedConfig = null;
let lastFetchTime = 0;
const CACHE_TTL_MS = 15000; // 15 seconds

// Pre-fill from localStorage synchronously
if (typeof window !== 'undefined') {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      cachedConfig = JSON.parse(raw);
    }
  } catch (e) {
    // ignore
  }

  // Cross-tab real-time sync
  window.addEventListener('storage', (event) => {
    if (event.key === STORAGE_KEY && event.newValue) {
      try {
        cachedConfig = JSON.parse(event.newValue);
        lastFetchTime = Date.now();
        window.dispatchEvent(new CustomEvent('portal_config_updated', { detail: cachedConfig }));
      } catch (e) {}
    }
  });

  // Background fetch fresh config on load
  setTimeout(() => {
    getLivePortalConfig();
  }, 100);
}

export async function getLivePortalConfig(forceRefresh = false) {
  const now = Date.now();
  if (!forceRefresh && cachedConfig && now - lastFetchTime < CACHE_TTL_MS) {
    return cachedConfig;
  }

  try {
    const res = await api.get('/superadmin/public-config');
    if (res.data) {
      cachedConfig = res.data;
      lastFetchTime = now;
      if (typeof window !== 'undefined') {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(res.data));
        } catch (e) {}
        window.dispatchEvent(new CustomEvent('portal_config_updated', { detail: cachedConfig }));
      }
    }
  } catch (err) {
    // Graceful fallback on maintenance / offline
    if (typeof window !== 'undefined' && !window.location.pathname.startsWith('/superadmin')) {
      if (err.response?.status === 503 || err.response?.status === 502 || err.response?.status === 504) {
        window.dispatchEvent(new CustomEvent('dexcentral_maintenance_mode', {
          detail: err.response?.data || { message: 'The DexCentral platform is currently undergoing authorized maintenance and scheduled system upgrades. Normal client and portal operations are temporarily unavailable.' }
        }));
      }
    }
  }

  return cachedConfig;
}

export function isSuperAdminUser(user) {
  return Boolean(
    user &&
      (user.role === 'super_admin' ||
        user.role === 'Super Admin' ||
        user.email === 'superadmin@gmail.com')
  );
}

const SECTION_ALIASES = {
  // Merged menu items (5 Dec 2026): a role allowed the old items keeps the merged one.
  's-escalations': ['s-escalations', 's-uplinks', 's-downlinks'],
  's-grievance': ['s-grievance', 's-complaints'],
  's-training': ['s-training', 's-evaluation'],
  's-mlc': ['s-mlc', 's-flagpsc'],
  's-reports': ['s-reports', 's-vessel-perf'],
  's-travel': ['s-travel', 's-travel-approvals', 's-skynav'],
  'pms': ['techdex-pms', 'pms'],
  's-pms': ['techdex-pms', 'pms'],
  'techdex-pms': ['techdex-pms', 'pms', 's-pms'],
  'timesheet': ['timesheets', 'timesheet'],
  'timesheets': ['timesheets', 'timesheet'],
  'equipment-tree': ['equipment-tree', 'equipment-tree-view'],
  'equipment-tree-standalone': ['equipment-tree', 'equipment-tree-view'],
  'muster-list': ['muster-list', 'musterlist', 's-musterlist'],
  's-musterlist': ['muster-list', 'musterlist', 's-musterlist'],
  'watch-schedule': ['watch-schedule', 'watchschedule', 's-watchschedule'],
  's-watchschedule': ['watch-schedule', 'watchschedule', 's-watchschedule'],
  'rest-hours': ['rest-hours', 's-resthours'],
  's-resthours': ['rest-hours', 's-resthours'],
  'marpol': ['marpol', 's-marpol'],
  's-marpol': ['marpol', 's-marpol'],
  'incidents': ['incidents', 's-incidents', 'incident-reports'],
  's-incidents': ['incidents', 's-incidents', 'incident-reports'],
  'incident-reports': ['incident-reports', 'incidents', 's-incidents'],
  'work-orders': ['work-orders', 'workorders'],
  'engine-logs': ['engine-logs', 'enginelogs'],
  'ptw': ['ptw', 's-ptw'],
  's-ptw': ['ptw', 's-ptw'],
  'risk': ['risk', 's-risk'],
  's-risk': ['risk', 's-risk'],
  'voyage': ['voyage', 's-voyage'],
  's-voyage': ['voyage', 's-voyage'],
  'noon': ['noon', 's-noon'],
  's-noon': ['noon', 's-noon'],
  'shipcerts': ['shipcerts', 'ship-certs', 's-shipcerts'],
  's-shipcerts': ['shipcerts', 'ship-certs', 's-shipcerts'],
  'officiallog': ['officiallog', 'official-log', 's-officiallog'],
  's-officiallog': ['officiallog', 'official-log', 's-officiallog'],
  'stores': ['stores', 's-stores'],
  's-stores': ['stores', 's-stores'],
  'daily-crew-list': ['daily-crew-list', 'dailycrewlist', 's-crewonboard'],
  's-crewonboard': ['daily-crew-list', 'dailycrewlist', 's-crewonboard'],
  'cabins': ['cabins', 's-cabins'],
  's-cabins': ['cabins', 's-cabins'],
  'emergency': ['emergency', 's-emergency'],
  's-emergency': ['emergency', 's-emergency'],
  'medical': ['medical', 's-medical'],
  's-medical': ['medical', 's-medical'],
  'welfare': ['welfare', 's-welfare'],
  's-welfare': ['welfare', 's-welfare'],
  'shorecomm': ['shorecomm', 's-shorecomm'],
  's-shorecomm': ['shorecomm', 's-shorecomm'],
  'auditlog': ['auditlog', 's-auditlog'],
  's-auditlog': ['auditlog', 's-auditlog'],
  'settings': ['settings', 's-settings'],
  's-settings': ['settings', 's-settings'],
  'dashboard': ['dashboard', 'admin-dashboard'],
  'crew': ['crew', 'browse-crew', 'browsecrew', 'crew-management', 'crewmanagement'],
  'browse-crew': ['crew', 'browse-crew', 'browsecrew'],
  'clients': ['clients', 'client', 'client-management', 'clientmanagement'],
  'client-management': ['clients', 'client', 'client-management', 'clientmanagement'],
  'vessel-locations': ['vessel-locations', 'vessellocations', 'locations'],
  'fleet-vessel': ['fleet-vessel', 'fleet-vessels', 'fleetvessel', 'fleetvessels'],
  'assignments': ['assignments', 'crew-assignments', 'crewassignments'],
  'requests': ['requests', 'client-requests', 'clientrequests'],
  'unlock-requests': ['unlock-requests', 'unlockrequests'],
  'flight-requests': ['flight-requests', 'flightrequests', 'flight-request'],
  'admin-management': ['admin-management', 'adminmanagement'],
  'team-management': ['team-management', 'teammanagement'],
  'documents': ['documents', 'document-vault'],
  'product-preview': ['product-preview', 'productpreview'],
  'reports': ['reports', 'analytics-reports'],
  'profile': ['profile', 'admin-profile', 'dpa-profile', 'my-profile'],
  'my-profile': ['profile', 'admin-profile', 'dpa-profile', 'my-profile'],
  'ncr': ['ncr', 'ncr-capa', 's-ncr'],
  'ncr-capa': ['ncr', 'ncr-capa'],
  'psc': ['psc', 'psc-ready', 'psc-overview'],
  'psc-ready': ['psc', 'psc-ready', 'psc-overview'],
  'mgmt-review': ['mgmt-review', 'mgmtreview', 'management-review', 'master-review'],
  'master-review': ['mgmt-review', 'mgmtreview', 'management-review', 'master-review'],
  'doc-control': ['doc-control', 'doccontrol', 'document-control'],
  'near-miss': ['near-miss', 'nearmiss', 'near-miss-reviews'],
  'safety-obs': ['safety-obs', 'safetyobs', 'safety-observations'],
  'int-audit': ['int-audit', 'intaudit', 'internal-audits', 'internal-audit'],
  'ext-audit': ['ext-audit', 'extaudit', 'external-audits', 'external-audit'],
  'vessel-board': ['vessel-board', 'vesselboard', 'vessel-status-board'],
  'vessel-certs': ['vessel-certs', 'vesselcerts', 'vessel-certificates'],
  'safety-equip': ['safety-equip', 'safetyequip', 'safety-equipment'],
  'crew-comp': ['crew-comp', 'crewcomp', 'crew-competency'],
  'kpi-analytics': ['kpi-analytics', 'kpianalytics', 'kpi'],
  'grievance-mlc': ['grievance-mlc', 'grievancemlc', 'grievances', 'mlc-grievances'],
  'audit-log': ['audit-log', 'auditlog'],
  'fleet-vessels': ['fleet-vessels', 'fleetvessels', 'fleet-vessel', 'fleetvessel'],
};

const PORTAL_ALIASES = {
  'safety-superintendent': 'safety-supt',
  'safety-supt': 'safety-superintendent',
  'safety-assistant': 'safety-asst',
  'safety-asst': 'safety-assistant',
};

const norm = (id) => String(id || '').toLowerCase().replace(/^s-/, '').replace(/[^a-z0-9]/g, '');

const CORE_UTILITY_SECTIONS = new Set([
  'dashboard',
  's-dash',
  's-dashboard',
  'inbox', // new in every portal, so saved portal configs do not list it yet
  's-inbox',
  'dept-reports', // these three are new as well
  's-dept-reports',
  'spend-requests',
  's-spend-requests',
  'off-hire',
  'fleet-vessels',
  's-fleet-vessels',
  'vessels',
  'vessel-overview',
  'profile',
  's-account',
  's-profile',
  'crew-profile-detail',
  's-crew-profile-detail',
  's-profile-detail',
  's-crewprofile-detail',
]);

export function isSectionPermitted(portalId, sectionId, user) {
  if (!cachedConfig?.portals) {
    return true;
  }

  let portal = cachedConfig.portals[portalId];
  if (!portal && PORTAL_ALIASES[portalId]) {
    portal = cachedConfig.portals[PORTAL_ALIASES[portalId]];
  }
  if (!portal) {
    return true;
  }

  // If portal itself is disabled
  if (portal.isEnabled === false) {
    return false;
  }

  const sid = String(sectionId || '').toLowerCase();
  const aliasList = SECTION_ALIASES[sid] || [sid];
  const normalizedTarget = norm(sid);

  const sections = portal.sections || [];

  // Find matching section in config
  const sec = sections.find((s) => {
    const sId = String(s.sectionId || '').toLowerCase();
    if (sId === sid || aliasList.includes(sId)) {
      return true;
    }
    const normalizedCandidate = norm(sId);
    if (normalizedTarget && normalizedCandidate === normalizedTarget) {
      return true;
    }
    return false;
  });

  if (!sec) {
    if (CORE_UTILITY_SECTIONS.has(sid) || aliasList.some((a) => CORE_UTILITY_SECTIONS.has(a))) {
      return true;
    }
    if (sections.length > 0) {
      return false;
    }
    return true;
  }

  // If section is removed, hidden, or disabled -> return false
  if (sec.isRemoved === true || sec.isHidden === true || sec.isEnabled === false) {
    return false;
  }

  return true;
}

export function isPortalPermitted(portalId, user) {
  if (isSuperAdminUser(user)) {
    return true;
  }

  if (!cachedConfig?.portals) {
    return true;
  }

  let portal = cachedConfig.portals[portalId];
  if (!portal && PORTAL_ALIASES[portalId]) {
    portal = cachedConfig.portals[PORTAL_ALIASES[portalId]];
  }
  if (!portal) {
    return true;
  }

  return portal.isEnabled !== false;
}

export function isMaintenanceActive() {
  return Boolean(cachedConfig?.settings?.maintenanceMode);
}

export function getMaintenanceMessage() {
  return cachedConfig?.settings?.maintenanceMessage || 'The system is undergoing scheduled maintenance. Please check back shortly.';
}

/**
 * React hook for live global maintenance mode status
 */
export function useMaintenanceStatus(user) {
  const [maintenance, setMaintenance] = useState(() => ({
    active: isMaintenanceActive(),
    message: getMaintenanceMessage(),
  }));

  useEffect(() => {
    const handleUpdate = (e) => {
      const cfg = e?.detail || cachedConfig;
      setMaintenance({
        active: Boolean(cfg?.settings?.maintenanceMode),
        message: cfg?.settings?.maintenanceMessage || 'The system is undergoing scheduled maintenance. Please check back shortly.',
      });
    };

    const handle503 = (e) => {
      setMaintenance({
        active: true,
        message: e?.detail?.message || 'The system is undergoing scheduled maintenance. Please check back shortly.',
      });
    };

    window.addEventListener('portal_config_updated', handleUpdate);
    window.addEventListener('dexcentral_maintenance_mode', handle503);
    return () => {
      window.removeEventListener('portal_config_updated', handleUpdate);
      window.removeEventListener('dexcentral_maintenance_mode', handle503);
    };
  }, []);

  const isBlocked = !isSuperAdminUser(user) && maintenance.active;

  return {
    isMaintenanceActive: maintenance.active,
    isBlocked,
    maintenanceMessage: maintenance.message,
  };
}

/**
 * React hook to reactively check section permission in components.
 * Subscribes to live portal configuration changes.
 */
export function usePortalSectionPermission(portalId, sectionId, user) {
  const [permitted, setPermitted] = useState(() => isSectionPermitted(portalId, sectionId, user));

  useEffect(() => {
    const update = () => {
      setPermitted(isSectionPermitted(portalId, sectionId, user));
    };

    update();
    window.addEventListener('portal_config_updated', update);
    return () => {
      window.removeEventListener('portal_config_updated', update);
    };
  }, [portalId, sectionId, user]);

  return permitted;
}
