import ScreenHeader from "../../shared/components/ScreenHeader";
import EmptyTable from "../components/common/EmptyTable";

export default function InvestigationsPage() {
  return (
    <div className="screen active">
      <ScreenHeader
        title="Investigations"
        sub="Appointed by the Safety Manager (Step 4 · 14 days, Serious 30 days)"
      />
      <EmptyTable
        id="tbl-inv"
        columns={[
          "Ref",
          "Incident",
          "Vessel",
          "Method",
          "Root Cause",
          "Submitted",
          "Status",
          "Action",
        ]}
      />
    </div>
  );
}
