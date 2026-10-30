import { useFormModal } from "../stores/FormModalContext";
import ScreenHeader from "../../shared/components/ScreenHeader";
import EmptyTable from "../components/common/EmptyTable";

export default function PscReadinessPage() {
  const { openForm } = useFormModal();
  return (
    <div className="screen active">
      <ScreenHeader
        title="Pre-PSC Readiness (Safety)"
        sub="Safety readiness checks before high-risk port calls — shared with the PSC Coordinator"
      >
        <button
          type="button"
          className="tbtn pri"
          onClick={() => openForm("f-pscprep")}
        >
          <i className="fa-solid fa-plus" aria-hidden="true" /> Readiness Check
        </button>
      </ScreenHeader>
      <EmptyTable
        id="tbl-psc"
        columns={["Ref", "Vessel", "Port", "MOU", "ETA", "Result", "Action"]}
      />
    </div>
  );
}
