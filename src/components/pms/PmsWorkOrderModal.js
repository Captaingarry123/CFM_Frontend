import React, { useEffect, useState, useCallback, useRef } from 'react';
import toast from 'react-hot-toast';
import { Check, X } from 'lucide-react';
import { api } from '../../utils/api';
import { getPmsWoDefaults, mapUiPriorityToApi } from './pmsWoTaskDefaults';

const JOB_TYPES = ['Inspection', 'Maintenance', 'Repair', 'Review', 'Document Control'];

/** Default RACI checkboxes — matches DexCentral_wo_ui.html modal matrix */
const DEFAULT_RACI_MATRIX = {
  master: { R: false, A: true, C: false, I: true },
  chiefOfficer: { R: true, A: false, C: true, I: false },
  chiefEngineer: { R: false, A: false, C: true, I: true },
  hsqe: { R: false, A: false, C: true, I: true },
  shoreSupt: { R: false, A: true, C: false, I: false },
  bosun: { R: false, A: false, C: false, I: false }
};

const RACI_TABLE_ROWS = [
  { key: 'master', label: 'Master', badgeClass: 'pms-wo-role-badge pms-wo-role-master' },
  { key: 'chiefOfficer', label: 'Chief Officer', badgeClass: 'pms-wo-role-badge pms-wo-role-co' },
  { key: 'chiefEngineer', label: 'Chief Engineer', badgeClass: 'pms-wo-role-badge pms-wo-role-ce' },
  { key: 'hsqe', label: 'HSQE Manager', badgeClass: 'pms-wo-role-badge pms-wo-role-hsqe' },
  { key: 'shoreSupt', label: 'Shore Supt.', badgeClass: 'pms-wo-role-badge pms-wo-role-shore' },
  { key: 'bosun', label: 'Bosun', badgeClass: 'pms-wo-role-badge pms-wo-role-bosun' }
];

const RACI_LETTERS = ['R', 'A', 'C', 'I'];

function SectionTitle({ children }) {
  return <div className="pms-wo-section-title">{children}</div>;
}

function cloneRaciDefaults() {
  const o = {};
  Object.keys(DEFAULT_RACI_MATRIX).forEach((k) => {
    o[k] = { ...DEFAULT_RACI_MATRIX[k] };
  });
  return o;
}

