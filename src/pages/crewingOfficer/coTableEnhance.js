// Adds column sort (up/down arrow) + pagination to every <table> within a root.
// Designed to be called repeatedly on screen change; tables already enhanced
// are skipped.

import { enhanceCoModalSelects } from './coModalSelects';

const DEFAULT_PAGE_SIZE = 10;
const PAGE_SIZE_OPTIONS = [10, 25, 50, 100];

const parseSortValue = (raw) => {
  const text = (raw || '').trim();
  if (!text) return { kind: 'string', value: '' };

  // Date heuristics (e.g. 23-May, 23-May-2026, 2026-05-23, 23 May 2026)
  const dateMatch = text.match(
    /(\d{1,2})[-/\s](\w{3,9})[-/\s]?(\d{2,4})?|(\d{4})[-/](\d{1,2})[-/](\d{1,2})/
  );
  if (dateMatch) {
    const ts = Date.parse(text);
    if (!Number.isNaN(ts)) return { kind: 'date', value: ts };
  }

  // Numeric heuristic: contains digit and stripped form parses as number.
  if (/\d/.test(text)) {
    const stripped = text.replace(/[^\d.\-]/g, '');
    const num = Number(stripped);
    if (!Number.isNaN(num) && stripped !== '' && stripped !== '-') {
      return { kind: 'number', value: num };
    }
  }

  return { kind: 'string', value: text.toLowerCase() };
};

const compareValues = (a, b) => {
  if (a.kind === 'number' && b.kind === 'number') return a.value - b.value;
  if (a.kind === 'date' && b.kind === 'date') return a.value - b.value;
  // Fall back to string comparison
  const av = String(a.value);
  const bv = String(b.value);
  if (av < bv) return -1;
  if (av > bv) return 1;
  return 0;
};

const renderSortIndicator = (state) => {
  if (state === 'asc') return '<i class="fa-solid fa-sort-up co-sort-icon active"></i>';
  if (state === 'desc') return '<i class="fa-solid fa-sort-down co-sort-icon active"></i>';
  return '<i class="fa-solid fa-sort co-sort-icon"></i>';
};

