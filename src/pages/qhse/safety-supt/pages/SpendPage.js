import { Fragment, useEffect, useState } from "react";
import { useFormModal } from "../stores/FormModalContext";
import ScreenHeader from "../../shared/components/ScreenHeader";
import Alert from "../../shared/components/Alert";
import { escalationStorageKey, useEscalationStore } from "../shared/services/escalationService";
import { money, spendData, spendOpen, spendOwner, spendRole, spendStatus } from "../shared/services/spendService";

const FISCAL_YEAR = 2026;
const lineColumns = ["Line", "Description", "Holder", "Annual plan", "Allocated", "Committed", "Spent", "Available", "Used", "Action"];
const requestColumns = ["Ref", "Item", "Line", "Vessel", "Amount", "Requested by", "Status", "With", "Action"];
const ledgerColumns = ["Date", "Movement", "Record", "Note", "By", "Amount", "Available after", "Documents"];
const movementLabels = { ALLOCATE: ["Allocated", "blue"], TOPUP: ["Top-up", "teal"], COMMIT: ["Committed", "gold"],
  PAY: ["Paid", "green"], TRANSFER_IN: ["Transfer in", "teal"], TRANSFER_OUT: ["Transfer out", "gold"],
  UNALLOCATE: ["Unallocated", "red"] };
const spendDocuments = [
  ["Quotation", /quot/i, 1], ["Purchase order", /purchase order/i, 6, true], ["Invoice / bill", /invoice/i, 7, true],
  ["Delivery note / completion report", /delivery|completion|report/i, 7, true], ["Payment voucher", /voucher/i, 7, true],
  ["Payment advice", /payment advice/i, 10, true],
];
const claimDocuments = [
  ["Receipts / bills", /receipt|bill/i, 1, true], ["Completion evidence", /completion/i, 1],
  ["Payment voucher", /voucher/i, 1, true], ["Settlement advice", /payment advice/i, 7, true],
];

function Table({ columns, children, id, compact = false }) {
  return <div className="tw"><table id={id} className={compact ? "ct" : undefined}>
    <thead><tr>{columns.map((label) => <th key={label} scope="col">{label}</th>)}</tr></thead>
    <tbody>{children}</tbody>
  </table></div>;
}

function Cells({ values }) {
  return values.map((value, index) => <td key={index}>{value || "—"}</td>);
}

function documentsFor(record) {
  const { data } = record;
  const document = (name, field, history = record.hist?.[0], demo = true) => ({
    name, field, by: history?.[0], step: history?.[1], date: history?.[2], gen: demo,
  });
  const byStep = (pattern) => record.hist?.find(([, step]) => pattern.test(step));
  const uploaded = [["quote_files", "Quotation files"], ["rcpt_files", "Receipts / bills"], ["report_file", "Completion evidence"]]
    .flatMap(([key, field]) => (data[key] || []).map((name) => document(name, field, record.hist?.[0], false)));
  const generated = [
    ...(!data.quote_files?.length ? (data.quotes || []).filter(([supplier]) => supplier)
      .map(([supplier]) => document(`Quotation — ${supplier}.pdf`, "Quotation files")) : []),
    ...(record.wf === "WF-CLM" && data.supplier && !data.rcpt_files?.length && record.by !== "SUPT"
      ? [document(`Receipts — ${data.supplier}.jpg`, "Receipts / bills")] : []),
    ...(data.po ? [document(`${data.po}.pdf`, "Purchase order", byStep(/Release purchase order/))] : []),
    ...(data.inv_no ? [document(`Invoice ${data.inv_no}.pdf`, "Invoice / bill"), document("Completion report.pdf", "Completion report")] : []),
    ...(data.pv_no ? [document(`${data.pv_no}.pdf`, "Payment voucher")] : []),
    ...(data.pay_ref ? [document(`${data.pay_ref}.pdf`, "Payment advice", byStep(/Settle|Pay invoice/))] : []),
  ];
  const unique = new Map();
  [...(record.docs || []), ...uploaded, ...generated].forEach((entry) => {
    if (!unique.has(entry.name)) unique.set(entry.name, entry);
  });
  return [...unique.values()];
}

