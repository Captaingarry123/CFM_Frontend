/**
 * One workflow record opened from the Live Inbox: what it is about, its thread
 * from the first step to now, and what this person can do with it.
 *
 * WHY the buttons come from the server: it knows who may take each step, so a
 * record that waits on somebody else simply has no buttons here. An action opens
 * its questions first and is only sent with Confirm.
 */
import React, { useEffect, useId, useState } from 'react';
import toast from 'react-hot-toast';
import { v2ErrorMessage } from '../../services/v2/apiV2Client';
import { actOnWorkflowRecord, getWorkflowRecord, listPeople } from '../../services/v2/inboxApi';
import FileField from '../files/FileField';
import FileLinks from '../files/FileLinks';
import { Button, Field, TextArea, TextInput } from '../client-admin/parts';
import { ACTION_FIELDS, actionBody, answerRows, canAnswerHere, isReady, words } from './inboxRules';

const fmt = (iso) => (iso ? new Date(iso).toLocaleString() : '—');
const cardClass = 'rounded-[var(--dx-radius)] border border-dx-border bg-dx-surface !p-4';
const optionClass = (chosen) =>
  `rounded-[var(--dx-radius-sm)] border !px-3 !py-1 !text-xs ${chosen ? 'border-dx-brand font-semibold !text-dx-text' : 'border-dx-border-strong !text-dx-muted'}`;

