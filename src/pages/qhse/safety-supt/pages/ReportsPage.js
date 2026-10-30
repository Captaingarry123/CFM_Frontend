import { useFormModal } from "../stores/FormModalContext";
import ScreenHeader from "../../shared/components/ScreenHeader";
import EmptyTable from "../components/common/EmptyTable";

export default function ReportsPage() {
  const { openForm } = useFormModal();
  return (
    <div className="screen active">
      <ScreenHeader title="Reports" sub="Inspection and investigation reports">
        <button
          type="button"
          className="tbtn pri"
          onClick={() => openForm("m-report")}
        >
          <i className="fa-solid fa-file-export" aria-hidden="true" /> Generate
        </button>
      </ScreenHeader>
      <EmptyTable
        id="tbl-reports"
        columns={[
          "Report",
          "Type",
          "Period",
          "Generated on",
          "Status",
          "Action",
        ]}
      />
    </div>
  );
}
