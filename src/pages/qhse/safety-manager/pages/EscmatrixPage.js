import React from "react";
import { EscalationMatrix } from "../components/Views";

export default function EscmatrixPage({ page }) {
  return (
    <div
      className={"screen" + (page === "escmatrix" ? " active" : "")}
      id="s-escmatrix"
    >
      <div className="sh">
        <div>
          <h2>{"Escalation Matrix"}</h2>
          <div className="sub">
            {
              "Notification times, auto-escalation on SLA breach, severity definitions and approval authority by level"
            }
          </div>
        </div>
      </div>
      <EscalationMatrix />
    </div>
  );
}
