import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import useUsersLiveSync from '../../hooks/useUsersLiveSync';
import {
  buildHierarchyLevels,
  filterHierarchyUsers,
  getRoleHierarchyLevel,
  getUserHierarchyLevel,
  HIERARCHY_ORDER,
  HIERARCHY_ROLE_LABELS,
  invalidateUsersCache,
  loadUsersList,
  sortHierarchyUsers,
} from '../../services/usersWiring';
import HierarchyFiltersBar from './HierarchyFiltersBar';
import './portalHierarchyTheme.css';

const HIERARCHY_ROLE_META = {
  md_director: { icon: 'fa-crown', color: '#f4b942', label: 'MD Director' },
  fleet_director: { icon: 'fa-ship', color: '#1a8fe3', label: 'Fleet Director' },
  hr_director: { icon: 'fa-users', color: '#2ecc71', label: 'HR Director' },
  dpa: { icon: 'fa-user-shield', color: '#EF6C00', label: 'DPA' },
  crewing_manager: { icon: 'fa-users-gear', color: '#00897B', label: 'Crewing Manager' },
  crewing_superintendent: { icon: 'fa-sitemap', color: '#21a366', label: 'Crew Superintendent' },
  senior_crewing_officer: { icon: 'fa-user-tie', color: '#a855f7', label: 'Sr Crewing Officer' },
  crewing_officer: { icon: 'fa-user', color: '#98afc7', label: 'Crewing Officer' },
  crewing_coordinator: { icon: 'fa-id-card', color: '#21a366', label: 'Crewing Coordinator' },
};

const ACTOR_YOU_LABELS = {
  crewing_coordinator: 'Crewing Coordinator & Doc Controller',
  crewing_officer: 'Crewing Officer',
  senior_crewing_officer: 'Senior Crewing Officer',
  crewing_superintendent: 'Crew Superintendent',
  crewing_manager: 'Crewing Manager',
};

const HIERARCHY_SNAKE_PER_ROW = 4;
const HIERARCHY_PORTAL_PAGE_SIZE = 50;

function hierarchyRoleMeta(roleKey = '', fallbackLabel = 'Portal') {
  return HIERARCHY_ROLE_META[roleKey] || { icon: 'fa-circle-user', color: '#21a366', label: fallbackLabel };
}

