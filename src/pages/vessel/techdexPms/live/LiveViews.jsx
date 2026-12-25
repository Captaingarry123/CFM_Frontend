/** The pages of the PMS with real records. What is a form elsewhere (defects, stores, certificates) is the same screen here. */
import React, { useMemo, useState } from 'react';
import FormRecordsScreen from '../../../../features/forms/FormRecordsScreen';
import { getVessel } from '../../../../services/v2/maintenanceApi';
import { shipRecords } from '../../crewPortals/shared/shipRecords';
import { useTechDexPms } from '../context/TechDexPmsContext';
import { KpiCard, SectionTitle } from '../components/shared';
import EquipmentPanel from './EquipmentPanel';
import JobTable from './JobTable';
import { useLivePms, useLoaded } from './livePms';
import { addDays, departmentName, DEPARTMENTS, STATES, today } from './liveRules';
import { Info, Problem } from './parts';

const open = (counts) => Object.values(counts).reduce((sum, n) => sum + n, 0);
const percent = (part, whole) => (whole ? `${Math.round((part / whole) * 100)}%` : '—');

function Jobs() {
  const { summary } = useLivePms();
  const { filters, clearEquip } = useTechDexPms();
  const [f, setF] = useState({ department: '', due: '', search: '', to: '', mine: false, statutory: false });
  const set = (change) => setF((all) => ({ ...all, ...change }));
  const chosen = filters.equipFilter;
  const query = useMemo(() => ({
    department: f.department, due: f.due, search: f.search, to: f.to, mine: f.mine ? 'true' : '', statutory: f.statutory ? 'true' : '', code: chosen?.code || '',
  }), [f, chosen]);
  const chip = (on, label, onClick, cls = '') => <button key={label} type="button" aria-pressed={on} className={`chip ${cls}${on ? ' on' : ''}`} onClick={onClick}>{label}</button>;
  const count = summary.open;
  return (
    <>
      <div className="kpi-strip">
        {[['t-total', open(count), 'Open'], ['t-over', count.overdue, 'Overdue'], ['t-due', count.due, 'Due soon'], ['t-crit', count.awaiting_verification, 'To be verified'],
          ['t-comp', summary.statutory.overdue, 'Statutory overdue'], ['t-done', summary.mine.overdue + summary.mine.due, 'For my rank now']].map(([cls, value, label]) => (
          <div key={label} className={`kpi ${cls}`}><div className="v">{value}</div><div className="l">{label}</div></div>
        ))}
      </div>
      <div className="filtbar">
        <div className="filtrow">
          <div className="chips">
            {chip(!f.department, 'All', () => set({ department: '' }))}
            {DEPARTMENTS.map(([id, label]) => chip(f.department === id, label, () => set({ department: id }), `dept-${id}`))}
          </div>
          <input className="searchbox" aria-label="Search jobs" placeholder="Search by number, work, equipment or code" value={f.search} onChange={(e) => set({ search: e.target.value })} />
        </div>
        <div className="filtrow">
          {chip(f.mine, 'For my rank', () => set({ mine: !f.mine }))}
          {chip(f.statutory, 'Statutory', () => set({ statutory: !f.statutory }))}
          <select className="sel" aria-label="Status" value={f.due} onChange={(e) => set({ due: e.target.value })}>
            <option value="">Every status</option>
            {['overdue', 'due', 'awaiting_verification', 'postponed', 'scheduled'].map((id) => <option key={id} value={id}>{STATES[id][0]}</option>)}
          </select>
          {[['Any date', ''], ['7 days', addDays(today(), 7)], ['30 days', addDays(today(), 30)], ['90 days', addDays(today(), 90)]].map(([label, to]) => (
            <button key={label} type="button" aria-pressed={f.to === to} className={`preset${f.to === to ? ' on' : ''}`} onClick={() => set({ to })}>{label}</button>
          ))}
        </div>
        {chosen ? (
          <div className="equip-context">
            <span>Only <b>{chosen.name}</b> <span className="sfi">{chosen.code}</span></span>
            <button type="button" className="ec-clear" style={{ border: 'none', background: 'none' }} onClick={clearEquip}>Show everything</button>
          </div>
        ) : null}
      </div>
      <div className="listwrap">
        {!summary.plans ? <Info>This ship has no maintenance plans yet. {summary.rights.planDepartments.length ? 'Choose equipment in the tree on the left, then "Add maintenance plan".' : 'The heads of department add them.'}</Info> : null}
        <JobTable title="Open jobs" filters={query} empty="No open jobs match this" />
        <EquipmentPanel />
      </div>
    </>
  );
}

