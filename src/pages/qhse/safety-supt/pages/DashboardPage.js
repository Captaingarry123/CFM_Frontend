import { Link } from "react-router-dom";
import { useFormModal } from "../stores/FormModalContext";
import ScreenHeader from "../../shared/components/ScreenHeader";
import KpiRow from "../components/common/KpiRow";
import { pagePath } from "../shared/navigation";

export default function DashboardPage() {
  const { openForm } = useFormModal();
  return (
    <div className="screen active">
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
        <div className="ai-label"><i className="fa-solid fa-wand-magic-sparkles" aria-hidden="true" /> DexCentral AI</div>No insights available.
      </div>
      <KpiRow
        items={[
          { label: "Open Investigations" },
          { label: "Inspections (30d)" },
          { label: "RAs to Review", tone: "gold" },
          { label: "Spend to Approve" },
          { label: "Team Load", tone: "danger" },
        ]}
      />
      <div className="row">
        <div className="c2 card">
          <div className="ch">
            <h3><i className="fa-solid fa-calendar-week section-heading-icon" aria-hidden="true" />This week</h3>
          </div>
          <div className="tl-item"><div className="tl-dot">1</div><div className="tl-body"><div className="tt">Pre-PSC readiness — MV Crystal Bay</div><div className="tm">Inspection planned · Singapore · 01 May</div></div></div><div className="tl-item"><div className="tl-dot">2</div><div className="tl-body"><div className="tt">Investigation review — MT Global Horizon</div><div className="tm">Lifeboat davit winch motor failure · Due in 14 days</div></div></div><div className="tl-item"><div className="tl-dot">3</div><div className="tl-body"><div className="tt">Risk assessment — MV Sea Venture</div><div className="tm">Anchor windlass overhaul · Technical review</div></div></div>
        </div>
        <div className="c2 card">
          <div className="ch">
            <h3><i className="fa-solid fa-people-group section-heading-icon" aria-hidden="true" />My Team</h3>
            <Link className="tbtn" to={pagePath("team")}>
              Tasks
            </Link>
          </div>
          <div className="tl-item"><div className="tl-dot">1</div><div className="tl-body"><div className="tt">Pre-PSC readiness — MV Crystal Bay</div><div className="tm">Inspection planned · Singapore · 01 May</div></div></div><div className="tl-item"><div className="tl-dot">2</div><div className="tl-body"><div className="tt">Investigation review — MT Global Horizon</div><div className="tm">Lifeboat davit winch motor failure · Due in 14 days</div></div></div><div className="tl-item"><div className="tl-dot">3</div><div className="tl-body"><div className="tt">Risk assessment — MV Sea Venture</div><div className="tm">Anchor windlass overhaul · Technical review</div></div></div>
        </div>
      </div>
    </div>
  );
}

