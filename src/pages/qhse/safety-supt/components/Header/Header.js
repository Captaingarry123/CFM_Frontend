import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useFormModal } from "../../stores/FormModalContext";
import { useDemoData } from "../../stores/DemoDataContext";
import { pagePath } from "../../shared/navigation";

const READ_KEY = "dexcentral-demo-notifications-read";
const loadRead = () => { try { return JSON.parse(localStorage.getItem(READ_KEY) || "[]"); } catch { return []; } };

/** Top bar: page title, theme toggle, global shortcuts, and actionable notifications. */
export default function Header({ title, sidebarOpen, onToggleSidebar, theme, onToggleTheme }) {
  const { openForm } = useFormModal();
  const { rowsFor } = useDemoData();
  const [isOpen, setIsOpen] = useState(false);
  const [readIds, setReadIds] = useState(loadRead);
  const notificationRef = useRef(null);
  const nextTheme = theme === "dark" ? "light" : "dark";
  const notifications = [
    ...rowsFor("tbl-inbox-me").map((row) => ({ id:row.Ref, title:row.Record, detail:`${row.Workflow} · ${row["My step"]}`, target:"inbox" })),
    ...rowsFor("tbl-esc").map((row) => ({ id:row.Ref, title:row.Subject, detail:`${row.Priority} priority · ${row.Status}`, target:"escalation" })),
    ...rowsFor("tbl-tasks-assigned").map((row) => ({ id:row.Task, title:row.Title, detail:`Due ${row.Due} · ${row.Priority}`, target:"team" })),
  ];
  const unreadCount = notifications.filter((item) => !readIds.includes(item.id)).length;
  const saveRead = (next) => { setReadIds(next); try { localStorage.setItem(READ_KEY, JSON.stringify(next)); } catch { /* The notification panel still works for this session. */ } };
  const markRead = (id) => saveRead(readIds.includes(id) ? readIds : [...readIds, id]);
  const markAllRead = () => saveRead(notifications.map((item) => item.id));

  useEffect(() => {
    if (!isOpen) return undefined;
    const onPointer = (event) => { if (!notificationRef.current?.contains(event.target)) setIsOpen(false); };
    const onKey = (event) => { if (event.key === "Escape") setIsOpen(false); };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("pointerdown", onPointer); document.removeEventListener("keydown", onKey); };
  }, [isOpen]);

  return (
    <header id="topbar">
      <button type="button" className="tbtn menu-toggle" aria-label="Toggle navigation" aria-expanded={sidebarOpen} aria-controls="sb" onClick={onToggleSidebar}><i className="fa-solid fa-bars" aria-hidden="true" /></button>
      <div id="pg-title"><i className={`fa-solid ${title.icon} ic`} aria-hidden="true" /><span>{title.label}</span></div>
      <div className="header-actions d-flex gap-2">
        <button type="button" className="tbtn theme-toggle" onClick={onToggleTheme} aria-label={`Switch to ${nextTheme} mode`} title={`Switch to ${nextTheme} mode`}><i className={`fa-solid ${theme === "dark" ? "fa-sun" : "fa-moon"}`} aria-hidden="true" /></button>
        <Link className="tbtn pri" to={pagePath("inbox")}><i className="fa-solid fa-inbox" aria-hidden="true" /> Live Inbox</Link>
        <button type="button" className="tbtn orange" onClick={() => openForm("m-escalate")}><i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true" /> Escalate</button>
        <div className="notification-control" ref={notificationRef}>
          <button type="button" className={`tbtn notification-toggle${isOpen ? " active" : ""}`} onClick={() => setIsOpen((value) => !value)} aria-label={`Notifications${unreadCount ? `, ${unreadCount} unread` : ""}`} aria-expanded={isOpen} aria-haspopup="dialog" aria-controls="notification-panel" title="Notifications">
            <i className="fa-solid fa-bell" aria-hidden="true" />
            {unreadCount > 0 && <span className="notification-badge" aria-hidden="true">{unreadCount > 9 ? "9+" : unreadCount}</span>}
          </button>
          {isOpen && <section className="notification-panel" id="notification-panel" role="dialog" aria-label="Notifications">
            <div className="notification-heading"><div><strong>Notifications</strong><span>{unreadCount ? `${unreadCount} unread` : "All caught up"}</span></div><button type="button" className="notification-mark-read" onClick={markAllRead} disabled={!unreadCount}>Mark all read</button></div>
            <div className="notification-list">
              {notifications.length ? notifications.map((item) => <Link key={item.id} className={`notification-item${readIds.includes(item.id) ? " read" : ""}`} to={pagePath(item.target)} onClick={() => { markRead(item.id); setIsOpen(false); }}><span className="notification-dot" aria-hidden="true" /><span className="notification-copy"><strong>{item.title}</strong><small>{item.detail}</small></span><i className="fa-solid fa-chevron-right" aria-hidden="true" /></Link>) : <p className="notification-empty">No notifications right now.</p>}
            </div>
          </section>}
        </div>
      </div>
    </header>
  );
}
