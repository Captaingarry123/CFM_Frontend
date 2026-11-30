import React, { useMemo, useState } from "react";
import { RL, ROLE, roleAt, isOpen, stepAt, STEPFORM } from "../stores/data";

const BUDGET_LINES = [
  {
    id: "S-LSA",
    name: "LSA / FFA equipment & servicing",
    holder: "Safety Manager",
    plan: 150000,
    allocated: 105000,
    committed: 37000,
    spent: 61000,
  },
  {
    id: "S-PPE",
    name: "PPE & consumables",
    holder: "Safety Manager",
    plan: 70000,
    allocated: 35000,
    committed: 4000,
    spent: 24620,
  },
  {
    id: "S-TRN",
    name: "Safety training & drills",
    holder: "Safety Manager",
    plan: 90000,
    allocated: 50000,
    committed: 6000,
    spent: 38000,
  },
  {
    id: "S-INS",
    name: "Inspections & audit travel",
    holder: "Safety Manager",
    plan: 50000,
    allocated: 25000,
    committed: 0,
    spent: 21000,
  },
  {
    id: "S-EMG",
    name: "Emergency response & contingency",
    holder: "Safety Manager",
    plan: 50000,
    allocated: 20000,
    committed: 0,
    spent: 15000,
  },
];

const LINE_HISTORY = {
  "S-LSA": [
    {
      date: "08 Jan, 10:00",
      type: "Allocated",
      ref: "ALC-2026-001",
      note: "H1 operating allocation",
      by: "DPA",
      amount: 80000,
      change: 80000,
    },
    {
      date: "31 Mar, 18:00",
      type: "Paid",
      ref: "FB-2026-Q1",
      note: "Q1 paid invoices (Finance batch FB-2026-Q1)",
      by: "Finance",
      amount: 61000,
      change: -61000,
    },
    {
      date: "05 Apr, 11:40",
      type: "Top-up",
      ref: "BTU-2026-003",
      note: "Liferaft replacement before PSC",
      by: "DPA",
      amount: 25000,
      change: 25000,
    },
    {
      date: "07 Apr, 16:10",
      type: "Committed",
      ref: "BUD-2026-055",
      note: "Liferaft 25p × 2 — replacement",
      by: "DPA",
      amount: 28000,
      change: -28000,
    },
    {
      date: "15 Apr, 09:30",
      type: "Committed",
      ref: "BUD-2026-057",
      note: "Fire extinguisher annual service — fleet",
      by: "Safety Manager",
      amount: 9000,
      change: -9000,
    },
  ],
  "S-PPE": [
    {
      date: "08 Jan, 10:00",
      type: "Allocated",
      ref: "ALC-2026-002",
      note: "H1 operating allocation",
      by: "DPA",
      amount: 35000,
      change: 35000,
    },
    {
      date: "31 Mar, 18:00",
      type: "Paid",
      ref: "FB-2026-Q1",
      note: "Q1 paid invoices (Finance batch FB-2026-Q1)",
      by: "Finance",
      amount: 24000,
      change: -24000,
    },
    {
      date: "09 Apr, 18:20",
      type: "Paid",
      ref: "CLM-2026-011",
      note: "Gas-tight gloves — bought on company card",
      by: "Finance",
      amount: 620,
      change: -620,
    },
    {
      date: "18 Apr, 15:00",
      type: "Committed",
      ref: "BUD-2026-058",
      note: "Coveralls & chemical gloves",
      by: "Safety Superintendent",
      amount: 4000,
      change: -4000,
    },
  ],
  "S-TRN": [
    {
      date: "08 Jan, 10:00",
      type: "Allocated",
      ref: "ALC-2026-003",
      note: "H1 operating allocation",
      by: "DPA",
      amount: 50000,
      change: 50000,
    },
    {
      date: "31 Mar, 18:00",
      type: "Paid",
      ref: "FB-2026-Q1",
      note: "Q1 paid invoices (Finance batch FB-2026-Q1)",
      by: "Finance",
      amount: 38000,
      change: -38000,
    },
    {
      date: "03 Apr, 09:10",
      type: "Committed",
      ref: "BUD-2026-059",
      note: "Enclosed space rescue training — Manila (6 officers)",
      by: "Safety Manager",
      amount: 6000,
      change: -6000,
    },
  ],
  "S-INS": [
    {
      date: "08 Jan, 10:00",
      type: "Allocated",
      ref: "ALC-2026-004",
      note: "H1 operating allocation",
      by: "DPA",
      amount: 25000,
      change: 25000,
    },
    {
      date: "31 Mar, 18:00",
      type: "Paid",
      ref: "FB-2026-Q1",
      note: "Q1 paid invoices (Finance batch FB-2026-Q1)",
      by: "Finance",
      amount: 21000,
      change: -21000,
    },
  ],
  "S-EMG": [
    {
      date: "08 Jan, 10:00",
      type: "Allocated",
      ref: "ALC-2026-005",
      note: "H1 operating allocation",
      by: "DPA",
      amount: 20000,
      change: 20000,
    },
    {
      date: "31 Mar, 18:00",
      type: "Paid",
      ref: "FB-2026-Q1",
      note: "Q1 paid invoices (Finance batch FB-2026-Q1)",
      by: "Finance",
      amount: 15000,
      change: -15000,
    },
  ],
};

