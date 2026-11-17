import { useState } from "react";
import { getDemoRows } from "../../shared/mocks/db";
import { useDemoData } from "../../stores/DemoDataContext";
import { sanitizeSearchQuery } from "../../../shared/utils/search";
import { usePagination } from "../../../shared/hooks/usePagination";
import { PaginationBar } from "../../../shared/components/PaginationBar";

function RecordActionDialog({ row, onClose, onUpdate }) {
  const [note, setNote] = useState("");
  const run = (status, action) => { onUpdate({ Status: status, Progress: status, Action: row.Action || action, "Action note": note || "—", "Last updated": new Date().toLocaleString() }); onClose(); };
  const actionText = String(row.Action || "Open").toLowerCase();
  const primary = actionText.includes("ack") ? ["Acknowledge", "Acknowledged"]
    : actionText.includes("follow") ? ["Mark followed up", "Follow-up sent"]
    : actionText.includes("complete") || actionText.includes("close") ? ["Complete step", "Completed"]
    : actionText.includes("continue") ? ["Continue step", "In progress"]
    : ["Mark reviewed", "Reviewed"];
  return (
    <div className="modal-overlay open" role="presentation" onClick={onClose}>
      <section className="modal show record-action-modal" role="dialog" aria-modal="true" aria-labelledby="record-action-title" onClick={(event) => event.stopPropagation()}>
        <div className="mhdr"><h3 id="record-action-title"><i className="fa-solid fa-file-lines" aria-hidden="true" />Record details</h3><button type="button" className="tbtn" aria-label="Close details" onClick={onClose}>×</button></div>
        <div className="mbody">
          <dl className="record-detail-list">{Object.entries(row).filter(([key]) => key !== "Action").map(([key, value]) => <div key={key}><dt>{key}</dt><dd>{String(value || "—")}</dd></div>)}</dl>
          <label className="fgroup record-note"><span>Action note (optional)</span><textarea className="fc" rows="2" value={note} onChange={(event) => setNote(event.target.value)} placeholder="Add a short note for the demo audit trail" /></label>
          <p className="demo-note">This front-end demo saves changes in this browser.</p>
        </div>
        <div className="mfoot"><button type="button" className="tbtn" onClick={onClose}>Close</button><button type="button" className="tbtn" onClick={() => run("Completed", "Completed")}>Mark complete</button><button type="button" className="tbtn pri" onClick={() => run(primary[1], primary[0])}>{primary[0]}</button></div>
      </section>
    </div>
  );
}

function cellTone(label, value) {
  const text = String(value ?? "").trim().toLowerCase();
  const heading = String(label).trim().toLowerCase();
  if (!text || text === "—") return null;

  if (heading.includes("severity")) {
    if (/^sev\b/.test(text)) {
      const levels = text.match(/[1-5]/g)?.map(Number) || [];
      const level = Math.max(...levels, 0);
      return ({ 1:"green", 2:"blue", 3:"gold", 4:"orange", 5:"red" })[level] || null;
    }
    if (/catastrophic|critical|^\s*5\b/.test(text)) return "red";
    if (/\bmajor\b|\bhigh\b|^\s*4\b/.test(text)) return "orange";
    if (/\bmoderate\b|^\s*3\b/.test(text)) return "gold";
    if (/\bminor\b|^\s*2\b/.test(text)) return "blue";
    if (/\bnegligible\b|^\s*1\b/.test(text)) return "green";
  }

  if (heading === "score" || heading.includes("risk")) {
    if (/critical|\b(20|[2-9]\d)\b/.test(text)) return "red";
    if (/high|\bmajor\b|\b(12|1[3-9])\b/.test(text)) return "orange";
    if (/moderate|medium|\b(6|[7-9]|1[01])\b/.test(text)) return "gold";
    if (/low|minor|negligible|\b[1-5]\b/.test(text)) return "green";
  }

  if (heading.includes("priority")) {
    if (/critical|urgent|immediate/.test(text)) return "red";
    if (/\bhigh\b/.test(text)) return "orange";
    if (/\bmedium\b/.test(text)) return "gold";
    if (/\bnormal\b/.test(text)) return "blue";
    if (/\blow\b/.test(text)) return "green";
  }

  if (["status", "progress", "stage", "result", "priority", "outcome"].some((word) => heading.includes(word))) {
    if (/critical|rejected|overdue|defect open|action required|breach|high priority/.test(text)) return "red";
    if (/escalated|pending verification/.test(text)) return "purple";
    if (/^verification$|verification in progress/.test(text)) return "purple";
    if (/acknowledged/.test(text)) return "teal";
    if (/returned|clarification|reopened|pending approval|awaiting|calibration due|service due/.test(text)) return "gold";
    if (heading === "result" && /detained|detainable|detention risk/.test(text)) return "red";
    if (heading === "result" && /due|deficien|possible|watch/.test(text)) return "gold";
    if (/under review|under investigation|^investigation$|in progress|submitted|assigned|open|new|planned|step \d/.test(text)) return "blue";
    if (heading === "status" && /\bdue\b/.test(text)) return "gold";
    if (/closed|complete|approved|ready|resolved|verified|issued|low/.test(text)) return "green";
    if (/draft|withdrawn/.test(text)) return "gray";
  }

  if (heading.includes("breach") && text.startsWith("→")) return "gold";

  if (["type", "category", "record type"].includes(heading)) {
    if (/lti|collision|navigation|grounding|fire/.test(text)) return "red";
    if (/injury/.test(text)) return "gold";
    if (/environment|pollution|spill/.test(text)) return "teal";
    if (/equipment|lsa|ffa|defect/.test(text)) return "purple";
    if (/ppe|training|observation|inspection/.test(text)) return "blue";
  }

  if (heading === "sla" || heading.includes("due")) {
    if (/overdue|breach|immediate/.test(text)) return "red";
    if (/today|same day|due/.test(text)) return "gold";
    if (/\d/.test(text)) return "blue";
  }
  return null;
}

