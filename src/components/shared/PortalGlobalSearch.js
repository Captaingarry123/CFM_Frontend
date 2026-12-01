import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { api } from '../../utils/api';
import './PortalGlobalSearch.css';

function normalizeText(value = '') {
  return String(value || '').toLowerCase().trim();
}

function buildLiveItems({ vessels = [], crew = [], approvals = [], tasks = [] }) {
  const out = [];

  vessels.forEach((v, idx) => {
    const name = v?.name || v?.vesselName || '';
    if (!name) return;
    out.push({
      id: `vessel:${v._id || v.id || idx}`,
      category: 'Vessels',
      title: name,
      subtitle: [v.vesselCode, v.imo ? `IMO ${v.imo}` : '', v.vesselType, v.status].filter(Boolean).join(' · ') || 'Fleet Vessel',
      meta: v.status || 'Vessel',
      screenTarget: 'vessels',
      raw: v,
      searchText: normalizeText([name, v.vesselCode, v.imo, v.vesselType, v.flag].filter(Boolean).join(' ')),
    });
  });

  crew.forEach((c, idx) => {
    const name = c?.fullName || [c?.firstName, c?.lastName].filter(Boolean).join(' ').trim() || c?.name || '';
    if (!name) return;
    const vesselName = c?.vessel?.name || c?.currentVessel?.name || (typeof c?.vessel === 'string' ? c.vessel : '') || '';
    out.push({
      id: `crew:${c._id || c.id || c.crewCode || idx}`,
      category: 'Crew',
      title: name,
      subtitle: [c.crewCode, c.rank, vesselName, c.nationality].filter(Boolean).join(' · ') || 'Crew Profile',
      meta: c.operationalStatus || c.status || 'Crew',
      screenTarget: 'crew',
      raw: c,
      searchText: normalizeText([name, c.crewCode, c.rank, vesselName, c.nationality, c.cdcNumber].filter(Boolean).join(' ')),
    });
  });

  approvals.forEach((a, idx) => {
    const title = a?.title || a?.referenceCode || a?.description || '';
    if (!title) return;
    const vesselName = a?.vessel?.name || a?.vesselName || '';
    out.push({
      id: `approval:${a._id || a.id || idx}`,
      category: 'Approvals',
      title: a.referenceCode ? `${a.referenceCode} — ${a.title || a.typeLabel || 'Approval'}` : title,
      subtitle: [vesselName, a.currentApproverLabel ? `Awaiting ${a.currentApproverLabel}` : '', a.description].filter(Boolean).join(' · ') || 'Approval Queue',
      meta: a.status || 'Pending',
      screenTarget: 'approvals',
      raw: a,
      searchText: normalizeText([a.referenceCode, a.title, a.description, a.typeLabel, vesselName, a.requestedByName].filter(Boolean).join(' ')),
    });
  });

  tasks.forEach((t, idx) => {
    const title = t?.title || '';
    if (!title) return;
    const vesselName = t?.vessel?.name || t?.vesselName || '';
    out.push({
      id: `task:${t._id || t.id || idx}`,
      category: 'Tasks',
      title,
      subtitle: [vesselName, t.assignedToName ? `Assigned: ${t.assignedToName}` : '', t.priority].filter(Boolean).join(' · ') || 'Task',
      meta: t.status || 'Active',
      screenTarget: 'tasks',
      raw: t,
      searchText: normalizeText([title, t.description, vesselName, t.assignedToName, t.priority].filter(Boolean).join(' ')),
    });
  });

  return out;
}

/**
 * Shared portal topbar search with controlled input, Enter submit, live API search,
 * category grouping, and explicit accessible empty state.
 */
