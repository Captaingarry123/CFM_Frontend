import { useFormModal } from "../stores/FormModalContext";
import ScreenHeader from "../../shared/components/ScreenHeader";
import { getDemoRows } from "../shared/mocks/db";

const columns = ["Equipment", "Type", "Vessel", "Qty", "Last Service", "Next Service", "Status", "Action"];

export default function EquipmentPage() {
  const { openForm } = useFormModal();
  return (
    <div className="screen active equipment-defects">
      <ScreenHeader
        title="LSA / FFA Defects"
        sub="Open defects — escalate to Technical if no work order in 72h"
      />
      <div className="tw">
        <table id="tbl-eq">
          <thead><tr>{columns.map((column) => <th key={column} scope="col">{column}</th>)}</tr></thead>
          <tbody>{getDemoRows("tbl-eq").map((row) => (
            <tr key={row.Equipment}>
              <td><strong>{row.Equipment}</strong></td>
              {columns.slice(1, -2).map((column) => <td key={column}>{row[column]}</td>)}
              <td><span className={`b b-${row.Status === "Overdue" ? "red" : "gold"}`}>{row.Status}</span></td>
              <td>{row.Action === "Escalate" ? (
                <button type="button" className="tbtn danger sm" onClick={() => openForm("m-escalate")}>Escalate</button>
              ) : <span className="b b-blue">{row.Action}</span>}</td>
            </tr>
          ))}</tbody>
        </table>
      </div>
    </div>
  );
}
