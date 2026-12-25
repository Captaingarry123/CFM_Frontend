/** Buttons and columns that several on-board screens use for records. */
import React from 'react';
import { Button } from '../../risk/parts';
import { badgeColumn, buttonsColumn, RecordButtons, textColumn } from '../../risk/recordColumns';
import { roleLabel } from '../../risk/roles';
import { formatDate, formatTime, isOpen, stepLabel } from '../../risk/rules';
import { useWorkspace } from '../../risk/workspaceContext';
import { canSignPermit, canStopPermit } from '../forms/permitForms';
import { FITTER, SAFETY_OFFICER, WELDER } from '../roles';
import { ENCLOSED_SPACE, HOT_WORK, permitState } from '../rules';

const isEnclosed = (area) => /double bottom|tank|duct/i.test(area);

/** Starts a QHSE report from the record it is about, with what is already known filled in. */
function reportOn(record, me) {
  const { data, workflow, id } = record;
  if (workflow === 'WF-INJ' && data.workRelated === 'Yes') return { reportType: 'Incident', about: id, people: data.patientName };
  // The patient is not named: the report goes to the Master and the office, the record does not.
  if (workflow === 'WF-MED' && data.workRelated === 'Yes') return { reportType: 'Incident', about: id };
  if (workflow === 'WF-HAZ' && me.role === SAFETY_OFFICER) {
    return { reportType: 'Safety observation', about: id, location: data.location, description: data.what };
  }
  return null;
}

/** The step of the record plus what else this position may do with it. */
export function OnboardButtons({ record }) {
  const { model, openForm } = useWorkspace();
  const { me } = model;
  const isMyJob = record.workflow === 'WF-JOB' && model.isMine(record) && [FITTER, WELDER].includes(me.role);
  const needsPermit = isMyJob && (record.data.hotWork === 'Yes' || isEnclosed(record.data.area));
  const permit = {
    permitType: isEnclosed(record.data.area || '') ? ENCLOSED_SPACE : HOT_WORK, job: record.data.title, location: record.data.area,
  };
  const report = record.data.qhseReference ? null : reportOn(record, me);
  return (
    <>
      <RecordButtons record={record} actLabel={stepLabel(record)} />
      {isMyJob ? <Button small icon="fa-pen" onClick={() => openForm('job-progress', { record })}>Progress</Button> : null}
      {needsPermit ? (
        <Button small icon="fa-file-signature" onClick={() => openForm('permit-request', { preset: permit })}>Request permit</Button>
      ) : null}
      {me.role === SAFETY_OFFICER && canSignPermit(record) ? (
        <Button small icon="fa-signature" onClick={() => openForm('permit-sign', { record })}>{`${roleLabel(record.owner.role)} signs here`}</Button>
      ) : null}
      {me.role === SAFETY_OFFICER && canStopPermit(record) ? (
        <Button small icon="fa-hand" onClick={() => openForm('permit-stop', { record })}>Stop work</Button>
      ) : null}
      {report && isOpen(record) ? (
        <Button small icon="fa-shield-halved" onClick={() => openForm('qhse-report', { preset: report })}>Report to QHSE</Button>
      ) : null}
    </>
  );
}

/** A list gets a search box once it no longer fits at a glance. */
export const isLong = (rows) => rows.length > 4;

export const onboardButtons = buttonsColumn((record) => <OnboardButtons record={record} />);

const validity = ({ data }) => `${formatTime(data.validFrom)} – ${formatTime(data.validTo)}`;
export const PERMIT_COLUMNS = {
  type: textColumn('permitType', 'Type', ({ data }) => data.permitType),
  job: textColumn('job', 'Job', ({ data }) => data.job),
  location: textColumn('location', 'Location', ({ data }) => data.location),
  by: textColumn('by', 'Requested by', ({ raisedBy }) => raisedBy.name),
  valid: textColumn('valid', 'Valid', validity),
  gas: textColumn('gas', 'O2 / LEL', ({ data }) => (data.oxygen ? `${data.oxygen}% / ${data.flammable}%` : '—')),
  signed: textColumn('signed', 'Signed by', ({ data }) => data.signature?.name),
  state: badgeColumn('state', 'Permit', permitState),
};

export const JOB_COLUMNS = [
  textColumn('title', 'Job', ({ data }) => data.title),
  textColumn('area', 'Area', ({ data }) => data.area),
  textColumn('workOrder', 'PMS work order', ({ data }) => data.workOrder),
  textColumn('dueOn', 'Due', ({ data }) => formatDate(data.dueOn)),
  textColumn('hotWork', 'Hot work', ({ data }) => data.hotWork),
];
