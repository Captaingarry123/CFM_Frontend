import ScreenHeader from "../../shared/components/ScreenHeader";
import { WorkflowsContent } from "../components/common/PageContent";

export default function WorkflowsPage() {
  return (
    <div className="screen active">
      <ScreenHeader title="Safety Workflows" sub="Your steps are highlighted" />
      <WorkflowsContent />
    </div>
  );
}
