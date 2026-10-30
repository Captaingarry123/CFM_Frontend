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

export const splitTabHtml = (html) => {
  if (!html || typeof html !== 'string') {
    return [{ type: 'html', html: '<div class="card">Content loading...</div>' }];
  }

  const doc = new DOMParser().parseFromString(`<div id="ms-root">${html}</div>`, 'text/html');
  const root = doc.getElementById('ms-root');
  if (!root) {
    return [{ type: 'html', html }];
  }

  const blocks = [];
  let buffer = doc.createElement('div');

  const flushBuffer = () => {
    if (!buffer.childNodes.length) return;
    blocks.push({ type: 'html', html: buffer.innerHTML });
    buffer = doc.createElement('div');
  };

  Array.from(root.childNodes).forEach((node) => {
    if (node.nodeType === Node.ELEMENT_NODE) {
      if (node.classList.contains('review-panel')) {
        flushBuffer();
        blocks.push({ type: 'review', props: extractReviewProps(node) });
        return;
      }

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
  return blocks.length ? blocks : [{ type: 'html', html }];
};
