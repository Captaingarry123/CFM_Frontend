/**
 * One form record: the form itself, what can be done with it now, and its
 * history thread from opening to closing.
 *
 * WHY it looks like this:
 * - The author fills and saves any time; nothing is sent until Submit.
 * - Only the role the record waits on sees Accept and Return. The server checks
 *   this too; the buttons only save a pointless click.
 * - The history thread is the record's paper trail: every step, who, as which
 *   role, when, and their comment. It prints on A4 with the form (Ctrl+P or Print),
 *   and Forward adds a colleague who can then read the whole thing.
 * - The Master's orders list who signed them as read, and who did not yet.
 * - States are words (Draft, Waiting for Master, Returned, Closed), never colours.
 */
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { v2ErrorMessage } from '../../services/v2/apiV2Client';
import {
  acceptFormRecord, commentOnFormRecord, forwardFormRecord, getFormRecord, returnFormRecord, saveFormRecord,
  searchColleagues, signCircular, submitFormRecord, voidFormRecord,
} from '../../services/v2/formsApi';
import { Button, Field, TextArea, TextInput } from '../client-admin/parts';
import FieldInput from './FieldInput';
import DuplicateQuestion from './DuplicateQuestion';
import { FORM_EXTRAS, openForm } from './formDialogs';
import { cleanValues, duplicatesIn, groupBySection, historyLabel, readText, statusText } from './formRules';

const fmt = (iso) => (iso ? new Date(iso).toLocaleString() : '—');

