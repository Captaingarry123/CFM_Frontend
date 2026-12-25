import React, { createContext } from 'react';
import ExampleNote from './ExampleNote';

/** Hidden screens stay mounted. What asks the server for data waits until its screen is open. */
export const ScreenIsOpen = createContext(true);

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
      <ScreenIsOpen.Provider value={isActive}>{children}</ScreenIsOpen.Provider>
    </div>
  );
};

export default PortalScreen;
