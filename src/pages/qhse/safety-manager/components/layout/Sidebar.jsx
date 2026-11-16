import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { ROLE, roleAt, isOpen } from "../../stores/data";
import { NAV_SECTIONS, pathFor } from "../../shared/nav";
import Footer from "./Footer";
import { useAuth } from "../../../../../contexts/AuthContext";
import { isSectionPermitted } from "../../../../../utils/portalConfigHelper";
// Shared navigation remains visible on desktop and opens as a drawer on mobile.
// Items come from config/nav.js; each one is a real router link.
export default function Sidebar({
  store,
  sidebarOpen,
  setSidebarOpen,
  sidebarCollapsed,
  setSidebarCollapsed,
  onLogout,
}) {
  const waitingOnMe = store.recs.filter(
    (record) => isOpen(record) && roleAt(record) === ROLE,
  );
  const inboxCount = waitingOnMe.length;
  const badges = {
    approvals: ["5", "g"],
    escalation: [String(waitingOnMe.filter((record) => record.wf === "WF-ESC").length), "w"],
    inbox: [String(inboxCount), ""],
    incidents: ["5", ""],
    risk: ["4", "bl"],
    "ncr-capa": ["6", "w"],
  };

  return (
    <>
      <nav
        id="sb"
        className={[
          sidebarOpen ? "open" : "",
          sidebarCollapsed ? "is-collapsed" : "",
        ]
          .filter(Boolean)
          .join(" ")}
      >
        <div className="sb-nav-scroll">
          <div className="sb-logo">
            <div className="li">
              <i className="fa-solid fa-helmet-safety"></i>
            </div>
            <div className="lt">
              {"Dex"}
              <span>{"Central"}</span>
              <small>{"Safety Manager Portal"}</small>
            </div>
            <button
              type="button"
              className={
                "sidebar-collapse-toggle" +
                (sidebarCollapsed ? " is-collapsed" : "") +
                (sidebarOpen ? " mobile-open" : "")
              }
              aria-label={
                sidebarCollapsed ? "Expand navigation" : "Collapse navigation"
              }
              aria-expanded={!sidebarCollapsed}
              title={sidebarCollapsed ? "Expand navigation" : "Collapse navigation"}
              onClick={() => setSidebarCollapsed((collapsed) => !collapsed)}
            >
              <i
                className={
                  "fa-solid " +
                  (sidebarCollapsed ? "fa-chevron-right" : "fa-chevron-left")
                }
                aria-hidden="true"
              />
            </button>
          </div>
          <div className="dept-tag">
            <i className="fa-solid fa-shield-halved"></i>
            {" QHSE Dept · Safety Division · L4"}
          </div>
          {NAV_SECTIONS.map((group) => (
            <React.Fragment key={group.section}>
              <div className="sbl">{group.section}</div>
              {group.items.map((item) => (
                <NavLink
                  key={item.id}
                  to={pathFor(item.id)}
                  title={item.label}
                  aria-label={item.label}
                  className={({ isActive }) =>
                    "ni" + (isActive ? " active" : "")
                  }
                  onClick={() => setSidebarOpen(false)}
                >
                  <i className={"fa-solid " + item.icon} aria-hidden="true"></i>
                  <span className="ni-label">{item.label}</span>
                  {badges[item.id] && badges[item.id][0] !== "0" && (
                    <span className={"nb" + (badges[item.id][1] ? " " + badges[item.id][1] : "")} id={item.id === "inbox" ? "nb-inbox" : undefined}>
                      {badges[item.id][0]}
                    </span>
                  )}
                </NavLink>
              ))}
            </React.Fragment>
          ))}
          {NAV_SECTIONS.map((group) => {
            const visibleItems = group.items.filter((item) => isPermitted(item.id));
            if (visibleItems.length === 0) return null;
            return (
              <React.Fragment key={group.section}>
                <div className="sbl">{group.section}</div>
                {visibleItems.map((item) => (
                  <NavLink
                    key={item.id}
                    to={pathFor(item.id)}
                    title={item.label}
                    aria-label={item.label}
                    className={({ isActive }) =>
                      "ni" + (isActive ? " active" : "")
                    }
                    onClick={() => setSidebarOpen(false)}
                  >
                    <i className={"fa-solid " + item.icon} aria-hidden="true"></i>
                    <span className="ni-label">{item.label}</span>
                    {item.id === "inbox" && (
                      <span className="nb" id="nb-inbox">
                        {inboxCount}
                      </span>
                    )}
                  </NavLink>
                ))}
              </React.Fragment>
            );
          })}
        </div>
        <Footer onLogout={onLogout} />
      </nav>
    </>
  );
}
