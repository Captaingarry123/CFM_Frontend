import { useEffect } from 'react';
import { roleLabels, workflows } from '../shared/constants/workflows';
import { getEscalation, getEscalationSource, getRequestRecord, useRequestStore } from '../shared/services/requestService';
import { escalationForms, escalationOwner, escalationRecords } from '../shared/services/escalationWorkflow';
import { useMeetingStore } from '../shared/services/meetingService';
import { useTrainingStore } from '../shared/services/trainingService';
import { observationSeed } from '../shared/mocks/observationSeed';
import { inspectionOwner, useInspectionStore } from '../shared/services/inspectionService';
import { capaOwnerLabel, useCapaStore } from '../shared/services/capaService';
import { useDrillStore } from '../shared/services/drillService';
import { useRiskStore } from '../shared/services/riskService';
import { useNearMissStore } from '../shared/services/nearMissService';
import { incidentRole, useIncidentStore } from '../shared/services/incidentService';
import { taskOwner, useTaskStore } from '../shared/services/taskService';
import { forms } from '../portals/l2_fleet_safety_officer/forms';
import FormField from './FormModal/FormField';
import './RequestAuditModal.css';

function RequestDetailsTable({ rows }) {
  return (
    <table className="table">
      <tbody>{rows.filter(([, value]) => value).map(([label, value]) => (
        <tr key={label}><th scope="row">{label}</th><td className="whitespace-pre-wrap">{value}</td></tr>
      ))}</tbody>
    </table>
  );
}

