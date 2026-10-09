import React from 'react';
import './screenTabs.css';

export default function ScreenTabs({
  tabs = [],
  current,
  onChange,
  actions,
  size = 'md',
  hideSingleTab = true,
}) {
  const showTabStrip = !(hideSingleTab && tabs.length <= 1);
  const singleTab = tabs.length === 1 && tabs[0] && typeof tabs[0] === 'object' ? tabs[0] : null;

  return (
    <div className="screen-tabs-row">
      {showTabStrip ? (
      <div
        className={`screen-tabs${size === 'sm' ? ' screen-tabs--sm' : ''}`}
        role="tablist"
      >
        {tabs.map((tab, idx) => {
          const isObject = tab && typeof tab === 'object';
          const id = isObject ? tab.id : idx;
          const label = isObject ? tab.label : tab;
          const isActive = current === id;
          return (
            <button
              key={isObject ? String(tab.id) : `${label}-${idx}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`tb${isActive ? ' active' : ''}`}
              onClick={() => onChange(id)}
            >
              {label}
            </button>
          );
        })}
      </div>
      ) : singleTab ? (
        <div className="screen-tabs-single-label" role="presentation">
          {singleTab.label}
        </div>
      ) : null}
      {actions ? <div className="screen-tabs-actions">{actions}</div> : null}
    </div>
  );
}
