/**
 * Approval limits: how much each position may approve alone, and who approves
 * what is above every limit. Each company sets its own.
 *
 * WHY:
 * - A limit for each position: one limit for every manager is either so low that
 *   the Managing Director approves everything, or so high that every manager may
 *   spend as much as a director.
 * - No amount is suggested. An empty limit is the strictest: the request always
 *   goes on to somebody more senior.
 * - A change waits until the Managing Director confirms it in their Live Inbox, so
 *   nobody can raise a limit, use it and lower it again alone.
 */
import React, { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { DataTable, Select } from '../../ui';
import { askLimitChange, getApprovalRules } from '../../services/v2/clientAdminApi';
import { v2ErrorMessage } from '../../services/v2/apiV2Client';
import HistoryPanel from './HistoryPanel';
import { Button, Field, Panel, ScreenHeader, TextArea, TextInput } from './parts';

/** The limits of one rule as lines to show: position, amount, and what happens above it. */
export function limitLines(rule, positions) {
  const line = (key, name, amount) => ({ key, name, amount: typeof amount === 'number' ? `${rule.currency} ${amount.toLocaleString('en-US')}` : 'No limit set: always goes higher' });
  return rule.perPosition
    ? positions.map((p) => line(p.key, p.held ? p.name : `${p.name} (nobody in this position)`, rule.roleLimits[p.key]))
    : [line('all', 'Everybody', rule.limitAmount ?? undefined)];
}

const valid = (typed) => typed === '' || (Number.isFinite(Number(typed)) && Number(typed) >= 0);

/** The form as the change to send, or null while an amount or the currency is wrong. Empty amounts are left out, never sent as 0. */
export function changeFrom(rule, form) {
  const amounts = Object.entries(form.amounts).map(([key, typed]) => [key, String(typed).trim()]);
  if (!amounts.every(([, typed]) => valid(typed)) || !/^[A-Za-z]{3}$/.test(form.currency.trim())) return null;
  const typedIn = Object.fromEntries(amounts.filter(([, typed]) => typed !== '').map(([key, typed]) => [key, Number(typed)]));
  return {
    ruleKey: rule.key,
    currency: form.currency.trim().toUpperCase(),
    limitAmount: rule.perPosition ? null : typedIn.all ?? null,
    roleLimits: rule.perPosition ? typedIn : {},
    approverRole: form.approverRole === rule.defaultApprover ? null : form.approverRole,
  };
}

const COLUMNS = [{ key: 'name', label: 'Position' }, { key: 'amount', label: 'May approve alone up to' }];

function LimitForm({ rule, positions, approvers, onClose, onAsked }) {
  const fields = rule.perPosition ? positions : [{ key: 'all', name: 'Limit for everybody' }];
  const [form, setForm] = useState(() => ({
    amounts: Object.fromEntries(fields.map((p) => [p.key, String((rule.perPosition ? rule.roleLimits[p.key] : rule.limitAmount) ?? '')])),
    currency: rule.currency,
    approverRole: rule.approverRole || rule.defaultApprover,
  }));
  const [reason, setReason] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const change = changeFrom(rule, form);

  const send = async () => {
    setSaving(true);
    setError('');
    try {
      const record = await askLimitChange(`New limits: ${rule.name}`, change, reason.trim());
      toast.success(`${record.ref} sent to the Managing Director`);
      onAsked();
    } catch (e) {
      setError(v2ErrorMessage(e, 'The new limits were not sent'));
      setSaving(false);
    }
  };

  return (
    <Panel
      title={`Change limits: ${rule.name}`}
      onClose={onClose}
      footer={
        <>
          <Button kind="secondary" onClick={onClose}>Cancel</Button>
          <Button onClick={send} disabled={saving || !change || reason.trim().length < 5}>{saving ? 'Sending…' : 'Send to the Managing Director'}</Button>
        </>
      }
    >
      {fields.map((p) => (
        <Field key={p.key} label={p.name}>
          <TextInput
            type="number"
            min="0"
            step="any"
            placeholder="Empty: always goes higher"
            value={form.amounts[p.key]}
            onChange={(v) => setForm((f) => ({ ...f, amounts: { ...f.amounts, [p.key]: v } }))}
          />
        </Field>
      ))}
      <Field label="Currency" hint="A request in another currency always goes higher">
        <TextInput maxLength={3} value={form.currency} onChange={(currency) => setForm((f) => ({ ...f, currency }))} />
      </Field>
      <Select
        label="Approver above the limits"
        value={form.approverRole}
        onChange={(approverRole) => setForm((f) => ({ ...f, approverRole }))}
        options={approvers.map((a) => ({ value: a.key, label: a.name }))}
      />
      <div className="sm:col-span-2">
        <Field label="Reason (required)"><TextArea value={reason} onChange={setReason} placeholder="e.g. Approval policy 2027" /></Field>
      </div>
      {error ? <p role="alert" className="!text-xs !text-dx-danger sm:col-span-2">{error}</p> : null}
    </Panel>
  );
}

function Rule({ rule, positions, approvers, onChanged }) {
  const [open, setOpen] = useState(null); // 'edit' | 'history'
  const approver = approvers.find((a) => a.key === (rule.approverRole || rule.defaultApprover))?.name;
  return (
    <section className="!space-y-3 rounded-[var(--dx-radius)] border border-dx-border bg-dx-surface !p-4" aria-label={rule.name}>
      <header className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="!text-sm font-semibold">{rule.name}</h3>
          <p className="!text-xs text-dx-muted">
            {approver ? `Above the limits: ${approver}` : 'Above the limits: nobody holds the approver position now'}
          </p>
        </div>
        <div className="flex gap-2">
          <Button kind="secondary" onClick={() => setOpen(open === 'history' ? null : 'history')}>History</Button>
          <Button onClick={() => setOpen('edit')} disabled={Boolean(rule.waiting)}>Change limits</Button>
        </div>
      </header>
      {rule.waiting ? (
        <div role="status" className="rounded-[var(--dx-radius-sm)] border border-dx-warning !p-3 !text-xs">
          <p className="font-semibold">Waiting for the Managing Director: {rule.waiting.ref}, asked by {rule.waiting.askedBy}. The limits below still apply.</p>
          <ul className="!mt-1">
            {rule.waiting.figures.map((f) => <li key={f.key}>{f.label}: {f.value}</li>)}
          </ul>
        </div>
      ) : null}
      {open === 'edit' ? (
        <LimitForm rule={rule} positions={positions} approvers={approvers} onClose={() => setOpen(null)} onAsked={() => { setOpen(null); onChanged(); }} />
      ) : null}
      <DataTable columns={COLUMNS} rows={limitLines(rule, positions)} rowKey={(r) => r.key} report={{ title: `Approval limits: ${rule.name}` }} />
      {open === 'history' ? <HistoryPanel entityType="approval_rule" entityId={rule.key} title={rule.name} /> : null}
    </section>
  );
}

export default function ApprovalLimitsScreen() {
  const [rules, setRules] = useState(null);
  const [error, setError] = useState('');
  const load = useCallback(() => {
    getApprovalRules()
      .then((r) => { setRules(r); setError(''); })
      .catch((e) => setError(v2ErrorMessage(e, 'Could not load the approval limits')));
  }, []);
  useEffect(load, [load]);

  return (
    <section className="!space-y-4 !p-4 text-dx-text">
      <ScreenHeader
        title="Approval Limits"
        subtitle="How much each position may approve alone. The Managing Director confirms every change."
      >
        <Button kind="secondary" onClick={load}>Refresh</Button>
      </ScreenHeader>
      {error ? <p role="alert" className="!text-xs !text-dx-danger">{error}</p> : null}
      {!rules && !error ? <p className="!text-xs text-dx-muted">Loading…</p> : null}
      {(rules?.items || []).map((rule) => (
        <Rule key={rule.key} rule={rule} positions={rules.positions} approvers={rules.approvers} onChanged={load} />
      ))}
    </section>
  );
}
