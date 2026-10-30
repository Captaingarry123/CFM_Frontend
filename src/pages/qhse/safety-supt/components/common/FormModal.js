import { useEffect, useRef, useState } from "react";
import { forms } from "../../shared/forms";
import { useDemoData } from "../../stores/DemoDataContext";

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

function Field({ field, id }) {
  const t = field.t;
  const label = field.l;
  const options = field.o?.length ? field.o : (SELECT_OPTIONS[label] || []);
  const props = {
    id,
    name: field.k || id,
    className: "fc form-control",
    required: !!field.req,
  };
  if (t === "info") return null;
  if (t === "rows" || t === "checklist")
    return (
      <div className="fgroup full">
        <label><i className={`fa-solid ${iconForField(field)} field-icon`} aria-hidden="true" />{label}</label>
        <RowsField field={field} id={id} />
      </div>
    );
  if (t === "check")
    return (
      <fieldset className="fgroup full">
        <legend><i className={`fa-solid ${iconForField(field)} field-icon`} aria-hidden="true" />{label}</legend>
        <div className="chk">
          {(field.o || []).map((option, i) => (
            <label key={option}>
              <input type="checkbox" name={id} value={option} />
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
      <select {...props} className="fc form-select" defaultValue="">
        <option value="">Select {label.toLowerCase()}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    );
  else if (t === "textarea") control = <textarea {...props} rows={3} />;
  else
    control = (
      <input
        {...props}
        type={t === "ro" ? "text" : t === "file" ? "file" : t || "text"}
        readOnly={t === "ro"}
        multiple={t === "file"}
      />
    );
  return (
    <div className={`fgroup ${field.full || t === "textarea" ? "full" : ""}`}>
      <label htmlFor={id}>
        <i className={`fa-solid ${iconForField(field)} field-icon`} aria-hidden="true" />
        {label}
        {field.req && <span className="rq"> *</span>}
      </label>
      {control}
    </div>
  );
}

function RowsField({ field, id }) {
  const [rows, setRows] = useState([0]);
  const next = useRef(1);
  const checklist = field.t === "checklist";
  const columns = checklist
    ? [
        { l: "Check item" },
        { l: "Result", t: "select", o: ["Yes", "No", "N/A"] },
        { l: "Remarks" },
      ]
    : field.cols || [];
  return (
    <>
      <div className="table-responsive">
        <table className="ct">
          <thead>
            <tr>
              {columns.map((c, i) => (
                <th key={i}>{c.l}</th>
              ))}
              {!checklist && <th>Action</th>}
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
                        className="fc"
                        aria-label={`${c.l} row ${ri + 1}`}
                        defaultValue=""
                      >
                        <option value="">Select</option>
                        {(c.o || []).map((o) => (
                          <option key={o}>{o}</option>
                        ))}
                      </select>
                    ) : (
                      <input
                        className="fc"
                        type={c.t || "text"}
                        aria-label={`${c.l} row ${ri + 1}`}
                        name={`${id}-${row}-${ci}`}
                      />
                    )}
                  </td>
                ))}
                {!checklist && (
                  <td>
                    <button
                      type="button"
                      className="tbtn"
                      
                      aria-label={`Remove row ${ri + 1}`}
                      onClick={() => setRows(rows.length > 1 ? rows.filter((r) => r !== row) : [next.current++])}
                    >
                      Remove
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {!checklist && (
        <button
          type="button"
          className="tbtn mt-2"
          onClick={() => setRows([...rows, next.current++])}
        >
          Add row
        </button>
      )}
    </>
  );
}


