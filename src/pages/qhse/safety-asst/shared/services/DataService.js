/**
 * DataService.js - Central Data and Workflow State Store
 * Reference: Doc 00 §4.1, §4.5, §9.1, §9.2 · Doc 04 §8 seed
 */

import { create } from 'zustand';
import { WF, SEQ_INIT, SUP, RL, resolveEscRole } from '../constants/data';
import { seedInitialStore } from '../mocks/seed';

export const useSafetyAssistantDataStore = create(() => ({
  revision: 0,
  snapshot: null,
}));

/** v5 — demo seed + V3 reference alignment (PPE filing record, form tables). v4 — (Maria Santos + HTML demo rows). Bumped so empty v3 stores reseed once. */
const LSKEY = 'dexcentral_l1_qhse_v5';

function nowFormatted() {
  const d = new Date();
  const day = String(d.getDate()).padStart(2, '0');
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const month = months[d.getMonth()];
  const hours = String(d.getHours()).padStart(2, '0');
  const mins = String(d.getMinutes()).padStart(2, '0');
  return `${day} ${month}, ${hours}:${mins}`;
}

export function seedInitialRecords() {
  return seedInitialStore();
}

class DataServiceClass {
  constructor() {
    this.store = this.loadStore();
    useSafetyAssistantDataStore.setState({ snapshot: this.store, revision: 0 });

    if (typeof window !== 'undefined') {
      window.addEventListener('storage', (e) => {
        if (e.key === LSKEY) {
          this.store = this.loadStore();
          this.notify();
        }
      });
    }
  }

  loadStore() {
    try {
      const data = localStorage.getItem(LSKEY);
      if (data) {
        const parsed = JSON.parse(data);
        // Non-null store with recs array is valid (including user-cleared empty after reset restores seed via resetDemo)
        if (parsed && Array.isArray(parsed.recs)) {
          return parsed;
        }
      }
    } catch {
      // LocalStorage access error
    }
    const initial = seedInitialRecords();
    this.saveStore(initial);
    return initial;
  }

  saveStore(storeToSave = this.store) {
    try {
      localStorage.setItem(LSKEY, JSON.stringify(storeToSave));
    } catch (e) {
      console.error('DataService: Failed to save to localStorage', e);
    }
  }

  subscribe(callback) {
    return useSafetyAssistantDataStore.subscribe((state) => callback(state.snapshot));
  }

  notify() {
    useSafetyAssistantDataStore.setState((s) => ({
      revision: s.revision + 1,
      snapshot: this.store,
    }));
  }

  resetDemo() {
    this.store = seedInitialRecords();
    this.saveStore();
    this.notify();
  }

  nextId(prefix) {
    const seq = this.store.seq || (this.store.seq = { ...SEQ_INIT });
    const count = (seq[prefix] = (seq[prefix] || 0) + 1);
    this.saveStore();
    return `${prefix}-2026-${String(count).padStart(3, '0')}`;
  }

  resolveRole(rec, roleIdentifier) {
    if (roleIdentifier === 'ASSIGNEE') return rec.data?.assignee_role;
    if (roleIdentifier === 'ASSIGNER') return rec.by;
    if (roleIdentifier === 'RAISER' || roleIdentifier === 'ESCTO') {
      return resolveEscRole(rec, roleIdentifier);
    }
    return roleIdentifier;
  }

  roleAt(rec) {
    const wf = WF[rec.wf];
    if (!wf || rec.idx >= wf.steps.length) return null;
    return this.resolveRole(rec, wf.steps[rec.idx][0]);
  }

  stepAt(rec) {
    const wf = WF[rec.wf];
    if (!wf || rec.idx >= wf.steps.length) return ['—', 'Closed', '—'];
    return wf.steps[rec.idx];
  }

  isOpen(rec) {
    return rec.status !== 'Closed' && rec.status !== 'Rejected';
  }

