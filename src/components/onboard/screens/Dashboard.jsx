/**
 * First screen of every on-board position, in the standard dashboard layout: what
 * needs attention, what waits on me, what I start most often.
 */
import React from 'react';
import { DashboardPage, DashboardSection } from '../../../ui';
import { Button, ButtonRow, RecordTable } from '../../risk/parts';
import { badgeColumn, textColumn, useRecordColumns } from '../../risk/recordColumns';
import { roleLabel } from '../../risk/roles';
import { dayFromToday, formatDate, isOpen, isOverdue, isWithinDays, stepLabel, timeLeft } from '../../risk/rules';
import { useWorkspace } from '../../risk/workspaceContext';
import { stepFormOf } from '../forms';
import { FIT } from '../forms/options';
import { FITTER, MEDIC, SAFETY_OFFICER, WELDER } from '../roles';
import {
  checkState, EXPIRES_SOON_DAYS, firstExpiry, isPermitActive, medicineProblems, medicineState, needsCheck, PERMIT_STEP, usableStock,
} from '../rules';
import { JOB_COLUMNS, onboardButtons, PERMIT_COLUMNS } from './recordActions';

const PERMIT = { form: 'permit-request', label: 'Request permit' };
const HAZARD = { form: 'hazard-report', label: 'Report unsafe condition' };
const report = (reportType) => ({ form: 'qhse-report', label: reportType, preset: { reportType } });

const SHORTCUTS = {
  [FITTER]: [PERMIT, HAZARD, report('Near miss'), report('Equipment / safety defect')],
  [WELDER]: [PERMIT, HAZARD, report('Near miss')],
  [SAFETY_OFFICER]: [{ opens: 'permits', label: 'Permits to check' }, HAZARD, report('Drill report'), report('Toolbox talk')],
  [MEDIC]: [{ form: 'consultation', label: 'New consultation' }, HAZARD, report('Incident')],
};

/** `opens` is the screen behind the number. */
const stat = (label, value, hint, opens) => ({ id: label, label, value, hint, opens });
const count = (list, test) => list.filter(test).length;

const openJobs = (model) => model.ofWorkflow('WF-JOB').filter(model.isMine);

function workshopStats(model) {
  const permits = model.ofWorkflow('WF-PTW');
  const jobs = openJobs(model);
  return [
    stat('Open jobs', jobs.length, `${count(jobs, ({ data }) => data.dueOn <= dayFromToday())} due today`, 'jobs'),
    stat('My permits active', count(permits, isPermitActive), `${count(permits, (r) => isOpen(r) && [PERMIT_STEP.check, PERMIT_STEP.sign].includes(r.step))} not issued yet`, 'permits'),
  ];
}

const STATS = {
  [FITTER]: (model) => [
    ...workshopStats(model),
    stat('Workshop checks due', count(model.workshopEquipment, needsCheck), 'Due, overdue or failed', 'workshop'),
  ],
  [WELDER]: (model) => [
    ...workshopStats(model),
    stat('Gas cylinders full', count(model.cylinders, ({ state }) => state === 'Full'), `${count(model.cylinders, ({ state }) => state === 'Empty')} empty`, 'cylinders'),
    stat('Consumables low', count(model.consumables, (item) => item.quantity < item.minimum), 'Below minimum', 'consumables'),
  ],
  [SAFETY_OFFICER]: (model) => {
    const permits = model.ofWorkflow('WF-PTW').filter(isOpen);
    return [
      stat('Permits to check', count(permits, ({ step }) => step === PERMIT_STEP.check), `${count(permits, ({ step }) => step === PERMIT_STEP.sign)} to sign, ${count(permits, ({ step }) => step === PERMIT_STEP.close)} to close`, 'permits'),
      stat('Active permits', count(permits, isPermitActive), 'Work in progress', 'permits'),
      stat('LSA / FFA overdue', count(model.safetyEquipment, (item) => ['Overdue', 'Failed'].includes(checkState(item).label)), 'Overdue or failed', 'lsa'),
      stat('Unsafe conditions', count(model.ofWorkflow('WF-HAZ'), isOpen), 'Not fixed yet', 'hazards'),
      stat('Injury notices', count(model.ofWorkflow('WF-INJ'), isOpen), 'To acknowledge', 'injuries'),
    ];
  },
  [MEDIC]: (model) => {
    const consultations = model.ofWorkflow('WF-MED').filter(isOpen);
    return [
      stat('Follow-ups', consultations.length, `${count(consultations, ({ data }) => data.followUpOn <= dayFromToday())} due today`, 'consultations'),
      stat('Off / light duty', count(consultations, ({ data }) => data.fitness !== FIT), '', 'consultations'),
      stat('Medicines to act on', count(model.medicines, (item) => medicineProblems(item).length), 'Low, expired or expiring', 'medicine-chest'),
      stat('Medical certificates', count(model.crew, ({ medicalExpiresOn, medicalRenewal }) => !medicalRenewal && isWithinDays(medicalExpiresOn, EXPIRES_SOON_DAYS)), `Expire within ${EXPIRES_SOON_DAYS} days`, 'medical-fitness'),
    ];
  },
};

