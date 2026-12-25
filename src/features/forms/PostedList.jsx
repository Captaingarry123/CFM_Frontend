/**
 * The muster list, watch schedule, Master's orders or chart corrections in force, the menu, work
 * plans, or the newest readings and tests: what would hang on the wall, without opening a record.
 */
import React, { useEffect, useState } from 'react';
import { v2ErrorMessage } from '../../services/v2/apiV2Client';
import { getFormRecord } from '../../services/v2/formsApi';
import { Button } from '../client-admin/parts';
import FieldInput from './FieldInput';
import { FORM_EXTRAS, onFormSent } from './formDialogs';
import { loadInForce } from './postedLists';

/** onOpen: shows the whole record, with its history and Print. optional: shows nothing while there is no list. */
export default function PostedList({ starterKeys, onOpen, optional = false }) {
  const [lists, setLists] = useState(null);
  const [error, setError] = useState('');
  const [sent, setSent] = useState(0);
  const keys = starterKeys.join(',');

  useEffect(() => onFormSent(() => setSent((n) => n + 1)), []);
  useEffect(() => {
    let left = false;
    loadInForce(keys)
      .then((found) => Promise.all(found.map((r) => getFormRecord(r.id))))
      .then((records) => !left && (setLists(records), setError('')))
      .catch((e) => !left && (setLists(null), setError(v2ErrorMessage(e, 'Could not load the list in force'))));
    return () => {
      left = true;
    };
  }, [keys, sent]);

  if (error) return <p role="alert" className="!text-xs">{error}</p>;
  if (!lists) return <p className="!text-xs !text-dx-muted">Loading…</p>;
  if (!lists.length && optional) return null;
  if (!lists.length) return <p className="rounded-[var(--dx-radius)] border border-dx-border !p-4 !text-xs !text-dx-text">Nothing is here for this ship yet. The newest one shows when it was sent, and accepted where a review is needed.</p>;
  return lists.map((rec) => (
    <article key={rec.id} aria-label={rec.template.title} className="!space-y-3 rounded-[var(--dx-radius)] border border-dx-border !p-4">
      <header className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h3 className="!text-sm font-semibold !text-dx-text">{rec.template.title}, {FORM_EXTRAS[rec.template.starterKey]?.since || 'in force from'} {rec.values.validFrom}</h3>
          <p className="!text-xs !text-dx-muted">{rec.vessel?.name} · {rec.reference} · {rec.reviewChain?.length === 0 ? 'sent' : 'accepted'} on {new Date(rec.closedAt).toLocaleDateString()}</p>
        </div>
        <Button kind="secondary" onClick={() => onOpen(rec.id)}>Open or print</Button>
      </header>
      {rec.fields.filter((f) => f.key !== 'validFrom' && f.type !== 'checklist' && rec.values[f.key] !== undefined).map((f) => (
        <FieldInput key={f.key} field={f} value={rec.values[f.key]} readOnly />
      ))}
    </article>
  ));
}
