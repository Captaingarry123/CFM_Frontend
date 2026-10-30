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
export default function SettingsPage({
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
      className={"screen" + (page === "settings" ? " active" : "")}
      id="s-settings"
    >
      <div className="sh">
        <div>
          <h2>{"Settings & Access"}</h2>
          <div className="sub">
            {"Your permissions, notifications and delegation"}
          </div>
        </div>
      </div>
      <div className="tabs">
        <button
          className={
            "tb" +
            ((tabs["set-panels"] || "tp-set-acc") === "tp-set-acc"
              ? " active"
              : "")
          }
          onClick={(event) =>
            setTabs((t) => ({ ...t, ["set-panels"]: "tp-set-acc" }))
          }
        >
          {"My Access (RBAC)"}
        </button>
        <button
          className={
            "tb" +
            ((tabs["set-panels"] || "tp-set-acc") === "tp-set-notif"
              ? " active"
              : "")
          }
          onClick={(event) =>
            setTabs((t) => ({ ...t, ["set-panels"]: "tp-set-notif" }))
          }
        >
          {"Notifications"}
        </button>
        <button
          className={
            "tb" +
            ((tabs["set-panels"] || "tp-set-acc") === "tp-set-deleg"
              ? " active"
              : "")
          }
          onClick={(event) =>
            setTabs((t) => ({ ...t, ["set-panels"]: "tp-set-deleg" }))
          }
        >
          {"Delegation"}
        </button>
      </div>
      <div className="tab-panels" id="set-panels">
        <div
          className={
            "tp" +
            ((tabs["set-panels"] || "tp-set-acc") === "tp-set-acc"
              ? " active"
              : "")
          }
          id="tp-set-acc"
        >
          <div className="card">
            <div className="ch">
              <h3>{"Safety Manager (L4) — Access Matrix"}</h3>
              <span className="b b-gray">{"Managed by DPA · read only"}</span>
            </div>
            <div className="tw">
              <table>
                <thead>
                  <tr>
                    <th>{"Module"}</th>
                    <th>{"Access"}</th>
                    <th>{"Notes"}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>{"Incidents, near misses, observations"}</td>
                    <td>
                      <span className="acc full">{"FULL"}</span>
                    </td>
                    <td>{"Fleet-wide"}</td>
                  </tr>
                  <tr>
                    <td>{"Risk assessments"}</td>
                    <td>
                      <span className="acc appr">{"APPROVE"}</span>
                    </td>
                    <td>{"Score ≥ 20 also needs DPA"}</td>
                  </tr>
                  <tr>
                    <td>{"Drills, PTW, LSA/FFA, safety training"}</td>
                    <td>
                      <span className="acc full">{"FULL"}</span>
                    </td>
                    <td>{"—"}</td>
                  </tr>
                  <tr>
                    <td>{"Safety CAPA"}</td>
                    <td>
                      <span className="acc full">{"FULL"}</span>
                    </td>
                    <td>{"NCR register owned by QHSE Manager"}</td>
                  </tr>
                  <tr>
                    <td>{"Budget"}</td>
                    <td>
                      <span className="acc appr">{"APPROVE ≤ $15K"}</span>
                    </td>
                    <td>{"Above → DPA / MD"}</td>
                  </tr>
                  <tr>
                    <td>{"SMS documents"}</td>
                    <td>
                      <span className="acc view">{"VIEW + PROPOSE"}</span>
                    </td>
                    <td>{"DPA approves revisions"}</td>
                  </tr>
                  <tr>
                    <td>{"PSC, vetting"}</td>
                    <td>
                      <span className="acc view">{"VIEW"}</span>
                    </td>
                    <td>{"Owned by PSC / Vetting Coordinators"}</td>
                  </tr>
                  <tr>
                    <td>{"Environmental (MARPOL, CII)"}</td>
                    <td>
                      <span className="acc view">{"VIEW"}</span>
                    </td>
                    <td>{"Owned by Env. Compliance Officer"}</td>
                  </tr>
                  <tr>
                    <td>{"Users & roles admin"}</td>
                    <td>
                      <span className="acc hid">{"HIDDEN"}</span>
                    </td>
                    <td>{"DPA only"}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
        <div
          className={
            "tp" +
            ((tabs["set-panels"] || "tp-set-acc") === "tp-set-notif"
              ? " active"
              : "")
          }
          id="tp-set-notif"
        >
          <div className="card">
            <div className="toggle-row">
              <span>{"Serious incident reported (immediate)"}</span>
              <div
                className={
                  "toggle" + ((toggles["toggle-53"] ?? true) ? " on" : "")
                }
                onClick={(event) =>
                  setToggles((t) => ({
                    ...t,
                    ["toggle-53"]: !(t["toggle-53"] ?? true),
                  }))
                }
              ></div>
            </div>
            <div className="toggle-row">
              <span>{"High-risk RA submitted for approval"}</span>
              <div
                className={
                  "toggle" + ((toggles["toggle-54"] ?? true) ? " on" : "")
                }
                onClick={(event) =>
                  setToggles((t) => ({
                    ...t,
                    ["toggle-54"]: !(t["toggle-54"] ?? true),
                  }))
                }
              ></div>
            </div>
            <div className="toggle-row">
              <span>{"CAPA overdue"}</span>
              <div
                className={
                  "toggle" + ((toggles["toggle-55"] ?? true) ? " on" : "")
                }
                onClick={(event) =>
                  setToggles((t) => ({
                    ...t,
                    ["toggle-55"]: !(t["toggle-55"] ?? true),
                  }))
                }
              ></div>
            </div>
            <div className="toggle-row">
              <span>{"PSC safety item routed to me"}</span>
              <div
                className={
                  "toggle" + ((toggles["toggle-56"] ?? true) ? " on" : "")
                }
                onClick={(event) =>
                  setToggles((t) => ({
                    ...t,
                    ["toggle-56"]: !(t["toggle-56"] ?? true),
                  }))
                }
              ></div>
            </div>
            <div className="toggle-row">
              <span>{"Drill overdue on any vessel"}</span>
              <div
                className={
                  "toggle" + ((toggles["toggle-57"] ?? true) ? " on" : "")
                }
                onClick={(event) =>
                  setToggles((t) => ({
                    ...t,
                    ["toggle-57"]: !(t["toggle-57"] ?? true),
                  }))
                }
              ></div>
            </div>
            <div className="toggle-row">
              <span>{"Daily safety digest email"}</span>
              <div
                className={
                  "toggle" + ((toggles["toggle-58"] ?? false) ? " on" : "")
                }
                onClick={(event) =>
                  setToggles((t) => ({
                    ...t,
                    ["toggle-58"]: !(t["toggle-58"] ?? false),
                  }))
                }
              ></div>
            </div>
          </div>
        </div>
        <div
          className={
            "tp" +
            ((tabs["set-panels"] || "tp-set-acc") === "tp-set-deleg"
              ? " active"
              : "")
          }
          id="tp-set-deleg"
        >
          <div className="card">
            <InfoDisclosure>
              {
                " When on leave, approvals up to $5,000 can be delegated to the Safety Superintendent. Items above that go to the DPA."
              }
            </InfoDisclosure>
            <div className="fg">
              <div className="fgroup">
                <label>{"Delegate To"}</label>
                <select className="fc">
                  <option>{"David Chen — Safety Superintendent"}</option>
                  <option>{"DPA — Suresh Menon"}</option>
                </select>
              </div>
              <div className="fgroup">
                <label>{"From"}</label>
                <input className="fc" type="date" />
              </div>
              <div className="fgroup">
                <label>{"To"}</label>
                <input className="fc" type="date" />
              </div>
            </div>
            <div style={{ marginTop: "14px" }}>
              <button
                className="tbtn pri"
                onClick={(event) =>
                  actions.openForm("f-deleg", event.currentTarget)
                }
              >
                <i className="fa-solid fa-save"></i>
                {" Save Delegation"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
