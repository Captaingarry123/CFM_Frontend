/** Below the job list: the plans, running hours, jobs done and details of what is chosen in the tree. */
import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { v2ErrorMessage } from '../../../../services/v2/apiV2Client';
import { listPlans, listReadings, voidReading } from '../../../../services/v2/maintenanceApi';
import { useTechDexPms } from '../context/TechDexPmsContext';
import JobTable from './JobTable';
import { useLivePms, useLoaded } from './livePms';
import { dayText, hoursText, intervalText } from './liveRules';
import { Problem } from './parts';

const SHOWN = 100;

const Empty = ({ children }) => <div className="eh-empty">{children}</div>;

function Plans({ code, equipmentId }) {
  const { vessel, version, summary, open } = useLivePms();
  const { data, error } = useLoaded(() => listPlans({ vesselId: vessel.id, ...(equipmentId ? { equipmentId } : { code }), pageSize: SHOWN }), [vessel.id, code, equipmentId, version]);
  if (error) return <Problem text={error} />;
  if (!data) return <Empty>Loading…</Empty>;
  if (!data.total) return <Empty>No maintenance plans here yet</Empty>;
  return (
    <>
      <table className="mini-tbl">
        <thead><tr><th>Work</th><th>Every</th><th>Last done</th><th>Done by</th><th>Priority</th><th><span className="sr-only">Change</span></th></tr></thead>
        <tbody>
          {data.items.map((p) => (
            <tr key={p.id}>
              <td>{p.task}<div className="rhline">{p.equipment.code} {p.equipment.name}{p.statutory ? `, ${p.regulation}` : ''}</div></td>
              <td>{intervalText(p)}</td>
              <td>{dayText(p.lastDoneOn)}{p.lastDoneHours !== null ? `, ${hoursText(p.lastDoneHours)}` : ''}</td>
              <td>{p.roleName}</td>
              <td>{p.priority}</td>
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

const TABS = [['plans', 'Maintenance plans'], ['hours', 'Running hours'], ['done', 'Work done'], ['about', 'About']];

export default function EquipmentPanel() {
  const { filters } = useTechDexPms();
  const { selected, summary, open } = useLivePms();
  const [tab, setTab] = useState('plans');
  const chosen = filters.equipFilter;
  if (!chosen) return null;
  const own = selected?.own;
  const plans = summary.rights.planDepartments.length > 0;
  return (
    <div style={{ padding: '0 16px 16px' }}>
      <div className="equip-hist">
        <div className="equip-hist-header">
          <h4>{chosen.code} {chosen.name}</h4>
          {selected && summary.rights.aboard ? <button type="button" className="daily-log-btn" onClick={() => open({ kind: 'hours' })}><i className="fa-solid fa-gauge-high" aria-hidden /> Running hours</button> : null}
          {selected && plans ? <button type="button" className="daily-log-btn" onClick={() => open({ kind: 'plan' })}><i className="fa-solid fa-plus" aria-hidden /> Add maintenance plan</button> : null}
        </div>
        <div className="eh-tabs" role="tablist">
          {TABS.map(([id, label]) => (
            <button key={id} type="button" role="tab" aria-selected={tab === id} className={`eh-tab${tab === id ? ' on' : ''}`} style={{ borderWidth: '0 0 2px', background: 'transparent', fontFamily: 'inherit' }} onClick={() => setTab(id)}>{label}</button>
          ))}
        </div>
        <div className="eh-content">
          {tab === 'plans' ? <Plans code={chosen.code} equipmentId={own?.id} /> : null}
          {tab === 'done' ? <Done code={chosen.code} equipmentId={own?.id} /> : null}
          {tab === 'hours' ? (own ? <Readings own={own} /> : <Empty>{selected ? 'No running hours reported yet' : 'Choose one item in the tree'}</Empty>) : null}
          {tab === 'about' ? <About own={own} onChange={plans ? () => open({ kind: 'equipment', own }) : null} /> : null}
        </div>
      </div>
    </div>
  );
}

function Done({ code, equipmentId }) {
  const filters = React.useMemo(() => (equipmentId ? { equipmentId } : { code }), [code, equipmentId]);
  return <JobTable closed title="Work done" icon="fa-clock-rotate-left" empty="No closed jobs here yet" filters={filters} />;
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
