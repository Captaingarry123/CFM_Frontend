import React, { useEffect, useRef, useState } from 'react';

const PortalScreen = ({ screenId, structure, onNavigate }) => {
  const panelRef = useRef(null);
  const [activeTabIndex, setActiveTabIndex] = useState(structure?.defaultTabIndex ?? 0);

  useEffect(() => {
    setActiveTabIndex(structure?.defaultTabIndex ?? 0);
  }, [screenId, structure?.defaultTabIndex]);

  useEffect(() => {
    const root = panelRef.current;
    if (!root || !onNavigate) return;

    const handleClick = (event) => {
      const navEl = event.target.closest('[data-nav-screen]');
      if (!navEl || !root.contains(navEl)) return;
      event.preventDefault();
      const target = navEl.getAttribute('data-nav-screen');
      if (target) onNavigate(target);
    };

    root.addEventListener('click', handleClick);
    return () => root.removeEventListener('click', handleClick);
  }, [screenId, activeTabIndex, onNavigate]);

  if (!structure) return null;

  if (!structure.hasTabs) {
    return (
      <div className="screen active" id={screenId} ref={panelRef}>
        <div dangerouslySetInnerHTML={{ __html: structure.content || '' }} />
      </div>
    );
  }

  const { tabs = [], panels = [] } = structure;

  return (
    <div className="screen active" id={screenId} ref={panelRef}>
      {structure.header ? (
        <div dangerouslySetInnerHTML={{ __html: structure.header }} />
      ) : null}

      <div className="tabs">
        {tabs.map((tab) => (
          <button
            key={`${tab.group}-${tab.index}`}
            type="button"
            className={`tb${activeTabIndex === tab.index ? ' active' : ''}`}
            onClick={() => setActiveTabIndex(tab.index)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {panels.map((panel) => (
          <div
            key={panel.id}
            className={`tp${activeTabIndex === panel.index ? ' active' : ''}`}
            data-tg={panel.group}
            id={panel.id}
            dangerouslySetInnerHTML={{ __html: panel.html }}
          />
        ))}
    </div>
  );
};

export default PortalScreen;
