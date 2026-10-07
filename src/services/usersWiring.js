/**
 * F22 — Users, Roles & Hierarchy wiring (shared across portals)
 */
import toast from 'react-hot-toast';
import { listUsers, createUser, unwrapUsersList } from './usersApi';

const ROLE_RANK = {
  crewing_coordinator: 10,
  crewing_officer: 20,
  senior_crewing_officer: 30,
  crewing_superintendent: 40,
  crewing_manager: 50,
  dpa: 55,
  hr_director: 55,
  fleet_director: 60,
  md_director: 70,
  admin: 100,
};

const ROLE_LABELS = {
  md_director: 'MD Director',
  fleet_director: 'Fleet Director',
  hr_director: 'HR Director',
  dpa: 'DPA',
  crewing_manager: 'Crewing Manager',
  crewing_superintendent: 'Crew Superintendent',
  senior_crewing_officer: 'Senior Crewing Officer',
  crewing_officer: 'Crewing Officer',
  crewing_coordinator: 'Crewing Coordinator',
};

export const HIERARCHY_ORDER = [
  'md_director',
  'fleet_director',
  'hr_director',
  'dpa',
  'crewing_manager',
  'crewing_superintendent',
  'senior_crewing_officer',
  'crewing_officer',
  'crewing_coordinator',
];

export function getRoleHierarchyLevel(roleKey = '') {
  if (ROLE_RANK[roleKey] != null) return ROLE_RANK[roleKey];
  const idx = HIERARCHY_ORDER.indexOf(roleKey);
  return idx >= 0 ? idx + 1 : null;
}

/** Resolved numeric rank for a user row (backend level or ROLE_RANK). */
export function getUserHierarchyLevel(user = {}) {
  const roleKey = user.roleKey || user.role || '';
  if (user.hierarchyLevel != null && user.hierarchyLevel !== '') {
    return Number(user.hierarchyLevel);
  }
  return getRoleHierarchyLevel(roleKey);
}

function hierarchyRoleOrderIndex(user = {}) {
  const idx = HIERARCHY_ORDER.indexOf(user.roleKey || user.role || '');
  return idx >= 0 ? idx : 999;
}

export { ROLE_LABELS as HIERARCHY_ROLE_LABELS };

let usersCache = null;
let usersInflight = null;

export function invalidateUsersCache() {
  usersCache = null;
  usersInflight = null;
}

export async function loadUsersList(params = {}) {
  const { force = false, ...rest } = params;
  const cacheKey = JSON.stringify(rest);
  if (!force && usersCache && usersCache.key === cacheKey) {
    return usersCache.payload;
  }
  if (!force && usersInflight) return usersInflight;

  usersInflight = listUsers(rest)
    .then((res) => {
      const users = unwrapUsersList(res);
      const payload = { users, total: users.length };
      usersCache = { key: cacheKey, payload };
      return payload;
    })
    .catch((err) => {
      console.error('[users] load failed', err);
      throw err;
    })
    .finally(() => {
      usersInflight = null;
    });

  return usersInflight;
}

export async function createUserRecord(payload = {}) {
  const res = await createUser(payload);
  invalidateUsersCache();
  const record = res?.data?.data || res?.data;
  if (record) {
    toast.success('User saved successfully');
  }
  return record;
}

export function buildHierarchyLevels(users = [], actorRoleKey = '') {
  const byRole = new Map();
  users.forEach((u) => {
    const key = u.roleKey || u.role;
    if (!key) return;
    if (!byRole.has(key)) byRole.set(key, []);
    byRole.get(key).push(u);
  });

  const levels = HIERARCHY_ORDER
    .filter((roleKey) => byRole.has(roleKey))
    .map((roleKey, index) => ({
      rank: `Level ${index + 1}`,
      roleKey,
      name: ROLE_LABELS[roleKey] || roleKey,
      person: byRole.get(roleKey)[0]?.name || byRole.get(roleKey)[0]?.fullName || '—',
      users: byRole.get(roleKey),
    }));

  return {
    levels,
    actorRank: ROLE_RANK[actorRoleKey] ?? null,
  };
}