  moveTo(rec, targetIdx) {
    const wf = WF[rec.wf];
    if (!wf) return;
    rec.idx = targetIdx;

    while (
      rec.idx < wf.steps.length &&
      (wf.steps[rec.idx][0] === 'SYS' || (wf.skip && wf.skip(rec, rec.idx)))
    ) {
      const isSys = wf.steps[rec.idx][0] === 'SYS';
      rec.hist.push([
        'SYS',
        isSys ? wf.steps[rec.idx][1] : 'Step skipped — ' + wf.steps[rec.idx][1],
        nowFormatted()
      ]);
      rec.idx++;
    }

    if (rec.idx >= wf.steps.length) {
      rec.status = 'Closed';
      rec.hist.push(['SYS', 'Workflow complete — record closed', nowFormatted()]);
    }
  }

  listRecords(filter = {}) {
    let list = this.store.recs || [];
    if (filter.wf) {
      list = list.filter((r) => r.wf === filter.wf);
    }
    if (filter.status) {
      list = list.filter((r) => r.status === filter.status);
    }
    if (filter.withRole) {
      list = list.filter((r) => this.isOpen(r) && this.roleAt(r) === filter.withRole);
    }
    return list;
  }

  getRecord(id) {
    return (this.store.recs || []).find((r) => r.id === id);
  }

  getBudgetLines() {
    return this.store.budgetLines || [];
  }

  getCerts() {
    return this.store.certs || [];
  }

  getPpe() {
    return this.store.ppe || [];
  }

  getPaperQueue() {
    return this.store.paperQueue || [];
  }

  getSnapshot() {
    return this.store;
  }

  /** Certificate / service entry → Certificate Tracker row (reference f-cert target). */
  addCert(values) {
    const id = this.nextId('CERT');
    const row = {
      id,
      vessel: values.vessel,
      cert: values.cert,
      item: values.item || '—',
      done: values.done,
      exp: values.exp,
      expires: values.exp,
      status: 'Valid',
    };
    (this.store.certs = this.store.certs || []).unshift(row);
    this.saveStore();
    this.notify();
    return row;
  }

  createRecord(formDef, values, role = 'SA') {
    const id = values.id || this.nextId(formDef.prefix || 'REC');
    const rec = {
      id,
      wf: formDef.wf,
      idx: 0,
      vessel: values.vessel || 'All',
      title:
        values.title ||
        values.subj ||
        values.task ||
        values.item ||
        values.topic ||
        values.drill ||
        (values.desc ? values.desc.slice(0, 50) : formDef.title),
      data: Object.assign({}, values),
      status: 'In Progress',
      created: nowFormatted(),
      by: role,
      hist: [[role, `Created & submitted — ${formDef.title}`, nowFormatted()]]
    };

    if (formDef.wf === 'WF-ESC') {
      rec.data.raiser_role = role;
      rec.data.raiser = 'Priya Sharma';
      const ESC_TO = {
        'Safety Superintendent': 'SUPT',
        'Safety Manager': 'SM',
        DPA: 'DPA',
        'QHSE Manager': 'QM',
        'PSC Coordinator': 'PSC',
        'Env. Compliance Officer': 'ENV',
        'Vetting Coordinator': 'VC',
        'Fleet Safety Officer': 'FSO',
        'Technical Superintendent': 'TECH',
        'Crewing Superintendent': 'CRW',
        'MD Director': 'MD',
      };
      if (values.to && ESC_TO[values.to]) {
        rec.data.esc_to_role = ESC_TO[values.to];
      }
      if (values.subj) rec.title = values.subj;
    }

    this.moveTo(rec, formDef.step || 1);
    this.store.recs.unshift(rec);
    this.saveStore();
    this.notify();
    return rec;
  }

  /** Escalate further — one level up, must be acknowledged again (reference escUp). */
  escUp(rec) {
    const cur = rec.data.esc_to_role;
    const up = SUP[cur] || 'DPA';
    rec.data.chain = (rec.data.chain || []).concat(cur);
    rec.data.esc_to_role = up;
    rec.data.to = RL[up] || up;
    rec.status = 'In Progress';
    rec.idx = 1;
    rec.hist.push(['SYS', `Escalated further: ${RL[cur]} → ${RL[up]}`, nowFormatted()]);
  }

