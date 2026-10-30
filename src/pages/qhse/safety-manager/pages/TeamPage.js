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
export default function TeamPage({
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
    <div className={"screen" + (page === "team" ? " active" : "")} id="s-team">
      <div className="sh">
        <div>
          <h2>{"My Team & Tasks"}</h2>
          <div className="sub">
            {"Assign → Acknowledge → Close Out → Verify & Close"}
          </div>
        </div>
        <div className="sh-actions">
          <button
            className="tbtn pri"
            onClick={(event) =>
              actions.openForm("m-assign", event.currentTarget)
            }
          >
            <i className="fa-solid fa-user-plus"></i>
            {" Assign Task"}
          </button>
        </div>
      </div>
      <div className="team-profile-grid">
        <div className="wl">
          <div className="ava" style={{ background: "#1a8fe3" }}>
            {"DC"}
          </div>
          <div className="team-profile-info">
            <div className="wn">{"David Chen"}</div>
            <div className="wr">{"Safety Superintendent · L3 · ≤ $5,000"}</div>
            <div className="pb team-profile-progress">
              <div className="pf r" style={{ width: "90%" }}></div>
            </div>
          </div>
        </div>
        <div className="wl">
          <div className="ava" style={{ background: "#0fc4b5" }}>
            {"AH"}
          </div>
          <div className="team-profile-info">
            <div className="wn">{"Ahmad Hassan"}</div>
            <div className="wr">{"Fleet Safety Officer · L2 · ≤ $1,000"}</div>
            <div className="pb team-profile-progress">
              <div className="pf o" style={{ width: "60%" }}></div>
            </div>
          </div>
        </div>
        <div className="wl">
          <div className="ava" style={{ background: "#8e44ad" }}>
            {"MS"}
          </div>
          <div className="team-profile-info">
            <div className="wn">{"Maria Santos"}</div>
            <div className="wr">{"Safety Assistant · L1 · View / data entry"}</div>
            <div className="pb team-profile-progress">
              <div className="pf g" style={{ width: "40%" }}></div>
            </div>
          </div>
        </div>
      </div>
      <Tasks actions={actions} />
    </div>
  );
}
