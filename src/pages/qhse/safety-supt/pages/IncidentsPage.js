import ScreenHeader from "../../shared/components/ScreenHeader";
import EmptyTable from "../components/common/EmptyTable";

export default function IncidentsPage() {
  return (
    <div className="screen active">
      <ScreenHeader
        title="Incidents"
        sub="Fleet incidents — view (classification is done by the Fleet Safety Officer, appointment by the Safety Manager)"
      />
      <EmptyTable
        id="tbl-inc"
        columns={[
          "ID",
          "Date",
          "Vessel",
          "Type",
          "Severity",
          "Reported By",
          "Description",
          "Status",
          "Action",
        ]}
      />
    </div>
  );
}
