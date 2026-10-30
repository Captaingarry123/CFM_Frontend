import React from 'react';

const PortalScreen = ({ id, activeScreen, screenId, children }) => {
  const isActive = activeScreen === screenId;

  return (
    <div
      className={`screen${isActive ? ' active' : ''}`}
      id={id}
      hidden={!isActive}
      aria-hidden={!isActive}
    >
      {children}
    </div>
  );
};

export default PortalScreen;
