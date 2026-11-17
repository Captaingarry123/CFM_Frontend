/**
 * DataService.js - Central Data and Workflow State Store
 * Reference: Doc 00 §4.1, §4.5, §9.1, §9.2 · Doc 04 §8 seed
 */

import { create } from 'zustand';
import { WF, SEQ_INIT, resolveEscRole, RL, SUP, STEPFORM, PORTAL_ROLES, DEMO_TODAY, VS } from '../constants/data';
import { seedInitialStore, upgradeLegacyTraining } from '../mocks/seed';

export const useSafetyAssistantDataStore = create(() => ({
  revision: 0,
  snapshot: null,
}));

/** v4 — demo seed (Maria Santos + HTML demo rows). Bumped so empty v3 stores reseed once. */
const LSKEY = 'dexcentral_l1_qhse_v4';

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
          if ((parsed.schemaVersion || 0) < 5) {
            upgradeLegacyTraining(parsed);
            const seed = seedInitialRecords();
            // Add new reference features without replacing saved records or drafts.
            seed.recs.forEach((record) => {
              const saved = parsed.recs.find((item) => item.id === record.id);
              if (!saved) parsed.recs.push(record);
              else saved.data = { ...record.data, ...saved.data };
            });
            if (!parsed.ledger?.length) parsed.ledger = seed.ledger;
            parsed.budgetLines = parsed.budgetLines || seed.budgetLines;
            parsed.notes = parsed.notes || [];
            seed.notes.forEach((note) => {
              if (!parsed.notes.some((saved) => saved.id === note.id || (saved.ref === note.ref && saved.text === note.text))) parsed.notes.push(note);
            });
            parsed.seq = parsed.seq || {};
            Object.entries(seed.seq).forEach(([prefix, count]) => { parsed.seq[prefix] = Math.max(parsed.seq[prefix] || 0, count); });
            if (parsed.profile?.name === 'Priya Sharma') parsed.profile = { ...parsed.profile, name: 'Maria Santos', initials: 'MS' };
            parsed.schemaVersion = 5;
            this.saveStore(parsed);
          }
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

  notificationsFor(role = 'SA') {
    return (this.store.notes || []).filter((note) => note.to?.includes(role));
  }

  markNotificationsRead(role = 'SA') {
    let changed = false;
    this.notificationsFor(role).forEach((note) => {
      note.read = note.read || [];
      if (!note.read.includes(role)) { note.read.push(role); changed = true; }
    });
    if (changed) { this.saveStore(); this.notify(); }
  }

  queueNotification(to, ref, text) {
    const recipients = [...new Set(to.filter(Boolean))];
    if (!recipients.length) return;
    const notes = this.store.notes || (this.store.notes = []);
    notes.unshift({ id: `${Date.now()}-${notes.length}`, to: recipients, ref, text, time: nowFormatted(), read: [] });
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
    if (['ASSIGNER', 'REQUESTER', 'SCHED'].includes(roleIdentifier)) return rec.by;
    if (roleIdentifier === 'INVESTIGATOR') return rec.data?.investigator_role || 'SUPT';
    if (roleIdentifier === 'INSPECTOR') return rec.data?.inspector_role || 'SUPT';
    if (roleIdentifier === 'HOLDER') return rec.data?.holder_role;
    if (roleIdentifier === 'APPROVER') {
      if (rec.data?.approver_role) return rec.data.approver_role;
      const ranks = { SA: 1, FSO: 1, VC: 1, PSC: 1, ENV: 1, SUPT: 2, SM: 3, QM: 3, DPA: 4, MD: 5 };
      const amount = Number(String(rec.data?.amt || 0).replace(/[^0-9.]/g, '')) || 0;
      return [['SUPT', 5000], [rec.data?.holder_role, 15000], ['DPA', 50000], ['MD', Infinity]]
        .find(([candidate, limit]) => candidate && candidate !== rec.by
          && (candidate !== 'SUPT' || rec.data?.div === 'S')
          && (ranks[candidate] || 0) > (ranks[rec.by] || 1) && amount <= limit)?.[0] || 'MD';
    }
    if (roleIdentifier === 'RAISER' || roleIdentifier === 'ESCTO') {
      return resolveEscRole(rec, roleIdentifier);
    }
    return roleIdentifier;
  }

  roleAt(rec) {
    if (rec.status === 'Draft') return rec.by;
    const wf = WF[rec.wf];
    if (!wf || rec.idx >= wf.steps.length) return null;
    return this.resolveRole(rec, wf.steps[rec.idx][0]);
  }

  stepAt(rec) {
    if (rec.status === 'Draft') return [rec.by, 'Resume draft', 'Not submitted'];
    const wf = WF[rec.wf];
    if (!wf || rec.idx >= wf.steps.length) return ['—', 'Closed', '—'];
    return wf.steps[rec.idx];
  }

  isOpen(rec) {
    return !rec.historical && rec.status !== 'Closed' && rec.status !== 'Rejected';
  }

  formForRecord(rec) {
    if (!rec) return null;
    if (rec.status === 'Draft') return rec.formId;
    if (rec.wf === 'WF-ESC' && rec.idx === 0) return 'f-esc-resubmit';
    return STEPFORM[rec.wf]?.[rec.idx] || null;
  }

  recordStatus(rec) {
    if (rec.data?.withdrawn || (rec.wf === 'WF-ESC' && rec.status === 'Rejected')) return 'Withdrawn';
    if (['Draft', 'Closed', 'Rejected'].includes(rec.status)) return rec.status;
    if (rec.wf === 'WF-ESC') {
      if (rec.idx === 0) return 'Returned';
      if (rec.idx === 1) return 'Escalated';
      if (rec.idx === 2) return rec.status === 'Returned' ? 'Reopened' : 'Acknowledged';
      return 'Resolved · Pending Confirmation';
    }
    return rec.status;
  }

  checkSla(today = DEMO_TODAY) {
    let count = 0;
    this.listRecords().slice().forEach((rec) => {
      if (!this.isOpen(rec) || rec.status === 'Draft' || rec.wf === 'WF-ESC') return;
      const owner = this.roleAt(rec);
      const vesselRole = ['MASTER', 'VSO', 'CREW', 'CO', '2O', '3O', 'CE', '2E', '3E', 'BSN', 'ABOS', 'ETO', 'OW', 'CCK'].includes(owner);
      const due = rec.data?.due || (vesselRole ? rec.data?.plan_date : '');
      if (!/^\d{4}-\d{2}-\d{2}$/.test(due || '') || due >= today || rec.data.esc_idx === rec.idx) return;
      const supervisor = SUP[owner];
      const to = supervisor === 'ASSIGNER' ? rec.by : supervisor;
      if (!to || to === owner) return;
      const step = this.stepAt(rec)[1];
      const escalation = this.createRecord({ prefix: 'ESC', wf: 'WF-ESC', step: 1, title: 'Automatic SLA escalation' }, {
        to: RL[to] || to, esc_to_role: to, auto: true,
        vessel: rec.vessel, rel: rec.id, pri: 'High', why: 'SLA breached — no response',
        subj: `SLA breached — ${rec.id}: ${step} (due ${due})`,
        details: `${RL[owner] || owner} has not completed "${step}" by ${due}.`,
      }, 'SYS');
      escalation.data.raiser_role = owner;
      rec.data.esc_idx = rec.idx;
      rec.hist.push(['SYS', `SLA breached — auto-escalated to ${RL[to] || to} (${escalation.id})`, nowFormatted()]);
      count++;
    });
    if (count) { this.saveStore(); this.notify(); }
    return count;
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
    const record = (this.store.recs || []).find((r) => r.id === id);
    if (record) return record;
    const ppe = (this.store.ppe || []).find((row) => row.id === id);
    if (ppe) return {
      id: ppe.id, title: ppe.item, vessel: ppe.vessel, created: ppe.date,
      status: ppe.status, historical: true, data: { ...ppe }, hist: [],
    };
    const certificate = (this.store.certs || []).find((row) => row.id === id);
    if (certificate) return {
      id: certificate.id, title: `${certificate.cert} — ${certificate.item || ''}`,
      vessel: certificate.vessel, created: certificate.done, status: certificate.status,
      historical: true, data: { ...certificate }, hist: [],
    };
    return undefined;
  }

  bulletinSummary(record) {
    const data = record.data || {};
    const entries = Array.isArray(data.acknowledgements) ? data.acknowledgements : [];
    const acknowledged = entries.filter((entry) => !Array.isArray(entry) || entry[1] === 'Yes').map((entry) => Array.isArray(entry) ? entry[0] : entry);
    const represented = entries.map((entry) => Array.isArray(entry) ? entry[0] : entry);
    const vessels = [...new Set(data.bulletin_vessels || [...represented, ...(data.missing || [])])];
    const issued = data.issued || data.issued_on || (record.hist || []).find((entry) => /Approve.*issue|Distribute to vessels/i.test(entry[1]))?.[2]?.split(',')[0];
    return { acknowledged, vessels, missing: vessels.filter((vessel) => !acknowledged.includes(vessel)), issued };
  }

  getBudgetLines() {
    return (this.store.budgetLines || []).filter((line) => line.div === 'S' || (!line.div && line.id.startsWith('S-'))).map((line) => {
      const movements = this.getLedger(line.id);
      if (!movements.length) return line;
      const last = movements[movements.length - 1];
      return { ...line, allocated: last.allocated, committed: last.committed, spent: last.spent };
    });
  }

  getLedger(lineId) {
    let allocated = 0, committed = 0, spent = 0;
    return (this.store.ledger || []).filter((entry) => entry.line === lineId).map((entry) => {
      const amount = Number(entry.amt) || 0;
      if (['ALLOCATE', 'TOPUP', 'TRANSFER_IN'].includes(entry.type)) allocated += amount;
      if (['UNALLOCATE', 'TRANSFER_OUT'].includes(entry.type)) allocated -= amount;
      if (entry.type === 'COMMIT') committed += amount;
      if (entry.type === 'PAY') { spent += amount; committed -= Number(entry.release) || 0; }
      return { ...entry, allocated, committed, spent, available: allocated - committed - spent };
    });
  }

  captureSubmission(rec, formDef, label, values, role, step) {
    const fields = formDef?.sections?.flatMap((section) => section.f || []);
    const vals = fields ? fields.filter((field) => !['info', 'ro', 'rotext', 'table-ro', 'chips'].includes(field.t)).map((field) => {
      const key = field.k || field.l.toLowerCase().replace(/[^a-z0-9]+/g, '_');
      return [field.l, values[key]];
    }) : Object.entries(values).filter(([key]) => !key.startsWith('_') && key !== 'ref');
    if (fields && values.reason) vals.push(['Reason', values.reason]);
    rec.subs = rec.subs || [];
    rec.subs.push({ step, by: role, date: nowFormatted(), action: label, form: formDef?.title || '',
      vals: JSON.parse(JSON.stringify(vals.filter(([, value]) => value != null && value !== '' && (!Array.isArray(value) || value.length)))) });
    const docs = rec.docs || (rec.docs = []);
    Object.entries(values._attachments || {}).forEach(([key, group]) => (group.files || []).forEach((file) => {
      if (docs.some((doc) => doc.key === key && doc.name === file.name && doc.url === file.url)) return;
      docs.push({ ...file, n: docs.length + 1, key, field: group.label || key, step, by: role, date: nowFormatted() });
    }));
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

  saveDraft(formDef, values, role = 'SA', recordId = null) {
    if (recordId) return this.act(recordId, 'draft', 'Save Draft', values, role);
    return this.createRecord(formDef, values, role, 'draft');
  }

  updateCertificate(rec) {
    const data = rec.data;
    const expires = data.exp || data.expires;
    const remaining = expires ? Math.ceil((new Date(`${expires}T00:00:00`) - new Date()) / 86400000) : null;
    const entry = {
      ...data, id: rec.id, vessel: rec.vessel, expires,
      status: remaining == null || Number.isNaN(remaining) ? 'Unknown'
        : remaining < 0 ? 'Expired' : remaining <= 30 ? 'Due ≤ 30 days' : 'Valid',
    };
    const certs = this.store.certs || (this.store.certs = []);
    const index = certs.findIndex((c) => c.id === rec.id);
    if (index < 0) certs.unshift(entry);
    else certs[index] = entry;
    rec.status = 'Closed';
  }

  createRecord(formDef, values, role = 'SA', action = 'submit') {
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
      formId: formDef.id,
      startStep: formDef.step || 1,
      hist: [[role, `Created & submitted — ${formDef.title}`, nowFormatted()]]
    };

    if (formDef.wf === 'WF-ESC') {
      rec.data.raiser_role = role;
      rec.data.raiser = this.store.profile?.name || RL[role] || role;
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

    if (action === 'draft') {
      rec.status = 'Draft';
      rec.hist = [[role, `Saved draft — ${formDef.title}`, nowFormatted()]];
    } else if (formDef.prefix === 'CERT') {
      this.updateCertificate(rec);
    } else {
      this.moveTo(rec, rec.startStep);
    }
    if (action !== 'draft') this.captureSubmission(rec, formDef, 'Submit', values, role, WF[rec.wf]?.steps[0]?.[1] || formDef.title);
    if (action !== 'draft' && this.isOpen(rec)) {
      const recipients = ['WF-DRILL', 'WF-TBT'].includes(rec.wf)
        ? ['MASTER', 'FSO', 'SUPT', 'SM'] : [this.roleAt(rec)];
      this.queueNotification(recipients, rec.id, `${rec.wf === 'WF-ESC' ? 'Escalation' : WF[rec.wf]?.short || 'Record'} from ${RL[role] || role}: ${rec.title}`);
      if (rec.wf === 'WF-ESC' && rec.data.rel) {
        const related = this.getRecord(rec.data.rel);
        if (related && !related.historical) related.hist.push(['SYS', `Escalated to ${RL[rec.data.esc_to_role] || rec.data.esc_to_role} — ${rec.id} (${rec.data.why || 'escalation'})`, nowFormatted()]);
      }
    }
    this.store.recs.unshift(rec);
    this.saveStore();
    this.notify();
    return rec;
  }

  act(id, action, label, values, role = 'SA', formDef = null) {
    const rec = this.getRecord(id);
    if (!rec) return null;

    Object.entries(values || {}).forEach(([k, val]) => {
      if (k !== 'ref' && k !== 'reason' && val !== '' && !(Array.isArray(val) && val.length === 0)) {
        rec.data[k] = val;
      }
    });
    if (values?.reason) rec.data.last_reason = values.reason;
    if (rec.wf === 'WF-BUL' && Array.isArray(values?.acknowledgements)) {
      const summary = this.bulletinSummary(rec);
      rec.data.bulletin_vessels = summary.vessels.length ? summary.vessels : VS;
      rec.data.missing = rec.data.bulletin_vessels.filter((vessel) => !summary.acknowledged.includes(vessel));
    }

    const currentStepAction = this.stepAt(rec)[1];
    if (action !== 'draft') this.captureSubmission(rec, formDef, label, values || {}, role, currentStepAction);
    rec.hist.push([
      role,
      currentStepAction.startsWith(label)
        ? currentStepAction.split(' — ')[0]
        : `${currentStepAction} — ${label}${values?.reason ? ` — reason: ${values.reason}` : ''}`,
      nowFormatted()
    ]);

    if (action === 'draft') {
      // Saving edits must not change the owner, workflow step, or submitted status.
      if (rec.status === 'Draft') rec.data = { ...rec.data, ...values };
    } else if (rec.status === 'Draft') {
      rec.status = 'In Progress';
      rec.vessel = rec.data.vessel || rec.vessel;
      if (rec.id.startsWith('CERT-')) this.updateCertificate(rec);
      else this.moveTo(rec, rec.startStep || 1);
    } else if (rec.wf === 'WF-ESC') {
      if (action === 'reject') {
        rec.status = 'Rejected';
        rec.data.withdrawn = true;
      } else if (action === 'return') {
        rec.idx = rec.idx === 3 ? 2 : 0;
        rec.status = 'Returned';
      } else if (action === 'escalate') {
        const current = rec.data.esc_to_role;
        const next = SUP[current] || 'DPA';
        rec.data.chain = [...(rec.data.chain || []), current];
        rec.data.esc_to_role = next;
        rec.data.to = RL[next] || next;
        rec.status = 'In Progress';
        rec.idx = 1;
        rec.hist.push(['SYS', `Escalated further: ${RL[current] || current} → ${RL[next] || next}`, nowFormatted()]);
      } else if (action === 'close') {
        rec.status = 'Closed';
      } else {
        rec.status = 'In Progress';
        if (rec.idx === 2 && action === 'approve' && rec.data.auto) rec.status = 'Closed';
        else this.moveTo(rec, rec.idx + 1);
        if (action === 'approve' && rec.data.rel) {
          const related = this.getRecord(rec.data.rel);
          related?.hist.push(['SYS', `Escalation ${rec.id} resolved by ${RL[role] || role}: ${rec.data.decision || ''} — ${rec.data.resolution || ''}`, nowFormatted()]);
        }
      }
    } else if (action === 'reject') {
      rec.status = 'Rejected';
    } else if (action === 'return') {
      let prevIdx = rec.idx - 1;
      const wf = WF[rec.wf];
      while (prevIdx > 0 && (wf.steps[prevIdx][0] === 'SYS' || wf.skip?.(rec, prevIdx))) {
        prevIdx--;
      }
      rec.idx = Math.max(0, prevIdx);
      rec.status = 'Returned';
    } else if (action === 'close' || action === 'verify_close') {
      rec.status = 'Closed';
      rec.hist.push(['SYS', 'Closed at this step', nowFormatted()]);
    } else {
      rec.status = 'In Progress';
      this.moveTo(rec, rec.idx + 1);
    }

    if (action !== 'draft') {
      const nextOwner = this.isOpen(rec) ? this.roleAt(rec) : rec.by;
      this.queueNotification([nextOwner], rec.id, `${label} by ${RL[role] || role}: ${rec.title} — ${this.recordStatus(rec)}`);
    }
    this.saveStore();
    this.notify();
    return rec;
  }

  simulateStep(id) {
    const rec = this.getRecord(id);
    if (!rec || !this.isOpen(rec) || rec.status === 'Draft' || PORTAL_ROLES.includes(this.roleAt(rec))) return false;
    const step = this.stepAt(rec);
    rec.hist.push([step[0], `(demo) ${step[1]} — completed`, nowFormatted()]);
    rec.status = 'In Progress';
    this.moveTo(rec, rec.idx + 1);
    this.queueNotification([this.isOpen(rec) ? this.roleAt(rec) : rec.by], rec.id, `${step[1]} completed (demo): ${rec.title}`);
    this.saveStore();
    this.notify();
    return true;
  }
}

export const DataService = new DataServiceClass();