const enhanceTable = (table) => {
  if (table.dataset.coTableEnhanced === 'true') return null;
  if (table.dataset.coNoEnhance === 'true') return null;

  // Skip layout-style tables that just hold label/value pairs (e.g. the
  // profile detail "General Info" / "Next of Kin" sections). These have no
  // <thead> with <th> column headers, so sort + pagination don't apply.
  const thead = table.querySelector('thead');
  const headerCells = thead ? thead.querySelectorAll('th') : null;
  if (!thead || !headerCells || headerCells.length === 0) return null;
  if (table.classList.contains('co-profile-details-table')) return null;

  const tbody = table.querySelector('tbody');
  if (!tbody) return null;

  // Only data rows (must have at least one td). Skip pure empty-state rows
  // (single colspan placeholder) so we don't show a pointless pager.
  const allRows = Array.from(tbody.querySelectorAll(':scope > tr'));
  const dataRows = allRows.filter((r) => r.querySelector(':scope > td'));
  if (dataRows.length === 0) return null;
  const onlyEmptyState =
    dataRows.length === 1
    && dataRows[0].querySelectorAll(':scope > td').length === 1
    && (dataRows[0].querySelector(':scope > td')?.colSpan || 1) > 1;
  if (onlyEmptyState) return null;

  table.dataset.coTableEnhanced = 'true';

  const originalOrder = dataRows.slice();
  let sortedRows = dataRows.slice();
  let sortColIdx = -1;
  let sortDir = 0; // 0 = none, 1 = asc, -1 = desc
  let pageSize = DEFAULT_PAGE_SIZE;
  let currentPage = 1;

  // Pager element — always BELOW the table.
  // Prefer appending inside `.co-table-block` so React unmounts pager with the
  // table wrapper (avoids orphan pagers floating above on tab switches).
  const pager = document.createElement('div');
  pager.className = 'co-table-pager';
  const scrollWrap = table.closest('.tw, .table-wrap, .co-table-wrap');
  const block = table.closest('.co-table-block');
  const pagerAnchor = scrollWrap || table;
  if (block) {
    block.appendChild(pager);
  } else {
    pagerAnchor.insertAdjacentElement('afterend', pager);
  }

  // Build the pager skeleton ONCE so the page-size <select> isn't destroyed
  // on every re-render (otherwise the custom dropdown enhancer would lose its
  // wrapper). Subsequent renders only update text + disabled states.
  const infoEl = document.createElement('div');
  infoEl.className = 'co-table-pager-info';

  const controlsEl = document.createElement('div');
  controlsEl.className = 'co-table-pager-controls';

  const sizeSelect = document.createElement('select');
  sizeSelect.className = 'co-table-pager-size';
  sizeSelect.setAttribute('aria-label', 'Rows per page');
  PAGE_SIZE_OPTIONS.forEach((n) => {
    const opt = document.createElement('option');
    opt.value = String(n);
    opt.textContent = `${n} / page`;
    if (n === pageSize) opt.selected = true;
    sizeSelect.appendChild(opt);
  });
  sizeSelect.addEventListener('change', (e) => {
    const next = parseInt(e.target.value, 10);
    if (!Number.isNaN(next) && next > 0) {
      pageSize = next;
      currentPage = 1;
      render();
    }
  });

  const makeBtn = (action, icon, label) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'co-table-pager-btn';
    b.setAttribute('data-action', action);
    b.setAttribute('aria-label', label);
    b.innerHTML = `<i class="fa-solid ${icon}"></i>`;
    b.addEventListener('click', () => {
      const totalPages = pageSize > 0
        ? Math.max(1, Math.ceil(sortedRows.length / pageSize))
        : 1;
      if (action === 'first') currentPage = 1;
      else if (action === 'prev') currentPage = Math.max(1, currentPage - 1);
      else if (action === 'next') currentPage = Math.min(totalPages, currentPage + 1);
      else if (action === 'last') currentPage = totalPages;
      render();
    });
    return b;
  };

  const firstBtn = makeBtn('first', 'fa-angles-left', 'First page');
  const prevBtn = makeBtn('prev', 'fa-chevron-left', 'Previous page');
  const pageInfoEl = document.createElement('span');
  pageInfoEl.className = 'co-table-pager-page';
  const nextBtn = makeBtn('next', 'fa-chevron-right', 'Next page');
  const lastBtn = makeBtn('last', 'fa-angles-right', 'Last page');

  controlsEl.append(sizeSelect, firstBtn, prevBtn, pageInfoEl, nextBtn, lastBtn);
  pager.append(infoEl, controlsEl);

  // Enhance the page-size select with the shared custom-dropdown style so it
  // matches every other dropdown in the portal. The returned cleanup removes
  // any owned menus that were relocated to document.body.
  const selectCleanup = enhanceCoModalSelects(pager);
  pager._coSelectCleanup = selectCleanup;

  // Sort handlers on column headers
  const headers = thead ? Array.from(thead.querySelectorAll('th')) : [];
  headers.forEach((th, idx) => {
    if (th.dataset.coNoSort === 'true') return;
    if (th.colSpan > 1 || th.rowSpan > 1) return;
    th.classList.add('co-sortable-th');
    if (!th.querySelector('.co-sort-icon')) {
      const wrap = document.createElement('span');
      wrap.className = 'co-sort-indicator';
      wrap.innerHTML = renderSortIndicator('none');
      th.appendChild(wrap);
    }
    th.addEventListener('click', () => {
      if (sortColIdx === idx) {
        if (sortDir === 1) sortDir = -1;
        else if (sortDir === -1) {
          sortDir = 0;
          sortColIdx = -1;
        } else sortDir = 1;
      } else {
        sortColIdx = idx;
        sortDir = 1;
      }
      // Update header indicators
      headers.forEach((h, i) => {
        const indWrap = h.querySelector('.co-sort-indicator');
        if (!indWrap) return;
        let state = 'none';
        if (i === sortColIdx) state = sortDir === 1 ? 'asc' : sortDir === -1 ? 'desc' : 'none';
        indWrap.innerHTML = renderSortIndicator(state);
      });
      // Resort rows
      if (sortDir === 0) {
        sortedRows = originalOrder.slice();
      } else {
        const decorated = originalOrder.map((row) => {
          const cell = row.cells[sortColIdx];
          return { row, val: parseSortValue(cell?.textContent || '') };
        });
        decorated.sort((a, b) => sortDir * compareValues(a.val, b.val));
        sortedRows = decorated.map((d) => d.row);
      }
      currentPage = 1;
      render();
    });
  });

  const render = () => {
    // Append rows in sorted order so DOM order matches.
    sortedRows.forEach((row) => tbody.appendChild(row));
    // Hide all data rows; we'll show only the current page.
    dataRows.forEach((row) => {
      row.style.display = 'none';
    });

    const total = sortedRows.length;
    const totalPages = pageSize > 0 ? Math.max(1, Math.ceil(total / pageSize)) : 1;
    if (currentPage > totalPages) currentPage = totalPages;
    if (currentPage < 1) currentPage = 1;
    const start = (currentPage - 1) * pageSize;
    const end = start + pageSize;
    sortedRows.slice(start, end).forEach((row) => {
      row.style.display = '';
    });

    pager.style.display = '';

    const startLabel = total === 0 ? 0 : start + 1;
    const endLabel = Math.min(end, total);

    infoEl.innerHTML = `Showing <strong>${startLabel}-${endLabel}</strong> of <strong>${total}</strong>`;
    pageInfoEl.innerHTML = `Page <strong>${currentPage}</strong> / ${totalPages}`;

    firstBtn.disabled = currentPage === 1;
    prevBtn.disabled = currentPage === 1;
    nextBtn.disabled = currentPage === totalPages;
    lastBtn.disabled = currentPage === totalPages;
  };

  render();

  return pager;
};

