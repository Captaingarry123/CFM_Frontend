/**
 * Converts HTML strings to React JSX source code.
 * Usage: node scripts/htmlStringToJsx.js
 */
const { parse } = require('node-html-parser');

const VOID_ELEMENTS = new Set([
  'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta',
  'param', 'source', 'track', 'wbr'
]);

const ATTR_MAP = {
  class: 'className',
  for: 'htmlFor',
  readonly: 'readOnly',
  tabindex: 'tabIndex',
  colspan: 'colSpan',
  rowspan: 'rowSpan',
  maxlength: 'maxLength',
  minlength: 'minLength',
  autocomplete: 'autoComplete',
  autofocus: 'autoFocus',
  contenteditable: 'contentEditable',
  crossorigin: 'crossOrigin',
  datetime: 'dateTime',
  enctype: 'encType',
  formaction: 'formAction',
  formenctype: 'formEncType',
  formmethod: 'formMethod',
  formnovalidate: 'formNoValidate',
  formtarget: 'formTarget',
  frameborder: 'frameBorder',
  hreflang: 'hrefLang',
  inputmode: 'inputMode',
  novalidate: 'noValidate',
  spellcheck: 'spellCheck',
  srcset: 'srcSet',
  usemap: 'useMap'
};

const BOOLEAN_ATTRS = new Set([
  'checked', 'disabled', 'selected', 'readOnly', 'multiple', 'required',
  'autoFocus', 'autoComplete', 'noValidate', 'formNoValidate', 'hidden',
  'open', 'defaultChecked', 'defaultSelected'
]);

function escapeJsxText(text) {
  return text
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\{/g, '&#123;')
    .replace(/\}/g, '&#125;')
    .replace(/<(?![a-zA-Z!/])/g, '&lt;');
}

function parseStyle(styleStr) {
  const obj = {};
  styleStr.split(';').forEach((part) => {
    const idx = part.indexOf(':');
    if (idx === -1) return;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    if (!key || !val) return;
    const camel = key.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
    obj[camel] = val;
  });
  return obj;
}

function styleToJsx(styleStr) {
  const obj = parseStyle(styleStr);
  const entries = Object.entries(obj);
  if (entries.length === 0) return '{}';
  const parts = entries.map(([k, v]) => `${k}: '${v.replace(/'/g, "\\'")}'`);
  return `{ ${parts.join(', ')} }`;
}

function getActionHandler(attrs, portalHandlers) {
  const action = attrs['data-action'];
  if (!action) return null;

  if (action === 'nav') {
    const target = attrs['data-target'];
    return portalHandlers
      ? ` onClick={() => portalHandlers.onNav('${target}')}`
      : null;
  }
  if (action === 'stab') {
    const group = attrs['data-tabgroup'];
    const idxAttr = attrs['data-tabindex'];
    if (portalHandlers && idxAttr !== undefined) {
      return ` onClick={() => portalHandlers.onTab('${group}', ${idxAttr})}`;
    }
    return portalHandlers
      ? ` onClick={(e) => portalHandlers.onTabClick(e, '${group}')}`
      : null;
  }
  if (action === 'openModal') {
    const modal = attrs['data-modal'];
    return portalHandlers
      ? ` onClick={() => portalHandlers.onOpenModal('${modal}')}`
      : null;
  }
  if (action === 'closeModal') {
    return portalHandlers ? ' onClick={() => portalHandlers.onCloseModal()}' : null;
  }
  if (action === 'signOut') {
    return portalHandlers ? ' onClick={() => portalHandlers.onSignOut()}' : null;
  }
  return null;
}

function formatAttr(name, value, portalHandlers) {
  const jsxName = ATTR_MAP[name.toLowerCase()] || name;

  if (name === 'style') {
    return `style={${styleToJsx(value)}}`;
  }

  if (name === 'class') {
    return `className="${value}"`;
  }

  if (BOOLEAN_ATTRS.has(jsxName) || (name === 'readonly' && value === '')) {
    if (value === '' || value === jsxName || value === name || value === 'true') {
      return jsxName === 'readOnly' ? 'readOnly' : `${jsxName}`;
    }
    return `${jsxName}={${value === 'false' ? 'false' : 'true'}}`;
  }

  if (name.startsWith('data-')) {
    return `${name}="${value}"`;
  }

  if (name === 'value' && value.includes('"')) {
    return `value='${value.replace(/'/g, "\\'")}'`;
  }

  return `${jsxName}="${value.replace(/"/g, '&quot;')}"`;
}

