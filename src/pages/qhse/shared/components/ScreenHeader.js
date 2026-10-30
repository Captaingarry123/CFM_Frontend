function iconForTitle(title = "") {
  const text = title.toLowerCase();
  if (text.includes("dashboard")) return "fa-gauge-high";
  if (text.includes("create")) return "fa-square-plus";
  if (text.includes("inbox")) return "fa-inbox";
  if (text.includes("incident")) return "fa-triangle-exclamation";
  if (text.includes("investigat")) return "fa-magnifying-glass-chart";
  if (text.includes("inspection")) return "fa-clipboard-check";
  if (text.includes("risk")) return "fa-scale-balanced";
  if (text.includes("spend") || text.includes("budget")) return "fa-coins";
  if (text.includes("escalat")) return "fa-arrow-up-right-from-square";
  if (text.includes("team") || text.includes("task")) return "fa-people-group";
  if (text.includes("workflow")) return "fa-diagram-project";
  if (text.includes("report")) return "fa-chart-column";
  if (text.includes("equipment") || text.includes("defect")) return "fa-screwdriver-wrench";
  if (text.includes("setting")) return "fa-gear";
  if (text.includes("activity") || text.includes("drill")) return "fa-person-circle-check";
  return "fa-shield-halved";
}

export default function ScreenHeader({ title, sub, children }) {
  return (
    <div className="sh">
      <div>
        <h2><i className={`fa-solid ${iconForTitle(title)} screen-title-icon`} aria-hidden="true" />{title}</h2>
        {sub && <div className="sub">{sub}</div>}
      </div>
      {children && <div className="sh-actions">{children}</div>}
    </div>
  );
}
