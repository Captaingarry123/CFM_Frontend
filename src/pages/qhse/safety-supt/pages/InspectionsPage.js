import { useFormModal } from "../stores/FormModalContext";
import ScreenHeader from "../../shared/components/ScreenHeader";
import EmptyTable from "../components/common/EmptyTable";

export default function InspectionsPage() {
  const { openForm } = useFormModal();
  return (
    <div className="screen active">
      <ScreenHeader
        title="Vessel Inspections"
        sub="Planned by the Safety Manager — you inspect and report within 7 days"
      >
        <button
          type="button"
          className="tbtn pri"
          onClick={() => openForm("f-insp")}
        >
          <i className="fa-solid fa-plus" aria-hidden="true" /> Inspection
          Report
        </button>
      </ScreenHeader>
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
