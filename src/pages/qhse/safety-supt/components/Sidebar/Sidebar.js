import { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import {
  navigation,
  navigationGroups,
  pagePath,
} from "../../shared/navigation";
import { useAuth } from "../../../../../contexts/AuthContext";
import { resolveProfileMediaUrl } from "../../../../../utils/profileImage";
import { isSectionPermitted } from "../../../../../utils/portalConfigHelper";

/** Grouped menu (Core / My Work / Oversight). Each item is a NavLink, so the active state follows the URL. */
export default function Sidebar({ open, onClose, collapsed, onToggleCollapse, onLogout }) {
  const { user } = useAuth();
  const [, setConfigVersion] = useState(0);

  useEffect(() => {
    const handleUpdate = () => setConfigVersion((v) => v + 1);
    window.addEventListener("portal_config_updated", handleUpdate);
    return () => window.removeEventListener("portal_config_updated", handleUpdate);
  }, []);

  const isPermitted = (id) => isSectionPermitted("safety-supt", id, user);

  const displayName = user?.staffName || user?.fullName || user?.contactPerson || user?.email || "Safety Superintendent";
  const displayRole = user?.staffDesignation || user?.designation || "Safety Superintendent · L3";
  const initials = displayName
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || "")
    .join("") || "SS";
  const photo = resolveProfileMediaUrl(user?.profileImageUrl || user?.photoUrl || "");
  return (
    <>
      {open && (
        <button
          type="button"
          className="sidebar-backdrop"
          aria-label="Close navigation"
          onClick={onClose}
        />
      )}
      <nav
        id="sb"
        className={`${open ? "is-open" : ""}${collapsed ? " is-collapsed" : ""}`}
        aria-label="Main navigation"
      >
        <div className="sb-logo">
          <div className="li">
            <i className="fa-solid fa-user-gear" aria-hidden="true" />
          </div>
          <div className="lt">
            Dex<span>Central</span>
            <small>Safety Superintendent Portal</small>
          </div>
          <button type="button" className="sidebar-collapse-toggle" aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar to icons"} aria-expanded={!collapsed} onClick={onToggleCollapse}>
            <i className={`fa-solid ${collapsed ? "fa-chevron-right" : "fa-chevron-left"}`} aria-hidden="true" />
          </button>
        </div>
        <div className="dept-tag">
          <i className="fa-solid fa-shield-halved" aria-hidden="true" /> QHSE
          Dept · Safety Division · L3
        </div>
        <div className="sidebar-links">
          {navigationGroups.map((group) => {
            const visibleItems = navigation
              .filter((item) => item.group === group && isPermitted(item.id));
            if (visibleItems.length === 0) return null;
            return (
              <div key={group}>
                <div className="sbl">{group}</div>
                {visibleItems.map((item) => (
                  <NavLink
                    key={item.id}
                    to={pagePath(item.id)}
                    end
                    data-testid={`nav-${item.id}`}
                    className={({ isActive }) => `ni${isActive ? " active" : ""}`}
                    title={item.label}
                    aria-label={item.label}
                  >
                    <i className={`fa-solid ${item.icon}`} aria-hidden="true" />
                    <span>{item.label}</span>
                  </NavLink>
                ))}
              </div>
            );
          })}
        </div>
        {isPermitted("profile") && (
          <div className="user-block">
            <NavLink to={pagePath("profile")} className="user-ava" title="My Profile" aria-label="My Profile">
              {photo ? <img src={photo} alt="" /> : initials}
            </NavLink>
            <NavLink to={pagePath("profile")} className="user-info" title="My Profile">
              <div className="un">{displayName}</div>
              <div className="ur">{displayRole}</div>
            </NavLink>
            <button type="button" className="user-logout" onClick={onLogout} aria-label="Sign out" title="Sign out">
              <i className="fa-solid fa-arrow-right-from-bracket" aria-hidden="true" />
            </button>
          </div>
        )}
      </nav>
    </>
  );
}


