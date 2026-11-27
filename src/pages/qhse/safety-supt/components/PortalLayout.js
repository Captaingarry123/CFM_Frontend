import { useEffect, useRef, useState, useCallback } from "react";
import { Outlet, useLocation, useMatch, useNavigate } from "react-router-dom";
import Header from "./Header/Header";
import Footer from "../../shared/components/Footer";
import Sidebar from "./Sidebar/Sidebar";
import { FormModalProvider } from "../stores/FormModalContext";
import { DemoDataProvider } from "../stores/DemoDataContext";
import { useTheme } from "../../shared/hooks/useTheme";
import { PORTAL_BASE, getNavItem, navigation } from "../shared/navigation";
import { useAuth } from "../../../../contexts/AuthContext";
import { isSectionPermitted } from "../../../../utils/portalConfigHelper";

const NOT_FOUND_TITLE = { label: "Page not found", icon: "fa-circle-question" };
const COLLAPSE_KEY = "dexcentral-ssupt-sidebar";

export default function PortalLayout() {
  const { theme, toggleTheme } = useTheme("dexcentral-ssupt-theme");
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(() => localStorage.getItem(COLLAPSE_KEY) === "1");
  const { pathname } = useLocation();
  const match = useMatch(`${PORTAL_BASE}/:pageId`);
  const title = getNavItem(match?.params.pageId) ?? NOT_FOUND_TITLE;
  const contentRef = useRef(null);
  const [, setConfigVersion] = useState(0);

  useEffect(() => {
    const handleUpdate = () => setConfigVersion((v) => v + 1);
    window.addEventListener("portal_config_updated", handleUpdate);
    return () => window.removeEventListener("portal_config_updated", handleUpdate);
  }, []);

  const isPermitted = useCallback(
    (screenId) => isSectionPermitted("safety-supt", screenId, user),
    [user]
  );

  useEffect(() => {
    const pageId = match?.params?.pageId;
    if (pageId && !isPermitted(pageId)) {
      const fallback = navigation.find((item) => isPermitted(item.id))?.id || "dash";
      navigate(`${PORTAL_BASE}/${fallback}`, { replace: true });
    }
  }, [match?.params?.pageId, isPermitted, navigate]);

  useEffect(() => {
    localStorage.setItem(COLLAPSE_KEY, sidebarCollapsed ? "1" : "0");
  }, [sidebarCollapsed]);

  useEffect(() => {
    setSidebarOpen(false);
    contentRef.current?.scrollTo(0, 0);
  }, [pathname]);

  const handleLogout = () => {
    logout();
    navigate("/client/login", { replace: true });
  };

  return (
    <div className="qhse-rank-portal ssupt-portal" data-theme={theme}>
      <DemoDataProvider>
        <FormModalProvider>
          <div className={`app-shell${sidebarCollapsed ? " sidebar-collapsed" : ""}`}>
            <Sidebar
              open={sidebarOpen}
              collapsed={sidebarCollapsed}
              onClose={() => setSidebarOpen(false)}
              onToggleCollapse={() => setSidebarCollapsed((value) => !value)}
              onLogout={handleLogout}
            />
            <div id="main">
              <Header
                title={title}
                sidebarOpen={sidebarOpen}
                onToggleSidebar={() => setSidebarOpen((open) => !open)}
                theme={theme}
                onToggleTheme={toggleTheme}
              />
              <main id="content" ref={contentRef}>
                <Outlet />
              </main>
              <Footer />
            </div>
          </div>
        </FormModalProvider>
      </DemoDataProvider>
    </div>
  );
}