function Answers({ rows }) {
  return (
    <dl className="grid gap-x-4 gap-y-2 !text-xs sm:grid-cols-2">
      {rows.map((r) => (
        <div key={r.key}>
          <dt className="!text-dx-muted">{r.label}</dt>
          <dd className="whitespace-pre-wrap !text-dx-text">{r.text}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Buttons and not a select: some older portals redraw every select on the page. */
function Choice({ label, options, value, onChange }) {
  return (
    <div role="group" aria-label={label} className="flex flex-col gap-1 !text-xs">
      <span className="font-medium !text-dx-muted">{label}</span>
      <span className="flex flex-wrap gap-2">
        {options.map((o) => (
          <button key={o.value} type="button" aria-pressed={value === o.value} className={optionClass(value === o.value)} onClick={() => onChange(o.value)}>
            {o.label}
          </button>
        ))}
      </span>
    </div>
  );
}

function PersonPicker({ label, value, onChange }) {
  const [people, setPeople] = useState([]);
  const [search, setSearch] = useState('');
  const [error, setError] = useState('');
  useEffect(() => {
    let cancelled = false;
    listPeople()
      .then((r) => !cancelled && setPeople(r.items || []))
      .catch((e) => !cancelled && setError(v2ErrorMessage(e, 'Could not load the list of people')));
    return () => {
      cancelled = true;
    };
  }, []);
  const chosen = people.find((p) => p.id === value);
  const q = search.trim().toLowerCase();
  const found = chosen || q.length < 2 ? [] : people.filter((p) => `${p.fullName} ${p.roleName}`.toLowerCase().includes(q)).slice(0, 8);
  return (
    <div className="flex flex-col gap-1">
      <Field label={label} hint={error || 'Type at least 2 letters of a name or role'}>
        <TextInput value={chosen ? `${chosen.fullName}, ${chosen.roleName}` : search} onChange={(v) => { onChange(''); setSearch(v); }} />
      </Field>
      {found.map((p) => (
        <button key={p.id} type="button" className="!py-1 text-left !text-xs !text-dx-brand hover:underline" onClick={() => onChange(p.id)}>
          {p.fullName}, {p.roleName}
        </button>
      ))}
    </div>
  );
}

const INPUT_TYPE = { date: 'date', datetime: 'datetime-local' };

function ActionField({ name, value, onChange }) {
  const def = ACTION_FIELDS[name];
  const label = def.optional ? `${def.label} (optional)` : def.label;
  if (def.type === 'choice') return <Choice label={label} options={def.options} value={value} onChange={onChange} />;
  if (def.type === 'person') return <PersonPicker label={label} value={value} onChange={onChange} />;
  return (
    <Field label={label}>
      {def.type === 'text' ? <TextArea value={value} onChange={onChange} rows={3} /> : <TextInput type={INPUT_TYPE[def.type] || 'text'} value={value} onChange={onChange} />}
    </Field>
  );
}

function ActionForm({ action, busy, onCancel, onConfirm }) {
  const filesId = useId();
  const [values, setValues] = useState({});
  const [note, setNote] = useState('');
  const [evidence, setEvidence] = useState([]);
  const [uploading, setUploading] = useState(false);
  const input = { values, note, evidence };
  return (
    <div className="grid gap-3">
      <h4 className="!text-xs font-semibold !text-dx-text">{action.label}</h4>
      {action.fields.map((f) => (
        <ActionField key={f} name={f} value={values[f] || ''} onChange={(v) => setValues((cur) => ({ ...cur, [f]: v }))} />
      ))}
      <div className="flex flex-col gap-1 !text-xs">
        <label htmlFor={filesId} className="font-medium !text-dx-muted">{action.needsEvidence ? 'Documents' : 'Documents (optional)'}</label>
        <FileField id={filesId} value={evidence} onChange={setEvidence} onBusy={setUploading} />
      </div>
      <Field label={action.needsNote ? 'Note' : 'Note (optional)'} hint={action.needsNote ? 'At least 5 characters' : undefined}>
        <TextArea value={note} onChange={setNote} />
      </Field>
      <div className="flex flex-wrap justify-end gap-2">
        <Button kind="secondary" disabled={busy} onClick={onCancel}>Cancel</Button>
        <Button disabled={busy || uploading || !isReady(action, input)} onClick={() => onConfirm(actionBody(action, input))}>
          Confirm
        </Button>
      </div>
    </div>
  );
}

function Actions({ record, busy, onAct }) {
  const [openId, setOpenId] = useState(null);
  const actions = record.myActions.filter(canAnswerHere);
  const open = actions.find((a) => a.id === openId);
  if (!record.myActions.length) return record.whyNotMine ? <p className="!text-xs !text-dx-muted">{record.whyNotMine}.</p> : null;
  return (
    <div className={`${cardClass} print:hidden`}>
      <h3 className="!mb-2 !text-sm font-semibold !text-dx-text">Your step: {record.stepLabel}</h3>
      {open ? (
        <ActionForm key={open.id} action={open} busy={busy} onCancel={() => setOpenId(null)} onConfirm={onAct} />
      ) : (
        <div className="flex flex-wrap gap-2">
          {actions.map((a, i) => (
            <Button key={a.id} kind={i === 0 ? 'primary' : 'secondary'} onClick={() => setOpenId(a.id)}>{a.label}</Button>
          ))}
        </div>
      )}
      {actions.length < record.myActions.length ? (
        <p className="!mt-2 !text-xs !text-dx-muted">
          {actions.length ? 'The other choices for this step are' : 'This step is'} completed on its own screen, in the portal of that department.
        </p>
      ) : null}
    </div>
  );
}

export default function WorkflowRecordView({ recordId, onClose, onChanged, backLabel = 'Back to inbox' }) {
  const [record, setRecord] = useState(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let cancelled = false;
    getWorkflowRecord(recordId)
      .then((r) => !cancelled && setRecord(r))
      .catch((e) => !cancelled && setError(v2ErrorMessage(e, 'Could not open the record')));
    return () => {
      cancelled = true;
    };
  }, [recordId]);

  const act = async (body) => {
    setBusy(true);
    try {
      setRecord(await actOnWorkflowRecord(recordId, body));
      toast.success('Saved');
      onChanged?.();
    } catch (e) {
      toast.error(v2ErrorMessage(e, 'Could not save this step'));
    } finally {
      setBusy(false);
    }
  };

  if (!record) {
    return (
      <section className="!space-y-3 !p-4 !text-xs !text-dx-muted">
        <p role={error ? 'alert' : undefined}>{error || 'Loading…'}</p>
        <Button kind="secondary" onClick={onClose}>{backLabel}</Button>
      </section>
    );
  }

  const owner = record.owner?.name || record.owner?.roleName;
  const closed = record.status !== 'open';
  const details = answerRows(record.data);

  return (
    <section className="!space-y-3 !p-4 !text-dx-text">
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="!text-xs !text-dx-muted">{record.workflowName}</p>
          <h2 className="!text-base font-semibold !text-dx-text">{record.title}</h2>
          <p className="!text-xs !text-dx-muted">
            {record.ref} · {record.vesselName ? `${record.vesselName} · ` : ''}Raised by {record.raisedBy.name} on {fmt(record.createdAt)}
          </p>
          <p className="!mt-1 !text-xs font-semibold !text-dx-text">
            {closed ? `Closed: ${words(record.outcome || record.status)}` : `${owner ? `With ${owner}: ` : ''}${record.stepLabel}`}
            {!closed && record.dueAt ? `. Due ${fmt(record.dueAt)}${record.overdue ? ', overdue' : ''}` : ''}
          </p>
        </div>
        <div className="flex gap-2 print:hidden">
          <Button kind="secondary" onClick={() => window.print()}>Print / PDF</Button>
          <Button kind="secondary" onClick={onClose}>{backLabel}</Button>
        </div>
      </header>

      {/* The key starts a fresh form when the record moves to its next step. */}
      <Actions key={`${record.step}:${record.history.length}`} record={record} busy={busy} onAct={act} />

      {details.length ? (
        <div className={cardClass}>
          <h3 className="!mb-2 !text-sm font-semibold !text-dx-text">Details</h3>
          <Answers rows={details} />
        </div>
      ) : null}

      <div className={cardClass}>
        <h3 className="!mb-2 !text-sm font-semibold !text-dx-text">History</h3>
        <ol className="!space-y-3 !text-xs">
          {record.history.map((h, i) => (
            <li key={`${h.at}:${i}`} className="border-l-2 border-dx-border !pl-3">
              <p>
                <span className="font-semibold !text-dx-text">{h.action === 'raise' ? 'Raised' : words(h.action)}</span>
                {' · '}{h.by.name} · {fmt(h.at)}
              </p>
              {h.note ? <p className="whitespace-pre-wrap !text-dx-muted">{h.note}</p> : null}
              {/* The first step's answers are the Details above. */}
              {i > 0 && h.values ? <Answers rows={answerRows(h.values)} /> : null}
              {h.evidence?.length ? <div className="!mt-1"><FileLinks files={h.evidence} /></div> : null}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
