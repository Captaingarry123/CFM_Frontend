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
export default function PscReadyPage({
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
      className={"screen" + (page === "psc-ready" ? " active" : "")}
      id="s-psc-ready"
    >
      <div className="sh">
        <div>
          <h2>{"PSC Readiness — Safety Items"}</h2>
          <div className="sub">
            {
              "Safety-scope deficiencies from the PSC Coordinator — you own LSA/FFA/drill/ISM safety items"
            }
          </div>
        </div>
      </div>
      <InfoDisclosure>
          <strong>{"Owned by PSC Coordinator (QHSE Division)."}</strong>
          {
            " This view shows only safety-related items routed to you. You have view access to the full PSC record."
          }
      </InfoDisclosure>
      <div className="tw">
        <table>
          <thead>
            <tr>
              <th>{"Vessel"}</th>
              <th>{"Next Port"}</th>
              <th>{"MOU"}</th>
              <th>{"ETA"}</th>
              <th>{"Risk Profile"}</th>
              <th>{"Safety Item"}</th>
              <th>{"Detainable?"}</th>
              <th>{"Owner"}</th>
              <th>{"Status"}</th>
            </tr>
          </thead>
          <tbody>
                <StaticRow rowKey="tbl-psc-ready-0:MV Crystal Bay" store={store}><td style={{ fontWeight: "600" }}>{"MV Crystal Bay"}</td><td>{"Singapore"}</td><td>{"Tokyo MOU"}</td><td>{"May 01"}</td><td><span className="b b-red">{"High Risk Ship"}</span></td><td>{"Galley fire extinguishers overdue service"}</td><td><span className="b b-red">{"Yes"}</span></td><td>{"Vessel Master"}</td><td><span className="b b-blue">{"In Progress"}</span></td></StaticRow>
                <StaticRow rowKey="tbl-psc-ready-0:MV Crystal Bay" store={store}><td style={{ fontWeight: "600" }}>{"MV Crystal Bay"}</td><td>{"Singapore"}</td><td>{"Tokyo MOU"}</td><td>{"May 01"}</td><td><span className="b b-red">{"High Risk Ship"}</span></td><td>{"MOB drill due Apr 28"}</td><td><span className="b b-gold">{"Possible"}</span></td><td>{"Vessel Master"}</td><td><span className="b b-gold">{"Scheduled"}</span></td></StaticRow>
                <StaticRow rowKey="tbl-psc-ready-0:MV Oceanic Pride" store={store}><td style={{ fontWeight: "600" }}>{"MV Oceanic Pride"}</td><td>{"Shanghai"}</td><td>{"Tokyo MOU"}</td><td>{"May 02"}</td><td><span className="b b-gold">{"Standard"}</span></td><td>{"Fire door self-closer defective"}</td><td><span className="b b-gold">{"Possible"}</span></td><td>{"Technical Supt."}</td><td><span className="b b-blue">{"Spares ordered"}</span></td></StaticRow>
                <StaticRow rowKey="tbl-psc-ready-0:MT Pacific Star" store={store}><td style={{ fontWeight: "600" }}>{"MT Pacific Star"}</td><td>{"Singapore"}</td><td>{"Tokyo MOU"}</td><td>{"Apr 30"}</td><td><span className="b b-green">{"Low Risk Ship"}</span></td><td>{"None open"}</td><td>{"—"}</td><td>{"—"}</td><td><span className="b b-green">{"Ready"}</span></td></StaticRow>
              </tbody>
        </table>
      </div>
    </div>
  );
}
