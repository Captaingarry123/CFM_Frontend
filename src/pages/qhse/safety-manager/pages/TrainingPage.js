import React from "react";
import { TITLES, ROLE, roleAt, isOpen } from "../stores/data";
import {
  Workflows,
  EscalationMatrix,
  Inbox,
  Tasks,
  TableBody,
  StaticRow,
  InfoDisclosure,
} from "../components/Views";
// Page content extracted from the supplied HTML to preserve its layout.
export default function TrainingPage({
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
      className={"screen" + (page === "training" ? " active" : "")}
      id="s-training"
    >
      <div className="sh">
        <div>
          <h2>{"Safety Training"}</h2>
          <div className="sub">
            {
              "Safety-critical competencies — gaps sent to Crewing / HR for booking"
            }
          </div>
        </div>
      </div>
      <InfoDisclosure>
        {
          " Certificates are synced from the Crewing portals. You set safety training requirements; Crewing books courses."
        }
      </InfoDisclosure>
      <div className="tw">
        <table>
          <thead>
            <tr>
              <th>{"Crew"}</th>
              <th>{"Rank"}</th>
              <th>{"Vessel"}</th>
              <th>{"BST"}</th>
              <th>{"AFF"}</th>
              <th>{"Enclosed Space"}</th>
              <th>{"Medical First Aid"}</th>
              <th>{"Gap"}</th>
              <th>{"Action"}</th>
            </tr>
          </thead>
          <tbody>
                <StaticRow rowKey="tbl-training-0:John Santos" store={store}><td>{"John Santos"}</td><td>{"C. Officer"}</td><td>{"MV Oceanic Pride"}</td><td><span className="b b-red">{"Exp. May 12"}</span></td><td><span className="b b-green">{"Valid"}</span></td><td><span className="b b-green">{"Valid"}</span></td><td><span className="b b-green">{"Valid"}</span></td><td>{"1"}</td><td><button className="tbtn gold sm" onClick={(event) => actions.openForm("f-train-req", event.currentTarget)}>{"Set Requirement"}</button></td></StaticRow>
                <StaticRow rowKey="tbl-training-0:Wei Zhang" store={store}><td>{"Wei Zhang"}</td><td>{"C. Engineer"}</td><td>{"MT Pacific Star"}</td><td><span className="b b-green">{"Valid"}</span></td><td><span className="b b-green">{"Valid"}</span></td><td><span className="b b-green">{"Valid"}</span></td><td><span className="b b-red">{"Exp. Jun 02"}</span></td><td>{"1"}</td><td><button className="tbtn gold sm" onClick={(event) => actions.openForm("f-train-req", event.currentTarget)}>{"Set Requirement"}</button></td></StaticRow>
                <StaticRow rowKey="tbl-training-0:8 deck crew" store={store}><td>{"8 deck crew"}</td><td>{"Mixed"}</td><td>{"MV Oceanic Pride"}</td><td><span className="b b-green">{"Valid"}</span></td><td><span className="b b-green">{"Valid"}</span></td><td><span className="b b-gold">{"Refresher"}</span></td><td><span className="b b-green">{"Valid"}</span></td><td>{"8"}</td><td><span className="b b-blue">{"SM-2026-058 pending"}</span></td></StaticRow>
              </tbody>
        </table>
      </div>
    </div>
  );
}
