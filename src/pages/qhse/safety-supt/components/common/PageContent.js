import { useState } from "react";
import EmptyTable from "./EmptyTable";
import KpiRow from "./KpiRow";
import { sanitizeSearchQuery } from "../../../shared/utils/search";

export { EmptyTable };

function iconForPanel(title = "") {
  const text = title.toLowerCase();
  if (text.includes("waiting")) return "fa-inbox";
  if (text.includes("submitted") || text.includes("acted")) return "fa-paper-plane";
  if (text.includes("portal")) return "fa-building";
  if (text.includes("completed")) return "fa-circle-check";
  if (text.includes("task")) return "fa-list-check";
  if (text.includes("workflow")) return "fa-diagram-project";
  if (text.includes("matrix")) return "fa-table-cells";
  return "fa-table-list";
}

function Panel({ title, columns, id }) {
  return (
    <section className="card mb-3">
      <div className="ch">
        <h3><i className={`fa-solid ${iconForPanel(title)} section-heading-icon`} aria-hidden="true" />{title}</h3>
      </div>
      <EmptyTable id={id} columns={columns} />
    </section>
  );
}

export function TableSwitcher({ items, label, searchable = false }) {
  const [active, setActive] = useState(0);
  const [query, setQuery] = useState("");
  const current = items[active];
  const panelId = `${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-panel`;
  return (
    <>
      <div className={searchable ? "flex flex-wrap items-center gap-2 mb-3" : undefined}>
      <div className={`table-switcher${searchable ? " inbox-table-switch order-last flex-none !mb-0 !gap-1 !p-1 max-[760px]:w-full" : ""}`} role="tablist" aria-label={label}>
        {items.map((item, index) => <button type="button" role="tab" aria-selected={index === active} aria-controls={panelId} className={`table-switch-tab${index === active ? " active" : ""}`} key={item.id} onClick={() => setActive(index)}>{item.title}</button>)}
      </div>
      {searchable && <div className="order-first flex min-w-[280px] flex-1 items-center gap-2"><label className="visually-hidden" htmlFor="live-inbox-search">Search live inbox</label><i className="fa-solid fa-magnifying-glass -mr-8 z-10 pointer-events-none text-[var(--text2)]" aria-hidden="true" /><input id="live-inbox-search" type="search" maxLength={120} autoComplete="off" className="fc w-full pl-8" value={query} onChange={(event) => setQuery(sanitizeSearchQuery(event.target.value))} placeholder="Search reference, vessel, subject…" /><button type="button" className="tbtn shrink-0 !px-2 !py-1.5 !text-[11px]" onClick={() => setQuery("")} disabled={!query}>Clear</button></div>}
      </div>
      <div id={panelId} role="tabpanel" aria-label={current.title}>
        {searchable ? <section className="card mb-3"><div className="ch"><h3><i className={`fa-solid ${iconForPanel(current.title)} section-heading-icon`} aria-hidden="true" />{current.title}</h3></div><EmptyTable id={current.id} columns={current.columns} searchQuery={query} /></section> : <Panel id={current.id} title={current.title} columns={current.columns} />}
      </div>
    </>
  );
}

export function InboxContent() {
  const items = [
    { id:"tbl-inbox-me", title:"Waiting on me", columns:["Ref","Record","Vessel","Workflow","My step","From","SLA","Action"] },
    { id:"tbl-inbox-progress", title:"Submitted / acted on by me", columns:["Ref","Record","Vessel","Workflow","My last action","Now","Action"] },
    { id:"tbl-inbox-external", title:"With other QHSE portals", columns:["Ref","Record","Now with","Status","Action"] },
    { id:"tbl-inbox-no-portal", title:"Waiting on roles without a portal", columns:["Ref","Record","Waiting on","Action"] },
    { id:"tbl-inbox-completed", title:"Completed — I took part", columns:["Ref","Record","Vessel","Workflow","Outcome","My last action","Action"] },
  ];
  return <><KpiRow items={[{label:"Waiting on me"},{label:"With other QHSE portals"},{label:"No portal (simulated)"},{label:"Closed by flow"}]} /><TableSwitcher items={items} label="Inbox tables" searchable /></>;
}

