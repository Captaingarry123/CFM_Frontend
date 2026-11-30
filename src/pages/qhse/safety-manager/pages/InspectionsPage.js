import React from "react";
import { ROLE, RL, WF, isOpen, roleAt, stepAt } from "../stores/data";
import { TableBody, StaticRow } from "../components/Views";
import { showRecordDetails } from "../components/RecordDetailsModal";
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
  store,
  actions,
}) {
  const records = new Map(store.recs.filter((record) => record.wf === "WF-INSP").map((record) => [record.id, record]));
  const showReport = (event, inspection) => showRecordDetails(actions, event, {
    id: inspection.id,
    historicalTable: true,
    fields: {
      ID: inspection.id,
      Vessel: inspection.vessel,
      Type: inspection.type,
      Inspector: inspection.inspector,
      Date: formatInspectionDate(inspection.date),
      Port: inspection.port,
      Findings: inspection.findings,
      Critical: inspection.critical,
      Status: <span className={"b " + (inspection.status === "Closed" ? "b-green" : "b-blue")}>{inspection.status}</span>,
    },
  });
  const inspectionAction = (record) => {
    const canAct = isOpen(record) && roleAt(record) === ROLE;
    return (
      <button type="button" className={"tbtn sm" + (canAct ? " pri" : "")}
        onClick={(event) => canAct ? actions.openRec(record.id, event.currentTarget) : actions.showTrail(record.id)}>
        {canAct ? "Act" : "View"}
      </button>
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
            paginated={false}
            store={store}
            actions={actions}
            renderAddedCell={(row, index) => {
              const record = records.get(row.id);
              if (!record) return;
              if (index === 8) return <InspectionStatus record={record} />;
              if (index === 9) return inspectionAction(record);
            }}
          >
            {INSPECTIONS.map((inspection) => {
              const record = records.get(inspection.id) || records.get(inspection.id.replace("INSP-", "INSP-2026-"));
              const canReview = record?.idx === 4 && isOpen(record) && roleAt(record) === ROLE;
              return (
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
                  {record ? <InspectionStatus record={record} /> : <span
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
                  </span>}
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
                      onClick={(event) => {
                        if (record) {
                          actions.showTrail(record.id, "INSP-090 — Record, Submissions & History");
                        } else {
                          showReport(event, inspection);
                        }
                      }}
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
                  {inspection.id === "INSP-086" && (canReview ? (
                    <button
                      type="button"
                      className="tbtn pri sm"
                      onClick={() =>
                        actions.openForm("f-insp-signoff", null, record.id)
                      }
                    >
                      {"Review"}
                    </button>
                  ) : record && inspectionAction(record))}
                </td>
              </StaticRow>
              );
            })}
              </TableBody>
        </table>
      </div>
    </div>
  );
}

function InspectionStatus({ record }) {
  if (!isOpen(record)) {
    return <span className={"b " + (record.status === "Closed" ? "b-green" : "b-red")}>{record.status}</span>;
  }
  const role = roleAt(record);
  return (
    <>
      {record.status === "Returned" && <span className="b b-gold">Returned</span>}{" "}
      <span className="b b-blue">Step {record.idx + 1}/{WF[record.wf].steps.length}</span>
      <div className="muted inspection-step">{stepAt(record)[1].split(" — ")[0]} · {RL[role] || role}</div>
    </>
  );
}