const SPEND_EXAMPLES = [
  {
    id: "BUD-2026-055",
    item: "Liferaft 25p × 2 — replacement",
    line: "S-LSA",
    vessel: "MV Crystal Bay",
    amount: 28000,
    requester: "Fleet Safety Officer",
    status: "Committed; released; invoice payment voucher",
    with: "Fleet Safety Officer",
    docs: 3,
    documents: ["Liferaft specification.pdf", "Supplier quotation.pdf", "Service report.pdf"],
    supplier: "Northstar Life-Saving",
    po: "PO-2026-455",
    date: "07 Apr",
  },
  {
    id: "BUD-2026-057",
    item: "Fire extinguisher annual service — fleet",
    line: "S-LSA",
    vessel: "All",
    amount: 9000,
    requester: "Fleet Safety Officer",
    status: "Committed; released; invoice payment voucher",
    with: "Fleet Safety Officer",
    docs: 1,
    documents: ["Annual service quotation.pdf"],
    supplier: "Marine Fire Services",
    po: "PO-2026-457",
    date: "15 Apr",
  },
  {
    id: "BUD-2026-058",
    item: "Coveralls & chemical gloves",
    line: "S-PPE",
    vessel: "MT Pacific Star",
    amount: 4000,
    requester: "Fleet Safety Officer",
    status: "Committed; released; invoice payment voucher",
    with: "Fleet Safety Officer",
    docs: 1,
    documents: ["PPE purchase quotation.pdf"],
    supplier: "Seaguard PPE",
    po: "PO-2026-458",
    date: "18 Apr",
  },
  {
    id: "BUD-2026-059",
    item: "Enclosed space rescue training — Manila (6 officers)",
    line: "S-TRN",
    vessel: "All",
    amount: 6000,
    requester: "Safety Superintendent",
    status: "Authorise payment voucher",
    with: "Safety Manager",
    docs: 4,
    documents: [
      "PO-2026-459.pdf",
      "Invoice BMT-2231.pdf",
      "Completion report.pdf",
      "PV-2026-201.pdf",
    ],
    supplier: "Bayside Maritime Training",
    po: "PO-2026-459",
    date: "03 Apr",
    paymentDetails: {
      requested: "$6,000",
      approvedBy: "Safety Manager · 03 Apr, 09:10",
      committed: "$6,000",
      invoice: "BMT-2231 · $5,850",
      paid: "—",
      available: "$6,000",
      voucher: "PV-2026-201",
      payTo: "Bayside Maritime Training",
      method: "Bank transfer to supplier",
      account: "•••• 6789",
      amountToPay: "$5,850",
      authorised: "Pending",
      dpaCosign: "Not required",
      checklist: [
        ["Quotation missing", "warn"],
        ["Purchase order", "done"],
        ["Invoice / bill", "done"],
        ["Delivery note / completion report", "done"],
        ["Payment voucher", "done"],
        ["Payment advice — due at step 10", "pending"],
      ],
      documentRows: [
        ["PO-2026-459.pdf", "Purchase order", "Release purchase order", "Finance", "04 Apr, 10:00"],
        ["Invoice BMT-2231.pdf", "Invoice / bill copy", "Confirm receipt, upload invoice", "Safety Superintendent", "25 Apr, 16:30"],
        ["Completion report.pdf", "Delivery note / completion report", "Confirm receipt, upload invoice", "Safety Superintendent", "25 Apr, 16:30"],
        ["PV-2026-201.pdf", "Payment voucher", "Confirm receipt, upload invoice", "Safety Superintendent", "25 Apr, 16:30"],
      ],
      history: [
        "Safety Superintendent — Raise spend request — $6,000 · 02 Apr, 11:00",
        "Safety Manager — Approve ≤ $15,000 (budget holder) — Approve · 03 Apr, 09:10",
        "Finance — Release purchase order — PO-2026-459 · 04 Apr, 10:00",
        "Safety Superintendent — Confirm receipt, upload invoice & prepare payment voucher — BMT-2231 $5,850 · PV-2026-201 · 25 Apr, 16:30",
      ],
    },
  },
  {
    id: "BUD-2026-061",
    item: "Portable gas detectors × 3",
    line: "S-LSA",
    vessel: "MV Oceanic Pride",
    amount: 3900,
    requester: "Fleet Safety Officer",
    status: "Awaiting approval",
    with: "Safety Superintendent",
    docs: 2,
    documents: ["Gas detector specification.pdf", "Supplier quotation.pdf"],
    supplier: "Gasline Instruments",
    po: "",
    date: "27 Apr",
  },
  {
    id: "BUD-2026-060",
    item: "PPE replenishment — fleet",
    line: "S-PPE",
    vessel: "MV Sea Venture",
    amount: 6800,
    requester: "Fleet Safety Officer",
    status: "Approval ≤ $15,000",
    with: "Safety Manager",
    docs: 1,
    documents: ["PPE replenishment request.pdf"],
    supplier: "Seaguard PPE",
    po: "",
    date: "26 Apr",
  },
];

const CLAIM_EXAMPLES = [
  {
    id: "CLM-2026-012",
    item: "Galley fire extinguishers emergency service",
    line: "S-LSA",
    vessel: "MV Crystal Bay",
    amount: 2400,
    requester: "Fleet Safety Officer",
    status: "Approved claim — $2,400",
    with: "Safety Superintendent",
    docs: 2,
    documents: ["Emergency service receipt.pdf", "Vessel confirmation.pdf"],
    supplier: "Lionport Fire Services",
    date: "28 Apr",
  },
  {
    id: "CLM-2026-011",
    item: "Gas-tight gloves — bought on company card",
    line: "S-PPE",
    vessel: "MT Pacific Star",
    amount: 620,
    requester: "Safety Superintendent",
    status: "Closed · PV-2026-198",
    with: "—",
    docs: 3,
    documents: ["Purchase receipt.pdf", "Expense claim.pdf", "Card statement.pdf"],
    supplier: "Harbourside Safety Store",
    date: "09 Apr",
  },
];

const ALLOCATIONS = [
  {
    id: "ALC-2026-001",
    line: "S-LSA",
    amount: 80000,
    period: "H1",
    purpose: "H1 operating allocation",
  },
  {
    id: "ALC-2026-002",
    line: "S-PPE",
    amount: 35000,
    period: "H1",
    purpose: "H1 operating allocation",
  },
  {
    id: "ALC-2026-003",
    line: "S-TRN",
    amount: 50000,
    period: "H1",
    purpose: "H1 operating allocation",
  },
  {
    id: "ALC-2026-004",
    line: "S-INS",
    amount: 25000,
    period: "H1",
    purpose: "H1 operating allocation",
  },
  {
    id: "ALC-2026-005",
    line: "S-EMG",
    amount: 20000,
    period: "H1",
    purpose: "H1 operating allocation",
  },
];

const TOP_UPS = [
  {
    id: "BTU-2026-004",
    kind: "Top-up",
    line: "S-PPE",
    amount: 10000,
    requester: "Safety Manager",
    purpose:
      "Fleet-wide coverall and chemical-glove replacement after the April PPE audit.",
    status: "Approve or reject",
    open: true,
  },
  {
    id: "BTU-2026-003",
    kind: "Top-up",
    line: "S-LSA",
    amount: 25000,
    requester: "Safety Manager",
    purpose: "Two liferafts on MV Crystal Bay condemned at annual service.",
    status: "Closed",
    open: false,
  },
];

const money = (amount) =>
  "$" + Math.round(Number(amount) || 0).toLocaleString("en-US");

const movementColor = (type) =>
  ({
    Allocated: "blue",
    Paid: "red",
    Committed: "purple",
    "Top-up": "teal",
  })[type] || "gray";

const escapeDocumentText = (value) =>
  String(value ?? "").replace(/[&<>"']/g, (character) =>
    ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    })[character],
  );