function nodeToJsx(node, indent, portalHandlers, tabIndexMap) {
  const pad = ' '.repeat(indent);

  if (node.nodeType === 3) {
    const text = node.rawText;
    if (!text || !text.trim()) return '';
    return pad + escapeJsxText(text.trim()) + '\n';
  }

  if (node.nodeType !== 1) return '';

  const tag = node.rawTagName.toLowerCase();
  const attrs = node.attrs || {};

  let className = attrs.class || '';
  const id = attrs.id || '';

  let dynamicClassName = null;

  if (portalHandlers) {
    if (className.includes('screen') && id) {
      dynamicClassName =
        '{`screen${portalHandlers.activeScreen === \'' + id + '\' ? \' active\' : \'\'}`}';
    } else if (className.includes('sb-item') && attrs['data-target']) {
      const target = attrs['data-target'];
      dynamicClassName =
        '{`sb-item${portalHandlers.activeScreen === \'' + target + '\' ? \' active\' : \'\'}`}';
    } else if (className.includes('ni') && attrs['data-target']) {
      const target = attrs['data-target'];
      dynamicClassName =
        '{`ni${portalHandlers.activeScreen === \'' + target + '\' ? \' active\' : \'\'}`}';
    } else if (
      className.includes('modal') &&
      id &&
      !className.includes('modal-overlay') &&
      !className.includes('modal-content')
    ) {
      dynamicClassName =
        '{`modal${portalHandlers.activeModal === \'' + id + '\' ? \' active\' : \'\'}`}';
    } else if (className.includes('tp') && id) {
      const match = id.match(/^(.+)-(\d+)$/);
      if (match) {
        const [, tabPrefix, num] = match;
        const idx = parseInt(num, 10) - 1;
        const defaultVal = idx === 0 ? '0' : 'undefined';
        dynamicClassName =
          '{`tp${(portalHandlers.activeTabs[\'' +
          tabPrefix +
          '\'] ?? ' +
          defaultVal +
          ') === ' +
          idx +
          ' ? \' active\' : \'\'}`}';
      }
    } else if (className.includes('tb') && attrs['data-tabgroup']) {
      const group = attrs['data-tabgroup'];
      if (!tabIndexMap.has(node)) {
        const parent = node.parentNode;
        const siblings = parent
          ? parent.childNodes.filter(
              (n) => n.rawTagName === 'button' && n.classNames?.includes('tb')
            )
          : [];
        const idx = siblings.indexOf(node);
        tabIndexMap.set(node, idx);
        attrs['data-tabindex'] = String(idx);
      }
      const idx = tabIndexMap.get(node);
      dynamicClassName =
        '{`tb${(portalHandlers.activeTabs[\'' +
        group +
        '\'] ?? 0) === ' +
        idx +
        ' ? \' active\' : \'\'}`}';
    }
  }

  const attrParts = [];
  for (const [name, value] of Object.entries(attrs)) {
    if (name === 'class') continue;
    if (name === 'data-action') continue;
    if (portalHandlers && name === 'data-target') continue;
    if (portalHandlers && name === 'data-tabgroup' && tag === 'button') continue;
    if (portalHandlers && name === 'data-modal') continue;
    attrParts.push(formatAttr(name, value, portalHandlers));
  }

  if (dynamicClassName) {
    attrParts.unshift(`className=${dynamicClassName}`);
  } else if (className) {
    attrParts.unshift(`className="${className.replace(/\s*active\s*/g, ' ').trim()}"`);
  }

  const actionHandler = portalHandlers ? getActionHandler(attrs, portalHandlers) : null;
  const attrStr = attrParts.length ? ' ' + attrParts.join(' ') : '';
  const handlerStr = actionHandler || '';

  const children = node.childNodes
    .map((child) => nodeToJsx(child, indent + 2, portalHandlers, tabIndexMap))
    .filter(Boolean)
    .join('');

  if (VOID_ELEMENTS.has(tag)) {
    return `${pad}<${tag}${attrStr}${handlerStr} />\n`;
  }

  if (!children.trim()) {
    return `${pad}<${tag}${attrStr}${handlerStr}></${tag}>\n`;
  }

  return `${pad}<${tag}${attrStr}${handlerStr}>\n${children}${pad}</${tag}>\n`;
}

function htmlStringToJsx(html, { portalHandlers = true } = {}) {
  const wrapped = `<root>${html}</root>`;
  const root = parse(wrapped, {
    lowerCaseTagName: false,
    comment: false
  });
  const tabIndexMap = new Map();
  const handlers = portalHandlers ? { name: 'portalHandlers' } : null;

  const rootEl = root.querySelector('root');
  const nodes = rootEl ? rootEl.childNodes : root.childNodes;

  let jsx = '';
  for (const child of nodes) {
    jsx += nodeToJsx(child, 0, handlers, tabIndexMap);
  }

  return jsx.trim();
}

function extractSidebarNavItems(html) {
  const root = parse(`<root>${html}</root>`);
  const sections = [];

  // Standard sb-section layout
  const sectionEls = root.querySelectorAll('.sb-section');
  if (sectionEls.length > 0) {
    sectionEls.forEach((section) => {
      const labelEl = section.querySelector('.sb-label');
      const label = labelEl ? labelEl.text.trim() : '';
      const items = [];
      section.querySelectorAll('.sb-item').forEach((item) => {
        const iconEl = item.querySelector('i');
        const spanEl = item.querySelector('span');
        items.push({
          id: item.getAttribute('data-target') || '',
          icon: iconEl ? iconEl.getAttribute('class') || '' : '',
          label: spanEl ? spanEl.text.trim() : '',
          defaultActive: item.classNames.includes('active'),
          itemClass: 'sb-item'
        });
      });
      if (items.length) sections.push({ label, items });
    });
    return sections;
  }

  // Master portal: flat sbl + ni items
  const rootEl = root.querySelector('root') || root;
  let current = null;
  rootEl.childNodes.forEach((node) => {
    if (node.nodeType !== 1) return;
    const tag = node.rawTagName?.toLowerCase();
    if (tag === 'div' && node.classNames.includes('sbl')) {
      if (current && current.items.length) sections.push(current);
      current = { label: node.text.trim(), items: [] };
    } else if (tag === 'div' && node.classNames.includes('ni')) {
      if (!current) current = { label: '', items: [] };
      const iconEl = node.querySelector('i');
      const spanEl = node.querySelector('span');
      const labelText = spanEl
        ? spanEl.text.trim()
        : node.text.replace(iconEl?.text || '', '').trim();
      current.items.push({
        id: node.getAttribute('data-target') || '',
        icon: iconEl ? iconEl.getAttribute('class') || '' : '',
        label: labelText,
        defaultActive: node.classNames.includes('active'),
        itemClass: 'ni'
      });
    }
  });
  if (current && current.items.length) sections.push(current);

  return sections;
}


module.exports = { htmlStringToJsx, extractSidebarNavItems };