const FORM_TABLE = {
  "f-inc":"tbl-inc", "f-nm":"tbl-inc", "m-capa":"tbl-capa", "f-eq":"tbl-eq",
  "f-insp":"tbl-insp", "f-invrep-sub":"tbl-inv", "f-ra":"tbl-ra", "f-pscprep":"tbl-psc",
  "f-drill-sched":"tbl-activities", "f-tbt-sched":"tbl-activities", "m-assign":"tbl-tasks-assigned-by-me",
  "m-escalate":"tbl-esc-raised", "f-bud-req":"tbl-bud", "f-claim":"tbl-bud", "m-report":"tbl-reports",
};
const PREFIX = { "tbl-inc":"INC-DEMO", "tbl-capa":"CAPA-DEMO", "tbl-eq":"EQ-DEMO", "tbl-insp":"INSP-DEMO", "tbl-inv":"INV-DEMO", "tbl-ra":"RA-DEMO", "tbl-psc":"PSC-DEMO", "tbl-activities":"ACT-DEMO", "tbl-tasks-assigned-by-me":"TSK-DEMO", "tbl-esc-raised":"ESC-DEMO", "tbl-bud":"BUD-DEMO", "tbl-reports":"RPT-DEMO" };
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
  if (targetId === "tbl-activities") return { Ref:ref, Type:formId.includes("drill") ? "Drill" : "Toolbox talk", Vessel:vessel, Activity:get("drill", "topic", "title") || "Scheduled activity", "Planned / held":get("plan_date", "date") || today, "Scheduled by":"Portal user", "Current step":"Scheduled", With:"Master", Photos:"—", Action:"Open" };
  if (targetId === "tbl-tasks-assigned-by-me") return { Task:ref, Title:get("task", "title", "desc") || "New team task", "Assigned To":get("who", "assignee") || "Safety Assistant", Due:get("due") || "Not set", Priority:get("pri") || "Normal", Status:"Assigned", Action:"Open" };
  if (targetId === "tbl-esc-raised") return { Ref:ref, "Escalated to":get("to") || "Safety Manager", Subject:get("subj", "subject", "desc") || "New escalation", Related:get("rel") || "—", Priority:get("pri") || "Normal", Status:"Open", With:get("to") || "Safety Manager", Action:"Acknowledge" };
  if (targetId === "tbl-bud") return { Ref:ref, Item:get("item", "purpose", "desc") || (formId === "f-claim" ? "Already-paid claim" : "Spend request"), Line:get("line") || "Safety", Vessel:vessel, Amount:get("amt", "amount") || "Pending", "Requested by":"Portal user", Status:"Submitted", With:"Safety Superintendent", Action:"Review" };
  if (targetId === "tbl-capa") return { CAPA:ref, Source:get("src", "rel") || "New finding", Vessel:vessel, "Root Cause":get("root", "rc") || "Under review", "Corrective action":get("act", "action", "desc") || "Action to be confirmed", Owner:get("owner") || "Master", Due:get("due") || "Not set", Status:"Open", Action:"Review" };
  if (targetId === "tbl-eq") return { Equipment:get("eq", "item", "desc") || "Reported equipment defect", Type:get("type") || "Safety equipment", Vessel:vessel, Qty:get("qty") || "1", "Last Service":"—", "Next Service":"To be confirmed", Status:"Defect open", Action:"Review" };
  if (targetId === "tbl-psc") return { Ref:ref, Vessel:vessel, Port:get("port") || "To be confirmed", MOU:get("mou") || "—", ETA:get("eta") || "To be confirmed", Result:"Readiness check submitted", Action:"Review" };
  if (targetId === "tbl-inv") return { Ref:ref, Incident:get("inc", "rel") || "Incident under investigation", Vessel:vessel, Method:get("method") || "Root cause analysis", "Root Cause":get("root", "cause") || "Under review", Submitted:today, Status:"Submitted", Action:"Review" };
  if (targetId === "tbl-reports") return { Report:get("report", "title") || "Generated safety report", Type:get("type") || "Portal report", Period:get("period") || today, "Generated on":today, Status:"Ready", Action:"Open" };
  return { Ref:ref, ...values, Vessel:vessel, Status:"Submitted", Action:"Open" };
}
export default function FormModal({ formId, onClose }) {
  const form = forms[formId];
  const { rowsFor, addRow } = useDemoData();
  const formRef = useRef(null);
  const [submitted, setSubmitted] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");
  const handleSubmit = (event) => {
    event.preventDefault();
    const targetId = FORM_TABLE[formId];
    if (!targetId) { setSubmitMessage("This form is ready for entry."); return; }
    const values = Object.fromEntries(new FormData(event.currentTarget).entries());
    const row = buildDemoRecord(formId, targetId, rowsFor(targetId).length, form, values);
    addRow(targetId, row); setSubmitted(true); setSubmitMessage(`${row.ID || row.Ref || row.CAPA || row.Task || "Record"} saved in this browser.`);
  };
  const ref = useRef(null);
  useEffect(() => {
    const previous = document.activeElement;
    ref.current?.querySelector("button, input, select, textarea")?.focus();
    function keydown(e) {
      if (e.key === "Escape") onClose();
      if (e.key !== "Tab") return;
      const controls = [
        ...ref.current.querySelectorAll("button, input, select, textarea"),
      ].filter((el) => !el.disabled);
      const first = controls[0],
        last = controls.at(-1);
      if (e.shiftKey && document.activeElement === first) {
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
  }, [onClose]);
  return (
    <div className="modal-overlay open" onClick={onClose}>
      <section
        ref={ref}
        className="modal show wide"
        role="dialog"
        aria-modal="true"
        aria-labelledby="form-title"
        aria-describedby="form-note"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mhdr">
          <h3 id="form-title"><i className={`fa-solid ${iconForForm(formId)} form-title-icon`} aria-hidden="true" />{form?.title || "Record form"}</h3>
          <button
            type="button"
            className="tbtn"
            aria-label="Close form"
            onClick={onClose}
          >
            ×
          </button>
        </div>
        <div className="mbody">
          <p id="form-note" className="muted">
            Enter the details below. Submissions are saved locally as demo records.
          </p>
          {submitMessage && <div className="al al-s" role="status">{submitMessage}</div>}
          <form ref={formRef} onSubmit={handleSubmit}>
            {form?.sections.map((section, si) => (
              <section className="fsec" key={si}>
                {section.heading && <h4><i className={`fa-solid ${iconForSection(section.heading)} form-section-icon`} aria-hidden="true" />{section.heading}</h4>}
                <div className="fgrid">
                  {section.fields.map((field, fi) => (
                    <Field
                      key={`${formId}-${si}-${fi}`}
                      field={field}
                      id={`${formId}-${si}-${fi}`}
                    />
                  ))}
                </div>
              </section>
            ))}
          </form>
        </div>
        <div className="mfoot">
          <button type="button" className="tbtn" onClick={onClose}>
            Close
          </button>
          <button type="button" className="tbtn pri" onClick={() => formRef.current?.requestSubmit()}>{submitted ? "Save another" : "Submit"}</button>
        </div>
      </section>
    </div>
  );
}





