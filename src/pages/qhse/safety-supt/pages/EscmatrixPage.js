import ScreenHeader from "../../shared/components/ScreenHeader";
import { MatrixContent } from "../components/common/PageContent";

export default function EscmatrixPage() {
  return (
    <div className="screen active">
      <ScreenHeader
        title="Escalation Matrix"
        sub="Notification times, SLA auto-escalation, severity and authority"
      />
      <MatrixContent />
    </div>
  );
}
