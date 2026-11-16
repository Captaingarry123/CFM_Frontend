/**
 * F02 — Approval Workflow wiring for Approvals Queue forms.
 */
import toast from 'react-hot-toast';
import {
  createApproval,
  submitApprovalRequest,
  listApprovals,
} from './crewChangesApi';
import {
  buttonText,
  buildApprovalActionCell,
  labelFieldMatches,
  readFieldByLabel,
  resolveVesselId,
  formatDateShort,
  formatStatusLabel,
  statusBadgeClass,
} from './crewChangeWiring';

function readSelectByLabel(root, labelMatchers = []) {
  const raw = readFieldByLabel(root, labelMatchers);
  if (raw) return raw;
  const matchers = Array.isArray(labelMatchers) ? labelMatchers : [labelMatchers];
  const blocks = root.querySelectorAll('.fi, .fg, .form-row > div');
  for (const block of blocks) {
    const labelEl = block.querySelector('label, .fl');
    const label = String(labelEl?.textContent || '').toLowerCase();
    if (!matchers.some((m) => labelFieldMatches(label, m))) continue;
    const select = block.querySelector('select');
    if (!select) continue;
    const opt = select.options[select.selectedIndex];
    return String(opt?.text || opt?.value || '').trim();
  }
  return '';
}

function readTextareaByLabel(root, labelMatchers = []) {
  const blocks = root.querySelectorAll('.fi, .fg, .form-row > div');
  const matchers = Array.isArray(labelMatchers) ? labelMatchers : [labelMatchers];
  for (const block of blocks) {
    const labelEl = block.querySelector('label, .fl');
    const label = String(labelEl?.textContent || '').toLowerCase();
    if (!matchers.some((m) => labelFieldMatches(label, m))) continue;
    const area = block.querySelector('textarea');
    if (area) return String(area.value || '').trim();
  }
  return readFieldByLabel(root, labelMatchers);
}

export function buildApprovalPayloadFromForm(root) {
  if (!root) return null;
  const approvalType = readSelectByLabel(root, ['approval type', 'type']);
  const subject = readFieldByLabel(root, ['subject']);
  const details = readTextareaByLabel(root, ['details', 'justification', 'comment']);
  const vesselRaw = readSelectByLabel(root, ['vessel']) || readFieldByLabel(root, ['vessel']);
  const priority = readSelectByLabel(root, ['priority']);
  const action = readSelectByLabel(root, ['action', 'decision', 'recommendation']);

  return {
    type: approvalType,
    approvalType,
    title: subject,
    subject,
    description: details,
    comment: details,
    vesselId: resolveVesselId(vesselRaw),
    priority,
    action,
  };
}

export async function createApprovalFromForm(root) {
  const payload = buildApprovalPayloadFromForm(root);
  if (!payload?.title) {
    toast.error('Subject is required');
    return null;
  }
  if (!payload?.description) {
    toast.error('Details / comment is required');
    return null;
  }
  const res = await createApproval(payload);
  const data = res?.data?.data || res?.data;
  toast.success(res?.data?.message || 'Approval request saved');
  return data;
}

export async function submitApprovalById(approvalId) {
  if (!approvalId) {
    toast.error('Missing approval id');
    return null;
  }
  const res = await submitApprovalRequest(approvalId);
  toast.success(res?.data?.message || 'Submitted for approval');
  return res?.data?.data || res?.data;
}

export async function fetchMyApprovalSubmissions() {
  const res = await listApprovals({ mySubmissions: 'true' });
  return res?.data?.data || [];
}

export async function fetchPendingApprovalsList() {
  const res = await listApprovals({ status: 'pending', mineOnly: 'false' });
  return res?.data?.data || [];
}

function typeBadge(type = '', label = '') {
  const text = label || type || 'Other';
  const cls =
    type === 'budget' ? 'b-gold'
      : type === 'travel' ? 'b-blue'
        : type === 'contract' ? 'b-purple'
          : type === 'crew_change' ? 'b-teal'
            : type === 'payroll' ? 'b-green'
            : 'b-gray';
  return `<span class="b ${cls}">${text}</span>`;
}

