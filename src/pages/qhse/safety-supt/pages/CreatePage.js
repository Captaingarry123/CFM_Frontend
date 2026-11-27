import { useFormModal } from "../stores/FormModalContext";
import { useState } from "react";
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
  const [showMoreInfo, setShowMoreInfo] = useState(false);
  return (
    <div className="screen active">
      <ScreenHeader
        title="Create Record"
        sub="Records you can raise directly"
      />
      <div className="flex justify-end more-info-toggle">
        <button type="button" className="tbtn" aria-label={showMoreInfo ? "Hide more information" : "Show more information"} title={showMoreInfo ? "Hide more information" : "Show more information"} aria-expanded={showMoreInfo} onClick={() => setShowMoreInfo((visible) => !visible)}>
          <i className={`fa-solid ${showMoreInfo ? "fa-chevron-up" : "fa-chevron-down"}`} aria-hidden="true" />
        </button>
      </div>
      {showMoreInfo && <div className="al al-i mb-4"><i className="fa-solid fa-ship" aria-hidden="true" /><div>Incidents, near misses, observations, risk assessments / JSAs, defects, PPE issues and reports are submitted from the vessel by the responsible rank and reach the office for review in the Live Inbox. The office does not enter vessel reports.</div></div>}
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
