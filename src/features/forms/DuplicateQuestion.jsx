/**
 * "Is this a different incident?" Shown when the server finds reports on the same
 * vessel within a day of the one being sent.
 *
 * WHY a reason is asked: the Safety Manager sees two similar reports and must be
 * able to tell from the history why both exist. An exact repeat cannot be sent at
 * all, so then there is no question, only the report that already exists.
 */
import React, { useState } from 'react';
import { Button, Field, TextArea } from '../client-admin/parts';
import { utcText } from './formRules';

const STATUS = { submitted: 'Waiting for review', under_review: 'Under review', returned: 'Returned to its author', closed: 'Closed' };

export default function DuplicateQuestion({ found, busy, onSame, onDifferent, onBack }) {
  const [reason, setReason] = useState('');
  return (
    <section role="alertdialog" aria-label="Is this a different incident?" className="!space-y-3 rounded-[var(--dx-radius)] border border-dx-border-strong bg-dx-surface !p-4 !text-xs !text-dx-text">
      <h3 className="!text-sm font-semibold !text-dx-text">{found.repeat ? 'This incident is already reported' : 'Is this a different incident?'}</h3>
      <p className="!text-dx-muted">
        {found.repeat
          ? 'A report with the same vessel, type and time exists, so this one was not sent. Add what you know as a comment on that report.'
          : 'These reports are about the same vessel, within a day of yours. The same incident is registered only once.'}
      </p>
      <ul className="!m-0 list-none !space-y-2 !p-0">
        {found.matches.map((m) => (
          <li key={m.id} className="border-l-2 border-dx-border !pl-3">
            <strong className="font-semibold">{m.reference}</strong> · {[m.type || m.form, utcText(m.occurredAt), `reported by ${m.reportedBy}`, STATUS[m.status]].filter(Boolean).join(' · ')}
            {m.summary ? <p className="!text-dx-muted">{m.summary}</p> : null}
          </li>
        ))}
      </ul>
      {found.repeat ? null : (
        <Field label="If it is different, say why">
          <TextArea value={reason} onChange={setReason} maxLength={1000} />
        </Field>
      )}
      <div className="flex flex-wrap justify-end gap-2">
        <Button kind="secondary" disabled={busy} onClick={onBack}>Back to my report</Button>
        <Button kind="secondary" disabled={busy} onClick={onSame}>{found.repeat ? 'Do not send mine' : 'It is the same, do not send'}</Button>
        {found.repeat ? null : (
          <Button disabled={busy || reason.trim().length < 5} onClick={() => onDifferent({ recordIds: found.matches.map((m) => m.id), reason: reason.trim() })}>
            It is different, send it
          </Button>
        )}
      </div>
    </section>
  );
}
