import { useEffect, useRef, useState } from "react";
import { forms } from "../../shared/forms";
import { useDemoData } from "../../stores/DemoDataContext";
import { roleLabel, useEscalationStore } from "../../shared/services/escalationService";
import { useCapaStore } from "../../shared/services/capaService";
import { saveInvestigation } from "../../shared/services/incidentService";
import { saveTask, taskAssignees } from "../../shared/services/taskService";
import { taskForms } from "../../shared/taskForms";
import { saveReadiness } from "../../shared/services/pscReadinessService";
import { money, saveSpend, spendData, spendRole } from "../../shared/services/spendService";
import { spendForm } from "../../shared/spendForms";
import { saveRiskReview } from "../../shared/services/riskService";
import { saveActivity } from "../../shared/services/activityService";
import { inspectionPlan, saveInspection } from "../../shared/services/inspectionService";
import { saveWorkflowEntry, workflowEntryBudget, workflowEntryForm } from "../../shared/services/workflowEntryService";
import { workflowEntryForms } from "../../shared/workflowReference";
import { advanceInboxRecord, inboxRoleName, inboxStep } from "../../shared/services/inboxService";

const investigationRowCounts = { tl: 3, wit: 2, why: 3, capa: 2 };
const investigationCases = [
  "INC-2026-036 — Mooring snap-back, MV Sea Venture",
  "INC-2026-039 — Davit winch motor, MT Global Horizon",
];

function investigationValues(form, formData) {
  const values = {};
  const submitted = [];
  for (const { fields } of form.sections) {
    for (const field of fields) {
      const { k, l, t } = field;
      let value = formData.get(k);
      if (t === "rows") {
        const rows = {};
        for (const [name, cell] of formData) {
          if (!name.startsWith(`${k}-`)) continue;
          const [, row, column] = name.split("-");
          (rows[row] ||= [])[column] = cell;
        }
        value = Object.values(rows).filter((row) => row.some((cell, index) => (
          cell && (field.cols[index].t !== "select" || cell !== field.cols[index].o[0])
        )));
      } else if (t === "check") value = formData.getAll(k);
      else if (t === "file") value = formData.getAll(k).map((file) => file.name).filter(Boolean);
      if (!value?.length) continue;
      values[k] = value;
      submitted.push([l, t === "rows" ? value.map((row) => row.filter(Boolean).join(" · ")).join(" / ") : value]);
    }
  }
  return { values, submitted };
}

const escalationButtons = {
  "m-escalate": [["Save Draft", "draft"], ["Escalate", "send", "orange", "fa-arrow-up"]],
  "f-esc-ack": [["Return to raiser", "return", "gold", "fa-rotate-left"], ["Escalate further", "escalate", "orange", "fa-arrow-up"], ["Acknowledge", "acknowledge", "pri", "fa-check"]],
  "f-esc-resolve": [["Return to raiser", "return", "gold", "fa-rotate-left"], ["Escalate further", "escalate", "orange", "fa-arrow-up"], ["Resolve", "approve", "success", "fa-gavel"]],
  "f-esc-confirm": [["Reopen", "return", "gold", "fa-rotate-left"], ["Close", "close", "success", "fa-check"]],
  "f-esc-resubmit": [["Withdraw", "reject", "danger", "fa-xmark"], ["Resubmit", "send", "orange", "fa-arrow-up"]],
};
const escalationRoutes = {
  "f-esc-ack": "Acknowledge to accept it. Return it to the raiser if it is not an escalation matter or information is missing (reason required).",
  "f-esc-resolve": "Record the decision and the action taken. The raiser then confirms or reopens. Escalate further sends it one level up (reason required).",
  "f-esc-confirm": "Close if the resolution answers your escalation. Reopen sends it back with your reason.",
  "f-esc-resubmit": "Add the information asked for and resubmit, or withdraw the escalation. Both need a note.",
};
const escalationIcons = {
  "f-esc-ack": "fa-handshake", "f-esc-resolve": "fa-gavel",
  "f-esc-confirm": "fa-flag-checkered", "f-esc-resubmit": "fa-rotate-left",
};

const SELECT_OPTIONS = {
  Vessel: ["MV Crystal Bay", "MV Sea Venture", "MV Oceanic Pride", "MT Global Horizon", "MT Pacific Star"],
  Vessels: ["All vessels", "MV Crystal Bay", "MV Sea Venture", "MV Oceanic Pride", "MT Global Horizon", "MT Pacific Star"],
  Incident: ["INC-2026-043 — Hatch cover injury", "INC-2026-039 — Davit winch motor failure"],
  "Related record": ["INC-2026-043", "INC-2026-039", "RA-010", "INSP-091", "PSC-2026-057", "CAPA-2026-019"],
  "Assign to": ["Fleet Safety Officer", "Safety Assistant", "Safety Manager", "Safety Superintendent", "Master"],
};

