import React from 'react';
import { validateForm } from './validateForm';
import toast from 'react-hot-toast';

const VOID_ELEMENTS = new Set([
  'area',
  'base',
  'br',
  'col',
  'embed',
  'hr',
  'img',
  'input',
  'link',
  'meta',
  'param',
  'source',
  'track',
  'wbr',
]);

const parseInlineStyle = (styleText) =>
  styleText.split(';').reduce((acc, rule) => {
    const [rawKey, rawValue] = rule.split(':');
    if (!rawKey || !rawValue) return acc;
    const key = rawKey
      .trim()
      .replace(/-([a-z])/g, (_, char) => char.toUpperCase());
    acc[key] = rawValue.trim();
    return acc;
  }, {});

const parseOnClick = (handlerText) => (event) => {
  const formMatch = handlerText.match(/validateForm\('([^']+)'\)/);
  if (formMatch) {
    const isValid = validateForm(formMatch[1]);
    if (!isValid) {
      event.preventDefault();
      return;
    }
  }

  const alertMatch = handlerText.match(/alert\('((?:\\'|[^'])*)'\)/);
  if (alertMatch) {
    toast(alertMatch[1].replace(/\\'/g, "'"));
  }
};

const getElementProps = (node, key) => {
  const tag = node.tagName.toLowerCase();
  const props = { key };

  Array.from(node.attributes).forEach((attr) => {
    const name = attr.name.toLowerCase();

    if (name === 'class') {
      props.className = attr.value;
      return;
    }
    if (name === 'for') {
      props.htmlFor = attr.value;
      return;
    }
    if (name === 'style') {
      props.style = parseInlineStyle(attr.value);
      return;
    }
    if (name === 'onclick') {
      props.onClick = parseOnClick(attr.value);
      return;
    }
    if (name === 'readonly') {
      props.readOnly = true;
      return;
    }
    if (name === 'selected') {
      props.defaultSelected = true;
      return;
    }
    if (name === 'checked') {
      props.defaultChecked = true;
      return;
    }
    if (name === 'value' && tag !== 'select') {
      props.defaultValue = attr.value;
      return;
    }

    props[attr.name] = attr.value;
  });

  return props;
};

const domNodeToReact = (node, key) => {
  if (node.nodeType === Node.TEXT_NODE) {
    return node.textContent;
  }
  if (node.nodeType !== Node.ELEMENT_NODE) {
    return null;
  }

  const tag = node.tagName.toLowerCase();
  const props = getElementProps(node, key);

  if (tag === 'select') {
    const selectedOption = node.querySelector('option[selected]');
    if (selectedOption) {
      props.defaultValue = selectedOption.getAttribute('value') || selectedOption.textContent.trim();
    }
  }

  if (VOID_ELEMENTS.has(tag)) {
    return React.createElement(tag, props);
  }

  const children = Array.from(node.childNodes)
    .map((child, index) => domNodeToReact(child, `${key}-${index}`))
    .filter((child) => child !== null && child !== '');

  return React.createElement(tag, props, children.length ? children : undefined);
};

export const htmlToReact = (html) => {
  if (!html || typeof html !== 'string') return null;

  const doc = new DOMParser().parseFromString(`<div>${html}</div>`, 'text/html');
  const root = doc.body.firstChild;
  if (!root) return null;

  return Array.from(root.childNodes).map((node, index) => domNodeToReact(node, index));
};
