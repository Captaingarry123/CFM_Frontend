/**
 * DataService.js - Central Data and Workflow State Store
 * Reference: Doc 00 §4.1, §4.5, §9.1, §9.2 · Doc 04 §8 seed
 */

import { create } from 'zustand';
import { DEMO_TODAY, RL, SUP, VS, WF, SEQ_INIT, resolveEscRole } from '../constants/data';
import { seedBulletinNotification, seedInitialStore } from '../mocks/seed';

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

export function downloadCsv(name, headers, rows) {
  const cell = (value) => {
    const content = String(value ?? '');
    const safe = /^[\s]*[=+@-]|^[\t\r\n]/.test(content) ? "'" + content : content;
    return '"' + safe.replace(/"/g, '""') + '"';
  };
  const csv = [headers, ...rows].map((row) => row.map(cell).join(',')).join('\r\n');
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = `${name}.csv`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function attachmentStorage(mode, operation) {
  return new Promise((resolve, reject) => {
    const open = indexedDB.open('dexcentral_safety_assistant_files', 1);
    open.onupgradeneeded = () => open.result.createObjectStore('files');
    open.onerror = () => reject(open.error);
    open.onsuccess = () => {
      const db = open.result;
      const transaction = db.transaction('files', mode);
      const request = operation(transaction.objectStore('files'));
      transaction.oncomplete = () => {
        db.close();
        resolve(request.result);
      };
      transaction.onabort = () => {
        db.close();
        reject(transaction.error);
      };
    };
  });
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
          const legacyTasks = parsed.recs.filter((record) => record.wf === 'WF-TSK' && !record.submissions?.length && (
            (record.id === 'TSK-2026-087' && record.status === 'Closed' && record.by === 'FSO' && record.data?.due === '2026-04-28' && record.hist?.length === 5)
            || (record.id === 'TSK-2026-088' && record.idx === 1 && record.by === 'SM' && record.data?.due === '2026-05-02' && record.hist?.length === 1)
          ));
          if (legacyTasks.length) {
            const referenceTasks = seedInitialRecords().recs;
            parsed.recs = parsed.recs.map((record) => legacyTasks.includes(record)
              ? referenceTasks.find((reference) => reference.id === record.id) || record : record);
            this.saveStore(parsed);
          }
          if (!parsed.drillReferenceLoaded && parsed.recs.some((record) => record.id === 'DRL-2026-113')) {
            const referenceDrills = seedInitialRecords().recs.filter((record) => record.wf === 'WF-DRILL');
            for (const reference of referenceDrills) {
              const existing = parsed.recs.find((record) => record.id === reference.id);
              if (!existing) parsed.recs.push(reference);
              else if (existing.wf === 'WF-DRILL') existing.data = { ...reference.data, ...existing.data };
            }
            parsed.drillReferenceLoaded = true;
            this.saveStore(parsed);
          }
          if (!parsed.trainingReferenceLoaded && parsed.recs.some((record) => record.id === 'TBT-2026-065')) {
            const referenceTraining = seedInitialRecords().recs.filter((record) => ['WF-TBT', 'WF-MTG'].includes(record.wf));
            for (const reference of referenceTraining) {
              const index = parsed.recs.findIndex((record) => record.id === reference.id);
              const existing = parsed.recs[index];
              if (!existing) {
                parsed.recs.push(reference);
                continue;
              }
              if (existing.wf !== reference.wf) continue;
              const legacyMooring = existing.id === 'TBT-2026-064' && existing.title === 'Mooring snap-back zones'
                && existing.status === 'In Progress' && existing.idx === 5 && existing.hist?.length === 5;
              const legacyMeeting = existing.id === 'MTG-2026-019' && existing.title === 'April safety committee minutes'
                && existing.status === 'In Progress' && existing.idx === 2 && existing.hist?.length === 2;
              if ((legacyMooring || legacyMeeting) && !existing.submissions?.length) {
                parsed.recs[index] = reference;
              } else if (existing.id !== 'TBT-2026-064' || existing.title === reference.title) {
                existing.data = { ...reference.data, ...existing.data };
              }
            }
            parsed.trainingReferenceLoaded = true;
            this.saveStore(parsed);
          }
          if (!parsed.budgetReferenceLoaded && parsed.recs.some((record) => record.id === 'SB-2026-014')) {
            const reference = seedInitialRecords();
            const recordIds = new Set(parsed.recs.map(({ id }) => id));
            const budgetKinds = ['WF-BUD', 'WF-CLM', 'WF-ALC', 'WF-BTU'];
            parsed.recs.push(...reference.recs.filter((record) => budgetKinds.includes(record.wf) && !recordIds.has(record.id)));
            parsed.ledger ??= reference.ledger;
            parsed.budgetReferenceLoaded = true;
            this.saveStore(parsed);
          }
          const bulletin = parsed.recs.find((record) => record.id === 'SB-2026-014');
          const referenceNote = seedBulletinNotification();
          if (bulletin?.idx === 4 && bulletin.status === 'In Progress' && bulletin.data?.missing?.length === 2
            && !(parsed.notes || []).some((note) => note.id === referenceNote.id || note.text === referenceNote.text)) {
            (parsed.notes ??= []).push(referenceNote);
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

  resetDemo() {
    this.store = seedInitialRecords();
    this.saveStore();
    this.notify();
  }

  nextId(prefix) {
    const seq = this.store.seq || (this.store.seq = { ...SEQ_INIT });
    let id;
    do {
      const count = (seq[prefix] = (seq[prefix] || 0) + 1);
      id = `${prefix}-2026-${String(count).padStart(3, '0')}`;
    } while (this.getRecord(id));
    this.saveStore();
    return id;
  }

  resolveRole(rec, roleIdentifier) {
    if (roleIdentifier === 'ASSIGNEE') return rec.data?.assignee_role;
    if (roleIdentifier === 'ASSIGNER') return rec.by;
    if (['WF-BUD', 'WF-CLM', 'WF-ALC', 'WF-BTU'].includes(rec.wf)) {
      if (roleIdentifier === 'REQUESTER') return rec.by;
      if (roleIdentifier === 'HOLDER') return rec.data?.holder_role || roleIdentifier;
      if (roleIdentifier === 'APPROVER') {
        return rec.hist?.find(([, event]) => /approve/i.test(event) && !/reject|return/i.test(event))?.[0] || roleIdentifier;
      }
    }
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
    return rec.status !== 'Closed' && rec.status !== 'Rejected' && rec.status !== 'Draft';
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
      const recipients = wf.steps[rec.idx][3];
      if (isSys && recipients) {
        this.notifyRoles(recipients.filter((role) => role !== rec.by), rec.id, `${wf.short} scheduled for ${rec.vessel}: ${rec.title}`);
      }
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

  getBulletinAcknowledgements(record, selections = {}) {
    const { acknowledgements = [], missing = [], target_vessels: savedTargets = [] } = record.data || {};
    const knownTargets = [...new Set([...acknowledgements, ...missing])];
    const audience = record.data?.ves;
    const fleet = audience === 'Tankers only' ? VS.filter((vessel) => vessel.startsWith('MT '))
      : audience === 'Dry cargo only' ? VS.filter((vessel) => vessel.startsWith('MV ')) : VS;
    const targets = savedTargets.length ? savedTargets : knownTargets.length ? knownTargets : fleet;
    const acknowledged = Array.isArray(selections.missing)
      ? targets.filter((vessel) => !selections.missing.includes(vessel))
      : targets.filter((vessel) => (selections.acknowledgements ?? acknowledgements).includes(vessel));
    return {
      targets,
      acknowledged,
      missing: targets.filter((vessel) => !acknowledged.includes(vessel)),
    };
  }

  getBulletinIssueDate(record) {
    if (record.data?.issued_on) return record.data.issued_on;
    const event = record.hist?.find(([, label]) => /approve\s*&\s*issue|distribute to vessels/i.test(label));
    const value = event?.[2]?.split(',')[0] || '';
    return value.replace(/^(\d{1,2})\s+([A-Za-z]{3})$/, '$2 $1') || '—';
  }

  getBudgetLines() {
    return this.store.budgetLines || [];
  }

  getCerts() {
    const entered = this.listRecords().filter((record) => record.id.startsWith('CERT-') && record.data?.exp);
    const now = new Date();
    const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
    return [...entered.map((record) => {
      const remaining = (Date.parse(record.data.exp) - today) / 86400000;
      const threshold = [7, 30, 60].find((days) => remaining <= days);
      const status = remaining < 0 ? 'Expired' : threshold ? `≤ ${threshold} days` : 'Valid';
      return { ...record.data, id: record.id, status };
    }), ...(this.store.certs || [])];
  }

  getPpe() {
    const completed = this.listRecords({ wf: 'WF-PPE', status: 'Closed' }).map((record) => ({
      ...record.data,
      id: record.id,
      vessel: record.vessel,
      qty: record.data?.qty || 1,
      status: 'Issued',
    }));
    return [...completed, ...(this.store.ppe || [])];
  }

  generateReport({ rep, period, vessels }) {
    const workflows = {
      'Drill Compliance': ['WF-DRILL'],
      'CAPA Status': ['WF-CAPA'],
      'Bulletin Acknowledgements': ['WF-BUL'],
      'Training Records Export': ['WF-TBT', 'WF-MTG'],
      'Monthly Fleet Safety Report': ['WF-DRILL', 'WF-BUL', 'WF-INC', 'WF-CAPA', 'WF-TBT', 'WF-MTG'],
    };
    const rows = rep === 'Certificate Tracker Export' ? this.getCerts()
      : rep === 'PPE Issues Summary' ? this.getPpe()
        : this.listRecords().filter((record) => workflows[rep]?.includes(record.wf));
    const dateRange = { 'April 2026': ['2026-04-01', '2026-04-30'], 'Q1 2026': ['2026-01-01', '2026-03-31'], 'YTD 2026': ['2026-01-01', DEMO_TODAY] }[period];
    const selected = rows.filter((row) => {
      const date = row.data?.date_done || row.data?.date || row.data?.plan_date || row.date;
      return (!vessels || vessels === 'All Vessels' || vessels === row.vessel)
        && (!dateRange || !/^\d{4}-\d{2}-\d{2}$/.test(date) || (date >= dateRange[0] && date <= dateRange[1]));
    });
    downloadCsv(rep, ['Reference', 'Vessel', 'Item', 'Status', 'Period'], selected.map((row) => [
      row.id, row.vessel, row.title || row.cert || row.item, row.status, period,
    ]));
  }

  getPaperQueue() {
    return this.store.paperQueue || [];
  }

  getSnapshot() {
    return this.store;
  }

  async saveAttachment(file) {
    const id = crypto.randomUUID();
    await attachmentStorage('readwrite', (files) => files.put(file, id));
    return { id, name: file.name };
  }

  async downloadAttachment({ id, name }) {
    const file = await attachmentStorage('readonly', (files) => files.get(id));
    if (!file) throw new Error('Attachment is unavailable');
    const url = URL.createObjectURL(file);
    const link = document.createElement('a');
    link.href = url;
    link.download = name;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  notifyRoles(to, ref, message) {
    const notes = this.store.notes ?? (this.store.notes = []);
    notes.unshift({ id: (notes[0]?.id ?? 0) + 1, to, ref, text: message, time: nowFormatted(), read: [] });
  }

  getNotifications(role) {
    return (this.store.notes || []).filter((note) => note.to.includes(role));
  }

  readNotifications(role) {
    this.getNotifications(role).forEach((note) => {
      if (!note.read.includes(role)) note.read.push(role);
    });
    this.saveStore();
    this.notify();
  }

  checkOverdue() {
    let count = 0;
    this.listRecords().slice().forEach((record) => {
      if (!this.isOpen(record) || record.wf === 'WF-ESC') return;
      const owner = this.roleAt(record);
      const supervisor = SUP[owner];
      const due = record.data?.due || (owner === 'MASTER' && record.data?.plan_date);
      if (!supervisor || supervisor === 'ASSIGNER' || !/^\d{4}-\d{2}-\d{2}$/.test(due) || due >= DEMO_TODAY || record.data.esc_idx === record.idx) return;

      const subject = `SLA breached — ${record.id}: ${this.stepAt(record)[1]}`;
      const escalation = this.createRecord(
        { wf: 'WF-ESC', prefix: 'ESC', title: 'Automatic escalation' },
        { subj: subject, rel: record.id, vessel: record.vessel, pri: 'High', why: 'SLA breached — no response', details: `Due ${due}`, raiser_role: owner, esc_to_role: supervisor, to: RL[supervisor], auto: true },
        'SYS'
      );
      record.data.esc_idx = record.idx;
      count += 1;
      record.hist.push(['SYS', `SLA breached — auto-escalated to ${RL[supervisor]} (${escalation.id})`, nowFormatted()]);
      this.saveStore();
      this.notify();
    });
    return count;
  }

  logRelatedEscalation(record, event) {
    const related = this.getRecord(record.data.rel);
    if (related && related.id !== record.id) related.hist.push(['SYS', `Escalation ${record.id} — ${event}`, nowFormatted()]);
  }

  createRecord(formDef, values, role = 'SA', submission) {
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
    if (submission) rec.submissions = [submission];

    if (formDef.wf === 'WF-ESC') {
      rec.data.raiser_role = values.raiser_role || role;
      rec.data.raiser = values.raiser || RL[rec.data.raiser_role] || role;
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

    if (WF[rec.wf]) this.moveTo(rec, formDef.step || 1);
    else rec.status = 'Closed';
    this.store.recs.unshift(rec);
    if (rec.wf === 'WF-ESC') {
      const recipient = rec.data.esc_to_role;
      this.logRelatedEscalation(rec, `raised to ${RL[recipient] || recipient}: ${rec.data.why || rec.title}`);
    }
    const recipient = this.isOpen(rec) && this.roleAt(rec);
    if (recipient && recipient !== role) this.notifyRoles([recipient], rec.id, rec.title);
    this.saveStore();
    this.notify();
    return rec;
  }

  act(id, action, label, values, role = 'SA', submission, nextStep) {
    const rec = this.getRecord(id);
    if (!rec || (rec.wf === 'WF-BUL' && !this.isOpen(rec))) return null;
    if (rec.wf === 'WF-PPE' && (!this.isOpen(rec) || this.roleAt(rec) !== role)) return null;
    const escalation = rec.wf === 'WF-ESC';
    const task = rec.wf === 'WF-TSK';
    if (task) {
      const actions = [['send'], ['acknowledge', 'return'], ['closeout', 'draft'], ['close', 'return']];
      if (!this.isOpen(rec) || role !== this.roleAt(rec) || !actions[rec.idx]?.includes(action)) return null;
    }
    const reasonRequired = (escalation && ['return', 'escalate', 'reject'].includes(action)) || (task && action === 'return');
    const reason = reasonRequired ? (values?.reason || (task && rec.idx === 1 && values?.comment_question_to_assigner) || '').trim() : '';
    if (task && reasonRequired && !reason) return null;
    if (escalation) {
      const actions = [['send', 'reject'], ['acknowledge', 'return', 'escalate'], ['approve', 'return', 'escalate'], ['close', 'return']];
      if (!this.isOpen(rec) || role !== this.roleAt(rec) || !actions[rec.idx]?.includes(action) || (reasonRequired && !reason)) return null;
    }
    const drillFiling = rec.wf === 'WF-DRILL' && rec.idx === 6 && role === 'SA';
    const bulletinDecision = rec.wf === 'WF-BUL' && (rec.idx === 4 || rec.idx === 5);
    if (bulletinDecision && role !== this.roleAt(rec)) return null;
    const acknowledgementState = bulletinDecision
      ? this.getBulletinAcknowledgements(rec, rec.idx === 4
        ? { acknowledgements: values?.acknowledgements } : { missing: values?.missing })
      : null;
    if (acknowledgementState && action === 'close' && acknowledgementState.missing.length) return null;
    const dpaHandoff = bulletinDecision && rec.idx === 5 && action === 'escalate';
    if (dpaHandoff && !acknowledgementState.missing.length) return null;
    if (submission && (action !== 'draft' || task)) (rec.submissions ??= []).push(submission);

    Object.entries(values || {}).forEach(([k, val]) => {
      if (k !== 'ref' && !(escalation && k === 'reason') && val !== '' && !(Array.isArray(val) && val.length === 0)) {
        rec.data[k] = val;
      }
    });
    if (acknowledgementState) {
      rec.data.target_vessels = acknowledgementState.targets;
      rec.data.acknowledgements = acknowledgementState.acknowledged;
      rec.data.missing = acknowledgementState.missing;
    }

    const currentStepAction = this.stepAt(rec)[1];
    const event = currentStepAction.startsWith(label) ? currentStepAction.split(' — ')[0] : `${currentStepAction} — ${label}`;
    rec.hist.push([role, reason ? `${event} — reason: ${reason}` : event, nowFormatted()]);
    if (reason) {
      rec.data.last_reason = reason;
      if (escalation) this.logRelatedEscalation(rec, `${label}: ${reason}`);
    }

    if (escalation && action === 'escalate') {
      const previous = rec.data.esc_to_role;
      const recipient = SUP[previous] || 'DPA';
      if (recipient !== previous) {
        (rec.data.chain ??= []).push(previous);
        rec.data.esc_to_role = recipient;
        rec.data.to = RL[recipient] || recipient;
        rec.hist.push(['SYS', `Escalated further: ${RL[previous] || previous} → ${rec.data.to}`, nowFormatted()]);
      }
      rec.status = 'In Progress';
      this.moveTo(rec, 1);
    } else if (action === 'reject') {
      rec.status = 'Rejected';
      if (escalation) rec.data.withdrawn = true;
    } else if (action === 'return') {
      let prevIdx = escalation ? (rec.idx === 3 ? 2 : 0) : drillFiling ? 4 : rec.idx - 1;
      const wf = WF[rec.wf];
      while (prevIdx > 0 && wf.steps[prevIdx][0] === 'SYS') {
        prevIdx--;
      }
      rec.idx = Math.max(0, prevIdx);
      rec.status = 'Returned';
    } else if (action === 'close' || action === 'verify_close') {
      if (drillFiling) rec.data.register = 'Filed';
      rec.status = 'Closed';
      rec.hist.push(['SYS', 'Closed at this step', nowFormatted()]);
    } else if (action === 'draft') {
      if (!task) rec.status = 'Draft';
    } else {
      rec.status = 'In Progress';
      this.moveTo(rec, Math.max(rec.idx + 1, nextStep ?? 0));
    }
    if (escalation && action === 'approve') {
      this.logRelatedEscalation(rec, `resolved by ${RL[role] || role}: ${rec.data.decision || ''} — ${rec.data.resolution || ''}`);
    }

    if (dpaHandoff) {
      const escalation = this.createRecord(
        { wf: 'WF-ESC', prefix: 'ESC', title: 'Bulletin acknowledgement escalation' },
        {
          subj: `${id}: bulletin not acknowledged by all vessels`,
          rel: id,
          to: RL.DPA,
          pri: 'High',
          why: 'SLA breached — no response',
          details: acknowledgementState.missing.join(', '),
        },
        role
      );
      rec.data.escalation_ref = escalation.id;
      rec.hist.push(['SYS', `Escalation ${escalation.id} raised to the DPA — bulletin closed`, nowFormatted()]);
    }

    const recipient = this.isOpen(rec) && this.roleAt(rec);
    if (recipient && recipient !== role && action !== 'draft') {
      this.notifyRoles([recipient], id, `${rec.title} — ${this.stepAt(rec)[1]}`);
    }
    this.saveStore();
    this.notify();
    return rec;
  }

  simulateStep(id) {
    const rec = this.getRecord(id);
    if (!rec || !this.isOpen(rec) || !WF[rec.wf]?.steps[rec.idx]) return;
    const step = this.stepAt(rec);
    const suffix = rec.id.split('-').pop();
    if (rec.wf === 'WF-BUD' && rec.idx === 5) rec.data.po ||= `PO-2026-${400 + Number(suffix)}`;
    if (rec.wf === 'WF-BUD' && rec.idx === 9) {
      rec.data.pay_ref ||= `PAY-2026-${700 + Number(suffix)}`;
      rec.data.paid_on ||= DEMO_TODAY;
    }
    if (rec.wf === 'WF-CLM' && rec.idx === 6) {
      rec.data.pay_ref ||= `SET-2026-${800 + Number(suffix)}`;
      rec.data.paid_on ||= DEMO_TODAY;
    }
    if (rec.wf === 'WF-FRL' && rec.idx === 1) rec.data.fin_ref ||= `FIN-REL-${suffix}`;
    const actor = this.roleAt(rec);
    rec.hist.push([actor || step[0], `(demo) ${step[1]} — completed`, nowFormatted()]);
    rec.status = 'In Progress';
    this.moveTo(rec, rec.idx + 1);
    const next = this.isOpen(rec) && this.roleAt(rec);
    if (next && next !== actor) this.notifyRoles([next], rec.id, `${rec.title} — ${this.stepAt(rec)[1]}`);
    this.saveStore();
    this.notify();
  }
}

export const DataService = new DataServiceClass();
