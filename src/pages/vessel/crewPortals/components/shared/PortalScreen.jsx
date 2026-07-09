import React from 'react';

const PortalScreen = ({ id, activeScreen, screenId, children }) => (
  <div
    className={`screen${activeScreen === screenId ? ' active' : ''}`}
    id={id}
  >
    {children}
  </div>
);

export default PortalScreen;
