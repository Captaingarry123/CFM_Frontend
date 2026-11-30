import React from "react";
import { Badge, TableBody, StaticRow } from "../components/Views";
import { showRecordDetails } from "../components/RecordDetailsModal";
import { RL, WF, isOpen, roleAt, stepAt } from "../stores/data";

const OBSERVATIONS = [
  ["OBS-312", "Apr 27", "MV Oceanic Pride", "PPE", false, "Vessel Safety Officer", "No hard hat in cargo area", "Corrected on spot, toolbox talk"],
  ["OBS-311", "Apr 26", "MT Pacific Star", "Housekeeping", true, "C. Officer", "Excellent engine room cleanliness", "Positive feedback"],
  ["OBS-310", "Apr 25", "MV Crystal Bay", "Lifting", false, "Bosun", "Sling not inspected before use", "Corrected, crew briefed"],
  ["OBS-309", "Apr 24", "MV Sea Venture", "Navigation", true, "Master", "Bridge team communication excellent on arrival", "Commendation logged"],
];

function ObservationType({ safe }) {
  return <Badge color={safe ? "green" : "red"}>{safe ? "Safe" : "Unsafe"}</Badge>;
}

export default function ObservationsPage({ page, store, actions }) {
  const savedRows = new Set((store.ui.rows["tbl-obs"] || []).map((row) => row.id));
  const live = store.recs.filter((record) => record.wf === "WF-OBS" && !savedRows.has(record.id));

  return (
    <div
      className={"screen" + (page === "observations" ? " active" : "")}
      id="s-observations"
    >
      <div className="sh">
        <div>
          <h2>{"Safety Observations"}</h2>
          <div className="sub">
            {
              "Behavior-based safety — safe vs unsafe acts logged by vessel crew"
            }
          </div>
        </div>
      </div>
      <div className="kpi-row">
        <div className="kpi">
          <div className="kl">{"Observations (YTD)"}</div>
          <div className="kv">{"312"}</div>
          <div className="kd">{"+18% vs target"}</div>
        </div>
        <div className="kpi">
          <div className="kl">{"Safe Behaviours"}</div>
          <div className="kv" style={{ color: "var(--success)" }}>
            {"78%"}
          </div>
          <div className="kd">{"72% last quarter"}</div>
        </div>
        <div className="kpi">
          <div className="kl">{"Top Unsafe Category"}</div>
          <div className="kv" style={{ fontSize: "18px" }}>
            {"PPE"}
          </div>
          <div className="kd">{"31% of unsafe acts"}</div>
        </div>
      </div>
      <div className="tw">
        <table id="tbl-obs">
          <thead>
            <tr>
              <th>{"ID"}</th>
              <th>{"Date"}</th>
              <th>{"Vessel"}</th>
              <th>{"Category"}</th>
              <th>{"Type"}</th>
              <th>{"Observer"}</th>
              <th>{"Description"}</th>
              <th>{"Action Taken"}</th>
              <th>{"Action"}</th>
            </tr>
          </thead>
          <TableBody
            tableId="tbl-obs"
            cols={9}
            paginated={false}
            store={store}
            actions={actions}
          >
            {live.map((record) => (
              <tr key={record.id}>
                <td>
                  <strong>{record.id}</strong>
                  <div className="observation-step">
                    <Badge color={isOpen(record) ? "blue" : "green"}>
                      {isOpen(record) ? "Step " + (record.idx + 1) + "/" + WF[record.wf].steps.length : record.status}
                    </Badge>
                    {isOpen(record) && <div className="muted">{stepAt(record)[1]} · {RL[roleAt(record)]}</div>}
                  </div>
                </td>
                <td>{record.data.date || record.created?.split(",")[0].replace(/^(\d{2}) ([A-Za-z]{3})$/, "$2 $1") || "—"}</td>
                <td>{record.vessel}</td>
                <td>{record.data.cat || "—"}</td>
                <td><ObservationType safe={record.data.type === "Safe act"} /></td>
                <td>{record.data.obs || RL[record.by] || record.by}</td>
                <td>{record.data.desc || record.title}</td>
                <td>{record.data.act || "—"}</td>
                <td><button type="button" className="tbtn sm" onClick={() => actions.showTrail(record.id)}>View</button></td>
              </tr>
            ))}
            {OBSERVATIONS.map(([id, date, vessel, category, safe, observer, description, actionTaken]) => {
              const fields = {
                ID: id,
                Date: date,
                Vessel: vessel,
                Category: category,
                Type: <ObservationType safe={safe} />,
                Observer: observer,
                Description: description,
                "Action Taken": actionTaken,
              };
              return (
                <StaticRow key={id} rowKey={"tbl-obs:" + id} store={store}>
                  {Object.entries(fields).map(([label, value]) => <td key={label}>{value}</td>)}
                  <td>
                    <button type="button" className="tbtn sm" onClick={(event) =>
                      showRecordDetails(actions, event, { id, historicalTable: true, fields })
                    }>View</button>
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
