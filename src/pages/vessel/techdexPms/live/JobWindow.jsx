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
import { assignedBy, verifiedBy } from '../utils/jobUtils';
import { useLivePms, useLoaded, useSend } from './livePms';
import { addDays, dayText, departmentName, DISPOSITIONS, dueLines, filled, hoursText, intervalText, numberOrNull, PRIORITIES, RESULTS, SEVERITIES, STATES, today } from './liveRules';
import { Ask, FormWindow, Info, Problem, useAnswers } from './parts';

const enough = (text) => text.trim().length >= 5;

/** What the job is: shown on top of the close-out and in the details. */
const Chips = ({ job }) => (
  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
    <span className="uid">{job.ref}</span>
    <span className="sfi">SFI {job.equipment.code}</span>
    <span className={`dept-tag dt-${job.department}`}>{departmentName(job.department)}</span>
    <span className={`status ${STATES[job.state][1]}`}>{STATES[job.state][0]}</span>
    {job.statutory ? <span className="comp-badge">STATUTORY</span> : null}
    {job.dryDock ? <span className="status st-pool">Dry dock</span> : null}
  </div>
);

const Instructions = ({ text }) => (text ? (
  <div className="fg full">
    <label><i className="fa-solid fa-list-ol" aria-hidden /> Work instructions</label>
    {/* eslint-disable-next-line react/no-array-index-key */}
    <ol className="instr-list">{text.split('\n').filter((line) => line.trim()).map((line, i) => <li key={i}>{line}</li>)}</ol>
  </div>
) : null);

/** Result and disposition are asked separately, as in the existing window, so they must agree. */
function disagreement({ outcome, disposition }) {
  if (outcome === 'Partial' && disposition === 'close') return 'The result is Partial. Choose a partial close, or defer the job to dry dock.';
  if (outcome === 'Completed' && disposition !== 'close') return 'The result is Completed. Choose "Close job".';
  return '';
}

