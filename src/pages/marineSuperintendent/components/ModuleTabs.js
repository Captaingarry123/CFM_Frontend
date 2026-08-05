import React from 'react';

const ModuleTabs = ({ tabs, currentTab, onTabChange }) => (
  <div className="tabs">
    {tabs.map((tab, index) => (
      <button
        key={tab}
        type="button"
        className={`tab${index === currentTab ? ' active' : ''}`}
        onClick={() => onTabChange(index)}
      >
        {tab}
      </button>
    ))}
  </div>
);

export default ModuleTabs;