export function paintSuperintendentsTable(tbody, users = []) {
  if (!tbody) return;
  const list = Array.isArray(users) ? users : [];
  if (!list.length) {
    tbody.innerHTML = '<tr><td colspan="11" style="text-align:center;padding:16px;color:var(--text2)">No superintendents in live directory yet</td></tr>';
    return;
  }

  tbody.innerHTML = list.map((u) => {
    const id = u.userId || u.id || u._id;
    const vesselCount = Array.isArray(u.vesselIds) ? u.vesselIds.length : (u.vessels?.length || 0);
    const segment = u.vessels?.[0]?.vesselType || u.vessels?.[0]?.name?.split(' ')[0] || 'Fleet';
    const workload = vesselCount >= 15 ? 'Overloaded' : vesselCount >= 10 ? 'High' : 'Normal';
    const workloadCls = vesselCount >= 15 ? 'b-red' : vesselCount >= 10 ? 'b-gold' : 'b-green';
    return `<tr data-user-id="${id}">
      <td><strong>${u.name || u.fullName || '—'}</strong></td>
      <td>${segment}</td>
      <td>${vesselCount || '—'}</td>
      <td>—</td>
      <td>—</td>
      <td>—</td>
      <td>—</td>
      <td>—</td>
      <td><span class="b ${workloadCls}">${workload}</span></td>
      <td><span class="b b-green">${u.active ? 'Active' : 'Pending'}</span></td>
      <td><button type="button" class="tbtn" data-user-view="${id}">Details</button> <button type="button" class="tbtn blue" data-user-vessels="${id}">Vessels</button></td>
    </tr>`;
  }).join('');
}

const CONN_ROLE_MAP = [
  { selector: 'MD Director', role: 'md_director' },
  { selector: 'Fleet Director', role: 'fleet_director' },
  { selector: 'HR Director', role: 'hr_director' },
  { selector: 'DPA', role: 'dpa' },
  { selector: 'Crewing Manager', role: 'crewing_manager' },
  { selector: 'Superintendent', role: 'crewing_superintendent' },
  { selector: 'Sr Crewing', role: 'senior_crewing_officer' },
  { selector: 'Crewing Officers', role: 'crewing_officer' },
  { selector: 'Crewing Officer', role: 'crewing_officer' },
  { selector: 'Coordinator', role: 'crewing_coordinator' },
];

export function paintHierarchyConnGrid(root, users = []) {
  if (!root) return;
  const cards = root.querySelectorAll('.conn-card');
  if (!cards.length) return;

  const byRole = new Map();
  users.forEach((u) => {
    const key = u.roleKey || u.role;
    if (!key) return;
    if (!byRole.has(key)) byRole.set(key, u);
  });

  cards.forEach((card) => {
    const nameEl = card.querySelector('.cc-name');
    if (!nameEl) return;
    const label = nameEl.textContent || '';
    const match = CONN_ROLE_MAP.find((row) => label.includes(row.selector));
    if (!match) return;
    const user = byRole.get(match.role);
    if (!user) return;
    nameEl.textContent = user.name || user.fullName || label;
    const roleEl = card.querySelector('.cc-role');
    if (roleEl && user.roleLabel) {
      const parts = String(roleEl.textContent || '').split('—');
      const prefix = parts[0]?.trim() || '';
      roleEl.textContent = prefix ? `${prefix} — ${user.roleLabel}` : user.roleLabel;
    }
  });
}

export const HIERARCHY_PAGE_SIZE = 12;

function hierarchyUserId(user = {}) {
  return user.userId || user.id || user._id;
}

/** Top-down RBAC order (MD → Coordinator), then name within the same role. */
export function sortHierarchyUsers(users = []) {
  return [...users].sort((a, b) => {
    const orderA = hierarchyRoleOrderIndex(a);
    const orderB = hierarchyRoleOrderIndex(b);
    if (orderA !== orderB) return orderA - orderB;

    const levelA = getUserHierarchyLevel(a);
    const levelB = getUserHierarchyLevel(b);
    if (levelA != null && levelB != null && levelA !== levelB) return levelB - levelA;
    if (levelA == null && levelB != null) return 1;
    if (levelA != null && levelB == null) return -1;

    const nameA = String(a.name || a.fullName || '').toLowerCase();
    const nameB = String(b.name || b.fullName || '').toLowerCase();
    return nameA.localeCompare(nameB);
  });
}

