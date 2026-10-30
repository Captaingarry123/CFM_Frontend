import React from "react";
import { TITLES, ROLE, roleAt, isOpen } from "../stores/data";
import {
  Workflows,
  EscalationMatrix,
  Inbox,
  Tasks,
  TableBody,
  StaticRow,
} from "../components/Views";
// Page content extracted from the supplied HTML to preserve its layout.
export default function InboxPage({
  page,
  navigate,
  tabs,
  setTabs,
  toggles,
  setToggles,
  store,
  actions,
  contentRef,
  sidebarOpen,
  setSidebarOpen,
}) {
  return (
    <div
      className={"screen" + (page === "inbox" ? " active" : "")}
      id="s-inbox"
    >
      <div className="sh">
        <div>
          <h2>{"Live Inbox"}</h2>
          <div className="sub">
            {
              "Records routed to you from every Safety Division portal. Click a reference for its audit trail."
            }
          </div>
        </div>
        <div className="sh-actions">
          <button
            className="tbtn"
            type="button"
            onClick={actions.runSlaCheck}
          >
            <i className="fa-solid fa-stopwatch" aria-hidden="true" />
            {" Run SLA Check"}
          </button>
        </div>
      </div>
      <Inbox actions={actions} />
    </div>
  );
}
