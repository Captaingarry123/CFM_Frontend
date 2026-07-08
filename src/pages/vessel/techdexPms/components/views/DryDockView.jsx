import React, { useMemo } from 'react';
import toast from 'react-hot-toast';
import { useTechDexPms } from '../../context/TechDexPmsContext';
import { KpiCard, SectionTitle } from '../shared';
import { addDays, fmtDue } from '../../utils/dateUtils';

function computeConflicts(items) {
  const next = items.map((i) => ({ ...i, conflict: false }));
  const lanes = {};
  next.forEach((i) => {
    (lanes[i.lane] = lanes[i.lane] || []).push(i);
  });
  Object.values(lanes).forEach((arr) => {
    for (let x = 0; x < arr.length; x += 1) {
      for (let y = x + 1; y < arr.length; y += 1) {
        if (arr[x].start < arr[y].start + arr[y].dur && arr[y].start < arr[x].start + arr[x].dur) {
          arr[x].conflict = true;
          arr[y].conflict = true;
        }
      }
    }
  });
  return next;
}

export default function DryDockView() {
  const { dd, ddItems, setDdItems } = useTechDexPms();
  const items = useMemo(() => computeConflicts(ddItems), [ddItems]);
  const nConf = items.filter((i) => i.conflict).length;
  const ddmo = items.filter((i) => i.kind === 'dmo').length;
  const ddwo = items.filter((i) => i.kind === 'dwo').length;
  const total = items.reduce((s, i) => s + (parseInt(String(i.cost).replace(/[^\d]/g, ''), 10) || 0), 0);

  const autoSequence = () => {
    const lanes = {};
    ddItems.forEach((i) => {
      (lanes[i.lane] = lanes[i.lane] || []).push({ ...i });
    });
    const updated = [];
    Object.values(lanes).forEach((arr) => {
      arr.sort((a, b) => a.start - b.start);
      let cursor = 1;
      arr.forEach((it) => {
        if (it.start < cursor) it.start = cursor;
        cursor = it.start + it.dur;
        updated.push(it);
      });
    });
    setDdItems(updated);
    toast.success('Lanes auto-sequenced — conflicting jobs re-arranged.');
  };

  return (
    <>
      <SectionTitle
        icon="fa-anchor"
        title={`Dry Dock Project ${dd.project}`}
        sub={`${fmtDue(dd.start)} → ${fmtDue(addDays(dd.start, dd.days - 1))} · ${dd.days} days`}
      />
      <div className="kpi-grid">
        <KpiCard tone="blue" title="DMO (deferred PM)" value={ddmo} sub="Compile into the DD spec" />
        <KpiCard tone="purple" title="DWO (defect/class/mod)" value={ddwo} sub="Individually quotable by yards" />
        <KpiCard tone={nConf ? 'red' : 'green'} title="Schedule conflicts" value={nConf} sub={nConf ? 'Overlaps in a resource lane' : 'Lanes clear'} />
        <KpiCard tone="amber" title="Est. total" value={`€${(total / 1000).toFixed(0)}k`} sub="All scoped items" />
      </div>

      <div className="alertbox ab-info">
        <i className="fa-solid fa-circle-info" aria-hidden />
        <div>
          DMOs (deferred planned maintenance) and DWOs (defect / class / owner scope) compile into the{' '}
          <b>dry-dock specification</b>. Each DWO is a discrete, quotable work item — any shipyard can price it
          line-by-line.
        </div>
      </div>

      <div className="card">
        <div className="ch">
          <h3>
            <i className="fa-solid fa-list-check" aria-hidden /> DMO / DWO pool
          </h3>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table>
            <thead>
              <tr>
                <th>UID</th>
                <th>Kind</th>
                <th>Equipment (SFI)</th>
                <th>Source</th>
                <th>Lane</th>
                <th>Est. cost</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {items.map((i) => (
                <tr key={i.uid}>
                  <td>
                    <span className="uid">{i.uid}</span>
                  </td>
                  <td>
                    <span className={`status st-${i.kind === 'dmo' ? 'scheduled' : 'deferred'}`}>
                      {i.kind.toUpperCase()}
                    </span>
                  </td>
                  <td>
                    <div className="equip">{i.equip}</div>
                    <span className="sfi">SFI {i.sfi}</span>
                  </td>
                  <td style={{ fontSize: 11, color: 'var(--text2)' }}>{i.source}</td>
                  <td>{i.lane}</td>
                  <td>{i.cost}</td>
                  <td>
                    <span className="status st-scheduled">{i.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="gantt-toolbar">
        <div className="gantt-legend">
          <span>
            <span className="sw" style={{ background: 'var(--bl)' }} /> DMO
          </span>
          <span>
            <span className="sw" style={{ background: 'var(--pu)' }} /> DWO
          </span>
        </div>
        <button type="button" className="btn-pri" onClick={autoSequence}>
          <i className="fa-solid fa-wand-magic-sparkles" aria-hidden /> Auto-sequence lanes
        </button>
      </div>

      <div className={`conflict-note${nConf ? '' : ' ok'}`}>
        <i className={`fa-solid fa-${nConf ? 'triangle-exclamation' : 'circle-check'}`} aria-hidden />
        <div>
          {nConf
            ? `${nConf} jobs overlap within a resource lane. Use Auto-sequence to clear conflicts.`
            : 'No conflicts — every job in each resource lane is clear.'}
        </div>
      </div>
    </>
  );
}
