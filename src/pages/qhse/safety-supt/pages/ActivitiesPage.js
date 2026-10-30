import { useFormModal } from "../stores/FormModalContext";
import ScreenHeader from "../../shared/components/ScreenHeader";
import Alert from "../../shared/components/Alert";
import KpiRow from "../components/common/KpiRow";
import EmptyTable from "../components/common/EmptyTable";

export default function ActivitiesPage() {
  const { openForm } = useFormModal();
  return (
    <div className="screen active">
      <ScreenHeader
        title="Drills & Toolbox Talks"
        sub="Everything scheduled for the fleet, what the vessels reported, and where each one is now"
      >
        <button
          type="button"
          className="tbtn"
          onClick={() => openForm("f-tbt-sched")}
        >
          <i className="fa-solid fa-chalkboard-user" aria-hidden="true" />{" "}
          Schedule Toolbox Talk
        </button>
        <button
          type="button"
          className="tbtn pri"
          onClick={() => openForm("f-drill-sched")}
        >
          <i className="fa-solid fa-calendar-plus" aria-hidden="true" />{" "}
          Schedule Drill
        </button>
      </ScreenHeader>
      <Alert icon="fa-bell" collapsible>
        You are notified (bell, top right) whenever the office issues a drill or
        toolbox talk to a vessel. The Fleet Safety Officer evaluates the
        vessel&apos;s report; Fair / Poor drills go to the Safety Manager.
      </Alert>
      <KpiRow
        items={[
          { label: "With vessel", tone: "gold" },
          { label: "Waiting on me", tone: "brand-light" },
          { label: "In office review" },
          { label: "Closed", tone: "success" },
        ]}
      />
      <EmptyTable
        id="tbl-activities"
        columns={[
          "Ref",
          "Type",
          "Vessel",
          "Activity",
          "Planned / held",
          "Scheduled by",
          "Current step",
          "With",
          "Photos",
          "Action",
        ]}
      />
    </div>
  );
}