  /** Return an escalation to its raiser (reference escRet). */
  escRet(rec) {
    rec.idx = 0;
    rec.status = 'Returned';
  }

  /** Per-form flow rules (reference FORMS[...].flow). Return true when handled. */
  runFlow(formId, action, rec) {
    switch (formId) {
      case 'f-esc-ack':
        if (action === 'escalate') return this.escUp(rec), true;
        if (action === 'return') return this.escRet(rec), true;
        return false;
      case 'f-esc-resolve':
        if (action === 'escalate') return this.escUp(rec), true;
        if (action === 'return') return this.escRet(rec), true;
        if (action === 'approve') {
          rec.hist[rec.hist.length - 1][1] += ` — ${rec.data.decision || ''}: ${rec.data.resolution || ''}`;
          rec.status = 'In Progress';
          this.moveTo(rec, 3);
          return true;
        }
        return false;
      case 'f-esc-confirm':
        if (action === 'return') {
          rec.idx = 2;
          rec.status = 'Returned';
          return true;
        }
        return false;
      case 'f-esc-resubmit':
        if (action === 'send') {
          rec.hist[rec.hist.length - 1][1] += ' — added: ' + (rec.data.more || '');
          rec.status = 'In Progress';
          this.moveTo(rec, 1);
          return true;
        }
        if (action === 'reject') {
          rec.status = 'Rejected';
          rec.data.withdrawn = true;
          rec.hist.push(['SYS', 'Escalation withdrawn by the raiser', nowFormatted()]);
          return true;
        }
        return false;
      default:
        return false;
    }
  }

  /**
   * Apply a form action to a live record — mirrors the reference applyAct():
   * values are stored, the audit entry carries the reason, form flow rules run,
   * Return steps back one live step, endOn actions close the record, otherwise
   * the record moves to the next step.
   */
  act(id, action, label, values, role = 'SA', formConfig = null) {
    const rec = this.getRecord(id);
    if (!rec) return null;
    if (action === 'draft') return rec; // drafts never move a live record

    Object.entries(values || {}).forEach(([k, val]) => {
      if (k !== 'ref' && k !== 'reason' && val !== '' && !(Array.isArray(val) && val.length === 0)) {
        rec.data[k] = val;
      }
    });
    if (values && values.reason) rec.data.last_reason = values.reason;

    const currentStepAction = this.stepAt(rec)[1];
    rec.hist.push([
      role,
      (currentStepAction.startsWith(label)
        ? currentStepAction.split(' — ')[0]
        : `${currentStepAction} — ${label}`) + (values && values.reason ? ` — reason: ${values.reason}` : ''),
      nowFormatted(),
    ]);

    const wf = WF[rec.wf];
    if (formConfig?.id && this.runFlow(formConfig.id, action, rec)) {
      // handled by a form flow rule
    } else if (action === 'reject' && !formConfig?.rejectAsReturn) {
      rec.status = 'Rejected';
    } else if (action === 'return' || action === 'reject') {
      let prevIdx = rec.idx - 1;
      while (prevIdx > 0 && (wf.steps[prevIdx][0] === 'SYS' || (wf.skip && wf.skip(rec, prevIdx)))) {
        prevIdx--;
      }
      rec.idx = Math.max(0, prevIdx);
      rec.status = 'Returned';
    } else if ((formConfig?.endOn || []).includes(action)) {
      rec.status = 'Closed';
      rec.hist.push(['SYS', 'Closed at this step', nowFormatted()]);
    } else {
      rec.status = 'In Progress';
      this.moveTo(rec, Math.max(rec.idx + 1, formConfig?.wf === rec.wf && formConfig?.step ? formConfig.step : 0));
    }

    this.saveStore();
    this.notify();
    return rec;
  }

  simulateStep(id) {
    const rec = this.getRecord(id);
    if (!rec) return;
    const step = this.stepAt(rec);
    rec.hist.push([step[0], `(demo) ${step[1]} — completed`, nowFormatted()]);
    rec.status = 'In Progress';
    this.moveTo(rec, rec.idx + 1);
    this.saveStore();
    this.notify();
  }
}

export const DataService = new DataServiceClass();
