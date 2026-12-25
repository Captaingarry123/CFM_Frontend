/** Below the job list: the plans, running hours, jobs done and details of what is chosen in the tree. */
import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { v2ErrorMessage } from '../../../../services/v2/apiV2Client';
import { listDailyReadings, listJobs, listPlans, listReadings, voidReading } from '../../../../services/v2/maintenanceApi';
import { useTechDexPms } from '../context/TechDexPmsContext';
import JobTable from './JobTable';
import { useLivePms, useLoaded } from './livePms';
import { dayText, dueLines, hoursText, intervalText, CRITICALITY, READINGS, STATES } from './liveRules';
import { Problem } from './parts';

const SHOWN = 100;

const Empty = ({ children }) => <div className="eh-empty">{children}</div>;

function Plans({ code, equipmentId }) {
  const { vessel, version, summary, open } = useLivePms();
  const { data, error } = useLoaded(() => {
    const which = { vesselId: vessel.id, ...(equipmentId ? { equipmentId } : { code }) };
    return Promise.all([listPlans({ ...which, pageSize: SHOWN }), listJobs({ ...which, pageSize: 200 })]).then(([plans, jobs]) => ({ ...plans, jobs: jobs.items }));
  }, [vessel.id, code, equipmentId, version]);
  if (error) return <Problem text={error} />;
  if (!data) return <Empty>Loading…</Empty>;
  if (!data.total) return <Empty>No maintenance plans defined for this equipment</Empty>;
  const jobOf = (plan) => data.jobs.find((j) => j.planId === plan.id); // the next due date is that of its open job
  return (
    <>
      <table className="mini-tbl">
        <thead><tr><th>Task Code</th><th>Maintenance Task</th><th>Interval</th><th>Last Done</th><th>Next Due</th><th>Status</th><th>Assigned</th><th>Priority</th><th><span className="sr-only">Change</span></th></tr></thead>
        <tbody>
          {data.items.map((p) => (
            <tr key={p.id}>
              <td><span className="sfi">{p.taskCode || '—'}</span></td>
              <td>{p.task}<div className="rhline">{p.equipment.code} {p.equipment.name}{p.statutory ? `, ${p.regulation}` : ''}</div></td>
              <td>{intervalText(p)}</td>
              <td>{dayText(p.lastDoneOn)}{p.lastDoneHours !== null ? `, ${hoursText(p.lastDoneHours)}` : ''}</td>
              <td>{jobOf(p) ? dueLines(jobOf(p)).join(', ') : '—'}</td>
              <td>{jobOf(p) ? STATES[jobOf(p).state][0] : '—'}</td>
              <td>{p.roleName}</td>
              <td>{{ A: 'A-Critical', B: 'B-Essential', C: 'C-Routine' }[p.priority]}</td>
              <td>{summary.rights.planDepartments.includes(p.department) ? <button type="button" className="act-btn" aria-label={`Change ${p.task}`} onClick={() => open({ kind: 'plan', plan: p })}>Change</button> : null}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {data.total > SHOWN ? <Empty>The first {SHOWN} of {data.total}. Choose one item in the tree to see all of its plans.</Empty> : null}
    </>
  );
}

function Readings({ own }) {
  const { version, summary, changed } = useLivePms();
  const { data, error } = useLoaded(() => listReadings(own.id, { pageSize: SHOWN }), [own.id, version]);
  const [undo, setUndo] = useState(null); // the reason typed, null when not asked
  if (error) return <Problem text={error} />;
  if (!data) return <Empty>Loading…</Empty>;
  if (!data.total) return <Empty>No running hours reported yet</Empty>;
  const last = data.items.find((r) => !r.voidReason);
  const takeBack = async () => {
    try {
      await voidReading(own.id, last.id, undo);
      setUndo(null);
      toast.success('The reading is taken back');
      changed();
    } catch (e) {
      toast.error(v2ErrorMessage(e));
    }
  };
  return (
    <>
      <table className="mini-tbl">
        <thead><tr><th>Read on</th><th>Counter</th><th>In total</th><th>By</th><th>Remarks</th></tr></thead>
        <tbody>
          {data.items.map((r) => (
            <tr key={r.id} style={r.voidReason ? { textDecoration: 'line-through', opacity: 0.6 } : undefined}>
              <td>{dayText(r.readOn)}</td><td>{hoursText(r.counterHours)}</td><td>{hoursText(r.totalHours)}</td><td>{r.by}</td>
              <td>{[r.counterReplaced ? 'Counter replaced' : '', r.remarks, r.voidReason ? `Taken back: ${r.voidReason}` : ''].filter(Boolean).join('. ')}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {last && summary.rights.planDepartments.length ? (
        <div style={{ padding: 10, display: 'flex', gap: 8 }}>
          {undo === null ? <button type="button" className="act-btn" onClick={() => setUndo('')}>Take back the last reading</button> : (
            <>
              <input className="searchbox" aria-label="Why the last reading is wrong" placeholder="Why the last reading is wrong" value={undo} onChange={(e) => setUndo(e.target.value)} />
              <button type="button" className="act-btn" disabled={undo.trim().length < 5} onClick={takeBack}>Take back</button>
              <button type="button" className="act-btn" onClick={() => setUndo(null)}>Cancel</button>
            </>
          )}
        </div>
      ) : null}
    </>
  );
}

/** Temperature, pressure, fuel and oil, newest first. */
function OtherReadings({ own }) {
  const { version } = useLivePms();
  const { data, error } = useLoaded(() => listDailyReadings(own.id, { pageSize: SHOWN }), [own.id, version]);
  if (error) return <Problem text={error} />;
  if (!data?.total) return null;
  return (
    <table className="mini-tbl">
      <thead><tr><th>Date</th><th>Type</th><th>Value</th><th>Unit</th><th>By</th><th>Remarks</th></tr></thead>
      <tbody>
        {data.items.map((r) => (
          <tr key={r.id}><td>{dayText(r.readOn)}</td><td>{READINGS.find(([key]) => key === r.kind)[1]}</td><td><b>{r.value}</b></td><td>{r.unit}</td><td>{r.by}</td><td>{r.remarks}</td></tr>
        ))}
      </tbody>
    </table>
  );
}

/** Defect reports name their equipment in words, so what is shown here is the jobs that came from a defect. */
function Defects({ code, equipmentId }) {
  const { vessel, version, open } = useLivePms();
  const { data, error } = useLoaded(() => listJobs({ vesselId: vessel.id, state: 'all', ...(equipmentId ? { equipmentId } : { code }), pageSize: 200 }), [vessel.id, code, equipmentId, version]);
  if (error) return <Problem text={error} />;
  if (!data) return <Empty>Loading…</Empty>;
  const defects = data.items.filter((j) => j.kind === 'corrective' || j.defectRef);
  if (!defects.length) return <Empty>No defects raised against this equipment</Empty>;
  return (
    <table className="mini-tbl">
      <thead><tr><th>Defect</th><th>Severity</th><th>Status</th><th>Raised</th></tr></thead>
      <tbody>
        {defects.map((j) => (
          <tr key={j.id}>
            <td><button type="button" className="act-btn" onClick={() => open({ kind: 'job', id: j.id })}>{j.title}</button> {j.defectRef}</td>
            <td>{CRITICALITY[j.priority]}</td><td>{STATES[j.state][0]}</td><td>{dayText(j.createdAt.slice(0, 10))}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

const TABS = [['plans', 'Maint Plans', 'fa-calendar-check'], ['jobs', 'Jobs', 'fa-clipboard-list'], ['daily', 'Daily Readings', 'fa-gauge-high'], ['defects', 'Defects', 'fa-triangle-exclamation'], ['about', 'About', 'fa-circle-info']];

export default function EquipmentPanel() {
  const { filters, ehTab: tab, setEhTab: setTab } = useTechDexPms();
  const { selected, summary, open } = useLivePms();
  const chosen = filters.equipFilter;
  if (!chosen) return null;
  const own = selected?.own;
  const plans = summary.rights.planDepartments.length > 0;
  return (
    <div style={{ padding: '0 16px 16px' }}>
      <div className="equip-hist">
        <div className="equip-hist-header">
          <i className="fa-solid fa-clock-rotate-left" style={{ color: 'var(--brand)' }} aria-hidden />
          <h4>Equipment History — {chosen.name}</h4>
          {selected && summary.rights.aboard ? <button type="button" className="daily-log-btn" onClick={() => open({ kind: 'hours' })}><i className="fa-solid fa-gauge-high" aria-hidden /> Daily Reading</button> : null}
          {selected && plans ? <button type="button" className="daily-log-btn" onClick={() => open({ kind: 'plan' })}><i className="fa-solid fa-plus" aria-hidden /> Add Maintenance Plan</button> : null}
        </div>
        <div className="eh-tabs" role="tablist">
          {TABS.map(([id, label, icon]) => (
            <button key={id} type="button" role="tab" aria-selected={tab === id} className={`eh-tab${tab === id ? ' on' : ''}`} style={{ borderWidth: '0 0 2px', background: 'transparent', fontFamily: 'inherit' }} onClick={() => setTab(id)}><i className={`fa-solid ${icon}`} aria-hidden /> {label}</button>
          ))}
        </div>
        <div className="eh-content">
          {tab === 'plans' ? <Plans code={chosen.code} equipmentId={own?.id} /> : null}
          {tab === 'jobs' ? <Jobs code={chosen.code} equipmentId={own?.id} /> : null}
          {tab === 'daily' ? (own ? <><Readings own={own} /><OtherReadings own={own} /></> : <Empty>{selected ? 'No daily records logged yet' : 'Choose one item in the tree'}</Empty>) : null}
          {tab === 'defects' ? <Defects code={chosen.code} equipmentId={own?.id} /> : null}
          {tab === 'about' ? <About own={own} onChange={plans ? () => open({ kind: 'equipment', own }) : null} /> : null}
        </div>
      </div>
    </div>
  );
}

function Jobs({ code, equipmentId }) {
  const filters = React.useMemo(() => (equipmentId ? { equipmentId } : { code }), [code, equipmentId]);
  return <JobTable state="all" title="Jobs" empty="No jobs for this equipment" filters={filters} />;
}

function About({ own, onChange }) {
  if (!own) return <Empty>This is an item of the catalogue. It becomes part of the ship&apos;s equipment with its first plan, job or reading.</Empty>;
  const rows = [['Maker', own.maker], ['Type or model', own.model], ['Serial number', own.serialNo], ['Critical', own.critical ? 'Yes' : 'No'],
    ['Running hours', own.hours ? `${hoursText(own.hours.total)}, read on ${dayText(own.hours.readOn)}` : null], ['Maintenance plans', own.plans], ['Open jobs', own.openJobs]];
  return (
    <div style={{ padding: 12 }}>
      <table className="mini-tbl"><tbody>{rows.map(([label, value]) => <tr key={label}><th scope="row">{label}</th><td>{value ?? '—'}</td></tr>)}</tbody></table>
      {onChange ? <button type="button" className="act-btn" style={{ marginTop: 10 }} onClick={onChange}>Change</button> : null}
    </div>
  );
}