export function getBudgetDocuments(record) {
  const uploaded = record.record?.docs;
  if (Array.isArray(uploaded) && uploaded.length) {
    return uploaded.map((document, index) =>
      typeof document === "string"
        ? {
            n: index + 1,
            name: document,
            field: "Supporting document",
            step: "Workflow attachment",
            by: "Safety Manager",
            date: record.record?.created || "—",
            gen: "demo",
          }
        : {
            ...document,
            n: document.n || index + 1,
            name:
              document.name ||
              document.fileName ||
              document.originalName ||
              `Supporting document ${index + 1}`,
            url: document.url || document.downloadUrl,
            gen:
              document.url || document.downloadUrl ? document.gen : "demo",
          },
    );
  }

  if (record.paymentDetails?.documentRows) {
    return record.paymentDetails.documentRows.map(
      ([name, field, step, by, date], index) => ({
        n: index + 1,
        name,
        field,
        step,
        by,
        date,
        gen: "demo",
      }),
    );
  }

  if (Number.isFinite(uploaded) && uploaded > 0) {
    return Array.from({ length: uploaded }, (_, index) => ({
      n: index + 1,
      name: `Supporting document ${index + 1}.html`,
      field: "Supporting document",
      step: "Workflow attachment",
      by: record.record?.data?.created_by || "Safety Manager",
      date: record.record?.created || "—",
      gen: "demo",
    }));
  }

  return (record.documents || []).map((name, index) => ({
    n: index + 1,
    name,
    field: /quot/i.test(name)
      ? "Quotation"
      : /purchase order|^PO-/i.test(name)
        ? "Purchase order"
        : /invoice|bill/i.test(name)
          ? "Invoice / bill"
          : /voucher/i.test(name)
            ? "Payment voucher"
            : /completion|report/i.test(name)
              ? "Delivery note / completion report"
              : "Supporting document",
    step: "Spend request",
    by: record.requester || "Safety Manager",
    date: record.date || "—",
    gen: "demo",
  }));
}

