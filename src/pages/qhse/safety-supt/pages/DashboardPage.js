import { Link } from "react-router-dom";
import { useFormModal } from "../stores/FormModalContext";
import ScreenHeader from "../../shared/components/ScreenHeader";
import { pagePath } from "../shared/navigation";
import "./DashboardPage.css";

const metrics = [
  ["Open Investigations", 2, "1 due May 07"],
  ["Inspections (30d)", 1, "Pre-PSC Crystal Bay"],
  ["RAs to Review", 1, "SLA 48h", "var(--gold)"],
  ["Spend to Approve", 1, "Your limit $5,000"],
  ["Team Load", "90%", "You · FSO 60% · SA 40%", "var(--danger)"],
];
const weekly = [
  ["inspections", "fa-magnifying-glass", "var(--danger)", "INSP-091 Pre-PSC readiness — MV Crystal Bay, Singapore", "May 01 · report due 7 days after visit"],
  ["investigations", "fa-file-circle-check", "var(--gold)", "Investigate INC-2026-039 — davit winch motor failure", "Appointed by Safety Manager · due May 07"],
  ["risk", "fa-scale-balanced", "#1a8fe3", "Technical review RA-008 hot work — pump room", "Passed FSO completeness check"],
  ["spend", "fa-sack-dollar", "var(--success)", "Approve BUD-2026-061 gas detectors — $3,900", "Within your limit"],
];
const team = [
  ["AH", "#00897B", "Ahmad Hassan — Fleet Safety Officer (L2)", "6 open tasks · PTW audits, CAPA verification, drill evaluation", 60, "o"],
  ["MS", "#7B1FA2", "Maria Santos — Safety Assistant (L1)", "4 open tasks · bulletin acknowledgements, drill register", 40, "g"],
];

export default function DashboardPage() {
  const { openForm } = useFormModal();
  return (
    <div className="screen active superintendent-dashboard">
      <ScreenHeader
        title="Safety Superintendent Dashboard"
        sub="Investigations, inspections, technical reviews and your team — Safety Division, QHSE Department"
      >
        <button
          type="button"
          className="tbtn pri"
          onClick={() => openForm("m-assign")}
        >
          <i className="fa-solid fa-user-plus" aria-hidden="true" /> Assign to
          Team
        </button>
      </ScreenHeader>
      <div className="ai-panel">
        <div className="ai-label"><i className="fa-solid fa-robot" aria-hidden="true" /> DexCentral AI</div>
        Your pre-PSC inspection of <strong>MV Crystal Bay</strong> (INSP-091, Singapore May 01) is the priority:
        the galley extinguishers are detainable and the stbd liferaft replacement is still waiting for DPA approval.
        You are at 90% capacity — the enclosed-space inspection on MT Global Horizon is already with Ahmad Hassan.
      </div>
      <div className="kpi-row">{metrics.map(([label, value, detail, color]) => <div className="kpi" key={label}>
        <div className="kl">{label}</div><div className="kv" style={{ color: color || "var(--text)" }}>{value}</div>
        <div className="kd">{detail}</div>
      </div>)}</div>
      <div className="row dashboard-panels">
        <div className="c2 card">
          <div className="ch">
            <h3>This week</h3>
          </div>
          {weekly.map(([route, icon, color, title, detail]) => <Link key={route} className="tl-item dashboard-shortcut" to={pagePath(route)}>
            <div className="tl-dot" style={{ color, borderColor: color }}><i className={`fa-solid ${icon}`} aria-hidden="true" /></div>
            <div className="tl-body"><div className="tt">{title}</div><div className="tm">{detail}</div></div>
          </Link>)}
        </div>
        <div className="c2 card">
          <div className="ch">
            <h3>My Team</h3>
            <Link className="tbtn" to={pagePath("team")}>
              Tasks
            </Link>
          </div>
          {team.map(([initials, background, name, detail, load, tone]) => <div className="wl dashboard-team-member" key={initials}>
            <div className="ava" style={{ background }} aria-hidden="true">{initials}</div>
            <div><div className="wn">{name}</div><div className="wr">{detail}</div>
              <div className="pb dashboard-load" role="meter" aria-label={`${name} workload`} aria-valuenow={load} aria-valuemin={0} aria-valuemax={100}>
                <div className={`pf ${tone}`} style={{ width: `${load}%` }} />
              </div>
            </div>
          </div>)}
        </div>
      </div>
    </div>
  );
}