const teardownTableEnhance = (table) => {
  if (!table) return;
  delete table.dataset.coTableEnhanced;
  table.querySelectorAll('tbody tr').forEach((row) => {
    row.style.display = '';
  });
  table.querySelectorAll('.co-sort-indicator').forEach((el) => el.remove());
  table.querySelectorAll('.co-sortable-th').forEach((th) =>
    th.classList.remove('co-sortable-th')
  );
  const scrollWrap = table.closest('.tw, .table-wrap, .co-table-wrap');
  const block = table.closest('.co-table-block');
  const removePagersFrom = (node) => {
    if (!node) return;
    Array.from(node.querySelectorAll(':scope > .co-table-pager')).forEach((pager) => {
      try {
        pager._coSelectCleanup?.();
      } catch {
        /* ignore */
      }
      pager.remove();
    });
  };
  if (block) {
    removePagersFrom(block);
  }
  const anchor = scrollWrap || table;
  let sibling = anchor.nextElementSibling;
  while (sibling?.classList?.contains('co-table-pager')) {
    const pager = sibling;
    sibling = sibling.nextElementSibling;
    try {
      pager._coSelectCleanup?.();
    } catch {
      /* ignore */
    }
    pager.remove();
  }
};

export const enhanceTables = (root, { force = false } = {}) => {
  if (!root) return () => {};

  // Remove orphan pagers left above content after React tab swaps.
  Array.from(root.querySelectorAll(':scope .co-table-pager')).forEach((pager) => {
    const block = pager.closest('.co-table-block');
    const prev = pager.previousElementSibling;
    const attachedToTable =
      (block && block.querySelector('table'))
      || prev?.tagName === 'TABLE'
      || prev?.classList?.contains('tw')
      || prev?.classList?.contains('table-wrap')
      || prev?.classList?.contains('co-table-wrap');
    if (!attachedToTable || force) {
      try {
        pager._coSelectCleanup?.();
      } catch {
        /* ignore */
      }
      if (!attachedToTable) pager.remove();
    }
  });

  const tables = Array.from(root.querySelectorAll('table'));
  const ownedPagers = [];
  tables.forEach((t) => {
    if (force) teardownTableEnhance(t);
    const pager = enhanceTable(t);
    if (pager) ownedPagers.push({ table: t, pager });
  });

  return () => {
    ownedPagers.forEach(({ table }) => teardownTableEnhance(table));
    ownedPagers.length = 0;
  };
};