function documentChecks(record, documents) {
  return (record.wf === "WF-CLM" ? claimDocuments : spendDocuments).map(([label, pattern, step, required]) => {
    const count = documents.filter(({ field }) => pattern.test(field)).length;
    const due = record.status === "Closed" || record.idx + 1 > step;
    if (count) return { label, text: count > 1 ? `${label} ×${count}` : label, tone: "green" };
    if (record.status === "Rejected") return { label, text: `${label} — n/a`, tone: "gray" };
    if (!due) return { label, text: `${label} — due at step ${step}`, tone: "gray" };
    return { label, text: `${label} missing`, tone: required ? "red" : "gold" };
  });
}

function RequestDetails({ record, available }) {
  const { data } = record;
  const approval = record.hist?.find(([, event]) => /— Approve|^Approved/.test(event));
  const documents = documentsFor(record);
  const authorised = record.hist?.find(([, event]) => /Authorise payment/.test(event)) || (record.wf === "WF-CLM" && approval);
  const coSigned = record.hist?.find(([role, event]) => role === "DPA" && /Co-sign/.test(event));
  return <div className="spend-details">
    <div className="spend-facts">
      {[
        [record.wf === "WF-CLM" ? "Claimed (already paid)" : "Requested", money(data.amt)],
        ["Approved by", approval ? `${spendRole(approval[0])} · ${approval[2]}` : "—"],
        ["Committed", data.committed && !data.paid ? money(data.committed) : "—"],
        ["Invoice", data.inv_no ? `${data.inv_no} · ${money(data.inv_amt)}` : "—"],
        ["Paid", data.paid ? money(data.paid) : "—"],
        ["Available on line", available == null ? "—" : money(available)],
      ].map(([label, value]) => <div key={label}><span className="muted">{label}</span><strong>{value}</strong></div>)}
    </div>
    {data.pv_no && <div className="spend-facts">{[
      ["Payment voucher", data.pv_no], ["Pay to", data.payee], ["Method", data.pay_method],
      ["Account", data.acct_last4 || data.acct_no ? `•••• ${String(data.acct_last4 || data.acct_no).slice(-4)}` : "—"],
      ["Amount to pay", money(data.pay_amt)],
      ["Authorised", authorised ? `${spendRole(authorised[0])} · ${authorised[2]}` : "pending"],
      ["DPA co-sign", coSigned ? `Signed · ${coSigned[2]}` : data.over_bal || Number(data.amt) > 15000 ? "pending" : "Not required"],
    ].map(([label, value]) => <div key={label}><span className="muted">{label}</span><strong>{value || "—"}</strong></div>)}</div>}
    <div className="spend-document-checks">{documentChecks(record, documents).map(({ label, text, tone }) =>
      <span key={label} className={`b b-${tone}`}>{text}</span>)}</div>
    <div className="spend-detail-columns">
      <div><h4><i className="fa-solid fa-paperclip" aria-hidden="true" /> Documents ({documents.length})</h4>
        {documents.length ? <Table compact columns={["Document", "Type", "Attached at step", "By", "Date"]}>
          {documents.map(({ name, field, step, by, date, gen }) => <tr key={name}><Cells values={[
            <>{name} <span className={`b b-${gen ? "gray" : "gold"}`}>{gen ? "Demo" : "Name only"}</span></>,
            field, step, spendRole(by), date,
          ]} /></tr>)}
        </Table> : <span className="muted">No documents attached yet.</span>}
      </div>
      <div><h4><i className="fa-solid fa-clock-rotate-left" aria-hidden="true" /> History</h4><ol className="spend-trail">{record.hist?.map(([role, event, date], index) =>
        <li key={index}><strong>{spendRole(role)}</strong> — {event} <span className="muted">{date}</span></li>)}</ol></div>
    </div>
    {data.just && <p className="muted">{data.just}</p>}
  </div>;
}

