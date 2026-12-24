/**
 * Off-hire & Delays: every vessel that stands still, from the first hour until the
 * cause is dealt with. Operations confirms the times, because they decide what the
 * charterers may deduct. Technical causes then go to the Technical Director.
 *
 * WHY it is raised at once and not at the end: the Fleet Director and the Managing
 * Director see it while the vessel is still stopped.
 */
import React from 'react';
import { Field, TextArea, TextInput } from '../client-admin/parts';
import RecordsScreen from './RecordsScreen';
import { cell, Choice, openCell, VesselPicker, YES_NO } from './fields';
import { CAUSES, durationText, EVENT_TYPES, hoursStopped, labelOf, offHireBody, offHireProblems } from './managementRules';

/** Offers the button only to these; the server has the same list (management/workflows.ts). */
const RAISERS = ['ops-manager', 'tech-director', 'assist-technical-manager', 'tech-superintendent', 'marine-superintendent', 'port-captain', 'port-engineer'];

const TABS = [{ id: 'open', label: 'Open' }, { id: 'done', label: 'Closed' }];
const dateTime = (iso) => (iso ? new Date(iso).toLocaleString() : '');

const COLUMNS = [
  { key: 'ref', label: 'Reference', ...openCell((r) => r.ref) },
  { key: 'vessel', label: 'Vessel', ...cell((r) => r.vesselName) },
  { key: 'type', label: 'Type', ...cell((r) => labelOf(EVENT_TYPES, r.data.eventType)) },
  { key: 'cause', label: 'Cause', ...cell((r) => labelOf(CAUSES, r.data.cause)) },
  { key: 'started', label: 'Stopped at', ...cell((r) => dateTime(r.data.startedAt)) },
  { key: 'ended', label: 'Back in service', ...cell((r) => dateTime(r.data.endedAt) || 'Still stopped') },
  { key: 'lost', label: 'Time lost', align: 'right', ...cell((r) => durationText(hoursStopped(r))) },
  { key: 'with', label: 'With', ...cell((r) => r.owner?.name || r.owner?.roleName) },
];

function Form({ values: v, set }) {
  return (
    <>
      <VesselPicker label="Vessel" value={v.vesselId} onChange={set('vesselId')} />
      <Choice label="Type" options={EVENT_TYPES} value={v.eventType} onChange={set('eventType')} />
      <div className="sm:col-span-2"><Choice label="Cause" options={CAUSES} value={v.cause} onChange={set('cause')} /></div>
      <Field label="Stopped at" hint="Your local time"><TextInput type="datetime-local" value={v.startedAt} onChange={set('startedAt')} /></Field>
      <Field label="Place"><TextInput value={v.place} onChange={set('place')} maxLength={200} /></Field>
      <Field label="What happened"><TextArea rows={3} value={v.description} onChange={set('description')} /></Field>
      <Choice label="Charterers informed" options={YES_NO} value={v.charterersInformed} onChange={set('charterersInformed')} />
    </>
  );
}

function figures(rows) {
  const of = (type) => rows.filter((r) => r.data.eventType === type);
  const lost = (list) => durationText(list.reduce((sum, r) => sum + hoursStopped(r), 0));
  const stopped = rows.filter((r) => !r.data.endedAt).length;
  return [
    { label: 'Still stopped', value: stopped, tone: stopped ? 'danger' : undefined },
    { label: 'Off-hire time', value: lost(of('off-hire')), detail: 'All vessels in this list' },
    { label: 'Delay time', value: lost(of('delay')), detail: 'Still on hire' },
    { label: 'Charterers not informed', value: rows.filter((r) => !r.data.charterersInformed).length },
  ];
}

export default function OffHireScreen({ showSignOut }) {
  return (
    <RecordsScreen
      title="Off-hire & Delays"
      subtitle="Every vessel that stands still, from the first hour until the cause is dealt with"
      intro="Sign in with your new DexCentral login to report or follow a stopped vessel."
      workflow="OFH"
      raisers={RAISERS}
      tabs={TABS}
      columns={COLUMNS}
      newLabel="Report a stopped vessel"
      start={{}}
      Form={Form}
      problems={offHireProblems}
      body={offHireBody}
      figures={figures}
      empty="No vessels in this list"
      showSignOut={showSignOut}
    />
  );
}
