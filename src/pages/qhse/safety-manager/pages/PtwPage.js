import React from "react";
import { Badge, TableBody, StaticRow } from "../components/Views";
import { showRecordDetails } from "../components/RecordDetailsModal";

const PERMITS = [
  ["PTW-CB-0412", "MV Crystal Bay", "Enclosed Space", "red", "No. 3 DB tank", "C. Officer", "Apr 28 18:00", "Missing", "red", "Active", "brand"],
  ["PTW-PS-0288", "MT Pacific Star", "Enclosed Space", "red", "Cargo tank 2P", "C. Officer", "Apr 28 16:00", "Uploaded", "green", "Active", "brand"],
  ["PTW-GH-0197", "MT Global Horizon", "Hot Work", "gold", "Pump room", "C. Engineer", "Apr 28 17:00", "Uploaded", "green", "Active", "brand"],
  ["PTW-OP-0341", "MV Oceanic Pride", "Working Aloft", "blue", "Foremast", "C. Officer", "Apr 28 12:00", "N/A", null, "Overdue Closure", "gold"],
];

export default function PtwPage({ page, store, actions }) {
  return (
    <div className={"screen" + (page === "ptw" ? " active" : "")} id="s-ptw">
      <div className="sh">
        <div>
          <h2>{"Permit to Work — Oversight"}</h2>
          <div className="sub">
            {
              "Permits are issued on board by the Master; shore monitors high-risk permits and compliance"
            }
          </div>
        </div>
        <div className="sh-actions">
          <button
            className="tbtn pri"
            onClick={(event) =>
              actions.openForm("f-ptw-review", event.currentTarget)
            }
          >
            <i className="fa-solid fa-clipboard-list"></i>
            {" Weekly PTW Review"}
          </button>
        </div>
      </div>
      <div className="kpi-row">
        <div className="kpi">
          <div className="kl">{"Active Permits"}</div>
          <div className="kv">{"7"}</div>
          <div className="kd">{"Across 4 vessels"}</div>
        </div>
        <div className="kpi">
          <div className="kl">{"Hot Work"}</div>
          <div className="kv" style={{ color: "var(--gold)" }}>
            {"2"}
          </div>
          <div className="kd">{"Shore notified"}</div>
        </div>
        <div className="kpi">
          <div className="kl">{"Enclosed Space"}</div>
          <div className="kv" style={{ color: "var(--danger)" }}>
            {"3"}
          </div>
          <div className="kd">{"1 without gas log upload"}</div>
        </div>
        <div className="kpi">
          <div className="kl">{"PTW Compliance (30d)"}</div>
          <div className="kv" style={{ color: "var(--success)" }}>
            {"96%"}
          </div>
          <div className="kd">{"2 late closures"}</div>
        </div>
      </div>
      <div className="tw">
        <table id="tbl-ptw">
          <thead>
            <tr>
              <th>{"Permit"}</th>
              <th>{"Vessel"}</th>
              <th>{"Type"}</th>
              <th>{"Location"}</th>
              <th>{"Issued By"}</th>
              <th>{"Valid Until"}</th>
              <th>{"Gas Log"}</th>
              <th>{"Status"}</th>
              <th>{"Action"}</th>
            </tr>
          </thead>
          <TableBody
            tableId="tbl-ptw"
            cols={9}
            paginated={false}
            store={store}
            actions={actions}
          >
            {PERMITS.map(([id, vessel, type, typeColor, location, issuer, validUntil, gasLog, gasColor, status, statusColor]) => {
              const fields = {
                Permit: id,
                Vessel: vessel,
                Type: <Badge color={typeColor}>{type}</Badge>,
                Location: location,
                "Issued By": issuer,
                "Valid Until": validUntil,
                "Gas Log": gasColor ? <Badge color={gasColor}>{gasLog}</Badge> : gasLog,
                Status: <Badge color={statusColor}>{status}</Badge>,
              };
              return (
                <StaticRow key={id} rowKey={"tbl-ptw:" + id} store={store}>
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
