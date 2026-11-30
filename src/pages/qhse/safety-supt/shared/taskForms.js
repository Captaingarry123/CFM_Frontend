import { forms } from "./forms";
import { taskAssignees } from "./services/taskService";

const field = (l, k, t, extra) => ({ l, k, t, ...extra });
const read = (l, k, full) => field(l, k, "ro", { full });
const reason = field("Reason", "reason", "textarea", { reqOn: ["return"] });
export const taskForms = {
  "m-assign": {
    ...forms["m-assign"], step: 1, icon: "fa-user-plus",
    route: "The assignee Acknowledges, then Closes Out with evidence. You Verify & Close, or Reopen.",
    buttons: [["Assign", "assign", "pri", "fa-paper-plane"]],
    sections: forms["m-assign"].sections.map(({ fields }) => ({ fields: fields.map((item) => ({
      ...item, ...{
        who: { o: Object.keys(taskAssignees) },
        vessel: { o: ["All", "MV Pacific Voyager", "MV Oceanic Pride", "MT Pacific Star", "MV Crystal Bay", "MT Global Horizon", "MV Sea Venture"] },
        rel: { p: "INC-, INSP-, RA-, SB-" },
        evid: { p: "e.g. signed report, photos, updated register" },
      }[item.k], k: item.k || "attachment",
    })) })),
  },
  "f-task-ack": {
    title: "Acknowledge Task", step: 2, icon: "fa-handshake",
    route: "Acknowledging tells the assigner you accept the task and due date. Use Request Clarification if something is unclear.",
    buttons: [["Request Clarification", "return", "gold", "fa-circle-question"], ["Acknowledge", "acknowledge", "pri", "fa-check"]],
    sections: [{ fields: [read("Task", "ref"), read("Title", "task"), read("Assigned by", "req"), read("Due date", "due"),
      read("Priority", "pri"), read("Related record", "rel"), read("Instructions", "instr", true),
      field("Planned completion", "plan", "date"), field("Comment / question to assigner", "comment", "textarea")] },
    { heading: "Reason (audit)", fields: [reason] }],
  },
  "f-task-close": {
    title: "Close Out Task", step: 3, icon: "fa-flag-checkered",
    route: "Close Out sends your work and evidence to the assigner. Only the assigner can Close the task.",
    buttons: [["Save Progress", "draft"], ["Close Out", "closeout", "pri", "fa-flag-checkered"]],
    sections: [
      { heading: "Task", fields: [read("Task", "ref"), read("Title", "task"), read("Due date", "due"),
        read("Expected evidence", "evid"), read("Instructions", "instr", true)] },
      { heading: "Close-out", fields: [field("What was done", "closeout", "textarea", { req: 1 }),
        field("Records created / updated", "recs", "text", { p: "e.g. INSP-2026-093, DRL register" }),
        field("Completed on", "done", "date", { req: 1 }), field("Hours spent", "hours", "number"),
        field("Open issues left", "issues", "textarea", { p: "Anything the assigner should know" }), field("Evidence", "evidence", "file")] },
    ],
  },
  "f-task-verify": {
    title: "Verify Close-Out", step: 4, icon: "fa-clipboard-check",
    route: "Verify & Close ends the task. Reopen sends it back to the assignee with your reason.",
    buttons: [["Reopen", "return", "gold", "fa-rotate-left"], ["Verify & Close", "close", "success", "fa-check"]],
    sections: [
      { heading: "Close-out received", fields: [read("Task", "ref"), read("Title", "task"), read("Assignee", "assignee"),
        read("Due date", "due"), read("What was done", "closeout", true), read("Records created / updated", "recs")] },
      { heading: "Verification", fields: [field("Checks", "checks", "checklist", {
        o: ["Task done as instructed", "Evidence attached and readable", "Related records updated in DexCentral", "Completed by due date"],
      }), reason] },
    ],
  },
};
