import ScreenHeader from "../../shared/components/ScreenHeader";
import EmptyTable from "../components/common/EmptyTable";

export default function InspectionsPage() {
  return (
    <div className="screen active">
      <ScreenHeader
        title="Vessel Inspections"
        sub="Planned by the Safety Manager — you inspect and report within 7 days"
      />
      <EmptyTable
        id="tbl-insp"
        columns={[
          "ID",
          "Vessel",
          "Type",
          "Inspector",
          "Date",
          "Port",
          "Findings",
          "Major",
          "Status",
          "Action",
        ]}
      />
    </div>
  );
}
