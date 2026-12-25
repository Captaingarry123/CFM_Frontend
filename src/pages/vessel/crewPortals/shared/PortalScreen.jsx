import React from 'react';
import ExampleNote from './ExampleNote';

/** example: the screen was drawn before there was data for it, and says so. */
const PortalScreen = ({ id, activeScreen, screenId, example = false, children }) => {
  const isActive = activeScreen === screenId;

  return (
    <div
      className={`screen${isActive ? ' active' : ''}`}
      id={id}
      hidden={!isActive}
      aria-hidden={!isActive}
    >
      {example && isActive ? <ExampleNote /> : null}
      {children}
    </div>
  );
};

export default PortalScreen;
