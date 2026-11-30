import { Fragment, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useFormModal } from "../stores/FormModalContext";
import ScreenHeader from "../../shared/components/ScreenHeader";
import Alert from "../../shared/components/Alert";
import { pagePath } from "../shared/navigation";
import { escalationActions, escalationSteps, escalationStorageKey, isOpen, me, owner, roleLabel, useEscalationStore } from "../shared/services/escalationService";
import { workflows } from "../shared/workflows";
import { matrixWorkflows, roleLabels } from "../shared/escalationMatrixReference";
import { workflowReference } from "../shared/workflowReference";
import "./EscalationPage.css";

const tones = {
  Escalated: "purple", Acknowledged: "teal", Returned: "gold", Reopened: "gold",
  "Resolved · Pending Confirmation": "purple", Closed: "green", Withdrawn: "gray",
};
const openFirst = (a, b) => Number(isOpen(b)) - Number(isOpen(a));

export function RecordTrail({ entry, records, onClose, onEscalate }) {
  useEffect(() => {
    const escape = (event) => { if (event.key === "Escape") onClose(); };
    document.addEventListener("keydown", escape);
    return () => document.removeEventListener("keydown", escape);
  }, [onClose]);
  const { record, related } = entry;
  const history = record ? record.history : [
    ...(related.hist || []).map(([role, action, date]) => ({ role: roleLabel(role), action, date })),
    ...records.filter((item) => item.rel === related.id)
      .flatMap((item) => item.history.map((entry) => ({ ...entry, action: `${item.id} — ${entry.action}` }))),
  ];
  const workflowId = record ? "WF-ESC" : related.wf;
  const definition = matrixWorkflows.find(({ id }) => id === workflowId);
  const workflow = workflows.find(({ id }) => id === workflowId) || (definition && {
    name: workflowReference[workflowId]?.name,
    steps: definition.steps.map(([code, action]) => ({ role: roleLabels[code] || code, action })),
  });
  const steps = record ? ["Raise / Resubmit", "Acknowledge", "Resolve", "Confirm resolution"]
    : (workflow?.steps || []).map(({ action }) => action);
  const currentStep = record?.step ?? related?.idx ?? 0;
  const open = record ? isOpen(record) : !["Closed", "Rejected"].includes(related.status);
  const stepRole = (index) => roleLabel(
    (workflow?.steps[index]?.role === "Scheduler" && related?.by)
      || (related?.wf === "WF-TSK" && ([0, 3].includes(index) ? related.by : related.data?.assignee_role))
      || (related?.wf === "WF-INSP" && [1, 2].includes(index) && related.data?.inspector_role)
      || (related?.wf === "WF-INC" && index === 3 && related.data?.investigator_role) || workflow?.steps[index]?.role,
  );
  const currentOwner = record ? owner(record) : entry.currentOwner || stepRole(currentStep);
  const submissions = record?.subs || related?.subs || [];
  const fields = record ? [
    ["Status", record.status], ["Now with", owner(record)], ["Raised by", record.raiser], ["Escalated to", record.to],
    ["Priority", record.pri], ["Reason", record.why], ["Related record", record.rel], ["Vessel", record.vessel],
    ["Subject", record.subj], ["Details & decision needed", record.details], ["Decision needed by", record.need_by],
    ["Planned decision by", record.plan_by], ["Note to raiser", record.ack_note], ["Decision", record.decision],
    ["Action taken", record.resolution], ["Follow-up record", record.follow_ref], ["Additional information", record.more],
    ["Attachments", record.attachments], ["Evidence", record.evidence],
  ] : Object.entries(related.data || {}).filter(([name, value]) => name !== "esc_idx"
    && (typeof value !== "object" || (["WF-DRILL", "WF-TBT", "WF-MTG", "WF-INSP"].includes(related.wf) && Array.isArray(value) && value.length)));
  return (
    <div className="modal-overlay open" onClick={onClose}>
      <section className="modal show wide escalation-trail" role="dialog" aria-modal="true" aria-labelledby="ssupt-esc-title"
        onClick={(event) => event.stopPropagation()}>
        <div className="mhdr">
          <h3 id="ssupt-esc-title"><i className="fa-solid fa-folder-open" aria-hidden="true" />
            {`${record?.id || related.id} — Record, Submissions & History`}</h3>
          <button autoFocus type="button" className="tbtn" aria-label="Close" onClick={onClose}><i className="fa-solid fa-times" aria-hidden="true" /></button>
        </div>
        <div className="mbody">
          <div className="wf-tag"><i className="fa-solid fa-diagram-project" aria-hidden="true" /> {workflow?.name || "Escalation"} · {record?.vessel || related?.vessel} · {record?.subj || related?.title}</div>
          <ol className="escalation-trail__steps" aria-label="Workflow steps">
            {steps.map((label, index) => (
              <Fragment key={index}>
                {index > 0 && <li className="escalation-trail__arrow" aria-hidden="true"><i className="fa-solid fa-chevron-right" /></li>}
                <li aria-current={open && index === currentStep ? "step" : undefined} className={!open || index < currentStep ? "done" : ""}>
                  <b>{!open || index < currentStep ? "✓" : index + 1}</b>
                  <strong>{record ? (index === 0 || index === 3 ? record.raiser : record.to) : stepRole(index)}</strong>
                  <span>{label}</span>
                </li>
              </Fragment>
            ))}
          </ol>
          <div className="escalation-trail__summary">
            {[
              ["Status", record?.status || related?.status], ["Now with", open && currentOwner],
              ["Raised by", record?.raiser || roleLabel(related?.by)], ["Created", record?.created || related?.created || history[0]?.date],
              ["Steps done", `${Math.min(currentStep, steps.length)} / ${steps.length}`],
            ].map(([label, value]) => <div key={label}><span>{label}</span><strong>{value || "—"}</strong></div>)}
          </div>
          <h4 className="subh"><i className="fa-solid fa-file-lines" aria-hidden="true" /> Submitted information</h4>
          <div className="tw"><table><tbody>{fields.filter(([, value]) => value).map(([label, value]) => (
            <tr key={label}><th scope="row">{label}</th><td>{Array.isArray(value) ? value.join(" · ") : String(value)}</td></tr>
          ))}</tbody></table></div>
          <h4 className="subh"><i className="fa-solid fa-list-ol" aria-hidden="true" /> What each person entered, step by step</h4>
          {submissions.length ? submissions.map(({ by, action, date, step, vals }, index) => (
            <details key={index} open={index === submissions.length - 1} className="escalation-trail__submission">
              <summary><strong>{roleLabel(by)}</strong> — {action} <span className="muted">· {step} · {date}</span></summary>
              {vals?.length
                ? <div className="tw"><table><tbody>{vals.map(([label, value]) => (
                  <tr key={label}><th scope="row">{label}</th><td>{String(value)}</td></tr>
                ))}</tbody></table></div>
                : <p className="muted">No fields entered (decision only).</p>}
            </details>
          )) : <p className="muted">Earlier steps appear in the history below.</p>}
          {(record || history.length > 0) && <>
            <h4 className="subh"><i className="fa-solid fa-clock-rotate-left" aria-hidden="true" /> History ({history.length})</h4>
            {[...history].reverse().map(({ role, action, date }, index) => (
              <div className="tl-item" key={index}>
                <div className="tl-dot"><i className={`fa-solid ${role === "DexCentral (auto)" ? "fa-robot" : "fa-user"}`} aria-hidden="true" /></div>
                <div className="tl-body"><div className="tt">{action}</div><div className="tm">{role} · {date}</div></div>
              </div>
            ))}
          </>}
        </div>
        <div className="mfoot">
          <div className="route"><i className="fa-solid fa-circle-info" aria-hidden="true" />
            Status: {record?.status || related?.status}{open && currentOwner ? ` · now with ${currentOwner}` : ""}
          </div>
          {related && open && <button type="button" className="tbtn orange" onClick={() => onEscalate(related.id)}>
            <i className="fa-solid fa-arrow-up" aria-hidden="true" /> Escalate
          </button>}
          <button type="button" className="tbtn" onClick={onClose}>Close</button>
        </div>
      </section>
    </div>
  );
}

