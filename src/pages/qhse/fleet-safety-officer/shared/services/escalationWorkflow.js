import { roleLabels } from '../constants/workflows';

export const escalationForms = ['f-esc-resubmit', 'f-esc-ack', 'f-esc-resolve', 'f-esc-confirm'];
export const escalationSupervisors = {
  MASTER: 'SUPT', SA: 'FSO', FSO: 'SUPT', SUPT: 'SM', SM: 'DPA',
  QM: 'DPA', PSC: 'QM', ENV: 'QM', TECH: 'SM', CRW: 'SM', DPA: 'MD',
};

const seed = [
  {
    id: 'ESC-2026-020', raiser: 'FSO', recipient: 'TECH', date: '26 Apr, 08:30',
    values: {
      to: roleLabels.TECH, subj: 'Davit winch motor — no work order after 48h',
      pri: 'High', why: 'Equipment defect not actioned', rel: 'INC-2026-039', vessel: 'MT Global Horizon',
      details: 'Lifeboat davit winch motor failed (INC-2026-039). No work order raised after 48h; LSA is detainable.',
    },
    history: [{ role: 'FSO', action: 'Raise escalation — reason: No work order 48h after LSA defect', date: '26 Apr, 08:30' }],
  },
  {
    id: 'ESC-2026-022', raiser: 'FSO', recipient: 'SUPT', auto: true, date: '28 Apr, 06:00',
    values: {
      to: roleLabels.SUPT, subj: 'SLA breached — RA-010: Completeness check (24h)',
      pri: 'High', why: 'SLA breached — no response', rel: 'RA-010', vessel: 'MV Sea Venture',
      details: 'Fleet Safety Officer has not completed "Completeness check" within 24h.',
    },
    history: [{ role: 'SYS', action: 'SLA breached — raised automatically — reason: FSO completeness check over 24h', date: '28 Apr, 06:00' }],
  },
];

export function escalationRole(label) {
  return Object.keys(roleLabels).find((role) => roleLabels[role] === label);
}

export function normalizeEscalation(record) {
  return {
    step: 1, status: 'Escalated', raiser: 'FSO', recipient: escalationRole(record.values.to),
    chain: [], relatedId: record.bulletinId || record.values.rel,
    history: [{ role: 'FSO', action: `Escalated to ${record.values.to} — ${record.values.why}`, date: record.date }],
    ...record,
  };
}

export function escalationRecords(saved) {
  return [...saved, ...seed.filter((record) => !saved.some(({ id }) => id === record.id))].map(normalizeEscalation);
}

export const escalationIsOpen = ({ status }) => status !== 'Closed' && status !== 'Withdrawn';

export function escalationOwner(record) {
  if (!escalationIsOpen(record)) return null;
  return record.step === 0 || record.step === 3 ? record.raiser : record.recipient;
}

export function escalationEntry(role, action) {
  return {
    role, action,
    date: new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }).format(new Date()),
  };
}

export function advanceEscalation(record, formId, action, fields) {
  if (!record || escalationOwner(record) !== 'FSO' || escalationForms[record.step] !== formId) {
    throw new Error('This escalation is no longer waiting for this action.');
  }
  const { step, recipient, chain, history } = record;
  const next = { ...record, values: { ...record.values } };
  const reason = String(fields.last_reason || '').trim();
  const requireText = (value, message) => {
    if (!String(value || '').trim()) throw new Error(message);
  };
  let note;
  if (['return', 'escalate', 'reject'].includes(action)) requireText(reason, 'Enter a reason for this action.');

  switch (action) {
    case 'acknowledge':
      if (step !== 1) break;
      Object.assign(next, { step: 2, status: 'Acknowledged' });
      Object.assign(next.values, { plan_by: fields.plan_by, ack_note: fields.ack_note });
      note = ['Acknowledged', fields.plan_by, fields.ack_note].filter(Boolean).join(' — ');
      break;
    case 'approve':
      if (step !== 2) break;
      requireText(fields.decision, 'Choose a decision.');
      requireText(fields.resolution, 'Enter the action taken.');
      Object.assign(next, { step: record.auto ? 4 : 3, status: record.auto ? 'Closed' : 'Resolved · Pending Confirmation' });
      Object.assign(next.values, { decision: fields.decision, resolution: fields.resolution, follow_ref: fields.follow_ref, evidence: fields.evidence });
      note = `Resolved — ${fields.decision}: ${fields.resolution}`;
      break;
    case 'return':
      if (![1, 2, 3].includes(step)) break;
      Object.assign(next, { step: step === 3 ? 2 : 0, status: step === 3 ? 'Reopened' : 'Returned' });
      next.values.last_reason = reason;
      note = `${next.status} — ${reason}`;
      break;
    case 'escalate': {
      if (![1, 2].includes(step)) break;
      const supervisor = escalationSupervisors[recipient] || 'DPA';
      Object.assign(next, { step: 1, status: 'Escalated', recipient: supervisor, chain: [...chain, recipient] });
      Object.assign(next.values, { to: roleLabels[supervisor], last_reason: reason });
      note = `Escalated further to ${next.values.to} — ${reason}`;
      break;
    }
    case 'send':
      if (step !== 0) break;
      requireText(fields.more, 'Enter the additional information before resubmitting.');
      Object.assign(next, { step: 1, status: 'Escalated' });
      next.values.more = fields.more;
      note = `Resubmitted — ${fields.more}`;
      break;
    case 'reject':
      if (step !== 0) break;
      Object.assign(next, { step: 4, status: 'Withdrawn' });
      note = `Withdrawn — ${reason}`;
      break;
    case 'close':
      if (step !== 3) break;
      Object.assign(next, { step: 4, status: 'Closed' });
      note = 'Confirmed resolution — Closed';
      break;
    default:
      break;
  }
  if (!note) throw new Error('This action is unavailable for the current step.');
  return { ...next, history: [...history, escalationEntry('FSO', note)] };
}
