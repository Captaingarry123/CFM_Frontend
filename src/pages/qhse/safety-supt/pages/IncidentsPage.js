import { useFormModal } from "../stores/FormModalContext";
import ScreenHeader from "../../shared/components/ScreenHeader";
import EmptyTable from "../components/common/EmptyTable";

export default function IncidentsPage() {
  const { openForm } = useFormModal();
  return (
    <div className="screen active">
      <ScreenHeader
        title="Incidents"
        sub="Fleet incidents — view (classification is done by the Fleet Safety Officer, appointment by the Safety Manager)"
      >
        <button
          type="button"
          className="tbtn pri"
          onClick={() => openForm("f-inc")}
        >
          <i className="fa-solid fa-plus" aria-hidden="true" /> Incident Report
        </button>
      </ScreenHeader>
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
