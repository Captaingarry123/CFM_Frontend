import React from "react";
import LiveInboxScreen from "../../../../features/inbox/LiveInboxScreen";
import { Inbox } from "../components/Views";

export default function InboxPage({ page, actions }) {
  return (
    <div
      className={"screen" + (page === "inbox" ? " active" : "")}
      id="s-inbox"
    >
      {page === "inbox" ? <LiveInboxScreen /> : null}
      <div className="sh">
        <div>
          <h2>Sample records</h2>
          <div className="sub">
            For trying out the workflow. They are kept in this browser only and are not saved to the server.
          </div>
        </div>
      </div>
      <Inbox actions={actions} />
    </div>
  );
}
