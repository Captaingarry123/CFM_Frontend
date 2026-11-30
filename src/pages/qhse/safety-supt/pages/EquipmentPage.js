import { useFormModal } from "../stores/FormModalContext";
import ScreenHeader from "../../shared/components/ScreenHeader";
import EmptyTable from "../components/common/EmptyTable";

export default function EquipmentPage() {
  const { openForm } = useFormModal();
  return (
    <div className="screen active">
      <ScreenHeader
        title="LSA / FFA Defects"
        sub="Open defects — escalate to Technical if no work order in 72h"
      >
        <button
          type="button"
          className="tbtn pri"
          onClick={() => openForm("f-eq")}
        >
          <i className="fa-solid fa-plus" aria-hidden="true" /> Defect
        </button>
      </ScreenHeader>
      <EmptyTable
        id="tbl-eq"
        columns={[
          "Equipment",
          "Type",
          "Vessel",
          "Qty",
          "Last Service",
          "Next Service",
          "Status",
          "Action",
        ]}
      />
    </div>
  );
}
