import React from "react";
import { ROLE, RL, WF, isOpen, roleAt, stepAt } from "../stores/data";
import { showRecordDetails } from "../components/RecordDetailsModal";
import RichText from "../components/RichText";

const HEADERS = ["Ref", "Type", "Title", "Issued", "Vessels", "Acknowledged", "Status", "Action"];
const BULLETINS = [
  ["SB-2026-015", "Lessons Learned", "blue", "Pilot ladder securing — NM-2026-090", "—", "—", "Draft", "gray"],
  ["SB-2026-014", "Safety Alert", "red", "Enclosed space — atmosphere testing is mandatory", "Apr 27", "3 / 5", "Awaiting 2", "gold"],
  ["SB-2026-013", "Lessons Learned", "blue", "Mooring snap-back — INC-2026-036", "Apr 20", "5 / 5", "Closed", "green"],
  ["SC-2026-02", "Campaign", "purple", "Q2 Working at Height campaign", "Apr 01", "5 / 5", "Running to Jun 30", "teal"],
];

function BulletinStatus({ record, children }) {
  if (!record) return children;
  if (record.status === "Closed") return <span className="b b-green">Closed</span>;
  if (record.status === "Rejected") return <span className="b b-red">Rejected</span>;
  const step = stepAt(record)[1].split(" — ")[0];
  const role = roleAt(record);
  return (
    <>
      {record.status === "Returned" && <span className="b b-gold">Returned</span>}{" "}
      <span className="b b-blue">Step {record.idx + 1}/{WF[record.wf].steps.length}</span>
      <div className="muted bulletin-step">{step} · {RL[role] || role}</div>
    </>
  );
}

export default function BulletinsPage({ page, store, actions }) {
  const records = new Map(store.recs.filter((record) => record.wf === "WF-BUL").map((record) => [record.id, record]));
  const added = store.ui.rows["tbl-bul"] || [];
  const viewRecord = (record) =>
    isOpen(record) && roleAt(record) === ROLE ? (
      <button type="button" className="tbtn pri sm" onClick={(event) => actions.openRec(record.id, event.currentTarget)}>Act</button>
    ) : (
      <button type="button" className="tbtn sm" onClick={() => actions.showTrail(record.id)}>View</button>
    );

  return (
    <div className={"screen" + (page === "bulletins" ? " active" : "")} id="s-bulletins">
      <div className="sh">
        <div>
          <h2>Safety Bulletins &amp; Campaigns</h2>
          <div className="sub">Fleet-wide safety alerts, lessons learned and campaigns — vessels must acknowledge</div>
        </div>
        <div className="sh-actions">
          <button type="button" className="tbtn pri" onClick={(event) => actions.openForm("m-bulletin", event.currentTarget)}>
            <i className="fa-solid fa-plus" aria-hidden="true" /> New Bulletin
          </button>
        </div>
      </div>
      <div className="tw">
        <table id="tbl-bul">
          <thead><tr>{HEADERS.map((header) => <th key={header}>{header}</th>)}</tr></thead>
          <tbody>
            {added.map(({ id, cells }) => {
              const record = records.get(id);
              return (
                <tr key={id} className="newrow">
                  {cells.slice(0, 6).map((cell, index) => <td key={index}><RichText html={cell} actions={actions} /></td>)}
                  <td><BulletinStatus record={record}><RichText html={cells[6]} actions={actions} /></BulletinStatus></td>
                  <td>{record && viewRecord(record)}</td>
                </tr>
              );
            })}
            {BULLETINS.map(([id, type, color, title, issued, acknowledged, status, statusColor]) => {
              const record = records.get(id);
              const canApprove = id === "SB-2026-015" && record && isOpen(record) && record.idx === 1 && roleAt(record) === ROLE;
              return (
                <tr key={id} data-row-key={`tbl-bul:${id}`}>
                  <td>{id}</td>
                  <td><span className={`b b-${color}`}>{type}</span></td>
                  <td>{title}</td>
                  <td>{issued}</td>
                  <td>All</td>
                  <td>{acknowledged}</td>
                  <td>
                    {canApprove ? (
                      <button type="button" className="tbtn pri sm" onClick={(event) => actions.openForm("f-bul-approve", event.currentTarget)}>Approve Draft</button>
                    ) : (
                      <BulletinStatus record={record}><span className={`b b-${statusColor}`}>{status}</span></BulletinStatus>
                    )}
                  </td>
                  <td>
                    {record && !canApprove && viewRecord(record)}
                    {id === "SB-2026-013" && !record && (
                      <button type="button" className="tbtn sm" onClick={(event) => showRecordDetails(actions, event, {
                        id,
                        fields: { Type: type, Title: title, Issued: issued, Vessels: "All", Acknowledged: acknowledged, Status: status },
                      })}>View</button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
