import ScreenHeader from "../../shared/components/ScreenHeader";
import { InboxContent } from "../components/common/PageContent";

export default function InboxPage() {
  return (
    <div className="screen active">
      <ScreenHeader
        title="Live Inbox"
        sub="Records routed to you from every Safety Division portal. Click a reference for its full audit trail."
      />
      <InboxContent />
    </div>
  );
}
