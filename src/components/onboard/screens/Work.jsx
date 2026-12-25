/** On-board work: inbox, job cards, permits, unsafe conditions, injury notices and QHSE reports. */
import React from 'react';
import { Button, ButtonRow, Card, Figures, Note, RecordTable, Screen } from '../../risk/parts';
import LiveInboxScreen from '../../../features/inbox/LiveInboxScreen';
import { badgeColumn, textColumn, useRecordColumns } from '../../risk/recordColumns';
import { formatDate, isOpen } from '../../risk/rules';
import { useWorkspace } from '../../risk/workspaceContext';
import { checkState, isPermitActive, nextDueOf, PERMIT_STEP } from '../rules';
import { MEDIC, QHSE_REPORTS, SAFETY_OFFICER, WELDER } from '../roles';
import { isLong, JOB_COLUMNS, onboardButtons, PERMIT_COLUMNS } from './recordActions';

/**
 * Work on board that waits on me, and below it the Live Inbox that all portals share.
 *
 * WHY two lists: the shared inbox holds forms and what I raised, for ship and
 * office. The server does not put permits, jobs and notices in it yet. With sample
 * data it is left out, because it is always live and the page says that it is not.
 */
export function OnboardInboxScreen() {
  const { model, isSample } = useWorkspace();
  const { reference, workflow, title, step, timeLeft } = useRecordColumns();
  const requested = model.ofWorkflow('WF-PTW').filter(({ raisedBy }) => raisedBy.id === model.me.id);
  const { type, location, valid, state } = PERMIT_COLUMNS;
  return (
    <Screen title="On-board work" subtitle="Everything on board that waits on you, earliest due first. Updates from the other portals.">
      <Card title={`Waiting on me (${model.waitingOnMe.length})`}>
        <RecordTable
          title="Live inbox"
          rows={model.waitingOnMe}
          searchable
          emptyMessage="Nothing waits on you"
          columns={[
            reference,
            workflow,
            { ...title, label: 'Detail' },
            textColumn('from', 'From', ({ raisedBy }) => raisedBy.name),
            step,
            { ...timeLeft, label: 'Due' },
            onboardButtons,
          ]}
        />
      </Card>
      {model.me.role === MEDIC ? null : (
        <Card title="Permits I requested">
          <RecordTable title="Permits I requested" rows={requested} columns={[reference, type, location, valid, state, onboardButtons]} />
        </Card>
      )}
      {isSample ? null : <LiveInboxScreen />}
    </Screen>
  );
}

/** The shared inbox works without the on-board data, so it stays open while that is not connected. */
export function InboxWithoutWorkspace() {
  return (
    <>
      <LiveInboxScreen />
      <Note>Permits, jobs and injury notices are not connected to the server yet, so they are not in this list.</Note>
    </>
  );
}

export function JobsScreen() {
  const { model, openForm } = useWorkspace();
  const { reference, step, status } = useRecordColumns();
  return (
    <Screen
      title="Job Cards"
      subtitle="From the 2nd Engineer's work orders in TechDex PMS. Tell the engineer which spares you need when you complete a job."
      actions={<Button primary icon="fa-plus" onClick={() => openForm('job-record')}>Record job</Button>}
    >
      <Card title="My job cards">
        <RecordTable
          title="My job cards"
          rows={model.ofWorkflow('WF-JOB')}
          searchable
          emptyMessage="No jobs"
          columns={[reference, ...JOB_COLUMNS, step, status, onboardButtons]}
        />
      </Card>
    </Screen>
  );
}

export function PermitsScreen() {
  const { model, openForm, can } = useWorkspace();
  const { reference } = useRecordColumns();
  const permits = model.ofWorkflow('WF-PTW');
  const isRegister = model.me.role === SAFETY_OFFICER;
  const at = (step) => permits.filter((record) => isOpen(record) && record.step === step).length;
  const { type, job, location, by, valid, gas, signed, state } = PERMIT_COLUMNS;
  const title = { [SAFETY_OFFICER]: 'Permit to Work Register', [WELDER]: 'Hot Work Permits' }[model.me.role] || 'Permits to Work';
  return (
    <Screen
      title={title}
      subtitle={isRegister ? 'Gas test and safety checks, then the signature of the Chief Engineer or the Master. Inspection before every closure.' : 'Do not start work until the permit shows "Issued".'}
      actions={can('permit-request') ? <Button primary icon="fa-plus" onClick={() => openForm('permit-request')}>Request permit</Button> : null}
    >
      {isRegister ? (
        <Figures
          items={[
            { label: 'To check', value: at(PERMIT_STEP.check), detail: 'Waiting for the gas test' },
            { label: 'To sign', value: at(PERMIT_STEP.sign), detail: 'With the Chief Engineer or Master' },
            { label: 'Active', value: permits.filter(isPermitActive).length, detail: 'Work in progress' },
            { label: 'To close', value: at(PERMIT_STEP.close), detail: 'Handed back' },
            { label: 'Closed', value: permits.filter(({ status }) => status === 'Closed').length },
          ]}
        />
      ) : null}
      <Card title={isRegister ? 'All permits' : 'My permits'}>
        <RecordTable
          title={title}
          rows={permits}
          searchable
          emptyMessage="No permits"
          columns={[reference, type, job, location, ...(isRegister ? [by] : []), valid, gas, signed, state, onboardButtons]}
        />
      </Card>
    </Screen>
  );
}