function Dashboard() {
  const { summary, vessel } = useLivePms();
  const overdue = useMemo(() => ({ due: 'overdue' }), []);
  const { open: count, statutory, mine } = summary;
  return (
    <>
      <SectionTitle icon="fa-gauge-high" title="Dashboard" sub={vessel.name} />
      <div className="kpi-grid">
        <KpiCard tone="red" title="Overdue" value={count.overdue} sub={`${statutory.overdue} statutory`} />
        <KpiCard tone="amber" title="Due soon" value={count.due} sub="Within 7 days, or the last tenth of the hours" />
        <KpiCard tone="blue" title="For my rank now" value={mine.overdue + mine.due} sub="Overdue or due soon" />
        <KpiCard tone="purple" title="To be verified" value={count.awaiting_verification} sub="In the Live Inbox" />
        <KpiCard tone="teal" title="Postponed" value={count.postponed} sub="Approved by Technical" />
        <KpiCard tone="green" title="Plans" value={summary.plans} sub={`${summary.equipment} pieces of equipment`} />
      </div>
      <JobTable title="Overdue jobs" icon="fa-triangle-exclamation" filters={overdue} empty="Nothing is overdue" />
    </>
  );
}

function DryDock() {
  const filters = useMemo(() => ({ dryDock: 'true' }), []);
  return (
    <>
      <SectionTitle icon="fa-anchor" title="Dry dock" />
      <Info>Jobs postponed to the next dry dock, and corrective jobs marked for it.</Info>
      <JobTable title="Work for dry dock" icon="fa-anchor" filters={filters} empty="Nothing is marked for dry dock" />
    </>
  );
}

function Kpis() {
  const { departments } = useLivePms().summary;
  const sum = (key) => departments.reduce((n, d) => n + d[key], 0);
  return (
    <>
      <SectionTitle icon="fa-chart-line" title="KPIs" sub="Jobs done in the last 90 days, and what is open now" />
      <div className="kpi-grid">
        <KpiCard tone="green" title="Done on time" value={percent(sum('onTime90'), sum('done90'))} sub={`${sum('onTime90')} of ${sum('done90')} jobs done`} />
        <KpiCard tone="amber" title="Corrective" value={percent(sum('corrective90'), sum('done90'))} sub={`${sum('corrective90')} of ${sum('done90')} jobs done`} />
      </div>
      <div className="card">
        <table>
          <thead><tr><th>Department</th><th>Open</th><th>Overdue</th><th>Done</th><th>Done on time</th><th>Corrective</th></tr></thead>
          <tbody>
            {departments.map((d) => (
              <tr key={d.department}><td>{departmentName(d.department)}</td><td>{open(d.open)}</td><td>{d.open.overdue}</td><td>{d.done90}</td><td>{percent(d.onTime90, d.done90)}</td><td>{d.corrective90}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <Info>A job done late counts as late. A job that is overdue and still open is in the Overdue column, not in the percentage.</Info>
    </>
  );
}

function History() {
  const [f, setF] = useState({ search: '', from: '', to: '' });
  return (
    <>
      <SectionTitle icon="fa-clock-rotate-left" title="History" sub="Every closed and cancelled job" />
      <div className="filtrow" style={{ marginBottom: 12 }}>
        <input className="searchbox" aria-label="Search closed jobs" placeholder="Search by number, work, equipment or code" value={f.search} onChange={(e) => setF({ ...f, search: e.target.value })} />
        <input type="date" className="dt-in" aria-label="Done from" value={f.from} onChange={(e) => setF({ ...f, from: e.target.value })} />
        <input type="date" className="dt-in" aria-label="Done until" value={f.to} onChange={(e) => setF({ ...f, to: e.target.value })} />
      </div>
      <JobTable closed title="Closed jobs" icon="fa-clock-rotate-left" filters={f} empty="No closed jobs match this" />
    </>
  );
}

function Vessel() {
  const { vessel, summary } = useLivePms();
  const { data, error } = useLoaded(() => getVessel(vessel.id), [vessel.id]);
  const rows = data ? [['IMO number', data.imo], ['Code in references', data.code], ['Flag', data.flag], ['Type', data.vesselType], ['Equipment', summary.equipment], ['Maintenance plans', summary.plans]] : [];
  return (
    <>
      <SectionTitle icon="fa-ship" title={vessel.name} />
      <Problem text={error} />
      <div className="vessel-card"><div className="vessel-grid">
        {rows.map(([label, value]) => <div key={label} className="vessel-item"><div className="vl">{label}</div><div className="vv">{value || 'Not filled in'}</div></div>)}
      </div></div>
    </>
  );
}

const forms = (...screens) => function Forms() {
  return <div className="space-y-4">{screens.map((id) => <FormRecordsScreen key={id} {...shipRecords('', id)} />)}</div>;
};

export const VIEWS = {
  'v-jobs': Jobs, 'v-dash': Dashboard, 'v-dd': DryDock, 'v-kpi': Kpis, 'v-hist': History, 'v-vessel': Vessel,
  'v-stores': forms('s-spareparts', 's-engstores'), 'v-defects': forms('s-deficiency'), 'v-certs': forms('s-shipcerts'), 'v-purch': forms('s-requisitions'), 'v-medical': forms('s-medlocker'),
};
