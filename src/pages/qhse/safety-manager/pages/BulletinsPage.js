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
import { showRecordDetails } from "../components/RecordDetailsModal";
// Page content extracted from the supplied HTML to preserve its layout.
export default function BulletinsPage({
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
      className={"screen" + (page === "bulletins" ? " active" : "")}
      id="s-bulletins"
    >
      <div className="sh">
        <div>
          <h2>{"Safety Bulletins & Campaigns"}</h2>
          <div className="sub">
            {
              "Fleet-wide safety alerts, lessons learned and campaigns — vessels must acknowledge"
            }
          </div>
        </div>
        <div className="sh-actions">
          <button
            className="tbtn pri"
            onClick={(event) =>
              actions.openForm("m-bulletin", event.currentTarget)
            }
          >
            <i className="fa-solid fa-plus"></i>
            {" New Bulletin"}
          </button>
        </div>
      </div>
      <div className="tw">
        <table id="tbl-bul">
          <thead>
            <tr>
              <th>{"Ref"}</th>
              <th>{"Type"}</th>
              <th>{"Title"}</th>
              <th>{"Issued"}</th>
              <th>{"Vessels"}</th>
              <th>{"Acknowledged"}</th>
              <th>{"Status"}</th>
                  <th>{"Action"}</th>
                </tr>
              </thead>
              <TableBody
                tableId="tbl-bul"
                cols={8}
                store={store}
                actions={actions}
              >
                <StaticRow rowKey="tbl-bul:SB-2026-015" store={store}>
                  <td>{"SB-2026-015"}</td><td><span className="b b-blue">{"Lessons Learned"}</span></td><td>{"Pilot ladder securing — NM-2026-090"}</td><td>{"—"}</td><td>{"All"}</td><td>{"—"}</td><td><span className="b b-gold">{"Draft"}</span></td>
                  <td>
                    <button className="tbtn pri sm" onClick={(event) => actions.openForm("f-bul-approve", event.currentTarget)}>{"Approve Draft"}</button>{" "}
                    <button type="button" className="tbtn sm" onClick={(event) => showRecordDetails(actions, event, { id: "SB-2026-015", fields: { Type: "Lessons Learned", Title: "Pilot ladder securing — NM-2026-090", Issued: "—", Vessels: "All", Acknowledged: "—", Status: "Draft" } })}>{"View"}</button>
                  </td>
                </StaticRow>
                <StaticRow rowKey="tbl-bul:SB-2026-014" store={store}>
                  <td>{"SB-2026-014"}</td><td><span className="b b-red">{"Safety Alert"}</span></td><td>{"Enclosed space — atmosphere testing is mandatory"}</td><td>{"Apr 27"}</td><td>{"All"}</td><td>{"3 / 5"}</td><td><span className="b b-gold">{"Awaiting 2"}</span></td>
                  <td><button type="button" className="tbtn sm" onClick={(event) => showRecordDetails(actions, event, { id: "SB-2026-014", fields: { Type: "Safety Alert", Title: "Enclosed space — atmosphere testing is mandatory", Issued: "Apr 27", Vessels: "All", Acknowledged: "3 / 5", Status: "Awaiting 2" } })}>{"View"}</button></td>
                </StaticRow>
                <StaticRow rowKey="tbl-bul:SB-2026-013" store={store}>
                  <td>{"SB-2026-013"}</td><td><span className="b b-blue">{"Lessons Learned"}</span></td><td>{"Mooring snap-back — INC-2026-036"}</td><td>{"Apr 20"}</td><td>{"All"}</td><td>{"5 / 5"}</td><td><span className="b b-green">{"Closed"}</span></td>
                  <td><button type="button" className="tbtn sm" onClick={(event) => showRecordDetails(actions, event, { id: "SB-2026-013", fields: { Type: "Lessons Learned", Title: "Mooring snap-back — INC-2026-036", Issued: "Apr 20", Vessels: "All", Acknowledged: "5 / 5", Status: "Closed" } })}>{"View"}</button></td>
                </StaticRow>
                <StaticRow rowKey="tbl-bul:SC-2026-02" store={store}>
                  <td>{"SC-2026-02"}</td><td><span className="b b-purple">{"Campaign"}</span></td><td>{"Q2 Working at Height campaign"}</td><td>{"Apr 01"}</td><td>{"All"}</td><td>{"5 / 5"}</td><td><span className="b b-teal">{"Running to Jun 30"}</span></td>
                  <td><button type="button" className="tbtn sm" onClick={(event) => showRecordDetails(actions, event, { id: "SC-2026-02", fields: { Type: "Campaign", Title: "Q2 Working at Height campaign", Issued: "Apr 01", Vessels: "All", Acknowledged: "5 / 5", Status: "Running to Jun 30" } })}>{"View"}</button></td>
                </StaticRow>
              </TableBody>
        </table>
      </div>
    </div>
  );
}