function iconForForm(formId = "") {
  if (formId.includes("inc") || formId.includes("nm")) return "fa-triangle-exclamation";
  if (formId.includes("ra")) return "fa-scale-balanced";
  if (formId.includes("insp") || formId.includes("psc")) return "fa-clipboard-check";
  if (formId.includes("bud") || formId.includes("claim")) return "fa-coins";
  if (formId.includes("eq")) return "fa-screwdriver-wrench";
  if (formId.includes("drill") || formId.includes("tbt")) return "fa-person-circle-check";
  if (formId.includes("escalat")) return "fa-arrow-up-right-from-square";
  if (formId.includes("capa")) return "fa-list-check";
  if (formId.includes("assign")) return "fa-user-plus";
  return "fa-file-circle-plus";
}

function iconForSection(heading = "") {
  const text = heading.toLowerCase();
  if (text.includes("vessel") || text.includes("record")) return "fa-ship";
  if (text.includes("incident") || text.includes("event")) return "fa-triangle-exclamation";
  if (text.includes("risk")) return "fa-scale-balanced";
  if (text.includes("evidence") || text.includes("document")) return "fa-paperclip";
  if (text.includes("action") || text.includes("corrective")) return "fa-list-check";
  if (text.includes("approval") || text.includes("budget")) return "fa-coins";
  if (text.includes("schedule") || text.includes("date")) return "fa-calendar-days";
  return "fa-clipboard-list";
}

function iconForField(field) {
  if (field.t === "select") return "fa-list-ul";
  if (field.t === "date" || field.t === "datetime-local" || field.t === "time") return "fa-calendar-days";
  if (field.t === "file") return "fa-paperclip";
  if (field.t === "check" || field.t === "checklist") return "fa-square-check";
  if (field.t === "rows") return "fa-table-list";
  if (field.t === "textarea") return "fa-align-left";
  if (field.t === "number") return "fa-hashtag";
  return "fa-pen-to-square";
}

function Field({ field, id, reportLayout = false, initial, escalationForm = false, readinessLayout = false }) {
  const referenceLayout = reportLayout || escalationForm;
  const t = field.t;
  const label = field.l;
  const options = field.o?.length ? field.o : (SELECT_OPTIONS[label] || []);
  const props = {
    id,
    name: field.k || id,
    className: referenceLayout ? "fc" : "fc form-control",
    required: !!field.req,
    defaultValue: t === "file" ? undefined : initial,
  };
  if (t === "info") return field.message ? <div className="fgroup full"><div className="al al-i">
    <i className="fa-solid fa-circle-info" aria-hidden="true" /><div>{field.message}</div>
  </div></div> : null;
  if (t === "table-ro") return <div className="fgroup full">
    <label>{label}</label>
    <div className="tw"><table className="ct">
      <thead><tr>{field.cols.map((column) => <th key={column} scope="col">{column}</th>)}</tr></thead>
      <tbody>{initial?.length ? initial.map((row, index) => <tr key={index}>{row.map((cell, ci) => <td key={ci}>{cell || "—"}</td>)}</tr>)
        : <tr><td colSpan={field.cols.length} className="muted">None reported</td></tr>}</tbody>
    </table></div>
  </div>;
  if (t === "rows" || t === "checklist")
    return (
      <div className="fgroup full">
        <label>{!field.investigation && !readinessLayout && <i className={`fa-solid ${iconForField(field)} field-icon`} aria-hidden="true" />}{label}</label>
        <RowsField field={field} id={id} initial={initial} />
      </div>
    );
  if (t === "check")
    return (
      <fieldset className="fgroup full">
        <legend>{!field.investigation && <i className={`fa-solid ${iconForField(field)} field-icon`} aria-hidden="true" />}{label}</legend>
        <div className="chk">
          {(field.o || []).map((option, i) => (
            <label key={option}>
              <input type="checkbox" name={field.k || id} value={option} defaultChecked={initial?.includes(option)} />
              {option}
            </label>
          ))}
        </div>
      </fieldset>
    );
  let control;
  if (t === "rotext") control = <textarea {...props} rows={3} readOnly />;
  else if (t === "select")
    control = (
      <select {...props} className={referenceLayout ? "fc" : "fc form-select"}
        defaultValue={initial ?? (referenceLayout && !field.req ? options[0] : "")}>
        {(!referenceLayout || field.req) && <option value="">{referenceLayout ? "— Select —" : `Select ${label.toLowerCase()}`}</option>}
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    );
  else if (t === "textarea") control = <textarea {...props} rows={field.rows ?? 3} placeholder={escalationForm ? field.p : undefined} />;
  else
    control = (
      <input
        {...props}
        type={t === "ro" ? "text" : t === "file" ? "file" : t || "text"}
        readOnly={t === "ro"}
        multiple={t === "file"}
        placeholder={escalationForm ? field.p : undefined}
      />
    );
  return (
    <div className={`fgroup ${field.full || t === "textarea" ? "full" : ""}`}>
      <label htmlFor={id}>
        {!referenceLayout && <i className={`fa-solid ${iconForField(field)} field-icon`} aria-hidden="true" />}
        {label}
        {field.req && <span className="rq"> *</span>}
        {escalationForm && field.reqOn && <span className="rq" title="Required for some actions"> †</span>}
      </label>
      {control}
      {field.hint && <small className="hint">{field.hint}</small>}
      {t === "file" && Array.isArray(initial) && initial.length > 0 && (
        <small className="hint">Saved file names: {initial.join(", ")}</small>
      )}
      {escalationForm && field.k === "to" && <small className="hint">Normally the next level up — see the Escalation Matrix</small>}
    </div>
  );
}

