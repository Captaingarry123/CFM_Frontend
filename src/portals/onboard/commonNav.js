/** Sidebar sections that are the same for every on-board position. Ids are URL segments and permission keys: never rename them after release. */
export const OVERVIEW = {
  category: 'Overview',
  items: [
    { id: 'dashboard', label: 'Dashboard', icon: 'fa-solid fa-gauge-high' },
    { id: 'inbox', label: 'Live Inbox', icon: 'fa-solid fa-inbox' },
  ],
};

export const HAZARDS = { id: 'hazards', label: 'Unsafe Conditions', icon: 'fa-solid fa-triangle-exclamation' };
export const INJURIES = { id: 'injuries', label: 'Injury Notices', icon: 'fa-solid fa-user-injured' };
export const QHSE = { id: 'qhse-reports', label: 'QHSE Reports', icon: 'fa-solid fa-shield-halved' };

export const PERSONAL = {
  category: 'Personal',
  items: [
    { id: 'rest-hours', label: 'Hours of Rest', icon: 'fa-solid fa-bed' },
    { id: 'certificates', label: 'My Certificates', icon: 'fa-solid fa-certificate' },
    { id: 'emergency-duties', label: 'Emergency Duties', icon: 'fa-solid fa-bell' },
    { id: 'settings', label: 'Settings', icon: 'fa-solid fa-gear' },
  ],
};
