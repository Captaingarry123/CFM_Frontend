import React, { useState } from 'react';
import { RL, WF } from '../shared/constants/data';
import { DataService } from '../shared/services/DataService';
import { PagedTable } from './PagedTable';

const PORTALS = new Set([
  'SA', 'FSO', 'SUPT', 'SM', 'QM', 'VC', 'PSC', 'ENV', 'DPA',
  'VSO', 'CREW', 'MASTER', 'CO', '2O', '3O', 'BSN', 'ABOS', 'CE', '2E', '3E', 'ETO', 'OW', 'CCK',
]);

const buttonClass = 'rounded-[7px] border border-border bg-card2 px-2.5 py-1 text-[11px] text-text2 hover:border-brand hover:text-brand-light';

function InboxSection({ title, actions, items, headers, emptyLabel, renderRow }) {
  return (
    <section className="min-w-0 rounded-[11px] border border-border bg-card p-[18px]">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-[13px] font-bold text-text-strong">{title}</h3>
        {actions}
      </div>
      <PagedTable
        className="overflow-x-auto rounded-lg border border-border"
        items={items}
        headers={headers}
        emptyLabel={emptyLabel}
        renderRow={renderRow}
      />
    </section>
  );
}

function InboxSearch({ label, query, onChange }) {
  return (
    <input
      type="search"
      aria-label={label}
      placeholder="Search ref, record, vessel…"
      className="rounded-lg border border-border bg-card2 px-3 py-1.5 text-xs text-text"
      value={query}
      onChange={(event) => onChange(event.target.value)}
    />
  );
}