function priorityBadge(priority = 'normal') {
  const p = String(priority || 'normal').toLowerCase();
  if (p === 'urgent') return '<span class="b b-red">Urgent</span>';
  if (p === 'high') return '<span class="b b-gold">High</span>';
  return '<span class="b b-blue">Normal</span>';
}

export function paintMyApprovalsTable(root, items = [], options = {}) {
  const actorRoleKey = options.actorRoleKey || '';
  const panel = root?.querySelector?.('.tp.active') || root;
  if (!panel) return;
  const table = panel.querySelector('table');
  if (!table) return;
  let tbody = table.querySelector('tbody');
  if (!tbody) {
    tbody = document.createElement('tbody');
    table.appendChild(tbody);
  }
  tbody.innerHTML = '';

  if (!items.length) {
    tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;padding:16px;color:var(--text2)">No submissions yet. Click <strong>New Request</strong> to create one.</td></tr>';
    return;
  }

  tbody.innerHTML = items.map((item) => {
    const id = item._id || item.id;
    const ref = item.referenceCode || id;
    const status = item.status || 'draft';
    const statusHtml = `<span class="${statusBadgeClass(status)}">${formatStatusLabel(status)}</span>`;
    const submitBtn = status === 'draft'
      ? `<button type="button" class="tbtn tbtn-primary tbtn-sm" data-approval-submit="${id}"><i class="fa-solid fa-paper-plane"></i> Submit for Approval</button>`
      : '';
    const actionsHtml = status === 'draft'
      ? submitBtn
      : buildApprovalActionCell(item, { readOnly: true, submitterView: true });
    return `<tr data-approval-id="${id}">
      <td style="font-weight:600">${ref}</td>
      <td>${typeBadge(item.type, item.typeLabel)}</td>
      <td>${item.title || item.description || '—'}</td>
      <td>${formatDateShort(item.submittedAt || item.createdAt)}</td>
      <td>${statusHtml}</td>
      <td><div class="cc-actions-cell">${actionsHtml}</div></td>
    </tr>`;
  }).join('');
}

export function paintApprovalHistoryTable(root, items = []) {
  const panel = root?.querySelector?.('.tp.active') || root;
  if (!panel) return;
  const table = panel.querySelector('table');
  if (!table) return;
  let tbody = table.querySelector('tbody');
  if (!tbody) {
    tbody = document.createElement('tbody');
    table.appendChild(tbody);
  }
  tbody.innerHTML = '';

  if (!items.length) {
    tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;padding:16px;color:var(--text2)">No approved items yet.</td></tr>';
    return;
  }

  tbody.innerHTML = items.map((item) => {
    const ref = item.referenceCode || item._id;
    const lastStep = (item.steps || []).filter((s) => s.status === 'approved').pop();
    return `<tr data-approval-id="${item._id}">
      <td style="font-weight:600">${ref}</td>
      <td>${typeBadge(item.type, item.typeLabel)}</td>
      <td>${lastStep?.actedByName || item.currentApproverLabel || '—'}</td>
      <td>${formatDateShort(item.completedAt || item.updatedAt)}</td>
    </tr>`;
  }).join('');
}

export {
  resolveActorRoleKey,
  canActorActOnApproval,
  buildApprovalActionCell,
} from './crewChangeWiring';

export function filterApprovalsByType(items = [], type) {
  if (!type) return items;
  return items.filter((item) => String(item.type || '').toLowerCase() === String(type).toLowerCase());
}

