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
export default function WorkflowsPage({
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
      className={"screen" + (page === "workflows" ? " active" : "")}
      id="s-workflows"
    >
      <div className="sh">
        <div>
          <h2>{"Safety Workflows"}</h2>
          <div className="sub">
            {
              "Every safety process step by step — who acts, in what order, within what time. Steps you own are highlighted."
            }
          </div>
        </div>
      </div>
      <Workflows actions={actions} />
    </div>
  );
}
