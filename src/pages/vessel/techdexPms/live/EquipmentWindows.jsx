/** Windows for a corrective job, a maintenance plan, running hours and equipment. */
import React, { useMemo, useState } from 'react';
import { addDailyReading, addEquipment, addPlan, addReading, changeEquipment, changePlan, raiseJob } from '../../../../services/v2/maintenanceApi';
import { useTechDexPms } from '../context/TechDexPmsContext';
import { deptFromSFI } from '../utils/sfiUtils';
import { useLivePms, useSend } from './livePms';
import { addDays, DEPARTMENTS, filled, hoursText, nextCode, numberOrNull, planBody, PRIORITY_OF, READINGS, SEVERITIES, today } from './liveRules';
import { Ask, EquipmentPicker, FormWindow, Info, useAnswers, useRanks, WhoAndHow } from './parts';

const guess = (selected) => (selected ? deptFromSFI(selected.label.split(' ')[0], selected.label) : 'engine');

const TITLE_LENGTH = 300;
export function RaiseWindow() {
  const { vessel, selected, user } = useLivePms();
  const { busy, error, send } = useSend();
  const ranks = useRanks();
  const [equipment, setEquipment] = useState(selected);
  const form = useAnswers({
    description: '', department: guess(selected), severity: 'medium', roleKey: ranks.some(([key]) => key === user.roleKey) ? user.roleKey : '', dueOn: today(), defectRef: '', parts: '', dryDock: false,
  });
  const { v } = form;
  const save = () => {
    const { description, ...rest } = v;
    const text = description.trim();
    const title = text.split('\n')[0].slice(0, TITLE_LENGTH);
    return raiseJob({ ...filled(rest), title, ...(title === text ? {} : { instructions: text }), priority: PRIORITY_OF[v.severity], vesselId: vessel.id, equipment: equipment.ref });
  };
  return (
    <FormWindow icon="fa-triangle-exclamation" title="Create Non-Scheduled Job" action="Create job" busy={busy} error={error}
      ready={Boolean(equipment && v.description.trim().split('\n')[0].length >= 5 && v.roleKey && v.dueOn)}
      onSubmit={() => send(save, 'Defect logged and corrective job created')}>
      <div className="fg full"><Info>Raises a corrective job and defect record in the PMS workspace (ISM failure reporting flow).</Info></div>
      {form.area('description', 'Defect / work description', { need: true })}
      <EquipmentPicker value={equipment} onChange={setEquipment} />
      {form.choice('department', 'Department', DEPARTMENTS)}
      {form.choice('severity', 'Severity', SEVERITIES)}
      {form.choice('roleKey', 'Raised by', [['', 'Choose a rank'], ...ranks], { need: true, hint: 'The job is assigned to this rank' })}
      {form.date('dueOn', 'To be done by', { need: true })}
      {form.text('defectRef', 'Defect report number', { hint: 'If one was sent' })}
      {form.text('parts', 'Parts needed')}
      {form.tick('dryDock', 'To be done in dry dock')}
    </FormWindow>
  );
}

const EMPTY_PLAN = {
  taskCode: '',  task: '', procedure: '', everyCount: '', everyUnit: 'months', everyHours: '', roleKey: '', priority: 'C', statutory: false, regulation: '', estHours: '', parts: '', lastDoneOn: '', lastDoneHours: '',
};
const asText = (plan) => Object.fromEntries(Object.keys(EMPTY_PLAN).map((k) => [k, typeof EMPTY_PLAN[k] === 'boolean' ? plan[k] : String(plan[k] ?? EMPTY_PLAN[k])]));

