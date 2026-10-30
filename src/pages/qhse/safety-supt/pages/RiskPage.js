import ScreenHeader from "../../shared/components/ScreenHeader";
import EmptyTable from "../components/common/EmptyTable";

export default function RiskPage() {
  return (
    <div className="screen active">
      <ScreenHeader
        title="RA Technical Review"
        sub="Step 4 · 48h — below 12 you approve; 12 or above you recommend to the Safety Manager"
      />
      <EmptyTable
        id="tbl-ra"
        columns={[
          "RA ID",
          "Vessel",
          "Task",
          "L × S",
          "Score",
          "Stage",
          "Action",
        ]}
      />
    </div>
  );
}