function ForwardBox({ recordId, onDone }) {
  const [search, setSearch] = useState('');
  const [people, setPeople] = useState([]);
  const [to, setTo] = useState(null);
  const [note, setNote] = useState('');
  useEffect(() => {
    if (search.trim().length < 2) {
      setPeople([]);
      return undefined;
    }
    let cancelled = false;
    const t = setTimeout(() => {
      searchColleagues(search.trim()).then((r) => !cancelled && setPeople(r.items || [])).catch(() => {});
    }, 250);
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, [search]);
  const send = async () => {
    try {
      await forwardFormRecord(recordId, to.id, note);
      toast.success(`Forwarded to ${to.name}`);
      onDone();
    } catch (e) {
      toast.error(v2ErrorMessage(e, 'Could not forward'));
    }
  };
  return (
    <div className="grid gap-2 rounded-[var(--dx-radius-sm)] border border-dx-border !p-3 sm:grid-cols-2 print:hidden">
      <Field label="Forward to" hint="Type at least 2 letters of a name or role">
        <TextInput value={to ? `${to.name}, ${to.roleName}` : search} onChange={(v) => { setTo(null); setSearch(v); }} />
      </Field>
      <Field label="Note">
        <TextInput value={note} onChange={setNote} placeholder="Why you are sending it" />
      </Field>
      {!to && people.length ? (
        <ul className="sm:col-span-2 !text-xs">
          {people.map((p) => (
            <li key={p.id}>
              <button type="button" className="!py-1 text-left !text-dx-brand hover:underline" onClick={() => setTo(p)}>
                {p.name}, {p.roleName}
              </button>
            </li>
          ))}
        </ul>
      ) : null}
      <div className="sm:col-span-2 flex justify-end">
        <Button onClick={send} disabled={!to || note.trim().length < 2}>Forward</Button>
      </div>
    </div>
  );
}

export default function RecordView({ recordId, onClose, onChanged, onRaise }) {
  const [rec, setRec] = useState(null);
  const [values, setValues] = useState({});
  const [comment, setComment] = useState('');
  const [busy, setBusy] = useState(false);
  const [showForward, setShowForward] = useState(false);
  const [uploading, setUploading] = useState({}); // question key: true while a file is on its way
  const [found, setFound] = useState(null); // reports that may be the same incident

  const load = useCallback(() => {
    getFormRecord(recordId)
      .then((r) => {
        setRec(r);
        setValues(r.values || {});
      })
      .catch((e) => toast.error(v2ErrorMessage(e, 'Could not open the form')));
  }, [recordId]);
  useEffect(load, [load]);

  const sections = useMemo(() => groupBySection(rec?.fields || []), [rec]);

  const run = async (fn, okMessage) => {
    setBusy(true);
    try {
      await fn();
      if (okMessage) toast.success(okMessage);
      setComment('');
      setFound(null);
      load();
      onChanged?.();
    } catch (e) {
      const duplicates = duplicatesIn(e);
      setFound(duplicates);
      if (!duplicates) toast.error(v2ErrorMessage(e, 'Could not complete the action'));
    } finally {
      setBusy(false);
    }
  };

  if (!rec) return <p className="!p-4 !text-xs !text-dx-muted">Loading…</p>;
  const editing = rec.canEdit;
  const { next } = FORM_EXTRAS[rec.template.starterKey] || {};
  const waiting = Object.values(uploading).some(Boolean);
  const submit = (differentFrom) => run(async () => {
    await saveFormRecord(rec.id, cleanValues(values));
    await submitFormRecord(rec.id, comment.trim() || undefined, differentFrom);
  }, 'Submitted');
  const cancelAsRepeat = () => run(() => voidFormRecord(rec.id, `Same incident as ${found.matches.map((m) => m.reference).join(', ')}`), 'Cancelled');

  return (
    <section className="!space-y-3 !p-4 !text-dx-text">
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="!text-xs !text-dx-muted">{rec.template.category} · {rec.template.code} · version {rec.templateVersion.number}</p>
          <h2 className="!text-base font-semibold !text-dx-text">{rec.template.title}</h2>
          <p className="!text-xs !text-dx-muted">
            {rec.reference || 'Not yet submitted'} · {rec.vessel ? `${rec.vessel.name} · ` : ''}
            Raised by {rec.createdBy.name} on {fmt(rec.createdAt)}
          </p>
          <p className="!mt-1 !text-xs font-semibold !text-dx-text">{statusText(rec)}</p>
        </div>
        <div className="flex flex-wrap gap-2 print:hidden">
          <Button kind="secondary" onClick={() => window.print()}>Print / PDF</Button>
          {next && !['draft', 'void'].includes(rec.status) ? <Button onClick={() => openForm(next.form)}>{next.label}</Button> : null}
          {!rec.shipCopy && rec.status !== 'draft' && rec.status !== 'void' ? (
            <Button kind="secondary" onClick={() => setShowForward((s) => !s)}>Forward</Button>
          ) : null}
          {onRaise && rec.status !== 'draft' && rec.status !== 'void' ? (
            <Button kind="secondary" onClick={() => onRaise(rec)}>Raise follow-up form</Button>
          ) : null}
          <Button kind="secondary" onClick={onClose}>Back to list</Button>
        </div>
      </header>

      {showForward ? <ForwardBox recordId={rec.id} onDone={() => { setShowForward(false); load(); }} /> : null}

      {sections.map(([title, fields]) => (
        <div key={title || 'main'} className="rounded-[var(--dx-radius)] border border-dx-border bg-dx-surface !p-4">
          {title ? <h3 className="!mb-2 !text-sm font-semibold !text-dx-text">{title}</h3> : null}
          <div className="grid gap-3 sm:grid-cols-2">
            {fields.map((f) => (
              <FieldInput
                key={f.key}
                field={f}
                value={values[f.key]}
                readOnly={!editing}
                onChange={(v) => setValues((cur) => ({ ...cur, [f.key]: v }))}
                onBusy={(on) => setUploading((cur) => ({ ...cur, [f.key]: on }))}
              />
            ))}
          </div>
        </div>
      ))}

      {found ? (
        <DuplicateQuestion found={found} busy={busy} onBack={() => setFound(null)} onSame={cancelAsRepeat} onDifferent={submit} />
      ) : null}
      {rec.receipts?.length ? (
        <div className="rounded-[var(--dx-radius)] border border-dx-border bg-dx-surface !p-4 !text-xs">
          <h3 className="!mb-2 !text-sm font-semibold !text-dx-text">{rec.shipCopy ? 'Signed on board' : readText(rec.receipts)}</h3>
          <ul className="!m-0 list-none !space-y-1 !p-0">
            {rec.receipts.map((r) => (
              <li key={r.vesselId}>{r.vesselName}: {r.acknowledgedAt ? `read, signed by ${r.acknowledgedBy} on ${fmt(r.acknowledgedAt)}` : 'not signed yet'}</li>
            ))}
          </ul>
          {rec.canAcknowledge ? (
            <div className="!mt-3"><Button disabled={busy} onClick={() => run(() => signCircular(rec.id), 'Signed')}>Sign as read on board</Button></div>
          ) : null}
        </div>
      ) : null}
      {rec.signatures?.length ? (
        <div className="rounded-[var(--dx-radius)] border border-dx-border bg-dx-surface !p-4 !text-xs">
          <h3 className="!mb-2 !text-sm font-semibold !text-dx-text">Read by {rec.signatures.filter((s) => s.at).length} of {rec.signatures.length} officers of the watch</h3>
          <ul className="!m-0 list-none !space-y-1 !p-0">
            {rec.signatures.map((s) => (
              <li key={s.userId}>{s.name}, {s.roleName}: {s.at ? `read and signed on ${fmt(s.at)}` : 'not signed yet'}</li>
            ))}
          </ul>
          {rec.canAcknowledge ? (
            <div className="!mt-3"><Button disabled={busy} onClick={() => run(() => signCircular(rec.id), 'Signed')}>I have read these orders</Button></div>
          ) : null}
        </div>
      ) : null}
      {rec.shipCopy ? null : <div className="flex flex-wrap items-end gap-2 print:hidden">
        {editing || rec.canReview || !['draft', 'void'].includes(rec.status) ? (
          <div className="min-w-[280px] flex-1">
            <Field label={rec.canReview ? 'Comment (required to return)' : 'Comment'}>
              <TextArea value={comment} onChange={setComment} />
            </Field>
          </div>
        ) : null}
        {editing ? (
          <>
            <Button kind="secondary" disabled={busy || waiting} onClick={() => run(() => saveFormRecord(rec.id, cleanValues(values)), 'Saved')}>Save</Button>
            <Button
              disabled={busy || waiting}
              onClick={() => submit()}
            >
              Submit
            </Button>
            <Button kind="danger" disabled={busy || comment.trim().length < 5} onClick={() => run(() => voidFormRecord(rec.id, comment.trim()), 'Cancelled')}>
              Cancel form
            </Button>
          </>
        ) : null}
        {rec.canReview ? (
          <>
            <Button disabled={busy} onClick={() => run(() => acceptFormRecord(rec.id, comment.trim() || undefined), 'Accepted')}>
              {rec.waitingOn && rec.waitingOn.step === rec.waitingOn.of ? 'Accept and close' : 'Accept'}
            </Button>
            <Button kind="secondary" disabled={busy || comment.trim().length < 2} onClick={() => run(() => returnFormRecord(rec.id, comment.trim()), 'Returned to the author')}>
              Return to author
            </Button>
          </>
        ) : null}
        {!editing && !['draft', 'void'].includes(rec.status) ? (
          <Button kind="secondary" disabled={busy || comment.trim().length < 2} onClick={() => run(() => commentOnFormRecord(rec.id, comment.trim()), 'Comment added')}>
            Add comment
          </Button>
        ) : null}
      </div>}

      {rec.shipCopy ? null : <div className="rounded-[var(--dx-radius)] border border-dx-border bg-dx-surface !p-4">
        <h3 className="!mb-2 !text-sm font-semibold !text-dx-text">History</h3>
        <ol className="!space-y-2 !text-xs">
          {rec.history.map((h) => (
            <li key={h.id} className="border-l-2 border-dx-border !pl-3">
              <p>
                <span className="font-semibold !text-dx-text">{historyLabel(h)}</span>
                {' · '}{h.by.name}, {h.by.roleName || h.by.roleKey} · {fmt(h.at)}
              </p>
              {h.comment ? <p className="whitespace-pre-wrap !text-dx-muted">{h.comment}</p> : null}
            </li>
          ))}
        </ol>
        {rec.raisedRecords?.length ? (
          <>
            <h4 className="!mt-3 !text-xs font-semibold !text-dx-text">Raised from this form</h4>
            <ul className="!text-xs">
              {rec.raisedRecords.map((r) => (
                <li key={r.id}>{r.reference || 'Draft'} · {r.title} · {r.status.replace('_', ' ')}</li>
              ))}
            </ul>
          </>
        ) : null}
      </div>}
    </section>
  );
}
