import React, { useState } from "react";
import { navItemById } from "../../shared/nav";
import { isOpen, roleAt, ROLE, saveStore } from "../../stores/data";

export default function Header({
  page,
  navigate,
  store,
  actions,
  sidebarOpen,
  setSidebarOpen,
  theme,
  toggleTheme,
}) {
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const nav = navItemById(page);
  const escalations = store.recs.filter((record) => isOpen(record) && record.wf === "WF-ESC" && roleAt(record) === ROLE).length;
  const pending = store.recs.filter((record) => isOpen(record) && roleAt(record) === ROLE).length;
  const notes = (store.notes || []).filter((note) => note.to?.includes(ROLE));
  const unread = notes.filter((note) => !note.read?.includes(ROLE)).length;

  const toggleNotifications = () => {
    if (!notificationsOpen) {
      notes.forEach((note) => {
        note.read = note.read || [];
        if (!note.read.includes(ROLE)) note.read.push(ROLE);
      });
      if (unread) saveStore();
    }
    setNotificationsOpen((open) => !open);
  };

  return (
    <>
      <header id="topbar" className="d-flex align-items-center">
        <button
          className="tbtn mobile-menu"
          aria-label="Toggle navigation"
          aria-expanded={sidebarOpen}
          onClick={() => setSidebarOpen((open) => !open)}
        >
          <i className="fa-solid fa-bars" />
        </button>
        <div id="pg-title">
          <i className={"fa-solid " + (nav ? nav.icon : "fa-circle-question") + " ic"} />
          <span>{page === "budget" ? "Safety Division Budget" : nav ? nav.label : "Page not found"}</span>
        </div>
        <button className="tbtn orange" onClick={() => navigate("escalation")}>
          <i className="fa-solid fa-arrow-up-right-from-square" /> Escalations
          <span className="nb" id="nb-esc" style={{ marginLeft: 4 }}>{escalations}</span>
        </button>
        <button className="tbtn green" onClick={() => navigate("approvals")}>
          <i className="fa-solid fa-stamp" /> Pending
          <span className="nb" style={{ marginLeft: 4 }}>{pending}</span>
        </button>
        <button
          className="tbtn sm-notification-button"
          aria-label={unread ? `${unread} unread notifications` : "Notifications"}
          aria-expanded={notificationsOpen}
          title="Notifications"
          onClick={toggleNotifications}
        >
          <i className="fa-solid fa-bell" />
          {unread > 0 && <span className="nb">{unread}</span>}
        </button>
        <button
          className="tbtn"
          title="How the workflows run"
          aria-label="How the workflows run"
          onClick={() => navigate("workflows")}
        >
          <i className="fa-solid fa-circle-question" />
        </button>
        <button
          className="tbtn theme-toggle"
          onClick={toggleTheme}
          aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          title={theme === "dark" ? "Light mode" : "Dark mode"}
        >
          <i className={"fa-solid " + (theme === "dark" ? "fa-sun" : "fa-moon")} />
        </button>
      </header>
      {notificationsOpen && (
        <div
          className="modal-overlay open"
          onClick={(event) => {
            if (event.target === event.currentTarget) setNotificationsOpen(false);
          }}
        >
          <div className="modal show sm-notifications" role="dialog" aria-modal="true" aria-labelledby="sm-notifications-title">
            <div className="mhdr">
              <h3 id="sm-notifications-title"><i className="fa-solid fa-bell" /> Notifications</h3>
              <button className="tbtn" onClick={() => setNotificationsOpen(false)} aria-label="Close notifications">
                <i className="fa-solid fa-times" />
              </button>
            </div>
            <div className="mbody sm-notifications-body">
              {notes.length ? notes.map((note, index) => {
                const hasRecord = store.recs.some((record) => record.id === note.ref);
                return (
                  <div className="sm-note-item" key={note.ref + "-" + index}>
                    <div className="sm-note-icon">
                      <i className={"fa-solid " + (/detention|detainable/i.test(note.text) ? "fa-triangle-exclamation" : "fa-bell")} />
                    </div>
                    <div className="sm-note-content">
                      <div>
                        {hasRecord && (
                          <>
                            <button
                              className="lnk sm-note-reference"
                              onClick={() => {
                                setNotificationsOpen(false);
                                actions.showTrail(note.ref);
                              }}
                            >
                              {note.ref}
                            </button>
                            {" — "}
                          </>
                        )}
                        {note.text}
                      </div>
                      <div className="sm-note-time">{note.time}</div>
                    </div>
                  </div>
                );
              }) : <div className="muted sm-notifications-empty">No notifications</div>}
            </div>
            <div className="mfoot">
              <div className="route">
                <i className="fa-solid fa-circle-info" /> Notifications are informational; actions arrive in your Live Inbox.
              </div>
              <button className="tbtn" onClick={() => setNotificationsOpen(false)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
