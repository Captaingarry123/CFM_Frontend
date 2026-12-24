import { useEffect, useState } from "react";
import LiveInboxScreen from "../../../../features/inbox/LiveInboxScreen";
import ScreenHeader from "../../shared/components/ScreenHeader";
import { sanitizeSearchQuery } from "../../shared/utils/search";
import { useFormModal } from "../stores/FormModalContext";
import { escalationStorageKey, useEscalationStore } from "../shared/services/escalationService";
import { advanceInboxRecord, inboxAction, inboxGroups, inboxOwner, inboxRoleName, inboxStep, lastParticipation, resetInboxDemo, workflowFor } from "../shared/services/inboxService";
import { RecordTrail } from "./EscalationPage";
import "./InboxPage.css";

const short = (text = "", limit) => text.length > limit ? `${text.slice(0, limit - 1)}…` : text;
function Badge({ tone, children }) {
  return <span className={`b b-${tone}`}>{children}</span>;
}
function Stage({ record, detail = false }) {
  const step = inboxStep(record);
  const state = record.status;
  if (state === "Closed") return <Badge tone="green">Closed</Badge>;
  if (state === "Rejected") return <Badge tone="red">{record.wf === "WF-ESC" ? "Withdrawn" : "Rejected"}</Badge>;
  return <>
    <div className="inbox-step">
      {state === "Returned" && <Badge tone="gold">Returned</Badge>}
      {(state !== "Returned" || detail) && <Badge tone="blue">Step {record.idx + 1}/{workflowFor(record).steps.length}</Badge>}
    </div>
    {detail && <div className="muted inbox-small inbox-step-detail">{short(step?.[1].split(" — ")[0], 34)} · {inboxRoleName(inboxOwner(record))}</div>}
  </>;
}
function LastAction({ event, showOwner = false }) {
  return event ? <>{showOwner ? inboxRoleName(event[0]) : short(event[1], 52)}<div className="muted inbox-small">{event[2]}</div></> : "—";
}
function InboxTable({ id, columns, rows, empty, render }) {
  const columnClass = (name) => `inbox-col-${(name || "Action").toLowerCase().replaceAll(" ", "-")}`;
  return <div className="inbox-table-wrap"><table id={id}>
    <thead><tr>{columns.map((name, index) => <th scope="col" key={index} className={columnClass(name)}>{name || <span className="visually-hidden">Action</span>}</th>)}</tr></thead>
    <tbody>{rows.map((record) => <tr key={record.id}>{render(record).map((value, index) =>
      <td key={index} className={columnClass(columns[index])}>{value || "—"}</td>)}</tr>)}
      {!rows.length && <tr><td colSpan={columns.length} className="muted inbox-empty">{empty}</td></tr>}
    </tbody>
  </table></div>;
}
function InboxCard({ title, icon, controls, children }) {
  return <section className="card inbox-card"><div className="ch">
    <h3>{icon && <i className={`fa-solid ${icon}`} aria-hidden="true" />} {title}</h3>{controls}
  </div>{children}</section>;
}
function Search({ value, onChange, label }) {
  return <label className="inbox-search">
    <i className="fa-solid fa-search" aria-hidden="true" />
    <span className="visually-hidden">{label}</span>
    <input type="search" value={value} placeholder="Search ref, record, vessel…" maxLength={120}
      onChange={(event) => onChange(sanitizeSearchQuery(event.target.value))} />
  </label>;
}
const filter = (rows, query) => rows.filter((record) => [record.id, record.title, record.vessel, workflowFor(record).short,
  inboxStep(record)?.[1], inboxRoleName(inboxOwner(record)), lastParticipation(record)?.[1], lastParticipation(record)?.[2], record.status]
  .some((value) => value?.toLowerCase().includes(query.trim().toLowerCase())));

