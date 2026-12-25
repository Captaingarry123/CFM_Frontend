/**
 * One job: what to do, how it was done, and the steps this person may take.
 * The server says which steps (`job.may`); who did it is whoever is signed in.
 */
import React, { useState } from 'react';
import FileField from '../../../../features/files/FileField';
import FileLinks from '../../../../features/files/FileLinks';
import { openForm } from '../../../../features/forms/formDialogs';
import { evidenceOf } from '../../../../services/v2/filesApi';
import { getJob, takeJobStep } from '../../../../services/v2/maintenanceApi';
import TechDexModal, { ModalFooter, ModalHeader } from '../components/shared';
import { useLivePms, useLoaded, useSend } from './livePms';
import { addDays, dayText, departmentName, dueLines, filled, hoursText, intervalText, numberOrNull, PRIORITIES, RESULTS, STATES, today } from './liveRules';
import { Ask, FormWindow, Info, Problem, useAnswers } from './parts';

const enough = (text) => text.trim().length >= 5;

function CloseOut({ job }) {
  const { user } = useLivePms();
  const { busy, error, send } = useSend();
  const byHours = job.interval?.hours > 0;
  const form = useAnswers({ doneOn: today(), counterHours: '', result: 'good', findings: '', partsUsed: '', helpers: '', requisitionRef: job.requisitionRef || '', defectRef: job.defectRef || '' });
  const [files, setFiles] = useState([]);
  const [uploading, setUploading] = useState(false);
  const { v } = form;
  const ready = !uploading && v.doneOn && enough(v.findings) && (!byHours || v.counterHours !== '') && (!job.statutory || files.length) && (v.result !== 'defect' || v.defectRef.trim());
  const verified = job.statutory || job.priority === 'A';
  return (
    <FormWindow icon="fa-clipboard-check" title={`Close out ${job.ref}`} action={verified ? 'Send for verification' : 'Close job'} tone="green" busy={busy} error={error} ready={Boolean(ready)}
      onSubmit={() => send(() => takeJobStep(job.id, 'close-out', filled({ ...v, counterHours: numberOrNull(v.counterHours), evidence: evidenceOf(files) })),
        verified ? `${job.ref} is sent for verification` : `${job.ref} is closed`)}>
      <div className="fg full"><b>{job.title}</b>{job.equipment.code} {job.equipment.name}</div>
      {form.date('doneOn', 'Done on', { need: true, max: addDays(today(), 1) })}
      <Ask label="Done by">{(id) => <input id={id} value={user.fullName} disabled />}</Ask>
      {byHours || job.equipment.totalHours !== null
        ? form.number('counterHours', 'Counter showed (hours)', { need: byHours, hint: job.equipment.counterHours === null ? '' : `Last reading: ${hoursText(job.equipment.counterHours)}` })
        : null}
      {form.text('helpers', 'Who helped')}
      {form.area('findings', 'What was done and found', { need: true })}
      {form.choice('result', 'Result', RESULTS, { need: true, full: true })}
      {v.result === 'defect' ? (
        <div className="fg full">
          <Info>
            Send the defect report first, then write its number here.{' '}
            <button type="button" className="act-btn" onClick={() => openForm('defect')}>Defect report</button>
          </Info>
        </div>
      ) : null}
      {form.text('defectRef', 'Defect report number', { need: v.result === 'defect' })}
      {form.text('requisitionRef', 'Requisition number')}
      {form.text('partsUsed', 'Parts used', { full: true, hint: 'This does not change the stock count' })}
      <Ask label="Photos and documents" need={job.statutory} full hint={job.statutory ? 'A statutory job needs proof' : ''}>
        {(id) => <FileField id={id} value={files} onChange={setFiles} onBusy={setUploading} />}
      </Ask>
    </FormWindow>
  );
}

function Progress({ job }) {
  const { busy, error, send } = useSend();
  const form = useAnswers({ note: '', requisitionRef: job.requisitionRef || '' });
  return (
    <FormWindow icon="fa-pen" title={`Work goes on: ${job.ref}`} action="Save note" busy={busy} error={error} ready={enough(form.v.note)}
      onSubmit={() => send(() => takeJobStep(job.id, 'progress', filled(form.v)), 'Saved. The job stays open')}>
      {form.area('note', 'What was done, and what it waits for', { need: true })}
      {form.text('requisitionRef', 'Requisition number', { full: true, hint: 'When it waits for a part' })}
    </FormWindow>
  );
}

function Postpone({ job }) {
  const { busy, error, send } = useSend();
  const form = useAnswers({ newDate: '', newHours: '', dryDock: job.dryDock, reason: '', precautions: '' });
  const { v } = form;
  const ready = enough(v.reason) && enough(v.precautions) && (!job.dueOn || v.newDate) && (job.dueHours === null || v.newHours !== '');
  return (
    <FormWindow icon="fa-calendar-plus" title={`Postpone ${job.ref}`} action="Ask Technical" busy={busy} error={error} ready={Boolean(ready)}
      onSubmit={() => send(() => takeJobStep(job.id, 'postponement', filled({ ...v, newHours: numberOrNull(v.newHours) })), 'Sent to the Technical Superintendent')}>
      <div className="fg full"><Info>Now due: {dueLines(job).join(', ')}. It stays due then until the Technical Superintendent approves.</Info></div>
      {job.dueOn ? form.date('newDate', 'New date', { need: true, min: job.dueOn }) : null}
      {job.dueHours !== null ? form.number('newHours', 'New total running hours', { need: true, min: job.dueHours }) : null}
      {form.tick('dryDock', 'To be done in dry dock')}
      {form.area('reason', 'Why it cannot be done in time', { need: true })}
      {form.area('precautions', 'What is done until then to stay safe', { need: true })}
    </FormWindow>
  );
}