export default function RequestAuditModal({ onEdit }) {
  const viewedId = useRequestStore((state) => state.viewedId);
  const close = useRequestStore((state) => state.closeRequest);
  const escalations = useRequestStore((state) => state.escalations);
  const isEscalation = viewedId?.startsWith('ESC-');
  const meeting = useMeetingStore((state) => state.records.find(({ id }) => id === viewedId));
  const training = useTrainingStore((state) => state.records.find(({ id }) => id === viewedId));
  const observation = viewedId === observationSeed.id ? observationSeed : null;
  const inspection = useInspectionStore((state) => state.records.find(({ id }) => id === viewedId));
  const capa = useCapaStore((state) => state.records.find(({ id }) => id === viewedId));
  const drill = useDrillStore((state) => state.records.find(({ id }) => id === viewedId));
  const risk = useRiskStore((state) => state.records.find(({ id }) => id === viewedId));
  const nearMiss = useNearMissStore((state) => state.records.find(({ id }) => id === viewedId));
  const incident = useIncidentStore((state) => state.records.find(({ id }) => id === viewedId));
  const task = useTaskStore((state) => state.records.find(({ id }) => id === viewedId));
  const activity = meeting || training || observation || inspection || capa || drill || risk || nearMiss || incident || task;
  const record = activity || (isEscalation ? getEscalation(viewedId) : getRequestRecord(viewedId));

  useEffect(() => {
    if (!viewedId) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') close();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [viewedId, close]);

  if (!record) return null;
  const { values } = record;
  const isNcr = record.id.startsWith('NCRR-');
  const isDocumentChange = record.id.startsWith('DOC-');
  const workflow = workflows[task ? 'WF-TSK' : incident ? 'WF-INC' : nearMiss ? 'WF-NM' : risk ? 'WF-RA' : drill ? 'WF-DRILL' : capa ? 'WF-CAPA' : inspection ? 'WF-INSP' : observation ? 'WF-OBS'
    : training ? 'WF-TBT' : meeting ? 'WF-MTG' : isEscalation ? 'WF-ESC' : isDocumentChange ? 'WF-DOC' : isNcr ? 'WF-NCRR' : 'WF-BUL'];
  const title = record.title || values.subj || values.title || values.desc || (isDocumentChange ? 'SMS Change Request' : isNcr ? 'Untitled NCR request' : 'Untitled bulletin');
  const vessel = record.vessel || values.vessel || values.ves || 'All';
  const isDraft = record.status === 'Draft';
  const inactive = isDraft || ['Closed', 'Rejected'].includes(record.status);
  const ownerRole = isEscalation ? escalationOwner(record) : !inactive &&
    (task ? taskOwner(record) : incident ? incidentRole(record) : inspection ? inspectionOwner(record) : workflow.steps[record.step]?.[0]);
  const owner = (capa && !inactive ? capaOwnerLabel(record) : roleLabels[ownerRole]) || '—';
  const history = [...record.history, ...escalationRecords(escalations)
    .filter((entry) => entry.relatedId === record.id)
    .flatMap((entry) => entry.history.map((event) => ({ ...event, action: `${entry.id} — ${event.action}` })))].reverse();
  const submitted = record.history.find((entry) => /submitted to/.test(entry.action));
  const minutes = meeting && [
    ['Date held', values.date_done], ['Chaired by', values.chair], ['Attendees', values.n],
    ['Photos', values.photos?.join(', ')], ['Brief notes', values.notes], ['Crew concerns', values.concerns],
    ['Agenda & actions', <FormField field={{ l: '', t: 'table-ro', cols: ['Agenda item', 'Discussion', 'Action', 'Owner', 'Due'] }} value={values.items} />],
  ];
  const trainingSchedule = training && [
    ['Topic', values.topic], ['Type', values.type], ['Planned date', values.plan_date], ['Related record', values.rel],
    ['Target group', values.group?.join(', ')], ['Key points to cover', values.points], ['Training material', values.training_material?.join(', ')],
  ];
  const trainingReport = training && values.date_done && [
    ['Date held', values.date_done], ['Conducted by', values.cond_by], ['Duration (min)', values.dur],
    ['Attendance', <FormField field={{ l: '', t: 'table-ro', cols: ['Name', 'Rank', 'Signed'] }} value={values.att} />],
    ['Photos', values.photos?.join(', ')], ['Brief notes', values.notes],
    ['Observations / crew questions', <FormField field={{ l: '', t: 'table-ro', cols: ['Observation', 'Type'] }} value={values.obs} />],
    ['Lessons learned', values.lessons],
  ];
  const review = activity && [
    ['Actions needing office follow-up', values.capa_need], ['Feedback to Master', values.feedback], ['Reason for return', values.last_reason],
  ];
  const trainingReview = training && [
    ['Follow-up', values.follow], ['Feedback to Master', values.feedback], ['Reason for return', values.last_reason],
    ['Checks', values.checks?.map(({ result, remarks }, index) =>
      `${['Key points covered', 'Attendance complete and signed', 'Photos show the session', 'Crew questions answered'][index]}: ${result}${remarks ? ' — ' + remarks : ''}`).join('\n')],
  ];
  const inspectionDetails = inspection && [
    ['Inspection type', values.type], ['Inspector', values.insp], ['Date', values.date], ['Port', values.port],
    ['Master', values.master], ['Accompanied by', values.accompanied_by],
    ['Overall rating', values.rating], ['Summary', values.summary], ['Photos', values.photos?.join(', ')],
  ];
  const inspectionReport = inspection && values.findings && [
    ...inspectionDetails,
    ...[['FFA', values.ffa], ['LSA', values.lsa], ['Safe working', values.safe_working]].map(([label, checks]) => [
      label, checks?.map(({ result, remarks }) => [result, remarks].filter(Boolean).join(' — ')).join('\n'),
    ]),
    ['Findings', <FormField field={{ l: '', t: 'table-ro', cols: ['Finding', 'Area', 'Severity', 'Rectify by'] }} value={values.findings} />],
  ];
  const capaDetails = capa && [
    ['Source reference', values.src], ['Owner', values.owner], ['Due date', values.due], ['Severity', values.severity],
    ['Root cause', values.rc], ['Action required', values.act], ['Verification method', values.verification_method],
  ];
  const verification = capa?.verification;
  const verificationDetails = verification && [
    ['Verification method', verification.method], ['Effective?', verification.effective], ['Remarks', verification.remarks],
    ['Reason for return', verification.reason], ['New due date', verification.new_due],
    ['Evidence review', verification.evidence?.map(({ result, remarks }) => [result, remarks].filter(Boolean).join(' — ')).join('\n')],
  ];
  const drillSchedule = drill && [
    ['Drill type', values.drill], ['Planned date', values.plan_date], ['Window', values.window], ['Reason', values.drill_reason],
    ['Scenario & objectives', values.scenario], ['Equipment to be operated', values.equip?.join(', ')],
    ['Evidence requested', values.evidence?.join(', ')], ['Scenario card / attachments', values.scenario_card_attachments?.join(', ')],
  ];
  const drillReport = drill && values.date_done && [
    ['Date conducted', values.date_done], ['Conducted by', values.cond_by], ['Duration (min)', values.dur],
    ['Crew participated', values.crew_part], ['Total crew', values.crew_total], ['Master’s self-rating', values.rating],
    ['Photos', values.photos?.join(', ')], ['Brief notes', values.notes],
    ['Observations', <FormField field={{ l: '', t: 'table-ro', cols: ['Observation', 'Area', 'Type', 'Action on board'] }} value={values.obs} />],
    ['Lessons learned', values.lessons], ['Debrief', values.debrief],
  ];
  const drillEvaluation = drill && [
    ['Shore rating', values.shore_rating], ['Feedback to Master', values.feedback], ['Share lessons fleet-wide?', values.share],
    ['Reason for return', values.last_reason],
    ['Criteria', values.criteria?.map(({ result, remarks }) => [result, remarks].filter(Boolean).join(' — ')).join('\n')],
  ];
  const riskDetails = risk && [
    ['Task', values.task], ['Likelihood × Severity', values.likelihoodSeverity], ['Initial score', values.initialScore],
  ];
  const riskCheck = risk && values.checks && [
    ['Completeness checks', <FormField field={{ l: '', t: 'table-ro', cols: ['Check', 'Result', 'Remarks'] }}
      value={values.checks.map(({ result, remarks }, index) => [
        forms['f-ra-check'].sections[1].f[0].o[index], result, remarks,
      ])} />],
    ['Comments to vessel', values.comments_to_vessel], ['Reason for return', values.last_reason],
  ];
  const nearMissReport = nearMiss && [
    ['Category', values.cat], ['Reported potential', values.pot], ['Reported by', values.reportedBy],
    ['Location', values.loc], ['Description', values.desc],
  ];
  const classification = nearMiss?.classification;
  const nearMissReview = classification && [
    ['Confirmed potential severity', classification.severity], ['Trend category', classification.category],
    ['Recurring?', classification.recurring], ['Recommendation', classification.recommendation], ['Notes', classification.notes],
  ];
  const incidentReport = incident && [
    ['Reported type', values.type], ['Reported severity', values.sev], ['Location', values.loc], ['Description', values.desc],
  ];
  const incidentClassification = incident?.classification;
  const incidentReview = incidentClassification && [
    ['Confirmed type', incidentClassification.confirmed_type], ['Actual severity', incidentClassification.actual_severity],
    ['Potential severity', incidentClassification.potential_severity], ['Reportable to Flag / P&I?', incidentClassification.reportable_to_flag_p_i],
    ['Recommended investigator', incidentClassification.recommended_investigator],
    ['Similar incidents (12 months)', incidentClassification.similar_incidents_12_months],
    ['Notes to Safety Manager', incidentClassification.notes_to_safety_manager], ['Reason for requesting more information', incidentClassification.reason],
    ['DPA attention', incidentClassification.dpaFlag && 'Flagged'],
    ['Report completeness', incidentClassification.report_completeness && (
      <FormField field={{ l: '', t: 'table-ro', cols: ['Check', 'Result', 'Remarks'] }}
        value={incidentClassification.report_completeness.map(({ result, remarks }, index) => [
          forms['f-inc-classify'].sections[1].f[0].o[index], result, remarks,
        ])} />
    )],
  ];
  const assignment = task && [
    ['Assigned to', roleLabels[task.assignee]], ['Due date', values.due], ['Priority', values.pri],
    ['Related record', values.rel], ['Instructions', values.instr], ['Expected close-out evidence', values.evid],
    ['Attachment', values.attachment?.join(', ')],
  ];
  const acknowledgement = task?.acknowledgement;
  const closeout = task?.closeout;
  const taskVerification = task?.verification;
  const taskSubmissions = task && [
    [`${roleLabels[task.by]} — Assignment`, assignment],
    [`${roleLabels[task.assignee]} — Acknowledgement`, acknowledgement && [
      ['Planned completion', acknowledgement.plan], ['Comment', acknowledgement.comment], ['Clarification reason', acknowledgement.reason],
    ]],
    [`${roleLabels[task.assignee]} — Close-out`, closeout && [
      ['What was done', closeout.closeout], ['Records created / updated', closeout.recs], ['Completed on', closeout.done],
      ['Hours spent', closeout.hours_spent], ['Open issues left', closeout.open_issues_left], ['Evidence', closeout.evidence?.join(', ')],
    ]],
    [`${roleLabels[task.by]} — Verification`, taskVerification && [
      ['Reason for reopening', taskVerification.reason],
      ['Verification checks', taskVerification.checks && (
        <FormField field={{ l: '', t: 'table-ro', cols: ['Check', 'Result', 'Remarks'] }}
          value={taskVerification.checks.map(({ result, remarks }, index) => [
            forms['f-task-verify'].sections[1].f[0].o[index], result, remarks,
          ])} />
      )],
    ]],
  ];
  const details = task ? assignment : incident ? [...incidentReport, ...(incidentReview || [])]
    : nearMiss ? [...nearMissReport, ...(nearMissReview || [])]
    : risk ? [...riskDetails, ...(riskCheck || [])] : drill ? [...drillSchedule, ...(drillReport || []), ...drillEvaluation]
    : capa ? [...capaDetails, ...(verificationDetails || [])] : inspection ? inspectionReport || inspectionDetails : observation ? [
    ['Type', values.type], ['Location on board', values.loc], ['Description', values.desc],
  ] : training ? [...trainingSchedule, ...(trainingReport || []), ...trainingReview] : meeting ? [...minutes, ...review] : isEscalation ? [
    ['Escalated to', values.to], ['Priority', values.pri], ['Reason', values.why],
    ['Related record', record.relatedId && (getEscalationSource(record.relatedId) ? (
      <button type="button" className="btn btn--sm" onClick={() => useRequestStore.getState().showRequest(record.relatedId)}>{record.relatedId}</button>
    ) : record.relatedId)],
    ['Decision needed by', values.need_by], ['Details & decision needed', values.details],
    ['Attachments', values.attachments?.join(', ')], ['Planned decision by', values.plan_by],
    ['Note to raiser', values.ack_note], ['Decision', values.decision], ['Action taken', values.resolution],
    ['Follow-up record', values.follow_ref], ['Evidence', values.evidence?.join(', ')],
    ['Additional information', values.more], ['Last reason', values.last_reason],
  ] : isDocumentChange ? [
    ['Document', values.docno], ['Type of change', values.type_of_change], ['Related record', values.related_record],
    ['Proposed change', values.title], ['Reason', values.desc], ['Marked-up draft', values.marked_up_draft?.join(', ')],
  ] : isNcr ? [
    ['Vessel', values.vessel], ['ISM element', values.ism], ['Source', values.src],
    ['Proposed severity', values.sev], ['Objective evidence', values.desc],
    ['Requirement not met', values.requirement_not_met], ['Evidence', values.evidence?.join(', ')],
  ] : [
    ['Type', values.type], ['Title', values.title], ['Vessels', values.ves],
    ['Related record', values.related_record], ['What happened', values.what_happened],
    ['Why it happened', values.why_it_happened], ['What every vessel must do', values.what_every_vessel_must_do],
    ['Images', values.images?.join(', ')], ['Issued', record.issued], ['Acknowledged', record.acknowledged],
  ];

  return (
    <div className="modal-overlay open" onClick={close}>
      <section role="dialog" aria-modal="true" aria-labelledby="request-audit-title" className="modal modal--wide request-audit" onClick={(event) => event.stopPropagation()}>
        <div className="modal__head">
          <h3 id="request-audit-title"><i className="fa-solid fa-folder-open" aria-hidden="true"></i>{record.id} — Record, Submissions &amp; History</h3>
          <button autoFocus type="button" className="btn modal__close" onClick={close} aria-label="Close audit trail"><i className="fa-solid fa-xmark" aria-hidden="true"></i></button>
        </div>
        <div className="modal__body">
          <div className="modal__wf"><i className="fa-solid fa-diagram-project" aria-hidden="true"></i> {workflow.name} · {vessel} · {title}</div>
          <ol className="request-audit__steps">
            {workflow.steps.map(([role, action], index) => (
              <li key={index} className={index < record.step ? 'request-audit__step--done' : undefined}
                aria-current={index === record.step && !((nearMiss || task) && inactive) ? 'step' : undefined}>
                {index > 0 && <i className="fa-solid fa-chevron-right request-audit__arrow" aria-hidden="true"></i>}
                <span className="request-audit__step-number">{index < record.step ? '✓' : index + 1}</span>
                <strong>{capa && role === 'OWNER' ? values.owner : roleLabels[isEscalation ? (role === 'ESCTO' ? record.recipient : record.raiser)
                  : (training || drill) && role === 'SCHED' ? record.by : inspection && role === 'INSPECTOR' ? record.inspectorRole
                    : incident ? incidentRole(record, index) : task ? taskOwner(record, index) : role] || role}</strong><div>{action}</div>
              </li>
            ))}
          </ol>
          <dl className="request-audit__summary">
            <div><dt>Status</dt><dd>{record.status}</dd></div>
            <div><dt>Now with</dt><dd>{owner}</dd></div>
            <div><dt>Raised by</dt><dd>{roleLabels[record.raiser || record.by || (meeting ? 'MASTER' : 'FSO')]}</dd></div>
            <div><dt>Created</dt><dd>{record.created || record.history[0]?.date || '—'}</dd></div>
            <div><dt>Steps done</dt><dd>{record.step} / {workflow.steps.length}</dd></div>
          </dl>
          <h4 className="request-audit__label"><i className="fa-solid fa-file-lines" aria-hidden="true"></i> Submitted information</h4>
          <RequestDetailsTable rows={details} />
          <h4 className="request-audit__label"><i className="fa-solid fa-list-ol" aria-hidden="true"></i> What each person entered, step by step</h4>
          {task ? (
            taskSubmissions.filter(([, rows]) => rows).map(([label, rows]) => (
              <details className="request-audit__submission" key={label} open>
                <summary>{label}</summary>
                <RequestDetailsTable rows={rows} />
              </details>
            ))
          ) : incident ? (
            <>
              <details className="request-audit__submission" open>
                <summary>Vessel incident report</summary>
                <RequestDetailsTable rows={incidentReport} />
              </details>
              {incidentReview && <details className="request-audit__submission" open>
                <summary>Fleet Safety Officer — Verification and classification</summary>
                <RequestDetailsTable rows={incidentReview} />
              </details>}
            </>
          ) : nearMiss ? (
            <>
              <details className="request-audit__submission" open>
                <summary>Near miss report</summary>
                <RequestDetailsTable rows={nearMissReport} />
              </details>
              {nearMissReview && <details className="request-audit__submission" open>
                <summary>Fleet Safety Officer — Classification</summary>
                <RequestDetailsTable rows={nearMissReview} />
              </details>}
            </>
          ) : risk ? (
            <>
              <details className="request-audit__submission" open>
                <summary>Vessel Safety Officer — Submitted risk assessment</summary>
                <RequestDetailsTable rows={riskDetails} />
              </details>
              {riskCheck && <details className="request-audit__submission" open>
                <summary>Fleet Safety Officer — Completeness check</summary>
                <RequestDetailsTable rows={riskCheck} />
              </details>}
            </>
          ) : drill ? (
            [
              [`${roleLabels[drill.by]} — Schedule`, drillSchedule],
              ['Master — Drill report', drillReport],
              ['Fleet Safety Officer — Evaluation', drillEvaluation.some(([, value]) => value) && drillEvaluation],
            ].filter(([, rows]) => rows).map(([label, rows]) => (
              <details className="request-audit__submission" key={label} open>
                <summary>{label}</summary>
                <RequestDetailsTable rows={rows} />
              </details>
            ))
          ) : capa ? (
            <>
              <details className="request-audit__submission" open>
                <summary>Fleet Safety Officer — CAPA details</summary>
                <RequestDetailsTable rows={capaDetails} />
              </details>
              {verificationDetails && (
                <details className="request-audit__submission" open>
                  <summary>Fleet Safety Officer — Evidence review</summary>
                  <RequestDetailsTable rows={verificationDetails} />
                </details>
              )}
            </>
          ) : inspection ? (
            <details className="request-audit__submission" open>
              <summary>{inspectionReport ? 'Fleet Safety Officer — Submitted report and findings' : 'Safety Manager — Assigned inspection'}</summary>
              <RequestDetailsTable rows={details} />
            </details>
          ) : observation ? (
            <details className="request-audit__submission" open>
              <summary>{roleLabels[observation.by]} — Reported from the vessel · {observation.history[0].date}</summary>
              <RequestDetailsTable rows={details} />
            </details>
          ) : training ? (
            [
              [`${roleLabels[training.by]} — Schedule`, trainingSchedule],
              ['Master — Toolbox talk / training report', trainingReport],
              ['Fleet Safety Officer — Review', trainingReview.some(([, value]) => value) && trainingReview],
            ].filter(([, rows]) => rows).map(([label, rows]) => (
              <details className="request-audit__submission" key={label} open>
                <summary>{label}</summary>
                <RequestDetailsTable rows={rows} />
              </details>
            ))
          ) : meeting ? (
            <>
              <details className="request-audit__submission" open>
                <summary>Master — Submitted minutes · {meeting.history[0].date}</summary>
                <RequestDetailsTable rows={minutes} />
              </details>
              {meeting.history.length > 1 && (
                <details className="request-audit__submission" open>
                  <summary>Fleet Safety Officer — {meeting.history[1].action}</summary>
                  <RequestDetailsTable rows={review} />
                </details>
              )}
            </>
          ) : submitted ? (
            <details className="request-audit__submission" open>
              <summary><strong>{roleLabels[submitted.role]}</strong> — Submit · {workflow.steps[0][1]} · {submitted.date}</summary>
              <RequestDetailsTable rows={details} />
            </details>
          ) : <p className="request-audit__muted">{isDraft ? 'This draft is ready to edit.' : 'Earlier workflow steps are listed in History below.'}</p>}
          <h4 className="request-audit__label"><i className="fa-solid fa-clock-rotate-left" aria-hidden="true"></i> History ({history.length})</h4>
          <ol className="request-audit__history">
            {history.map(({ role, action, date }, index) => (
              <li key={index}>
                <i className="fa-solid fa-user" aria-hidden="true"></i>
                <div><strong>{action}</strong><div>{roleLabels[role] || role} · {date}</div></div>
              </li>
            ))}
          </ol>
        </div>
        <div className="modal__foot">
          <span className="modal__route"><i className="fa-solid fa-circle-info" aria-hidden="true"></i> Status: {record.status} · now with {owner}</span>
          {observation || (activity && inactive) ? null : isDraft ? <button type="button" className="btn btn--primary" onClick={() => {
            close();
            onEdit(isDocumentChange ? 'f-doc-cr' : isNcr ? 'f-ncr-req' : 'f-bul-draft', record.id);
          }}>Edit draft</button> : isEscalation ? ownerRole === 'FSO' && (
            <button type="button" className="btn btn--primary" onClick={() => {
              close();
              onEdit(escalationForms[record.step], record.id);
            }}>{['Resubmit / Withdraw', 'Acknowledge', 'Resolve', 'Confirm'][record.step]}</button>
          ) : (
            <button type="button" className="btn btn--orange" onClick={() => {
              close();
              onEdit('m-escalate', record.id);
            }}><i className="fa-solid fa-arrow-up" aria-hidden="true"></i> Escalate</button>
          )}
          <button type="button" className="btn" onClick={close}>Close</button>
        </div>
      </section>
    </div>
  );
}
