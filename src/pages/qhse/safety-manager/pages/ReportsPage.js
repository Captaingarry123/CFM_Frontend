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
export default function ReportsPage({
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
      className={"screen" + (page === "reports" ? " active" : "")}
      id="s-reports"
    >
      <div className="sh">
        <div>
          <h2>{"Reports"}</h2>
          <div className="sub">
            {
              "Safety reports — monthly report goes to DPA and feeds the Management Review"
            }
          </div>
        </div>
        <div className="sh-actions">
          <button
            className="tbtn pri"
            onClick={(event) =>
              actions.openForm("m-report", event.currentTarget)
            }
          >
            <i className="fa-solid fa-plus"></i>
            {" Generate Report"}
          </button>
        </div>
      </div>
      <div className="report-cards">
        <div className="req-card report-card">
          <div className="report-card-title">
            <i
              className="fa-solid fa-chart-line"
              style={{ color: "var(--brand)", marginRight: "6px" }}
            ></i>
            {"Monthly Fleet Safety Report"}
          </div>
          <div
            className="muted"
            style={{ fontSize: "10.5px", margin: "4px 0 10px" }}
          >
            {"To DPA · due 5th of each month · April due May 05"}
          </div>
          <button
            className="tbtn pri"
            onClick={(event) =>
              actions.openForm("m-report", event.currentTarget)
            }
          >
            {"Generate"}
          </button>
        </div>
        <div className="req-card report-card">
          <div className="report-card-title">
            <i
              className="fa-solid fa-magnifying-glass"
              style={{ color: "var(--brand)", marginRight: "6px" }}
            ></i>
            {"Incident Investigation Pack"}
          </div>
          <div
            className="muted"
            style={{ fontSize: "10.5px", margin: "4px 0 10px" }}
          >
            {"RCA, timeline, CAPA, lessons learned"}
          </div>
          <button
            className="tbtn"
            onClick={(event) =>
              actions.openForm("m-report", event.currentTarget)
            }
          >
            {"Generate"}
          </button>
        </div>
        <div className="req-card report-card">
          <div className="report-card-title">
            <i
              className="fa-solid fa-users-rectangle"
              style={{ color: "var(--brand)", marginRight: "6px" }}
            ></i>
            {"Management Review Input"}
          </div>
          <div
            className="muted"
            style={{ fontSize: "10.5px", margin: "4px 0 10px" }}
          >
            {"Quarterly · MR-2026-Q2 on May 20"}
          </div>
          <button
            className="tbtn"
            onClick={(event) =>
              actions.openForm("m-report", event.currentTarget)
            }
          >
            {"Generate"}
          </button>
        </div>
      </div>
    </div>
  );
}