export default function InboxPage() {
  const { openForm } = useFormModal();
  const { native, records, refresh } = useEscalationStore();
  const [submittedQuery, setSubmittedQuery] = useState("");
  const [completedQuery, setCompletedQuery] = useState("");
  const [viewed, setViewed] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [confirmReset, setConfirmReset] = useState(false);
  useEffect(() => {
    refresh();
    const sync = (event) => { if (!event.key || event.key === escalationStorageKey) refresh(); };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, [refresh]);
  const { mine, submitted, team, external, completed, closedCount } = inboxGroups(native);
  const close = () => setViewed(null);
  const ref = (record) => <button type="button" className="lnk inbox-ref" onClick={() => setViewed(record)}>{record.id}</button>;
  const view = (record) => <button type="button" className="tbtn sm" aria-label={`View ${record.id}`} onClick={() => setViewed(record)}>
    <i className="fa-solid fa-folder-open" aria-hidden="true" /> View</button>;
  const simulate = (record) => {
    try { setFeedback({ text: advanceInboxRecord(record.id, { simulated: true }) }); }
    catch (error) { setFeedback({ text: error.message, error: true }); }
  };
  const reset = () => {
    setConfirmReset(false);
    try {
      resetInboxDemo();
      setSubmittedQuery("");
      setCompletedQuery("");
      setFeedback({ text: "Shared workflow demo data reset" });
    } catch (error) { setFeedback({ text: error.message, error: true }); }
  };
  const trailRecord = viewed && records.find((record) => record.id === viewed.id);
  return (
    <div className="screen active superintendent-inbox">
      <LiveInboxScreen />
      <ScreenHeader
        title="Sample records"
        sub="For trying out the workflow. They are kept in this browser only and are not saved to the server."
      />
      {feedback && <div role={feedback.error ? "alert" : "status"} className={`al ${feedback.error ? "al-d" : "al-s"}`}>{feedback.text}</div>}
      <div className="kpi-row">{[
        ["Waiting on me", mine.length, "Safety Superintendent", "brand-light"],
        ["With other QHSE portals", team.length, "Safety & QHSE Division roles"],
        ["No portal (simulated)", external.length, "Finance, MD, Technical, external"],
        ["Closed by flow", closedCount, "All portals", "success"],
      ].map(([label, value, detail, tone]) => <div className="kpi" key={label}>
        <div className="kl">{label}</div><div className="kv" style={{ color: `var(--${tone || "text"})` }}>{value}</div><div className="kd">{detail}</div>
      </div>)}</div>
      <InboxCard title="Waiting on me" icon="fa-inbox" controls={<span className="muted inbox-handoff-note">Updates live when another portal acts</span>}>
        <InboxTable id="tbl-inbox-me" rows={mine} columns={["Ref", "Record", "Vessel", "Workflow", "My step", "From", "SLA", ""]}
          empty="Nothing waiting on you" render={(record) => {
            const last = (record.hist || []).findLast(([role]) => role !== "SYS") || record.hist?.[0];
            const step = inboxStep(record);
            return [<strong>{ref(record)}</strong>, record.title, record.vessel, workflowFor(record).short,
              <div className="inbox-step"><Badge tone="brand">{step?.[1]}</Badge>{record.status === "Returned" && <Badge tone="gold">Returned</Badge>}</div>,
              <LastAction event={last} showOwner />, <Badge tone="gray">{step?.[2]}</Badge>,
              <button type="button" className="tbtn pri sm" aria-label={`Act on ${record.id}`}
                onClick={() => openForm(inboxAction(record), record.id, "inbox")}>Act</button>];
          }} />
      </InboxCard>
      <InboxCard title={`Submitted / acted on by me — in progress (${submitted.length})`} icon="fa-paper-plane"
        controls={<Search label="Search submissions" value={submittedQuery} onChange={setSubmittedQuery} />}>
        <InboxTable id="tbl-inbox-progress" rows={filter(submitted, submittedQuery)}
          columns={["Ref", "Record", "Vessel", "Workflow", "My last action", "Now", "Action"]}
          empty={submittedQuery ? "No matching records" : "Nothing submitted by you is in progress"}
          render={(record) => [<strong>{ref(record)}</strong>, short(record.title, 46), record.vessel, workflowFor(record).short,
            <LastAction event={lastParticipation(record)} />, <Stage record={record} detail />, view(record)]} />
      </InboxCard>
      <div className="inbox-card-pair">
        <InboxCard title="With other QHSE portals">
          <InboxTable id="tbl-inbox-external" rows={team} columns={["Ref", "Record", "Now with", "Status", "Action"]} empty="None"
            render={(record) => [ref(record), short(record.title, 34), <Badge tone="purple">{inboxRoleName(inboxOwner(record))}</Badge>,
              <Stage record={record} />, view(record)]} />
        </InboxCard>
        <InboxCard title="With roles that have no portal" controls={<Badge tone="gray">Demo: simulate their response</Badge>}>
          <InboxTable id="tbl-inbox-no-portal" rows={external} columns={["Ref", "Record", "Waiting on", "Action"]} empty="None"
            render={(record) => [ref(record), short(record.title, 30),
              <><Badge tone="gray">{inboxRoleName(inboxOwner(record))}</Badge><div className="muted inbox-small">{inboxStep(record)?.[1]}</div></>,
              <div className="inbox-actions"><button type="button" className="tbtn sm" aria-label={`Simulate ${record.id}`} onClick={() => simulate(record)}>
                <i className="fa-solid fa-forward" aria-hidden="true" /> Simulate</button>{view(record)}</div>]} />
        </InboxCard>
      </div>
      <InboxCard title={`Completed — I took part (${completed.length})`} icon="fa-box-archive"
        controls={<div className="ca inbox-completed-controls"><Search label="Search completed records" value={completedQuery} onChange={setCompletedQuery} />
          <button type="button" className="tbtn sm inbox-reset-button" onClick={() => setConfirmReset(true)}><i className="fa-solid fa-rotate" aria-hidden="true" /> Reset demo data</button>
        </div>}>
        <InboxTable id="tbl-inbox-completed" rows={filter(completed, completedQuery)} columns={["Ref", "Record", "Vessel", "Workflow", "Outcome", "My last action", "Action"]}
          empty={completedQuery ? "No matching records" : "None yet"} render={(record) => [ref(record), record.title, record.vessel,
            workflowFor(record).short, <Stage record={record} />, <LastAction event={lastParticipation(record)} />, view(record)]} />
      </InboxCard>
      {viewed && <RecordTrail entry={trailRecord ? { record: trailRecord } : { related: viewed, currentOwner: inboxRoleName(inboxOwner(viewed)) }}
        records={records} onClose={close} onEscalate={(id) => { close(); openForm("m-escalate", id, "inbox"); }} />}
      {confirmReset && <div className="modal-overlay open" onClick={() => setConfirmReset(false)}>
        <section className="modal show psc-reference-modal" role="alertdialog" aria-modal="true" aria-labelledby="inbox-reset-title"
          onClick={(event) => event.stopPropagation()} onKeyDown={(event) => { if (event.key === "Escape") setConfirmReset(false); }}>
          <div className="mhdr"><h3 id="inbox-reset-title">Reset demo data?</h3></div>
          <div className="mbody">This restores the reference workflow records and discards changes to the shared browser demo.</div>
          <div className="mfoot"><button autoFocus type="button" className="tbtn" onClick={() => setConfirmReset(false)}>Cancel</button>
            <button type="button" className="tbtn danger" onClick={reset}>Reset demo data</button></div>
        </section>
      </div>}
    </div>
  );
}
