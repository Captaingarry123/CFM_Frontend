/** The TechDex PMS page of the Bosun with the ship's real deck jobs: the same tabs, cards and columns as PmsScreen.jsx. */
import React, { useState } from 'react';
import { AlertBox, DataTable, KpiGrid, PortalCard, PortalTabPanel, StatusBadge } from '../../shared';
import { dueOf, Pages, ShipPms, statusOf, useJobs } from '../../shared/ShipPms';
import { listJobs } from '../../../../../services/v2/maintenanceApi';
import { useLoaded } from '../../../techdexPms/live/livePms';
import { intervalText, today } from '../../../techdexPms/live/liveRules';

const COLUMNS = ['Job #', 'Category', 'Task', 'Interval', 'Due', 'Status', 'Action'];
const DECK = { department: 'deck' };
const MINE = { mine: 'true' };
const interval = (job) => (job.interval ? intervalText({ everyCount: job.interval.count, everyUnit: job.interval.unit, everyHours: job.interval.hours }) : 'As Required');

function Summary({ ship }) {
  const { vessel, summary, version, open } = ship;
  const list = useJobs(ship, DECK);
  const done = useLoaded(() => listJobs({ vesselId: vessel.id, state: 'closed', department: 'deck', from: `${today().slice(0, 8)}01`, pageSize: 1 }), [vessel.id, version]);
  const deck = summary.departments.find((d) => d.department === 'deck')?.open || {};
  const all = Object.values(deck).reduce((n, x) => n + x, 0);
  return (
    <div style={{ padding: '0 22px 20px' }}>
      <KpiGrid items={[
        { color: 'red', title: 'Overdue', value: deck.overdue || 0, subtitle: 'Requires immediate action' },
        { color: 'amber', title: 'Due This Week', value: deck.due || 0, subtitle: 'Plan and schedule' },
        { color: 'green', title: 'Completed (MTD)', value: done.data ? done.data.counts.closed : '—', subtitle: 'This month' },
        { color: 'blue', title: 'Total Active Jobs', value: all, subtitle: 'Deck equipment & safety' },
      ]} />
      <h4 style={{ marginBottom: '10px', fontSize: '13px', fontWeight: '600' }}>PMS Jobs</h4>
      <DataTable
        columns={COLUMNS}
        rows={list.rows}
        renderCell={(column, job) => {
          const { tone, label } = statusOf(job);
          return {
            'Job #': job.ref, Category: job.equipment.name, Task: job.title, Interval: interval(job), Due: dueOf(job),
            Status: <StatusBadge variant={tone}>{label}</StatusBadge>,
            Action: <button type="button" className={`btn btn-sm btn-${tone === 'danger' ? 'primary' : 'outline'}`} onClick={() => open({ id: job.id })}>View</button>,
          }[column];
        }}
      />
      <Pages list={list} />
    </div>
  );
}

function Complete({ ship }) {
  const list = useJobs(ship, MINE);
  const [chosen, setChosen] = useState('');
  return (
    <>
      <div className="form-grid">
        <div className="form-group">
          <label htmlFor="bosun-pms-job">Job ID</label>
          <select id="bosun-pms-job" value={chosen} onChange={(e) => setChosen(e.target.value)}>
            <option value="" disabled>Select job...</option>
            {list.rows.map((j) => <option key={j.id} value={j.id}>{j.ref} — {j.title}</option>)}
          </select>
        </div>
      </div>
      <Pages list={list} />
      <div className="form-actions">
        <button type="button" className="btn btn-primary" disabled={!chosen} onClick={() => ship.open({ id: chosen })}>
          <i className="fa-solid fa-clipboard-check" aria-hidden /> Record findings and evidence
        </button>
      </div>
    </>
  );
}

export default function BosunShipPms({ portalHandlers, launch }) {
  const { activeTabs, onTab } = portalHandlers;
  const tab = activeTabs.pm ?? 0;
  return (
    <PortalCard icon="fa-solid fa-gears" title="TechDex PMS" padding="0">
      <PortalTabPanel
        tabGroup="pm"
        tabPrefix="pm"
        activeTabs={activeTabs}
        onTab={onTab}
        tabs={[
          { label: 'Job Summary', content: <>{launch}{tab === 0 ? <ShipPms>{(ship) => <Summary ship={ship} />}</ShipPms> : null}</> },
          {
            label: 'Complete Job',
            content: (
              <>
                <AlertBox variant="info">
                  <strong>Complete PMS Job:</strong>
                  Select a job of your rank, record findings and actions, attach evidence, and close it out.
                </AlertBox>
                {tab === 1 ? <ShipPms>{(ship) => <Complete ship={ship} />}</ShipPms> : null}
              </>
            ),
          },
        ]}
      />
    </PortalCard>
  );
}