function CloseOut({ job, onDetails }) {
  const { user, summary } = useLivePms();
  const { secondPersonVerifies, deferralNeedsApproval, nameFromLogin } = summary.policy;
  const { busy, error, send } = useSend();
  const byHours = job.interval?.hours > 0;
  const form = useAnswers({
    crewName: '', crewNo: '', doneOn: today(), counterHours: '', outcome: '', result: 'good', findings: '', partsUsed: '', helpers: '', requisitionRef: job.requisitionRef || '', defectRef: job.defectRef || '',
    confirmed: false, disposition: 'close',
  });
  const [files, setFiles] = useState([]);
  const [uploading, setUploading] = useState(false);
  const { v } = form;
  const closing = v.disposition === 'close';
  const partial = v.outcome === 'Partial';
  const wrong = v.outcome ? disagreement(v) : '';
  const ready = !uploading && v.doneOn && v.outcome && !wrong && enough(v.findings) && (nameFromLogin || (v.crewName.trim() && v.crewNo.trim())) && v.confirmed
    && (!closing || !byHours || v.counterHours !== '') && (!closing || !job.statutory || files.length) && (v.disposition !== 'partial' || v.requisitionRef.trim()) && (v.result !== 'defect' || v.defectRef.trim());
  const verified = closing && secondPersonVerifies && (job.statutory || job.priority === 'A');
  const saved = { close: verified ? `${job.ref} is sent for verification` : `${job.ref} is closed`, partial: `${job.ref} stays open as a partial close`, defer: `${job.ref} is carried forward to the dry dock` }[v.disposition];
  const { outcome, ...answers } = v;
  return (
    <FormWindow icon="fa-clipboard-check" title={`Close-out — ${job.equipment.name}`} action={verified ? 'Send for verification' : 'Close out job'} tone="green" busy={busy} error={error} ready={Boolean(ready)}
      onSubmit={() => send(() => takeJobStep(job.id, 'close-out', filled({ ...answers, counterHours: numberOrNull(v.counterHours), evidence: evidenceOf(files) })), saved)}>
      <div className="fg full">
        <Chips job={job} />
        <p style={{ fontSize: 13, color: 'var(--text2)' }}>{job.title}</p>
        {job.returnedNote ? <Problem text={`Sent back: ${job.returnedNote}`} /> : null}
        <button type="button" className="act-btn" style={{ alignSelf: 'flex-start' }} onClick={onDetails}>Details and other steps</button>
      </div>
      {nameFromLogin ? <Ask label="Executed by" full>{(id) => <input id={id} value={user.fullName} disabled />}</Ask> : (
        <>
          {form.text('crewName', 'Crew name', { need: true, placeholder: 'e.g. J. Halvorsen' })}
          {form.text('crewNo', 'Crew UID', { need: true, placeholder: 'e.g. SEA-4471' })}
        </>
      )}
      {form.date('doneOn', 'Done on', { need: true, max: addDays(today(), 1) })}
      {byHours || job.equipment.totalHours !== null
        ? form.number('counterHours', 'Counter showed (hours)', { need: byHours && closing, hint: job.equipment.counterHours === null ? '' : `Last reading: ${hoursText(job.equipment.counterHours)}` })
        : null}
      {form.area('findings', 'Work performed / findings', { need: true })}
      {form.text('partsUsed', 'Spares used (optional)', { full: true, hint: 'This does not change the stock count' })}
      {form.choice('outcome', 'Result / Outcome', [['', '— Select result —'], ['Completed', 'Completed — job done satisfactorily'], ['Partial', 'Partial — parts/follow-up required (REQ mandatory)']], { need: true, full: true })}
      {partial || v.requisitionRef ? form.text('requisitionRef', 'Requisition Number', { need: v.disposition === 'partial', full: true }) : null}
      {v.outcome === 'Completed' ? form.choice('result', 'Condition found', RESULTS, { full: true }) : null}
      {v.result === 'defect' ? (
        <div className="fg full">
          <Info>
            Send the defect report first, then write its number here.{' '}
            <button type="button" className="act-btn" onClick={() => openForm('defect')}>Defect report</button>
          </Info>
          {form.text('defectRef', 'Defect report number', { need: true })}
        </div>
      ) : null}
      <Ask label="Evidence / Photos" need={job.statutory && closing} full hint={job.statutory ? 'Required for statutory compliance job' : ''}>
        {(id) => <FileField id={id} value={files} onChange={setFiles} onBusy={setUploading} />}
      </Ask>
      {form.tick('confirmed', 'I confirm the work was performed as described and evidence is accurate *')}
      {form.choice('disposition', 'Disposition', DISPOSITIONS.filter(([key]) => key !== 'defer' || !deferralNeedsApproval), { full: true })}
      {wrong ? <div className="fg full"><Problem text={wrong} /></div> : null}
      <div className="signoff fg full" style={{ flexDirection: 'row' }}>
        {[['Assigned by', assignedBy(job.department), '✓ set', 'done'], ['Executed by', nameFromLogin ? user.fullName : v.crewName || 'crew on close', 'pending', 'pending'], ['Verified by', verifiedBy(job.department), 'on close', 'pending']].map(([label, who, state, tone]) => (
          <div key={label} className={`so ${tone}`}><div className="so-l">{label}</div><div className="so-v">{who}</div><div className="so-s">{state}</div></div>
        ))}
      </div>
      <Instructions text={job.instructions} />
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
  // The button in the list says "Close out", so that is what opens for whoever may do it.
  if (job?.may.closeOut && step === null) return <CloseOut job={job} onDetails={() => setStep('details')} />;
  if (Step) return <Step job={job} onDetails={() => setStep('details')} />;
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
            <Chips job={job} />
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
              <Row label="Severity">{SEVERITIES.find(([key]) => key === job.severity)?.[1]}</Row>
              <Row label="Defect UID">{job.defectNo}</Row>
              <Row label="Defect report">{job.defectRef}</Row>
              <Row label="Requisition">{job.requisitionRef}</Row>
              <Row label="Last note">{job.progressNote}</Row>
              <Row label="Cancelled because">{job.cancelReason}</Row>
            </div>
            <Instructions text={job.instructions} />
            {d ? (
              <div className="card" style={{ marginTop: 12, padding: 14 }}>
                <b>{RESULTS.find(([key]) => key === d.result)[1]}</b> on {dayText(d.on)} by {d.by}{d.hours !== null ? `, at ${hoursText(d.hours)} in total` : ''}{d.onTime === false ? ', late' : ''}
                <p style={{ whiteSpace: 'pre-line', margin: '6px 0' }}>{d.findings}</p>
                {d.crewName ? <p>Crew: {d.crewName} ({d.crewNo})</p> : null}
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
