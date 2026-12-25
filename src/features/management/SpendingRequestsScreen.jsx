/**
 * Spending Requests: money a manager may not spend alone, such as a repair, a
 * dry-docking or a cost over budget. Goes to their manager, and above the company's
 * own limit to the approver the company chose. With no limit set, every request
 * goes to the final approver. The client administrator sets the limit.
 */
import React from 'react';
import { Field, TextArea, TextInput } from '../client-admin/parts';
import { SupplierPicker } from '../suppliers/fields';
import RecordsScreen from './RecordsScreen';
import { cell, Choice, openCell, VesselPicker, YES_NO } from './fields';
import { amountText, labelOf, SPENDING_KINDS, spendingBody, spendingProblems, splitQuestion, supplierText, totalText } from './managementRules';

/** Offers the button only to these; the server has the same list (management/workflows.ts). */
const RAISERS = ['tech-director', 'ops-manager', 'fleet-director', 'assist-technical-manager', 'tech-superintendent', 'marine-superintendent',
  'port-captain', 'port-engineer', 'crewing-manager', 'hr-director'];

const TABS = [{ id: 'open', label: 'Waiting for approval' }, { id: 'done', label: 'Approved' }, { id: 'rejected', label: 'Rejected or withdrawn' }];

const COLUMNS = [
  { key: 'ref', label: 'Reference', ...openCell((r) => r.ref) },
  { key: 'title', label: 'For', ...cell((r) => r.title) },
  { key: 'kind', label: 'Kind', ...cell((r) => labelOf(SPENDING_KINDS, r.data.kind)) },
  { key: 'vessel', label: 'Vessel', ...cell((r) => r.vesselName) },
  { key: 'supplier', label: 'Supplier', ...cell((r) => supplierText(r.data)) },
  { key: 'amount', label: 'Amount', align: 'right', ...cell((r) => amountText(r.data)) },
  { key: 'inBudget', label: 'In budget', ...cell((r) => (r.data.inBudget ? 'Yes' : 'No')) },
  { key: 'split', label: 'Possible split', ...cell((r) => (r.data.split ? 'Yes' : '')) },
  { key: 'by', label: 'Requested by', ...cell((r) => r.raisedBy?.name) },
  { key: 'with', label: 'With', ...cell((r) => r.owner?.name || r.owner?.roleName) },
];

/** Similar requests that are only together above a manager's limit. Two real repairs in one month are normal, so it asks. */
function SplitQuestion({ found, reason, onReason }) {
  return (
    <section role="alert" aria-label="Similar requests" className="!space-y-2 rounded-[var(--dx-radius-sm)] border border-dx-warning !p-3 !text-xs sm:col-span-2">
      <p className="font-semibold !text-dx-text">Is this part of a larger purchase?</p>
      <p className="!text-dx-muted">
        Not sent yet. With these requests of the last {found.days} days it comes to {amountText({ currency: found.currency, amount: found.total })}, which
        needs a more senior approver. If it is one purchase, cancel this and ask for the full amount in one request.
      </p>
      <ul className="!m-0 list-none !space-y-1 !p-0">
        {found.similar.map((s) => (
          <li key={s.ref} className="!text-dx-text">
            <strong className="font-semibold">{s.ref}</strong> · {[s.title, s.supplier, s.vesselName, amountText({ currency: found.currency, amount: s.amount }), s.raisedBy, new Date(s.raisedAt).toLocaleDateString()].filter(Boolean).join(' · ')}
          </li>
        ))}
      </ul>
      <Field label="Why it is a separate purchase" hint="The approver sees your answer and these requests"><TextArea rows={2} value={reason} onChange={onReason} /></Field>
    </section>
  );
}

function Form({ values: v, set: setValue }) {
  // Another amount or vessel is another question, so the server is asked again.
  const set = (key) => (value) => { setValue('similar')(undefined); setValue(key)(value); };
  return (
    <>
      <Field label="What is it for"><TextInput value={v.title} onChange={set('title')} maxLength={300} /></Field>
      <VesselPicker label="Vessel (optional)" value={v.vesselId} onChange={set('vesselId')} />
      <Choice label="Kind" options={SPENDING_KINDS} value={v.kind} onChange={set('kind')} />
      <Choice label="In the budget" options={YES_NO} value={v.inBudget} onChange={set('inBudget')} />
      <SupplierPicker value={v.supplier} onChange={set('supplier')} />
      <Field label="Amount"><TextInput type="number" min="0" step="0.01" value={v.amount} onChange={set('amount')} /></Field>
      <Field label="Currency" hint="3 letters, e.g. USD"><TextInput value={v.currency} onChange={set('currency')} maxLength={3} /></Field>
      <Field label="Why it is needed"><TextArea rows={3} value={v.reason} onChange={set('reason')} /></Field>
      <Field label="What happens without it"><TextArea rows={3} value={v.ifNotApproved} onChange={set('ifNotApproved')} /></Field>
      <Field label="Needed by (optional)"><TextInput type="date" value={v.neededBy} onChange={set('neededBy')} /></Field>
      {v.similar ? <SplitQuestion found={v.similar} reason={v.separateReason || ''} onReason={setValue('separateReason')} /> : null}
    </>
  );
}

const figures = (rows) => [
  { label: 'In this list', value: rows.length, detail: `Possible split: ${rows.filter((r) => r.data.split).length}` },
  { label: 'Overdue', value: rows.filter((r) => r.overdue).length, detail: 'Approver is late' },
  { label: 'Not in the budget', value: rows.filter((r) => !r.data.inBudget).length },
  { label: 'Total amount', value: totalText(rows) },
];

export default function SpendingRequestsScreen({ showSignOut }) {
  return (
    <RecordsScreen
      title="Spending Requests"
      subtitle="Money that needs approval first. Your company sets the limits"
      intro="Sign in with your new DexCentral login to ask for approval or follow a request."
      workflow="MAR"
      raisers={RAISERS}
      tabs={TABS}
      columns={COLUMNS}
      newLabel="New spending request"
      start={{ currency: 'USD' }}
      Form={Form}
      problems={spendingProblems}
      body={spendingBody}
      questionIn={splitQuestion}
      figures={figures}
      empty="No spending requests here"
      showSignOut={showSignOut}
    />
  );
}
