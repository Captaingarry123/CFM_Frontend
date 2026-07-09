import React from 'react';

const PortalTabPanel = ({ tabGroup, tabPrefix, activeTabs, onTab, tabs }) => (
  <>
    <div className="tabs">
      {tabs.map((tab, idx) => (
        <button
          key={tab.label}
          type="button"
          className={`tb${(activeTabs[tabGroup] ?? 0) === idx ? ' active' : ''}`}
          data-tabindex={String(idx)}
          onClick={() => onTab(tabGroup, idx)}
        >
          {tab.label}
        </button>
      ))}
    </div>
    {tabs.map((tab, idx) => (
      <div
        key={tab.label}
        className={`tp${(activeTabs[tabGroup] ?? 0) === idx ? ' active' : ''}`}
        id={`${tabPrefix}-${idx}`}
      >
        {tab.content}
      </div>
    ))}
  </>
);

export default PortalTabPanel;