function hierarchySearchHaystack(user = {}) {
  const portal = ROLE_LABELS[user.roleKey || user.role] || user.designation || '';
  const vessels = user.vesselsAssigned
    || (Array.isArray(user.vessels) ? user.vessels.map((v) => v.name || v).join(' ') : '');
  return [
    user.name,
    user.fullName,
    user.roleLabel,
    user.designation,
    user.email,
    user.roleKey,
    user.role,
    portal,
    vessels,
  ].join(' ').toLowerCase();
}

export function readHierarchyTableFilters(root) {
  if (!root) {
    return { searchQuery: '', portalRole: '', authorityRole: '' };
  }
  return {
    searchQuery: root.querySelector('#hierarchy-table-search')?.value?.trim()
      || root.dataset.hierarchySearch
      || '',
    portalRole: root.querySelector('#hierarchy-filter-portal')?.value?.trim()
      || root.dataset.hierarchyPortal
      || '',
    authorityRole: root.querySelector('#hierarchy-filter-authority')?.value?.trim()
      || root.dataset.hierarchyAuthority
      || '',
  };
}

export function filterHierarchyUsers(users = [], filters = {}) {
  const searchQuery = typeof filters === 'string'
    ? filters
    : (filters.searchQuery || '');
  const portalRole = typeof filters === 'object' ? (filters.portalRole || '') : '';
  const authorityRole = typeof filters === 'object' ? (filters.authorityRole || '') : '';

  const term = String(searchQuery || '').trim().toLowerCase();
  const tokens = term.split(/\s+/).filter(Boolean);
  let rows = users.filter((u) => u.active !== false);

  if (portalRole) {
    rows = rows.filter((u) => String(u.roleKey || u.role || '') === portalRole);
  }

  if (authorityRole) {
    rows = rows.filter((u) => String(u.roleLabel || u.designation || '') === authorityRole);
  }

  if (tokens.length) {
    rows = rows.filter((u) => {
      const haystack = hierarchySearchHaystack(u);
      return tokens.every((token) => haystack.includes(token));
    });
  }

  return sortHierarchyUsers(rows);
}

function escapeHtmlAttr(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;');
}

export function populateHierarchyAuthorityFilter(root, users = []) {
  const select = root?.querySelector('#hierarchy-filter-authority');
  if (!select) return;
  const current = select.value || root.dataset.hierarchyAuthority || '';
  const roles = new Set();
  users.filter((u) => u.active !== false).forEach((u) => {
    const role = u.roleLabel || u.designation;
    if (role) roles.add(role);
  });

  const options = ['<option value="">All Authorities</option>'];
  [...roles].sort((a, b) => a.localeCompare(b)).forEach((role) => {
    options.push(`<option value="${escapeHtmlAttr(role)}">${escapeHtmlAttr(role)}</option>`);
  });
  select.innerHTML = options.join('');
  if (current && roles.has(current)) select.value = current;
}

export function updateHierarchyPager(root, total = 0, page = 1, pageSize = HIERARCHY_PAGE_SIZE) {
  if (!root) return;
  const pager = root.querySelector('#hierarchy-pager');
  const info = root.querySelector('#hierarchy-pager-info');
  const status = root.querySelector('#hierarchy-pager-status');
  if (!pager) return;

  const totalPages = Math.max(1, Math.ceil(total / pageSize) || 1);
  const safePage = Math.min(Math.max(1, page), totalPages);
  const start = total ? (safePage - 1) * pageSize + 1 : 0;
  const end = total ? Math.min(safePage * pageSize, total) : 0;

  if (total > 0) {
    pager.removeAttribute('hidden');
  } else {
    pager.setAttribute('hidden', '');
  }

  if (info) {
    info.textContent = total
      ? `Showing ${start}-${end} of ${total}`
      : 'No connections to display';
  }
  if (status) status.textContent = `Page ${safePage} of ${totalPages}`;

  pager.querySelector('[data-hierarchy-page-first]')?.toggleAttribute('disabled', safePage <= 1);
  pager.querySelector('[data-hierarchy-page-prev]')?.toggleAttribute('disabled', safePage <= 1);
  pager.querySelector('[data-hierarchy-page-next]')?.toggleAttribute('disabled', safePage >= totalPages);
  pager.querySelector('[data-hierarchy-page-last]')?.toggleAttribute('disabled', safePage >= totalPages);

  root.dataset.hierarchyPage = String(safePage);
}