function createDemoDocument(record, document) {
  const data = record.record?.data || {};
  const title =
    document.field ||
    (document.name?.replace(/\.[^.]+$/, "") || "Supporting document");
  const fields = [
    ["Reference", record.id],
    ["Document", document.name],
    ["Item / service", record.item || record.record?.title],
    ["Vessel", record.vessel || record.record?.vessel],
    ["Budget line", record.line || data.line_id],
    ["Supplier", record.supplier || data.supplier],
    ["Amount", money(record.amount || data.amt)],
    ["Purchase order", record.po || data.po],
    ["Attached at step", document.step],
    ["Attached by", document.by],
    ["Date", document.date],
  ].filter(([, value]) => value != null && value !== "");

  const rows = fields
    .map(
      ([label, value]) =>
        `<tr><th>${escapeDocumentText(label)}</th><td>${escapeDocumentText(value)}</td></tr>`,
    )
    .join("");
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeDocumentText(document.name)}</title>
<style>
body{font:14px/1.5 Segoe UI,Arial,sans-serif;color:#17283d;background:#f3f6fa;margin:0;padding:32px}
main{max-width:760px;margin:auto;background:#fff;border:1px solid #d6dfeb;border-radius:10px;padding:28px}
.demo{background:#fff4db;border:1px solid #ebc66d;border-radius:6px;padding:9px 12px;color:#765313;font-size:12px;font-weight:700}
h1{font-size:22px;margin:22px 0 4px}p{color:#607188;font-size:12px}
table{width:100%;border-collapse:collapse;margin-top:18px}th,td{text-align:left;padding:10px;border-bottom:1px solid #e4eaf1;vertical-align:top}
th{width:32%;color:#52657d;font-size:11px;text-transform:uppercase}
</style>
</head>
<body><main>
<div class="demo">DEMO DOCUMENT — generated sample content; not an original attachment.</div>
<h1>${escapeDocumentText(title)}</h1>
<p>DexCentral Safety Division · ${escapeDocumentText(record.id)}</p>
<table>${rows}</table>
</main></body></html>`;
}

async function loadBudgetDocument(record, document) {
  if (document.url) {
    const response = await fetch(document.url);
    if (!response.ok) {
      throw new Error(`Could not load ${document.name} (${response.status}).`);
    }
    return {
      blob: await response.blob(),
      filename: document.name || "safety-budget-document",
    };
  }

  const html = createDemoDocument(record, document);
  const filename = (document.name || "safety-budget-document")
    .replace(/\.[^.]+$/, "")
    .concat(".html");
  return {
    blob: new Blob([html], { type: "text/html;charset=utf-8" }),
    filename,
  };
}

export async function viewBudgetDocument(record, document, notify) {
  const tab = window.open("", "_blank");
  if (!tab) {
    notify("Allow pop-ups to view the document.", "err");
    return;
  }

  try {
    const { blob } = await loadBudgetDocument(record, document);
    const url = URL.createObjectURL(blob);
    tab.location.href = url;
    window.setTimeout(() => URL.revokeObjectURL(url), 60000);
  } catch (error) {
    tab.close();
    notify(error.message || "Could not open the document.", "err");
  }
}

export async function downloadBudgetDocument(record, document, notify) {
  try {
    const { blob, filename } = await loadBudgetDocument(record, document);
    const url = URL.createObjectURL(blob);
    const link = window.document.createElement("a");
    link.href = url;
    link.download = filename;
    window.document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 60000);
  } catch (error) {
    notify(error.message || "Could not download the document.", "err");
  }
}

function requestStages(status, claim) {
  const submitted = {
    label: claim ? "Emergency expense submitted" : "Spend request submitted",
    state: "done",
  };
  const reviewed = /Committed|Payment voucher|Approved claim|Closed/.test(status);
  const finance = /Committed|Payment voucher|Approved claim|Closed/.test(status);
  const paid = /Closed/.test(status);
  return [
    submitted,
    {
      label: claim ? "Safety review" : "Budget approval",
      state: reviewed ? "done" : "current",
    },
    {
      label: claim ? "Finance reimbursement" : "PO & payment processing",
      state: paid ? "done" : finance ? "current" : "pending",
    },
  ];
}

function openAuditPack(lines, spends, funding, records) {
  const cells = (row, tag) => row.map((value) => "<" + tag + ">" + escapeDocumentText(value ?? "") + "</" + tag + ">").join("");
  const table = (headers, rows) => "<table><thead><tr>" + cells(headers, "th") + "</tr></thead><tbody>"
    + rows.map((row) => "<tr>" + cells(row, "td") + "</tr>").join("") + "</tbody></table>";
  const html = '<!doctype html><meta charset="utf-8"><title>Safety Division Budget Audit Pack FY2026</title>'
    + '<style>body{font:14px system-ui;margin:2rem;color:#172334}table{border-collapse:collapse;width:100%}td,th{border:1px solid #cbd5e1;padding:.45rem;text-align:left}th{background:#eef2f6}h2{margin-top:2rem}tr{break-inside:avoid}</style>'
    + '<h1>Safety Division Budget Audit Pack FY2026</h1><h2>Budget lines</h2>'
    + table(["Line","Plan","Allocated","Committed","Spent","Available"], lines.map(({id,plan,allocated,committed,spent}) =>
      [id,...[plan,allocated,committed,spent,allocated-committed-spent].map(money)]))
    + '<h2>Spend requests and claims</h2>'
    + table(["Ref","Item","Line","Amount","Status"], spends.map((record) => [record.id,record.item,record.line,money(record.amount),record.status]))
    + '<h2>Allocations, top-ups and transfers</h2>'
    + table(["Ref","Line","Amount","Purpose","Status"], funding.map((entry) =>
      [entry.id,entry.line,money(entry.amount),entry.purpose,entry.status || "Acknowledged"]))
    + '<h2>Workflow history and documents</h2>'
    + records.map((record) => "<h3>" + escapeDocumentText(record.id + " - " + record.title) + "</h3>"
      + table(["Role","Action","Date"], (record.hist || []).map(([role, action, date]) => [RL[role] || role,action,date]))
      + "<p>Documents: " + escapeDocumentText((record.docs || []).map(({name}) => name).filter(Boolean).join(", ") || "None recorded") + "</p>").join("")
    + '<h2>Ledger</h2>'
    + table(["Line","Date","Movement","Ref","Amount","Note"], lines.flatMap(({id,history}) =>
      history.map((entry) => [id,entry.date,entry.type,entry.ref,money(entry.amount),entry.note])));
  const url = URL.createObjectURL(new Blob([html], { type: "text/html;charset=utf-8" }));
  window.open(url, "_blank", "noopener");
  window.setTimeout(() => URL.revokeObjectURL(url), 60000);
}

const safetyLines = new Set(BUDGET_LINES.map(({ id }) => id));
const statusOf = (record) => !isOpen(record) || record.status === "Returned" ? record.status : stepAt(record)[1];
const openFirst = (a, b) => Number(b.open) - Number(a.open);
const movementLabels = { ALLOCATE: "Allocated", TOPUP: "Top-up", TRANSFER_IN: "Transfer in",
  TRANSFER_OUT: "Transfer out", UNALLOCATE: "Unallocated", COMMIT: "Committed", PAY: "Paid" };

function projectBudget(ledger, records) {
  return BUDGET_LINES.map((line) => {
    const movements = ledger?.filter((entry) => entry.line === line.id && movementLabels[entry.type]) || [];
    const history = movements.length ? movements.map((entry) => {
      const amount = Number(entry.amt) || 0;
      const release = entry.type === "PAY" ? Number(entry.release) || 0 : 0;
      const incoming = ["ALLOCATE", "TOPUP", "TRANSFER_IN"].includes(entry.type);
      return { ...entry, type: movementLabels[entry.type], by: RL[entry.by] || entry.by, amount, release,
        change: incoming ? amount : release - amount };
    }) : [...LINE_HISTORY[line.id]];
    for (const record of records) {
      const { data, id, wf, title } = record;
      if (data.line_id !== line.id || record.status === "Rejected") continue;
      const [by, , date] = record.hist?.at(-1) || [record.by, "", record.created];
      const addMovement = (type, amount, release = 0) => {
        if (!(amount > 0) || history.some((entry) => entry.ref === id && entry.type === type)) return;
        history.push({ date, type, ref: id, by: RL[by] || by, amount, release, note: title,
          change: type === "Allocated" ? amount : release - amount });
      };
      if (wf === "WF-ALC" && Number(data.allocated) > 0) addMovement("Allocated", Number(data.allocated));
      if (wf === "WF-BUD" || wf === "WF-CLM") {
        const committed = Number(data.committed) || 0;
        const paid = Number(data.paid) || 0;
        const hasPayment = history.some((entry) => entry.ref === id && entry.type === "Paid");
        if (!hasPayment) addMovement("Committed", committed);
        addMovement("Paid", paid, committed);
      }
    }
    return history.reduce((balance, entry) => {
      if (entry.type === "Committed") balance.committed += entry.amount;
      else if (entry.type === "Paid") {
        balance.spent += entry.amount;
        balance.committed -= entry.release || 0;
      } else balance.allocated += entry.change;
      return balance;
    }, { ...line, history, allocated: 0, committed: 0, spent: 0 });
  });
}

function fundingRows(records, workflow, examples) {
  const live = records.filter((record) => record.wf === workflow && safetyLines.has(record.data.line_id));
  const ids = new Set(live.map(({ id }) => id));
  return [...examples.filter(({ id }) => !ids.has(id)), ...live.map((record) => ({
    id: record.id, line: record.data.line_id, holder: RL[record.data.holder_role],
    amount: Number(record.data.amt) || 0, period: record.data.period || "—",
    purpose: record.data.purpose || record.data.just || record.title,
    requester: RL[record.by] || record.by, kind: /Transfer/i.test(record.data.kind) ? "Transfer" : "Top-up",
    status: workflow === "WF-ALC" && record.status === "Closed" ? "Acknowledged" : statusOf(record),
    open: isOpen(record), record,
  }))].sort(openFirst);
}

export default function BudgetPage({ page, store, actions }) {
  const [expandedLines, setExpandedLines] = useState([]);
  const [expandedRows, setExpandedRows] = useState([]);
  const [expandedAllocations, setExpandedAllocations] = useState([]);
  const [expandedTopUps, setExpandedTopUps] = useState([]);
  const lines = projectBudget(store.ledger, store.recs);
  const allocations = fundingRows(store.recs, "WF-ALC", ALLOCATIONS);
  const topUps = fundingRows(store.recs, "WF-BTU", TOP_UPS);
  const records = useMemo(
    () =>
      store.recs.filter(
        (record) => ["WF-BUD", "WF-CLM"].includes(record.wf) && safetyLines.has(record.data.line_id),
      ),
    [store.recs],
  );
  const spends = useMemo(() => {
    const dynamic = records.map((record) => {
      const sample = [...SPEND_EXAMPLES, ...CLAIM_EXAMPLES].find(
        (item) => item.id === record.id,
      );
      return {
        ...sample,
        id: record.id,
        item: record.title,
        line: record.data.line_id || sample?.line || "—",
        vessel: record.vessel,
        amount: Number(record.data.amt) || sample?.amount || 0,
        requester: RL[record.by] || record.by,
        status: statusOf(record),
        open: isOpen(record),
        with: isOpen(record) ? roleAt(record) : "—",
        record,
      };
    });
    const dynamicIds = new Set(dynamic.map((record) => record.id));
    return [
      ...[...SPEND_EXAMPLES, ...CLAIM_EXAMPLES].filter(
        (record) => !dynamicIds.has(record.id),
      ),
      ...dynamic,
    ].sort((a, b) => Number(b.open ?? !/Closed|Rejected/.test(b.status)) - Number(a.open ?? !/Closed|Rejected/.test(a.status)));
  }, [records]);
  const total = lines.reduce(
    (sum, line) => ({
      plan: sum.plan + line.plan,
      allocated: sum.allocated + line.allocated,
      committed: sum.committed + line.committed,
      spent: sum.spent + line.spent,
    }),
    { plan: 0, allocated: 0, committed: 0, spent: 0 },
  );
  const available = total.allocated - total.committed - total.spent;
  const used = Math.round(
    total.allocated ? ((total.committed + total.spent) / total.allocated) * 100 : 0,
  );

  const toggle = (id, setter) =>
    setter((items) =>
      items.includes(id) ? items.filter((item) => item !== id) : [...items, id],
    );

  return (
    <div
      className={"screen" + (page === "budget" ? " active" : "")}
      id="s-budget"
    >
      <div className="sh">
        <div>
          <h2>Safety Division Budget</h2>
          <div className="sub">
            You hold the Safety Division lines — approve spend ≤ $15,000,
            acknowledge allocations from the DPA, request top-ups
          </div>
        </div>
        <div className="sh-actions">
          <button className="tbtn" onClick={() => openAuditPack(lines, spends, [...allocations, ...topUps], [...records, ...[...allocations, ...topUps].flatMap((entry) => entry.record ? [entry.record] : [])])}>
            <i className="fa-solid fa-file-shield" /> Audit Pack
          </button>
          <button
            className="tbtn"
            onClick={(event) =>
              actions.openForm("f-btu-req", event.currentTarget)
            }
          >
            <i className="fa-solid fa-right-left" /> Request Top-up / Transfer
          </button>
          <button
            className="tbtn gold"
            onClick={(event) =>
              actions.openForm("f-claim", event.currentTarget)
            }
          >
            <i className="fa-solid fa-receipt" /> Already paid — Claim
          </button>
          <button
            className="tbtn pri"
            onClick={(event) =>
              actions.openForm("f-bud-req", event.currentTarget)
            }
          >
            <i className="fa-solid fa-plus" /> Spend Request
          </button>
        </div>
      </div>

      <div className="al al-i sm-budget-flow">
        <i className="fa-solid fa-route" />
        <div>
          <strong>Money flow:</strong> MD approves the annual budget → Finance
          releases funds to QHSE → the <strong>DPA allocates</strong> to your
          lines → spend requests are charged to a line → one approval by amount
          (<strong>committed</strong>) → Finance PO → goods received + bill +{" "}
          <strong>payment voucher</strong> → you authorise vouchers for spend
          you approved (DPA co-signs &gt; $15,000) → Finance pays (
          <strong>spent</strong>). Money already used in an emergency →{" "}
          <strong>Already paid — Claim</strong>. Available = allocated −
          committed − spent.
        </div>
      </div>

      <div className="kpi-row sm-budget-kpis">
        <div className="kpi">
          <div className="kl">Annual plan FY2026</div>
          <div className="kv">{money(total.plan)}</div>
          <div className="kd">Safety Division — holder Safety Manager</div>
        </div>
        <div className="kpi">
          <div className="kl">Allocated by DPA</div>
          <div className="kv" style={{ color: "var(--brand-light)" }}>
            {money(total.allocated)}
          </div>
          <div className="kd">From released funds</div>
        </div>
        <div className="kpi">
          <div className="kl">Committed (approved, unpaid)</div>
          <div className="kv" style={{ color: "var(--gold)" }}>
            {money(total.committed)}
          </div>
          <div className="kd">Approved, not yet paid</div>
        </div>
        <div className="kpi">
          <div className="kl">Spent (paid)</div>
          <div className="kv">{money(total.spent)}</div>
          <div className="kd">Invoices paid by Finance</div>
        </div>
        <div className="kpi">
          <div className="kl">Available</div>
          <div className="kv" style={{ color: "var(--success)" }}>
            {money(available)}
          </div>
          <div className="kd">{used}% of allocation used</div>
        </div>
      </div>

      <section className="card sm-budget-card">
        <div className="ch">
          <h3>
            <i
              className="fa-solid fa-layer-group"
              style={{ color: "var(--brand)", marginRight: 6 }}
            />
            Budget lines — FY2026
          </h3>
          <span className="muted" style={{ fontSize: 11 }}>
            Available = allocated − committed − spent
          </span>
        </div>
        <div className="tw">
          <table className="sm-budget-lines">
            <thead>
              <tr>
                <th>Line</th>
                <th>Description</th>
                <th>Holder</th>
                <th>Annual plan</th>
                <th>Allocated</th>
                <th>Committed</th>
                <th>Spent</th>
                <th>Available</th>
                <th>Used</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {lines.map((line) => {
                const balance = line.allocated - line.committed - line.spent;
                const percent = Math.min(
                  100,
                  Math.round(
                    line.allocated ? ((line.committed + line.spent) / line.allocated) * 100 : 0,
                  ),
                );
                const expanded = expandedLines.includes(line.id);
                let running = 0;
                const history = line.history.map((entry) => {
                  running += entry.change;
                  return { ...entry, availableAfter: running };
                });
                return (
                  <React.Fragment key={line.id}>
                    <tr>
                      <td>
                        <strong>{line.id}</strong>
                      </td>
                      <td>{line.name}</td>
                      <td>{line.holder}</td>
                      <td>{money(line.plan)}</td>
                      <td>{money(line.allocated)}</td>
                      <td style={{ color: "var(--gold)" }}>
                        {money(line.committed)}
                      </td>
                      <td>{money(line.spent)}</td>
                      <td>
                        <strong
                          style={{
                            color:
                              balance < 5000
                                ? "var(--danger)"
                                : "var(--success)",
                          }}
                        >
                          {money(balance)}
                        </strong>
                      </td>
                      <td>
                        <div className="sm-budget-used">
                          <div className="pb">
                            <div
                              className={
                                "pf " +
                                (percent > 85 ? "r" : percent > 60 ? "" : "g")
                              }
                              style={{ width: percent + "%" }}
                            />
                          </div>
                          <small>{percent}%</small>
                        </div>
                      </td>
                      <td>
                        <button
                          className={"tbtn sm" + (expanded ? " gold" : "")}
                          aria-expanded={expanded}
                          aria-label={`History for ${line.id}`}
                          onClick={() => toggle(line.id, setExpandedLines)}
                        >
                          <i
                            className={
                              "fa-solid fa-chevron-" +
                              (expanded ? "up" : "down")
                            }
                          />{" "}
                          History
                        </button>
                      </td>
                    </tr>
                    {expanded && (
                      <tr className="sm-budget-history-row">
                        <td colSpan={10}>
                          <div className="sm-budget-history">
                            <h4>
                              <i className="fa-solid fa-book" /> {line.id} —
                              every movement of money ({history.length})
                            </h4>
                            <div className="tw">
                              <table>
                                <thead>
                                  <tr>
                                    <th>Date</th>
                                    <th>Movement</th>
                                    <th>Record</th>
                                    <th>Note</th>
                                    <th>By</th>
                                    <th>Amount</th>
                                    <th>Available after</th>
                                    <th>Documents</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {history.map((entry) => {
                                    const matchingRecord = store.recs.find(
                                      (record) => record.id === entry.ref,
                                    );
                                    const matchingSpend = spends.find(
                                      (record) => record.id === entry.ref,
                                    );
                                    const historyDocumentRecord =
                                      matchingSpend || {
                                        id: entry.ref,
                                        item: matchingRecord?.title || entry.note,
                                        line: line.id,
                                        record: matchingRecord,
                                      };
                                    const historyDocuments =
                                      getBudgetDocuments(historyDocumentRecord);
                                    return (
                                      <tr key={entry.ref + entry.date}>
                                        <td>{entry.date}</td>
                                        <td>
                                          <span
                                            className={
                                              "b b-" + movementColor(entry.type)
                                            }
                                          >
                                            {entry.type}
                                          </span>
                                        </td>
                                        <td>
                                          {matchingRecord ? (
                                            <button
                                              className="lnk sm-budget-link"
                                              onClick={() =>
                                                actions.showTrail(entry.ref)
                                              }
                                            >
                                              {entry.ref}
                                            </button>
                                          ) : (
                                            <span className="sm-budget-ref">
                                              {entry.ref}
                                            </span>
                                          )}
                                        </td>
                                        <td>{entry.note}</td>
                                        <td>{entry.by}</td>
                                        <td className="sm-budget-number">
                                          {money(entry.amount)}
                                        </td>
                                        <td className="sm-budget-number">
                                          <strong>
                                            {money(entry.availableAfter)}
                                          </strong>
                                        </td>
                                        <td>
                                          {historyDocuments.length ? (
                                            <div className="sm-budget-history-docs">
                                              {historyDocuments.map((document) => (
                                                <button
                                                  className="lnk"
                                                  key={document.n || document.name}
                                                  type="button"
                                                  title={"View " + document.name}
                                                  aria-label={"View " + document.name}
                                                  onClick={() =>
                                                    viewBudgetDocument(
                                                      historyDocumentRecord,
                                                      document,
                                                      actions.notify,
                                                    )
                                                  }
                                                >
                                                  <i className="fa-solid fa-file-invoice" />
                                                </button>
                                              ))}
                                            </div>
                                          ) : (
                                            <span className="muted">—</span>
                                          )}
                                        </td>
                                      </tr>
                                    );
                                  })}
                                </tbody>
                              </table>
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section className="card sm-budget-card">
        <div className="ch">
          <h3>
            <i
              className="fa-solid fa-sack-dollar"
              style={{ color: "var(--brand)", marginRight: 6 }}
            />
            Spend requests &amp; already-paid claims
          </h3>
        </div>
        <div className="tw">
          <table className="sm-budget-spend">
            <thead>
              <tr>
                <th>Ref</th>
                <th>Item</th>
                <th>Line</th>
                <th>Vessel</th>
                <th>Amount</th>
                <th>Requested by</th>
                <th>Status</th>
                <th>With</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {spends.map((record) => {
                const expanded = expandedRows.includes(record.id);
                const claim = record.id.startsWith("CLM-");
                const actionable =
                  record.record &&
                  isOpen(record.record) &&
                  roleAt(record.record) === ROLE;
                const canAuthoriseVoucher = record.id === "BUD-2026-059";
                const documents = getBudgetDocuments(record);
                return (
                  <React.Fragment key={record.id}>
                    <tr>
                      <td>
                        <strong>{record.id}</strong>
                      </td>
                      <td>
                        {claim && <span className="b b-gold">Claim</span>}{" "}
                        {record.item}
                      </td>
                      <td>{record.line}</td>
                      <td>{record.vessel}</td>
                      <td>{money(record.amount)}</td>
                      <td>{record.requester}</td>
                      <td>
                        <span
                          className={
                            "b " +
                            (/Authorise|Reject/.test(record.status)
                              ? "b-red"
                              : /Closed/.test(record.status)
                              ? "b-green"
                              : /Awaiting|Approval|Approved/.test(record.status)
                                ? "b-blue"
                                : "b-teal")
                          }
                        >
                          {record.status}
                        </span>
                        {(record.paymentDetails || record.po) && (
                          <small className="sm-budget-po">
                            {record.po}
                            {record.paymentDetails &&
                              " · " + record.paymentDetails.voucher}
                          </small>
                        )}
                      </td>
                      <td>{record.with}</td>
                      <td className="sm-budget-actions">
                        {actionable && !canAuthoriseVoucher && (
                          <button
                            className="tbtn pri sm"
                            onClick={() => actions.openRec(record.id)}
                          >
                            Act
                          </button>
                        )}
                        {canAuthoriseVoucher && (
                          <button
                            className="tbtn pri sm"
                            onClick={(event) =>
                              actions.openForm(
                                "f-bud-voucher",
                                event.currentTarget,
                                record.record?.id,
                              )
                            }
                          >
                            Act
                          </button>
                        )}
                        <button
                          className={"tbtn sm" + (expanded ? " gold" : "")}
                          aria-expanded={expanded}
                          aria-label={`Details for ${record.id}`}
                          onClick={() => toggle(record.id, setExpandedRows)}
                        >
                          <i
                            className={
                              "fa-solid fa-chevron-" +
                              (expanded ? "up" : "down")
                            }
                          />{" "}
                          <i className="fa-solid fa-paperclip" aria-hidden="true" />
                          {documents.length || null}
                        </button>
                      </td>
                    </tr>
                    {expanded && (
                      <tr className="sm-budget-history-row">
                        <td colSpan={9}>
                          <div className="sm-budget-request-details">
                            <div className="sm-budget-detail-heading">
                              <div>
                                <span className="sm-budget-detail-kicker">
                                  {claim ? "Expense claim" : "Spend request"}
                                </span>
                                <strong>{record.item}</strong>
                              </div>
                              <span className="b b-blue">
                                {record.line} · {record.vessel}
                              </span>
                            </div>
                            {record.paymentDetails ? (
                              <>
                                <div className="sm-budget-payment-stats">
                                  {[
                                    ["Requested", record.paymentDetails.requested],
                                    ["Approved by", record.paymentDetails.approvedBy],
                                    ["Committed", record.paymentDetails.committed],
                                    ["Invoice", record.paymentDetails.invoice],
                                    ["Paid", record.paymentDetails.paid],
                                    ["S-TRN available now", record.paymentDetails.available],
                                    ["Payment voucher", record.paymentDetails.voucher],
                                    ["Pay to", record.paymentDetails.payTo],
                                    ["Method", record.paymentDetails.method],
                                    ["Account", record.paymentDetails.account],
                                    ["Amount to pay", record.paymentDetails.amountToPay],
                                    ["Authorised", record.paymentDetails.authorised],
                                    ["DPA co-sign", record.paymentDetails.dpaCosign],
                                  ].map(([label, value]) => (
                                    <div className="sm-budget-payment-stat" key={label}>
                                      <span>{label}</span>
                                      <strong>{value}</strong>
                                    </div>
                                  ))}
                                </div>
                                <div className="sm-budget-payment-checklist">
                                  {record.paymentDetails.checklist.map(([label, state]) => (
                                    <span className={"sm-budget-check " + state} key={label}>
                                      <i className={"fa-solid " + (state === "done" ? "fa-check" : state === "warn" ? "fa-triangle-exclamation" : "fa-clock")} />
                                      {label}
                                    </span>
                                  ))}
                                </div>
                                <div className="sm-budget-detail-columns sm-budget-payment-columns">
                                  <div className="sm-budget-payment-documents">
                                    <h4>
                                      <i className="fa-solid fa-paperclip" />
                                      Documents ({getBudgetDocuments(record).length})
                                    </h4>
                                    <div className="tw">
                                      <table>
                                        <thead>
                                          <tr>
                                            <th>Document</th>
                                            <th>Type</th>
                                            <th>Attached at step</th>
                                            <th>By</th>
                                            <th>Date</th>
                                            <th>Open</th>
                                          </tr>
                                        </thead>
                                        <tbody>
                                          {getBudgetDocuments(record).map((document) => (
                                            <tr key={document.n || document.name}>
                                              <td>
                                                <i className="fa-solid fa-file-pdf" /> {document.name}
                                                {document.gen && (
                                                  <span className="b b-blue sm-budget-demo-tag">Demo</span>
                                                )}
                                              </td>
                                              <td>{document.field || "Supporting document"}</td>
                                              <td>{document.step || "—"}</td>
                                              <td>{document.by || "—"}</td>
                                              <td>{document.date || "—"}</td>
                                              <td className="sm-budget-document-actions">
                                                <button
                                                  className="tbtn sm"
                                                  type="button"
                                                  title={"View " + document.name}
                                                  aria-label={"View " + document.name}
                                                  onClick={() =>
                                                    viewBudgetDocument(
                                                      record,
                                                      document,
                                                      actions.notify,
                                                    )
                                                  }
                                                >
                                                  <i className="fa-solid fa-eye" /> View
                                                </button>
                                                <button
                                                  className="tbtn sm"
                                                  type="button"
                                                  title={"Download " + document.name}
                                                  aria-label={"Download " + document.name}
                                                  onClick={() =>
                                                    downloadBudgetDocument(
                                                      record,
                                                      document,
                                                      actions.notify,
                                                    )
                                                  }
                                                >
                                                  <i className="fa-solid fa-download" />
                                                </button>
                                              </td>
                                            </tr>
                                          ))}
                                        </tbody>
                                      </table>
                                    </div>
                                  </div>
                                  <div className="sm-budget-payment-history">
                                    <h4>
                                      <i className="fa-solid fa-clock-rotate-left" />
                                      History
                                    </h4>
                                    <ol>
                                      {record.paymentDetails.history.map((entry, index) => (
                                        <li key={entry}>
                                          <strong>{index + 1}.</strong> {entry}
                                        </li>
                                      ))}
                                    </ol>
                                  </div>
                                </div>
                              </>
                            ) : (
                              <>
                                <div className="sm-budget-detail-grid">
                                  {[
                                    ["Amount", money(record.amount)],
                                    ["Requested by", record.requester],
                                    ["Supplier", record.supplier || "Not specified"],
                                    ["Purchase order", record.po || "Pending"],
                                    ["Reference date", record.date],
                                    ["Current owner", record.with || "—"],
                                  ].map(([label, value]) => (
                                    <div className="sm-budget-meta" key={label}>
                                      <span>{label}</span>
                                      <strong>{value}</strong>
                                    </div>
                                  ))}
                                </div>
                                <div className="sm-budget-detail-columns">
                                  <div className="sm-budget-documents">
                                    <h4>
                                      <i className="fa-solid fa-paperclip" />
                                      Supporting documents ({documents.length || record.docs || 0})
                                    </h4>
                                    {documents.length ? (
                                      <ul>
                                          {documents.map((document) => (
                                            <li key={document.n || document.name}>
                                            <i className="fa-solid fa-file-lines" />
                                              <span>{document.name}</span>
                                              {document.gen && <span className="b b-blue">Demo</span>}
                                              <span className="sm-budget-document-actions">
                                                <button
                                                  className="tbtn sm"
                                                  type="button"
                                                  onClick={() =>
                                                    viewBudgetDocument(
                                                      record,
                                                      document,
                                                      actions.notify,
                                                    )
                                                  }
                                                >
                                                  <i className="fa-solid fa-eye" /> View
                                                </button>
                                                <button
                                                  className="tbtn sm"
                                                  type="button"
                                                  onClick={() =>
                                                    downloadBudgetDocument(
                                                      record,
                                                      document,
                                                      actions.notify,
                                                    )
                                                  }
                                                  title={"Download " + document.name}
                                                  aria-label={"Download " + document.name}
                                                >
                                                  <i className="fa-solid fa-download" />
                                                </button>
                                              </span>
                                            </li>
                                          ))}
                                      </ul>
                                    ) : (
                                      <p className="muted">No supporting documents attached.</p>
                                    )}
                                  </div>
                                  <div className="sm-budget-timeline">
                                    <h4>
                                      <i className="fa-solid fa-clock-rotate-left" />
                                      Workflow status
                                    </h4>
                                    <ol>
                                      {requestStages(record.status, claim).map((stage) => (
                                        <li
                                          className={"is-" + stage.state}
                                          key={stage.label}
                                        >
                                          <span className="sm-budget-timeline-dot">
                                            <i
                                              className={
                                                "fa-solid " +
                                                (stage.state === "done"
                                                  ? "fa-check"
                                                  : stage.state === "current"
                                                    ? "fa-ellipsis"
                                                    : "fa-minus")
                                              }
                                            />
                                          </span>
                                          <span>{stage.label}</span>
                                          <small>
                                            {stage.state === "done"
                                              ? "Complete"
                                              : stage.state === "current"
                                                ? "In progress"
                                                : "Upcoming"}
                                          </small>
                                        </li>
                                      ))}
                                    </ol>
                                  </div>
                                </div>
                              </>
                          )}
                            {record.record && (
                              <button
                                className="lnk sm-budget-link"
                                onClick={() => actions.showTrail(record.id)}
                              >
                                <i className="fa-solid fa-arrow-up-right-from-square" />
                                Open workflow audit trail
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section className="card sm-budget-card">
        <div className="ch">
          <h3>
            <i
              className="fa-solid fa-hand-holding-dollar"
              style={{ color: "var(--brand)", marginRight: 6 }}
            />
            Allocations (DPA → budget holder)
          </h3>
        </div>
        <div className="tw">
          <table>
            <thead>
              <tr>
                <th>Ref</th>
                <th>Line</th>
                <th>Holder</th>
                <th>Amount</th>
                <th>Period</th>
                <th>Purpose</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {allocations.map((entry) => {
                const expanded = expandedAllocations.includes(entry.id);
                return (
                  <React.Fragment key={entry.id}>
                    <tr>
                      <td><strong>{entry.id}</strong></td>
                      <td>{entry.line}</td>
                      <td>{entry.holder || "Safety Manager"}</td>
                      <td>{money(entry.amount)}</td>
                      <td>{entry.period}</td>
                      <td>{entry.purpose}</td>
                      <td><span className={`b ${entry.open ? "b-blue" : "b-green"}`}>{entry.status || "Acknowledged"}</span></td>
                      <td className="sm-budget-actions">
                        {entry.open && roleAt(entry.record) === ROLE && STEPFORM[entry.record.wf]?.[entry.record.idx] && (
                          <button className="tbtn pri sm" onClick={() => actions.openRec(entry.id)}>Act</button>
                        )}
                        <button
                          className={"tbtn sm" + (expanded ? " gold" : "")}
                          aria-expanded={expanded}
                          aria-label={`Details for ${entry.id}`}
                          onClick={() => toggle(entry.id, setExpandedAllocations)}
                        >
                          <i className={"fa-solid fa-chevron-" + (expanded ? "up" : "down")} />
                          <i className="fa-solid fa-paperclip" aria-hidden="true" />
                        </button>
                      </td>
                    </tr>
                    {expanded && (
                      <tr className="sm-budget-history-row">
                        <td colSpan={8}>
                          <div className="sm-budget-request-details sm-budget-allocation-detail">
                            <div className="sm-budget-detail-heading">
                              <div>
                                <span className="sm-budget-detail-kicker">DPA allocation</span>
                                <strong>{entry.purpose}</strong>
                              </div>
                              <span className={`b ${entry.open ? "b-blue" : "b-green"}`}>{entry.status || "Acknowledged"}</span>
                            </div>
                            <div className="sm-budget-detail-grid">
                              {[
                                ["Allocation", entry.id],
                                ["Budget line", entry.line],
                                ["Budget holder", entry.holder || "Safety Manager"],
                                ["Amount", money(entry.amount)],
                                ["Period", entry.period],
                                ["Allocated by", "DPA"],
                              ].map(([label, value]) => (
                                <div className="sm-budget-meta" key={label}>
                                  <span>{label}</span>
                                  <strong>{value}</strong>
                                </div>
                              ))}
                            </div>
                            <div className="sm-budget-allocation-history">
                              <i className="fa-solid fa-circle-check" />
                              {entry.open ? "Allocation awaiting acknowledgement." : "Allocation issued by DPA and acknowledged by its holder."}
                              <span>08 Jan · FY2026</span>
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section className="card sm-budget-card">
        <div className="ch">
          <h3>
            <i
              className="fa-solid fa-right-left"
              style={{ color: "var(--brand)", marginRight: 6 }}
            />
            Top-ups &amp; transfers
          </h3>
        </div>
        <div className="tw">
          <table>
            <thead>
              <tr>
                <th>Ref</th>
                <th>Type</th>
                <th>Line</th>
                <th>Amount</th>
                <th>Requested by</th>
                <th>Justification</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {topUps.map((entry) => {
                const record = entry.record || store.recs.find((item) => item.id === entry.id);
                const canAct =
                  record && isOpen(record) && roleAt(record) === ROLE;
                const expanded = expandedTopUps.includes(entry.id);
                return (
                  <React.Fragment key={entry.id}>
                    <tr>
                      <td><strong>{entry.id}</strong></td>
                      <td>{entry.kind}</td>
                      <td>{entry.line}</td>
                      <td>{money(entry.amount)}</td>
                      <td>{entry.requester}</td>
                      <td>{entry.purpose}</td>
                      <td>
                        <span className={"b " + (entry.open ? "b-blue" : "b-green")}>
                          {entry.status}
                        </span>
                      </td>
                      <td className="sm-budget-actions">
                        {canAct && (
                          <button
                            className="tbtn pri sm"
                            onClick={() => actions.openRec(record.id)}
                          >
                            Act
                          </button>
                        )}
                        <button
                          className={"tbtn sm" + (expanded ? " gold" : "")}
                          aria-expanded={expanded}
                          aria-label={`Details for ${entry.id}`}
                          onClick={() => toggle(entry.id, setExpandedTopUps)}
                        >
                          <i className={"fa-solid fa-chevron-" + (expanded ? "up" : "down")} />
                          <i className="fa-solid fa-paperclip" aria-hidden="true" />
                        </button>
                      </td>
                    </tr>
                    {expanded && (
                      <tr className="sm-budget-history-row">
                        <td colSpan={8}>
                          <div className="sm-budget-request-details">
                            <div className="sm-budget-detail-heading">
                              <div>
                                <span className="sm-budget-detail-kicker">{entry.kind} request</span>
                                <strong>{entry.purpose}</strong>
                              </div>
                              <span className={"b " + (entry.open ? "b-blue" : "b-green")}>
                                {entry.status}
                              </span>
                            </div>
                            <div className="sm-budget-detail-grid">
                              {[
                                ["Reference", entry.id],
                                ["Budget line", entry.line],
                                ["Requested by", entry.requester],
                                ["Amount", money(entry.amount)],
                              ].map(([label, value]) => (
                                <div className="sm-budget-meta" key={label}>
                                  <span>{label}</span>
                                  <strong>{value}</strong>
                                </div>
                              ))}
                            </div>
                            <div className="sm-budget-allocation-history">
                              <i className={"fa-solid " + (entry.open ? "fa-hourglass-half" : "fa-circle-check")} />
                              {entry.open
                                ? "Awaiting DPA decision."
                                : "Request closed and recorded in the budget ledger."}
                            </div>
                            {record && (
                              <button
                                className="lnk sm-budget-link"
                                onClick={() => actions.showTrail(record.id)}
                              >
                                <i className="fa-solid fa-arrow-up-right-from-square" />
                                Open workflow audit trail
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
