import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { useTechDexPms } from '../context/TechDexPmsContext';
import TechDexModal, { ModalFooter, ModalHeader } from './shared';
import { fmtDue, cap } from '../utils/dateUtils';
import { assignedBy, verifiedBy } from '../utils/jobUtils';

export default function JobCloseoutModal() {
  const { activeJob, closeJobModal, closeOutJob, TYPEMETA, DEPTLABEL, TODAY } = useTechDexPms();
  const [crew, setCrew] = useState('');
  const [crewUid, setCrewUid] = useState('');
  const [notes, setNotes] = useState('');
  const [parts, setParts] = useState('');
  const [req, setReq] = useState('');
  const [result, setResult] = useState('');
  const [verified, setVerified] = useState(false);
  const [disposition, setDisposition] = useState('close');
  const [evidenceCount, setEvidenceCount] = useState(0);

  if (!activeJob) return null;

  const done = activeJob.status === 'done';
  const co = activeJob.closeout || {};
  const tm = TYPEMETA[activeJob.type] || { label: activeJob.type, icon: 'fa-wrench' };

  const handleSubmit = () => {
    if (done) {
      closeJobModal();
      return;
    }
    if (!crew.trim() || !crewUid.trim() || !notes.trim() || !result) {
      toast.error('All required fields must be filled — crew, notes, and result.');
      return;
    }
    if (activeJob.reqRequired && result === 'Partial' && !req.trim()) {
      toast.error('Requisition number required for partial completion.');
      return;
    }
    if (activeJob.comp && evidenceCount === 0) {
      toast.error('Evidence is mandatory for statutory compliance jobs.');
      return;
    }
    if (!verified) {
      toast.error('You must confirm the verification checkbox before closing out.');
      return;
    }
    closeOutJob(activeJob.uid, { crew, crewUid, notes, parts, req, result, verified, disposition, evidenceCount });
    setCrew('');
    setCrewUid('');
    setNotes('');
    setParts('');
    setReq('');
    setResult('');
    setVerified(false);
    setDisposition('close');
    setEvidenceCount(0);
  };

  return (
    <TechDexModal open onClose={closeJobModal}>
      <ModalHeader
        icon={tm.icon}
        title={`${done ? 'Closed Job — ' : 'Close-out — '}${activeJob.equip}`}
        onClose={closeJobModal}
      />
      <div className="modal-b">
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 11 }}>
          <span className="uid">{activeJob.uid}</span>
          <span className="sfi">SFI {activeJob.sfi}</span>
          <span className={`dept-tag dt-${activeJob.dept}`}>{DEPTLABEL[activeJob.dept]}</span>
          <span className={`status st-${activeJob.status}`}>
            {done ? 'Closed' : cap(activeJob.status)}
          </span>
        </div>
        <p style={{ fontSize: 13, color: 'var(--text2)', marginBottom: 8 }}>{activeJob.desc}</p>

        {done ? (
          <div className="alertbox ab-info" style={{ marginTop: 12 }}>
            <i className="fa-solid fa-circle-check" aria-hidden />
            <div>
              Closed {fmtDue(co.date || TODAY)} by <b>{co.crew || '—'}</b> ({co.crewUid || '—'})
              {co.notes ? <br /> : null}
              {co.notes || ''}
            </div>
          </div>
        ) : (
          <>
            <div className="fgrid">
              <div className="fg">
                <label>
                  Crew name <span className="req">*</span>
                </label>
                <input value={crew} onChange={(e) => setCrew(e.target.value)} placeholder="e.g. J. Halvorsen" />
              </div>
              <div className="fg">
                <label>
                  Crew UID <span className="req">*</span>
                </label>
                <input value={crewUid} onChange={(e) => setCrewUid(e.target.value)} placeholder="e.g. SEA-4471" />
              </div>
              {activeJob.reqRequired && result === 'Partial' ? (
                <div className="fg full">
                  <label>
                    Requisition Number <span className="req">*</span>
                  </label>
                  <input value={req} onChange={(e) => setReq(e.target.value)} placeholder="e.g. REQ-2026-0XXX" />
                </div>
              ) : null}
              <div className="fg full">
                <label>
                  Work performed / findings <span className="req">*</span>
                </label>
                <textarea value={notes} rows={3} onChange={(e) => setNotes(e.target.value)} />
              </div>
              <div className="fg full">
                <label>Spares used (optional)</label>
                <input value={parts} onChange={(e) => setParts(e.target.value)} />
              </div>
              <div className="fg full">
                <label>
                  Result / Outcome <span className="req">*</span>
                </label>
                <select className="sel" style={{ width: '100%', padding: 8 }} value={result} onChange={(e) => setResult(e.target.value)}>
                  <option value="">— Select result —</option>
                  <option value="Completed">Completed — job done satisfactorily</option>
                  <option value="Partial">Partial — parts/follow-up required (REQ mandatory)</option>
                </select>
              </div>
              <div className="fg full">
                <label>
                  <i className="fa-solid fa-camera" aria-hidden /> Evidence / Photos
                  {activeJob.comp ? <span className="ev-required"> ★ Required for statutory compliance job</span> : null}
                </label>
                <div className={`evidence-area${evidenceCount > 0 ? ' has-files' : ''}`}>
                  <div className="evidence-drop">
                    <span className="evidence-drop-icon" aria-hidden>
                      <i className="fa-solid fa-cloud-arrow-up" />
                    </span>
                    <div className="evidence-drop-text">
                      <span className="evidence-drop-title">Upload evidence</span>
                      <span className="evidence-drop-hint">Photos or PDFs · multiple files allowed</span>
                    </div>
                    <label className="evidence-label" htmlFor="co-evidence">
                      Choose files
                    </label>
                  </div>
                  <input
                    id="co-evidence"
                    type="file"
                    multiple
                    accept="image/*,.pdf"
                    onChange={(e) => setEvidenceCount(e.target.files?.length || 0)}
                  />
                  {evidenceCount > 0 ? (
                    <div className="ev-counter">
                      <i className="fa-solid fa-paperclip" aria-hidden /> {evidenceCount} file(s) attached
                    </div>
                  ) : null}
                </div>
              </div>
              <div className="verify-check">
                <input id="co-verify" type="checkbox" checked={verified} onChange={(e) => setVerified(e.target.checked)} />
                <label htmlFor="co-verify">
                  I confirm the work was performed as described and evidence is accurate <span className="req">*</span>
                </label>
              </div>
              <div className="fg full" style={{ marginTop: 10 }}>
                <label>
                  <i className="fa-solid fa-anchor" aria-hidden /> Disposition
                </label>
                <select
                  className="sel"
                  style={{ width: '100%', padding: 8 }}
                  value={disposition}
                  onChange={(e) => setDisposition(e.target.value)}
                >
                  <option value="close">Close job — completed</option>
                  <option value="partial">Partial close — incomplete, escalate</option>
                  <option value="defer">Defer to DMO — carry forward to Dry Dock</option>
                </select>
              </div>
            </div>
            <div className="signoff">
              <div className="so done">
                <div className="so-l">Assigned by</div>
                <div className="so-v">{assignedBy(activeJob.dept)}</div>
                <div className="so-s">✓ set</div>
              </div>
              <div className="so pending">
                <div className="so-l">Executed by</div>
                <div className="so-v">crew on close</div>
                <div className="so-s">pending</div>
              </div>
              <div className="so pending">
                <div className="so-l">Verified by</div>
                <div className="so-v">{verifiedBy(activeJob.dept)}</div>
                <div className="so-s">on close</div>
              </div>
            </div>
            <div className="fg full">
              <label>
                <i className="fa-solid fa-list-ol" aria-hidden /> Work instructions
              </label>
              <ol className="instr-list">
                {(activeJob.instr || []).map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </div>
          </>
        )}
      </div>
      <ModalFooter>
        {!done ? (
          <>
            <button type="button" className="btn-line" onClick={closeJobModal}>
              Cancel
            </button>
            <button type="button" className="btn-ok green" onClick={handleSubmit}>
              <i className="fa-solid fa-circle-check" aria-hidden /> Close out job
            </button>
          </>
        ) : (
          <button type="button" className="btn-ok" onClick={closeJobModal}>
            Close
          </button>
        )}
      </ModalFooter>
    </TechDexModal>
  );
}
