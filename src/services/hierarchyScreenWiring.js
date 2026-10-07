/**
 * Hierarchy & Connections screen — modals, table actions, pagination.
 */
import toast from 'react-hot-toast';
import { wireFdPortalSelects } from '../utils/wireFdPortalSelects';
import { sendMessage } from './messagesWiring';
import {
  HIERARCHY_PAGE_SIZE,
  paintHierarchyAuthorityTable,
  readHierarchyTableFilters,
} from './usersWiring';

function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function hierarchyUserId(user = {}) {
  return user.userId || user.id || user._id;
}

function openOverlay(root, selector) {
  const overlay = root.querySelector(selector);
  if (!overlay) return;
  overlay.classList.add('open');
  overlay.removeAttribute('hidden');
  overlay.setAttribute('aria-hidden', 'false');
}

function closeOverlays(root) {
  root.querySelectorAll('.hierarchy-modal-overlay .portal-select-shell.open').forEach((shell) => {
    shell.classList.remove('open');
  });
  root.querySelectorAll('.hierarchy-modal-overlay.open').forEach((overlay) => {
    overlay.classList.remove('open');
    overlay.setAttribute('hidden', '');
    overlay.setAttribute('aria-hidden', 'true');
  });
}

function paintDetailBody(body, user) {
  if (!body) return;
  if (!user) {
    body.innerHTML = '<p class="hierarchy-detail-empty">No details available for this connection.</p>';
    return;
  }

  const name = user.name || user.fullName || '—';
  const role = user.roleLabel || user.designation || '—';
  const portal = user.roleKey || user.role || '—';
  const email = user.email || '—';
  const phone = user.phone || user.mobile || '—';
  const vessels = user.vesselsAssigned
    || (Array.isArray(user.vessels) ? user.vessels.map((v) => v.name || v).join(', ') : '')
    || '—';
  const status = user.active === false ? 'Inactive' : 'Active';

  body.innerHTML = `
    <div class="hierarchy-detail-grid">
      <div class="hierarchy-detail-item"><span>Name</span><strong>${escapeHtml(name)}</strong></div>
      <div class="hierarchy-detail-item"><span>Role</span><strong>${escapeHtml(role)}</strong></div>
      <div class="hierarchy-detail-item"><span>Portal</span><strong>${escapeHtml(portal)}</strong></div>
      <div class="hierarchy-detail-item"><span>Email</span><strong>${escapeHtml(email)}</strong></div>
      <div class="hierarchy-detail-item"><span>Phone</span><strong>${escapeHtml(phone)}</strong></div>
      <div class="hierarchy-detail-item"><span>Status</span><strong>${escapeHtml(status)}</strong></div>
      <div class="hierarchy-detail-item hierarchy-detail-wide"><span>Key Interactions / Vessels</span><strong>${escapeHtml(vessels)}</strong></div>
    </div>`;
}

function getPage(root) {
  return Math.max(1, Number(root?.dataset?.hierarchyPage || 1));
}

function repaintTable(root, page = getPage(root)) {
  paintHierarchyAuthorityTable(root, root._hierarchyAllUsers || root._hierarchyUsers || [], {
    page,
    pageSize: HIERARCHY_PAGE_SIZE,
    ...readHierarchyTableFilters(root),
  });
}

function clearHierarchyTableFilters(root) {
  const searchInput = root.querySelector('#hierarchy-table-search');
  const portalSelect = root.querySelector('#hierarchy-filter-portal');
  const authoritySelect = root.querySelector('#hierarchy-filter-authority');
  if (searchInput) searchInput.value = '';
  if (portalSelect) portalSelect.value = '';
  if (authoritySelect) authoritySelect.value = '';
  root.dataset.hierarchySearch = '';
  root.dataset.hierarchyPortal = '';
  root.dataset.hierarchyAuthority = '';
  root.dataset.hierarchyPage = '1';
  repaintTable(root, 1);
}

function setPage(root, page) {
  root.dataset.hierarchyPage = String(Math.max(1, page));
  repaintTable(root);
}

function findHierarchyUser(root, id) {
  const pool = root._hierarchyAllUsers || root._hierarchyUsers || [];
  return pool.find((user) => String(hierarchyUserId(user)) === String(id));
}

function wireHierarchyModalSelects(root) {
  const commOverlay = root.querySelector('#hierarchy-comm-overlay');
  if (!commOverlay) return () => {};
  return wireFdPortalSelects(commOverlay, {
    selector: 'select.fi:not([data-fd-select-wired])',
  });
}

function readHierarchyCommForm(root) {
  const form = root.querySelector('#hierarchy-comm-form');
  if (!form) return null;

  const deptSelect = form.querySelector('#hierarchy-comm-dept, [name="toDepartment"]');
  const typeSelect = form.querySelector('#hierarchy-comm-type, [name="category"]');
  const prioritySelect = form.querySelector('#hierarchy-comm-priority, [name="priority"]');
  const subjectInput = form.querySelector('#hierarchy-comm-subject, [name="subject"]');
  const bodyInput = form.querySelector('#hierarchy-comm-body, [name="body"]');

  const toRole = deptSelect?.value?.trim() || '';
  const toName = deptSelect?.selectedOptions?.[0]?.text?.trim() || '';
  const category = typeSelect?.value?.trim() || 'message';
  const priority = prioritySelect?.value?.trim() || 'normal';
  const subject = subjectInput?.value?.trim() || '';
  const body = bodyInput?.value?.trim() || '';

  return { toRole, toName, category, priority, subject, body, subjectInput, bodyInput, deptSelect };
}

