import { create } from 'zustand';
import { roleLabels, workflows } from '../constants/workflows';
import { bulletinSeed } from '../mocks/bulletinSeed';
import { ncrRequestSeed } from '../mocks/ncrRequestSeed';
import { advanceEscalation, escalationEntry, escalationRecords, escalationRole, escalationSupervisors } from './escalationWorkflow';
import { useMeetingStore } from './meetingService';
import { useTrainingStore } from './trainingService';
import { observationSeed } from '../mocks/observationSeed';
import { useInspectionStore } from './inspectionService';
import { useCapaStore } from './capaService';
import { useDrillStore } from './drillService';
import { useRiskStore } from './riskService';
import { useNearMissStore } from './nearMissService';
import { useIncidentStore } from './incidentService';
import { useTaskStore } from './taskService';

const storageKey = 'dexcentral-fso-bulletins-v1';
const ncrStorageKey = 'dexcentral-fso-ncr-requests-v1';
const documentStorageKey = 'dexcentral-fso-document-changes-v1';
const escalationKey = 'dexcentral-fso-bulletin-escalations-v1';
const draftKey = 'dexcentral-fso-escalation-drafts-v1';
const workflow = workflows['WF-BUL'];

function readRecords(key) {
  try {
    const records = JSON.parse(localStorage.getItem(key) || '[]');
    return Array.isArray(records) ? records.filter((record) => record?.id && record.values) : [];
  } catch {
    return [];
  }
}

function readEscalationDrafts() {
  try {
    return JSON.parse(localStorage.getItem(draftKey)) || {};
  } catch {
    return {};
  }
}

function createEscalation(records, values, relatedId, autoOwner, slaStep) {
  const sequence = Math.max(24, ...records.map(({ id }) => Number(id.split('-').pop()) || 0));
  const role = autoOwner ? 'SYS' : 'FSO';
  const entry = escalationEntry(role, `${autoOwner ? 'SLA breached — raised automatically' : 'Escalated to ' + values.to} — ${values.why}: ${values.details}`);
  return {
    id: `ESC-2026-${String(sequence + 1).padStart(3, '0')}`,
    relatedId, values: { ...values, rel: relatedId }, date: entry.date,
    raiser: autoOwner || 'FSO', auto: Boolean(autoOwner), slaStep, history: [entry],
  };
}

