/** The pages of the PMS with real records. What is a form elsewhere (defects, stores, certificates) is the same screen here. */
import React, { useMemo, useState } from 'react';
import FormRecordsScreen from '../../../../features/forms/FormRecordsScreen';
import { getVessel, listJobs } from '../../../../services/v2/maintenanceApi';
import { shipRecords } from '../../crewPortals/shared/shipRecords';
import { useTechDexPms } from '../context/TechDexPmsContext';
import { KpiCard, SectionTitle } from '../components/shared';
import EquipmentPanel from './EquipmentPanel';
import JobTable from './JobTable';
import { useLivePms, useLoaded } from './livePms';
import { DEPTS, STATUSES, TYPES } from '../data';
import { regFamily } from '../utils/jobUtils';
import { addDays, dayText, departmentName, jobType, today } from './liveRules';
import { Info, Problem } from './parts';

const open = (counts) => Object.values(counts).reduce((sum, n) => sum + n, 0);
const percent = (part, whole) => (whole ? `${Math.round((part / whole) * 100)}%` : '—');

const DUE = { overdue: 'overdue', due: 'due', scheduled: 'scheduled', deferred: 'postponed', partial: 'partial', verify: 'awaiting_verification' };

function Jobs() {
  const { summary, mine, setMine } = useLivePms();
  const { filters: f, setDept, setSearch, setStatus, toggleComp, setDateRange, clearEquip } = useTechDexPms();
  const [counts, setCounts] = useState({ total: 0, overdue: 0, open: 0, critical: 0, compliance: 0, closed: 0 });
  const chosen = f.equipFilter;
  const query = useMemo(() => ({
    department: f.dept === 'all' ? '' : f.dept, due: DUE[f.status] || '', search: f.q, from: f.from || '', to: f.to || '',
    statutory: f.compOnly ? 'true' : '', mine: mine ? 'true' : '', code: chosen?.code || '',
  }), [f.dept, f.status, f.q, f.from, f.to, f.compOnly, mine, chosen]);
  const presets = [['All dates', null, null], ['Today', today(), today()], ['7 days', today(), addDays(today(), 7)], ['30 days', today(), addDays(today(), 30)], ['90 days', today(), addDays(today(), 90)]];
  const range = f.from || f.to ? `${f.from ? dayText(f.from) : '…'} → ${f.to ? dayText(f.to) : '…'}` : 'all dates';
  const state = f.status === 'done' ? 'closed' : f.status === 'all' ? 'all' : 'open';
  return (
    <>
      <div className="kpi-strip">
        {[['t-total', counts.total, 'In view'], ['t-over', counts.overdue, 'Overdue'], ['t-due', counts.open, 'Open'], ['t-crit', counts.critical, 'Critical'],
          ['t-comp', counts.compliance, 'Compliance'], ['t-done', counts.closed, 'Closed']].map(([cls, value, label]) => (
          <div key={label} className={`kpi ${cls}`}><div className="v">{value}</div><div className="l">{label}</div></div>
        ))}
      </div>
      <div className="filtbar">
        <div className="filtrow">
          <div className="chips">
            <button type="button" aria-pressed={f.dept === 'all'} className={`chip${f.dept === 'all' ? ' on' : ''}`} onClick={() => setDept('all')}>All</button>
            {DEPTS.map((d) => (
              <button key={d.id} type="button" aria-pressed={f.dept === d.id} className={`chip dept-${d.id}${f.dept === d.id ? ' on' : ''}`} onClick={() => setDept(d.id)}>
                <span className={`dot dot-${d.id}`} /> {d.label}
              </button>
            ))}
          </div>
          <input className="searchbox" aria-label="Search jobs" placeholder="Search jobs — UID, equipment, SFI…" value={f.q} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <div className="filtrow">
          <div className="chips">
            {presets.map(([label, from, to]) => (
              <button key={label} type="button" aria-pressed={f.from === from && f.to === to} className={`preset${f.from === from && f.to === to ? ' on' : ''}`} onClick={() => setDateRange(from, to)}>{label}</button>
            ))}
          </div>
          <input type="date" className="dt-in" style={{ width: 150 }} aria-label="From" value={f.from || ''} onChange={(e) => setDateRange(e.target.value, f.to)} />
          <span style={{ color: 'var(--text3)' }}>→</span>
          <input type="date" className="dt-in" style={{ width: 150 }} aria-label="Until" value={f.to || ''} onChange={(e) => setDateRange(f.from, e.target.value)} />
          <select className="sel" aria-label="Status" value={f.status} onChange={(e) => setStatus(e.target.value)}>
            {STATUSES.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
            <option value="verify">To be verified</option>
          </select>
          <button type="button" aria-pressed={f.compOnly} className={`chip${f.compOnly ? ' on' : ''}`} onClick={toggleComp}><i className="fa-solid fa-shield-halved" aria-hidden /> Compliance</button>
          <button type="button" aria-pressed={mine} className={`chip${mine ? ' on' : ''}`} onClick={() => setMine(!mine)}>For my rank</button>
        </div>
        {chosen ? (
          <div className="filtrow">
            <div className="equip-context">
              <i className="fa-solid fa-filter" aria-hidden /> Filtered to <b>{chosen.name}</b> <span className="sfi">SFI {chosen.code}</span>
              {chosen.uid ? <span className="uid">{chosen.uid}</span> : null}
              <button type="button" className="ec-clear" onClick={clearEquip}>clear ✕</button>
            </div>
          </div>
        ) : null}
      </div>
      <div className="listwrap">
        {!summary.plans ? <Info>This ship has no maintenance plans yet. {summary.rights.planDepartments.length ? 'Choose equipment in the tree on the left, then "Add Maintenance Plan".' : 'The heads of department add them.'}</Info> : null}
        <JobTable title="Job Manager" note="execution & close-out built in" state={state} filters={query} onCounts={setCounts} meta={` · ${f.dept === 'all' ? 'all depts' : departmentName(f.dept)} · ${range}`} />
      </div>
      <EquipmentPanel />
    </>
  );
}

/** Done on time, of what should have been done: the jobs closed in 90 days and those still overdue. */
const compliance = ({ departments, open: count }) => {
  const done = departments.reduce((n, d) => n + d.done90, 0);
  return { done, percent: percent(departments.reduce((n, d) => n + d.onTime90, 0), done + count.overdue) };
};

function Dashboard() {
  const { summary, vessel } = useLivePms();
  const overdue = useMemo(() => ({ due: 'overdue' }), []);
  const { figures } = summary;
  return (
    <>
      <SectionTitle icon="fa-gauge-high" title="PMS Dashboard" sub={`${vessel.name} · ${dayText(today())}`} />
      <div className="kpi-grid">
        <KpiCard tone="green" title="PMS Compliance %" value={compliance(summary).percent} sub="Closed on-time / scheduled, 90 days" />
        <KpiCard tone="red" title="Overdue" value={summary.open.overdue} sub={`${figures.criticalOverdue} critical`} />
        <KpiCard tone="blue" title="Today" value={figures.today} sub="Daily & scheduled" />
        <KpiCard tone="amber" title="Next 7 days" value={figures.week} sub="All departments" />
        <KpiCard tone="teal" title="Compliance items" value={figures.compliance} sub="SOLAS / MARPOL / Class / ISM" />
        <KpiCard tone="purple" title="Running-hours" value={figures.runningHours} sub="Counter-driven" />
      </div>
      <div className="card">
        <JobTable title="Overdue — immediate action" icon="fa-triangle-exclamation" filters={overdue} empty="Nothing is overdue" />
      </div>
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

function Bars({ rows }) {
  const most = Math.max(...rows.map((r) => r.value), 1);
  return (
    <div style={{ padding: '15px 18px' }}>
      {rows.map(({ label, value, color }) => (
        <div key={label} className="bar-row">
          <span className="bl">{label}</span>
          <div className="bar-track"><div className="bar-fill" style={{ width: `${(value / most) * 100}%`, background: color || 'var(--brand)' }}>{value || ''}</div></div>
          <span className="bv">{value}</span>
        </div>
      ))}
    </div>
  );
}

function Kpis() {
  const { summary } = useLivePms();
  const { departments, figures, regulations } = summary;
  const all = open(summary.open);
  const families = {};
  regulations.filter((r) => r.regulation).forEach((r) => {
    const family = regFamily(r.regulation);
    families[family] = (families[family] || 0) + r.jobs;
  });
  const { done, percent: onTime } = compliance(summary);
  return (
    <>
      <SectionTitle icon="fa-chart-line" title="KPIs & Reporting" sub="Metric pack for management & class review" />
      <div className="kpi-grid">
        <KpiCard tone="green" title="PMS Compliance %" value={onTime} sub="Target ≥95%" />
        <KpiCard tone="red" title="Critical overdue" value={figures.criticalOverdue} sub="Must be zero" />
        <KpiCard tone="amber" title="Total overdue" value={summary.open.overdue} sub="On this ship" />
        <KpiCard tone="blue" title="Deferred to DD" value={figures.dryDock} sub="DMO pool" />
        <KpiCard tone="teal" title="Compliance coverage" value={percent(figures.compliance, all)} sub="With reg anchor" />
        <KpiCard tone="purple" title="Closed jobs" value={done} sub="Last 90 days" />
      </div>
      <div className="card">
        <div className="ch"><h3><i className="fa-solid fa-chart-simple" aria-hidden /> Jobs by department</h3></div>
        <Bars rows={departments.map((d) => ({ label: departmentName(d.department), value: open(d.open), color: `var(--${d.department})` }))} />
      </div>
      <div className="card">
        <div className="ch"><h3><i className="fa-solid fa-scale-balanced" aria-hidden /> Coverage by regulatory driver</h3></div>
        <Bars rows={Object.entries(families).map(([label, value]) => ({ label, value })).sort((x, y) => y.value - x.value)} />
      </div>
    </>
  );
}

const HISTORY_SHOWN = 100;
function History() {
  const { vessel, equipment, version, open: openWindow } = useLivePms();
  const [search, setSearch] = useState('');
  const [chosen, setChosen] = useState(null);
  const q = search.trim().toLowerCase();
  const shown = equipment.filter((e) => `${e.code} ${e.name}`.toLowerCase().includes(q)).slice(0, 50);
  const own = equipment.find((e) => e.id === chosen) || shown[0];
  const { data, error } = useLoaded(
    () => (own ? listJobs({ vesselId: vessel.id, equipmentId: own.id, state: 'closed', pageSize: HISTORY_SHOWN }) : Promise.resolve({ items: [], total: 0 })), [vessel.id, own?.id, version]);
  const records = data?.items.filter((j) => j.done) || [];
  return (
    <>
      <SectionTitle icon="fa-clock-rotate-left" title="Component Work History" sub="Audit / PSC view — full traceable history per component UID" />
      <Info>Every closed job writes a record here against the component: who performed it, the result, parts used and the requisition number.</Info>
      <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start', flexWrap: 'wrap' }}>
        <div style={{ width: 280, flexShrink: 0 }}>
          <input className="searchbox" style={{ width: '100%', marginBottom: 8 }} aria-label="Search components" placeholder="Search components" value={search} onChange={(e) => setSearch(e.target.value)} />
          {shown.map((e) => (
            <button key={e.id} type="button" className="card" aria-pressed={own?.id === e.id} onClick={() => setChosen(e.id)}
              style={{ marginBottom: 8, cursor: 'pointer', width: '100%', textAlign: 'left', border: 'none', outline: own?.id === e.id ? '2px solid var(--brand)' : undefined }}>
              <div style={{ padding: '9px 12px' }}><div className="equip">{e.name}</div><div className="reg">SFI {e.code}</div></div>
            </button>
          ))}
          {!shown.length ? <p>No equipment found</p> : null}
        </div>
        <div style={{ flex: 1, minWidth: 300 }}>
          <Problem text={error} />
          {own && data ? (
            <>
              <div className="card">
                <div className="ch"><h3><i className="fa-solid fa-gear" aria-hidden /> {own.name}</h3></div>
                <div style={{ padding: '11px 16px', display: 'flex', gap: 22, flexWrap: 'wrap', fontSize: 12 }}>
                  {[['SFI', own.code], ['Records', data.total], ['Last attended', dayText(records[0]?.done.on)]].map(([label, value]) => <div key={label}><span style={{ color: 'var(--text3)' }}>{label}</span><br /><b>{value}</b></div>)}
                </div>
              </div>
              <div className="card">
                <div className="ch"><h3><i className="fa-solid fa-timeline" aria-hidden /> Maintenance timeline</h3></div>
                <div style={{ padding: '14px 18px' }}>
                  {records.map((j) => (
                    <div key={j.id} style={{ borderLeft: `2px solid ${j.done.result === 'defect' ? 'var(--rd)' : 'var(--brand)'}`, padding: '0 0 14px 14px', marginLeft: 4 }}>
                      <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--brand)' }}>{dayText(j.done.on)} · {TYPES.find((t) => t.id === jobType(j)).label}</div>
                      <button type="button" style={{ border: 'none', background: 'none', padding: 0, font: 'inherit', fontWeight: 600, cursor: 'pointer', textAlign: 'left' }} onClick={() => openWindow({ kind: 'job', id: j.id })}>{j.title}</button>
                      <div style={{ fontSize: 11, color: 'var(--text2)' }}>By <b>{j.done.by}</b> · {j.done.findings}{j.done.partsUsed ? ` · Parts: ${j.done.partsUsed}` : ''}{j.requisitionRef ? ` · ${j.requisitionRef}` : ''}</div>
                    </div>
                  ))}
                  {!records.length ? 'No closed jobs yet' : null}
                  {data.total > HISTORY_SHOWN ? <p>The last {HISTORY_SHOWN} of {data.total}</p> : null}
                </div>
              </div>
            </>
          ) : null}
        </div>
      </div>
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
