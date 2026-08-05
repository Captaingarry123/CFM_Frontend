const cellText = (el) => (el?.textContent || '').replace(/\s+/g, ' ').trim();

const extractReviewProps = (panelNode) => {
  const title = (panelNode.querySelector('h3')?.textContent || '')
    .replace(/^Marine Superintendent Review —\s*/, '')
    .trim();
  const inputs = panelNode.querySelectorAll('input');
  const textareas = panelNode.querySelectorAll('textarea');

  return {
    title,
    item: inputs[0]?.getAttribute('value') || inputs[0]?.value || '',
    finding: inputs[1]?.getAttribute('value') || inputs[1]?.value || '',
    details: textareas[0]?.textContent || '',
  };
};

const extractHistoryEntries = (cardNode) => {
  const rows = cardNode.querySelectorAll('tbody tr');
  return Array.from(rows).map((row) =>
    Array.from(row.querySelectorAll('td')).map((cell) => cell.textContent.trim())
  );
};

const findPrecedingDataTable = (fromNode) => {
  let node = fromNode.previousElementSibling;
  while (node) {
    const titleEl = node.querySelector?.('.card-t');
    const titleText = (titleEl?.textContent || '').toLowerCase();
    if (titleText.includes('action history') || titleText.includes('audit trail')) {
      node = node.previousElementSibling;
      continue;
    }
    const table = node.tagName === 'TABLE' ? node : node.querySelector?.('table');
    if (table) return table;
    node = node.previousElementSibling;
  }
  return null;
};

const injectActionColumn = (doc, table, reviewId) => {
  const theadRow = table.querySelector('thead tr');
  if (theadRow && !theadRow.querySelector('[data-ms-action-col]')) {
    const th = doc.createElement('th');
    th.setAttribute('data-ms-action-col', '1');
    th.textContent = 'Action';
    theadRow.appendChild(th);
  }

  table.querySelectorAll('tbody tr').forEach((tr) => {
    if (tr.querySelector('[data-ms-action-col]')) return;
    const td = doc.createElement('td');
    td.setAttribute('data-ms-action-col', '1');
    td.className = 'col-action';
    const btn = doc.createElement('button');
    btn.type = 'button';
    btn.className = 'btn-review';
    btn.setAttribute('data-ms-open-review', reviewId);
    btn.textContent = 'Action';
    td.appendChild(btn);
    tr.appendChild(td);
  });
};

export const withRowReviewData = (btn, baseReview = {}) => {
  const tr = btn.closest('tr');
  const table = btn.closest('table');
  if (!tr || !table) return baseReview;

  const headers = [...table.querySelectorAll('thead th')]
    .filter((th) => !th.hasAttribute('data-ms-action-col'))
    .map((th) => cellText(th));
  const cells = [...tr.querySelectorAll(':scope > td')].filter(
    (td) => !td.hasAttribute('data-ms-action-col')
  );
  const values = cells.map(cellText);

  const pick = (pattern) => {
    const idx = headers.findIndex((header) => pattern.test(header));
    return idx >= 0 ? values[idx] : '';
  };

  const vessel = pick(/vessel/i);
  const port = pick(/port/i);
  const date = pick(/date/i);
  const id = pick(/id|ref|no\.?|#/i);

  let item = baseReview.item;
  if (id) {
    item = id;
  } else if (vessel && port) {
    item = `${vessel} — ${port}`;
  } else if (vessel) {
    item = vessel;
  } else if (values[0]) {
    item = values[0];
  }

  return {
    ...baseReview,
    item,
  };
};

export const processMsTabContent = (html) => {
  if (!html || typeof html !== 'string') {
    return {
      blocks: [{ type: 'html', html: '<div class="card">Content loading...</div>' }],
      reviews: {},
    };
  }

  const doc = new DOMParser().parseFromString(`<div id="ms-root">${html}</div>`, 'text/html');
  const root = doc.getElementById('ms-root');
  if (!root) {
    return { blocks: [{ type: 'html', html }], reviews: {} };
  }

  const reviews = {};
  let reviewIndex = 0;

  root.querySelectorAll('.review-panel').forEach((panel) => {
    const reviewId = `ms-review-${reviewIndex}`;
    reviewIndex += 1;
    reviews[reviewId] = extractReviewProps(panel);
    const table = findPrecedingDataTable(panel);
    if (table) injectActionColumn(doc, table, reviewId);
    panel.remove();
  });

  const blocks = [];
  let buffer = doc.createElement('div');

  const flushBuffer = () => {
    if (!buffer.childNodes.length) return;
    blocks.push({ type: 'html', html: buffer.innerHTML });
    buffer = doc.createElement('div');
  };

  Array.from(root.childNodes).forEach((node) => {
    if (node.nodeType === Node.ELEMENT_NODE) {
      const cardTitle = node.querySelector?.('.card-t')?.textContent || '';
      if (node.classList.contains('card') && cardTitle.includes('Action History')) {
        flushBuffer();
        blocks.push({ type: 'history', entries: extractHistoryEntries(node) });
        return;
      }
    }
    buffer.appendChild(node.cloneNode(true));
  });

  flushBuffer();

  return {
    blocks: blocks.length ? blocks : [{ type: 'html', html: root.innerHTML }],
    reviews,
  };
};