export const useRequestStore = create((set, get) => ({
  submitted: readRecords(storageKey).filter((record) => Array.isArray(record.history)),
  drafts: [],
  ncrRequests: readRecords(ncrStorageKey).filter((record) => Array.isArray(record.history)),
  ncrDrafts: [],
  documentChanges: readRecords(documentStorageKey).filter((record) => Array.isArray(record.history)),
  escalations: readRecords(escalationKey),
  escalationDrafts: readEscalationDrafts(),
  viewedId: null,
  showRequest: (id) => set({ viewedId: id }),
  closeRequest: () => set({ viewedId: null }),
  saveBulletin: (values, action, draftId) => get().saveRequest(values, action, draftId),
  saveNcrRequest: (values, action, draftId) => get().saveRequest(values, action, draftId, 'NCRR'),
  saveDocumentChange: (values, action, draftId) => {
    const records = readRecords(documentStorageKey);
    const existing = records.find(({ id }) => id === draftId);
    if (draftId && existing?.status !== 'Draft') throw new Error('Only SMS change drafts can be edited.');
    if (!['draft', 'submit'].includes(action)) throw new Error('Choose Save Draft or Submit.');
    const draft = action === 'draft';
    if (!draft && !['docno', 'title', 'desc'].every((field) => values[field]?.trim())) {
      throw new Error('Choose a document and enter the proposed change and reason.');
    }
    const sequence = Math.max(43, ...records.map(({ id }) => Number(id.split('-').pop()) || 0));
    const entry = escalationEntry('FSO', draft ? 'Draft saved' : 'SMS change request submitted to the QHSE Manager');
    const record = {
      id: existing?.id || `DOC-2026-${String(sequence + 1).padStart(3, '0')}`,
      vessel: 'All', values, status: draft ? 'Draft' : 'Submitted', step: draft ? 0 : 1,
      created: existing?.created || entry.date, history: [...(existing?.history || []), entry],
    };
    const updated = [record, ...records.filter(({ id }) => id !== record.id)];
    localStorage.setItem(documentStorageKey, JSON.stringify(updated));
    set({ documentChanges: updated });
    return record;
  },
  saveRequest: (values, action, draftId, prefix = 'SB') => {
    const isNcr = prefix === 'NCRR';
    const draftsKey = isNcr ? 'ncrDrafts' : 'drafts';
    const submittedKey = isNcr ? 'ncrRequests' : 'submitted';
    const key = isNcr ? ncrStorageKey : storageKey;
    const { [draftsKey]: drafts } = get();
    const submitted = readRecords(key);
    const draft = drafts.find((record) => record.id === draftId);
    const seed = isNcr ? ncrRequestSeed : bulletinSeed;
    const ids = [...seed, ...submitted, ...drafts].map(({ id }) => Number(id.split('-').pop()) || 0);
    const nextId = `${prefix}-2026-${String(Math.max(...ids) + 1).padStart(3, '0')}`;
    const id = draft && !submitted.some((record) => record.id === draft.id) ? draft.id : nextId;
    const isDraft = action === 'draft';
    const date = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric' }).format(new Date());
    const record = {
      id, values: { ...values }, step: isDraft ? 0 : 1,
      status: isDraft ? 'Draft' : 'Submitted', created: draft?.created || date,
      submittedAt: isDraft ? undefined : Date.now(),
      history: [...(draft?.history || []), {
        role: 'FSO', action: isDraft ? 'Draft saved' : isNcr ? 'NCR request submitted to the QHSE Manager' : 'Draft bulletin — submitted to the Safety Manager', date,
      }],
    };
    const remainingDrafts = drafts.filter((item) => item.id !== draftId);

    if (isDraft) {
      set({ [draftsKey]: [record, ...remainingDrafts] });
    } else {
      const updated = [record, ...submitted];
      localStorage.setItem(key, JSON.stringify(updated));
      set({ [submittedKey]: updated, [draftsKey]: remainingDrafts });
    }
    return record;
  },
  saveLinkedEscalation: (relatedId, values, action) => {
    const relatedRecord = getEscalationSource(relatedId);
    if (!relatedRecord || relatedRecord.status === 'Draft' ||
        (/^(MTG|TBT|INSP|CAPA|DRL|RA|NM|INC|TSK)-/.test(relatedId) && ['Closed', 'Rejected'].includes(relatedRecord.status))) {
      throw new Error('Choose an open submitted record.');
    }
    return get().saveEscalation(values, action, relatedId);
  },
  saveEscalation: (values, action, linkedId) => {
    const relatedId = linkedId || values.rel?.trim();
    const draftId = linkedId || 'standalone';
    const drafts = readEscalationDrafts();
    if (action === 'draft') {
      const updated = { ...drafts, [draftId]: values };
      localStorage.setItem(draftKey, JSON.stringify(updated));
      set({ escalationDrafts: updated });
      return null;
    }
    if (!escalationRole(values.to) || !['why', 'pri', 'subj', 'details'].every((key) => values[key]?.trim())) {
      throw new Error('Please complete the required fields.');
    }
    const escalations = readRecords(escalationKey);
    const record = createEscalation(escalations, values, relatedId);
    const updated = [record, ...escalations];
    localStorage.setItem(escalationKey, JSON.stringify(updated));
    delete drafts[draftId];
    set({ escalations: updated, escalationDrafts: drafts });
    try { localStorage.setItem(draftKey, JSON.stringify(drafts)); } catch { /* Submission is already saved. */ }
    return record;
  },
  actOnEscalation: (id, formId, action, fields) => {
    const saved = readRecords(escalationKey);
    const current = escalationRecords(saved).find((record) => record.id === id);
    const record = advanceEscalation(current, formId, action, fields);
    const updated = [record, ...saved.filter((item) => item.id !== id)];
    localStorage.setItem(escalationKey, JSON.stringify(updated));
    set({ escalations: updated });
    return record;
  },
  runEscalationSlaCheck: () => {
    const saved = readRecords(escalationKey);
    const updated = [...saved];
    const now = new Date();
    const today = new Intl.DateTimeFormat('sv-SE', { year: 'numeric', month: '2-digit', day: '2-digit' }).format(now);
    const requests = [
      ...bulletinSeed, ...readRecords(storageKey),
      ...ncrRequestSeed, ...readRecords(ncrStorageKey),
    ];
    for (const { id, values, step, status, submittedAt } of requests) {
      if (['Draft', 'Closed', 'Rejected'].includes(status)) continue;
      const [owner, action, sla] = workflows[id.startsWith('NCRR-') ? 'WF-NCRR' : 'WF-BUL'].steps[step] || [];
      const to = escalationSupervisors[owner];
      if (!to || updated.some((record) => record.auto && record.relatedId === id && record.slaStep === step)) continue;
      const duration = /^(\d+)([hd])$/.exec(sla || '');
      const deadline = submittedAt && step === 1 && duration
        ? submittedAt + Number(duration[1]) * (duration[2] === 'd' ? 86_400_000 : 3_600_000)
        : null;
      const due = values.due;
      if (due ? due >= today : !deadline || deadline >= now.getTime()) continue;
      const dueLabel = due || new Date(deadline).toLocaleString('en-GB');
      updated.unshift(createEscalation(updated, {
        to: roleLabels[to], pri: 'High', why: 'SLA breached — no response',
        vessel: values.vessel || values.ves || 'All',
        subj: `SLA breached — ${id}: ${action} (due ${dueLabel})`,
        details: `${roleLabels[owner]} has not completed "${action}" by ${dueLabel}.`,
      }, id, owner, step));
    }
    if (updated.length !== saved.length) {
      localStorage.setItem(escalationKey, JSON.stringify(updated));
      set({ escalations: updated });
    }
    return updated.length - saved.length;
  },
}));

