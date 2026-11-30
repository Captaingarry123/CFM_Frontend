import { useFormModal } from "../stores/FormModalContext";
import ScreenHeader from "../../shared/components/ScreenHeader";


const tiles = [
  {
    form: "f-doc-cr",
    icon: "fa-file-pen",
    name: "SMS Change Request",
    desc: "QHSE Manager reviews — DPA approves",
  },
  {
    form: "f-drill-sched",
    icon: "fa-calendar-plus",
    name: "Schedule Drill",
    desc: "Issue to vessel — WF-DRILL",
  },
  {
    form: "f-tbt-sched",
    icon: "fa-chalkboard-user",
    name: "Schedule Toolbox Talk / Training",
    desc: "Issue topic to vessel — WF-TBT",
  },
  {
    form: "f-pscprep",
    icon: "fa-anchor",
    name: "Pre-PSC Readiness Check",
    desc: "Safety items PSC checks most",
  },
  {
    form: "f-inc",
    icon: "fa-triangle-exclamation",
    name: "Incident Report",
    desc: "Received from vessel",
  },
  {
    form: "f-ra",
    icon: "fa-scale-balanced",
    name: "Risk Assessment",
    desc: "Received from vessel",
  },
  {
    form: "m-capa",
    icon: "fa-rotate",
    name: "CAPA",
    desc: "From your findings",
  },
  {
    form: "f-eq",
    icon: "fa-fire-extinguisher",
    name: "Equipment Defect",
    desc: "Routes to Technical",
  },
  {
    form: "f-claim",
    icon: "fa-receipt",
    name: "Already Paid — Claim",
    desc: "Emergency / cash / card — receipts + voucher",
  },
  {
    form: "f-bud-req",
    icon: "fa-sack-dollar",
    name: "Spend Request",
    desc: "Above your own limit",
  },
  {
    form: "m-assign",
    icon: "fa-user-plus",
    name: "Team Task",
    desc: "To FSO or Assistant",
  },
];

export default function CreatePage() {
  const { openForm } = useFormModal();
  return (
    <div className="screen active">
      <ScreenHeader
        title="Create Record"
        sub="Records you can raise directly"
      />
      <div className="tiles">
        {tiles.map(({ form, icon, name, desc }) => (
          <button
            type="button"
            className="tile"
            key={form}
            onClick={() => openForm(form)}
          >
            <div className="ti">
              <i className={`fa-solid ${icon}`} aria-hidden="true" />
            </div>
            <div>
              <div className="tn">{name}</div>
              <div className="td">{desc}</div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