function PortalTablePager({ page, totalPages, totalRows, pageSize, onPageChange }) {
  const safePage = Math.min(Math.max(1, page), totalPages);
  const startIdx = totalRows === 0 ? 0 : (safePage - 1) * pageSize + 1;
  const endIdx = Math.min(safePage * pageSize, totalRows);

  return (
    <div className="portal-table-pager">
      <div className="portal-table-pager-info">
        Showing <strong>{startIdx}-{endIdx}</strong> of <strong>{totalRows}</strong> connections
      </div>
      <div className="portal-table-pager-controls">
        <button type="button" className="portal-table-pager-btn" disabled={safePage <= 1} aria-label="First page" onClick={() => onPageChange(1)}>
          <i className="fa-solid fa-angles-left" aria-hidden="true" />
        </button>
        <button type="button" className="portal-table-pager-btn" disabled={safePage <= 1} aria-label="Previous page" onClick={() => onPageChange(safePage - 1)}>
          <i className="fa-solid fa-chevron-left" aria-hidden="true" />
        </button>
        <span className="portal-table-pager-page">
          Page <strong>{safePage}</strong> of {totalPages}
        </span>
        <button type="button" className="portal-table-pager-btn" disabled={safePage >= totalPages} aria-label="Next page" onClick={() => onPageChange(safePage + 1)}>
          <i className="fa-solid fa-chevron-right" aria-hidden="true" />
        </button>
        <button type="button" className="portal-table-pager-btn" disabled={safePage >= totalPages} aria-label="Last page" onClick={() => onPageChange(totalPages)}>
          <i className="fa-solid fa-angles-right" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

function chunkSnakeRows(items = [], perRow = HIERARCHY_SNAKE_PER_ROW) {
  const rows = [];
  for (let i = 0; i < items.length; i += perRow) {
    rows.push(items.slice(i, i + perRow));
  }
  return rows;
}

function HierarchyConnectorH({ direction = 'right' }) {
  return (
    <div className={`portal-hierarchy-conn-h is-${direction}`} aria-hidden="true">
      <span className="portal-hierarchy-conn-h-line" />
      <i className={`fa-solid fa-chevron-${direction}`} />
    </div>
  );
}

function HierarchySnakeDrop() {
  return (
    <div className="portal-hierarchy-snake-drop" aria-hidden="true">
      <span className="portal-hierarchy-snake-drop-line" />
      <i className="fa-solid fa-chevron-down" />
    </div>
  );
}

function HierarchyNode({ rank, roleKey, name, person, you = false }) {
  const meta = hierarchyRoleMeta(roleKey, name);
  return (
    <div className={`portal-hierarchy-card${you ? ' is-you' : ''}`}>
      <div
        className="portal-hierarchy-card-icon"
        style={{ background: `${meta.color}22`, color: meta.color, borderColor: `${meta.color}44` }}
      >
        <i className={`fa-solid ${meta.icon}`} aria-hidden="true" />
      </div>
      <div className="portal-hc-rank">{you ? `★ ${rank} — YOU` : rank}</div>
      <div className="portal-hc-name">{name || meta.label}</div>
      <div className="portal-hc-person">{person || '—'}</div>
    </div>
  );
}

function HierarchySnakeMap({ nodes = [] }) {
  const rows = chunkSnakeRows(nodes, HIERARCHY_SNAKE_PER_ROW);

  return (
    <div className="portal-hierarchy-snake">
      {rows.map((row, rowIndex) => {
        const rtl = rowIndex % 2 === 1;
        const displayItems = rtl ? [...row].reverse() : row;
        const hasNextRow = rowIndex < rows.length - 1;

        return (
          <div key={`snake-row-${rowIndex}`} className={`portal-hierarchy-snake-band${rtl ? ' is-rtl' : ''}`}>
            <div className={`portal-hierarchy-snake-row${rtl ? ' is-rtl' : ''}`}>
              {displayItems.map((node, colIndex) => (
                <React.Fragment key={node.key || node.roleKey || node.rank}>
                  <HierarchyNode {...node} />
                  {colIndex < displayItems.length - 1 ? (
                    <HierarchyConnectorH direction={rtl ? 'left' : 'right'} />
                  ) : null}
                </React.Fragment>
              ))}
            </div>
            {hasNextRow ? <HierarchySnakeDrop /> : null}
          </div>
        );
      })}
    </div>
  );
}

/**
 * Shared RBAC Hierarchy — Connected Portals table + snake Hierarchy Map.
 * Used across Crewing Assistant, Officer, Superintendent (and other portals).
 */
export default function RbacHierarchyScreen({
  actorRoleKey = 'crewing_coordinator',
  title = 'RBAC Hierarchy',
  showTitle = true,
  getTab,
  setTab,
  tabPrefix = 'hrc',
  className = '',
  infoText,
}) {
  const { user } = useAuth();
  const [internalTab, setInternalTab] = useState(0);
  const [levels, setLevels] = useState([]);
  const [portalRows, setPortalRows] = useState([]);
  const [portalPage, setPortalPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [portalFilter, setPortalFilter] = useState('');
  const [levelFilter, setLevelFilter] = useState('');

  const activeTab = typeof getTab === 'function' ? getTab(tabPrefix) : internalTab;
  const setActiveTab = (idx) => {
    if (typeof setTab === 'function') setTab(tabPrefix, idx);
    else setInternalTab(idx);
  };

  const reloadUsers = useCallback(() => {
    invalidateUsersCache();
    loadUsersList({ force: true })
      .then(({ users }) => {
        const built = buildHierarchyLevels(users, actorRoleKey);
        setLevels(built.levels);
        setPortalRows(users.filter((u) => u.active !== false));
      })
      .catch(() => {
        setLevels([]);
        setPortalRows([]);
      });
  }, [actorRoleKey]);

  useEffect(() => {
    reloadUsers();
  }, [reloadUsers]);

  useUsersLiveSync(reloadUsers, true);

  useEffect(() => {
    setPortalPage(1);
  }, [portalRows.length, searchQuery, portalFilter, levelFilter]);

  const portalOptions = useMemo(() => {
    const keys = new Set(portalRows.map((u) => u.roleKey || u.role).filter(Boolean));
    return HIERARCHY_ORDER
      .filter((key) => keys.has(key))
      .map((key) => ({ value: key, label: HIERARCHY_ROLE_LABELS[key] || key }));
  }, [portalRows]);

  const levelOptions = useMemo(() => {
    const levels = new Set(
      portalRows.map((u) => {
        const level = getUserHierarchyLevel(u);
        return level != null && level !== '' ? String(level) : '';
      }).filter(Boolean),
    );
    return [...levels].sort((a, b) => Number(b) - Number(a));
  }, [portalRows]);

  const filteredPortalRows = useMemo(() => {
    let rows = filterHierarchyUsers(portalRows, {
      searchQuery,
      portalRole: portalFilter,
    });
    if (levelFilter) {
      rows = rows.filter((u) => String(getUserHierarchyLevel(u) ?? '') === levelFilter);
    }
    return sortHierarchyUsers(rows);
  }, [portalRows, searchQuery, portalFilter, levelFilter]);

  const portalTotalPages = Math.max(1, Math.ceil(filteredPortalRows.length / HIERARCHY_PORTAL_PAGE_SIZE) || 1);
  const portalSafePage = Math.min(Math.max(1, portalPage), portalTotalPages);
  const visiblePortalRows = filteredPortalRows.slice(
    (portalSafePage - 1) * HIERARCHY_PORTAL_PAGE_SIZE,
    portalSafePage * HIERARCHY_PORTAL_PAGE_SIZE,
  );
  const showPortalPager = filteredPortalRows.length > HIERARCHY_PORTAL_PAGE_SIZE;

  const clearFilters = () => {
    setSearchQuery('');
    setPortalFilter('');
    setLevelFilter('');
    setPortalPage(1);
  };

  const youPerson = useMemo(() => {
    const self = portalRows.find((u) => (u.roleKey || u.role) === actorRoleKey);
    return self?.name || self?.fullName || user?.name || user?.fullName || '—';
  }, [portalRows, user, actorRoleKey]);

  const actorLevel = getRoleHierarchyLevel(actorRoleKey);
  const youLabel = ACTOR_YOU_LABELS[actorRoleKey]
    || HIERARCHY_ROLE_LABELS[actorRoleKey]
    || 'Your Role';

  const mapLevels = levels.length ? levels : [
    { rank: 'Level 1', roleKey: 'md_director', name: 'MD Director', person: '—' },
    { rank: 'Level 2', roleKey: 'fleet_director', name: 'Fleet Director', person: '—' },
    { rank: 'Level 3', roleKey: 'hr_director', name: 'HR Director', person: '—' },
  ];

  const upstreamLevels = mapLevels.filter((lv) => lv.roleKey !== actorRoleKey);

  const snakeNodes = useMemo(() => [
    ...upstreamLevels.map((lv) => ({
      key: lv.roleKey || lv.rank,
      rank: lv.rank,
      roleKey: lv.roleKey,
      name: lv.name,
      person: lv.person,
    })),
    {
      key: actorRoleKey,
      rank: actorLevel ? `Level ${actorLevel}` : 'Your Level',
      roleKey: actorRoleKey,
      name: youLabel,
      person: youPerson,
      you: true,
    },
  ], [upstreamLevels, actorRoleKey, actorLevel, youLabel, youPerson]);

  const defaultInfo = 'Your position in the DexCentral RBAC hierarchy. View live portal connections, roles, and reporting relationships across the organization.';

  return (
    <div className={`portal-hierarchy-screen${className ? ` ${className}` : ''}`}>
      {showTitle ? (
        <div className="portal-hierarchy-ch">
          <h3><i className="fa-solid fa-sitemap" aria-hidden="true" /> {title}</h3>
        </div>
      ) : null}

      <div className="portal-hierarchy-tabs">
        {['Connected Portals', 'Hierarchy Map'].map((label, idx) => (
          <button
            key={label}
            type="button"
            className={`portal-hierarchy-tab${activeTab === idx ? ' active' : ''}`}
            onClick={() => setActiveTab(idx)}
          >
            {label}
          </button>
        ))}
      </div>

      {activeTab === 0 ? (
        <div className="portal-hierarchy-panel">
          <div className="portal-hierarchy-info">
            <i className="fa-solid fa-sitemap" aria-hidden="true" />
            <span>{infoText || defaultInfo}</span>
          </div>
          <HierarchyFiltersBar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            portalFilter={portalFilter}
            onPortalFilterChange={setPortalFilter}
            levelFilter={levelFilter}
            onLevelFilterChange={setLevelFilter}
            portalOptions={portalOptions}
            levelOptions={levelOptions}
            onClear={clearFilters}
          />
          <div className="portal-flat-table-wrap">
            <table className="portal-flat-table">
              <thead>
                <tr>
                  <th>Portal</th>
                  <th>Level</th>
                  <th>Person</th>
                  <th>Relationship</th>
                </tr>
              </thead>
              <tbody>
                {!portalRows.length ? (
                  <tr>
                    <td colSpan={4} className="portal-hierarchy-empty">Loading live connections…</td>
                  </tr>
                ) : !visiblePortalRows.length ? (
                  <tr>
                    <td colSpan={4} className="portal-hierarchy-empty">No connections match your filters.</td>
                  </tr>
                ) : visiblePortalRows.map((u) => {
                  const roleKey = u.roleKey || u.role || '';
                  const meta = hierarchyRoleMeta(roleKey, u.roleLabel || u.designation || 'Portal');
                  return (
                    <tr key={u.userId || u.id || u.email}>
                      <td>
                        <span className="portal-hierarchy-portal-cell">
                          <span
                            className="portal-hierarchy-portal-icon"
                            style={{ background: `${meta.color}18`, color: meta.color }}
                          >
                            <i className={`fa-solid ${meta.icon}`} aria-hidden="true" />
                          </span>
                          {u.roleLabel || u.designation || meta.label}
                        </span>
                      </td>
                      <td>{getUserHierarchyLevel(u) ?? '—'}</td>
                      <td>{u.name || u.fullName || '—'}</td>
                      <td className="portal-hierarchy-rel-cell">{u.vesselsAssigned || u.email || 'Live shared record'}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {showPortalPager ? (
            <PortalTablePager
              page={portalSafePage}
              totalPages={portalTotalPages}
              totalRows={filteredPortalRows.length}
              pageSize={HIERARCHY_PORTAL_PAGE_SIZE}
              onPageChange={setPortalPage}
            />
          ) : null}
        </div>
      ) : null}

      {activeTab === 1 ? (
        <div className="portal-hierarchy-panel">
          <div className="portal-hierarchy-info is-blue">
            <i className="fa-solid fa-diagram-project" aria-hidden="true" />
            <span>Reporting chain in snake flow — left to right, then right to left on the next line.</span>
          </div>
          <HierarchySnakeMap nodes={snakeNodes} />
        </div>
      ) : null}
    </div>
  );
}