export function getEscalation(id) {
  return escalationRecords(useRequestStore.getState().escalations).find((record) => record.id === id);
}

export function getBulletin(id) {
  const { drafts, submitted } = useRequestStore.getState();
  return [...drafts, ...submitted, ...bulletinSeed].find((record) => record.id === id);
}

export function getRequestRecord(id) {
  if (id?.startsWith('DOC-')) return useRequestStore.getState().documentChanges.find((record) => record.id === id);
  if (!id?.startsWith('NCRR-')) return getBulletin(id);
  const { ncrDrafts, ncrRequests } = useRequestStore.getState();
  return [...ncrDrafts, ...ncrRequests, ...ncrRequestSeed].find((record) => record.id === id);
}

export function getEscalationSource(id) {
  if (id === observationSeed.id) return observationSeed;
  if (id?.startsWith('TSK-')) return useTaskStore.getState().records.find((record) => record.id === id);
  if (id?.startsWith('INC-')) return useIncidentStore.getState().records.find((record) => record.id === id);
  if (id?.startsWith('NM-')) return useNearMissStore.getState().records.find((record) => record.id === id);
  if (id?.startsWith('RA-')) return useRiskStore.getState().records.find((record) => record.id === id);
  if (id?.startsWith('DRL-')) return useDrillStore.getState().records.find((record) => record.id === id);
  if (id?.startsWith('CAPA-')) return useCapaStore.getState().records.find((record) => record.id === id);
  if (id?.startsWith('INSP-')) return useInspectionStore.getState().records.find((record) => record.id === id);
  if (id?.startsWith('MTG-')) return useMeetingStore.getState().records.find((record) => record.id === id);
  if (id?.startsWith('TBT-')) return useTrainingStore.getState().records.find((record) => record.id === id);
  return getRequestRecord(id);
}

export function bulletinWorkflowStatus(record) {
  return requestWorkflowStatus(record, workflow);
}

export function requestWorkflowStatus(record, definition = workflows['WF-NCRR']) {
  if (record.status === 'Draft') return [{ text: 'Draft', badge: 'gray' }];
  const [role, action] = definition.steps[record.step];
  return [
    { text: `Step ${record.step + 1}/${definition.steps.length}`, badge: 'blue' },
    { text: `${action} · ${roleLabels[role] || role}`, muted: true },
  ];
}