export function SampleInboxScreen({ currentRole, onAct, onShowTrail, onToast }) {
  const [submittedQuery, setSubmittedQuery] = useState('');
  const [completedQuery, setCompletedQuery] = useState('');
  const records = DataService.listRecords();
  const open = records.filter((record) => DataService.isOpen(record));
  const closed = records.filter((record) => ['Closed', 'Rejected'].includes(record.status));
  const roleAt = (record) => DataService.roleAt(record);
  const roleName = (role) => RL[role] || role || '—';
  const participated = (record) => record.by === currentRole || record.hist?.some(([role]) => role === currentRole);
  const waiting = open.filter((record) => roleAt(record) === currentRole);
  const submitted = open.filter((record) => roleAt(record) !== currentRole && participated(record));
  const otherPortals = open.filter((record) => roleAt(record) !== currentRole && PORTALS.has(roleAt(record)));
  const external = open.filter((record) => !PORTALS.has(roleAt(record)));
  const completed = closed.filter(participated);

  const workflow = (record) => WF[record.wf]?.short || '—';
  const latestAction = (record, matches) => record.hist?.slice().reverse().find(([role]) => matches(role));
  const myLastAction = (record) => latestAction(record, (role) => role === currentRole);
  const lastSender = (record) => latestAction(record, (role) => role !== 'SYS') || record.hist?.[0];
  const outcome = (record) => record.status === 'Rejected' && record.wf === 'WF-ESC' ? 'Withdrawn' : record.status;
  const search = (items, query) => items.filter((record) => [
    record.id, record.title, record.vessel, workflow(record), outcome(record),
    ...(myLastAction(record)?.slice(1) || []), roleName(roleAt(record)), DataService.stepAt(record)[1],
  ].join(' ').toLowerCase().includes(query.trim().toLowerCase()));

  const reference = (record) => (
    <button type="button" className="font-semibold text-brand-light underline decoration-dotted" onClick={() => onShowTrail(record.id)}>
      {record.id}
    </button>
  );
  const view = (record) => (
    <button type="button" className={buttonClass} onClick={() => onShowTrail(record.id)}>View</button>
  );
  const stamp = (entry, label) => entry ? (
    <>{label}<div className="text-[10px] text-text2">{entry[2]}</div></>
  ) : '—';
  const progress = (record) => (
    <div className="text-xs">
      {record.status === 'Returned' && <span className="mr-2 text-gold">Returned</span>}
      <span className="text-[#1a8fe3]">Step {record.idx + 1}/{WF[record.wf]?.steps.length || '?'}</span>
    </div>
  );

  const simulate = (record) => {
    const owner = roleAt(record);
    if (!DataService.isOpen(record) || PORTALS.has(owner)) return;
    DataService.simulateStep(record.id);
    const updated = DataService.getRecord(record.id);
    const next = DataService.isOpen(updated) ? roleName(roleAt(updated)) : 'closed';
    onToast(`${record.id} — ${roleName(owner)} response simulated. Now ${next}.`);
  };

  const reset = () => {
    if (!window.confirm('Reset the Safety Assistant demo data? This replaces records saved in this browser.')) return;
    DataService.resetDemo();
    setSubmittedQuery('');
    setCompletedQuery('');
    onToast('Safety Assistant demo data reset');
  };

  return (
    <div id="s-inbox" className="space-y-3.5">
      <header>
        <h2 className="text-lg font-extrabold text-text-strong">Sample records</h2>
        <p className="text-xs text-text2">For trying out the workflow. They are kept in this browser only and are not saved to the server.</p>
      </header>

      <div className="flex flex-wrap gap-3.5" aria-label="Inbox summary">
        {[
          ['Waiting on me', waiting.length, roleName(currentRole), 'var(--brand-light)'],
          ['With other QHSE portals', otherPortals.length, 'Safety & QHSE Division roles'],
          ['No portal (simulated)', external.length, 'Finance, MD, Technical, external'],
          ['Closed by flow', closed.length, 'All portals', 'var(--success)'],
        ].map(([label, count, note, color]) => (
          <div key={label} className="min-w-[150px] flex-1 rounded-[11px] border border-border bg-card px-4 py-3.5">
            <div className="text-[10px] font-semibold uppercase tracking-[0.5px] text-text2">{label}</div>
            <div className="my-0.5 text-[26px] font-extrabold leading-tight text-text-strong" style={{ color }}>{count}</div>
            <div className="text-[10.5px] text-text2">{note}</div>
          </div>
        ))}
      </div>

      <InboxSection title="Waiting on me" items={waiting} emptyLabel="Nothing waiting on you"
        actions={<span className="text-[11px] text-text2">Updates live when another portal acts</span>}
        headers={['Ref', 'Record', 'Vessel', 'Workflow', 'My step', 'From', 'SLA', 'Action']}
        renderRow={(record) => {
          const [, step, sla] = DataService.stepAt(record);
          const sender = lastSender(record);
          return (
            <tr key={record.id}>
              <td>{reference(record)}</td><td>{record.title}</td><td>{record.vessel}</td><td>{workflow(record)}</td>
              <td><span className="text-brand-light">{step}</span>{record.status === 'Returned' && <div className="text-gold">Returned</div>}</td>
              <td>{stamp(sender, roleName(sender?.[0]))}</td><td>{sla}</td>
              <td><button type="button" className="rounded-[7px] bg-brand px-2.5 py-1 text-[11px] text-white" onClick={() => onAct(record.id)}>Act</button></td>
            </tr>
          );
        }}
      />

      <InboxSection title={`Submitted / acted on by me — in progress (${submitted.length})`}
        actions={<InboxSearch label="Search submitted records" query={submittedQuery} onChange={setSubmittedQuery} />}
        items={search(submitted, submittedQuery)} emptyLabel="Nothing submitted by you is in progress"
        headers={['Ref', 'Record', 'Vessel', 'Workflow', 'My last action', 'Now', 'Action']}
        renderRow={(record) => {
          const action = myLastAction(record);
          return (
            <tr key={record.id}>
              <td>{reference(record)}</td><td>{record.title}</td><td>{record.vessel}</td><td>{workflow(record)}</td>
              <td>{stamp(action, action?.[1])}</td>
              <td>{progress(record)}<div className="text-[10px] text-text2">{DataService.stepAt(record)[1]} · {roleName(roleAt(record))}</div></td>
              <td>{view(record)}</td>
            </tr>
          );
        }}
      />

      <div className="grid gap-3.5 xl:grid-cols-2">
        <InboxSection title="With other QHSE portals" items={otherPortals} emptyLabel="None"
          headers={['Ref', 'Record', 'Now with', 'Status', 'Action']}
          renderRow={(record) => (
            <tr key={record.id}>
              <td>{reference(record)}</td><td>{record.title}</td><td>{roleName(roleAt(record))}</td>
              <td>{progress(record)}</td><td>{view(record)}</td>
            </tr>
          )}
        />
        <InboxSection title="With roles that have no portal" items={external} emptyLabel="None"
          actions={<span className="text-[11px] text-text2">Demo: simulate their response</span>}
          headers={['Ref', 'Record', 'Waiting on', 'Action']}
          renderRow={(record) => (
            <tr key={record.id}>
              <td>{reference(record)}</td><td>{record.title}</td>
              <td>{roleName(roleAt(record))}<div className="text-[10px] text-text2">{DataService.stepAt(record)[1]}</div></td>
              <td className="whitespace-nowrap"><button type="button" className={buttonClass} onClick={() => simulate(record)}>Simulate</button>{' '}{view(record)}</td>
            </tr>
          )}
        />
      </div>

      <InboxSection title={`Completed — I took part (${completed.length})`}
        actions={<div className="flex flex-wrap gap-2">
          <InboxSearch label="Search completed records" query={completedQuery} onChange={setCompletedQuery} />
          <button type="button" className={buttonClass} onClick={reset}>Reset demo data</button>
        </div>}
        items={search(completed, completedQuery)} emptyLabel="None yet"
        headers={['Ref', 'Record', 'Vessel', 'Workflow', 'Outcome', 'My last action', 'Action']}
        renderRow={(record) => {
          const action = myLastAction(record);
          return (
            <tr key={record.id}>
              <td>{reference(record)}</td><td>{record.title}</td><td>{record.vessel}</td><td>{workflow(record)}</td>
              <td className={record.status === 'Closed' ? 'text-success' : 'text-danger'}>{outcome(record)}</td>
              <td>{stamp(action, action?.[1])}</td><td>{view(record)}</td>
            </tr>
          );
        }}
      />
    </div>
  );
}
