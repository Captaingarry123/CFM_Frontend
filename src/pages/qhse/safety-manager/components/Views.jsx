import React, { useId, useState, useSyncExternalStore } from "react";
import { usePagination } from "../../shared/hooks/usePagination";
import { PaginationBar } from "../../shared/components/PaginationBar";
import {
  WF,
  ESC,
  TERMS,
  RL,
  SUP,
  ROLE,
  MYLEVEL,
  MYTEAM,
  PORTALS,
  FORMS,
  subscribe,
  getSnapshot,
  getStore,
  roleAt,
  stepAt,
  isOpen,
  resolveRole,
  short,
} from "../stores/data";
import RichText from "./RichText";
export function Badge({ children, color = "gray" }) {
  return <span className={"b b-" + color}>{children}</span>;
}
export function InfoDisclosure({ children }) {
  const [open, setOpen] = useState(false);
  const contentId = useId();

  return (
    <div
      className={"info-disclosure" + (open ? " is-open" : "")}
      id={contentId}
    >
      {open ? (
        <div className="al al-i info-disclosure__content">
          <div className="info-disclosure__message">{children}</div>
          <button
            type="button"
            className="info-disclosure__toggle"
            aria-expanded="true"
            aria-controls={contentId}
            onClick={() => setOpen(false)}
          >
            <i className="fa-solid fa-circle-info" aria-hidden="true" />
            {" Less info"}
            <i className="fa-solid fa-chevron-up" aria-hidden="true" />
          </button>
        </div>
      ) : (
        <div className="info-disclosure__actions">
          <button
            type="button"
            className="info-disclosure__toggle"
            aria-expanded="false"
            aria-controls={contentId}
            onClick={() => setOpen(true)}
          >
            <i className="fa-solid fa-circle-info" aria-hidden="true" />
            {" More info"}
            <i className="fa-solid fa-chevron-down" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
function useStore() {
  useSyncExternalStore(subscribe, getSnapshot);
  return getStore();
}
export function Table({
  head,
  rows,
  empty = "None",
  className = "",
  rowClassName,
  pageSize = 8,
}) {
  const list = Array.isArray(rows) ? rows : [];
  const { slice, start, ...pag } = usePagination(list, pageSize);
  return (
    <div className={"tw" + (className ? " " + className : "")}>
      <table>
        <thead>
          <tr>
            {head.map((h, i) => (
              <th key={i}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {list.length ? (
            slice.map((r, i) => {
              const originalIndex = Math.max(0, (start || 1) - 1) + i;
              return (
                <tr
                  key={originalIndex}
                  className={rowClassName ? rowClassName(originalIndex) : undefined}
                >
                  {r.map((c, j) => (
                    <td key={j}>{c}</td>
                  ))}
                </tr>
              );
            })
          ) : (
            <tr>
              <td
                colSpan={head.length}
                className="muted"
                style={{ textAlign: "center", padding: 18 }}
              >
                {empty}
              </td>
            </tr>
          )}
        </tbody>
      </table>
      <PaginationBar start={start} {...pag} />
    </div>
  );
}
const Ref = ({ r, actions }) => (
  <a className="lnk" onClick={() => actions.showTrail(r.id)}>
    {r.id}
  </a>
);
const Last = ({ r }) => {
  const h = r.hist.filter((x) => x[0] !== "SYS").at(-1) || r.hist[0];
  return (
    <>
      {RL[h[0]] || h[0]}
      <div className="muted" style={{ fontSize: 10 }}>
        {h[2]}
      </div>
    </>
  );
};
function KPI({ label, value, detail, color }) {
  return (
    <div className="kpi">
      <div className="kl">{label}</div>
      <div className="kv" style={{ color }}>
        {value}
      </div>
      <div className="kd">{detail}</div>
    </div>
  );
}
export function Inbox({ actions }) {
  const store = useStore();
  const [filter, setFilter] = useState("mine");
  const [query, setQuery] = useState("");
  const open = store.recs.filter(isOpen);
  const mine = open.filter((r) => roleAt(r) === ROLE);
  const done = store.recs
    .filter((r) => !isOpen(r) && r.hist.some((h) => h[0] === ROLE))
    .slice(0, 8);
  const matchesSearch = (r) => {
    const text = [
      r.id,
      r.vessel,
      r.title,
      r.by,
      RL[r.by],
      WF[r.wf]?.short,
      r.status,
      ...Object.values(r.data || {}).flat(),
      ...r.hist.flat(),
    ]
      .join(" ")
      .toLocaleLowerCase();
    return text.includes(query.trim().toLocaleLowerCase());
  };
  const categoryFor = (r) => {
    if (r.id.startsWith("ESC") || r.wf.includes("ESC")) return "escalations";
    if (r.wf === "WF-BUD" || r.wf.includes("SPEND")) return "budget";
    if (["WF-INSP", "WF-CAPA"].includes(r.wf) || r.id.startsWith("NCR"))
      return "audits";
    if (
      ["WF-INC", "WF-NM", "WF-RA", "WF-DRILL", "WF-EQ", "WF-PTW"].includes(
        r.wf,
      )
    )
      return "safety";
    return "other";
  };
  const categories = [
    ["mine", "Waiting on Me", mine.length],
    ["all", "All Items", open.length],
    [
      "safety",
      "Safety",
      open.filter((r) => categoryFor(r) === "safety").length,
    ],
    [
      "audits",
      "Audits & NCRs",
      open.filter((r) => categoryFor(r) === "audits").length,
    ],
    [
      "budget",
      "Budget & Spend",
      open.filter((r) => categoryFor(r) === "budget").length,
    ],
    [
      "escalations",
      "Escalations",
      open.filter((r) => categoryFor(r) === "escalations").length,
    ],
  ];
  const visible = open.filter((r) => {
    const matchesFilter =
      filter === "mine"
        ? roleAt(r) === ROLE
        : filter === "all" || categoryFor(r) === filter;
    return matchesFilter && matchesSearch(r);
  });
  const visibleDone = done.filter((r) => {
    const matchesFilter =
      filter === "mine"
        ? r.hist.some((entry) => entry[0] === ROLE)
        : filter === "all" || categoryFor(r) === filter;
    return matchesFilter && matchesSearch(r);
  });
  return (
    <>
      <div
        className={
          "inbox-action-required" + (mine.length ? "" : " is-clear")
        }
        role="status"
      >
        <i
          className={
            "fa-solid " +
            (mine.length ? "fa-circle-exclamation" : "fa-circle-check")
          }
          aria-hidden="true"
        />
        <span>
          <strong>
            {mine.length ? "Action Required: " : "All caught up: "}
          </strong>
          {mine.length
            ? `You currently have ${mine.length} item${mine.length === 1 ? "" : "s"} waiting for your direct decision (${RL[ROLE]} authority). Items requiring immediate attention are highlighted in orange.`
            : "No items are currently waiting for your direct decision."}
        </span>
      </div>
      <div className="inbox-toolbar">
        <label className="inbox-search">
          <i className="fa-solid fa-magnifying-glass" aria-hidden="true" />
          <span className="sr-only">Search inbox records</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search reference, vessel, subject, or submitter..."
          />
        </label>
        <div className="inbox-filters" role="group" aria-label="Filter inbox">
          {categories.map(([id, label, count]) => (
            <button
              key={id}
              type="button"
              className={"inbox-filter" + (filter === id ? " active" : "")}
              aria-pressed={filter === id}
              onClick={() => setFilter(id)}
            >
              {id === "mine" && (
                <i className="fa-solid fa-user-clock" aria-hidden="true" />
              )}
              {label}
              {(id === "mine" || id === "all") && (
                <span className="inbox-filter-count">({count})</span>
              )}
            </button>
          ))}
        </div>
      </div>
      <Table
        className="inbox-records"
        rowClassName={(index) =>
          roleAt(visible[index]) === ROLE ? "inbox-needs-action" : ""
        }
        head={[
          "Reference / ID",
          "Vessel",
          "Subject / Summary",
          "Type",
          "Current step",
          "SLA status",
          "Submitted",
          "Actions",
        ]}
        empty={
          query
            ? "No inbox items match your search."
            : filter === "mine"
              ? "Nothing waiting on you."
              : "No inbox items in this category."
        }
        rows={visible.map((r) => [
          <Ref r={r} actions={actions} />,
          r.vessel,
          <>
            <strong>{r.title}</strong>
            <div className="muted inbox-submitter">
              From: {RL[r.by] || r.by}
            </div>
          </>,
          <Badge color="blue">{WF[r.wf]?.short || r.wf}</Badge>,
          <>
            <span>{stepAt(r)[1]}</span>
            {roleAt(r) === ROLE && (
              <div className="inbox-current-owner">Waiting on you</div>
            )}
            {r.status === "Returned" && <Badge color="gold">Returned</Badge>}
          </>,
          <Badge color="gold">{stepAt(r)[2]}</Badge>,
          r.created,
          <div className="inbox-row-actions">
            <button
              type="button"
              className="tbtn pri sm"
              onClick={(event) =>
                roleAt(r) === ROLE
                  ? actions.openRec(r.id, event.currentTarget)
                  : actions.showTrail(r.id)
              }
            >
              {roleAt(r) === ROLE ? "Act" : "View"}
            </button>
            {roleAt(r) !== ROLE && !PORTALS.includes(roleAt(r)) && (
              <button
                type="button"
                className="tbtn sm"
                onClick={() => actions.simulate(r.id)}
              >
                Simulate
              </button>
            )}
          </div>,
        ])}
      />
      <div className="card">
        <div className="ch">
          <h3>Recently closed (I took part)</h3>
          <button className="tbtn sm" onClick={actions.resetDemo}>
            Clear local data
          </button>
        </div>
        <Table
          head={["Ref", "Record", "Workflow", "Outcome", "Last action"]}
          empty="None yet"
          rows={visibleDone.map((r) => [
            <Ref r={r} actions={actions} />,
            r.title,
            WF[r.wf].short,
            <Badge color={r.status === "Closed" ? "green" : "red"}>
              {r.status}
            </Badge>,
            <Last r={r} />,
          ])}
        />
      </div>
    </>
  );
}
function taskStatus(r) {
  if (r.status === "Closed") return ["Closed", "green"];
  if (r.idx === 0) return ["Clarification Requested", "gold"];
  if (r.idx === 1) return ["Assigned", "blue"];
  if (r.idx === 2)
    return [
      r.status === "Returned" ? "Reopened" : "Acknowledged",
      r.status === "Returned" ? "gold" : "teal",
    ];
  return ["Closed Out · Pending Verification", "purple"];
}
export function Tasks({ actions }) {
  const store = useStore(),
    tasks = store.recs.filter((r) => r.wf === "WF-TSK"),
    toMe = tasks
      .filter((r) => r.data.assignee_role === ROLE)
      .sort((a, b) => isOpen(b) - isOpen(a)),
    byMe = tasks
      .filter((r) => r.by === ROLE)
      .sort((a, b) => isOpen(b) - isOpen(a));
  const due = (d) =>
    d
      ? new Date(d + "T12:00:00").toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "short",
        })
      : "—";
  const status = (r) => {
    const [label, color] = taskStatus(r);
    return <Badge color={color}>{label}</Badge>;
  };
  const priority = (r) => (
    <Badge
      color={
        r.data.pri === "Critical"
          ? "red"
          : r.data.pri === "High"
            ? "gold"
            : "blue"
      }
    >
      {r.data.pri || "Normal"}
    </Badge>
  );
  const btn = (r) =>
    isOpen(r) && roleAt(r) === ROLE ? (
      <button
        className="tbtn pri sm"
        onClick={(e) => actions.openRec(r.id, e.currentTarget)}
      >
        {
          [
            "Clarify & Re-issue",
            "Acknowledge",
            "Close Out",
            "Verify Close-Out",
          ][r.idx]
        }
      </button>
    ) : (
      <span className="muted">—</span>
    );
  return (
    <>
      <div className="kpi-row">
        <KPI
          label="To Acknowledge"
          value={toMe.filter((r) => isOpen(r) && r.idx === 1).length}
          detail="Within 24h"
        />
        <KPI
          label="To Close Out"
          value={toMe.filter((r) => isOpen(r) && r.idx === 2).length}
          detail="Acknowledged / Reopened"
          color="var(--gold)"
        />
        <KPI
          label="To Verify & Close"
          value={byMe.filter((r) => isOpen(r) && r.idx === 3).length}
          detail="Closed Out by my team"
          color="var(--brand-light)"
        />
        <KPI
          label="Assigned by me — open"
          value={byMe.filter(isOpen).length}
          detail={MYTEAM.map((x) => RL[x[0]]).join(", ")}
        />
      </div>
      <div className="card" style={{ marginBottom: 14 }}>
        <div className="ch">
          <h3>Tasks assigned to me</h3>
        </div>
        <Table
          head={[
            "Task",
            "Title",
            "Related",
            "Assigned By",
            "Due",
            "Priority",
            "Status",
            "Action",
          ]}
          empty="No tasks — tasks from the DPA will appear here"
          rows={toMe.map((r) => [
            <Ref r={r} actions={actions} />,
            r.title,
            r.data.rel || "—",
            RL[r.by],
            due(r.data.due),
            priority(r),
            status(r),
            btn(r),
          ])}
        />
      </div>
      <div className="card">
        <div className="ch">
          <h3>Tasks I assigned</h3>
          <button
            className="tbtn pri sm"
            onClick={() => actions.openForm("m-assign")}
          >
            Assign Task
          </button>
        </div>
        <Table
          head={[
            "Task",
            "Title",
            "Assigned To",
            "Due",
            "Priority",
            "Status",
            "Action",
          ]}
          empty="You have not assigned any tasks"
          rows={byMe.map((r) => [
            <Ref r={r} actions={actions} />,
            r.title,
            RL[r.data.assignee_role],
            due(r.data.due),
            priority(r),
            status(r),
            btn(r),
          ])}
        />
      </div>
    </>
  );
}
export function Workflows({ actions }) {
  const [filter, setFilter] = useState("mine"),
    store = useStore();
  const me = (x) =>
    x === ROLE || (x === "ASSIGNER" && MYLEVEL > 1) || x === "ASSIGNEE";
  return (
    <>
      <div className="chips">
        {[
          ["mine", "Where I act"],
          ["all", "All workflows"],
          ...Object.entries(WF).map(([id, w]) => [id, w.short]),
        ].map(([id, label]) => (
          <button
            key={id}
            className={"chip" + (filter === id ? " active" : "")}
            onClick={() => setFilter(id)}
          >
            {label}
          </button>
        ))}
      </div>
      {Object.entries(WF)
        .filter(
          ([id, w]) =>
            filter === "all" ||
            filter === id ||
            (filter === "mine" && w.steps.some((s) => me(s[0]))),
        )
        .map(([id, w]) => {
          const instances = store.recs
            .filter((r) => r.wf === id && isOpen(r))
            .map((r) => [r.id, r.vessel, r.title, r.idx, "", roleAt(r)]);
          return (
            <div key={id} className="card wf-card" style={{ marginBottom: 14 }}>
              <div className="ch">
                <div>
                  <h3>
                    <i
                      className={"fa-solid " + w.icon}
                      style={{ color: "var(--brand)", marginRight: 6 }}
                    />
                    {w.name} <span className="muted">· {id}</span>
                  </h3>
                  <div className="muted" style={{ fontSize: 11, marginTop: 3 }}>
                    Trigger: {w.trigger}
                  </div>
                </div>
                {w.form && FORMS[w.form] && (
                  <button
                    className="tbtn pri"
                    onClick={() => actions.openForm(w.form)}
                  >
                    Start
                  </button>
                )}
              </div>
              <div className="wf-flow">
                {w.steps.map((s, i) => (
                  <React.Fragment key={i}>
                    {i > 0 && (
                      <div className="wf-arr">
                        <i className="fa-solid fa-chevron-right" />
                      </div>
                    )}
                    <div className={"wf-step" + (me(s[0]) ? " you" : "")}>
                      <div className="wn">{i + 1}</div>
                      <div className="wr">
                        {RL[s[0]] || s[0]}{" "}
                        {me(s[0]) && <span className="youtag">YOU</span>}
                      </div>
                      <div className="wa">{s[1]}</div>
                      <div className="ws">
                        <i className="fa-regular fa-clock" /> {s[2]}
                      </div>
                    </div>
                  </React.Fragment>
                ))}
              </div>
              {w.note && (
                <div className="al al-w" style={{ margin: "12px 0 0" }}>
                  <i className="fa-solid fa-code-branch" />
                  <div>{w.note}</div>
                </div>
              )}
              <h4 className="subh">Live records in this workflow</h4>
              <Table
                head={[
                  "Ref",
                  "Vessel",
                  "Subject",
                  "Current Step",
                  "Waiting On",
                  "SLA",
                  "Progress",
                ]}
                empty="No open records"
                rows={instances.map((x) => {
                  const s = w.steps[x[3]],
                    owner = x[5] || s[0],
                    late = x[4]?.startsWith("-");
                  return [
                    <strong>{x[0]}</strong>,
                    x[1],
                    x[2],
                    <Badge color={owner === ROLE ? "brand" : "blue"}>
                      Step {x[3] + 1} · {s[1].split(/[—(,;]/)[0].trim()}
                    </Badge>,
                    <>
                      {RL[owner]}{" "}
                      {owner === ROLE && <Badge color="brand">You</Badge>}
                    </>,
                    x[4] ? (
                      <Badge color={late ? "red" : "green"}>
                        {late ? x[4].slice(1) + " overdue" : x[4] + " left"}
                      </Badge>
                    ) : (
                      "—"
                    ),
                    <div className="pb" style={{ width: 110 }}>
                      <div
                        className={"pf " + (late ? "r" : "g")}
                        style={{
                          width:
                            Math.round((x[3] / (w.steps.length - 1)) * 100) +
                            "%",
                        }}
                      />
                    </div>,
                  ];
                })}
              />
            </div>
          );
        })}
    </>
  );
}
export function EscalationMatrix({ actions }) {
  const store = useStore();
  const [tab, setTab] = useState("events");
  const [pendingSort, setPendingSort] = useState({
    key: "id",
    direction: "ascending",
  });
  const pending = store.recs.filter(isOpen);
  const pendingSorted = [...pending].sort((a, b) => {
    const valueFor = (record, key) => {
      if (key === "workflow") return WF[record.wf]?.short || record.wf;
      if (key === "step") return stepAt(record)[1];
      if (key === "owner") return RL[roleAt(record)] || "";
      return String(record[key] || "");
    };
    const order = valueFor(a, pendingSort.key).localeCompare(
      valueFor(b, pendingSort.key),
      undefined,
      { numeric: true, sensitivity: "base" },
    );
    return pendingSort.direction === "ascending" ? order : -order;
  });
  const sortPendingBy = (key) =>
    setPendingSort((current) => ({
      key,
      direction:
        current.key === key && current.direction === "ascending"
          ? "descending"
          : "ascending",
    }));
  const tabs = [
    ["events", "Event Escalation Matrix"],
    ["pending", `Pending (${pending.length})`],
    ["sla", "SLA Auto-Escalation"],
    ["severity", "Severity Classification"],
    ["authority", "Approval Authority"],
    ["terms", "Status & Terminology"],
  ];
  const hi = (s) =>
    String(s)
      .split(RL[ROLE])
      .map((t, i) => (
        <React.Fragment key={i}>
          {i > 0 && <span className="hl">{RL[ROLE]}</span>}
          {t}
        </React.Fragment>
      ));
  const sla = [];
  for (const w of Object.values(WF))
    w.steps.forEach((s, i) => {
      const up = SUP[s[0]];
      if (!/\d/.test(s[2]) || s[0] === "SYS" || !up) return;
      sla.push([
        w.short,
        `${i + 1}. ${s[1]}`,
        RL[s[0]],
        s[2],
        "At 75% of SLA → " + RL[s[0]],
        <Badge color="gold">→ {RL[up]}</Badge>,
        SUP[up] ? "+50% more → " + RL[SUP[up]] : "—",
      ]);
    });
  return (
    <>
      <div className="tabs">
        {tabs.map(([id, label]) => (
          <button
            key={id}
            className={"tb" + (tab === id ? " active" : "")}
            onClick={() => setTab(id)}
          >
            {label}
          </button>
        ))}
      </div>
      {tab === "events" && (
        <>
          <InfoDisclosure>
            Who must be told, by when, and who it goes to next if nobody acts.
            Rows mentioning <span className="hl">{RL[ROLE]}</span> involve you.
          </InfoDisclosure>
          <Table
            className="escmatrix-reference-table escmatrix-event-table"
            head={[
              "Event",
              "Severity",
              "Immediate Notification",
              "Escalation Level 1",
              "Escalation Level 2",
              "Final / External",
            ]}
            rows={ESC.events.map((r) => [
              <strong>{r[0]}</strong>,
              <Badge
                color={
                  /4|5/.test(r[1])
                    ? "red"
                    : r[1].includes("3")
                      ? "gold"
                      : "blue"
                }
              >
                {r[1]}
              </Badge>,
              ...r.slice(2).map(hi),
            ])}
          />
        </>
      )}
      {tab === "sla" && (
        <>
          <InfoDisclosure>
            DexCentral sends a reminder at 75% of each step’s SLA and
            auto-escalates to the next level up when the SLA is breached.
          </InfoDisclosure>
          <Table
            className="escmatrix-reference-table"
            head={[
              "Workflow",
              "Step",
              "Owner",
              "SLA",
              "Reminder",
              "On Breach",
              "Still Not Actioned",
            ]}
            rows={sla}
          />
        </>
      )}
      {tab === "pending" && (
        <div className="tw escmatrix-pending-table">
          <table>
            <thead>
              <tr>
                {[
                  ["id", "Reference / ID"],
                  ["vessel", "Vessel / Company"],
                  ["workflow", "Workflow"],
                  ["title", "Subject / Summary"],
                  ["created", "Submitted"],
                  ["step", "Current Step"],
                  ["owner", "Waiting On"],
                  ["status", "Status"],
                ].map(([key, label]) => (
                  <th
                    key={key}
                    aria-sort={
                      pendingSort.key === key ? pendingSort.direction : "none"
                    }
                  >
                    <button
                      type="button"
                      className="matrix-sort"
                      onClick={() => sortPendingBy(key)}
                    >
                      {label}
                      <i
                        className={
                          "fa-solid " +
                          (pendingSort.key === key
                            ? pendingSort.direction === "ascending"
                              ? "fa-sort-up"
                              : "fa-sort-down"
                            : "fa-sort")
                        }
                        aria-hidden="true"
                      />
                    </button>
                  </th>
                ))}
                <th>{"Actions"}</th>
              </tr>
            </thead>
            <tbody>
              {pendingSorted.length ? (
                pendingSorted.map((record) => (
                  <tr key={record.id}>
                    <td>
                      <strong>{record.id}</strong>
                    </td>
                    <td>{record.vessel}</td>
                    <td>{WF[record.wf]?.short || record.wf}</td>
                    <td>{record.title}</td>
                    <td>{record.created}</td>
                    <td>{stepAt(record)[1]}</td>
                    <td>{RL[roleAt(record)] || "—"}</td>
                    <td>
                      <Badge
                        color={record.status === "Returned" ? "gold" : "blue"}
                      >
                        {record.status}
                      </Badge>
                    </td>
                    <td>
                      <button
                        type="button"
                        className="tbtn sm matrix-view-button"
                        onClick={() => actions.showTrail(record.id)}
                      >
                        <i className="fa-solid fa-eye" aria-hidden="true" />
                        {" View"}
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={9} className="muted matrix-empty">
                    {"No pending records"}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
      {tab === "severity" && (
        <Table
          className="escmatrix-reference-table"
          head={[
            "Severity",
            "People",
            "Environment",
            "Asset / Cost",
            "Reputation / Regulatory",
            "Notify Within",
          ]}
          rows={ESC.severity.map((r) => [
            <Badge color={r[6]}>{r[0]}</Badge>,
            ...r.slice(1, 6),
          ])}
        />
      )}
      {tab === "authority" && (
        <Table
          className="escmatrix-reference-table"
          head={[
            "Decision",
            "L1 Safety Assistant",
            "L2 Fleet Safety Officer",
            "L3 Safety Superintendent",
            "L4 Safety Manager",
            "L5 DPA",
            "L6 MD",
          ]}
          rows={ESC.authority.map((r) => [
            <strong>{r[0]}</strong>,
            ...r
              .slice(1)
              .map((c, i) => (
                <span className={MYLEVEL === i + 1 ? "hl" : ""}>{c}</span>
              )),
          ])}
        />
      )}
      {tab === "terms" && <Terminology />}
    </>
  );
}
export function StaticRow({ rowKey, store, children }) {
  const cells = React.Children.toArray(children).filter(React.isValidElement),
    decision = store.ui.decisions[rowKey];
  if (decision && cells.length)
    cells[cells.length - 1] = (
      <td key="decision">
        <Badge color={decision[1]}>{decision[0]}</Badge>
      </td>
    );
  return (
    <tr className={decision ? "newrow" : undefined} data-row-key={rowKey}>
      {cells}
    </tr>
  );
}
export function TableBody({
  tableId,
  store,
  actions,
  cols = 1,
  empty = "No records yet",
  children,
  pageSize = 8,
}) {
  const added = (store.ui.rows[tableId] || []).map((row, i) => (
    <tr
      key={row.id + ":" + i}
      className="newrow"
      data-row-key={tableId + ":added:" + row.id}
    >
      {row.cells.map((html, j) => (
        <td key={j}>
          <RichText html={html} actions={actions} />
        </td>
      ))}
    </tr>
  ));
  const all = [...React.Children.toArray(children), ...added];
  const { slice, start, ...pag } = usePagination(all, pageSize);
  return (
    <>
      <tbody>
        {all.length ? (
          slice
        ) : (
          <tr>
            <td
              colSpan={cols}
              className="muted"
              style={{ textAlign: "center", padding: 18 }}
            >
              {empty}
            </td>
          </tr>
        )}
      </tbody>
      <tfoot>
        <tr>
          <td colSpan={cols}>
            <PaginationBar start={start} {...pag} />
          </td>
        </tr>
      </tfoot>
    </>
  );
}

function Terminology() {
  return (
    <>
      <InfoDisclosure>
        These words mean the same thing on every DexCentral portal.{" "}
        <strong>Close Out</strong> is done by the person who did the work;{" "}
        <strong>Close</strong> is done by the owner or assigner after
        verification. Nothing is Closed without verification.
      </InfoDisclosure>
      <div className="row">
        {[
          ["status", "Record statuses"],
          ["task", "Task statuses"],
        ].map(([k, label]) => (
          <div className="c2 card" key={k}>
            <div className="ch">
              <h3>{label}</h3>
            </div>
            <Table
              head={["Status", "Meaning"]}
              rows={TERMS[k].map((r) => [
                <Badge color={r[1]}>{r[0]}</Badge>,
                r[2],
              ])}
            />
          </div>
        ))}
      </div>
      <div className="card">
        <div className="ch">
          <h3>Actions (button names)</h3>
        </div>
        <Table
          head={["Action", "Meaning"]}
          rows={TERMS.actions.map((r) => [<strong>{r[0]}</strong>, r[1]])}
        />
      </div>
    </>
  );
}