function Cancel({ job }) {
  const { busy, error, send } = useSend();
  const form = useAnswers({ reason: '' });
  return (
    <FormWindow icon="fa-ban" title={`Cancel ${job.ref}`} action="Cancel the job" busy={busy} error={error} ready={enough(form.v.reason)}
      onSubmit={() => send(() => takeJobStep(job.id, 'cancel', form.v), `${job.ref} is cancelled`)}>
      {form.area('reason', 'Why it is not needed', { need: true })}
    </FormWindow>
  );
}

const STEPS = { closeOut: CloseOut, noteProgress: Progress, postpone: Postpone, cancel: Cancel };

const Row = ({ label, children }) => (children === null || children === undefined || children === '' ? null : (
  <div className="fg"><label>{label}</label><div style={{ overflowWrap: 'anywhere' }}>{children}</div></div>
));

export default function JobWindow({ id }) {
  const { open } = useLivePms();
  const { data: job, error } = useLoaded(() => getJob(id), [id]);
  const [step, setStep] = useState(null);
  const Step = STEPS[step];
  if (Step) return <Step job={job} />;
  const close = () => open(null);
  const d = job?.done;
  return (
    <TechDexModal open onClose={close}>
      <ModalHeader icon="fa-screwdriver-wrench" title={job ? job.title : 'Job'} onClose={close} />
      <div className="modal-b">
        <Problem text={error} />
        {!job && !error ? 'Loading…' : null}
        {job ? (
          <>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
              <span className="uid">{job.ref}</span>
              <span className={`status ${STATES[job.state][1]}`}>{STATES[job.state][0]}</span>
              <span className={`dept-tag dt-${job.department}`}>{departmentName(job.department)}</span>
              {job.statutory ? <span className="comp-badge">STATUTORY</span> : null}
              {job.dryDock ? <span className="status st-pool">Dry dock</span> : null}
            </div>
            {job.returnedNote ? <Problem text={`Sent back: ${job.returnedNote}`} /> : null}
            {job.state === 'awaiting_verification' ? <Info>Closed by {d.by}. It waits in the Live Inbox of whoever verifies it, with the proof.</Info> : null}
            {job.postponementAsked ? <Info>A postponement is asked for ({job.postponementAsked}). The Technical Superintendent decides.</Info> : null}
            <div className="fgrid">
              <Row label="Equipment">{job.equipment.code} {job.equipment.name}{job.equipment.critical ? ' (critical)' : ''}</Row>
              <Row label="Done by">{job.roleName}</Row>
              <Row label="Due">{dueLines(job).join(', ')}{job.postponed ? ' (postponed)' : ''}</Row>
              <Row label="Interval">{job.interval ? intervalText({ everyCount: job.interval.count, everyUnit: job.interval.unit, everyHours: job.interval.hours }) : 'Once'}</Row>
              <Row label="Priority">{PRIORITIES.find(([key]) => key === job.priority)[1]}</Row>
              <Row label="Rule">{job.regulation}</Row>
              <Row label="Parts">{job.parts}</Row>
              <Row label="Hours of work">{job.estHours}</Row>
              <Row label="Raised by">{job.raisedBy}</Row>
              <Row label="Defect report">{job.defectRef}</Row>
              <Row label="Requisition">{job.requisitionRef}</Row>
              <Row label="Last note">{job.progressNote}</Row>
              <Row label="Cancelled because">{job.cancelReason}</Row>
            </div>
            {job.instructions ? <div className="fg full"><label>What to do</label><p style={{ whiteSpace: 'pre-line' }}>{job.instructions}</p></div> : null}
            {d ? (
              <div className="card" style={{ marginTop: 12, padding: 14 }}>
                <b>{RESULTS.find(([key]) => key === d.result)[1]}</b> on {dayText(d.on)} by {d.by}{d.hours !== null ? `, at ${hoursText(d.hours)} in total` : ''}{d.onTime === false ? ', late' : ''}
                <p style={{ whiteSpace: 'pre-line', margin: '6px 0' }}>{d.findings}</p>
                {d.partsUsed ? <p>Parts used: {d.partsUsed}</p> : null}
                {d.helpers ? <p>Helped by: {d.helpers}</p> : null}
                {d.verifiedBy ? <p>Verified by {d.verifiedBy}</p> : null}
              </div>
            ) : null}
            {job.files.length ? <div style={{ marginTop: 10 }}><FileLinks files={job.files} /></div> : null}
          </>
        ) : null}
      </div>
      <ModalFooter>
        <button type="button" className="btn-line" onClick={close}>Close window</button>
        {job?.may.cancel ? <button type="button" className="btn-line" onClick={() => setStep('cancel')}>Cancel job</button> : null}
        {job?.may.postpone ? <button type="button" className="btn-line" onClick={() => setStep('postpone')}>Postpone</button> : null}
        {job?.may.noteProgress ? <button type="button" className="btn-line" onClick={() => setStep('noteProgress')}>Not finished yet</button> : null}
        {job?.may.closeOut ? <button type="button" className="btn-ok green" onClick={() => setStep('closeOut')}>Close out</button> : null}
      </ModalFooter>
    </TechDexModal>
  );
}
