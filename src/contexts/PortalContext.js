import React, { createContext, useContext } from 'react';
import ClientSidebar from '../components/ClientSidebar';

const defaultValue = {
  basePath: '/client',
  Sidebar: ClientSidebar
};

const PortalContext = createContext(defaultValue);

export const usePortal = () => useContext(PortalContext);

export const PortalProvider = ({ basePath, Sidebar, children }) => (
  <PortalContext.Provider value={{ basePath: basePath || '/client', Sidebar: Sidebar || ClientSidebar }}>
    {children}
  </PortalContext.Provider>
);

export default PortalContext;
