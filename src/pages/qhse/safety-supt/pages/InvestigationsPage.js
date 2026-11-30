import { useFormModal } from "../stores/FormModalContext";
import ScreenHeader from "../../shared/components/ScreenHeader";
import EmptyTable from "../components/common/EmptyTable";

export default function InvestigationsPage() {
  const { openForm } = useFormModal();
  return (
    <div className="screen active">
      <ScreenHeader
        title="Investigations"
        sub="Appointed by the Safety Manager (Step 4 · 14 days, Serious 30 days)"
      >
        <button
          type="button"
          className="tbtn pri"
          onClick={() => openForm("f-invrep-sub")}
        >
          <i className="fa-solid fa-plus" aria-hidden="true" /> Investigation
          Report
        </button>
      </ScreenHeader>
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