function RowsField({ field, id, initial }) {
  const reference = field.investigation;
  const count = Math.max(initial?.length || 0, field.initialRows || 1);
  const [rows, setRows] = useState(() => Array.from({ length: count }, (_, index) => index));
  const next = useRef(count);
  const checklist = field.t === "checklist";
  const checklistKey = checklist && field.k;
  const columns = checklist
    ? [
        { l: "Check item" },
        { l: "Result", t: "select", o: ["Yes", "No", "N/A"] },
        { l: "Remarks" },
      ]
    : field.cols || [];
  return (
    <>
      <div className={reference ? "rt-wrap" : "table-responsive"}>
        <table className={reference ? "ct rt" : "ct"}>
          <thead>
            <tr>
              {columns.map((c, i) => (
                <th key={i}>{c.l}</th>
              ))}
              {!checklist && <th>{!reference && "Action"}</th>}
            </tr>
          </thead>
          <tbody>
            {(checklist ? field.o || [] : rows).map((row, ri) => (
              <tr key={row}>
                {columns.map((c, ci) => (
                  <td key={ci}>
                    {checklist && ci === 0 ? (
                      row
                    ) : c.t === "calc" ? (
                      "—"
                    ) : c.t === "select" ? (
                      <select
                        className={reference || checklistKey ? "fc sm" : "fc"}
                        aria-label={`${c.l} row ${ri + 1}`}
                        name={checklistKey ? `${checklistKey}-${ri}-${ci}` : field.initialRows ? `${field.k}-${row}-${ci}` : undefined}
                        defaultValue={initial?.[checklist ? ri : row]?.[ci] || (reference || checklistKey ? c.o?.[0] : "")}
                      >
                        {!reference && !checklistKey && <option value="">Select</option>}
                        {(c.o || []).map((o) => (
                          <option key={o}>{o}</option>
                        ))}
                      </select>
                    ) : (
                      <input
                        className={reference || checklistKey ? "fc sm" : "fc"}
                        style={reference && c.w ? { minWidth: c.w } : undefined}
                        type={c.t || "text"}
                        aria-label={`${c.l} row ${ri + 1}`}
                        name={checklistKey ? `${checklistKey}-${ri}-${ci}` : `${field.initialRows ? field.k : id}-${row}-${ci}`}
                        defaultValue={initial?.[checklist ? ri : row]?.[ci]}
                      />
                    )}
                  </td>
                ))}
                {!checklist && (
                  <td>
                    <button
                      type="button"
                      className={reference ? "tbtn sm" : "tbtn"}
                      
                      aria-label={`Remove row ${ri + 1}`}
                      onClick={() => {
                        if (rows.length > 1) setRows(rows.filter((r) => r !== row));
                        else if (!reference) setRows([next.current++]);
                      }}
                    >
                      {reference ? <i className="fa-solid fa-xmark" aria-hidden="true" /> : "Remove"}
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      {!checklist && (
        <button
          type="button"
          className={reference ? "tbtn sm investigation-add-row" : "tbtn mt-2"}
          onClick={() => setRows([...rows, next.current++])}
        >
          {reference && <i className="fa-solid fa-plus" aria-hidden="true" />} Add row
        </button>
      )}
      </div>
    </>
  );
}


const FORM_TABLE = {
  "f-inc":"tbl-inc", "f-nm":"tbl-inc", "f-eq":"tbl-eq",
  "f-insp":"tbl-insp", "f-ra":"tbl-ra",
};
const PREFIX = { "tbl-inc":"INC-DEMO", "tbl-capa":"CAPA-DEMO", "tbl-eq":"EQ-DEMO", "tbl-insp":"INSP-DEMO", "tbl-inv":"INV-DEMO", "tbl-ra":"RA-DEMO", "tbl-psc":"PSC-DEMO", "tbl-activities":"ACT-DEMO", "tbl-tasks-assigned-by-me":"TSK-DEMO", "tbl-esc-raised":"ESC-DEMO", "tbl-bud":"BUD-DEMO" };
function buildDemoRecord(formId, targetId, count, form, values) {
  const prefix = PREFIX[targetId] || "DEMO";
  const ref = `${prefix}-${String(count + 1).padStart(3, "0")}`;
  const allFields = (form?.sections || []).flatMap((section) => section.fields || []);
  const get = (...keys) => {
    for (const key of keys) if (values[key]) return values[key];
    const field = allFields.find((candidate) => keys.includes(candidate.k));
    return field ? values[field.k] || values[field.l] || "" : "";
  };
  const vessel = get("vessel", "Vessel") || "Fleet";
  const today = new Date().toLocaleDateString("en-GB", { day:"2-digit", month:"short", year:"numeric" });
  if (targetId === "tbl-inc") return { ID:ref, Date:get("dt") || today, Vessel:vessel, Type:get("type", "kind", "event_type") || "Safety event", Severity:get("sev", "severity") || "Under review", "Reported By":get("rep") || "Portal user", Description:get("desc", "summary", "details") || "New report submitted", Status:"New", Action:"Review" };
  if (targetId === "tbl-insp") return { ID:ref, Vessel:vessel, Type:get("type") || "Safety inspection", Inspector:get("insp") || "Safety Superintendent", Date:get("date", "dt") || today, Port:get("port") || "To be confirmed", Findings:"0", Major:"0", Status:"Planned", Action:"Open" };
  if (targetId === "tbl-ra") return { "RA ID":ref, Vessel:vessel, Task:get("task", "title") || "Risk assessment", "L × S":"—", Score:"Pending review", Stage:"Submitted", Action:"Review" };
  if (targetId === "tbl-eq") return { Equipment:get("eq", "item", "desc") || "Reported equipment defect", Type:get("type") || "Safety equipment", Vessel:vessel, Qty:get("qty") || "1", "Last Service":"—", "Next Service":"To be confirmed", Status:"Defect open", Action:"Review" };
  return { Ref:ref, ...values, Vessel:vessel, Status:"Submitted", Action:"Open" };
}
export default function FormModal({ formId, recordId, source, onClose, onConfirm }) {
  const fromInbox = source === "inbox";
  const spendLayout = ["f-bud-req", "f-claim", "f-bud", "f-clm"].includes(formId);
  const spendEntry = formId === "f-bud-req" || formId === "f-claim";
  const workflowEntry = Boolean(workflowEntryForms[formId]);
  const nativeWorkflow = useEscalationStore((state) => workflowEntry ? state.native : null);
  const entryBudget = workflowEntry ? workflowEntryBudget(nativeWorkflow) : null;
  const nativeSpend = useEscalationStore((state) => spendLayout ? state.native : null);
  const budget = spendLayout ? spendData(nativeSpend) : null;
  const spendDefinition = spendLayout ? spendForm(formId, budget.lines) : null;
  const spending = budget?.records.find(({ id }) => id === recordId);
  const spendingLine = budget?.lines.find(({ id }) => id === spending?.data.line_id);
  const readinessLayout = formId === "f-pscprep";
  const riskLayout = formId === "f-ra-review";
  const inspectionLayout = formId === "f-insp" && Boolean(recordId);
  const inboxLayout = formId === "f-act" && Boolean(recordId);
  const scheduleLayout = formId === "f-drill-sched" || formId === "f-tbt-sched";
  const investigationLayout = formId === "f-invrep-sub" && Boolean(recordId);
  const related = useEscalationStore((state) => state.sourceRecords.find(({ id }) => id === recordId));
  const caseLabel = `${recordId} — ${related?.title || ""}, ${related?.vessel || ""}`;
  const caseOptions = investigationCases.some((option) => option.startsWith(`${recordId} — `))
    ? investigationCases : [...investigationCases, caseLabel];
  const taskForm = taskForms[formId];
  const definition = workflowEntry ? workflowEntryForm(formId, entryBudget) : spendDefinition || taskForm || forms[formId];
  const form = inboxLayout ? {
    ...definition, title: (related && inboxStep(related)?.[1]) || definition.title,
    route: "Completing this step moves the record to the next role.",
    buttons: [["Complete step", "complete", "pri", "fa-check"]],
    sections: definition.sections.map((section) => ({ ...section, fields: section.fields.map((field) => ({
      ...field, k: field.k || field.l.toLowerCase(),
    })) })),
  } : inspectionLayout ? {
    ...definition, icon: "fa-magnifying-glass",
    route: "The Master is sent the findings to respond to; then the Safety Manager signs off.",
    sections: definition.sections.map((section) => ({ ...section, fields: section.fields.map((field) => ({
      ...field,
      k: field.k || field.l.toLowerCase().replaceAll(" ", "_"),
      ...(field.t === "textarea" && { rows: 2 }),
      ...(field.k === "vessel" && { o: ["MV Pacific Voyager", "MV Oceanic Pride", "MT Pacific Star", "MV Crystal Bay", "MT Global Horizon", "MV Sea Venture"] }),
      ...(field.k === "findings" && { initialRows: 2, investigation: true }),
    })) })),
  } : scheduleLayout ? {
    ...definition, icon: "fa-calendar-plus",
    route: formId === "f-drill-sched"
      ? "Issuing sends the drill to the Master and notifies the Fleet Safety Officer, Safety Superintendent and Safety Manager. The vessel reports back with photos, notes, observations and lessons learned."
      : "Issuing sends the topic and material to the Master and notifies the Fleet Safety Officer, Safety Superintendent and Safety Manager.",
    buttons: [["Save Draft", "draft"], ["Issue to vessel", "issue", "pri", "fa-paper-plane"]],
    sections: definition.sections.map((section) => ({
      ...section, fields: section.fields.flatMap((field) => {
        if (field.k === "vessel") return [{ ...field, o: ["MV Pacific Voyager", ...field.o.filter((vessel) => vessel !== "MV Pacific Voyager")] }];
        if (field.k === "scenario") return [{ ...field, p: "e.g. Fire in engine-room purifier room; muster, boundary cooling, SCBA team entry" }];
        if (field.k === "evidence") return [{ t: "info", message: "Vessel must send" }, field];
        if (field.k === "topic") return [{ ...field, p: "e.g. Enclosed space — atmosphere testing" }];
        if (field.k === "rel") return [{ ...field, p: "SB-, CAPA-, INC-" }];
        return [field];
      }),
    })),
  } : investigationLayout ? {
    ...definition, icon: "fa-file-circle-check",
    route: "Goes to the Safety Manager for approval; approved CAPAs are sent to their owners.",
    sections: definition.sections.map((section) => ({
      ...section,
      fields: section.fields.map((field) => ({
        ...field,
        ...(field.k === "inc" ? { o: caseOptions } : {}),
        investigation: true,
        initialRows: investigationRowCounts[field.k],
      })),
    })),
  } : definition;
  const reportLayout = formId === "m-report";
  const raiseLayout = formId === "m-escalate";
  const acknowledgeLayout = formId === "f-esc-ack";
  const capaLayout = formId === "m-capa";
  const escalationForm = Boolean(escalationButtons[formId]);
  const referenceModal = escalationForm || capaLayout || investigationLayout || readinessLayout || spendLayout || riskLayout || scheduleLayout || inspectionLayout || workflowEntry || inboxLayout || Boolean(taskForm);
  const record = useEscalationStore((state) => state.records.find(({ id }) => id === recordId));
  const draft = useEscalationStore((state) => state.draft);
  const capaDraft = useCapaStore((state) => state.native.ssuptCapaDraft);
  const investigationDraft = useEscalationStore((state) => state.native.ssuptInvestigationDrafts?.[recordId]);
  const taskDraft = useEscalationStore((state) => state.native.ssuptTaskDrafts?.[recordId]);
  const readinessDraft = useEscalationStore((state) => state.native.ssuptReadinessDraft);
  const inspectionDraft = useEscalationStore((state) => state.native.ssuptInspectionDrafts?.[recordId]);
  const initial = formId === "m-escalate" ? (related ? {
    to: "Safety Manager", rel: related.id, vessel: related.vessel, subj: `${related.id}: ${related.title}`,
  } : draft) : capaLayout ? capaDraft : investigationLayout ? {
    ...investigationDraft,
    inc: caseOptions.find((option) => option === investigationDraft?.inc || option === related?.data?.inc)
      || (investigationDraft?.inc === caseLabel ? caseOptions.find((option) => option.startsWith(`${recordId} — `)) : ""),
  } : readinessLayout ? readinessDraft : inboxLayout ? {
    ref: recordId, title: related?.title, step: related && inboxStep(related)?.[1],
    prev: related?.hist?.length ? `${related.hist.at(-1)[1]} — ${inboxRoleName(related.hist.at(-1)[0])}` : "—",
  } : workflowEntry ? {
    ...nativeWorkflow.ssuptWorkflowDrafts?.[formId], pool_now: money(entryBudget.unallocated),
  } : inspectionLayout ? {
    ...(recordId === "INSP-091" && inspectionPlan), vessel: related?.vessel, ...related?.data, ...inspectionDraft,
  } : scheduleLayout ? related?.data : riskLayout ? related && {
    ref: `${related.id} — ${related.vessel}`, task: related.data.task || related.title,
    score: related.data.scoreLabel || related.data.score, fsoCheck: related.data.fsoCheck || "Passed — Ahmad Hassan",
  } : spendLayout ? spending && {
    ...spending.data, ref: spending.id, vessel: spending.vessel, req: spendRole(spending.by),
    line: spendingLine ? `${spendingLine.id} — ${spendingLine.description} (available ${money(spendingLine.available)})` : "",
    avail_now: spendingLine && money(spendingLine.available),
    amt: ["f-bud", "f-clm"].includes(formId) ? money(spending.data.amt) : spending.data.amt,
    acct_no: undefined, acct_mask: (spending.data.acct_last4 || spending.data.acct_no) &&
      `•••• ${String(spending.data.acct_last4 || spending.data.acct_no).slice(-4)}`,
    pay_amt_m: spending.data.pay_amt && money(spending.data.pay_amt), inv_m: "Receipts attached",
  } : taskForm && related ? {
    ...related.data, ...taskDraft, ref: related.id, task: related.title, vessel: related.vessel,
    req: roleLabel(related.by), assignee: roleLabel(related.data.assignee_role),
    who: Object.keys(taskAssignees).find((option) => taskAssignees[option] === related.data.assignee_role),
  } : record && {
    ...record,
    ref: record.vessel && record.vessel !== "All" ? `${record.id} — ${record.vessel}` : record.id,
    raiser: record.auto ? `${record.raiser} (AUTO — SLA breach)` : record.raiser,
  };
  const actionRef = useRef(null);
  const { rowsFor, addRow } = useDemoData();
  const formRef = useRef(null);
  const [submitted, setSubmitted] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");
  const [error, setError] = useState("");
  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    if (inboxLayout) {
      try { onConfirm(advanceInboxRecord(recordId, { remarks: formData.get("remarks") })); }
      catch (failure) { setError(failure.message); }
      return;
    }
    if (taskForm || readinessLayout || spendLayout || riskLayout || scheduleLayout || inspectionLayout || workflowEntry) {
      const values = {};
      const fields = [];
      for (const { fields: section } of form.sections) {
        for (const field of section) {
          if (["ro", "rotext", "table-ro", "info"].includes(field.t)) continue;
          let value = formData.get(field.k);
          if (field.t === "check") value = formData.getAll(field.k);
          if (field.t === "file") {
            const filenames = formData.getAll(field.k).map((file) => file.name).filter(Boolean);
            value = filenames.length ? (spendLayout || scheduleLayout || inspectionLayout ? filenames : filenames.join(", ")) : initial?.[field.k];
          }
          if (field.t === "rows") {
            const rows = new Map();
            for (const [name, cell] of formData) {
              if (!name.startsWith(`${field.k}-`)) continue;
              const [, row, column] = name.split("-");
              if (!rows.has(row)) rows.set(row, []);
              rows.get(row)[column] = cell;
            }
            value = [...rows.values()].filter((row) => inspectionLayout ? row[0]?.trim() : row.some(Boolean));
          }
          if (field.t === "checklist") {
            const checks = field.o.map((label, index) => [
              label, formData.get(`${field.k}-${index}-1`) || "Yes", formData.get(`${field.k}-${index}-2`),
            ]);
            value = readinessLayout || inspectionLayout ? checks : checks.map((row) => row.filter(Boolean).join(" · ")).join(" / ");
          }
          if (!value) continue;
          values[field.k] = value;
          if (field.k !== "acct_no") fields.push([field.l, value]);
        }
      }
      try {
        if (spendLayout || scheduleLayout || workflowEntry) {
          const action = actionRef.current || form.buttons?.at(-1)[1] || "submit";
          if (action !== "draft" && form.sections.some(({ fields }) => fields.some(({ k, req }) => req && !String(values[k] ?? "").trim()))) {
            throw new Error("Complete the required fields.");
          }
          onConfirm(workflowEntry ? saveWorkflowEntry(formId, action, values, fields)
            : scheduleLayout ? saveActivity(formId, recordId, action, values, fields) : saveSpend(formId, recordId, action, values, fields));
        } else if (inspectionLayout) onConfirm(saveInspection(recordId, actionRef.current || "submit", values, fields));
        else if (riskLayout) onConfirm(saveRiskReview(recordId, actionRef.current || "approve", values, fields));
        else onConfirm(readinessLayout ? saveReadiness(actionRef.current || "submit", values)
          : saveTask(recordId, actionRef.current || taskForm.buttons.at(-1)[1], values, fields));
      }
      catch (failure) { setError(failure.message); }
      return;
    }
    if (investigationLayout) {
      const { values, submitted } = investigationValues(form, formData);
      if (!values.evidence && investigationDraft?.evidence?.length) {
        values.evidence = investigationDraft.evidence;
        submitted.push(["Evidence pack", values.evidence]);
      }
      try { onConfirm(saveInvestigation(recordId, actionRef.current || "submit", values, submitted)); }
      catch (failure) { setError(failure.message); }
      return;
    }
    const values = Object.fromEntries(formData.entries());
    if (capaLayout) {
      try { onConfirm(useCapaStore.getState().saveCapa(actionRef.current || "submit", values)); }
      catch (failure) { setError(failure.message); }
      return;
    }
    if (escalationForm) {
      try {
        const store = useEscalationStore.getState();
        if (values.evidence?.name !== undefined) values.evidence = values.evidence.name;
        const message = formId === "m-escalate"
          ? store.raise(actionRef.current || "send", { ...values, attachments: values.attachments?.name || draft?.attachments })
          : store.act(recordId, formId, actionRef.current, values);
        onConfirm(message);
      } catch (failure) { setError(failure.message); }
      return;
    }
    if (reportLayout) {
      if (values.rep) onConfirm(`${values.rep} generated`);
      return;
    }
    const targetId = FORM_TABLE[formId];
    if (!targetId) { setSubmitMessage("This form is ready for entry."); return; }
    const row = buildDemoRecord(formId, targetId, rowsFor(targetId).length, form, values);
    addRow(targetId, row); setSubmitted(true); setSubmitMessage(`${row.ID || row.Ref || row.CAPA || row.Task || "Record"} saved in this browser.`);
  };
  const ref = useRef(null);
  useEffect(() => {
    const previous = document.activeElement;
    const dialog = ref.current;
    (reportLayout || referenceModal ? dialog : dialog?.querySelector("button, input, select, textarea"))?.focus();
    function keydown(e) {
      if (e.key === "Escape") onClose();
      if (e.key !== "Tab") return;
      const controls = [
        ...ref.current.querySelectorAll("button, input, select, textarea"),
      ].filter((el) => !el.disabled);
      const first = controls[0],
        last = controls.at(-1);
      if (e.shiftKey && (document.activeElement === first || document.activeElement === dialog)) {
        e.preventDefault();
        last?.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first?.focus();
      }
    }
    document.addEventListener("keydown", keydown);
    return () => {
      document.removeEventListener("keydown", keydown);
      previous?.focus();
    };
  }, [onClose, reportLayout, referenceModal]);
  return (
    <div className={`modal-overlay open${fromInbox ? " inbox-action-overlay" : ""}${spendEntry || riskLayout || scheduleLayout || inspectionLayout || workflowEntry ? " spend-entry-overlay" : reportLayout ? " report-overlay" : escalationForm || capaLayout || investigationLayout ? " escalation-overlay" : ""}`} onClick={onClose}>
      <section
        ref={ref}
        className={reportLayout ? "modal show report-modal" : referenceModal
          ? `modal show escalation-form${workflowEntry || inboxLayout ? " psc-reference-modal psc-check-modal spend-entry-modal" : inspectionLayout ? " psc-reference-modal psc-check-modal spend-entry-modal inspection-report-modal wide" : scheduleLayout ? " psc-reference-modal psc-check-modal spend-entry-modal activity-form" : spendLayout ? ` psc-reference-modal psc-check-modal${spendEntry ? " spend-entry-modal" : ""}${form.wide ? " wide" : ""}` : taskForm ? " escalation-reference-modal task-workflow-modal" : riskLayout ? " psc-reference-modal psc-check-modal ra-review-modal wide" : readinessLayout ? " psc-reference-modal psc-check-modal wide" : investigationLayout ? " escalation-reference-modal investigation-report-modal wide" : capaLayout ? " escalation-reference-modal" : raiseLayout ? " escalation-reference-modal raise-escalation-modal"
            : acknowledgeLayout ? " escalation-reference-modal acknowledge-escalation-modal" : formId === "f-esc-resolve" ? " wide" : ""}` : "modal show wide"}
        role="dialog"
        data-form-source={fromInbox ? "inbox" : undefined}
        aria-modal="true"
        tabIndex={reportLayout || referenceModal ? -1 : undefined}
        aria-labelledby="form-title"
        aria-describedby="form-note"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mhdr">
          <h3 id="form-title"><i className={`fa-solid ${form?.icon || escalationIcons[formId] || iconForForm(formId)}${reportLayout || referenceModal ? "" : " form-title-icon"}`} aria-hidden="true" />{form?.title || "Record form"}</h3>
          <button
            type="button"
            className="tbtn"
            aria-label="Close form"
            onClick={onClose}
          >
            {reportLayout || referenceModal ? <i className="fa-solid fa-times" aria-hidden="true" /> : "×"}
          </button>
        </div>
        <div className="mbody">
          {capaLayout && <div className="wf-tag"><i className="fa-solid fa-diagram-project" aria-hidden="true" /> Workflow: <strong>Corrective &amp; Preventive Action</strong> · Step 1 of 6</div>}
          {(raiseLayout || acknowledgeLayout) && (
            <div className="wf-tag">
              <i className="fa-solid fa-diagram-project" aria-hidden="true" /> Workflow:{" "}
              <strong>Escalation — Raise, Acknowledge, Resolve &amp; Confirm</strong> · Step {raiseLayout ? 1 : 2} of 4
            </div>
          )}
          {investigationLayout && <div className="wf-tag"><i className="fa-solid fa-diagram-project" aria-hidden="true" /> Workflow: <strong>Incident Reporting &amp; Investigation</strong> · Step 4 of 8</div>}
          {taskForm && <div className="wf-tag"><i className="fa-solid fa-diagram-project" aria-hidden="true" /> Workflow: <strong>Task Assignment &amp; Close-Out</strong> · Step {taskForm.step} of 4</div>}
          {riskLayout && <div className="wf-tag"><i className="fa-solid fa-diagram-project" aria-hidden="true" /> Workflow: <strong>Risk Assessment &amp; JSA Approval</strong> · Step 4 of 7</div>}
          {inspectionLayout && <div className="wf-tag"><i className="fa-solid fa-diagram-project" aria-hidden="true" /> Workflow: <strong>Shore Safety Inspection</strong> · Step 3 of 6</div>}
          {scheduleLayout && <div className="wf-tag"><i className="fa-solid fa-diagram-project" aria-hidden="true" /> Workflow: <strong>
            {formId === "f-drill-sched" ? "Drill — Schedule, Conduct & Evaluate" : "Toolbox Talk & Onboard Training — Schedule, Conduct & Review"}
          </strong> · Step 1 of {formId === "f-drill-sched" ? 7 : 6}</div>}
          {!reportLayout && !referenceModal && <p id="form-note" className="muted">
            {form?.route || "Enter the details below. Submissions are saved locally as demo records."}
          </p>}
          {submitMessage && <div className="al al-s" role="status">{submitMessage}</div>}
          {error && <div className="al al-d" role="alert">{error}</div>}
          <form ref={formRef} onSubmit={handleSubmit} noValidate={referenceModal}>
            {form?.sections.map((section, si) => (
              <section className="fsec" key={si}>
                {section.heading && <h4>{!referenceModal && <i className={`fa-solid ${iconForSection(section.heading)} form-section-icon`} aria-hidden="true" />}{section.heading}</h4>}
                <div className="fgrid">
                  {section.fields.map((field, fi) => (
                    <Field
                      key={`${formId}-${si}-${fi}`}
                      field={field}
                      id={`${formId}-${si}-${fi}`}
                      reportLayout={reportLayout}
                      escalationForm={referenceModal}
                      readinessLayout={readinessLayout || spendLayout || riskLayout || inspectionLayout}
                      initial={initial?.[field.k]}
                    />
                  ))}
                </div>
              </section>
            ))}
          </form>
        </div>
        <div className="mfoot">
          {(reportLayout || referenceModal) && <div id="form-note" className="route"><i className="fa-solid fa-route" aria-hidden="true" />{form.route || escalationRoutes[formId]}</div>}
          <button type="button" className="tbtn" onClick={onClose}>
            {reportLayout || referenceModal ? "Cancel" : "Close"}
          </button>
          {referenceModal ? (form.buttons || escalationButtons[formId] || [["Save Draft", "draft"], ["Submit", "submit", "pri", "fa-paper-plane"]]).map(([label, action, tone, icon]) => (
            <button type="button" key={action} className={`tbtn${tone ? ` ${tone}` : ""}`}
              onClick={() => { actionRef.current = action; formRef.current?.requestSubmit(); }}>
              {icon && <i className={`fa-solid ${icon}`} aria-hidden="true" />}{label}
            </button>
          )) : <button type="button" className="tbtn pri" onClick={() => formRef.current?.requestSubmit()}>
            {reportLayout && <i className="fa-solid fa-file-export" aria-hidden="true" />}
            {submitted ? "Save another" : form?.submitLabel || "Submit"}
          </button>}
        </div>
      </section>
    </div>
  );
}