/** `plan`: change this one. Without it: a new plan for the equipment chosen in the tree. */
export function PlanWindow({ plan }) {
  const { vessel, selected, summary } = useLivePms();
  const { busy, error, send } = useSend();
  const mine = DEPARTMENTS.filter(([key]) => summary.rights.planDepartments.includes(key));
  const [equipment, setEquipment] = useState(selected);
  const department = plan?.department || (mine.some(([key]) => key === guess(selected)) ? guess(selected) : mine[0][0]);
  const form = useAnswers({ ...(plan ? asText(plan) : EMPTY_PLAN), department, reason: '' });
  const [retire, setRetire] = useState(false);
  const { v } = form;
  const total = plan ? plan.equipment.totalHours : equipment?.own?.hours?.total ?? null;
  const strict = plan && (plan.statutory || plan.priority === 'A') && !summary.rights.technicalAshore;
  const ready = retire ? v.reason.trim().length >= 5
    : (plan || equipment) && v.task.trim().length >= 3 && (v.everyCount || v.everyHours) && v.roleKey && v.lastDoneOn
      && (!v.everyHours || v.lastDoneHours !== '') && (!v.statutory || v.regulation.trim()) && (!plan || v.reason.trim().length >= 5);
  const save = () => {
    if (retire) return changePlan(plan.id, { status: 'retired', reason: v.reason });
    return plan ? changePlan(plan.id, { ...planBody(v), reason: v.reason }) : addPlan({ ...filled(planBody(v)), statutory: v.statutory, vesselId: vessel.id, equipment: equipment.ref });
  };
  return (
    <FormWindow icon="fa-calendar-check" title={plan ? 'Change Maintenance Plan' : 'Add Maintenance Plan'} action={retire ? 'Retire the plan' : plan ? 'Save changes' : 'Add plan'} busy={busy} error={error} ready={Boolean(ready)}
      onSubmit={() => send(save, retire ? 'Plan retired' : plan ? 'Plan changed' : 'Plan added, and its first job is open')}>
      {plan ? <div className="fg full"><b>{plan.equipment.code} {plan.equipment.name}</b></div> : <EquipmentPicker value={equipment} onChange={setEquipment} />}
      {strict ? <div className="fg full"><Info>This plan is statutory or priority A. Only Technical ashore can make it easier or retire it.</Info></div> : null}
      {retire ? null : (
        <>
          {form.text('taskCode', 'Task code', { hint: 'Such as ME-LO-RENEW' })}
          {form.text('task', 'Maintenance task', { need: true })}
          {form.area('procedure', 'How to do it')}
          {form.number('everyCount', 'Every', { hint: 'By calendar', min: 1, step: 1 })}
          {form.choice('everyUnit', 'Unit', [['days', 'Days'], ['months', 'Months'], ['years', 'Years']])}
          {form.number('everyHours', 'Or every (running hours)', { hint: total === null ? 'Report the running hours of this machine first' : 'With both, whichever comes first', min: 1, step: 1, disabled: total === null })}
          {form.date('lastDoneOn', 'Last done on', { need: true, max: addDays(today(), 1) })}
          {v.everyHours ? form.number('lastDoneHours', 'Last done at (total hours)', { need: true, hint: `Now: ${hoursText(total)}` }) : null}
          <WhoAndHow form={form} departments={mine} />
          {form.number('estHours', 'Hours of work')}
          {form.text('parts', 'Parts needed', { full: true })}
          {form.tick('statutory', 'Required by class, flag or a convention')}
          {v.statutory ? form.text('regulation', 'Which rule', { need: true, full: true }) : null}
        </>
      )}
      {plan ? form.area('reason', 'Why', { need: true, rows: 2 }) : null}
      {plan && !strict ? (
        <label className="verify-check" style={{ gridColumn: '1 / -1' }}>
          <input type="checkbox" style={{ width: 16, flex: 'none' }} checked={retire} onChange={(e) => setRetire(e.target.checked)} /> This plan is no longer needed
        </label>
      ) : null}
    </FormWindow>
  );
}

export function HoursWindow() {
  const { vessel, selected } = useLivePms();
  const { busy, error, send } = useSend();
  const [equipment, setEquipment] = useState(selected);
  const form = useAnswers({ kind: 'runhours', unit: '', readOn: today(), counterHours: '', counterReplaced: false, remarks: '' });
  const { v } = form;
  const byHours = v.kind === 'runhours';
  const [, , usualUnit] = READINGS.find(([key]) => key === v.kind);
  const last = byHours ? equipment?.own?.hours : null;
  const save = () => {
    const about = { vesselId: vessel.id, equipment: equipment.ref, ...filled({ readOn: v.readOn, remarks: v.remarks }) };
    if (byHours) return addReading({ ...about, counterHours: numberOrNull(v.counterHours), counterReplaced: v.counterReplaced });
    return addDailyReading({ ...about, kind: v.kind, value: numberOrNull(v.counterHours), unit: v.unit.trim() || usualUnit });
  };
  return (
    <FormWindow icon="fa-gauge-high" title="Daily Reading" action="Save reading" busy={busy} error={error} ready={Boolean(equipment && v.readOn && v.counterHours !== '' && (!byHours || !v.counterReplaced || v.remarks.trim()))}
      onSubmit={() => send(save, 'Reading saved')}>
      <EquipmentPicker value={equipment} onChange={setEquipment} />
      {form.choice('kind', 'Type', READINGS.map(([key, name]) => [key, name]), { need: true })}
      {form.date('readOn', 'Read on', { need: true, max: addDays(today(), 1) })}
      {form.number('counterHours', byHours ? 'Counter shows (hours)' : 'Value', { need: true, min: byHours ? 0 : undefined, hint: !byHours ? '' : last ? `Last: ${hoursText(last.counter)}` : 'First reading' })}
      {byHours ? null : form.text('unit', 'Unit', { placeholder: usualUnit })}
      {last ? form.tick('counterReplaced', 'The counter was replaced since the last reading') : null}
      {form.text('remarks', 'Remarks', { full: true, need: byHours && v.counterReplaced, hint: byHours && v.counterReplaced ? 'Why, and what the old counter showed' : '' })}
    </FormWindow>
  );
}

