import React, { useState } from 'react';
import { WF, RL, PORTAL_ROLES } from '../shared/constants/data';
import { DataService, useSafetyAssistantDataStore } from '../shared/services/DataService';
import { ActivityTable } from './SchedRoot';

const short = (text, length) => String(text || '').length > length ? String(text).slice(0, length - 1) + '…' : text;
const roleName = (role) => RL[role] || role || '—';

function Badge({ children, color = 'gray' }) {
  return <span className={`sa-inbox-badge sa-inbox-badge-${color}`}>{children}</span>;
}

function Card({ title, icon, children, controls, label }) {
  return <section aria-label={label || title} className="sa-inbox-card min-w-0">
    <div className="sa-inbox-card-heading"><h3>{icon && <i className={`fa-solid ${icon} mr-1.5 text-brand`} aria-hidden="true" />}{title}</h3>{controls}</div>
    {children}
  </section>;
}

export function LiveInboxScreen({ currentRole, onAct, onShowTrail, onToast }) {
  useSafetyAssistantDataStore((state) => state.revision);
  const [progressSearch, setProgressSearch] = useState('');
  const [completedSearch, setCompletedSearch] = useState('');
  const records = DataService.listRecords().filter((record) => record.status !== 'Draft');
  const drafts = DataService.listRecords().filter((record) => record.status === 'Draft' && record.by === currentRole);
  const open = records.filter((record) => DataService.isOpen(record));
  const mine = open.filter((record) => DataService.roleAt(record) === currentRole);
  const team = open.filter((record) => DataService.roleAt(record) !== currentRole && PORTAL_ROLES.includes(DataService.roleAt(record)));
  const external = open.filter((record) => !PORTAL_ROLES.includes(DataService.roleAt(record)));
  const participated = (record) => record.by === currentRole || (record.hist || []).some((entry) => entry[0] === currentRole);
  const myOpen = open.filter((record) => DataService.roleAt(record) !== currentRole && participated(record));
  const completed = records.filter((record) => !DataService.isOpen(record) && participated(record));
  const closedCount = records.filter((record) => !DataService.isOpen(record)).length;
  const matches = (record, search) => !search.trim() || [record.id, record.title, record.vessel, WF[record.wf]?.short,
    DataService.recordStatus(record), DataService.stepAt(record)[1], roleName(DataService.roleAt(record)),
    ...(record.hist || []).flat()].join(' ').toLowerCase().includes(search.trim().toLowerCase());
  const reference = (record) => <button type="button" className="font-semibold text-brand-light underline decoration-dotted underline-offset-[3px]" onClick={() => onShowTrail(record.id)}>{record.id}</button>;
  const view = (record) => <button type="button" className="sa-inbox-button" onClick={() => onShowTrail(record.id)}><i className="fa-solid fa-folder-open" aria-hidden="true" /> View</button>;
  const last = (record, own = false) => {
    const history = (record.hist || []).filter((entry) => own ? entry[0] === currentRole : entry[0] !== 'SYS');
    const entry = history[history.length - 1] || (!own && record.hist?.[0]);
    return entry ? <>{own ? short(entry[1], 52) : roleName(entry[0])}<div className="mt-0.5 text-[10px] text-text2">{entry[2]}</div></> : '—';
  };
  const status = (record, details = false) => <>
    {record.status === 'Returned' && <Badge color="gold">Returned</Badge>}{' '}
    <Badge color={!DataService.isOpen(record) ? record.status === 'Closed' ? 'green' : 'red' : 'blue'}>
      {!DataService.isOpen(record) ? DataService.recordStatus(record) : `Step ${record.idx + 1}/${WF[record.wf]?.steps.length || '?'}`}
    </Badge>
    {details && <div className="mt-0.5 text-[10px] text-text2">{short(DataService.stepAt(record)[1].split(' — ')[0], 34)} · {roleName(DataService.roleAt(record))}</div>}
  </>;
  const search = (value, setter, label) => <div className="flex max-w-[260px] items-center gap-2 rounded-[7px] border border-border bg-card2 px-3 py-[7px] text-xs text-text2"><i className="fa-solid fa-search" aria-hidden="true" /><input className="min-w-0 w-full bg-transparent text-text outline-none" aria-label={label} placeholder="Search ref, record, vessel…" value={value} onChange={(event) => setter(event.target.value)} /></div>;
  const table = (items, headers, renderRow, emptyLabel) => <ActivityTable items={items} headers={headers} renderRow={renderRow} emptyColSpan={headers.length} emptyLabel={emptyLabel} />;
  const simulate = (record) => {
    if (!DataService.simulateStep(record.id)) return;
    const updated = DataService.getRecord(record.id);
    onToast?.(`Simulated response for ${record.id} → now with ${DataService.isOpen(updated) ? roleName(DataService.roleAt(updated)) : 'Closed'}`);
  };
  const cards = [
    ['Waiting on me', mine.length, roleName(currentRole), 'text-brand-light'],
    ['With other QHSE portals', team.length, 'Safety & QHSE Division roles'],
    ['No portal (simulated)', external.length, 'Finance, MD, Technical, external'],
    ['Closed by flow', closedCount, 'All portals', 'text-success'],
  ];

  return <div id="s-inbox" className="animate-[fadeIn_0.15s_ease-in-out]">
    <div className="mb-[18px]"><h2 className="text-lg font-extrabold text-text-strong">Live Inbox</h2><p className="mt-0.5 text-[11.5px] text-text2">Steps routed to you by the workflows. Click a reference for its audit trail.</p></div>
    <div className="mb-[18px] flex flex-wrap gap-3.5" aria-label="Inbox summary">{cards.map(([label, count, note, color]) => <div className="relative min-w-[150px] flex-1 rounded-xl border border-border bg-card px-4 py-4 pl-[22px] before:absolute before:bottom-2.5 before:left-0 before:top-2.5 before:w-1 before:rounded-r before:bg-brand" key={label}>
      <div className="text-[10px] font-semibold uppercase tracking-[0.5px] text-text2">{label}</div><div className={`my-1 text-[26px] font-extrabold leading-[1.15] ${color || 'text-text-strong'}`}>{count}</div><div className="text-[10.5px] text-text2">{note}</div>
    </div>)}</div>

    <Card title="Waiting on me" label="Waiting on me records" icon="fa-inbox" controls={<span className="text-[11px] text-text2">Updates live when another portal acts</span>}>
      {table(mine, ['Ref', 'Record', 'Vessel', 'Workflow', 'My step', 'From', 'SLA', 'Action'], (record) => <tr key={record.id}>
        <td>{reference(record)}</td><td>{record.title}</td><td>{record.vessel}</td><td>{WF[record.wf]?.short}</td><td><Badge color="brand">{DataService.stepAt(record)[1]}</Badge>{record.status === 'Returned' && <Badge color="gold">Returned</Badge>}</td><td>{last(record)}</td><td><Badge>{DataService.stepAt(record)[2]}</Badge></td><td><button type="button" className="sa-inbox-button sa-inbox-button-primary" onClick={() => onAct(record.id)}>Act</button></td>
      </tr>, 'Nothing waiting on you')}
    </Card>

    <Card title={`Submitted / acted on by me — in progress (${myOpen.length})`} label="My records in progress" icon="fa-paper-plane" controls={search(progressSearch, setProgressSearch, 'Search my in-progress records')}>
      {table(myOpen.filter((record) => matches(record, progressSearch)), ['Ref', 'Record', 'Vessel', 'Workflow', 'My last action', 'Now', 'Action'], (record) => <tr key={record.id}>
        <td>{reference(record)}</td><td title={record.title}>{short(record.title, 46)}</td><td>{record.vessel}</td><td>{WF[record.wf]?.short}</td><td>{last(record, true)}</td><td>{status(record, true)}</td><td>{view(record)}</td>
      </tr>, progressSearch ? 'No matching records' : 'Nothing submitted by you is in progress')}
    </Card>

    <div className="grid min-w-0 grid-cols-1 gap-3.5 xl:grid-cols-2">
      <Card title="With other QHSE portals">
        {table(team, ['Ref', 'Record', 'Now with', 'Status', 'Action'], (record) => <tr key={record.id}>
          <td>{reference(record)}</td><td title={record.title}>{short(record.title, 34)}</td><td><Badge color="purple">{roleName(DataService.roleAt(record))}</Badge></td><td>{status(record)}</td><td>{view(record)}</td>
        </tr>, 'None')}
      </Card>
      <Card title="With roles that have no portal" controls={<Badge>Demo: simulate their response</Badge>}>
        {table(external, ['Ref', 'Record', 'Waiting on', 'Action'], (record) => <tr key={record.id}>
          <td>{reference(record)}</td><td title={record.title}>{short(record.title, 30)}</td><td><Badge>{roleName(DataService.roleAt(record))}</Badge><div className="mt-0.5 text-[10px] text-text2">{DataService.stepAt(record)[1]}</div></td><td className="whitespace-nowrap"><button type="button" className="sa-inbox-button" onClick={() => simulate(record)}><i className="fa-solid fa-forward" aria-hidden="true" /> Simulate</button>{' '}{view(record)}</td>
        </tr>, 'None')}
      </Card>
    </div>

    <Card title={`Completed — I took part (${completed.length})`} label="My completed records" icon="fa-box-archive" controls={<div className="flex flex-wrap items-center gap-2">{search(completedSearch, setCompletedSearch, 'Search my completed records')}<button type="button" className="sa-inbox-button" onClick={() => { DataService.resetDemo(); onToast?.('Demo data reset'); }}><i className="fa-solid fa-rotate" aria-hidden="true" /> Reset demo data</button></div>}>
      {table(completed.filter((record) => matches(record, completedSearch)), ['Ref', 'Record', 'Vessel', 'Workflow', 'Outcome', 'My last action', 'Action'], (record) => <tr key={record.id}>
        <td>{reference(record)}</td><td>{record.title}</td><td>{record.vessel}</td><td>{WF[record.wf]?.short}</td><td>{status(record)}</td><td>{last(record, true)}</td><td>{view(record)}</td>
      </tr>, completedSearch ? 'No matching records' : 'None yet')}
    </Card>

    {drafts.length > 0 && <Card title={`My drafts (${drafts.length})`} label="My draft records" icon="fa-file-pen">
      {table(drafts, ['Ref', 'Record', 'Vessel', 'Action'], (record) => <tr key={record.id}><td>{reference(record)}</td><td>{record.title}</td><td>{record.vessel}</td><td><button type="button" className="sa-inbox-button" onClick={() => onAct(record.id)}>Resume draft</button></td></tr>, 'No drafts')}
    </Card>}
  </div>;
}
