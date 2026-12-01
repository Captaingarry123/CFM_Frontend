import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { api } from '../../utils/api';
import './PortalGlobalSearch.css';

/**
 * Shared controlled topbar global search for HR/Crewing portals (U14).
 * Searches role-scoped vessels, approvals/tasks, navigation screens, and live crew DB,
 * and always renders explicit matching results or an accessible empty state on Enter/input.
 */
export default function PortalGlobalSearch({
  placeholder = 'Search fleet, crew, approvals...',
  ariaLabel = 'Global portal search',
  inputClassName = '',
  wrapperClassName = '',
  standalone = false,
  vessels = [],
  approvals = [],
  tasks = [],
  screens = [],
  crewSearchScreenId = 's-pool',
  vesselSearchScreenId = 's-fleet-vessels',
  approvalSearchScreenId = 's-approvals',
  taskSearchScreenId = 's-mytasks',
  onSelectScreen,
}) {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [crewResults, setCrewResults] = useState([]);
  const [searchError, setSearchError] = useState('');
  const [dropdownStyle, setDropdownStyle] = useState(null);
  const wrapRef = useRef(null);
  const dropdownRef = useRef(null);
  const reqIdRef = useRef(0);

  useEffect(() => {
    const onDocClick = (e) => {
      if (wrapRef.current && wrapRef.current.contains(e.target)) return;
      if (dropdownRef.current && dropdownRef.current.contains(e.target)) return;
      setOpen(false);
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const runLiveSearch = useCallback(async (rawQuery) => {
    const trimmed = String(rawQuery || '').trim();
    if (!trimmed) {
      setCrewResults([]);
      setSearchError('');
      setLoading(false);
      return;
    }

    const myReqId = ++reqIdRef.current;
    setLoading(true);
    setSearchError('');
    try {
      const res = await api.get('/client/crew', {
        params: { search: trimmed, limit: 6 },
      });
      if (myReqId !== reqIdRef.current) return;
      const list = Array.isArray(res?.data?.crews) ? res.data.crews : [];
      setCrewResults(list);
    } catch (err) {
      if (myReqId !== reqIdRef.current) return;
      if (err?.response?.status === 403) {
        setCrewResults([]);
      } else {
        setSearchError('Could not query live crew directory.');
      }
    } finally {
      if (myReqId === reqIdRef.current) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    const trimmed = query.trim();
    if (!trimmed) {
      setCrewResults([]);
      setSearchError('');
      setLoading(false);
      return undefined;
    }
    const timer = setTimeout(() => {
      runLiveSearch(trimmed);
    }, 220);
    return () => clearTimeout(timer);
  }, [query, runLiveSearch]);

  const localResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];

    const out = [];

    (vessels || []).forEach((v) => {
      const name = String(v?.name || v?.vesselName || '').trim();
      const imo = String(v?.imo || v?.imoNumber || '').trim();
      if (name.toLowerCase().includes(q) || imo.toLowerCase().includes(q)) {
        out.push({
          key: `vessel-${v._id || v.id || name}`,
          category: 'Vessel',
          title: name || 'Vessel',
          subtitle: imo ? `IMO ${imo}` : (v.vesselType || 'Fleet Vessel'),
          screenId: vesselSearchScreenId,
          item: v,
        });
      }
    });

    (approvals || []).forEach((a) => {
      const title = String(a?.title || a?.description || a?.referenceCode || '').trim();
      const vessel = String(a?.vessel?.name || a?.contractView?.vessel || '').trim();
      const crew = String(a?.contractView?.crew || a?.requestedByName || '').trim();
      if (
        title.toLowerCase().includes(q)
        || vessel.toLowerCase().includes(q)
        || crew.toLowerCase().includes(q)
      ) {
        out.push({
          key: `approval-${a._id || a.id || title}`,
          category: 'Approval',
          title: title || a?.referenceCode || 'Approval Request',
          subtitle: [a?.referenceCode, vessel || crew].filter(Boolean).join(' · '),
          screenId: approvalSearchScreenId,
          item: a,
        });
      }
    });

    (tasks || []).forEach((t) => {
      const title = String(t?.title || '').trim();
      const vessel = String(t?.vessel?.name || '').trim();
      if (title.toLowerCase().includes(q) || vessel.toLowerCase().includes(q)) {
        out.push({
          key: `task-${t._id || t.id || title}`,
          category: 'Task',
          title: title || 'Task',
          subtitle: [t?.priority, vessel].filter(Boolean).join(' · '),
          screenId: taskSearchScreenId,
          item: t,
        });
      }
    });

    (screens || []).forEach((s) => {
      const label = String(s?.label || s?.text || '').trim();
      if (label && label.toLowerCase().includes(q) && s?.id) {
        out.push({
          key: `screen-${s.id}`,
          category: 'Section',
          title: label,
          subtitle: 'Portal Screen',
          screenId: s.id,
          item: s,
        });
      }
    });

    return out.slice(0, 8);
  }, [query, vessels, approvals, tasks, screens, vesselSearchScreenId, approvalSearchScreenId, taskSearchScreenId]);

  const combinedResults = useMemo(() => {
    const mappedCrew = (crewResults || []).map((c) => ({
      key: `crew-${c._id || c.id}`,
      category: 'Crew',
      title: c.fullName || c.crewCode || 'Crew Member',
      subtitle: [c.rank, c.vessel || 'In Pool', c.crewCode].filter(Boolean).join(' · '),
      screenId: crewSearchScreenId,
      item: c,
    }));
    return [...localResults, ...mappedCrew].slice(0, 12);
  }, [localResults, crewResults, crewSearchScreenId]);

  const handleSelect = (entry) => {
    setOpen(false);
    if (entry?.screenId && typeof onSelectScreen === 'function') {
      onSelectScreen(entry.screenId, entry);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      setOpen(true);
      runLiveSearch(query);
    } else if (e.key === 'Escape') {
      setOpen(false);
    }
  };

  const hasQuery = query.trim().length > 0;
  const isDropdownOpen = open && hasQuery;

  const updateDropdownPosition = useCallback(() => {
    const anchor = wrapRef.current?.closest('.topbar-search, .cm-topbar-search, .sb2') || wrapRef.current;
    if (!anchor) return;
    const rect = anchor.getBoundingClientRect();
    const vw = typeof window !== 'undefined' ? window.innerWidth : 1280;
    const vh = typeof window !== 'undefined' ? window.innerHeight : 800;
    const width = Math.min(380, Math.max(220, Math.floor(vw * 0.92)));
    const left = Math.max(12, Math.min(rect.left, vw - width - 12));
    const top = Math.min(rect.bottom + 8, Math.max(12, vh - 140));
    const maxHeight = Math.max(160, Math.min(360, vh - top - 16));
    setDropdownStyle({
      position: 'fixed',
      top,
      left,
      width,
      maxHeight,
      right: 'auto',
    });
  }, []);

  useEffect(() => {
    if (!isDropdownOpen) {
      setDropdownStyle(null);
      return undefined;
    }
    updateDropdownPosition();
    window.addEventListener('resize', updateDropdownPosition);
    window.addEventListener('scroll', updateDropdownPosition, true);
    return () => {
      window.removeEventListener('resize', updateDropdownPosition);
      window.removeEventListener('scroll', updateDropdownPosition, true);
    };
  }, [isDropdownOpen, updateDropdownPosition]);

  const portalTarget = (
    wrapRef.current?.closest(
      '.portal-shell, .hr-portal-wrapper, .md-portal-wrapper, .fd-portal-wrapper, .cm-portal-dom-root, .cm-portal-app, .crewing-co-portal, .crewing-supt-portal, .ca-portal'
    )
    || (typeof document !== 'undefined' ? document.body : null)
  );

  const wrapClasses = [
    'portal-global-search',
    standalone ? 'portal-global-search-standalone' : '',
    wrapperClassName,
  ]
    .filter(Boolean)
    .join(' ');

  const dropdownNode = isDropdownOpen ? (
    <div
      ref={dropdownRef}
      role="listbox"
      aria-label="Search results"
      className="portal-global-search-dropdown"
      style={dropdownStyle || undefined}
    >
      {loading ? (
        <div role="status" className="portal-global-search-status">
          Searching for &ldquo;{query.trim()}&rdquo;…
        </div>
      ) : null}

      {!loading && searchError ? (
        <div role="status" className="portal-global-search-error">
          {searchError}
        </div>
      ) : null}

      {!loading && combinedResults.length === 0 ? (
        <div role="status" className="portal-global-search-status">
          No matching vessels, crew, or approvals found for &ldquo;{query.trim()}&rdquo;.
        </div>
      ) : (
        combinedResults.map((entry) => (
          <button
            key={entry.key}
            type="button"
            role="option"
            aria-selected="false"
            className="portal-global-search-option"
            onClick={() => handleSelect(entry)}
          >
            <span className="portal-global-search-option-title">
              <span className="portal-global-search-badge">{entry.category}</span>
              <span>{entry.title}</span>
            </span>
            {entry.subtitle ? (
              <span className="portal-global-search-option-sub">
                {entry.subtitle}
              </span>
            ) : null}
          </button>
        ))
      )}
    </div>
  ) : null;

  return (
    <div ref={wrapRef} className={wrapClasses}>
      <input
        type="search"
        className={inputClassName}
        placeholder={placeholder}
        aria-label={ariaLabel}
        value={query}
        onChange={(e) => {
          const val = e.target.value;
          setQuery(val);
          setOpen(Boolean(val.trim()));
        }}
        onFocus={() => {
          if (query.trim()) setOpen(true);
        }}
        onKeyDown={handleKeyDown}
      />

      {dropdownNode && portalTarget ? createPortal(dropdownNode, portalTarget) : dropdownNode}
    </div>
  );
}
