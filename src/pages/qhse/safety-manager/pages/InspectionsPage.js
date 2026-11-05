import React from "react";
import { TableBody, StaticRow } from "../components/Views";
const INSPECTIONS = [
  {
    id: "INSP-091",
    vessel: "MV Crystal Bay",
    type: "Pre-PSC Safety Readiness",
    inspector: "David Chen",
    date: "2026-05-01",
    port: "Singapore",
    findings: "—",
    critical: "—",
    status: "Planned",
  },
  {
    id: "INSP-090",
    vessel: "MT Global Horizon",
    type: "Enclosed Space Focus",
    inspector: "Ahmad Hassan",
    date: "2026-05-28",
    port: "Jebel Ali",
    findings: "—",
    critical: "—",
    status: "Planned",
  },
  {
    id: "INSP-088",
    vessel: "MV Oceanic Pride",
    type: "DPA Visit (joint)",
    inspector: "DPA + Safety Mgr",
    date: "2026-04-20",
    port: "Shanghai",
    findings: "6",
    critical: "1",
    status: "Closed",
  },
  {
    id: "INSP-086",
    vessel: "MT Global Horizon",
    type: "Quarterly Safety",
    inspector: "Ahmad Hassan",
    date: "2026-03-30",
    port: "Fujairah",
    findings: "2",
    critical: "0",
    status: "Submitted",
  },
];

function formatInspectionDate(date) {
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
  });
}

export default function InspectionsPage({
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
  const showReport = (event, inspection) => {
    actions.showDetails(
      {
        title: `${inspection.id} — Inspection Report`,
        fields: [
          { label: "VESSEL", value: inspection.vessel },
          { label: "TYPE", value: inspection.type },
          { label: "INSPECTOR", value: inspection.inspector },
          { label: "DATE", value: formatInspectionDate(inspection.date) },
          { label: "PORT", value: inspection.port },
          { label: "FINDINGS", value: inspection.findings },
          { label: "CRITICAL FINDINGS", value: inspection.critical },
          { label: "STATUS", value: inspection.status },
        ],
      },
      event.currentTarget,
    );
  };

  return (
    <div
      className={"screen" + (page === "inspections" ? " active" : "")}
      id="s-inspections"
    >
      <div className="sh">
        <div>
          <h2>{"Vessel Safety Inspections"}</h2>
          <div className="sub">
            {
              "Shore safety inspections — planned by Safety Manager, carried out by Superintendent / Fleet Safety Officer"
            }
          </div>
        </div>
        <div className="sh-actions">
          <button
            className="tbtn pri"
            onClick={(event) =>
              actions.openForm("m-inspection", event.currentTarget)
            }
          >
            <i className="fa-solid fa-plus"></i>
            {" Schedule Inspection"}
          </button>
        </div>
      </div>
      <div className="tw">
        <table id="tbl-insp">
          <thead>
            <tr>
              <th>{"ID"}</th>
              <th>{"Vessel"}</th>
              <th>{"Type"}</th>
              <th>{"Inspector"}</th>
              <th>{"Date"}</th>
              <th>{"Port"}</th>
              <th>{"Findings"}</th>
              <th>{"Critical"}</th>
              <th>{"Status"}</th>
              <th>{"Actions"}</th>
            </tr>
          </thead>
          <TableBody
            tableId="tbl-insp"
            cols={10}
            store={store}
            actions={actions}
          >
            {INSPECTIONS.map((inspection) => (
              <StaticRow
                key={inspection.id}
                rowKey={`tbl-insp:${inspection.id}`}
                store={store}
              >
                <td>{inspection.id}</td>
                <td>{inspection.vessel}</td>
                <td>{inspection.type}</td>
                <td>{inspection.inspector}</td>
                <td>{formatInspectionDate(inspection.date)}</td>
                <td>{inspection.port}</td>
                <td>{inspection.findings}</td>
                <td>{inspection.critical}</td>
                <td>
                  <span
                    className={
                      "b " +
                      (inspection.status === "Closed"
                        ? "b-green"
                        : inspection.status === "Submitted"
                          ? "b-gold"
                          : "b-blue")
                    }
                  >
                    {inspection.status}
                  </span>
                </td>
                <td>
                  {inspection.id === "INSP-091" && (
                    <button
                      type="button"
                      className="tbtn"
                      onClick={(event) =>
                        actions.openForm("m-assign", event.currentTarget)
                      }
                    >
                      {"Reassign"}
                    </button>
                  )}
                  {inspection.id === "INSP-090" && (
                    <button
                      type="button"
                      className="tbtn"
                      onClick={() =>
                        actions.showTrail(
                          "INSP-2026-090",
                          "INSP-090 — Record, Submissions & History",
                        )
                      }
                    >
                      {"Edit"}
                    </button>
                  )}
                  {inspection.id === "INSP-088" && (
                    <button
                      type="button"
                      className="tbtn"
                      onClick={(event) => showReport(event, inspection)}
                    >
                      {"Report"}
                    </button>
                  )}
                  {inspection.id === "INSP-086" && (
                    <button
                      type="button"
                      className="tbtn pri sm"
                      onClick={(event) =>
                        actions.openForm("f-insp-signoff", event.currentTarget)
                      }
                    >
                      {"Review"}
                    </button>
                  )}
                </td>
              </StaticRow>
            ))}
              </TableBody>
        </table>
      </div>
    </div>
  );
}
