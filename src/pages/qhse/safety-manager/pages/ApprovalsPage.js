import React from "react";
import { RL, ROLE, WF, roleAt, stepAt, isOpen } from "../stores/data";
import { Badge, TableBody } from "../components/Views";
import { showRecordDetails } from "../components/RecordDetailsModal";

const DEMO_PENDING = [
  {
    id: "SM-2026-061",
    type: "Risk Assessment",
    color: "gold",
    description: "RA-006 Working at height — painting (High 12)",
    vessel: "MV Crystal Bay",
    requestor: "Safety Supt.",
    amount: "—",
    date: "Apr 28",
    formId: "m-risk",
    relatedId: "RA-2026-006",
  },
  {
    id: "BUD-2026-060",
    type: "Budget",
    color: "brand",
    description: "PPE replenishment — coveralls, gloves, harnesses",
    vessel: "MV Sea Venture",
    requestor: "Fleet Safety Off.",
    amount: "$6,800",
    date: "Apr 27",
    formId: "f-appr-spend",
  },
  {
    id: "SM-2026-059",
    type: "CAPA Closure",
    color: "teal",
    description: "CAPA-2026-019 — mooring snap-back zone marking",
    vessel: "MV Sea Venture",
    requestor: "Vessel Master",
    amount: "—",
    date: "Apr 26",
    formId: "f-capa-close",
  },
  {
    id: "SM-2026-058",
    type: "Training",
    color: "purple",
    description: "Enclosed space rescue refresher — 8 crew",
    vessel: "MV Oceanic Pride",
    requestor: "Safety Supt.",
    amount: "$12,400",
    date: "Apr 22",
    formId: "f-appr-spend",
  },
  {
    id: "SM-2026-057",
    type: "Inspection Report",
    color: "blue",
    description: "INSP-086 Quarterly safety — report approval",
    vessel: "MT Global Horizon",
    requestor: "Fleet Safety Off.",
    amount: "—",
    date: "Apr 20",
    formId: "f-insp-signoff",
    relatedId: "INSP-2026-086",
  },
];

const DEMO_FORWARDED = [
  {
    id: "SM-2026-055",
    description:
      "Emergency liferaft replacement — MV Crystal Bay (above limit)",
    amount: "$28,000",
    date: "Apr 26",
    dpaRef: "DPA-2026-034",
  },
  {
    id: "SM-2026-052",
    description: "SMS-035 Hot Work Procedure revision (policy change)",
    amount: "—",
    date: "Apr 19",
    dpaRef: "DPA-2026-029",
  },
];

const DEMO_DECIDED = [
  {
    id: "SM-2026-050",
    description: "Fire hose replacement — MT Pacific Star ($3,200)",
    decision: "Approved",
    color: "green",
    date: "Apr 15",
    remarks: "Class-approved supplier only",
  },
  {
    id: "SM-2026-048",
    description: "RA-004 Heavy weather navigation",
    decision: "Approved w/ controls",
    color: "green",
    date: "Apr 12",
    remarks: "Add speed-reduction trigger at BF7",
  },
  {
    id: "SM-2026-046",
    description: "Extra gym equipment ($4,500)",
    decision: "Rejected",
    color: "red",
    date: "Apr 08",
    remarks: "Welfare budget — route to HR Director",
  },
];

