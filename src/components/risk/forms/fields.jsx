/**
 * Short ways to describe a field, shared by the forms of every department, so the
 * same kind of question works the same everywhere. See riskForms.js for how a form
 * is described.
 */
import React from 'react';
import { FieldList } from '../parts';
import { formatDate } from '../rules';
import { readOnly } from './options';

export const text = (name, label, extra) => ({ name, label, type: 'text', required: true, ...extra });
export const amount = (name, label, extra) => ({ name, label, type: 'number', required: true, ...extra });
export const date = (name, label, extra) => ({ name, label, type: 'date', required: true, ...extra });
export const longText = (name, label, extra) => ({ name, label, type: 'textarea', required: true, ...extra });
export const choice = (name, label, options, extra) => ({ name, label, type: 'select', options, required: true, ...extra });
/** Every step keeps its documents under one name, so they all reach the record's document list. */
export const document = (label, extra) => ({ name: 'evidence', label, type: 'files', required: true, ...extra });
export const optional = { required: false };

/**
 * A list where every point must be ticked. Each step needs its own `name`: a form
 * shows earlier answers again, and nobody should find another person's ticks.
 */
export const checklist = (name, options) => ({ name, label: 'Checks', type: 'checks', options, required: true, allRequired: true });

/** What the content of a form is worked out from while somebody is typing. */
export const calculation = (label, rowsOf) => ({
  type: 'content',
  name: `calculated:${label}`,
  label,
  render: (context, values) => <FieldList fields={rowsOf(context, values)} />,
});

/* ---------- read-only details of the record ---------- */

export const shown = (label, name) => readOnly(label, ({ record }) => record.data[name]);
export const shownDate = (label, name) => readOnly(label, ({ record }) => formatDate(record.data[name]));
