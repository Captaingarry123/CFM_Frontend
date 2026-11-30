import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useFormModal } from "../../stores/FormModalContext";
import { pagePath } from "../../shared/navigation";
import { escalationStorageKey, useEscalationStore } from "../../shared/services/escalationService";
import { RecordTrail } from "../../pages/EscalationPage";
import "./Header.css";

export default function Header({ title, sidebarOpen, onToggleSidebar, theme, onToggleTheme }) {
  const { openForm } = useFormModal();
  const { native, records, refresh, readNotifications } = useEscalationStore();
  const [shownNotes, setShownNotes] = useState(null);
  const [viewed, setViewed] = useState(null);
  const [readError, setReadError] = useState(false);
  const bell = useRef(null);
  const nextTheme = theme === "dark" ? "light" : "dark";
  const notifications = (native.notes || []).filter(({ to }) => to?.includes("SUPT"));
  const unread = notifications.filter(({ read }) => !read?.includes("SUPT")).length;

  useEffect(() => {
    const sync = (event) => { if (!event.key || event.key === escalationStorageKey) refresh(); };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, [refresh]);

  const close = () => {
    setShownNotes(null);
    setViewed(null);
    bell.current?.focus();
  };
  const showNotifications = () => {
    refresh();
    const notes = useEscalationStore.getState().native.notes || [];
    setShownNotes(notes.filter(({ to }) => to?.includes("SUPT")));
    setReadError(false);
    try { readNotifications(); }
    catch { setReadError(true); }
  };
  const selected = viewed && native.recs.find(({ id }) => id === viewed);
  const selectedEscalation = selected && records.find(({ id }) => id === selected.id);
  return <>
    <header id="topbar" className="superintendent-topbar">
      <button type="button" className="tbtn menu-toggle" aria-label="Toggle navigation" aria-expanded={sidebarOpen}
        aria-controls="sb" onClick={onToggleSidebar}><i className="fa-solid fa-bars" aria-hidden="true" /></button>
      <div id="pg-title"><i className={`fa-solid ${title.icon} ic`} aria-hidden="true" /><span>{title.label}</span></div>
      <div className="header-actions">
        <button type="button" className="tbtn theme-toggle" onClick={onToggleTheme} aria-label={`Switch to ${nextTheme} mode`}
          title={`Switch to ${nextTheme} mode`}><i className={`fa-solid ${theme === "dark" ? "fa-sun" : "fa-moon"}`} aria-hidden="true" /></button>
        <Link className="tbtn pri" to={pagePath("inbox")}><i className="fa-solid fa-inbox" aria-hidden="true" /> Live Inbox</Link>
        <button type="button" className="tbtn orange" onClick={() => openForm("m-escalate")}>
          <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true" /> Escalate
        </button>
        <button ref={bell} type="button" className="tbtn superintendent-bell" aria-label={`Notifications${unread ? `, ${unread} unread` : ""}`}
          aria-haspopup="dialog" aria-expanded={Boolean(shownNotes)} onClick={showNotifications} title="Notifications">
          <i className="fa-solid fa-bell" aria-hidden="true" />
          {unread > 0 && <span className="nb" aria-hidden="true">{unread}</span>}
        </button>
      </div>
    </header>
    {shownNotes && !selected && <div className="modal-overlay open topbar-notification-overlay" onClick={close}>
      <section className="modal show psc-reference-modal topbar-notifications" role="dialog" aria-modal="true"
        aria-labelledby="topbar-notification-title" onClick={(event) => event.stopPropagation()}
        onKeyDown={(event) => { if (event.key === "Escape") close(); }}>
        <div className="mhdr"><h3 id="topbar-notification-title"><i className="fa-solid fa-bell" aria-hidden="true" /> Notifications</h3></div>
        <div className="mbody">
          {readError && <p role="alert">Read status could not be saved.</p>}
          {shownNotes.length ? shownNotes.map(({ ref, text, time, read }, index) => <div
            className={`topbar-note${read?.includes("SUPT") ? "" : " unread"}`} key={`${ref}-${time}-${index}`}>
            <span className="topbar-note-icon"><i className={`fa-solid ${/detention|detainable/i.test(text) ? "fa-triangle-exclamation" : "fa-bell"}`} aria-hidden="true" /></span>
            <div><div className="topbar-note-text">{native.recs.some(({ id }) => id === ref) && <>
              <button type="button" className="lnk topbar-note-ref" onClick={() => setViewed(ref)}>{ref}</button> — </>}{text}</div>
              <div className="topbar-note-time">{time}</div>
            </div>
          </div>) : <p className="muted topbar-note-empty">No notifications</p>}
        </div>
        <div className="mfoot"><div className="route"><i className="fa-solid fa-circle-info" aria-hidden="true" />
          Notifications are for information — actions arrive in your Live Inbox.</div>
          <button autoFocus type="button" className="tbtn" onClick={close}>Close</button>
        </div>
      </section>
    </div>}
    {selected && <RecordTrail entry={selectedEscalation ? { record: selectedEscalation } : { related: selected }}
      records={records} onClose={close} onEscalate={(id) => { close(); openForm("m-escalate", id); }} />}
  </>;
}