// Page content extracted from the supplied HTML to preserve its layout.
export default function ApprovalsPage({ page, tabs, setTabs, store, actions }) {
  const records = new Map(store.recs.map((record) => [record.id, record]));
  const pendingIds = new Set(DEMO_PENDING.map((record) => record.id));
  const budgetRecords = store.recs.filter((record) => record.wf === "WF-BUD" && !pendingIds.has(record.id));
  const reviewId = (entry) => {
    const id = entry.relatedId || entry.id;
    const short = id.replace(/^(RA|INSP)-2026-/, "$1-");
    return records.has(id) ? id : records.has(short) ? short : undefined;
  };
  const budgetStatus = (record) => {
    const open = isOpen(record);
    const color = !open ? record.status === "Closed" ? "green" : "red" : record.status === "Returned" ? "gold" : "blue";
    return (
      <div className="approval-step">
        <Badge color={color}>{open && record.status !== "Returned" ? "Step " + (record.idx + 1) + "/" + WF[record.wf].steps.length : record.status}</Badge>
        {open && <div className="muted">{stepAt(record)[1]} · {RL[roleAt(record)] || roleAt(record)}</div>}
      </div>
    );
  };
  return (
    <div
      className={"screen" + (page === "approvals" ? " active" : "")}
      id="s-approvals"
    >
      <div className="sh">
        <div>
          <h2>{"Approvals"}</h2>
          <div className="sub">
            {
              "Items requiring Safety Manager authorization — budget authority ≤ $15,000"
            }
          </div>
        </div>
      </div>
      <div className="al al-w">
        <i className="fa-solid fa-scale-balanced"></i>
        {
          " Items above $15,000 or involving SMS policy changes cannot be approved here — use "
        }
        <strong>{"Escalate to DPA"}</strong>
        {"."}
      </div>
      <div className="tabs">
        <button
          className={
            "tb" +
            ((tabs["app-panels"] || "tp-app-pend") === "tp-app-pend"
              ? " active"
              : "")
          }
          onClick={(event) =>
            setTabs((t) => ({ ...t, ["app-panels"]: "tp-app-pend" }))
          }
        >
          {"Pending (" + DEMO_PENDING.length + ")"}
        </button>
        <button
          className={
            "tb" +
            ((tabs["app-panels"] || "tp-app-pend") === "tp-app-fwd"
              ? " active"
              : "")
          }
          onClick={(event) =>
            setTabs((t) => ({ ...t, ["app-panels"]: "tp-app-fwd" }))
          }
        >
          {"Forwarded to DPA (" + DEMO_FORWARDED.length + ")"}
        </button>
        <button
          className={
            "tb" +
            ((tabs["app-panels"] || "tp-app-pend") === "tp-app-done"
              ? " active"
              : "")
          }
          onClick={(event) =>
            setTabs((t) => ({ ...t, ["app-panels"]: "tp-app-done" }))
          }
        >
          {"Decided"}
        </button>
      </div>
      <div className="tab-panels" id="app-panels">
        <div
          className={
            "tp" +
            ((tabs["app-panels"] || "tp-app-pend") === "tp-app-pend"
              ? " active"
              : "")
          }
          id="tp-app-pend"
        >
          <div className="tw">
            <table id="tbl-appr">
              <thead>
                <tr>
                  <th>{"ID"}</th>
                  <th>{"Type"}</th>
                  <th>{"Description"}</th>
                  <th>{"Vessel"}</th>
                  <th>{"Requestor"}</th>
                  <th>{"Amount"}</th>
                  <th>{"Date"}</th>
                  <th>{"Actions"}</th>
                </tr>
              </thead>
              <TableBody
                tableId="tbl-appr"
                cols={8}
                paginated={false}
                store={store}
                actions={actions}
              >
                {budgetRecords.map((record) => {
                  const canAct = isOpen(record) && roleAt(record) === ROLE;
                  return (
                    <tr key={record.id}>
                      <td><strong>{record.id}</strong>{budgetStatus(record)}</td>
                      <td><Badge color="brand">Budget</Badge></td>
                      <td>{record.title}</td>
                      <td>{record.vessel}</td>
                      <td>{RL[record.by] || record.by}</td>
                      <td>{Number(record.data.amt || 0).toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 })}</td>
                      <td>{record.created}</td>
                      <td>
                        <button type="button" className={"tbtn sm" + (canAct ? " pri" : "")}
                          onClick={(event) => canAct
                            ? record.idx === 2
                              ? actions.openForm("f-appr-spend", event.currentTarget, record.id)
                              : actions.openRec(record.id, event.currentTarget)
                            : actions.showTrail(record.id)}
                        >{canAct ? "Act" : "View"}</button>
                      </td>
                    </tr>
                  );
                })}
                {DEMO_PENDING.map((record) => {
                  const rowKey = "tbl-appr:" + record.id;
                  const decision = store.ui.decisions[rowKey];
                  const linkedId = reviewId(record);
                  const linked = records.get(linkedId);
                  const showView = decision || (linked?.wf === "WF-BUD" && (!isOpen(linked) || roleAt(linked) !== ROLE));
                  return (
                  <tr data-row-key={rowKey} key={record.id}>
                    <td>{record.id}{record.id.startsWith("BUD-") && records.has(record.id) && budgetStatus(records.get(record.id))}</td>
                    <td>
                      <Badge color={record.color}>{record.type}</Badge>
                    </td>
                    <td>{record.description}</td>
                    <td>{record.vessel}</td>
                    <td>{record.requestor}</td>
                    <td>{record.amount}</td>
                    <td>{record.date}</td>
                    <td>
                      {decision && <><Badge color={decision[1]}>{decision[0]}</Badge>{" "}</>}
                      {showView ? (
                        <button type="button" className="tbtn sm" onClick={(event) => {
                          if (linkedId) actions.showTrail(linkedId);
                          else showRecordDetails(actions, event, {
                            id: record.id,
                            historicalTable: true,
                            fields: {
                              ID: record.id,
                              Type: <Badge color={record.color}>{record.type}</Badge>,
                              Description: record.description,
                              Vessel: record.vessel,
                              Requestor: record.requestor,
                              Amount: record.amount,
                              Date: record.date,
                            },
                          });
                        }}>View</button>
                      ) : <button
                        type="button"
                        className={record.formId === "m-risk" ? "tbtn" : "tbtn pri sm"}
                        onClick={(event) =>
                          actions.openForm(record.formId, event.currentTarget, reviewId(record))
                        }
                      >
                        Review
                      </button>}
                    </td>
                  </tr>
                  );
                })}
              </TableBody>
            </table>
          </div>
        </div>
        <div
          className={
            "tp" +
            ((tabs["app-panels"] || "tp-app-pend") === "tp-app-fwd"
              ? " active"
              : "")
          }
          id="tp-app-fwd"
        >
          <div className="tw">
            <table>
              <thead>
                <tr>
                  <th>{"ID"}</th>
                  <th>{"Description"}</th>
                  <th>{"Amount"}</th>
                  <th>{"Forwarded"}</th>
                  <th>{"DPA Ref"}</th>
                  <th>{"Status"}</th>
                  <th>{"Action"}</th>
                </tr>
              </thead>
              <tbody>
                {DEMO_FORWARDED.map((record) => (
                  <tr key={record.id}>
                    <td>{record.id}</td>
                    <td>{record.description}</td>
                    <td>{record.amount}</td>
                    <td>{record.date}</td>
                    <td>{record.dpaRef}</td>
                    <td>
                      <Badge color="gold">Awaiting DPA</Badge>
                    </td>
                    <td>
                      <button
                        type="button"
                        className="tbtn sm"
                        onClick={(event) =>
                          showRecordDetails(actions, event, {
                            id: record.id,
                            historicalTable: true,
                            fields: {
                              ID: record.id,
                              Description: record.description,
                              Amount: record.amount,
                              Forwarded: record.date,
                              "DPA Ref": record.dpaRef,
                              Status: <Badge color="gold">Awaiting DPA</Badge>,
                            },
                          })
                        }
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div
          className={
            "tp" +
            ((tabs["app-panels"] || "tp-app-pend") === "tp-app-done"
              ? " active"
              : "")
          }
          id="tp-app-done"
        >
          <div className="tw">
            <table>
              <thead>
                <tr>
                  <th>{"ID"}</th>
                  <th>{"Description"}</th>
                  <th>{"Decision"}</th>
                  <th>{"Date"}</th>
                  <th>{"Remarks"}</th>
                  <th>{"Action"}</th>
                </tr>
              </thead>
              <tbody>
                {DEMO_DECIDED.map((record) => (
                  <tr key={record.id}>
                    <td>{record.id}</td>
                    <td>{record.description}</td>
                    <td>
                      <Badge color={record.color}>{record.decision}</Badge>
                    </td>
                    <td>{record.date}</td>
                    <td>{record.remarks}</td>
                    <td>
                      <button
                        type="button"
                        className="tbtn sm"
                        onClick={(event) =>
                          showRecordDetails(actions, event, {
                            id: record.id,
                            historicalTable: true,
                            fields: {
                              ID: record.id,
                              Description: record.description,
                              Decision: <Badge color={record.color}>{record.decision}</Badge>,
                              Date: record.date,
                              Remarks: record.remarks,
                            },
                          })
                        }
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
