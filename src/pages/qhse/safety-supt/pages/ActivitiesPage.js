import { useEffect, useState } from "react";
import { useFormModal } from "../stores/FormModalContext";
import ScreenHeader from "../../shared/components/ScreenHeader";
import Alert from "../../shared/components/Alert";
import { escalationStorageKey, roleLabel, useEscalationStore } from "../shared/services/escalationService";
import { activityForms, activityOpen, activityTypes, activityWithVessel, canScheduleActivity } from "../shared/services/activityService";
import { workflows } from "../shared/workflows";
import { RecordTrail } from "./EscalationPage";

const columns = ["Ref", "Type", "Vessel", "Activity", "Planned / held", "Scheduled by", "Current step", "With", "Photos", "Action"];
const demoDate = "2026-04-28";

export default function ActivitiesPage() {
  const { openForm } = useFormModal();
  const { sourceRecords, records, refresh } = useEscalationStore();
  const [viewed, setViewed] = useState(null);
  useEffect(() => {
    refresh();
    const sync = (event) => { if (!event.key || event.key === escalationStorageKey) refresh(); };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, [refresh]);
  const activities = sourceRecords.filter(({ wf }) => activityTypes[wf]).sort((a, b) => activityOpen(b) - activityOpen(a));
  const mine = (record) => activityOpen(record) && canScheduleActivity(record);
  const count = (test) => activities.filter(test).length;
  const trail = activities.find(({ id }) => id === viewed);
  return (
    <div className="screen active activity-register">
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
      <Alert icon="fa-bell">
        You are notified (bell, top right) whenever the office issues a drill or
        toolbox talk to a vessel. The Fleet Safety Officer evaluates the
        vessel&apos;s report; Fair / Poor drills go to the Safety Manager.
      </Alert>
      <div className="kpi-row">{[
        ["With vessel", count(activityWithVessel), "Acknowledge / conduct & report", "gold"],
        ["Waiting on me", count(mine), "Safety Superintendent", "brand-light"],
        ["In office review", count((record) => activityOpen(record) && !activityWithVessel(record) && !mine(record)), "Evaluate / repeat / register"],
        ["Closed", count(({ status }) => ["Closed", "Rejected"].includes(status)), "This period", "success"],
      ].map(([label, value, detail, tone]) => <div key={label} className="kpi">
        <div className="kl">{label}</div><div className="kv" style={{ color: `var(--${tone || "text"})` }}>{value}</div>
        <div className="kd">{detail}</div>
      </div>)}</div>
      <div className="escalation-table-wrap"><table id="tbl-activities">
        <thead><tr>{columns.map((column) => <th key={column} scope="col">{column}</th>)}</tr></thead>
        <tbody>{activities.map((record) => {
          const { id, wf, idx, title, data, vessel, by, status } = record;
          const step = workflows.find((workflow) => workflow.id === wf)?.steps[idx];
          const waiting = activityWithVessel(record);
          const open = activityOpen(record);
          const activity = wf === "WF-DRILL" && data.drill ? `${data.drill} drill` : data.topic || title;
          const stepTitle = step?.action.split(" — ")[0];
          const stage = status === "Draft" ? "Draft" : !open ? "Closed" : status === "Returned" ? "Returned"
            : waiting ? stepTitle : stepTitle?.split(" (")[0];
          const tone = status === "Draft" ? "gray" : !open ? "green" : waiting || status === "Returned" ? "gold" : mine(record) ? "brand" : "blue";
          return <tr key={id}>
            <td><strong>{id}</strong></td><td>{activityTypes[wf]}</td><td>{vessel || "—"}</td>
            <td>{activity.length > 40 ? `${activity.slice(0, 39)}…` : activity}</td>
            <td>{data.date_done || data.plan_date || "—"}</td>
            <td>{data.unsched || wf === "WF-MTG" ? <span className="muted">Vessel-initiated</span> : roleLabel(by)}</td>
            <td><div className="activity-stage"><span className={`b b-${tone}`}>{stage}</span>
              {waiting && data.plan_date && data.plan_date < demoDate && <span className="b b-red">Overdue</span>}</div></td>
            <td>{open ? (idx === 0 && wf !== "WF-MTG" ? roleLabel(by) : step?.role) : "—"}</td>
            <td>{data.photos?.length ? <><i className="fa-solid fa-image" aria-label="Photos" /> {data.photos.length}</> : "—"}</td>
            <td>{canScheduleActivity(record) && (open || status === "Draft")
              ? <button type="button" className="tbtn pri sm" onClick={() => openForm(activityForms[wf], id)}>{status === "Draft" ? "Resume Draft" : "Act"}</button>
              : <button type="button" className="tbtn sm" aria-label={`View ${id}`} onClick={() => setViewed(id)}>View</button>}</td>
          </tr>;
        })}{!activities.length && <tr><td colSpan={columns.length} className="muted text-center">No records</td></tr>}</tbody>
      </table></div>
      {trail && <RecordTrail entry={{ related: trail }} records={records} onClose={() => setViewed(null)}
        onEscalate={(id) => { setViewed(null); openForm("m-escalate", id); }} />}
    </div>
  );
}

