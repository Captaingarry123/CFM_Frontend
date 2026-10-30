import { useFormModal } from "../stores/FormModalContext";
import ScreenHeader from "../../shared/components/ScreenHeader";
import EmptyTable from "../components/common/EmptyTable";

export default function CapaPage() {
  const { openForm } = useFormModal();
  return (
    <div className="screen active">
      <ScreenHeader title="CAPA Status" sub="Fleet corrective actions">
        <button
          type="button"
          className="tbtn pri"
          onClick={() => openForm("m-capa")}
        >
          <i className="fa-solid fa-plus" aria-hidden="true" /> CAPA
        </button>
      </ScreenHeader>
      <EmptyTable
        id="tbl-capa"
        columns={[
          "CAPA",
          "Source",
          "Vessel",
          "Root Cause",
          "Corrective action",
          "Owner",
          "Due",
          "Status",
          "Action",
        ]}
      />
    </div>
  );
}
