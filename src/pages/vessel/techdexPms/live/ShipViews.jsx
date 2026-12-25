/**
 * The pages about the ship itself: dry dock, stores, purchasing, defects, certificates and particulars.
 *
 * The layout is that of ../components/views. What is a form elsewhere (stock counts, requisitions,
 * certificates, permits) is read from those forms, so nothing is written down twice.
 * A figure nobody filled in shows as "—", never as a guess.
 */
import React, { useEffect, useState } from 'react';
import { openForm, onFormSent } from '../../../../features/forms/formDialogs';
import { loadInForce, localToday } from '../../../../features/forms/postedLists';
import { listFormRecords, listShipCertificates } from '../../../../services/v2/formsApi';
import { changeShip, getShip, listDockItems, listJobs, listPurchases, savePurchase, scopeDockItem, sequenceDockLanes } from '../../../../services/v2/maintenanceApi';
import { surveyText } from '../../../../features/forms/shipLists';
import { KpiCard, SectionTitle } from '../components/shared';
import { cap } from '../utils/dateUtils';
import { certStatusClass } from '../utils/jobUtils';
import { useLivePms, useLoaded, useSend } from './livePms';
import { addDays, certificateGroup, CRITICALITY, dayText, departmentName, DEPARTMENTS, money, numberOrNull, sum, today, withConflicts } from './liveRules';
import { FormWindow, Info, Problem, useAnswers } from './parts';

/** Counts up when a form was sent, so what is read from forms loads again. */
export function useSent() {
  const [sent, setSent] = useState(0);
  useEffect(() => onFormSent(() => setSent((n) => n + 1)), []);
  return sent;
}

/** The newest accepted list of each kind for this ship. */
export function useInForce(keys) {
  const { vessel } = useLivePms();
  return useLoaded(() => loadInForce(keys).then((lists) => lists.filter((r) => r.vessel?.id === vessel.id)), [keys, vessel.id, useSent()]);
}
export const rowsOf = (lists, ...keys) => (lists || []).filter((r) => keys.includes(r.template.starterKey)).flatMap((r) => r.values.items || []);

