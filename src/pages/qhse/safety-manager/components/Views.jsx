import React, { useId, useState } from "react";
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
  getStore,
  useSafetyManagerStore,
  roleAt,
  stepAt,
  isOpen,
  resolveRole,
  short,
  taskStatus,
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
  useSafetyManagerStore((s) => s.revision);
  return getStore();
}
export function Table({
  head,
  rows,
  empty = "None",
  emptyPadding = 18,
  className = "",
  rowClassName,
  cellClassName,
  pageSize = 8,
  paginated = true,
}) {
  const list = Array.isArray(rows) ? rows : [];
  const { slice, start, ...pag } = usePagination(list, pageSize);
  return (
    <div className={"tw" + (className ? " " + className : "")}>
      <table>
        {head.length > 0 && <thead>
          <tr>
            {head.map((h, i) => (
              <th key={i}>{h}</th>
            ))}
          </tr>
        </thead>}
        <tbody>
          {list.length ? (
            (paginated ? slice : list).map((r, i) => {
              const originalIndex = paginated ? start - 1 + i : i;
              return (
                <tr
                  key={originalIndex}
                  className={rowClassName ? rowClassName(originalIndex) : undefined}
                >
                  {r.map((c, j) => (
                    <td key={j} className={cellClassName?.(j)}>{c}</td>
                  ))}
                </tr>
              );
            })
          ) : (
            <tr>
              <td
                colSpan={head.length || 1}
                className="muted"
                style={{ textAlign: "center", padding: emptyPadding }}
              >
                {empty}
              </td>
            </tr>
          )}
        </tbody>
      </table>
      {paginated && <PaginationBar start={start} {...pag} />}
    </div>
  );
}
const Ref = ({ r, actions }) => (
  <a className="lnk" onClick={() => actions.showTrail(r.id)}>
    {r.id}
  </a>
);
const Last = ({ r }) => {
  const h = r.hist.filter((x) => x[0] === ROLE).at(-1);
  if (!h) return "—";
  return (
    <>
      {inboxShort(h[1], 52)}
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
function InboxSearch({ label, query, onChange }) {
  return (
    <div className="sb2 inbox-card-search">
      <i className="fa-solid fa-search" aria-hidden="true" />
      <input aria-label={label} placeholder="Search ref, record, vessel…" value={query}
        onChange={(event) => onChange(event.target.value)} />
    </div>
  );
}

function inboxShort(text, limit) {
  return text.length > limit ? text.slice(0, limit - 1) + "…" : text;
}

function InboxStep({ record, showOwner = false }) {
  if (!isOpen(record)) {
    return <Badge color={record.status === "Closed" ? "green" : "red"}>{record.status}</Badge>;
  }
  const returned = record.status === "Returned";
  return (
    <>
      {returned && <Badge color="gold">Returned</Badge>}{" "}
      {(!returned || showOwner) && (
        <Badge color="blue">Step {record.idx + 1}/{WF[record.wf].steps.length}</Badge>
      )}
      {showOwner && (
        <div className="muted inbox-submitter">
          {inboxShort(stepAt(record)[1].split(" — ")[0], 34)} · {RL[roleAt(record)] || roleAt(record)}
        </div>
      )}
    </>
  );
}

export function Inbox({ actions }) {
  const store = useStore();
  const [submittedQuery, setSubmittedQuery] = useState("");
  const [completedQuery, setCompletedQuery] = useState("");
  const participated = (record) => record.by === ROLE || record.hist.some(([actor]) => actor === ROLE);
  const open = store.recs.filter(isOpen);
  const closed = store.recs.filter((record) => !isOpen(record));
  const mine = open.filter((record) => roleAt(record) === ROLE);
  const otherPortals = open.filter((record) => roleAt(record) !== ROLE && PORTALS.includes(roleAt(record)));
  const noPortal = open.filter((record) => !PORTALS.includes(roleAt(record)));
  const submitted = open.filter((record) => roleAt(record) !== ROLE && participated(record));
  const completed = closed.filter(participated);
  const matches = (record, query) => [
    record.id, record.title, record.vessel, WF[record.wf].short,
    record.status, stepAt(record)[1], RL[roleAt(record)], ...record.hist.filter(([actor]) => actor === ROLE).flat(),
  ].join(" ").toLowerCase().includes(query.toLowerCase().trim());
  const view = (record) => (
    <button type="button" className="tbtn sm" onClick={() => actions.showTrail(record.id)}>
      <i className="fa-solid fa-folder-open" aria-hidden="true" /> View
    </button>
  );
  const ref = (record) => <Ref r={record} actions={actions} />;
  const heading = (icon, title) => (
    <h3><i className={"fa-solid " + icon} aria-hidden="true" /> {title}</h3>
  );

  return (
    <>
      <div className="kpi-row">
        <KPI label="Waiting on me" value={mine.length} detail={RL[ROLE]} color="var(--brand-light)" />
        <KPI label="With other QHSE portals" value={otherPortals.length} detail="Safety & QHSE Division roles" />
        <KPI label="No portal (simulated)" value={noPortal.length} detail="Finance, MD, Technical, external" />
        <KPI label="Closed by flow" value={closed.length} detail="All portals" color="var(--success)" />
      </div>

      <section className="card inbox-main-card">
        <div className="ch">
          {heading("fa-inbox", "Waiting on me")}
          <span className="muted inbox-live-note">Updates live when another portal acts</span>
        </div>
        <Table paginated={false} head={["Ref", "Record", "Vessel", "Workflow", "My step", "From", "SLA", ""]}
          empty="Nothing waiting on you"
          rows={mine.map((record) => {
            const last = record.hist.filter(([actor]) => actor !== "SYS").at(-1) || record.hist[0];
            return [
              <strong>{ref(record)}</strong>, record.title, record.vessel, WF[record.wf].short,
              <><Badge color="brand">{stepAt(record)[1]}</Badge>{" "}
                {record.status === "Returned" && <Badge color="gold">Returned</Badge>}</>,
              last ? <>{RL[last[0]] || last[0]}<div className="muted inbox-submitter">{last[2]}</div></> : "—",
              <Badge color="gray">{stepAt(record)[2]}</Badge>,
              <button type="button" className="tbtn pri sm" onClick={(event) => actions.openRec(record.id, event.currentTarget)}>Act</button>,
            ];
          })} />
      </section>

      <section className="card inbox-main-card">
        <div className="ch">
          {heading("fa-paper-plane", "Submitted / acted on by me — in progress (" + submitted.length + ")")}
          <InboxSearch label="Search submitted records" query={submittedQuery} onChange={setSubmittedQuery} />
        </div>
        <Table paginated={false} head={["Ref", "Record", "Vessel", "Workflow", "My last action", "Now", "Action"]}
          empty={submittedQuery ? "No matching records" : "Nothing submitted by you is in progress"}
          rows={submitted.filter((record) => matches(record, submittedQuery)).map((record) => [
            <strong>{ref(record)}</strong>, inboxShort(record.title, 46), record.vessel, WF[record.wf].short,
            <Last r={record} />, <InboxStep record={record} showOwner />, view(record),
          ])} />
      </section>

      <div className="row">
        <section className="c2 card">
          <div className="ch"><h3>With other QHSE portals</h3></div>
          <Table paginated={false} head={["Ref", "Record", "Now with", "Status", "Action"]}
            rows={otherPortals.map((record) => [
              ref(record), inboxShort(record.title, 34),
              <Badge color="purple">{RL[roleAt(record)] || roleAt(record)}</Badge>,
              <InboxStep record={record} />, view(record),
            ])} />
        </section>
        <section className="c2 card">
          <div className="ch">
            <h3>With roles that have no portal</h3>
            <Badge color="gray">Demo: simulate their response</Badge>
          </div>
          <Table paginated={false} head={["Ref", "Record", "Waiting on", "Action"]}
            rows={noPortal.map((record) => [
              ref(record), inboxShort(record.title, 30),
              <><Badge color="gray">{RL[roleAt(record)] || roleAt(record)}</Badge>
                <div className="muted inbox-submitter">{stepAt(record)[1]}</div></>,
              <div className="inbox-simulate-actions">
                <button type="button" className="tbtn sm" onClick={() => actions.simulate(record.id)}>
                  <i className="fa-solid fa-forward" aria-hidden="true" /> Simulate
                </button>{" "}{view(record)}
              </div>,
            ])} />
        </section>
      </div>

      <section className="card">
        <div className="ch">
          {heading("fa-box-archive", "Completed — I took part (" + completed.length + ")")}
          <div className="ca">
            <InboxSearch label="Search completed records" query={completedQuery} onChange={setCompletedQuery} />
            <button type="button" className="tbtn sm" onClick={() => {
              setSubmittedQuery("");
              setCompletedQuery("");
              actions.resetDemo();
            }}>
              <i className="fa-solid fa-rotate" aria-hidden="true" /> Reset demo data
            </button>
          </div>
        </div>
        <Table paginated={false} head={["Ref", "Record", "Vessel", "Workflow", "Outcome", "My last action", "Action"]}
          empty={completedQuery ? "No matching records" : "None yet"}
          rows={completed.filter((record) => matches(record, completedQuery)).map((record) => [
            ref(record), record.title, record.vessel, WF[record.wf].short,
            <InboxStep record={record} />, <Last r={record} />, view(record),
          ])} />
      </section>
    </>
  );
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
  const due = (value) => {
    if (!value) return "—";
    const date = new Date(value);
    return Number.isNaN(date.getTime())
      ? value
      : date.toLocaleDateString("en-GB", { day: "2-digit", month: "short" });
  };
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
          <h3><i className="fa-solid fa-inbox" aria-hidden="true" /> Tasks assigned to me</h3>
        </div>
        <Table
          paginated={false}
          emptyPadding={16}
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
            <strong><Ref r={r} actions={actions} /></strong>,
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
          <h3><i className="fa-solid fa-user-plus" aria-hidden="true" /> Tasks I assigned</h3>
          <button
            className="tbtn pri sm"
            onClick={() => actions.openForm("m-assign")}
          >
            <i className="fa-solid fa-plus" aria-hidden="true" /> Assign Task
          </button>
        </div>
        <Table
          paginated={false}
          emptyPadding={16}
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
            <strong><Ref r={r} actions={actions} /></strong>,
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
    x === ROLE ||
    (x === "ASSIGNER" && MYTEAM.length > 0) ||
    x === "ASSIGNEE" ||
    x === "REQUESTER" ||
    (x === "SCHED" && ["FSO", "SUPT", "SM"].includes(ROLE));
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
                {FORMS[w.form]?.vesselOnly ? (
                  <span className="b b-gray">
                    <i className="fa-solid fa-ship" aria-hidden="true" /> Started by the vessel
                  </span>
                ) : w.form && FORMS[w.form] && (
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
export function EscalationMatrix() {
  const [tab, setTab] = useState("events");
  const tabs = [
    ["events", "Event Escalation Matrix"],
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
  const slaHighlights = [];
  for (const w of Object.values(WF))
    w.steps.forEach((s, i) => {
      const up = SUP[s[0]];
      if (!/\d/.test(s[2]) || s[0] === "SYS" || !up) return;
      slaHighlights.push(s[0] === ROLE || up === ROLE);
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
          <MatrixNotice icon="fa-circle-info">Who must be told, by when, and who it goes to next if nobody acts.
            Rows mentioning <span className="hl">{RL[ROLE]}</span> involve you.
          </MatrixNotice>
          <Table
            paginated={false}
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
          <MatrixNotice icon="fa-robot">DexCentral sends a reminder at 75% of each step’s SLA and
            auto-escalates to the next level up when the SLA is breached. Highlighted rows are steps you own or receive.
          </MatrixNotice>
          <Table
            paginated={false}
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
            rowClassName={(index) => slaHighlights[index] ? "mine" : undefined}
          />
        </>
      )}
      {tab === "severity" && (
        <Table
          paginated={false}
          head={[
            "Severity",
            "People",
            "Environment",
            "Asset / Cost",
            "Reputation / Regulatory",
            "Report Within",
          ]}
          rows={ESC.severity.map((r) => [
            <Badge color={r[6]}>{r[0]}</Badge>,
            ...r.slice(1, 6),
          ])}
        />
      )}
      {tab === "authority" && (
        <Table
          paginated={false}
          head={[
            "Decision",
            "L1 Safety Asst.",
            "L2 Fleet Safety Off.",
            "L3 Supt. / Coordinators",
            "L4 Safety / QHSE Mgr",
            "L5 DPA",
            "L6 MD",
          ]}
          cellClassName={(index) => index === MYLEVEL ? "mycol" : undefined}
          rows={ESC.authority.map((r) => [
            <strong>{r[0]}</strong>,
            ...r
              .slice(1)
              .map((c) => c === "—" ? <span className="muted">—</span> : c),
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
  paginated = true,
  renderAddedCell,
  prependAdded = false,
}) {
  const added = (store.ui.rows[tableId] || []).map((row, i) => (
    <tr
      key={row.id + ":" + i}
      className="newrow"
      data-row-key={tableId + ":added:" + row.id}
    >
      {row.cells.map((html, j) => (
        <td key={j}>
          {renderAddedCell?.(row, j) ?? <RichText html={html} actions={actions} />}
        </td>
      ))}
    </tr>
  ));
  const staticRows = React.Children.toArray(children);
  const all = prependAdded ? [...added, ...staticRows] : [...staticRows, ...added];
  const { slice, start, ...pag } = usePagination(all, pageSize);
  return (
    <>
      <tbody>
        {all.length ? (
          paginated ? slice : all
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
      {paginated && <tfoot>
        <tr>
          <td colSpan={cols}>
            <PaginationBar start={start} {...pag} />
          </td>
        </tr>
      </tfoot>}
    </>
  );
}

function MatrixNotice({ icon, children }) {
  return (
    <div className="al al-i">
      <i className={"fa-solid " + icon} aria-hidden="true" />
      <div>{children}</div>
    </div>
  );
}

function Terminology() {
  const statusRows = (key) => TERMS[key].map(([label, color, meaning]) => [
    <Badge color={color}>{label}</Badge>,
    meaning,
  ]);
  return (
    <>
      <MatrixNotice icon="fa-book">
        These words mean the same thing on every DexCentral portal.{" "}
        <strong>Close Out</strong> is done by the person who did the work;{" "}
        <strong>Close</strong> is done by the owner or assigner after
        verification. Nothing is Closed without verification.
      </MatrixNotice>
      <div className="row">
        {[["status", "Record statuses"], ["task", "Task statuses"]].map(([key, title]) => (
          <div className={"c2 card matrix-terms-" + key} key={key}>
            <div className="ch"><h3>{title}</h3></div>
            <Table head={[]} paginated={false} rows={statusRows(key)} />
          </div>
        ))}
      </div>
      <div className="card matrix-terms-esc">
        <div className="ch"><h3>Escalation statuses</h3></div>
        <Table head={[]} paginated={false} rows={statusRows("esc")} />
      </div>
      <div className="card matrix-terms-actions">
        <div className="ch"><h3>Actions (button names)</h3></div>
        <Table head={[]} paginated={false}
          rows={TERMS.actions.map(([label, meaning]) => [<strong>{label}</strong>, meaning])} />
      </div>
    </>
  );
}
