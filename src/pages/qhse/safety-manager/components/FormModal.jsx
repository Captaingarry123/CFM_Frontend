import React, { useState, useEffect, useRef } from "react";
import {
  CURRENT_USER,
  FORMS,
  WF,
  RL,
  slug,
  isOpen,
  resolveRole,
} from "../stores/data";
import RichText from "./RichText";
import { Badge } from "./Views";
const keyOf = (f) => f.k || slug(f.l);
function recordRole(record, role, stepIndex) {
  const inspectorRole =
    record.wf === "WF-INSP" &&
    [1, 2].includes(stepIndex) &&
    record.data.inspector_role;
  return RL[inspectorRole || resolveRole(record, role)] || "—";
}
// Normalize schema defaults into controlled field values, including repeatable rows.
function initial(f, pre) {
  const v = { ...pre };
  for (const section of f.sections)
    for (const field of section.f) {
      const k = keyOf(field);
      if (v[k] != null) continue;
      if (field.t === "rows")
        v[k] = Array.from({ length: field.n ?? 1 }, () =>
          field.cols.map((c) => (c.t === "select" ? (c.o[0] ?? "") : "")),
        );
      else if (field.t === "checklist")
        v[k] = field.o.map((o) => [o, "Yes", ""]);
      else if (field.t === "check" || field.t === "file") v[k] = [];
      else if (field.t === "user")
        v[k] = `${CURRENT_USER.name} — Safety Manager`;
      else
        v[k] =
          field.v ??
          (field.t === "select" && !field.req ? (field.o[0] ?? "") : "");
    }
  for (const section of f.sections)
    for (const field of section.f) {
      if (field.t !== "rows") continue;
      const k = keyOf(field);
      if (!Array.isArray(v[k])) continue;
      v[k] = v[k].map((row) =>
        Array.isArray(row)
          ? field.cols.map((_, index) => row[index] ?? "")
          : [String(row), ...field.cols.slice(1).map(() => "")],
      );
    }
  return v;
}
// A single field renderer keeps all configured forms consistent.
function Field({ f, value, setValue, error, required, tableRow = false }) {
  const id = "field-" + keyOf(f),
    type = f.t || "text",
    isRequired = !!(required ?? f.req),
    conditionallyRequired = !!f.reqOn?.length,
    wide = f.full || ["textarea", "checklist", "rows", "check"].includes(type);
  const props = {
    id,
    className: "fc" + (error ? " err" : ""),
    value: value ?? "",
    onChange: (e) => setValue(e.target.value),
    "aria-invalid": !!error,
    "aria-required": isRequired,
    min: f.min,
    max: f.max,
    step: f.step,
  };
  if (type === "info")
    return (
      <div className="al al-i" style={{ gridColumn: "1/-1", margin: 0 }}>
        <i className="fa-solid fa-circle-info" />
        <div>
          <RichText html={f.l} />
        </div>
      </div>
    );
  let control;
  if (type === "select")
    control = (
      <select {...props}>
        {!value && isRequired && <option value="">— Select —</option>}
        {f.o.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    );
  else if (type === "textarea")
    control = (
      <textarea
        {...props}
        placeholder={f.p || ""}
        readOnly={f.readOnly}
      />
    );
  else if (type === "ro" || type === "user")
    control = <input {...props} readOnly style={{ opacity: 0.75 }} />;
  else if (type === "file")
    control = (
      <>
        <input
          id={id}
          className={"fc" + (error ? " err" : "")}
          type="file"
          multiple
          accept={f.accept}
          aria-invalid={!!error}
          aria-required={isRequired}
          onChange={(e) =>
            setValue(Array.from(e.target.files).map((x) => x.name))
          }
        />
        {value?.length > 0 && (
          <div className="hint">
            {value.join(", ")} — selected locally; not uploaded
          </div>
        )}
      </>
    );
  else if (type === "check")
    control = (
      <div id={id} className="chk">
        {f.o.map((o) => (
          <label key={o}>
            <input
              type="checkbox"
              checked={(value || []).includes(o)}
              onChange={(e) =>
                setValue(
                  e.target.checked
                    ? [...(value || []), o]
                    : (value || []).filter((x) => x !== o),
                )
              }
            />{" "}
            {o}
          </label>
        ))}
      </div>
    );
  else if (type === "rows" || type === "checklist") {
    const rows = Array.isArray(value) ? value : [],
      cols =
        type === "rows"
          ? f.cols
          : [
              { l: "Check item", t: "label" },
              { l: "Result", t: "select", o: ["Yes", "No", "N/A"] },
              { l: "Remarks" },
            ];
    const update = (i, j, x) =>
      setValue(
        rows.map((row, n) =>
          n === i ? row.map((c, m) => (m === j ? x : c)) : row,
        ),
      );
    control = (
      <div className="rt-wrap">
        <table id={id} className="ct rt">
          <thead>
            <tr>
              {cols.map((c, i) => (
                <th key={i}>{c.l}</th>
              ))}
              {type === "rows" && !f.readOnly && <th />}
            </tr>
          </thead>
          <tbody>
            {rows.length ? (
              rows.map((row, i) => (
                <tr key={i}>
                  {cols.map((c, j) => {
                    let cell;
                    if (c.t === "label" || c.t === "ro")
                      cell = row[j] || (c.t === "ro" ? "—" : "");
                    else if (c.t === "calc") {
                      const calc = (f.calc || []).find((x) => x[2] === j),
                        score = calc
                          ? (parseInt(row[calc[0]]) || 0) *
                            (parseInt(row[calc[1]]) || 0)
                          : 0;
                      cell = (
                        <Badge
                          color={
                            !score
                              ? "gray"
                              : score >= 12
                                ? "red"
                                : score >= 6
                                  ? "gold"
                                  : "green"
                          }
                        >
                          {!score
                            ? "—"
                            : (score >= 12
                                ? "High"
                                : score >= 6
                                  ? "Medium"
                                  : "Low") +
                              " " +
                              score}
                        </Badge>
                      );
                    } else if (c.t === "select")
                      cell = (
                        <select
                          className="fc sm"
                          aria-label={c.l + " row " + (i + 1)}
                          value={row[j] ?? c.o[0] ?? ""}
                          onChange={(e) => update(i, j, e.target.value)}
                        >
                          {c.o.map((o) => (
                            <option key={o}>{o}</option>
                          ))}
                        </select>
                      );
                    else
                      cell = (
                        <input
                          className="fc sm"
                          type={c.t || "text"}
                          aria-label={c.l + " row " + (i + 1)}
                          min={c.min}
                          step={c.step}
                          value={row[j] || ""}
                          onChange={(e) => update(i, j, e.target.value)}
                          style={c.w ? { minWidth: c.w } : undefined}
                        />
                      );
                    return <td key={j}>{cell}</td>;
                  })}
                  {type === "rows" && !f.readOnly && (
                    <td>
                      <button
                        type="button"
                        className="tbtn sm"
                        aria-label={"Remove row " + (i + 1)}
                        disabled={rows.length <= 1}
                        onClick={() => setValue(rows.filter((_, n) => n !== i))}
                      >
                        <i className="fa-solid fa-xmark" />
                      </button>
                    </td>
                  )}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={cols.length + (type === "rows" && !f.readOnly ? 1 : 0)}>
                  {f.emptyText || "No records reported"}
                </td>
              </tr>
            )}
          </tbody>
        </table>
        {type === "rows" && !f.readOnly && (
          <button
            type="button"
            className="tbtn sm"
            style={{ marginTop: 6 }}
            onClick={() =>
              setValue([
                ...rows,
                cols.map((c) => (c.t === "select" ? (c.o[0] ?? "") : "")),
              ])
            }
          >
            <i className="fa-solid fa-plus" /> Add row
          </button>
        )}
      </div>
    );
  } else control = <input {...props} type={type} placeholder={f.p || ""} />;
  const label = (
    <label htmlFor={id}>
      {f.l}
      {(isRequired || conditionallyRequired) && <span className="rq"> *</span>}
    </label>
  );
  const help = f.h && (
    <div className="hint">
      <RichText html={f.h} />
    </div>
  );
  const errorMessage = error && (
    <div className="react-error">
      {typeof error === "string" ? error : "Please complete this field."}
    </div>
  );
  if (tableRow)
    return (
      <tr>
        <th scope="row">{label}</th>
        <td>
          {control}
          {help}
          {errorMessage}
        </td>
      </tr>
    );
  return (
    <div className={"fgroup" + (wide ? " full" : "")}>
      {label}
      {control}
      {help}
      {errorMessage}
    </div>
  );
}
export default function FormModal({
  modal,
  actions,
  onClose,
  onSubmit,
  notify,
}) {
  const f = FORMS[modal.formId],
    [values, setValues] = useState(() => (f ? initial(f, modal.pre) : {})),
    [errors, setErrors] = useState({}),
    [activeAction, setActiveAction] = useState(""),
    dialogRef = useRef(null);
  useEffect(() => {
    const previous = document.activeElement;
    dialogRef.current?.querySelector("button,input,select,textarea")?.focus();
    const key = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab") {
        const nodes = [
          ...dialogRef.current.querySelectorAll(
            "button,input,select,textarea,a[href]",
          ),
        ].filter((n) => !n.disabled);
        const first = nodes[0],
          last = nodes.at(-1);
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    };
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("keydown", key);
      previous?.focus();
    };
  }, []);
  const act = (b) => {
    setActiveAction(b.a);
    const must = [
        "submit",
        "approve",
        "authorize",
        "reject",
        "return",
        "reopen",
        "withdraw",
        "escalate",
        "close",
        "sign",
        "issue",
        "assign",
        "send",
        "audit",
        "eval",
        "verify",
        "acknowledge",
        "closeout",
      ].includes(b.a),
      err = {};
    if (must) {
      for (const s of f.sections)
        for (const x of s.f) {
          const value = values[keyOf(x)],
            required =
              x.req || (x.reqOn || []).includes(b.a),
            hasValue = Array.isArray(value)
              ? value.length > 0
              : value !== null &&
                value !== undefined &&
                String(value).trim() !== "";
          if (required && !hasValue) {
            err[keyOf(x)] = true;
            continue;
          }
          if (x.t === "number" && hasValue) {
            const number = Number(value);
            if (!Number.isFinite(number))
              err[keyOf(x)] = "Enter a valid number.";
            else if (x.min != null && number < x.min)
              err[keyOf(x)] = `Enter a value of at least ${x.min}.`;
            else if (x.max != null && number > x.max)
              err[keyOf(x)] = `Enter a value no greater than ${x.max}.`;
          }
        }
    }
    setErrors(err);
    if (Object.keys(err).length) {
      dialogRef.current.querySelector(".err")?.focus();
      notify("Please complete the required fields (*)", "err");
      return;
    }
    // Include computed risk values in the saved structured rows, matching the original form engine.
    const submitted = { ...values };
    for (const section of f.sections)
      for (const field of section.f) {
        if (field.t === "rows") {
          const k = keyOf(field);
          submitted[k] = (values[k] || []).map((row) =>
            field.cols.map((c, j) => {
              if (c.t !== "calc") return row[j];
              const calc = (field.calc || []).find((x) => x[2] === j),
                s = calc
                  ? (parseInt(row[calc[0]]) || 0) *
                    (parseInt(row[calc[1]]) || 0)
                  : 0;
              return s
                ? (s >= 12 ? "High" : s >= 6 ? "Medium" : "Low") + " " + s
                : "—";
            }),
          );
        }
      }
    onSubmit(modal.formId, b.a, b.l, submitted, modal.context);
  };
  const r = modal.trail,
    w = r ? WF[r.wf] : null,
    inspectionFields =
      r?.wf === "WF-INSP"
        ? [
            ["Type", r.data.type],
            ["Inspector", r.data.insp],
            ["Date", r.data.date],
            ["Port", r.data.port],
          ].filter(([, value]) => value)
        : [],
    currentRole =
      r && w && r.idx < w.steps.length
        ? recordRole(r, w.steps[r.idx][0], r.idx)
        : "—",
    buttons = f?.btns || [
      { l: "Save Draft", a: "draft" },
      { l: f?.submit || "Submit", a: "submit", c: "pri", i: "fa-paper-plane" },
    ];
  return (
    <div
      className="modal-overlay open"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        className={
          "modal show" +
          (r || f?.wide ? " wide" : "") +
          (r?.wf === "WF-INSP" ? " record-history" : "") +
          (modal.formId === "f-esc-ack" ? " esc-ack" : "") +
          (modal.formId === "f-esc-resolve" ? " esc-resolve" : "") +
          (modal.formId === "f-doc-cr" ? " doc-change" : "") +
          (modal.formId === "f-claim" ? " claim-settlement" : "") +
          (modal.formId === "f-bud-voucher" ? " voucher-auth" : "") +
          (modal.formId === "f-bud" ? " budget-approval" : "") +
          (f?.apiRequired ? " api-required" : "")
        }
        id="m-form"
        role="dialog"
        aria-modal="true"
        aria-labelledby="mf-title"
      >
        <div className="mhdr">
          <h3 id="mf-title">
            <i
              className={
                "fa-solid " +
                (r ? "fa-clock-rotate-left" : f.icon || "fa-file-pen")
              }
            />{" "}
            {r
              ? modal.title || r.id + " — Audit Trail"
              : f.title === "Complete Step" && modal.pre.step
                ? modal.pre.step
                : f.title}
          </h3>
          <button className="tbtn" onClick={onClose} aria-label="Close dialog">
            <i className="fa-solid fa-times" />
          </button>
        </div>
        <div className="mbody" id="mf-body">
          {r ? (
            <>
              <div className="wf-tag">
                <i className="fa-solid fa-diagram-project" /> {w.name} ·{" "}
                {r.vessel} · {r.title}
              </div>
              <div className="wf-flow" style={{ marginBottom: 14 }}>
                {w.steps.map((s, i) => (
                  <React.Fragment key={i}>
                    {i > 0 && (
                      <div className="wf-arr">
                        <i className="fa-solid fa-chevron-right" />
                      </div>
                    )}
                    <div
                      className={
                        "wf-step" + (i === r.idx && isOpen(r) ? " you" : "")
                      }
                      style={{ opacity: i < r.idx || !isOpen(r) ? 0.55 : 1 }}
                    >
                      <div className="wn">
                        {i < r.idx || !isOpen(r) ? "✓" : i + 1}
                      </div>
                      <div className="wr">{recordRole(r, s[0], i)}</div>
                      <div className="wa">{s[1]}</div>
                    </div>
                  </React.Fragment>
                ))}
              </div>
              {r.wf === "WF-INSP" && (
                <>
                  <div className="record-summary">
                    {[
                      ["STATUS", r.status],
                      ["NOW WITH", currentRole],
                      ["RAISED BY", RL[r.by] || r.by],
                      ["CREATED", r.created],
                      ["STEPS DONE", `${r.idx} / ${w.steps.length}`],
                    ].map(([label, value]) => (
                      <div className="record-stat" key={label}>
                        <span>{label}</span>
                        <strong>{value || "—"}</strong>
                      </div>
                    ))}
                  </div>
                  <h4 className="record-section-heading">
                    <i className="fa-solid fa-file-lines" /> Submitted
                    Information
                  </h4>
                  <table className="record-data-table">
                    <tbody>
                      {inspectionFields.map(([label, value]) => (
                        <tr key={label}>
                          <td>{label}</td>
                          <td>{value}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <h4 className="record-section-heading">
                    <i className="fa-solid fa-list-ol" /> What Each Person
                    Entered, Step by Step
                  </h4>
                  <p className="record-history-help">
                    Step-by-step entries are recorded for actions taken in
                    DexCentral; this record&apos;s earlier steps are in the
                    history below.
                  </p>
                  <h4 className="record-section-heading">
                    <i className="fa-solid fa-clock-rotate-left" /> History (
                    {r.hist.length})
                  </h4>
                </>
              )}
              {r.hist
                .slice()
                .reverse()
                .map((h, i) => (
                  <div className="tl-item" key={i}>
                    <div
                      className="tl-dot"
                      style={{
                        borderColor: "var(--border)",
                        color: "var(--brand)",
                      }}
                    >
                      <i
                        className={
                          "fa-solid " +
                          (h[0] === "SYS" ? "fa-robot" : "fa-user")
                        }
                      />
                    </div>
                    <div className="tl-body">
                      <div className="tt">{h[1]}</div>
                      <div className="tm">
                        {RL[h[0]] || h[0]} · {h[2]}
                      </div>
                    </div>
                  </div>
                ))}
            </>
          ) : (
            <>
              {f.wf && WF[f.wf] && (
                <div className="wf-tag">
                  <i className="fa-solid fa-diagram-project" /> Workflow:{" "}
                  <strong>{f.wfTitle || WF[f.wf].name}</strong>
                  {f.step &&
                    f.showStep !== false &&
                    ` · Step ${f.step} of ${f.stepTotal || WF[f.wf].steps.length}`}
                </div>
              )}
              {f.apiRequired && (
                <div className="al al-w form-api-warning" role="note">
                  <i className="fa-solid fa-triangle-exclamation" />
                  <div>
                    QHSE workflow service is not configured. This form will not
                    save, upload files, or change a record.
                  </div>
                </div>
              )}
              {f.lead && (
                <div className="al al-i">
                  <RichText html={f.lead} />
                </div>
              )}
              {f.sections.map((s, i) => (
                <div className={"fsec" + (s.layout ? " " + s.layout : "")} key={i}>
                  {s.h && <h4>{s.h}</h4>}
                  {s.layout === "table" ? (
                    <div className="form-table-wrap">
                      <table className="form-data-table">
                        <tbody>
                          {s.f.map((x, j) => (
                            <Field
                              key={j}
                              f={x}
                              value={values[keyOf(x)]}
                              error={errors[keyOf(x)]}
                              required={
                                x.req || (x.reqOn || []).includes(activeAction)
                              }
                              tableRow
                              setValue={(value) => {
                                setValues((v) => ({ ...v, [keyOf(x)]: value }));
                                setErrors((e) => ({ ...e, [keyOf(x)]: false }));
                              }}
                            />
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <div className="fg">
                      {s.f.map((x, j) => (
                        <Field
                          key={j}
                          f={x}
                          value={values[keyOf(x)]}
                          error={errors[keyOf(x)]}
                          required={
                            x.req || (x.reqOn || []).includes(activeAction)
                          }
                          setValue={(value) => {
                            setValues((v) => ({ ...v, [keyOf(x)]: value }));
                            setErrors((e) => ({ ...e, [keyOf(x)]: false }));
                          }}
                        />
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </>
          )}
        </div>
        <div className="mfoot">
          {r?.wf === "WF-INSP" ? (
            <div className="record-footer-status">
              <i className="fa-solid fa-circle-exclamation" />
              Status: {r.status} · now with {currentRole}
            </div>
          ) : (
            <div className="route">
              <i
                className={
                  "fa-solid " +
                  (modal.formId === "f-doc-cr"
                    ? "fa-diagram-project"
                    : "fa-route")
                }
              />{" "}
              {r ? "Status: " + r.status : f.route || ""}
            </div>
          )}
          {r?.wf === "WF-INSP" && (
            <button
              type="button"
              className="tbtn orange"
              onClick={() => actions?.openForm("m-escalate", null, r.id)}
            >
              <i className="fa-solid fa-arrow-up" /> Escalate
            </button>
          )}
          <button className="tbtn" onClick={onClose}>
            {r ? "Close" : "Cancel"}
          </button>
          {!r &&
            buttons.map((b, i) => (
              <button
                key={i}
                className={"tbtn " + (b.c || "")}
                onClick={() => act(b)}
              >
                {b.i && <i className={"fa-solid " + b.i} />} {b.l}
              </button>
            ))}
        </div>
      </div>
    </div>
  );
}