/** Shared, responsive table used throughout the portal. */
export default function EmptyTable({ columns, id, searchQuery = "", pageSize = 8 }) {
  const { rowsFor, updateRow } = useDemoData();
  const allRows = rowsFor(id) || getDemoRows(id);
  const activeQuery = sanitizeSearchQuery(searchQuery).trim().toLocaleLowerCase();
  const entries = allRows.map((row, index) => ({ row, index })).filter(({ row }) =>
    !activeQuery || Object.values(row).some((value) => String(value ?? "").toLocaleLowerCase().includes(activeQuery)),
  );
  const [selected, setSelected] = useState(null);
  const { slice, start, ...pag } = usePagination(entries, pageSize);
  return (
    <div className={`portal-table-wrap${id.startsWith("matrix-") ? " matrix-table-wrap" : ""}${columns.length >= 9 ? " dense-table-wrap" : columns.length >= 6 ? " medium-table-wrap" : ""}`}>
      <table id={id} className="table portal-table mb-0">
        <thead><tr>{columns.map((label, i) => <th scope="col" key={`${label}-${i}`}>{label || "Action"}</th>)}</tr></thead>
        <tbody>
          {entries.length ? slice.map(({ row, index: rowIndex }) => (
            <tr
              key={`${id}-${rowIndex}`}
              className={id === "matrix-1" && [row.Owner, row["On Breach"], row["Still Not Actioned"]].some((value) => String(value || "").includes("Safety Superintendent")) ? "mine" : undefined}
            >
              {columns.map((label, i) => {
                const value = row[label] ?? "—";
                const isAction = label.toLowerCase() === "action";
                const isMyAuthorityColumn = id === "matrix-3" && label === "L3 Superintendent";
                const actionText = String(value).toLowerCase();
                const actionIcon = actionText.includes("review") ? "fa-eye" : actionText.includes("ack") ? "fa-check" : actionText.includes("follow") ? "fa-reply" : actionText.includes("continue") ? "fa-arrow-right" : actionText.includes("view") || actionText.includes("open") ? "fa-arrow-up-right-from-square" : "fa-bolt";
                return <td data-label={label} key={`${label}-${i}`} className={isMyAuthorityColumn ? "mycol" : undefined}>{isAction
                  ? <button type="button" className="table-action" onClick={() => setSelected(rowIndex)}><i className={`fa-solid ${actionIcon}`} aria-hidden="true" />{value}</button>
                : (() => {
                  const tone = cellTone(label, value);
                  return tone ? <span className={`b b-${tone}`}>{value}</span> : value;
                })()}</td>;
              })}
            </tr>
          )) : <tr><td className="empty-cell" colSpan={columns.length}>{allRows.length && activeQuery ? "No matching records." : "No records available."}</td></tr>}
        </tbody>
      </table>
      <PaginationBar start={start} {...pag} />
      {selected !== null && allRows[selected] && <RecordActionDialog row={allRows[selected]} onClose={() => setSelected(null)} onUpdate={(updates) => updateRow(id, selected, updates)} />}
    </div>
  );
}