/** USD label for budget expense approvals (API budgetView or related Expense). */
export function formatApprovalAmount(item) {
  if (!item) return '—';
  if (item.budgetView?.amountLabel) return item.budgetView.amountLabel;
  const related = item.relatedId && typeof item.relatedId === 'object' ? item.relatedId : null;
  if (item.payrollView?.net != null || item.payrollView?.gross != null) {
    const currency = item.payrollView.currency || 'USD';
    const n = Number(item.payrollView.net ?? item.payrollView.gross);
    if (Number.isFinite(n)) return `${currency} ${n.toLocaleString('en-US', { maximumFractionDigits: 2 })}`;
  }
  const raw = item.budgetView?.amountUSD ?? related?.amountUSD ?? related?.net ?? item.amountUSD;
  const n = Number(raw);
  if (!Number.isFinite(n)) return '—';
  return `$${n.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;
}

export function isBudgetApprovalItem(item) {
  const type = String(item?.type || '').toLowerCase();
  return type === 'budget' || item?.relatedType === 'budget_expense';
}

export function approvalTypeBadge(type = '', label = '') {
  const text = label || type || 'Other';
  const cls =
    type === 'budget' ? 'b-gold'
      : type === 'travel' ? 'b-blue'
        : type === 'contract' ? 'b-purple'
          : type === 'crew_change' ? 'b-teal'
            : type === 'payroll' ? 'b-green'
            : 'b-gray';
  return `<span class="b ${cls}">${text}</span>`;
}

export function approvalPriorityBadge(priority = 'normal') {
  const p = String(priority || 'normal').toLowerCase();
  if (p === 'urgent') return '<span class="b b-red">Urgent</span>';
  if (p === 'high') return '<span class="b b-gold">High</span>';
  return '<span class="b b-blue">Normal</span>';
}

function isMongoObjectId(value) {
  return /^[a-f0-9]{24}$/i.test(String(value || '').trim());
}

/** Human-readable label for approval modals (not raw MongoDB id). */
export function formatApprovalItemReference(approval) {
  if (!approval) return '';
  const ref = String(approval.referenceCode || approval.reference || '').trim();
  const title = String(approval.title || approval.description || '').trim();
  const typeLabel = String(approval.typeLabel || approval.type || 'Approval').trim();
  const vessel = String(approval.vessel?.name || approval.vesselName || '').trim();

  const displayRef = ref && !isMongoObjectId(ref) ? ref : '';
  if (displayRef) {
    const extras = [typeLabel, vessel].filter(Boolean);
    return extras.length ? `${displayRef} — ${extras.join(' · ')}` : displayRef;
  }
  if (title && !isMongoObjectId(title)) return title;
  return typeLabel || 'Approval item';
}

export function findApprovalInCollections(approvalId, collections = []) {
  const id = String(approvalId || '').trim();
  if (!id) return null;
  for (const list of collections) {
    if (!Array.isArray(list)) continue;
    const found = list.find((item) => String(item._id || item.id) === id);
    if (found) return found;
  }
  return null;
}

export function resolveApprovalItemReference(approvalId, collections = [], fallbackRow = null) {
  const found = findApprovalInCollections(approvalId, collections);
  if (found) return formatApprovalItemReference(found);
  if (fallbackRow) return formatApprovalItemReference(fallbackRow);
  const raw = String(approvalId || '').trim();
  if (raw && !isMongoObjectId(raw)) return raw;
  return '';
}

export function computeApprovalStats(inbox = [], history = []) {
  const now = new Date();
  const mtd = (item) => {
    const d = new Date(item.completedAt || item.updatedAt || item.createdAt);
    return !Number.isNaN(d.getTime()) && d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  };
  return {
    urgent: inbox.filter((i) => i.priority === 'urgent').length,
    pending: inbox.length,
    approvedMtd: history.filter((i) => i.status === 'approved' && mtd(i)).length,
    rejectedMtd: history.filter((i) => i.status === 'rejected' && mtd(i)).length,
  };
}

export function updateApprovalHeaderBadge(root, count = 0) {
  if (!root) return;
  const badge = root.querySelector('.ch .ca .b.gold, .ch .ca .b.b-gold, .card .ch .b.gold');
  if (badge) badge.textContent = count > 0 ? `${count} Pending` : 'No Pending';
  const title = root.querySelector('.card .ch h3');
  if (title && /pending approvals/i.test(title.textContent || '')) {
    title.textContent = `All Pending Approvals${count > 0 ? ` — ${count} Items` : ''}`;
  }
}

export { buttonText };