function resetHierarchyCommForm(root) {
  const form = root.querySelector('#hierarchy-comm-form');
  if (!form) return;
  form.querySelectorAll('select.fi').forEach((select) => {
    select.selectedIndex = 0;
    select.dispatchEvent(new Event('change', { bubbles: true }));
  });
  form.querySelectorAll('.portal-select-shell').forEach((shell) => {
    const select = shell.previousElementSibling;
    const label = shell.querySelector('.portal-select-trigger-label');
    if (select?.tagName === 'SELECT' && label) {
      label.textContent = select.options[select.selectedIndex]?.text || 'Select';
    }
    shell.querySelectorAll('.portal-select-option').forEach((opt, index) => {
      opt.classList.toggle('selected', index === (select?.selectedIndex ?? 0));
    });
  });
  const subjectInput = form.querySelector('[name="subject"]');
  const bodyInput = form.querySelector('[name="body"]');
  if (subjectInput) subjectInput.value = '';
  if (bodyInput) bodyInput.value = '';
}

async function handleHierarchyCommSend(root, sendBtn) {
  const values = readHierarchyCommForm(root);
  if (!values) return;

  if (!values.toRole) {
    toast.error('Select a department first');
    return;
  }
  if (!values.subject) {
    toast.error('Subject is required');
    return;
  }
  if (!values.body) {
    toast.error('Message is required');
    return;
  }

  if (sendBtn) {
    sendBtn.disabled = true;
    sendBtn.classList.add('is-loading');
  }

  try {
    await sendMessage({
      subject: values.subject,
      body: values.body,
      category: values.category,
      priority: values.priority,
      toRoles: [values.toRole],
      toName: values.toName,
    });
    toast.success(`Sent to ${values.toName}. They will see it in Communication Hub → Inbox.`);
    resetHierarchyCommForm(root);
    closeOverlays(root);
  } catch (err) {
    toast.error(err?.response?.data?.error || err?.response?.data?.message || 'Could not send message');
  } finally {
    if (sendBtn) {
      sendBtn.disabled = false;
      sendBtn.classList.remove('is-loading');
    }
  }
}

export function wireHierarchyScreen(root) {
  if (!root) return () => {};

  let unwiredSelects = wireHierarchyModalSelects(root);

  const onKeyDown = (event) => {
    if (event.key === 'Escape') closeOverlays(root);
  };

  const onInput = (event) => {
    const searchInput = event.target.closest('#hierarchy-table-search');
    if (!searchInput || !root.contains(searchInput)) return;
    root.dataset.hierarchySearch = searchInput.value.trim();
    root.dataset.hierarchyPage = '1';
    repaintTable(root, 1);
  };

  const onChange = (event) => {
    const filterEl = event.target.closest('[data-hierarchy-filter]');
    if (!filterEl || !root.contains(filterEl)) return;
    root.dataset.hierarchyPage = '1';
    repaintTable(root, 1);
  };

  const onClick = (event) => {
    if (event.target.closest('[data-hierarchy-filter-clear]')) {
      event.preventDefault();
      clearHierarchyTableFilters(root);
      return;
    }
    if (event.target.closest('[data-hierarchy-comm-open]')) {
      event.preventDefault();
      openOverlay(root, '#hierarchy-comm-overlay');
      unwiredSelects?.();
      unwiredSelects = wireHierarchyModalSelects(root);
      return;
    }

    const sendBtn = event.target.closest('[data-hierarchy-comm-send]');
    if (sendBtn && root.contains(sendBtn)) {
      event.preventDefault();
      handleHierarchyCommSend(root, sendBtn);
      return;
    }

    const viewBtn = event.target.closest('[data-hierarchy-row-view]');
    if (viewBtn && root.contains(viewBtn)) {
      event.preventDefault();
      const id = viewBtn.getAttribute('data-hierarchy-row-view');
      const body = root.querySelector('#hierarchy-detail-body');
      paintDetailBody(body, findHierarchyUser(root, id));
      openOverlay(root, '#hierarchy-detail-overlay');
      return;
    }

    if (event.target.closest('[data-hierarchy-page-first]')) {
      event.preventDefault();
      setPage(root, 1);
      return;
    }

    if (event.target.closest('[data-hierarchy-page-prev]')) {
      event.preventDefault();
      setPage(root, getPage(root) - 1);
      return;
    }

    if (event.target.closest('[data-hierarchy-page-next]')) {
      event.preventDefault();
      setPage(root, getPage(root) + 1);
      return;
    }

    if (event.target.closest('[data-hierarchy-page-last]')) {
      event.preventDefault();
      const total = (root._hierarchyUsers || []).length;
      const totalPages = Math.max(1, Math.ceil(total / HIERARCHY_PAGE_SIZE));
      setPage(root, totalPages);
      return;
    }

    if (event.target.closest('[data-hierarchy-close]')) {
      event.preventDefault();
      closeOverlays(root);
      return;
    }

    const overlay = event.target.closest('.hierarchy-modal-overlay.open');
    if (overlay && root.contains(overlay) && event.target === overlay) {
      closeOverlays(root);
    }
  };

  root.addEventListener('click', onClick);
  root.addEventListener('input', onInput);
  root.addEventListener('change', onChange);
  document.addEventListener('keydown', onKeyDown);

  return () => {
    unwiredSelects?.();
    root.removeEventListener('click', onClick);
    root.removeEventListener('input', onInput);
    root.removeEventListener('change', onChange);
    document.removeEventListener('keydown', onKeyDown);
    closeOverlays(root);
  };
}
