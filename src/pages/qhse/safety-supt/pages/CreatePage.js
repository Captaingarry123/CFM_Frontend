import { Link } from "react-router-dom";
import { useFormModal } from "../stores/FormModalContext";
import ScreenHeader from "../../shared/components/ScreenHeader";
import Alert from "../../shared/components/Alert";
import { pagePath } from "../shared/navigation";
import "./CreatePage.css";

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
    form: "m-capa",
    icon: "fa-rotate",
    name: "CAPA",
    desc: "From your findings",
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
    <div className="screen active create-record">
      <ScreenHeader
        title="Create Record"
        sub="Records you can raise directly"
      />
      <Alert icon="fa-ship">
        Incidents, near misses, observations, risk assessments / JSAs, defects, PPE issues, drill / toolbox-talk /
        meeting reports and fuel data are <strong>submitted from the vessel</strong> by the responsible rank
        (Master, officers, engineers, crew) in their own portals and reach you in your{" "}
        <Link className="lnk" to={pagePath("inbox")}>Live Inbox</Link> for review. The office does not enter vessel reports.
      </Alert>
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
