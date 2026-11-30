import { forms } from "./forms";
import { money } from "./services/spendService";

const read = (l, k) => ({ l, k, t: "ro" });
const vessels = ["MV Pacific Voyager", "MV Oceanic Pride", "MT Pacific Star", "MV Crystal Bay", "MT Global Horizon", "MV Sea Venture"];
const audit = { heading: "Reason (audit)", fields: [{ l: "Reason / note", k: "reason", t: "textarea", reqOn: ["return", "reject"] }] };
const submitButtons = [["Save Draft", "draft"], ["Submit", "submit", "pri", "fa-paper-plane"]];
export function spendForm(formId, lines) {
  const line = { l: "Budget line", k: "line", t: "select", req: 1,
    o: lines.map((entry) => `${entry.id} — ${entry.description} (available ${money(entry.available)})`) };
  const vessel = { l: "Vessel", k: "vessel", t: "select", o: vessels, req: 1 };
  if (formId === "f-bud-req") return {
    title: "Spend Request", icon: "fa-sack-dollar", buttons: submitButtons,
    route: "Charged to the budget line you pick. One approval by amount (never your own): Superintendent ≤ $5K (Safety lines), budget holder ≤ $15K, DPA ≤ $50K, MD above. Approval commits the money; payment spends it.",
    sections: [
      { heading: "Request", fields: [vessel, { ...line, hint: "Only lines of your division; the available balance is shown" }, { l: "Item / service", k: "item", req: 1 },
        { l: "Amount (USD)", k: "amt", t: "number", req: 1 }, { l: "Needed by", k: "need_by", t: "date" },
        { l: "Supplier (preferred)", k: "supplier" }] },
      { heading: "Quotes & justification", fields: [
        { l: "Quotes", k: "quotes", t: "rows", initialRows: 2, investigation: true, cols: [
          { l: "Supplier", w: 160 }, { l: "Amount (USD)", t: "number" }, { l: "Lead time" },
        ] },
        { l: "Justification", k: "just", t: "textarea", req: 1 }, { l: "Related record", k: "rel", p: "CAPA-, EQ-, INSP-, NCR-" },
        { l: "Quotation files", k: "quote_files", t: "file", hint: "PDF or photo of each quotation" },
      ] },
    ],
  };
  if (formId === "f-claim") return {
    ...forms["f-claim"], title: "Already Paid — Claim / Settlement", icon: "fa-receipt", wide: true, buttons: submitButtons,
    route: "Use only when money was already used before approval (emergency, cash in port, company card). Attach every receipt. The claim is approved retrospectively and flagged in the audit pack.",
    sections: forms["f-claim"].sections.map((section) => ({ ...section,
      fields: section.fields.map((field) => field.k === "line" ? line : field.k === "vessel" ? vessel : field),
    })),
  };
  const claim = formId === "f-clm";
  if (!claim && formId !== "f-bud") return null;
  const base = claim ? forms["f-clm"] : {
    title: "Approve Spend Request",
    sections: [
      { heading: "Request", fields: [read("Request", "ref"), read("Requested by", "req"), read("Item / service", "item"),
        read("Amount", "amt"), read("Budget line", "line"), read("Available on line now", "avail_now"),
        { l: "Quotes", k: "quotes", t: "table-ro", cols: ["Supplier", "Amount (USD)", "Lead time"] },
        { l: "Justification", k: "just", t: "rotext", full: 1 }] },
      { heading: "Approval", fields: [{ l: "Checks", k: "checks", t: "checklist", o: [
        "Within the line's available balance", "Quotes compared / single source justified",
        "Needed for safety / compliance", "Supplier approved",
      ] }, { l: "Conditions / remarks", k: "remarks", t: "textarea" }] },
    ],
  };
  return {
    ...base, wide: true, icon: claim ? "fa-receipt" : "fa-sack-dollar",
    sections: [...base.sections.filter(({ heading }) => heading !== "Reason (audit)"), audit],
    route: claim ? "Retrospective approval. Check the receipts and reason. Finance settles against the voucher."
      : "Approval commits the amount on the budget line. Finance then releases the purchase order.",
    buttons: [["Reject", "reject", "danger", "fa-xmark"],
      [claim ? "Return to claimant" : "Return to requester", "return", "gold", "fa-rotate-left"],
      [claim ? "Approve claim" : "Approve", "approve", "success", "fa-check"]],
  };
}
