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
export default function EscmatrixPage({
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
      className={"screen" + (page === "escmatrix" ? " active" : "")}
      id="s-escmatrix"
    >
      <div className="sh">
        <div>
          <h2>{"Escalation Matrix"}</h2>
          <div className="sub">
            {
              "Notification times, auto-escalation on SLA breach, severity definitions and approval authority by level"
            }
          </div>
        </div>
      </div>
      <EscalationMatrix actions={actions} />
    </div>
  );
}
