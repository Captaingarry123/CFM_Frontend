import React, { useEffect, useRef, useState } from 'react';

function HierarchyFilterSelect({ value, onChange, options, ariaLabel }) {
  const [open, setOpen] = useState(false);
  const shellRef = useRef(null);

  useEffect(() => {
    const handleClick = (event) => {
      if (!shellRef.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const selected = options.find((opt) => opt.value === value) || options[0];

  return (
    <div
      ref={shellRef}
      className={`portal-hierarchy-filter-select portal-select-shell compact${open ? ' open' : ''}`}
    >
      <button
        type="button"
        className="portal-select-trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={ariaLabel}
        onClick={() => setOpen((prev) => !prev)}
      >
        <span className="portal-select-trigger-label">{selected?.label || 'Select'}</span>
        <span className="portal-select-trigger-icon" aria-hidden="true">▾</span>
      </button>
      <div className="portal-select-menu" role="listbox">
        {options.map((opt) => (
          <button
            key={opt.value || opt.label}
            type="button"
            role="option"
            aria-selected={opt.value === value}
            className={`portal-select-option${opt.value === value ? ' selected' : ''}`}
            onClick={() => {
              onChange(opt.value);
              setOpen(false);
            }}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function HierarchyFiltersBar({
  searchQuery,
  onSearchChange,
  portalFilter,
  onPortalFilterChange,
  levelFilter,
  onLevelFilterChange,
  portalOptions,
  levelOptions,
  onClear,
}) {
  const portalSelectOptions = [
    { value: '', label: 'All Portals' },
    ...portalOptions,
  ];

  const levelSelectOptions = [
    { value: '', label: 'All Levels' },
    ...levelOptions.map((level) => ({ value: level, label: `Level ${level}` })),
  ];

  return (
    <div className="portal-hierarchy-toolbar">
      <div className="portal-hierarchy-search">
        <i className="fa-solid fa-magnifying-glass" aria-hidden="true" />
        <input
          type="search"
          className="portal-hierarchy-search-input"
          placeholder="Search name, portal, role, email, vessels..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          autoComplete="off"
        />
      </div>
      <HierarchyFilterSelect
        value={portalFilter}
        onChange={onPortalFilterChange}
        options={portalSelectOptions}
        ariaLabel="Filter by portal"
      />
      <HierarchyFilterSelect
        value={levelFilter}
        onChange={onLevelFilterChange}
        options={levelSelectOptions}
        ariaLabel="Filter by level"
      />
      <button type="button" className="portal-hierarchy-filter-clear" onClick={onClear}>
        Clear
      </button>
    </div>
  );
}
