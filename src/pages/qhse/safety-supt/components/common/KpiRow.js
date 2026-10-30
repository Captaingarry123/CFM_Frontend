import { demoCounts } from "../../shared/mocks/db";

const keyForLabel = (label = "") => {
  const text = label.toLowerCase();
  if (text.includes("open investigation")) return "investigations";
  if (text.includes("inspection")) return "inspections";
  if (text.includes("ra to review")) return "riskReviews";
  if (text.includes("spend to approve")) return "spendApprovals";
  if (text.includes("team load")) return "teamLoad";
  if (text.includes("acknowledge")) return "toAcknowledge";
  if (text.includes("resolve")) return "toResolve";
  if (text.includes("raised by me")) return "raisedOpen";
  if (text.includes("auto-escalation")) return "autoEscalations";
  if (text.includes("waiting on me")) return "waitingOnMe";
  if (text.includes("other qhse")) return "otherPortals";
  if (text.includes("no portal")) return "noPortal";
  if (text.includes("closed")) return "closed";
  if (text.includes("vessel")) return "inspections";
  if (text.includes("review")) return "riskReviews";
  return "waitingOnMe";
};

const iconForLabel = (label = "") => {
  const text = label.toLowerCase();
  if (text.includes("wait")) return "fa-inbox";
  if (text.includes("portal")) return "fa-building";
  if (text.includes("closed") || text.includes("complete")) return "fa-circle-check";
  if (text.includes("investigat")) return "fa-magnifying-glass-chart";
  if (text.includes("inspection")) return "fa-clipboard-check";
  if (text.includes("risk") || text.includes("review")) return "fa-scale-balanced";
  if (text.includes("spend")) return "fa-coins";
  if (text.includes("team") || text.includes("task")) return "fa-people-group";
  if (text.includes("acknowledge")) return "fa-bell";
  if (text.includes("resolve") || text.includes("close")) return "fa-check-double";
  return "fa-chart-simple";
};

export default function KpiRow({ items }) {
  return (
    <div className="kpi-row">
      {items.map(({ label, tone }) => (
        <div className="kpi" key={label}>
          <div className="kl"><i className={`fa-solid ${iconForLabel(label)} kpi-icon`} aria-hidden="true" />{label}</div>
          <div className="kv" style={tone ? { color: `var(--${tone})` } : undefined}>
            {demoCounts[keyForLabel(label)] ?? 0}
          </div>
          <div className="kd">Demo records</div>
        </div>
      ))}
    </div>
  );
}
