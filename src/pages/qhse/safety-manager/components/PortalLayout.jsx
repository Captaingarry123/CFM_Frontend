import { useState, useRef, useEffect, useCallback } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import Sidebar from "./layout/Sidebar";
import Header from "./layout/Header";
import { pathFor, pageIdFromPath, NAV_ITEMS } from "../shared/nav";
import { useAuth } from "../../../../contexts/AuthContext";
import { isSectionPermitted } from "../../../../utils/portalConfigHelper";

const COLLAPSE_KEY = "dexcentral-sm-sidebar";

export default function PortalLayout({ shell }) {
  const { pathname } = useLocation();
  const go = useNavigate();
  const { user, logout } = useAuth();
  const page = pageIdFromPath(pathname);
  const contentRef = useRef(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(
    () => localStorage.getItem(COLLAPSE_KEY) === "1",
  );
  const [tabs, setTabs] = useState({});
  const [toggles, setToggles] = useState({});
  const [, setConfigVersion] = useState(0);

  useEffect(() => {
    const handleUpdate = () => setConfigVersion((v) => v + 1);
    window.addEventListener("portal_config_updated", handleUpdate);
    return () => window.removeEventListener("portal_config_updated", handleUpdate);
  }, []);

  const isPermitted = useCallback(
    (screenId) => isSectionPermitted("safety-manager", screenId, user),
    [user]
  );

  const navigate = useCallback((id) => go(pathFor(id)), [go]);

  useEffect(() => {
    localStorage.setItem(COLLAPSE_KEY, sidebarCollapsed ? "1" : "0");
  }, [sidebarCollapsed]);

  useEffect(() => {
    setSidebarOpen(false);
    contentRef.current?.scrollTo({ top: 0 });
  }, [pathname]);

  useEffect(() => {
    if (page && !isPermitted(page)) {
      const fallback = NAV_ITEMS.find((item) => isPermitted(item.id))?.id || "dash";
      go(pathFor(fallback), { replace: true });
    }
  }, [page, isPermitted, go]);

  const handleLogout = () => {
    logout();
    go("/client/login", { replace: true });
  };

  const props = {
    ...shell,
    page,
    navigate,
    tabs,
    setTabs,
    toggles,
    setToggles,
    contentRef,
    sidebarOpen,
    setSidebarOpen,
    sidebarCollapsed,
    setSidebarCollapsed,
    onLogout: handleLogout,
  };

  return (
    <>
      <Sidebar {...props} />
      {sidebarOpen && (
        <button
          className="sidebar-backdrop"
          aria-label="Close navigation"
          onClick={() => setSidebarOpen(false)}
        />
      )}
      <main id="main" className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <Header {...props} />
        <div id="content" ref={contentRef}>
          <Outlet context={props} />
        </div>
      </main>
    </>
  );
}