export default function PortalGlobalSearch({
  className = 'topbar-search',
  style,
  placeholder = 'Search fleet, crew, approvals...',
  ariaLabel = 'Search fleet, crew, approvals',
  icon = <i className="fa-solid fa-search" aria-hidden="true" />,
  items = [],
  screens = [],
  enableLiveFetch = true,
  onSelectResult,
  onNavigate,
  query: controlledQuery,
  onQueryChange,
}) {
  const [internalQuery, setInternalQuery] = useState('');
  const query = controlledQuery !== undefined ? controlledQuery : internalQuery;
  const setQuery = useCallback(
    (next) => {
      if (onQueryChange) onQueryChange(next);
      if (controlledQuery === undefined) setInternalQuery(next);
    },
    [onQueryChange, controlledQuery],
  );

  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [liveCatalog, setLiveCatalog] = useState([]);
  const loadedOnceRef = useRef(false);
  const containerRef = useRef(null);

  const fetchLiveCatalog = useCallback(async () => {
    if (!enableLiveFetch || loadedOnceRef.current) return;
    loadedOnceRef.current = true;
    setLoading(true);
    try {
      const [vRes, cRes, aRes, tRes] = await Promise.allSettled([
        api.get('/crewing-phase1/vessels'),
        api.get('/crew', { params: { limit: 200 } }),
        api.get('/approvals', { params: { status: 'pending', limit: 50 } }),
        api.get('/tasks', { params: { status: 'active', limit: 50 } }),
      ]);
      const vessels = vRes.status === 'fulfilled' ? (vRes.value?.data?.data || vRes.value?.data?.vessels || []) : [];
      const crew = cRes.status === 'fulfilled' ? (cRes.value?.data?.data || cRes.value?.data?.crew || cRes.value?.data?.crewMembers || []) : [];
      const approvals = aRes.status === 'fulfilled' ? (aRes.value?.data?.data || aRes.value?.data?.approvals || []) : [];
      const tasks = tRes.status === 'fulfilled' ? (tRes.value?.data?.data || tRes.value?.data?.tasks || []) : [];
      setLiveCatalog(buildLiveItems({ vessels, crew, approvals, tasks }));
    } catch {
      // keep silent — local items/screens still work
    } finally {
      setLoading(false);
    }
  }, [enableLiveFetch]);

  useEffect(() => {
    const handleOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const allItems = useMemo(() => {
    const merged = [];
    const seen = new Set();

    const add = (entry) => {
      if (!entry || !entry.title) return;
      const key = `${entry.category || 'Item'}:${normalizeText(entry.title)}:${entry.id || ''}`;
      if (seen.has(key)) return;
      seen.add(key);
      merged.push({
        ...entry,
        searchText: entry.searchText || normalizeText([entry.title, entry.subtitle, entry.keywords, entry.category].filter(Boolean).join(' ')),
      });
    };

    (items || []).forEach(add);
    liveCatalog.forEach(add);
    (screens || []).forEach((s) => {
      if (!s?.id || !s?.label) return;
      add({
        id: `screen:${s.id}`,
        category: 'Sections',
        title: s.label,
        subtitle: 'Jump to section',
        meta: 'Page',
        screenId: s.id,
        screenTarget: 'screen',
      });
    });

    return merged;
  }, [items, liveCatalog, screens]);

  const trimmed = String(query || '').trim();
  const normalizedQuery = normalizeText(trimmed);

  const matches = useMemo(() => {
    if (!normalizedQuery) return [];
    const terms = normalizedQuery.split(/\s+/).filter(Boolean);
    return allItems
      .filter((item) => terms.every((term) => item.searchText.includes(term)))
      .slice(0, 24);
  }, [allItems, normalizedQuery]);

  const groupedMatches = useMemo(() => {
    const groups = new Map();
    matches.forEach((m) => {
      const cat = m.category || 'Results';
      if (!groups.has(cat)) groups.set(cat, []);
      groups.get(cat).push(m);
    });
    return Array.from(groups.entries());
  }, [matches]);

  const handleSubmit = (e) => {
    e.preventDefault();
    void fetchLiveCatalog();
    setOpen(true);
  };

  const handlePick = (item) => {
    setOpen(false);
    if (typeof item.onSelect === 'function') {
      item.onSelect(item);
      return;
    }
    if (typeof onSelectResult === 'function') {
      onSelectResult(item);
      return;
    }
    if (typeof onNavigate === 'function' && item.screenId) {
      onNavigate(item.screenId, item);
    }
  };

  return (
    <div className={`pgs-wrap ${className}`} style={style} ref={containerRef}>
      <form className="pgs-form" role="search" onSubmit={handleSubmit}>
        {icon}
        <input
          type="search"
          value={query}
          placeholder={placeholder}
          aria-label={ariaLabel}
          onFocus={() => {
            void fetchLiveCatalog();
            if (trimmed) setOpen(true);
          }}
          onChange={(e) => {
            const val = e.target.value;
            setQuery(val);
            void fetchLiveCatalog();
            setOpen(Boolean(val.trim()));
          }}
          onKeyDown={(e) => {
            if (e.key === 'Escape') {
              setOpen(false);
            }
          }}
        />
        {trimmed ? (
          <button
            type="button"
            className="pgs-clear"
            aria-label="Clear search"
            onClick={() => {
              setQuery('');
              setOpen(false);
            }}
          >
            <i className="fa-solid fa-xmark" aria-hidden="true" />
          </button>
        ) : null}
      </form>

      {open && trimmed ? (
        <div
          className="pgs-dropdown"
          role="region"
          aria-label="Search results"
          aria-live="polite"
        >
          <div className="pgs-header">
            <span className="pgs-header-count">
              {loading
                ? 'Searching live records…'
                : `${matches.length} ${matches.length === 1 ? 'result' : 'results'} for “${trimmed}”`}
            </span>
            <button
              type="button"
              className="pgs-esc-btn"
              aria-label="Close search results"
              onClick={() => setOpen(false)}
            >
              Esc
            </button>
          </div>

          <div className="pgs-body">
            {!loading && matches.length === 0 ? (
              <div className="pgs-empty" role="status">
                No matches for <strong>“{trimmed}”</strong>. Try another vessel, crew name, or approval ref.
              </div>
            ) : (
              groupedMatches.map(([group, rows]) => (
                <div key={group} className="pgs-group" data-category={group}>
                  <div className="pgs-group-label">{group}</div>
                  {rows.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      className="pgs-item"
                      data-category={item.category}
                      onClick={() => handlePick(item)}
                    >
                      <div className="pgs-item-main">
                        <div className="pgs-item-title">{item.title}</div>
                        {item.subtitle ? <div className="pgs-item-sub">{item.subtitle}</div> : null}
                      </div>
                      {item.meta ? <span className="pgs-item-badge">{item.meta}</span> : null}
                    </button>
                  ))}
                </div>
              ))
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}