export function paintHierarchyAuthorityTable(root, users = [], options = {}) {
  if (!root) return [];
  const tbody = root.querySelector('#hierarchy-authority-tbody')
    || root.querySelector('[data-hierarchy-authority-tbody]')
    || root.querySelector('table tbody');
  if (!tbody) return [];

  if (users.length) root._hierarchyAllUsers = users;

  const pageSize = options.pageSize || HIERARCHY_PAGE_SIZE;
  const page = Math.max(1, Number(options.page || root.dataset.hierarchyPage || 1));
  const filters = {
    ...readHierarchyTableFilters(root),
    ...options,
  };

  const searchInput = root.querySelector('#hierarchy-table-search');
  const searchQuery = String(filters.searchQuery || '').trim();
  root.dataset.hierarchySearch = searchQuery;
  root.dataset.hierarchyPortal = filters.portalRole || '';
  root.dataset.hierarchyAuthority = filters.authorityRole || '';
  if (searchInput && searchInput.value !== searchQuery) searchInput.value = searchQuery;

  const portalSelect = root.querySelector('#hierarchy-filter-portal');
  const authoritySelect = root.querySelector('#hierarchy-filter-authority');
  if (portalSelect && portalSelect.value !== (filters.portalRole || '')) {
    portalSelect.value = filters.portalRole || '';
  }
  if (authoritySelect && authoritySelect.value !== (filters.authorityRole || '')) {
    authoritySelect.value = filters.authorityRole || '';
  }

  const source = root._hierarchyAllUsers || users;
  populateHierarchyAuthorityFilter(root, source);
  const rows = filterHierarchyUsers(source, filters);
  root._hierarchyUsers = rows;

  if (!rows.length) {
    const hasFilters = searchQuery || filters.portalRole || filters.authorityRole;
    const safeQuery = searchQuery.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const emptyMsg = hasFilters
      ? (searchQuery ? `No connections match "${safeQuery}"` : 'No connections match the selected filters')
      : 'No live connections yet';
    tbody.innerHTML = `<tr><td colspan="7" class="hierarchy-empty">${emptyMsg}</td></tr>`;
    updateHierarchyPager(root, 0, 1, pageSize);
    return rows;
  }

  const totalPages = Math.max(1, Math.ceil(rows.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const start = (safePage - 1) * pageSize;
  const visible = rows.slice(start, start + pageSize);

  tbody.innerHTML = visible.map((u) => {
    const id = hierarchyUserId(u);
    const portal = ROLE_LABELS[u.roleKey || u.role] || u.designation || 'Portal';
    const interactions = u.vesselsAssigned
      || (Array.isArray(u.vessels) ? u.vessels.map((v) => v.name || v).join(', ') : '')
      || u.email
      || '—';
    return `<tr data-user-id="${id}">
      <td class="hierarchy-col-name"><strong>${u.name || u.fullName || '—'}</strong></td>
      <td>${portal}</td>
      <td><span class="escalation-badge esc-lateral"><i class="fa-solid fa-circle"></i> Live</span></td>
      <td>${u.roleLabel || u.designation || '—'}</td>
      <td>Portal / Direct</td>
      <td class="hierarchy-col-interactions">${interactions}</td>
      <td class="hierarchy-actions-col"><button type="button" class="hierarchy-view-btn" data-hierarchy-row-view="${id}"><i class="fa-solid fa-eye"></i> View</button></td>
    </tr>`;
  }).join('');

  updateHierarchyPager(root, rows.length, safePage, pageSize);
  return rows;
}

function staffInitials(name = '') {
  const parts = String(name).trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] || ''}${parts[parts.length - 1][0] || ''}`.toUpperCase();
}

const STAFF_AVA_GRADIENTS = [
  'linear-gradient(135deg,#1a8fe3,#1565c0)',
  'linear-gradient(135deg,#0fc4b5,#00897b)',
  'linear-gradient(135deg,#f39c12,#e67e22)',
  'linear-gradient(135deg,#9b59b6,#8e44ad)',
  'linear-gradient(135deg,#e84545,#c0392b)',
];

export function paintStaffMonitorTable(tbody, users = []) {
  if (!tbody) return;
  const list = Array.isArray(users) ? users : [];
  if (!list.length) {
    tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;padding:16px;color:var(--text2)">No staff in live directory yet</td></tr>';
    return;
  }

  tbody.innerHTML = list.map((u, index) => {
    const name = u.name || u.fullName || '—';
    const role = u.roleLabel || u.designation || '—';
    const initials = staffInitials(name);
    const gradient = STAFF_AVA_GRADIENTS[index % STAFF_AVA_GRADIENTS.length];
    const status = u.active ? 'Online' : 'Offline';
    const statusCls = u.active ? 'b-green' : 'b-gray';
    return `<tr data-user-id="${u.userId || u.id}">
      <td>
        <div class="cm-staff-cell">
          <div class="staff-ava cm-staff-ava" style="background:${gradient};color:#fff">${initials}</div>
          <strong>${name}</strong>
        </div>
      </td>
      <td>${role}</td>
      <td><span class="b ${statusCls}">${status}</span></td>
      <td>—</td>
      <td>—</td>
      <td><span style="color:var(--text2);font-size:12px">${u.vesselsAssigned || u.email || 'Live shared record'}</span></td>
      <td><button type="button" class="tbtn" data-user-view="${u.userId || u.id}"><i class="fa-solid fa-eye"></i> View Activity</button></td>
    </tr>`;
  }).join('');
}

export function paintOrgChartNodes(root, levels = [], actorRoleKey = '') {
  if (!root) return;
  const nodes = root.querySelectorAll('.h-node');
  levels.forEach((lv, index) => {
    if (!nodes[index]) return;
    const small = nodes[index].querySelector('small');
    nodes[index].childNodes.forEach((n) => {
      if (n.nodeType === 3 && String(n.textContent || '').trim()) {
        n.textContent = ` ${lv.name} (${lv.users?.length || 1}) `;
      }
    });
    if (small) small.textContent = lv.person || '—';
  });
}

export async function refreshUsersIntoRoot(root, options = {}) {
  if (!root) return [];
  const params = { ...(options.query || {}) };
  if (options.superintendents) params.superintendents = 'true';
  if (options.roleKey) params.role = options.roleKey;

  const { users } = await loadUsersList(params);
  if (options.preset === 'superintendents' || options.superintendents) {
    const tbody = root.querySelector('#fd-superintendents-tbody') || root.querySelector('tbody');
    paintSuperintendentsTable(tbody, users.filter((u) => (u.roleKey || u.role) === 'crewing_superintendent'));
  }
  if (options.preset === 'hierarchy' || options.paintHierarchy) {
    paintHierarchyConnGrid(root, users);
    paintHierarchyAuthorityTable(root, users, {
      page: Number(root.dataset.hierarchyPage || 1),
      pageSize: HIERARCHY_PAGE_SIZE,
      ...readHierarchyTableFilters(root),
    });
  }
  if (options.preset === 'staff' || options.paintStaff) {
    const tbody = root.querySelector('#cm-staff-all-tbody') || root.querySelector('[data-users-staff-tbody]');
    paintStaffMonitorTable(tbody, users);
  }
  return users;
}

export function wireUserFormSubmit(root, options = {}) {
  if (!root || options.canWrite === false) return () => {};
  const form = root.querySelector('[data-users-form]') || root.querySelector('form');
  if (!form) return () => {};

  const handler = async (event) => {
    const btn = event.target.closest('[data-users-save], button[type="submit"], .tbtn.pri, .tbtn.success');
    if (!btn || !form.contains(btn)) return;
    event.preventDefault();

    const name = form.querySelector('[name="name"], [name="fullName"], #user-name')?.value?.trim();
    const email = form.querySelector('[name="email"], #user-email')?.value?.trim();
    const password = form.querySelector('[name="password"], #user-password')?.value;
    const role = form.querySelector('[name="role"], [name="roleKey"], #user-role')?.value;
    const vesselId = form.querySelector('[name="vesselId"], [name="vessel"], #user-vessel')?.value;
    const crewMemberId = form.querySelector('[name="crewMemberId"], #user-crew')?.value;

    if (!name || !email || !password || !role) {
      toast.error('Name, email, password and role are required');
      return;
    }

    try {
      await createUserRecord({ name, email, password, role, vesselId, crewMemberId });
      if (typeof options.onSaved === 'function') options.onSaved();
    } catch (err) {
      const msg = err?.response?.data?.error || err?.message || 'Could not save user';
      toast.error(msg);
    }
  };

  form.addEventListener('click', handler);
  return () => form.removeEventListener('click', handler);
}
