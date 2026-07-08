import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { useTechDexPms } from '../context/TechDexPmsContext';
import TechDexModal, { ModalFooter, ModalHeader } from './shared';
import { TODAY } from '../data';
import { enrichJob } from '../utils/jobUtils';

export default function RaiseJobModal() {
  const { raiseModalOpen, closeRaise, jobs, setJobs, defects, setDefects, setView } = useTechDexPms();
  const [desc, setDesc] = useState('');
  const [sev, setSev] = useState('medium');
  const [dept, setDept] = useState('engine');
  const [by, setBy] = useState('2/E');

  if (!raiseModalOpen) return null;

  const submit = () => {
    if (!desc.trim()) {
      toast.error('Describe the defect or non-scheduled work.');
      return;
    }
    const correctiveCount = jobs.filter((j) => j.type === 'corrective').length;
    const jobUid = `CDX/JOB/26-07${String(correctiveCount + 1).padStart(2, '0')}`;
    const defUid = `CDX/DEF/26-${String(defects.length + 1).padStart(3, '0')}`;
    const nj = enrichJob({
      uid: jobUid,
      sfi: '9xx',
      equip: 'Non-scheduled defect',
      desc: desc.trim(),
      type: 'corrective',
      dept,
      rank: by,
      crit: sev,
      comp: false,
      reg: 'ISM Defect',
      due: TODAY,
      status: 'due',
      defect: defUid
    });
    setJobs((prev) => [...prev, nj]);
    setDefects((prev) => [...prev, { uid: defUid, job: jobUid, equip: nj.equip, dept, sev, by, date: TODAY }]);
    setDesc('');
    closeRaise();
    setView('v-jobs');
    toast.success(`Defect ${defUid} logged · corrective job ${jobUid} created`);
  };

  return (
    <TechDexModal open onClose={closeRaise}>
      <ModalHeader icon="fa-triangle-exclamation" title="Create Non-Scheduled Job" onClose={closeRaise} />
      <div className="modal-b">
        <div className="alertbox ab-warn">
          <i className="fa-solid fa-circle-info" aria-hidden />
          <div>Raises a corrective job and defect record in the PMS workspace (ISM failure reporting flow).</div>
        </div>
        <div className="fgrid">
          <div className="fg full">
            <label>
              Defect / work description <span className="req">*</span>
            </label>
            <textarea rows={3} value={desc} onChange={(e) => setDesc(e.target.value)} />
          </div>
          <div className="fg">
            <label>Department</label>
            <select className="sel" value={dept} onChange={(e) => setDept(e.target.value)}>
              <option value="engine">Engine</option>
              <option value="deck">Deck</option>
              <option value="elec">Electrical</option>
              <option value="bridge">Bridge</option>
              <option value="catering">Catering</option>
            </select>
          </div>
          <div className="fg">
            <label>Severity</label>
            <select className="sel" value={sev} onChange={(e) => setSev(e.target.value)}>
              <option value="critical">Critical</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>
          <div className="fg">
            <label>Raised by</label>
            <input value={by} onChange={(e) => setBy(e.target.value)} />
          </div>
        </div>
      </div>
      <ModalFooter>
        <button type="button" className="btn-line" onClick={closeRaise}>
          Cancel
        </button>
        <button type="button" className="btn-ok" onClick={submit}>
          <i className="fa-solid fa-plus" aria-hidden /> Create job
        </button>
      </ModalFooter>
    </TechDexModal>
  );
}
