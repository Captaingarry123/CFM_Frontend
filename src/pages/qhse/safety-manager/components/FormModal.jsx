import React, { useState, useEffect, useRef } from "react";
import { FORMS, WF, RL, slug, isOpen, resolveRole } from "../stores/data";
import RichText from "./RichText";
import { Badge } from "./Views";
const keyOf = (f) => f.k || slug(f.l);
// Normalize schema defaults into controlled field values, including repeatable rows.
function initial(f, pre) {
  const v = { ...pre };
  for (const section of f.sections)
    for (const field of section.f) {
      const k = keyOf(field);
      if (v[k] != null) continue;
      if (field.t === "rows")
        v[k] = Array.from({ length: field.n || 1 }, () =>
          field.cols.map((c) => (c.t === "select" ? (c.o[0] ?? "") : "")),
        );
      else if (field.t === "checklist")
        v[k] = field.o.map((o) => [o, "Yes", ""]);
      else if (field.t === "check" || field.t === "file") v[k] = [];
      else
        v[k] =
          field.v ??
          (field.t === "select" && !field.req ? (field.o[0] ?? "") : "");
    }
  return v;
}
// A single field renderer keeps all configured forms consistent.
function Field({ f, value, setValue, error }) {
  const id = "field-" + keyOf(f),
    type = f.t || "text",
    wide = f.full || ["textarea", "checklist", "rows", "check"].includes(type);
  const props = {
    id,
    className: "fc" + (error ? " err" : ""),
    value: value ?? "",
    onChange: (e) => setValue(e.target.value),
    "aria-invalid": !!error,
    "aria-required": !!f.req,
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
        {!value && f.req && <option value="">— Select —</option>}
        {f.o.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    );
  else if (type === "textarea")
    control = <textarea {...props} placeholder={f.p || ""} />;
  else if (type === "ro")
    control = <input {...props} readOnly style={{ opacity: 0.75 }} />;
  else if (type === "file")
    control = (
      <>
        <input
          id={id}
          className="fc"
          type="file"
          multiple
          onChange={(e) =>
            setValue(Array.from(e.target.files).map((x) => x.name))
          }
        />
        {value?.length > 0 && (
          <div className="hint">{value.join(", ")} (file names only)</div>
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
              {type === "rows" && <th />}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={i}>
                {cols.map((c, j) => {
                  let cell;
                  if (c.t === "label") cell = row[j];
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
                        value={row[j] || ""}
                        onChange={(e) => update(i, j, e.target.value)}
                        style={c.w ? { minWidth: c.w } : undefined}
                      />
                    );
                  return <td key={j}>{cell}</td>;
                })}
                {type === "rows" && (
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
            ))}
          </tbody>
        </table>
        {type === "rows" && (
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
  return (
    <div className={"fgroup" + (wide ? " full" : "")}>
      <label htmlFor={id}>
        {f.l}
        {f.req && <span className="rq"> *</span>}
      </label>
      {control}
      {f.h && (
        <div className="hint">
          <RichText html={f.h} />
        </div>
      )}
      {error && <div className="react-error">Please complete this field.</div>}
    </div>
  );
}
export default function FormModal({ modal, onClose, onSubmit, notify }) {
  const f = FORMS[modal.formId],
    [values, setValues] = useState(() => (f ? initial(f, modal.pre) : {})),
    [errors, setErrors] = useState({}),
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
    const must = [
        "submit",
        "approve",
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
    if (must)
      for (const s of f.sections)
        for (const x of s.f)
          if (x.req && !String(values[keyOf(x)] ?? "").trim())
            err[keyOf(x)] = true;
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
        className={"modal show" + (r || f?.wide ? " wide" : "")}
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
              ? r.id + " — Audit Trail"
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
                {w.name} · {r.vessel} · {r.title}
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
                      <div className="wr">{RL[resolveRole(r, s[0])]}</div>
                      <div className="wa">{s[1]}</div>
                    </div>
                  </React.Fragment>
                ))}
              </div>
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
                  <strong>{WF[f.wf].name}</strong>
                  {f.step && ` · Step ${f.step} of ${WF[f.wf].steps.length}`}
                </div>
              )}
              {f.lead && (
                <div className="al al-i">
                  <RichText html={f.lead} />
                </div>
              )}
              {f.sections.map((s, i) => (
                <div className="fsec" key={i}>
                  {s.h && <h4>{s.h}</h4>}
                  <div className="fg">
                    {s.f.map((x, j) => (
                      <Field
                        key={j}
                        f={x}
                        value={values[keyOf(x)]}
                        error={errors[keyOf(x)]}
                        setValue={(value) => {
                          setValues((v) => ({ ...v, [keyOf(x)]: value }));
                          setErrors((e) => ({ ...e, [keyOf(x)]: false }));
                        }}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </>
          )}
        </div>
        <div className="mfoot">
          <div className="route">
            <i className="fa-solid fa-route" />{" "}
            {r ? "Status: " + r.status : f.route || ""}
          </div>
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