export default function PmsWorkOrderModal({
  open,
  onClose,
  vesselId,
  sfiCode,
  taskTitle,
  defaultIntervalLabel,
  onSuccess
}) {
  const STEP_ORDER = ['details', 'resp', 'class'];
  const STEP_LABELS = {
    details: 'Work details',
    resp: 'Responsibilities',
    class: 'Class & compliance'
  };
  const [modalTab, setModalTab] = useState('details');
  const [saving, setSaving] = useState(false);
  const woPreviewCounter = useRef(42);
  const [woPreviewNumber, setWoPreviewNumber] = useState('');

  const [title, setTitle] = useState('');
  const [uiPriority, setUiPriority] = useState('Routine');
  const [interval, setInterval] = useState('');
  const [jobType, setJobType] = useState('Inspection');
  const [plannedDate, setPlannedDate] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [trigger, setTrigger] = useState('');
  const [evidence, setEvidence] = useState('');
  const [remarks, setRemarks] = useState('');

  const [responsible, setResponsible] = useState('Chief Officer');
  const [accountable, setAccountable] = useState('Shore Superintendent');
  const [consulted, setConsulted] = useState('HSQE Manager');
  const [informed, setInformed] = useState('Master');
  const [respNotes, setRespNotes] = useState('');
  const [raciMatrix, setRaciMatrix] = useState(cloneRaciDefaults);

  const [dnv, setDnv] = useState('N/A');
  const [abs, setAbs] = useState('N/A');
  const [lr, setLr] = useState('N/A');
  const [bv, setBv] = useState('N/A');
  const [ism, setIsm] = useState('N/A');
  const [marpol, setMarpol] = useState('N/A');
  const [survey, setSurvey] = useState('');
  const [confinedSpace, setConfinedSpace] = useState('Low');
  const [tankEntry, setTankEntry] = useState('None');

  const resetFromProps = useCallback(() => {
    const d = getPmsWoDefaults(sfiCode);
    const today = new Date().toISOString().split('T')[0];
    const due = new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0];
    const y = new Date().getFullYear();
    const n = woPreviewCounter.current;
    woPreviewCounter.current += 1;
    setWoPreviewNumber(`WO-${y}-${String(n).padStart(4, '0')}`);

    setModalTab('details');
    setTitle(taskTitle || '');
    const nextUiPriority = d?.uiPriority || 'Routine';
    setUiPriority(nextUiPriority);
    setInterval(defaultIntervalLabel && defaultIntervalLabel !== '—' ? defaultIntervalLabel : 'Annual');
    setJobType('Inspection');
    setPlannedDate(today);
    setDueDate(due);
    setTrigger(d?.trigger || '');
    setEvidence(d?.evidence || '');
    setRemarks('');
    setResponsible('Chief Officer');
    // IMPORTANT: Accountable drives escalation routing (spec). Defaulting to shore would incorrectly
    // escalate routine WOs. Use priority-based defaults that match DexCentral-PMS-001.
    setAccountable(
      nextUiPriority === 'Critical'
        ? 'Shore Superintendent'
        : nextUiPriority === 'Essential'
          ? 'Master'
          : 'Chief Officer'
    );
    setConsulted('HSQE Manager');
    setInformed('Master');
    setRespNotes('');
    setRaciMatrix(cloneRaciDefaults());
    // Class/compliance fields must be verifiable/editable per spec (not static N/A).
    setDnv(d?.dnv || '');
    setAbs(d?.abs || '');
    setLr(d?.lr || '');
    setBv(d?.bv || '');
    setIsm(d?.ism || '');
    setMarpol(d?.marpol || '');
    setSurvey(d?.survey || '');
    setConfinedSpace('Low');
    setTankEntry('None');
  }, [sfiCode, taskTitle, defaultIntervalLabel]);

  useEffect(() => {
    if (open) resetFromProps();
  }, [open, resetFromProps]);

  const showShoreAlert = accountable === 'Shore Superintendent' || accountable === 'Management';
  const showMasterAlert = accountable === 'Master';
  const currentStepIndex = STEP_ORDER.indexOf(modalTab);
  const isLastStep = currentStepIndex === STEP_ORDER.length - 1;

  const goPrevStep = () => {
    if (currentStepIndex > 0) setModalTab(STEP_ORDER[currentStepIndex - 1]);
  };

  const goNextStep = () => {
    if (currentStepIndex < STEP_ORDER.length - 1) setModalTab(STEP_ORDER[currentStepIndex + 1]);
  };

  const toggleRaci = (rowKey, letter) => {
    setRaciMatrix((prev) => ({
      ...prev,
      [rowKey]: { ...prev[rowKey], [letter]: !prev[rowKey][letter] }
    }));
  };

  const buildDescription = () => {
    const parts = [
      trigger && `Trigger / reason: ${trigger}`,
      evidence && `Evidence required: ${evidence}`,
      remarks && `Remarks: ${remarks}`,
      `Primary responsible (role): ${responsible}`,
      `Accountable (role): ${accountable}`,
      consulted && `Consulted: ${consulted}`,
      informed && `Informed: ${informed}`,
      respNotes && `Responsibility notes: ${respNotes}`,
      `Tank entry: ${tankEntry}`,
      `Confined space risk: ${confinedSpace}`
    ].filter(Boolean);

    const raciBits = RACI_TABLE_ROWS.map(({ key, label }) => {
      const m = raciMatrix[key];
      if (!m) return null;
      const on = RACI_LETTERS.filter((L) => m[L]);
      return on.length ? `${label}: ${on.join(',')}` : null;
    }).filter(Boolean);
    if (raciBits.length) parts.push(`RACI matrix: ${raciBits.join('; ')}`);

    return parts.join('\n').slice(0, 1000);
  };

  const handleSubmit = async () => {
    if (!vesselId) {
      toast.error('Vessel is not linked to this account. Work order cannot be saved.');
      return;
    }
    if (!title.trim()) {
      toast.error('Task title is required');
      setModalTab('details');
      return;
    }
    if (!plannedDate || !dueDate) {
      toast.error('Planned and due dates are required');
      setModalTab('details');
      return;
    }
    if (!trigger.trim() || !evidence.trim()) {
      toast.error('Trigger and evidence fields are required');
      setModalTab('details');
      return;
    }
    if (!responsible || !accountable) {
      toast.error('Responsible and accountable roles are required');
      setModalTab('resp');
      return;
    }
    if (!survey.trim()) {
      toast.error('Survey window is required');
      setModalTab('class');
      return;
    }
    // Doc: Class & Compliance fields are required (can be N/A if not applicable).
    // We keep inputs editable so vessel can verify/update.
    const norm = (v) => String(v || '').trim();
    const isNA = (v) => norm(v).toUpperCase() === 'N/A';
    const classVals = [dnv, abs, lr, bv].map(norm);
    const hasAnyClassRef = classVals.some((v) => v && !isNA(v));
    if (!hasAnyClassRef) {
      toast.error('Add at least one Class reference (DNV/ABS/LR/BV) or set applicable value.');
      setModalTab('class');
      return;
    }
    if (!norm(ism)) {
      toast.error('ISM code ref is required');
      setModalTab('class');
      return;
    }
    if (!norm(marpol)) {
      toast.error('MARPOL ref is required (use N/A if not applicable)');
      setModalTab('class');
      return;
    }

    const desc = buildDescription();
    if (!desc.trim()) {
      toast.error('Could not build work order description');
      return;
    }

    setSaving(true);
    try {
      const payload = {
        vessel: vesselId,
        pmsSfiCode: sfiCode,
        title: title.trim().slice(0, 100),
        description: desc,
        priority: mapUiPriorityToApi(uiPriority),
        dueDate,
        plannedDate,
        assignedTo: [],
        pmsMetadata: {
          jobType,
          interval,
          evidenceRequired: evidence,
          triggerReason: trigger,
          remarks,
          responsibleRole: responsible,
          accountableRole: accountable,
          consulted,
          informed,
          classRefs: { dnv, abs, lr, bv },
          ismRef: ism,
          marpolRef: marpol,
          surveyWindow: survey,
          confinedSpaceRisk: confinedSpace,
          workflowStep: showShoreAlert ? 6 : accountable === 'Master' ? 5 : 3,
          uiPriorityLabel: uiPriority,
          source: 'manual',
          tankEntryRequirement: tankEntry,
          raciMatrix: { ...raciMatrix },
          woPreviewNumber
        }
      };

      const { data } = await api.post('/maintenance/work-orders', payload);
      toast.success(`Work order ${data.workOrderId} created`);
      onSuccess?.(data);
      onClose();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create work order');
    } finally {
      setSaving(false);
    }
  };

  if (!open) return null;

  return (
    <div
      className="pms-wo-overlay"
      role="presentation"
      onClick={(e) => e.target === e.currentTarget && !saving && onClose()}
    >
      <div className="pms-wo-modal" role="dialog" aria-labelledby="pms-wo-title" onClick={(e) => e.stopPropagation()}>
        <div className="pms-wo-modal-hdr">
          <h2 id="pms-wo-title">Create Work Order</h2>
          <button type="button" className="pms-wo-close" onClick={() => !saving && onClose()} aria-label="Close dialog">
            <X size={18} strokeWidth={2} aria-hidden />
          </button>
        </div>
        <div className="pms-wo-tabs pms-wo-steps" aria-label="Work order steps">
          {STEP_ORDER.map((stepKey, idx) => (
            <div
              key={stepKey}
              className={`pms-wo-tab pms-wo-step-chip${modalTab === stepKey ? ' active' : ''}${idx < currentStepIndex ? ' done' : ''}`}
            >
              <span className="pms-wo-step-number">{idx + 1}</span>
              <span>{STEP_LABELS[stepKey]}</span>
            </div>
          ))}
        </div>
        <div className="pms-wo-body" role="tabpanel">
          {modalTab === 'details' && (
            <div className="pms-wo-panel">
              <SectionTitle>Work order information</SectionTitle>
              <div className="pms-wo-grid2">
                <div className="pms-wo-field">
                  <label>WO number</label>
                  <input className="pms-wo-inp pms-wo-inp--ro" readOnly value={woPreviewNumber} title="Assigned on save" />
                </div>
                <div className="pms-wo-field">
                  <label>SFI code</label>
                  <input className="pms-wo-inp pms-wo-inp--ro" readOnly value={sfiCode || ''} />
                </div>
              </div>
              <div className="pms-wo-field">
                <label>
                  Task title <span className="pms-wo-req">*</span>
                </label>
                <input className="pms-wo-inp" value={title} onChange={(e) => setTitle(e.target.value)} />
              </div>
              <div className="pms-wo-grid3">
                <div className="pms-wo-field">
                  <label>
                    Priority <span className="pms-wo-req">*</span>
                  </label>
                  <select className="pms-wo-inp" value={uiPriority} onChange={(e) => setUiPriority(e.target.value)}>
                    <option value="Routine">Routine</option>
                    <option value="Essential">Essential</option>
                    <option value="Critical">Critical</option>
                  </select>
                </div>
                <div className="pms-wo-field">
                  <label>
                    Interval <span className="pms-wo-req">*</span>
                  </label>
                  <select
                    className="pms-wo-inp"
                    value={interval}
                    onChange={(e) => setInterval(e.target.value)}
                  >
                    {[
                      'Annual',
                      'Semi-Annual',
                      'Quarterly',
                      'Monthly',
                      'Weekly',
                      'Days',
                      'Hours'
                    ].map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                    {interval && ![
                      'Annual',
                      'Semi-Annual',
                      'Quarterly',
                      'Monthly',
                      'Weekly',
                      'Days',
                      'Hours'
                    ].includes(interval) ? (
                      <option value={interval}>{interval}</option>
                    ) : null}
                  </select>
                </div>
                <div className="pms-wo-field">
                  <label>
                    Job type <span className="pms-wo-req">*</span>
                  </label>
                  <select className="pms-wo-inp" value={jobType} onChange={(e) => setJobType(e.target.value)}>
                    {JOB_TYPES.map((j) => (
                      <option key={j} value={j}>
                        {j}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="pms-wo-grid2">
                <div className="pms-wo-field">
                  <label>
                    Planned date <span className="pms-wo-req">*</span>
                  </label>
                  <input
                    type="date"
                    className="pms-wo-inp"
                    value={plannedDate}
                    onChange={(e) => setPlannedDate(e.target.value)}
                  />
                </div>
                <div className="pms-wo-field">
                  <label>
                    Due date <span className="pms-wo-req">*</span>
                  </label>
                  <input type="date" className="pms-wo-inp" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
                </div>
              </div>
              <div className="pms-wo-field">
                <label>
                  Trigger / reason <span className="pms-wo-req">*</span>
                </label>
                <input className="pms-wo-inp" value={trigger} onChange={(e) => setTrigger(e.target.value)} />
              </div>
              <div className="pms-wo-field">
                <label>
                  Evidence required <span className="pms-wo-req">*</span>
                </label>
                <textarea className="pms-wo-ta" rows={2} value={evidence} onChange={(e) => setEvidence(e.target.value)} />
              </div>
              <div className="pms-wo-field">
                <label>Remarks / notes</label>
                <textarea
                  className="pms-wo-ta"
                  rows={2}
                  placeholder="Additional instructions…"
                  value={remarks}
                  onChange={(e) => setRemarks(e.target.value)}
                />
              </div>
              {uiPriority === 'Critical' && (
                <div className="pms-wo-alert pms-wo-alert--crit">
                  <span>⚠</span>
                  <div>
                    <strong>Critical task</strong> — Shore Superintendent approval required after Master countersignature. WO
                    will be locked from execution until approved via Client Portal.
                  </div>
                </div>
              )}
              {uiPriority === 'Essential' && (
                <div className="pms-wo-alert pms-wo-alert--warn">
                  <span>⚠</span>
                  <div>
                    <strong>Essential task</strong> — Master countersignature required. No shore escalation needed.
                  </div>
                </div>
              )}
            </div>
          )}

          {modalTab === 'resp' && (
            <div className="pms-wo-panel">
              <SectionTitle>Responsibility assignment</SectionTitle>
              <p className="pms-wo-hint">
                Assign who is responsible, accountable, consulted, and informed (RACI). The <strong>Accountable</strong> field
                determines if shore approval is required.
              </p>
              <div className="pms-wo-grid2">
                <div className="pms-wo-field">
                  <label>
                    Primary responsible <span className="pms-wo-req">*</span>
                  </label>
                  <select className="pms-wo-inp" value={responsible} onChange={(e) => setResponsible(e.target.value)}>
                    <option value="">-- Select Role --</option>
                    <option value="Master">Master</option>
                    <option value="Chief Officer">Chief Officer</option>
                    <option value="Chief Engineer">Chief Engineer</option>
                    <option value="Second Engineer">Second Engineer</option>
                    <option value="HSQE Manager">HSQE Manager</option>
                    <option value="Technical Superintendent">Technical Superintendent</option>
                    <option value="Bosun">Bosun</option>
                    <option value="ETO">ETO</option>
                  </select>
                </div>
                <div className="pms-wo-field">
                  <label>
                    Accountable (approver) <span className="pms-wo-req">*</span>
                  </label>
                  <select className="pms-wo-inp" value={accountable} onChange={(e) => setAccountable(e.target.value)}>
                    <option value="">-- Select --</option>
                    <option value="Master">Master</option>
                    <option value="Chief Officer">Chief Officer</option>
                    <option value="Chief Engineer">Chief Engineer</option>
                    <option value="Shore Superintendent">Shore Superintendent</option>
                    <option value="Management">Management</option>
                  </select>
                </div>
                <div className="pms-wo-field">
                  <label>Consulted</label>
                  <select className="pms-wo-inp" value={consulted} onChange={(e) => setConsulted(e.target.value)}>
                    <option value="">-- Optional --</option>
                    <option value="HSQE Manager">HSQE Manager</option>
                    <option value="Class Surveyor">Class Surveyor</option>
                    <option value="Technical Superintendent">Technical Superintendent</option>
                  </select>
                </div>
                <div className="pms-wo-field">
                  <label>Informed</label>
                  <select className="pms-wo-inp" value={informed} onChange={(e) => setInformed(e.target.value)}>
                    <option value="">-- Optional --</option>
                    <option value="Master">Master</option>
                    <option value="Shore Superintendent">Shore Superintendent</option>
                    <option value="DPA">DPA</option>
                    <option value="Management">Management</option>
                  </select>
                </div>
              </div>
              {showShoreAlert && (
                <div className="pms-wo-alert pms-wo-alert--crit">
                  <span>🔔</span>
                  <div>
                    <strong>Shore escalation required.</strong> Because Accountable = Shore Superintendent or Management, this
                    WO will be sent to the Client Portal after Master countersignature. The WO will be locked from execution
                    until approved.
                  </div>
                </div>
              )}
              {showMasterAlert && !showShoreAlert && (
                <div className="pms-wo-alert pms-wo-alert--warn">
                  <span>ℹ</span>
                  <div>
                    <strong>Master countersignature required.</strong> WO will remain on vessel — no shore escalation. Master
                    must countersign before execution.
                  </div>
                </div>
              )}
              <div className="pms-wo-divider-label">RACI matrix</div>
              <div className="pms-wo-raci-wrap pms-wo-raci-wrap--matrix">
                <table className="pms-wo-raci pms-wo-raci--matrix">
                  <thead>
                    <tr>
                      <th>Role</th>
                      <th>Responsible (R)</th>
                      <th>Accountable (A)</th>
                      <th>Consulted (C)</th>
                      <th>Informed (I)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {RACI_TABLE_ROWS.map((row) => (
                      <tr key={row.key}>
                        <td>
                          <span className={row.badgeClass}>{row.label}</span>
                        </td>
                        {RACI_LETTERS.map((L) => (
                          <td key={L}>
                            <input
                              type="checkbox"
                              className={`pms-wo-raci-cb${L === 'A' ? ' pms-wo-raci-cb--a' : ''}`}
                              checked={!!raciMatrix[row.key]?.[L]}
                              onChange={() => toggleRaci(row.key, L)}
                              aria-label={`${row.label} ${L}`}
                            />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="pms-wo-field">
                <label>Responsibility notes</label>
                <textarea
                  className="pms-wo-ta"
                  rows={2}
                  placeholder="Delegation, escalation path, or authority notes…"
                  value={respNotes}
                  onChange={(e) => setRespNotes(e.target.value)}
                />
              </div>
            </div>
          )}

          {modalTab === 'class' && (
            <div className="pms-wo-panel">
              <SectionTitle>Class society references</SectionTitle>
              <div className="pms-wo-grid4">
                <div className="pms-wo-field">
                  <label>DNV</label>
                  <input className="pms-wo-inp" value={dnv} onChange={(e) => setDnv(e.target.value)} placeholder="e.g. Pt.3 Ch.1 (or N/A)" />
                </div>
                <div className="pms-wo-field">
                  <label>ABS</label>
                  <input className="pms-wo-inp" value={abs} onChange={(e) => setAbs(e.target.value)} placeholder="e.g. Part 3 Hull (or N/A)" />
                </div>
                <div className="pms-wo-field">
                  <label>LR</label>
                  <input className="pms-wo-inp" value={lr} onChange={(e) => setLr(e.target.value)} placeholder="e.g. ShipRight Hull (or N/A)" />
                </div>
                <div className="pms-wo-field">
                  <label>BV</label>
                  <input className="pms-wo-inp" value={bv} onChange={(e) => setBv(e.target.value)} placeholder="e.g. NR600 (or N/A)" />
                </div>
              </div>
              <SectionTitle>Regulatory references</SectionTitle>
              <div className="pms-wo-grid4">
                <div className="pms-wo-field">
                  <label>
                    ISM code ref <span className="pms-wo-req">*</span>
                  </label>
                  <input className="pms-wo-inp" value={ism} onChange={(e) => setIsm(e.target.value)} placeholder="e.g. ISM 10" />
                </div>
                <div className="pms-wo-field">
                  <label>
                    MARPOL ref <span className="pms-wo-req">*</span>
                  </label>
                  <input className="pms-wo-inp" value={marpol} onChange={(e) => setMarpol(e.target.value)} placeholder="e.g. MARPOL I (or N/A)" />
                </div>
                <div className="pms-wo-field">
                  <label>
                    Survey window <span className="pms-wo-req">*</span>
                  </label>
                  <input className="pms-wo-inp" value={survey} onChange={(e) => setSurvey(e.target.value)} placeholder="e.g. Annual" />
                </div>
                <div className="pms-wo-field">
                  <label>Confined space risk</label>
                  <select className="pms-wo-inp" value={confinedSpace} onChange={(e) => setConfinedSpace(e.target.value)}>
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                    <option value="N/A">N/A</option>
                  </select>
                </div>
              </div>
              <SectionTitle>Special requirements</SectionTitle>
              <div className="pms-wo-grid2">
                <div className="pms-wo-field">
                  <label>Tank entry requirements</label>
                  <select className="pms-wo-inp" value={tankEntry} onChange={(e) => setTankEntry(e.target.value)}>
                    <option value="None">None</option>
                    <option value="Permit required">Permit required</option>
                    <option value="Enclosed space entry procedure">Enclosed space entry procedure</option>
                    <option value="Gas-free certificate required">Gas-free certificate required</option>
                  </select>
                </div>
                <div className="pms-wo-field">
                  <label>Evidence minimum</label>
                  <input
                    className="pms-wo-inp pms-wo-inp--ro"
                    readOnly
                    value={
                      uiPriority === 'Critical'
                        ? '2 items + superintendent sign-off'
                        : uiPriority === 'Essential'
                          ? '1 inspection report or cert'
                          : '1 evidence item minimum'
                    }
                  />
                </div>
              </div>
              <div className="pms-wo-alert pms-wo-alert--info">
                <span>ℹ</span>
                <div>Class references auto-filled from SFI task data. Survey window determines next WO scheduling after closure.</div>
              </div>
            </div>
          )}
        </div>
        <div className="pms-wo-footer">
          <button type="button" className="pms-wo-btn" disabled={saving} onClick={onClose}>
            Cancel
          </button>
          {currentStepIndex > 0 && (
            <button type="button" className="pms-wo-btn" disabled={saving} onClick={goPrevStep}>
              Back
            </button>
          )}
          {!isLastStep ? (
            <button type="button" className="pms-wo-btn pms-wo-btn--primary" disabled={saving} onClick={goNextStep}>
              Next step
            </button>
          ) : (
            <button type="button" className="pms-wo-btn pms-wo-btn--primary" disabled={saving} onClick={handleSubmit}>
              {saving ? (
                'Saving…'
              ) : (
                <>
                  <Check className="pms-wo-btn-icon" size={16} strokeWidth={2.5} aria-hidden />
                  Create work order
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