function Table({ icon, title, action, columns, children, empty }) {
  return (
    <div className="card">
      <div className="ch" style={{ display: 'flex', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
        <h3><i className={`fa-solid ${icon}`} aria-hidden /> {title}</h3>
        {action}
      </div>
      <div style={{ overflowX: 'auto' }}>
        <table>
          <thead><tr>{columns.map((c) => <th key={c}>{c}</th>)}</tr></thead>
          <tbody>{React.Children.count(children) ? children : <tr><td colSpan={columns.length}>{empty}</td></tr>}</tbody>
        </table>
      </div>
    </div>
  );
}
const Act = ({ onClick, children, ...rest }) => <button type="button" className="act-btn" onClick={onClick} {...rest}>{children}</button>;

/** For useSend: the page stays open, there is no window to close. */
const NOTHING = () => {};

// --- Dry dock --------------------------------------------------------------------
export function DryDock() {
  const { vessel, summary, version, open } = useLivePms();
  const { busy, error: refused, send } = useSend(NOTHING);
  const [sequenced, setSequenced] = useState(null);
  const { data, error } = useLoaded(() => Promise.all([getShip(vessel.id), listDockItems(vessel.id)]).then(([ship, pool]) => ({ ship, items: withConflicts(pool.items) })), [vessel.id, version]);
  if (!data) return error ? <Problem text={error} /> : <p>Loading…</p>;
  const { ship: { dock, currency }, items } = data;
  const conflicts = items.filter((i) => i.conflict).length;
  const lanes = new Set(items.map((i) => i.lane).filter(Boolean)).size;
  const unpriced = items.filter((i) => i.cost === null).length;
  const mayPlan = summary.rights.planDepartments.length > 0;
  const sequence = () => {
    const done = { conflicts, lanes };
    setSequenced(null);
    send(() => sequenceDockLanes(vessel.id).then(() => setSequenced(done)), 'Lanes auto-sequenced');
  };
  return (
    <>
      <SectionTitle icon="fa-anchor" title={`Dry Dock Project ${dock?.project || ''}`}
        sub={dock ? `${dayText(dock.startOn)} → ${dayText(addDays(dock.startOn, dock.days - 1))} · ${dock.days} days` : 'Not planned yet'} />
      {mayPlan ? <p style={{ marginBottom: 12 }}><Act onClick={() => open({ kind: 'dockProject', ship: data.ship })}>{dock ? 'Change project' : 'Fill in the project'}</Act></p> : null}
      <Problem text={refused} />
      <div className="kpi-grid">
        <KpiCard tone="blue" title="DMO (deferred PM)" value={items.filter((i) => i.kind === 'dmo').length} sub="Compile into the DD spec" />
        <KpiCard tone="purple" title="DWO (defect/class/mod)" value={items.filter((i) => i.kind === 'dwo').length} sub="Individually quotable by yards" />
        <KpiCard tone={conflicts ? 'red' : 'green'} title="Schedule conflicts" value={conflicts} sub={conflicts ? 'Overlaps in a resource lane' : 'Lanes clear'} />
        <KpiCard tone="amber" title="Est. total" value={items.length > unpriced ? money(sum(items, 'cost'), currency) : '—'} sub={unpriced ? `${unpriced} without a cost` : 'All scoped items'} />
      </div>
      <Info>DMOs (deferred planned maintenance) and DWOs (defect / class / owner scope) compile into the <b>dry-dock specification</b>. Each DWO is a discrete, quotable work item — any shipyard can price it line-by-line.</Info>
      <Table icon="fa-list-check" title="DMO / DWO pool" columns={['UID', 'Kind', 'Equipment (SFI)', 'Source', 'Lane', 'Est. cost', 'Status', '']} empty="Nothing is deferred to dry dock yet">
        {items.map((i) => (
          <tr key={i.id}>
            <td><span className="uid">{i.ref}</span></td>
            <td><span className={`status st-${i.kind === 'dmo' ? 'scheduled' : 'deferred'}`}>{i.kind.toUpperCase()}</span></td>
            <td><div className="equip">{i.equipment.name}<small>{i.title}</small></div><span className="sfi">SFI {i.equipment.code}</span></td>
            <td style={{ fontSize: 11, color: 'var(--text2)' }}>{i.source}</td>
            <td>{i.lane || '—'}{i.start ? <div className="rhline" style={i.conflict ? { color: 'var(--rd)' } : undefined}>Day {i.start} to {i.start + i.days - 1}</div> : null}</td>
            <td>{money(i.cost, currency)}</td>
            <td><span className="status st-scheduled">{i.status}</span></td>
            <td>{mayPlan ? <Act aria-label={`Scope ${i.ref}`} onClick={() => open({ kind: 'dockItem', item: i, currency })}>Scope</Act> : null}</td>
          </tr>
        ))}
      </Table>
      <div className="gantt-toolbar">
        <div className="gantt-legend">
          {[['DMO', 'var(--bl)'], ['DWO', 'var(--pu)']].map(([label, background]) => <span key={label}><span className="sw" style={{ background }} /> {label}</span>)}
        </div>
        {mayPlan ? <button type="button" className="btn-pri" disabled={busy || !lanes} onClick={sequence}><i className="fa-solid fa-wand-magic-sparkles" aria-hidden /> Auto-sequence lanes</button> : null}
      </div>
      <div className={`conflict-note${conflicts ? '' : ' ok'}`} role="status">
        <i className={`fa-solid fa-${conflicts ? 'triangle-exclamation' : 'circle-check'}`} aria-hidden />
        <div>
          {conflicts ? `${conflicts} jobs overlap within a resource lane. Use Auto-sequence to clear conflicts.`
            : sequenced?.conflicts ? `${sequenced.conflicts} overlapping jobs re-arranged across ${sequenced.lanes} resource ${sequenced.lanes === 1 ? 'lane' : 'lanes'}.`
              : 'No conflicts — every job in each resource lane is clear.'}
        </div>
      </div>
    </>
  );
}

export function DockProjectWindow({ ship }) {
  const { vessel } = useLivePms();
  const { busy, error, send } = useSend();
  const form = useAnswers({ project: ship.dock?.project || '', startOn: ship.dock?.startOn || '', days: String(ship.dock?.days ?? ''), currency: ship.currency });
  const { v } = form;
  return (
    <FormWindow icon="fa-anchor" title="Dry Dock Project" action="Save" busy={busy} error={error} ready={Boolean(v.project.trim().length > 1 && v.startOn && v.days)}
      onSubmit={() => send(() => changeShip(vessel.id, { dock: { ...v, days: numberOrNull(v.days), currency: v.currency.trim().toUpperCase() } }), 'Dry dock project saved')}>
      {form.text('project', 'Project', { need: true, placeholder: 'Such as DD-2028' })}
      {form.date('startOn', 'Starts on', { need: true })}
      {form.number('days', 'Days', { need: true, min: 1, step: 1 })}
      {form.text('currency', 'Currency', { need: true, maxLength: 3, hint: 'Also for requisitions' })}
    </FormWindow>
  );
}

export function DockItemWindow({ item, currency }) {
  const { busy, error, send } = useSend();
  const form = useAnswers({ lane: item.lane || '', start: String(item.start ?? ''), days: String(item.days ?? ''), cost: String(item.cost ?? ''), status: item.status });
  const { v } = form;
  return (
    <FormWindow icon="fa-anchor" title={`Scope ${item.ref}`} action="Save" busy={busy} error={error} ready={Boolean(v.lane.trim().length > 1 && v.start && v.days)}
      onSubmit={() => send(() => scopeDockItem(item.id, { lane: v.lane, start: numberOrNull(v.start), days: numberOrNull(v.days), cost: numberOrNull(v.cost), status: v.status }), 'Saved')}>
      <div className="fg full"><b>{item.title}</b>{item.equipment.code} {item.equipment.name}</div>
      {form.text('lane', 'Lane', { need: true, placeholder: 'Such as Dock floor' })}
      {form.choice('status', 'Status', ['Scoped', 'Quoted', 'Approved'].map((s) => [s, s]))}
      {form.number('start', 'Starts on day', { need: true, min: 1, step: 1 })}
      {form.number('days', 'Days', { need: true, min: 1, step: 1 })}
      {form.number('cost', `Est. cost (${currency})`)}
    </FormWindow>
  );
}

// --- Stores ------------------------------------------------------------------------
const stockState = ({ onBoard, minimum }) => (onBoard <= 0 ? ['st-overdue', 'Out', 'var(--rd)'] : onBoard < (minimum ?? 0) ? ['st-due', 'Below min', 'var(--am)'] : ['st-done', 'OK', 'var(--gn)']);

export function Stores() {
  const { vessel, version } = useLivePms();
  const counts = useInForce('stock-spares,stock-electrical');
  const orders = useLoaded(() => listPurchases(vessel.id), [vessel.id, version]);
  const spares = rowsOf(counts.data, 'stock-spares', 'stock-electrical');
  const low = spares.filter((s) => s.onBoard < (s.minimum ?? 0)).length;
  const withMinimum = spares.filter((s) => s.minimum > 0).length;
  const known = (value) => (counts.data ? value : '—');
  return (
    <>
      <SectionTitle icon="fa-warehouse" title="Stores & Records" sub="Spares linked to SFI / CDX UID — drive job readiness & close-out requisitions" />
      <Problem text={counts.error || orders.error} />
      <div className="kpi-grid">
        <KpiCard tone="blue" title="Catalogued" value={known(spares.length)} sub="Linked to register" />
        <KpiCard tone={low ? 'red' : 'green'} title="Below minimum" value={known(low)} sub="Trigger requisition" />
        <KpiCard tone="amber" title="On order" value={orders.data ? orders.data.items.filter((r) => r.status === 'ordered').length : '—'} sub="Requisitions with an open PO" />
        <KpiCard tone="teal" title="Critical coverage" value={withMinimum ? `${Math.round(((withMinimum - low) / withMinimum) * 100)}%` : '—'} sub="Min-stock held" />
      </div>
      <Table icon="fa-boxes-stacked" title="Spare parts inventory" columns={['Part', 'Description', 'Equipment (SFI/UID)', 'Stock vs min', 'Location', 'Status']}
        action={<span><Act onClick={() => openForm('stockSpares')}>Count spare parts</Act> <Act onClick={() => openForm('stockElectrical')}>Count electrical spares</Act></span>}
        empty={counts.data ? 'No stock count is accepted yet. Count the spare parts first.' : 'Loading…'}>
        {spares.map((s, i) => {
          const [cls, label, color] = stockState(s);
          return (
            // eslint-disable-next-line react/no-array-index-key
            <tr key={`${s.item} ${s.partNumber} ${s.place} ${i}`}>
              <td><span className="uid">{s.partNumber || '—'}</span></td>
              <td><div className="equip" style={{ fontSize: 12 }}>{s.item}</div></td>
              <td>{s.equipment ? <span className="sfi">{s.equipment}</span> : '—'}</td>
              <td>
                <span className="stockbar"><i style={{ width: `${Math.min(100, (s.onBoard / Math.max(1, s.minimum || 0)) * 100)}%`, background: color }} /></span>
                <b>{s.onBoard}</b> / {s.minimum ?? '—'} {s.unit}
              </td>
              <td style={{ fontSize: 11, color: 'var(--text2)' }}>{s.place || '—'}</td>
              <td><span className={`status ${cls}`}>{label}</span></td>
            </tr>
          );
        })}
      </Table>
    </>
  );
}

// --- Purchasing ----------------------------------------------------------------------
const ORDER = { delivered: 'st-done', 'in transit': 'st-due', confirmed: 'st-scheduled' };
/** A total of what has an amount. With none filled in it is unknown, not zero. */
const total = (rows, currency) => (rows.length && rows.every((r) => r.amount === null) ? '—' : money(sum(rows, 'amount'), currency));

export function Purchasing() {
  const { vessel, summary, version, open } = useLivePms();
  const { data, error } = useLoaded(() => Promise.all([getShip(vessel.id), listPurchases(vessel.id)]).then(([ship, { items }]) => ({ currency: ship.currency, items })), [vessel.id, version, useSent()]);
  if (!data) return error ? <Problem text={error} /> : <p>Loading…</p>;
  const { currency, items } = data;
  const committed = items.filter((r) => ['ordered', 'delivered'].includes(r.status));
  const pending = items.filter((r) => !committed.includes(r));
  const buyer = summary.rights.technicalAshore;
  return (
    <>
      <SectionTitle icon="fa-cart-shopping" title="Purchasing & Requisitions" sub="Procurement pipeline & PO tracking" />
      <div className="kpi-grid">
        <KpiCard tone="blue" title="Total Requisitions" value={items.length} sub="All REQs raised" />
        <KpiCard tone="green" title="Committed" value={total(committed, currency)} sub="Ordered + delivered" />
        <KpiCard tone="amber" title="Pending" value={total(pending, currency)} sub="Not ordered yet" />
        <KpiCard tone="teal" title="Total Budget" value={total(items, currency)} sub="All requisition value" />
      </div>
      <Table icon="fa-file-lines" title="Requisition List" columns={['REQ #', 'Raised By', 'Date', 'Items Description', 'SFI / Job', 'Amount', 'Status', ...(buyer ? [''] : [])]}
        action={<Act onClick={() => openForm('requisition')}>New requisition</Act>} empty="No requisitions sent yet">
        {items.map((r) => (
          <tr key={r.id}>
            <td><span className="uid">{r.ref}</span></td>
            <td><span className="rank" title={r.name}>{r.raisedBy}</span></td>
            <td>{dayText(r.date?.slice(0, 10))}</td>
            <td>{r.title}</td>
            <td>{r.jobs.length ? r.jobs.map((j) => <div key={j.ref}><span className="sfi">SFI {j.code}</span> <span style={{ fontSize: 10, color: 'var(--text2)' }}>{j.ref}</span></div>) : '—'}</td>
            <td><b>{money(r.amount, currency)}</b></td>
            <td><span className={`status st-${r.status}`}>{cap(r.status)}</span></td>
            {buyer ? <td><Act aria-label={`Amount and order of ${r.ref}`} onClick={() => open({ kind: 'purchase', item: r, currency })}>Amount and PO</Act></td> : null}
          </tr>
        ))}
      </Table>
      <Table icon="fa-truck" title="Purchase Order Tracking" columns={['PO #', 'Vendor', 'Amount', 'ETA', 'Status', 'Linked REQ']} empty="No purchase orders yet. Technical ashore adds them.">
        {items.filter((r) => r.order).map(({ id, ref, amount, order }) => (
          <tr key={id}>
            <td><span className="uid">{order.number}</span></td>
            <td><b>{order.vendor}</b></td>
            <td><b>{money(amount, currency)}</b></td>
            <td>{dayText(order.eta)}</td>
            <td><span className={`status ${ORDER[order.status]}`}>{cap(order.status)}</span></td>
            <td><span className="uid">{ref}</span></td>
          </tr>
        ))}
      </Table>
    </>
  );
}

export function PurchaseWindow({ item, currency }) {
  const { busy, error, send } = useSend();
  const form = useAnswers({ amount: String(item.amount ?? ''), poNumber: item.order?.number || '', vendor: item.order?.vendor || '', eta: item.order?.eta || '', status: item.order?.status || 'confirmed' });
  const { v } = form;
  const ordered = Boolean(v.poNumber.trim());
  const save = () => savePurchase(item.id, {
    amount: numberOrNull(v.amount), poNumber: v.poNumber.trim() || null, vendor: v.vendor.trim() || null, eta: v.eta || null, status: ordered ? v.status : null,
  });
  return (
    <FormWindow icon="fa-truck" title={`Order for ${item.ref}`} action="Save" busy={busy} error={error} ready={!ordered || Boolean(v.vendor.trim())} onSubmit={() => send(save, 'Saved')}>
      <div className="fg full"><b>{item.title}</b></div>
      {form.number('amount', `Amount (${currency})`)}
      {form.text('poNumber', 'PO number', { hint: 'After the requisition is approved' })}
      {form.text('vendor', 'Vendor', { need: ordered })}
      {form.date('eta', 'ETA')}
      {ordered ? form.choice('status', 'Status', Object.keys(ORDER).map((s) => [s, cap(s)])) : null}
    </FormWindow>
  );
}

// --- Defects -----------------------------------------------------------------------
const DEFECTS_SHOWN = 100;
export function Defects() {
  const { vessel, version, open } = useLivePms();
  const [department, setDepartment] = useState('');
  const { data, error } = useLoaded(() => listJobs({ vesselId: vessel.id, state: 'all', corrective: 'true', department: department || undefined, pageSize: DEFECTS_SHOWN }), [vessel.id, department, version]);
  const figures = data ? [['t-total', data.total, 'Total'], ['t-over', data.counts.critical, 'Critical'], ['t-due', data.total - data.counts.closed, 'Open'], ['t-done', data.counts.closed, 'Closed']] : [];
  return (
    <>
      <SectionTitle icon="fa-triangle-exclamation" title="Critical Defects & Non-Conformities" />
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 14 }}>
        {[['', 'All Depts'], ...DEPARTMENTS].map(([id, label]) => (
          <button key={id} type="button" aria-pressed={department === id} className={`chip${department === id ? ' on' : ''}`} onClick={() => setDepartment(id)}>{label}</button>
        ))}
      </div>
      <Problem text={error} />
      <div style={{ display: 'flex', gap: 12, marginBottom: 16 }}>
        {figures.map(([cls, value, label]) => <div key={label} className={`kpi ${cls}`}><div className="v">{value}</div><div className="l">{label}</div></div>)}
      </div>
      {data?.items.length ? (
        <div className="card"><div style={{ overflowX: 'auto' }}>
          <table>
            <thead><tr>{['Defect UID', 'Equipment', 'Severity', 'Dept', 'Raised', 'Status'].map((c) => <th key={c}>{c}</th>)}</tr></thead>
            <tbody>
              {data.items.map((j) => {
                const severity = j.severity || CRITICALITY[j.priority];
                return (
                  <tr key={j.id}>
                    <td><button type="button" className="uid" style={{ cursor: 'pointer' }} onClick={() => open({ kind: 'job', id: j.id })}>{j.defectNo || j.ref}</button></td>
                    <td><div className="equip">{j.equipment.name}</div><small>{j.title}</small></td>
                    <td><span className={`eh-defect-sev sev-${severity}`}>{cap(severity)}</span></td>
                    <td><span className={`dept-tag dt-${j.department}`}>{departmentName(j.department)}</span></td>
                    <td>{dayText(j.createdAt.slice(0, 10))}</td>
                    <td><span className={`status st-${j.state === 'done' ? 'done' : 'due'}`}>{j.state === 'done' ? 'Closed' : 'Open'}</span></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div></div>
      ) : data ? <div className="empty-state"><i className="fa-solid fa-circle-check" aria-hidden /><div>No defects match the current filters</div></div> : null}
      {data?.total > DEFECTS_SHOWN ? <p>The first {DEFECTS_SHOWN} of {data.total}</p> : null}
    </>
  );
}

// --- Certificates --------------------------------------------------------------------
const GROUPS = [['Class', 'fa-building'], ['Statutory', 'fa-gavel'], ['Safety', 'fa-shield-halved'], ['Insurance', 'fa-file-invoice-dollar']];
const NO_EXPIRY = { cls: 'green', badge: 'st-done', label: 'Valid' };

export function Certificates() {
  const { vessel } = useLivePms();
  const { data, error } = useLoaded(() => listShipCertificates({ vesselId: vessel.id }), [vessel.id, useSent()]);
  const now = today();
  const held = (data?.items || []).map((c) => ({ ...c, name: [c.certificate, c.item].filter(Boolean).join(', '), group: certificateGroup(c.certificate), st: c.expiresOn ? certStatusClass(c.expiresOn, now) : NO_EXPIRY }));
  const count = (cls) => (data ? held.filter((c) => c.st.cls === cls).length : '—');
  return (
    <>
      <SectionTitle icon="fa-scroll" title="Certificates & Documents" sub={`${vessel.name} — Vessel certificate register`} />
      <Problem text={error} />
      <div className="kpi-grid">
        <KpiCard tone="green" title="Valid" value={count('green')} sub="Current certificates" />
        <KpiCard tone={count('amber') ? 'amber' : 'green'} title="Expiring ≤30d" value={count('amber')} sub="Requires renewal action" />
        <KpiCard tone={count('red') ? 'red' : 'green'} title="Expired" value={count('red')} sub="Immediate action required" />
        <KpiCard tone="blue" title="Total" value={data ? held.length : '—'} sub="Registered certificates" />
      </div>
      <p style={{ marginBottom: 12 }}><Act onClick={() => openForm('shipCertificate')}>Add or renew a certificate</Act></p>
      {data && !held.length ? <Info>No certificates recorded yet. Add each one with its scan.</Info> : null}
      {GROUPS.map(([group, icon]) => {
        const items = held.filter((c) => c.group === group);
        return items.length ? (
          <Table key={group} icon={icon} title={`${group} Certificates`} columns={['Certificate', 'Issuing Authority', 'Issue Date', 'Expiry Date', 'Survey Window', 'Status']}>
            {items.map((c) => (
              <tr key={c.id}>
                <td><b>{c.name}</b>{c.checked ? null : <div className="rhline">Waiting: {c.waitingOn || 'review'}</div>}</td>
                <td>{c.issuedBy || '—'}</td>
                <td>{dayText(c.issuedOn)}</td>
                <td><span className={`cert-exp-${c.st.cls}`}>{c.expiresOn ? dayText(c.expiresOn) : 'No expiry date'}</span></td>
                <td><span style={{ fontSize: 11, color: 'var(--text2)' }}>{surveyText(c, now)}</span></td>
                <td><span className={`status ${c.st.badge}`}>{c.st.label}</span></td>
              </tr>
            ))}
          </Table>
        ) : null;
      })}
    </>
  );
}

// --- Vessel ----------------------------------------------------------------------------
const PARTICULARS = [
  ['classSociety', 'Classification'], ['callSign', 'Call Sign'], ['mmsi', 'MMSI'], ['yearBuilt', 'Year Built'], ['grossTonnage', 'Gross Tonnage'], ['deadweight', 'Deadweight'], ['loa', 'LOA'], ['beam', 'Beam'],
  ['mouldedDepth', 'Moulded Depth'], ['summerDraft', 'Summer Draft'], ['mainEngine', 'Main Engine'], ['mainEnginePower', 'M/E Power'], ['serviceSpeed', 'Service Speed'],
];
const CLASS = [['classNotation', 'Class Notation'], ['classSurveyor', 'Class surveyor'], ['classSurveyorEmail', 'Email of the surveyor'], ['classSurveyorPhone', 'Phone of the surveyor']];
const RECORDS = 'permit-hot-work,permit-enclosed-space,permit-general,psc-readiness,vetting-readiness,inspection-on-board';
const EMPTY = 'Not filled in';

/** From the newest 200 records: inspections the ship prepares for or had, and approved permits by their end. */
function safetyFigures({ items }) {
  const of = (...keys) => items.filter((r) => keys.includes(r.template.starterKey));
  const permits = of('permit-hot-work', 'permit-enclosed-space', 'permit-general').filter((r) => r.status === 'closed');
  const active = permits.filter((r) => Date.parse(r.values.validUntil) > Date.now()).length;
  return {
    expected: of('psc-readiness', 'vetting-readiness').filter((r) => r.values.expectedOn >= localToday()).length, done: of('inspection-on-board').length, active, ended: permits.length - active,
  };
}

const Figure = ({ icon, title, color, value, what, more }) => (
  <div style={{ border: '1px solid var(--border)', borderRadius: 10, padding: 16 }}>
    <div style={{ fontSize: 13, fontWeight: 700, color, marginBottom: 8 }}><i className={`fa-solid ${icon}`} aria-hidden /> {title}</div>
    <div style={{ fontSize: 24, fontWeight: 800, color }}>{value}</div>
    <div style={{ fontSize: 11, color: 'var(--text2)' }}>{what}</div>
    <div style={{ marginTop: 6, fontSize: 11, color: 'var(--text3)' }}>{more}</div>
  </div>
);

export function Vessel() {
  const { vessel, summary, version, open } = useLivePms();
  const { data: ship, error } = useLoaded(() => getShip(vessel.id), [vessel.id, version]);
  const records = useLoaded(() => listFormRecords({ vesselId: vessel.id, starterKeys: RECORDS, sent: 'true', pageSize: 200 }).then(safetyFigures), [vessel.id, useSent()]);
  if (!ship) return error ? <Problem text={error} /> : <p>Loading…</p>;
  const p = ship.particulars;
  const [classSociety, callSign, mmsi, built, ...rest] = PARTICULARS.map(([key, label]) => [label, p[key]]);
  const fields = [['IMO Number', ship.imo], ['Flag State', ship.flag], classSociety, callSign, mmsi, built, ['Vessel Type', ship.vesselType], ...rest];
  const q = records.data;
  const heading = { fontSize: 16, fontWeight: 700, marginBottom: 14, display: 'flex', alignItems: 'center', gap: 8 };
  return (
    <>
      <SectionTitle icon="fa-ship" title="Vessel Particulars" sub={`${ship.name} — IMO ${ship.imo || EMPTY}`} />
      <div className="vessel-card">
        <h3 style={heading}>
          <i className="fa-solid fa-ship" style={{ color: 'var(--brand)' }} aria-hidden /> {ship.name}
          {summary.rights.planDepartments.length ? <Act onClick={() => open({ kind: 'particulars', ship })}>Change particulars</Act> : null}
        </h3>
        <div className="vessel-grid">
          {fields.map(([label, value]) => <div key={label} className="vessel-item"><div className="vl">{label}</div><div className="vv">{value || EMPTY}</div></div>)}
        </div>
      </div>
      <div className="card">
        <div className="ch"><h3><i className="fa-solid fa-building" style={{ color: 'var(--brand)' }} aria-hidden /> Classification Society Details</h3></div>
        <div style={{ padding: '14px 18px' }}>
          <div className="alertbox ab-info"><i className="fa-solid fa-certificate" aria-hidden /><div><b>Class Notation:</b> {p.classNotation || EMPTY}</div></div>
          <div style={{ fontWeight: 600 }}>{p.classSurveyor || `Surveyor: ${EMPTY.toLowerCase()}`}</div>
          <div style={{ fontSize: 11, color: 'var(--text2)' }}>{[p.classSurveyorEmail, p.classSurveyorPhone].filter(Boolean).join(' · ')}</div>
        </div>
      </div>
      <div className="vessel-card" style={{ marginTop: 20 }}>
        <h3 style={heading}><i className="fa-solid fa-shield-halved" style={{ color: 'var(--tl)' }} aria-hidden /> QHSE — Inspections &amp; Permits</h3>
        <Problem text={records.error} />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          <Figure icon="fa-clipboard-check" title="Inspections & Audits" color="var(--gn)" value={q ? q.expected : '—'} what="upcoming" more={q ? `${q.done} completed inspections on record` : ''} />
          <Figure icon="fa-file-shield" title="Permit to Work" color="var(--am)" value={q ? q.active : '—'} what="active permits" more={q ? `${q.ended} closed permits on record` : ''} />
        </div>
      </div>
    </>
  );
}

export function ParticularsWindow({ ship }) {
  const { busy, error, send } = useSend();
  const all = [...PARTICULARS, ...CLASS];
  const form = useAnswers(Object.fromEntries(all.map(([key]) => [key, ship.particulars[key] || ''])));
  return (
    <FormWindow icon="fa-ship" title="Vessel Particulars" action="Save" busy={busy} error={error} onSubmit={() => send(() => changeShip(ship.id, { particulars: form.v }), 'Particulars saved')}>
      <div className="fg full"><Info>Name, IMO number, flag and type come from the fleet list of the company.</Info></div>
      {all.map(([key, label]) => form.text(key, label))}
    </FormWindow>
  );
}
