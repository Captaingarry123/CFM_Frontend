/**
 * Medical & Hospitality with real records, in the layout of ../components/views/MedicalView.jsx.
 *
 * The lists are the ship's equipment check and medicine count, so the locker is counted once.
 * Receipts and issues of each batch are not recorded yet: those columns stay empty.
 */
import React, { useState } from 'react';
import { openForm } from '../../../../features/forms/formDialogs';
import { today } from './liveRules';
import { Problem } from './parts';
import { rowsOf, useInForce } from './ShipViews';

const TABS = [['equipment', 'Equipment', 'fa-stethoscope'], ['drugs', 'Drug Inventory', 'fa-capsules'], ['consumables', 'Consumables', 'fa-box']];
const IN_ORDER = 'In order';
const Badge = ({ tone, children }) => <span className={`med-badge med-badge-${tone}`}>{children}</span>;
const equipmentState = (e) => (e.validUntil && e.validUntil < today() ? ['out', 'Overdue'] : e.state === IN_ORDER ? ['ok', 'OK'] : [e.state === 'Out of order' ? 'out' : 'low', e.state]);
const stockState = (s) => (s.onBoard <= 0 ? ['out', 'Out'] : s.bestBefore && s.bestBefore < today() ? ['out', 'Expired'] : s.onBoard < (s.minimum ?? 0) ? ['low', 'Low'] : ['ok', 'OK']);

function Stat({ tone, title, value, sub, warn }) {
  return (
    <div className={`med-stat med-stat-${tone}`}>
      <div className="med-stat-label">{title}</div>
      <div className="med-stat-value">{value}</div>
      <div className={`med-stat-sub${warn ? ' warn' : ''}`}>{sub}</div>
    </div>
  );
}

function Panel({ icon, title, actions, columns, rows, empty }) {
  return (
    <section className="med-panel">
      <div className="med-panel-head">
        <h2><i className={`fa-solid ${icon}`} aria-hidden /> {title}</h2>
        <div className="med-actions">{actions.map(([label, form, tone]) => <button key={label} type="button" className={`med-btn med-btn-${tone}`} onClick={() => openForm(form)}>{label}</button>)}</div>
      </div>
      <div className="med-table-wrap">
        <table className="med-table">
          <thead><tr>{columns.map(([label, center]) => <th key={label} className={center ? 'c' : undefined}>{label}</th>)}</tr></thead>
          <tbody>
            {rows.map((cells, i) => (
              // eslint-disable-next-line react/no-array-index-key
              <tr key={i}>{cells.map((cell, n) => <td key={columns[n][0]} className={columns[n][1] ? 'c' : undefined}>{cell ?? '—'}</td>)}</tr>
            ))}
            {rows.length ? null : <tr><td colSpan={columns.length}>{empty}</td></tr>}
          </tbody>
        </table>
      </div>
    </section>
  );
}

const Name = ({ children, note }) => <><div className="med-name">{children}</div>{note ? <div className="med-note">{note}</div> : null}</>;

export default function Medical() {
  const [tab, setTab] = useState('equipment');
  const { data, error } = useInForce('equipment-medical,stock-medicines');
  const equipment = rowsOf(data, 'equipment-medical');
  const stock = rowsOf(data, 'stock-medicines');
  const drugs = stock.filter((s) => s.kind !== 'Consumable');
  const consumables = stock.filter((s) => s.kind === 'Consumable');
  const bad = (rows, state) => rows.filter((r) => state(r)[0] !== 'ok').length;
  const badge = ([tone, label]) => <Badge tone={tone}>{label}</Badge>;
  const say = (rows, state, words, fine) => (!data ? '' : !rows.length ? 'Nothing recorded yet' : bad(rows, state) ? `${bad(rows, state)} ${words}` : fine);
  const empty = data ? 'Nothing is recorded and accepted yet' : error ? 'Not loaded' : 'Loading…';
  return (
    <div className="med-page">
      <header className="med-header">
        <div className="med-header-row">
          <span className="med-cross" aria-hidden><i className="fa-solid fa-plus" /></span>
          <h1 className="med-title">Medical &amp; Hospitality</h1>
        </div>
        <p className="med-subtitle">Equipment inspections · drug inventory · consumables · galley &amp; accommodation compliance</p>
      </header>
      <Problem text={error} />
      <div className="med-stats">
        <Stat tone="red" title="Medical Equipment" value={data ? `${equipment.length} items` : '—'} sub={say(equipment, equipmentState, 'need attention', 'All OK')} warn={bad(equipment, equipmentState) > 0} />
        <Stat tone="purple" title="Drug Inventory" value={data ? `${drugs.length} drugs` : '—'} sub={say(drugs, stockState, 'to check', 'Stock OK')} />
        <Stat tone="blue" title="Consumables" value={data ? `${consumables.length} lines` : '—'} sub={say(consumables, stockState, 'below min', 'All stocked')} />
      </div>
      <nav className="med-tabs" aria-label="Medical sections">
        {TABS.map(([id, label, icon]) => (
          <button key={id} type="button" aria-pressed={tab === id} className={`med-tab${tab === id ? ' on' : ''}`} onClick={() => setTab(id)}><i className={`fa-solid ${icon}`} aria-hidden /> {label}</button>
        ))}
      </nav>
      {tab === 'equipment' ? (
        <Panel icon="fa-heart-pulse" title="Medical Equipment Register" empty={empty} actions={[['Inspect', 'equipmentMedical', 'purple'], ['+ Add Equipment', 'equipmentMedical', 'navy']]}
          columns={[['ID'], ['Equipment'], ['Location'], ['Next Insp.', true], ['Assigned', true], ['Status', true]]}
          rows={equipment.map((e) => [null, <Name note={e.finding}>{e.equipment}</Name>, e.place, e.validUntil, null, badge(equipmentState(e))])} />
      ) : null}
      {tab === 'drugs' ? (
        <Panel icon="fa-capsules" title="Drug Inventory" empty={empty} actions={[['+ Receive Stock', 'stockMedicines', 'purple'], ['→ Issue / Adjust', 'stockMedicines', 'amber']]}
          columns={[['Drug'], ['Batch'], ['Received', true], ['Issued', true], ['Balance', true], ['Expiry', true], ['Status', true]]}
          rows={drugs.map((d) => [<Name>{d.item}</Name>, d.partNumber, null, null, <strong>{d.onBoard} {d.unit}</strong>, d.bestBefore, badge(stockState(d))])} />
      ) : null}
      {tab === 'consumables' ? (
        <Panel icon="fa-briefcase-medical" title="Medical Consumables & Supplies" empty={empty} actions={[['Adjust stock', 'stockMedicines', 'amber'], ['+ Add Item', 'stockMedicines', 'navy']]}
          columns={[['Item'], ['Stock', true], ['Min', true], ['Expiry', true], ['Status', true]]}
          rows={consumables.map((s) => [<Name>{s.item}</Name>, `${s.onBoard} ${s.unit}`, s.minimum, s.bestBefore, badge(stockState(s))])} />
      ) : null}
    </div>
  );
}
