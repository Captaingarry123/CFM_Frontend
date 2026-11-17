import ScreenHeader from "../../shared/components/ScreenHeader";
import EmptyTable from "../components/common/EmptyTable";

export default function EquipmentPage() {
  return (
    <div className="screen active">
      <ScreenHeader
        title="LSA / FFA Defects"
        sub="Open defects — escalate to Technical if no work order in 72h"
      />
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