export default function EscalationPage() {
  const { openForm } = useFormModal();
  const records = useEscalationStore((state) => state.records);
  const sourceRecords = useEscalationStore((state) => state.sourceRecords);
  const checkSla = useEscalationStore((state) => state.checkSla);
  const refresh = useEscalationStore((state) => state.refresh);
  const [viewed, setViewed] = useState(null);
  const [slaMessage, setSlaMessage] = useState("");
  useEffect(() => {
    refresh();
    const onStorage = (event) => { if (event.key === escalationStorageKey || event.key === null) refresh(); };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [refresh]);
  const incoming = records.filter((record) => record.to === me || record.chain.includes(me)).sort(openFirst);
  const raised = records.filter((record) => (record.raiser === me || record.submittedBy === me) && !incoming.includes(record)).sort(openFirst);
  const countStep = (step) => records.filter((record) => owner(record) === me && record.step === step).length;
  const kpis = [
    ["To acknowledge", countStep(1), "Escalated to me", "var(--brand-light)"],
    ["To resolve", countStep(2), "Acknowledged / Reopened", "var(--gold)"],
    ["Raised by me — open", raised.filter(isOpen).length, `${countStep(0) + countStep(3)} need my answer`],
    ["Auto-escalations (SLA)", incoming.filter((record) => record.auto && isOpen(record)).length, "Open, to me", "var(--danger)"],
  ];
  function runSlaCheck() {
    try {
      const count = checkSla();
      setSlaMessage(count ? `${count} SLA breach(es) auto-escalated` : "No new SLA breaches");
    } catch (error) { setSlaMessage(error.message); }
  }
  const register = (list, incomingTable) => {
    const title = incomingTable ? "Escalated to me — action required" : "Raised by me";
    const empty = incomingTable ? "Nothing escalated to you" : "You have not raised any escalations";
    return (
      <section className="escalation-register">
        <div className="escalation-register__heading"><h3><i className={`fa-solid ${incomingTable ? "fa-inbox" : "fa-arrow-up"}`} aria-hidden="true" />{title}</h3></div>
        <div className="escalation-table-wrap"><table>
          <thead><tr>{["Ref", incomingTable ? "From" : "Escalated to", "Subject", "Related", "Priority", "Status", "With", "Action"].map((label) => (
            <th key={label} scope="col">{label}</th>
          ))}</tr></thead>
          <tbody>{list.length ? list.map((record) => {
            const related = record.rel && sourceRecords.find(({ id }) => id === record.rel);
            const relatedEscalation = record.rel && records.find(({ id }) => id === record.rel);
            const link = related ? { related } : relatedEscalation ? { record: relatedEscalation } : null;
            return (
              <tr key={record.id}>
                <td className="whitespace-nowrap"><strong>{record.id}</strong></td>
                <td>{incomingTable && record.auto ? (
                  <><span className="b b-red">AUTO</span>{" "}<span className="muted">{record.raiser}</span></>
                ) : incomingTable ? record.raiser : record.to}</td>
                <td>{record.subj.length > 46 ? `${record.subj.slice(0, 45)}…` : record.subj}</td>
                <td>{link ? <button type="button" className="lnk" onClick={() => setViewed(link)}>{record.rel}</button> : record.rel || "—"}</td>
                <td><span className={`b b-${record.pri === "Critical" ? "red" : record.pri === "High" ? "gold" : "blue"}`}>{record.pri || "Normal"}</span></td>
                <td><span className={`b b-${tones[record.status] || "gray"}`}>{record.status}</span>
                  {incomingTable && record.chain.length > 0 && <small className="muted"> via {record.chain.join(" → ")}</small>}</td>
                <td>{owner(record) || "—"}</td>
                <td>{owner(record) === me ? (
                  <button type="button" className="tbtn pri sm" onClick={() => openForm(escalationSteps[record.step], record.id)}>{escalationActions[record.step]}</button>
                ) : <button type="button" className="tbtn sm" onClick={() => setViewed({ record })}>View</button>}</td>
              </tr>
            );
          }) : <tr><td colSpan={8} className="muted escalation-table-empty">{empty}</td></tr>}</tbody>
        </table></div>
      </section>
    );
  };
  return (
    <div id="s-escalation" className="screen active escalation-screen">
      <ScreenHeader title="Escalations" sub="Escalated to you: Acknowledge, then Resolve — or Return / Escalate further with a reason. Raised by you: confirm the resolution or reopen it.">
        <Link className="tbtn" to={pagePath("escmatrix")}><i className="fa-solid fa-table-cells" aria-hidden="true" /> Matrix</Link>
        <button type="button" className="tbtn" onClick={runSlaCheck}><i className="fa-solid fa-stopwatch" aria-hidden="true" /> Run SLA check (demo)</button>
        <button type="button" className="tbtn orange" onClick={() => openForm("m-escalate")}><i className="fa-solid fa-arrow-up" aria-hidden="true" /> Escalate</button>
      </ScreenHeader>
      <Alert icon="fa-scale-balanced">
        Every escalation is a record: <strong>Raise → Acknowledge → Resolve → Raiser confirms</strong>. Return, Escalate further, Reopen and Withdraw
        always need a reason, kept in the audit trail and on the related record. When a step&apos;s SLA is breached DexCentral raises an <strong>AUTO</strong> escalation to the next level.
      </Alert>
      <div className="escalation-kpis">{kpis.map(([label, value, note, color]) => (
        <div className="escalation-kpi" key={label}>
          <div className="escalation-kpi__label">{label}</div>
          <div className="escalation-kpi__value" style={{ color }}>{value}</div>
          <div className="escalation-kpi__note">{note}</div>
        </div>
      ))}</div>
      {slaMessage && <div className="al al-i" role="status">{slaMessage}</div>}
      {register(incoming, true)}
      {register(raised, false)}
      {viewed && <RecordTrail entry={viewed} records={records} onClose={() => setViewed(null)}
        onEscalate={(id) => { setViewed(null); openForm("m-escalate", id); }} />}
    </div>
  );
}
