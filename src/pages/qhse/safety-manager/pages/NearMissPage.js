import React from "react";
import { Badge, TableBody } from "../components/Views";
import { showRecordDetails } from "../components/RecordDetailsModal";
import { ROLE, RL, WF, isOpen, roleAt, stepAt } from "../stores/data";

const REPORTS = [
  ["NM-2026-089", "Apr 27", "MV Oceanic Pride", "Fall from Height", true, "AB Seaman", "Unsecured scaffolding during painting"],
  ["NM-2026-088", "Apr 26", "MT Pacific Star", "Enclosed Space", true, "3rd Officer", "Entry without atmosphere testing"],
  ["NM-2026-087", "Apr 25", "MV Crystal Bay", "Lifting Ops", false, "Bosun", "Crane wire showing wear — near snap"],
  ["NM-2026-086", "Apr 24", "MV Sea Venture", "Mooring", false, "C. Officer", "Snap-back zone violation during mooring"],
  ["NM-2026-084", "Apr 21", "MT Global Horizon", "Enclosed Space", false, "Pumpman", "Gas detector calibration overdue before entry"],
];

function NearMissStatus({ record, high }) {
  if (!record) return <Badge color={high ? "blue" : "green"}>{high ? "In Progress" : "Addressed"}</Badge>;
  if (!isOpen(record)) return <Badge color={record.status === "Closed" ? "green" : "red"}>{record.status}</Badge>;
  const role = roleAt(record);
  return (
    <>
      {record.status === "Returned" && <Badge color="gold">Returned</Badge>}{" "}
      <Badge color="blue">Step {record.idx + 1}/{WF[record.wf].steps.length}</Badge>
      <div className="muted near-miss-step">{stepAt(record)[1].split(" — ")[0]} · {RL[role] || role}</div>
    </>
  );
}

export default function NearMissPage({ page, store, actions }) {
  const records = new Map(store.recs.filter((record) => record.wf === "WF-NM").map((record) => [record.id, record]));
  const knownIds = new Set([...REPORTS.map(([id]) => id), ...(store.ui.rows["tbl-nm"] || []).map((row) => row.id)]);
  const live = [...records.values()].filter((record) => !knownIds.has(record.id)).sort((a, b) => b.id.localeCompare(a.id));
  return (
    <div
      className={"screen" + (page === "near-miss" ? " active" : "")}
      id="s-near-miss"
    >
      <div className="sh">
        <div>
          <h2>{"Near Miss Reports"}</h2>
          <div className="sub">
            {
              "Trend analysis and follow-up — reporting culture target ≥ 10 per vessel per month"
            }
          </div>
        </div>
        <div className="sh-actions">
          <button
            className="tbtn"
            onClick={(event) =>
              actions.openForm("m-bulletin", event.currentTarget)
            }
          >
            <i className="fa-solid fa-bullhorn"></i>
            {" Lessons Learned Bulletin"}
          </button>
        </div>
      </div>
      <div className="kpi-row">
        <div className="kpi">
          <div className="kl">{"Reports (30 days)"}</div>
          <div className="kv">{"36"}</div>
          <div className="kd">{"Fleet of 5 vessels"}</div>
        </div>
        <div className="kpi">
          <div className="kl">{"Per Vessel / Month"}</div>
          <div className="kv" style={{ color: "var(--gold)" }}>
            {"7.2"}
          </div>
          <div className="kd">{"Target ≥ 10"}</div>
        </div>
        <div className="kpi">
          <div className="kl">{"High Potential"}</div>
          <div className="kv" style={{ color: "var(--danger)" }}>
            {"2"}
          </div>
          <div className="kd">{"Both need investigation"}</div>
        </div>
        <div className="kpi">
          <div className="kl">{"Lowest Reporter"}</div>
          <div className="kv" style={{ fontSize: "18px" }}>
            {"MV Crystal Bay"}
          </div>
          <div className="kd">{"3 reports in 30 days"}</div>
        </div>
      </div>
      <div className="tw">
        <table id="tbl-nm">
          <thead>
            <tr>
              <th>{"ID"}</th>
              <th>{"Date"}</th>
              <th>{"Vessel"}</th>
              <th>{"Category"}</th>
              <th>{"Potential"}</th>
              <th>{"Reported By"}</th>
              <th>{"Description"}</th>
              <th>{"Status"}</th>
              <th>{"Action"}</th>
            </tr>
          </thead>
          <TableBody
            tableId="tbl-nm"
            cols={9}
            paginated={false}
            store={store}
            actions={actions}
          >
            {live.map((record) => {
              const canAct = isOpen(record) && roleAt(record) === ROLE;
              return (
              <tr key={record.id}>
                <td><strong>{record.id}</strong></td>
                <td>{record.created?.replace(/^(\d{2}) ([A-Za-z]{3})$/, "$2 $1") || "—"}</td>
                <td>{record.vessel}</td>
                <td>{record.data.cat || "—"}</td>
                <td><Badge color={/High|Major|Critical/i.test(record.data.pot) ? "red" : "gold"}>{record.data.pot || "—"}</Badge></td>
                <td>{record.data.rep || RL[record.by] || record.by}</td>
                <td>{record.data.desc || record.title}</td>
                <td><NearMissStatus record={record} /></td>
                <td>
                  <button type="button" className={"tbtn sm" + (canAct ? " pri" : "")}
                    onClick={(event) => canAct ? actions.openRec(record.id, event.currentTarget) : actions.showTrail(record.id)}>
                    {canAct ? "Act" : "View"}
                  </button>
                </td>
              </tr>
              );
            })}
            {REPORTS.map(([id, date, vessel, category, high, reporter, description]) => {
              const record = records.get(id);
              const rowKey = "tbl-nm:" + id;
              const decision = store.ui.decisions[rowKey];
              const fields = {
                ID: id,
                Date: date,
                Vessel: vessel,
                Category: category,
                Potential: <Badge color={high ? "red" : "gold"}>{high ? "High" : "Medium"}</Badge>,
                "Reported By": reporter,
                Description: description,
                Status: <NearMissStatus record={record} high={high} />,
              };
              const canDecide = high && !decision && (!record || (isOpen(record) && roleAt(record) === ROLE));
              return (
                <tr key={id} data-row-key={rowKey}>
                  {Object.entries(fields).map(([label, value]) => <td key={label}>{value}</td>)}
                  <td>
                    {canDecide ? (
                      <button type="button" className="tbtn pri" onClick={(event) => actions.openForm("f-nm-decide", event.currentTarget)}>Decide</button>
                    ) : (
                      <>
                        {decision && <Badge color={decision[1]}>{decision[0]}</Badge>}{" "}
                        <button type="button" className="tbtn" onClick={(event) =>
                          record ? actions.showTrail(id) : showRecordDetails(actions, event, { id, historicalTable: true, fields })
                        }>View</button>
                      </>
                    )}
                  </td>
                </tr>
              );
            })}
          </TableBody>
        </table>
      </div>
    </div>
  );
}