/** `own`: change this equipment. Without it: new equipment, under a sub-group or an item of the tree. */
export function EquipmentWindow({ own }) {
  const { vessel, equipment } = useLivePms();
  const { busy, error, send } = useSend();
  const { sfiData, sfiIndexes, selectedTreeCode } = useTechDexPms();
  const codes = useMemo(() => [...new Set([...sfiData.filter((r) => r[0] === 'I').map((r) => r[1]), ...equipment.map((e) => e.code)])], [sfiData, equipment]);
  const chosen = String(selectedTreeCode || '').split('.');
  // Digits of the catalogue code: 6 is the primary group, 60 the major group, 601 the sub-group.
  const [sub, setSub] = useState(/^\d{3}$/.test(chosen[0]) ? chosen[0] : '');
  const [major, setMajor] = useState(sub.slice(0, 2));
  const [primary, setPrimary] = useState(sub.slice(0, 1));
  const [item, setItem] = useState(sub && chosen.length > 1 ? chosen.slice(0, 2).join('.') : '');
  const options = (rows) => (rows || []).map((r) => [r[1], `${r[1]} — ${r[3]}`]).sort(([a], [b]) => a.localeCompare(b));
  const form = useAnswers({ code: nextCode(item || sub, codes), name: own?.name || '', maker: own?.maker || '', model: own?.model || '', serialNo: own?.serialNo || '', isoTag: own?.isoTag || '', uid: own?.uid || '', critical: Boolean(own?.critical), reason: '' });
  const [retire, setRetire] = useState(false);
  const { v, set } = form;
  const place = (nextPrimary, nextMajor, nextSub, nextItem) => {
    setPrimary(nextPrimary);
    setMajor(nextMajor);
    setSub(nextSub);
    setItem(nextItem);
    set('code', nextCode(nextItem || nextSub, codes));
  };
  const step = (label, value, rows, missing, onPick, first = 'Select…') => (
    <Ask label={label} full>
      {(id) => (
        <select id={id} value={value} disabled={Boolean(missing)} onChange={(e) => onPick(e.target.value)}>
          <option value="">{missing || first}</option>
          {options(rows).map(([code, name]) => <option key={name} value={code}>{name}</option>)}
        </select>
      )}
    </Ask>
  );
  const save = () => {
    const { code, reason, ...about } = v;
    if (own) return changeEquipment(own.id, { ...about, maker: about.maker || null, model: about.model || null, serialNo: about.serialNo || null, uid: about.uid || null, isoTag: about.isoTag || null, ...(retire ? { status: 'retired' } : {}), reason });
    return addEquipment({ ...filled(about), code, vesselId: vessel.id });
  };
  return (
    <FormWindow icon="fa-cube" title={own ? `Change ${own.code}` : 'Add New Equipment'} action={own ? 'Save changes' : 'Add equipment'} busy={busy} error={error}
      ready={Boolean(v.name.trim().length > 1 && (own ? v.reason.trim().length >= 5 : v.code))}
      onSubmit={() => send(save, own ? 'Equipment changed' : `Added ${v.code} ${v.name}`)}>
      {own ? null : (
        <>
          {step('Step 1: Select Primary Group *', primary, sfiIndexes.groups.map((r) => [r[0], String(r[1])[0], r[2], r[3]]), '', (code) => place(code, '', '', ''))}
          {step('Step 2: Select Major Group *', major, sfiIndexes.majByG[primary], primary ? '' : 'Select primary group first', (code) => place(primary, code, '', ''))}
          {step('Step 3: Select Sub-Group (Parent) *', sub, sfiIndexes.subByM[major], major ? '' : 'Select major group first', (code) => place(primary, major, code, ''))}
          {step('Step 4: Select Item (optional — to add below an existing item)', item, sfiIndexes.itByS[sub], sub ? '' : 'Select sub-group first', (code) => place(primary, major, sub, code), `— Add as new item under ${sub} —`)}
          {form.text('code', 'New Component Code', { need: true })}
        </>
      )}
      {form.text('name', 'Equipment Name', { need: true })}
      {form.text('isoTag', 'Equipment Category / ISO Tag', { placeholder: 'e.g. ROT – Rotating Equipment' })}
      {form.text('uid', 'Equipment UID (optional)')}
      {form.text('maker', 'Maker')}
      {form.text('model', 'Type or model')}
      {form.text('serialNo', 'Serial number')}
      {form.tick('critical', 'Critical: a sudden failure could be dangerous (ISM 10.3)')}
      {own ? form.area('reason', 'Why', { need: true, rows: 2 }) : null}
      {own ? (
        <label className="verify-check" style={{ gridColumn: '1 / -1' }}>
          <input type="checkbox" style={{ width: 16, flex: 'none' }} checked={retire} onChange={(e) => setRetire(e.target.checked)} /> No longer in use on this ship
        </label>
      ) : null}
    </FormWindow>
  );
}