export default function SpendPage() {
  const { openForm } = useFormModal();
  const { native, refresh } = useEscalationStore();
  const [expanded, setExpanded] = useState({});
  useEffect(() => {
    refresh();
    const sync = (event) => { if (!event.key || event.key === escalationStorageKey) refresh(); };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, [refresh]);
  const { lines, records } = spendData(native);
  const total = (key) => lines.reduce((sum, line) => sum + line[key], 0);
  const used = total("allocated") ? Math.round((total("spent") + total("committed")) / total("allocated") * 100) : 0;
  const toggle = (id) => setExpanded((open) => ({ ...open, [id]: !open[id] }));
  const showRequest = (id) => {
    setExpanded((open) => ({ ...open, [id]: true }));
    document.getElementById(`spend-request-${id}`)?.scrollIntoView({ block: "nearest" });
  };
  const detailsButton = (id, label, count = 0, missing = false) => <button type="button"
    className={`tbtn sm${expanded[id] ? " gold" : ""}`} aria-expanded={Boolean(expanded[id])}
    aria-controls={`spend-detail-${id}`} aria-label={`${label} for ${id}`}
    title={label === "History" ? "Show budget line history" : "Show details, documents and history in this row"}
    onClick={() => toggle(id)}>
    <i className={`fa-solid fa-chevron-${expanded[id] ? "up" : "down"}`} aria-hidden="true" />
    {label === "History" ? "History" : <>
      <i className={`fa-solid fa-paperclip${count ? "" : " opacity-35"}`} aria-hidden="true" />{count || null}
      {missing && <i className="fa-solid fa-triangle-exclamation text-[var(--danger)]" title="Required documents missing" />}
    </>}
  </button>;
  return (
    <div className="screen active spend-approvals">
      <ScreenHeader
        title="Spend Approvals"
        sub="You approve Safety Division spend up to $5,000 — budget line, available balance and requester on every request"
      >
        <button
          type="button"
          className="tbtn gold"
          onClick={() => openForm("f-claim")}
        >
          <i className="fa-solid fa-receipt" aria-hidden="true" /> Already paid
          — Claim
        </button>
        <button
          type="button"
          className="tbtn pri"
          onClick={() => openForm("f-bud-req")}
        >
          <i className="fa-solid fa-plus" aria-hidden="true" /> Spend Request
        </button>
      </ScreenHeader>
      <Alert icon="fa-route">
        <strong>One approver per request, by amount:</strong> up to $5,000 on a
        Safety line → Safety Superintendent · up to $15,000 → the line holder
        (Safety Manager) · up to $50,000 → DPA · above → MD Director. Nobody
        approves their own request. Approval <strong>commits</strong> the amount
        on the line; Finance raises the PO. After delivery the requester uploads
        the bill and prepares the <strong>payment voucher</strong>; the person
        who approved the spend authorises it (DPA co-signs above $15,000) and
        only then Finance pays (<strong>spent</strong>). Money already used in
        an emergency: <strong>Already paid — Claim</strong>.
      </Alert>
      <div className="kpi-row">{[
        [`Annual plan FY${FISCAL_YEAR}`, "plan", "Safety Division — holder Safety Manager"],
        ["Allocated by DPA", "allocated", "From released funds", "brand-light"],
        ["Committed (approved, unpaid)", "committed", "Approved, not yet paid", "gold"],
        ["Spent (paid)", "spent", "Invoices paid by Finance"],
        ["Available", "available", `${used}% of allocation used`, "success"],
      ].map(([label, key, detail, tone]) => <div className="kpi" key={key}>
        <div className="kl">{label}</div><div className="kv" style={{ color: `var(--${tone || "text"})` }}>{money(total(key))}</div>
        <div className="kd">{detail}</div>
      </div>)}</div>
      <section className="card spend-card">
        <div className="ch"><h3><i className="fa-solid fa-layer-group" aria-hidden="true" /> Budget lines — FY{FISCAL_YEAR}</h3>
          <span className="muted text-[11px]">Available = allocated − committed − spent</span></div>
        <Table columns={lineColumns} id="tbl-bud-lines">{lines.map((line) => {
          const { id, description, plan, allocated, committed, spent, available, movements } = line;
          const percent = allocated ? Math.min(100, Math.round((committed + spent) / allocated * 100)) : 0;
          return <Fragment key={id}>
            <tr><Cells values={[<strong>{id}</strong>, description, "Safety Manager", money(plan), money(allocated),
              <span className="text-[var(--gold)]">{money(committed)}</span>, money(spent),
              <strong style={{ color: available < 5000 ? "var(--danger)" : "var(--success)" }}>{money(available)}</strong>,
              <div><div className="pb" style={{ width: 90 }}><div className={`pf ${percent > 85 ? "r" : percent > 60 ? "" : "g"}`} style={{ width: `${percent}%` }} /></div>
                <span className="muted text-[10px]">{percent}%</span></div>, detailsButton(id, "History")]} /></tr>
            {expanded[id] && <tr id={`spend-detail-${id}`} className="spend-detail-row"><td colSpan={lineColumns.length}><div className="spend-details">
              <h4><i className="fa-solid fa-book" aria-hidden="true" /> {id} — every movement of money ({movements.length})</h4>
              <Table compact columns={ledgerColumns}>{movements.map((entry, index) => {
                const request = records.find(({ id: ref }) => ref === entry.ref);
                const [movement, tone] = movementLabels[entry.type] || [entry.type, "gray"];
                return <tr key={`${entry.ref}-${index}`}>
                  <Cells values={[entry.date, <span className={`b b-${tone}`}>{movement}</span>, request
                    ? <button type="button" className="lnk spend-ledger-link" onClick={() => showRequest(entry.ref)}>{entry.ref}</button>
                    : entry.ref, entry.note, spendRole(entry.by), money(entry.amt), <strong>{money(entry.available)}</strong>,
                    request && documentsFor(request).map(({ name }) => <button key={name} type="button" className="lnk spend-ledger-link mr-1"
                      title={name} aria-label={`Show document details for ${name}`} onClick={() => showRequest(entry.ref)}>
                      <i className="fa-solid fa-file-lines" aria-hidden="true" /></button>)]} />
                </tr>;
              })}{!movements.length && <tr><td colSpan={ledgerColumns.length} className="muted">No movements</td></tr>}</Table>
            </div></td></tr>}
          </Fragment>;
        })}</Table>
      </section>
      <section className="card spend-card">
        <div className="ch"><h3><i className="fa-solid fa-sack-dollar" aria-hidden="true" /> Spend requests &amp; already-paid claims</h3></div>
        <Table columns={requestColumns} id="tbl-bud">{[...records].sort((a, b) => Number(spendOpen(b)) - Number(spendOpen(a))).map((record) => {
          const { id, wf, data, status, vessel, title } = record;
          const claim = wf === "WF-CLM";
          const requestForm = claim ? "f-claim" : "f-bud-req";
          const decisionForm = claim ? "f-clm" : "f-bud";
          const owner = spendOpen(record) ? spendOwner(record) : null;
          const canAct = owner === "SUPT" && [0, 1].includes(record.idx);
          const documents = documentsFor(record);
          const tone = { Draft: "gray", Closed: "green", Rejected: "red", Returned: "gold" }[status] || (canAct ? "brand" : "blue");
          return <Fragment key={id}>
            <tr id={`spend-request-${id}`}><Cells values={[<strong>{id}</strong>, <>{claim && <span className="b b-gold mr-1">Claim</span>}{title?.length > 38 ? `${title.slice(0, 37)}…` : title}</>,
              data.line_id, vessel, money(data.amt), spendRole(record.by),
              <div className="spend-status">
                <span className={`b b-${tone}`}>{spendStatus(record)}</span>
                {[data.po, data.pv_no].filter(Boolean).map((ref) =>
                  <span className="muted spend-status-ref" key={ref}>{ref}</span>)}
              </div>, spendRole(owner),
              <div className="spend-actions">
                {status === "Draft" && <button type="button" className="tbtn sm" onClick={() => openForm(requestForm, id)}>Resume Draft</button>}
                {canAct && <button type="button" className="tbtn pri sm" aria-label={`Act on ${id}`} onClick={() => openForm(record.idx === 0 ? requestForm : decisionForm, id)}>Act</button>}
                {detailsButton(id, "View", documents.length, documentChecks(record, documents).some(({ tone: color }) => color === "red"))}
              </div>]} /></tr>
            {expanded[id] && <tr id={`spend-detail-${id}`} className="spend-detail-row"><td colSpan={requestColumns.length}><RequestDetails record={record}
              available={lines.find(({ id: line }) => line === data.line_id)?.available} /></td></tr>}
          </Fragment>;
        })}{!records.length && <tr><td colSpan={requestColumns.length} className="muted text-center">No spend requests</td></tr>}</Table>
      </section>
    </div>
  );
}