export function HazardsScreen() {
  const { model, openForm } = useWorkspace();
  const { reference, step, status } = useRecordColumns();
  const isRegister = model.me.role === SAFETY_OFFICER;
  return (
    <Screen
      title="Unsafe Conditions"
      subtitle="Hazards that must be fixed on board. They stay open until the Safety Officer has verified the fix."
      actions={<Button primary icon="fa-plus" onClick={() => openForm('hazard-report')}>Report unsafe condition</Button>}
    >
      <Card title={isRegister ? 'Reported on board' : 'Reported by me'}>
        <RecordTable
          title="Unsafe conditions"
          rows={model.ofWorkflow('WF-HAZ')}
          searchable
          columns={[
            reference,
            textColumn('what', 'What', ({ data }) => data.what),
            textColumn('location', 'Location', ({ data }) => data.location),
            badgeColumn('severity', 'Severity', ({ data }) => ({ label: data.severity, tone: /High/.test(data.severity) ? 'danger' : undefined })),
            textColumn('by', 'Reported by', ({ raisedBy }) => raisedBy.name),
            textColumn('target', 'Target', ({ data }) => formatDate(data.targetOn)),
            step,
            status,
            onboardButtons,
          ]}
        />
      </Card>
    </Screen>
  );
}

export function InjuriesScreen() {
  const { model } = useWorkspace();
  const { reference, status } = useRecordColumns();
  return (
    <Screen
      title="Injury Notices"
      subtitle={
        model.me.role === MEDIC
          ? 'Sent to the Safety Officer with fitness for duty only. The medical record stays in your portal.'
          : "From the Ship's Medic. Fitness for duty only; medical details are confidential to the Medic."
      }
    >
      <Card title="Injury / illness notices">
        <RecordTable
          title="Injury and illness notices"
          rows={model.ofWorkflow('WF-INJ')}
          searchable={isLong(model.ofWorkflow('WF-INJ'))}
          columns={[
            reference,
            textColumn('crew', 'Crew member', ({ data }) => data.patientName),
            textColumn('date', 'Date', ({ data }) => formatDate(data.happenedOn)),
            textColumn('work', 'Work-related', ({ data }) => data.workRelated),
            textColumn('fitness', 'Fitness', ({ data }) => data.fitness),
            textColumn('days', 'Days', ({ data }) => data.days || '—'),
            textColumn('qhse', 'QHSE reference', ({ data }) => data.qhseReference),
            status,
            onboardButtons,
          ]}
        />
      </Card>
    </Screen>
  );
}

export function QhseReportsScreen() {
  const { model, openForm } = useWorkspace();
  const { reference, step, status, buttons } = useRecordColumns();
  const { me, drills } = model;
  return (
    <Screen title="QHSE Reports" subtitle="Reports to the Master and the office. Follow what happens with them below.">
      <Card title="New report">
        <ButtonRow>
          {QHSE_REPORTS[me.role].map((reportType) => (
            <Button key={reportType} icon="fa-plus" onClick={() => openForm('qhse-report', { preset: { reportType } })}>{reportType}</Button>
          ))}
        </ButtonRow>
      </Card>
      <Card title="My reports">
        <RecordTable
          title="My QHSE reports"
          rows={model.ofWorkflow('WF-QHS')}
          emptyMessage="No reports yet"
          columns={[
            reference,
            textColumn('type', 'Report', ({ data }) => data.reportType),
            textColumn('date', 'Date', ({ data }) => formatDate(data.happenedOn)),
            textColumn('location', 'Place', ({ data }) => data.location),
            textColumn('about', 'About', ({ data }) => data.about || '—'),
            step,
            status,
            buttons,
          ]}
        />
      </Card>
      {drills.length ? (
        <Card title="Drill & training plan">
          <RecordTable
            title="Drill and training plan"
            rows={drills}
            columns={[
              { key: 'name', label: 'Drill / training' },
              { key: 'frequency', label: 'Frequency' },
              textColumn('last', 'Last', ({ lastDone }) => formatDate(lastDone)),
              textColumn('next', 'Next due', (drill) => formatDate(nextDueOf(drill))),
              badgeColumn('state', 'Status', checkState),
            ]}
          />
        </Card>
      ) : null}
    </Screen>
  );
}
