import React from "react";
import { Inbox } from "../components/Views";

export default function InboxPage({ page, actions }) {
  return (
    <div
      className={"screen" + (page === "inbox" ? " active" : "")}
      id="s-inbox"
    >
      <div className="sh">
        <div>
          <h2>{"Live Inbox"}</h2>
          <div className="sub">
            {
              "Records routed to you from every Safety Division portal. Click a reference for its audit trail."
            }
          </div>
        </div>
      </div>
      <Inbox actions={actions} />
    </div>
  );
}