/** The one list this position looks at most. */
function MainList({ model }) {
  const { reference, step } = useRecordColumns();
  if (model.me.role === MEDIC) {
    return (
      <DashboardSection title="Medicines to act on">
        <RecordTable
          title="Medicines to act on"
          rows={model.medicines.filter((item) => medicineProblems(item).length)}
          emptyMessage="All OK"
          columns={[
            { key: 'name', label: 'Medicine' },
            textColumn('usable', 'Usable stock', (item) => `${usableStock(item)} ${item.unit}`),
            { key: 'minimum', label: 'Minimum' },
            textColumn('expiry', 'First expiry', (item) => formatDate(firstExpiry(item))),
            badgeColumn('state', 'Status', medicineState),
          ]}
        />
      </DashboardSection>
    );
  }
  if (model.me.role === SAFETY_OFFICER) {
    const { type, location, by, valid, state } = PERMIT_COLUMNS;
    return (
      <DashboardSection title="Issued permits">
        <RecordTable
          title="Issued permits"
          rows={model.ofWorkflow('WF-PTW').filter((record) => isOpen(record) && record.step === PERMIT_STEP.work)}
          emptyMessage="No issued permits"
          columns={[reference, type, location, by, valid, state, onboardButtons]}
        />
      </DashboardSection>
    );
  }
  return (
    <DashboardSection title="My jobs">
      <RecordTable title="My jobs" rows={openJobs(model)} emptyMessage="No open jobs" columns={[reference, ...JOB_COLUMNS, step, onboardButtons]} />
    </DashboardSection>
  );
}

export default function OnboardDashboard({ goTo }) {
  const { model, openForm, openRecord } = useWorkspace();
  const { me, vessel, waitingOnMe } = model;
  const act = (record) => {
    const form = stepFormOf(record);
    return form ? openForm(form, { record }) : openRecord(record.id);
  };
  const stats = [
    stat('Waiting on me', waitingOnMe.length, `${count(waitingOnMe, isOverdue)} overdue`, 'inbox'),
    ...STATS[me.role](model),
  ];

  return (
    <DashboardPage
      title={roleLabel(me.role)}
      subtitle={[me.name, vessel.name, vessel.voyage].filter(Boolean).join(' · ')}
      updatedAt={model.loadedAt}
      stats={stats.map(({ opens, ...item }) => ({ ...item, onClick: () => goTo(opens) }))}
      actionsTitle="Waiting on me"
      actions={waitingOnMe.map((record) => ({
        id: record.id,
        title: stepLabel(record),
        meta: `${record.id} · ${record.title}`,
        due: record.dueAt ? timeLeft(record).label : undefined,
        severity: isOverdue(record) || /High/.test(record.data.severity) ? 'high' : undefined,
        onClick: () => act(record),
      }))}
    >
      <DashboardSection title="Start">
        <ButtonRow>
          {SHORTCUTS[me.role].map(({ form, label, preset, opens }, index) => (
            <Button key={label} primary={index === 0} icon={opens ? 'fa-arrow-right' : 'fa-plus'} onClick={() => (opens ? goTo(opens) : openForm(form, { preset }))}>{label}</Button>
          ))}
        </ButtonRow>
      </DashboardSection>
      <MainList model={model} />
    </DashboardPage>
  );
}
