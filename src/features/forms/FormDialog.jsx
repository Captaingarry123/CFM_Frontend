/**
 * A form in a dialog, opened by a button in any portal (see formDialogs.js).
 *
 * WHY it draws the company's own form: the questions come from the forms hub, so a
 * change the DPA makes there shows here too, and office and ship records stay in one
 * register. The server decides who may fill it in and who reviews it.
 *
 * WHY closing cancels the draft: the server keeps a draft from the first try to send.
 * Without this, every "it is the same incident" would leave a half report behind.
 */
import React, { useEffect, useRef, useState } from 'react';
import { v2ErrorMessage } from '../../services/v2/apiV2Client';
import { listFormTemplates, saveFormRecord, startFormRecord, submitFormRecord, voidFormRecord } from '../../services/v2/formsApi';
import { Button, Panel } from '../client-admin/parts';
import { VesselPicker } from '../management/fields';
import { Select } from '../../ui';
import NewLoginGate from '../shared/NewLoginGate';
import DuplicateQuestion from './DuplicateQuestion';
import FieldInput from './FieldInput';
import { FORM_DIALOGS, FORM_EXTRAS, formSent } from './formDialogs';
import { answersOfLast } from './postedLists';
import { cleanValues, duplicatesIn, groupBySection, missingFields } from './formRules';

function Sent({ record, fleet, onClose }) {
  const next = record.waitingOn;
  return (
    <Panel title="Sent" onClose={onClose} footer={<Button onClick={onClose}>Close</Button>}>
      <div role="status" className="!space-y-1 !text-xs !text-dx-text sm:col-span-2">
        <p>Saved as <strong>{record.reference}</strong>.</p>
        <p>
          {next ? `It is now with the ${next.roleName || next.roleKey}. ` : ''}
          {next && next.roleKey !== 'dpa' && record.reviewChain?.includes('dpa') ? `The DPA can read it now and decides after the ${next.roleName || next.roleKey}. ` : ''}
          {fleet && next ? 'No ship has it yet: it goes out when it is approved. ' : ''}
          Follow it in your Live Inbox.
        </p>
      </div>
    </Panel>
  );
}

function FormToSend({ form, template, choice, onClose }) {
  const [vesselId, setVesselId] = useState('');
  const [values, setValues] = useState({});
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [found, setFound] = useState(null);
  const [sent, setSent] = useState(null);
  const [copied, setCopied] = useState('');
  const [uploading, setUploading] = useState({}); // question key: true while a file is on its way
  const draft = useRef(null); // { id, vesselId } saved on the server and not sent yet
  const whyCancelled = useRef('Closed without sending');
  const extras = FORM_EXTRAS[template.starterKey] || {};

  useEffect(() => () => {
    if (draft.current) voidFormRecord(draft.current.id, whyCancelled.current).catch(() => {}); // it stays a private draft
  }, []);

  const { startsFromLast } = extras;
  useEffect(() => {
    if (!startsFromLast || !vesselId) return undefined;
    let left = false;
    answersOfLast(template.starterKey, vesselId)
      .then((last) => {
        if (left || !last) return;
        setValues((cur) => ({ ...last.answers, ...cur })); // what was typed meanwhile wins
        setCopied(last.reference);
      })
      .catch(() => {}); // an empty form still works
    return () => {
      left = true;
    };
  }, [startsFromLast, template.starterKey, vesselId]);

  if (sent) return <Sent record={sent} fleet={extras.fleet} onClose={onClose} />;
  const fields = template.version.fields;
  const missing = [...(vesselId || extras.vesselLabel ? [] : ['Vessel']), ...missingFields(fields, values)];

  const waiting = Object.values(uploading).some(Boolean);
  const saveDraft = async () => {
    const answers = cleanValues(values);
    if (draft.current && draft.current.vesselId !== vesselId) {
      await voidFormRecord(draft.current.id, 'Started for another vessel');
      draft.current = null;
    }
    if (draft.current) await saveFormRecord(draft.current.id, answers);
    else draft.current = { id: (await startFormRecord({ templateId: template.id, ...(vesselId ? { vesselId } : {}), values: answers })).id, vesselId };
    return draft.current.id;
  };
  const send = async (differentFrom) => {
    setBusy(true);
    setError('');
    try {
      const record = await submitFormRecord(await saveDraft(), undefined, differentFrom);
      draft.current = null;
      setSent(record);
      formSent();
    } catch (e) {
      const duplicates = duplicatesIn(e);
      setFound(duplicates);
      if (!duplicates) setError(v2ErrorMessage(e, 'Could not send it'));
    } finally {
      setBusy(false);
    }
  };
  const same = () => {
    whyCancelled.current = `Same incident as ${found.matches.map((m) => m.reference).join(', ')}`;
    onClose();
  };

  if (found) return <DuplicateQuestion found={found} busy={busy} onBack={() => setFound(null)} onSame={same} onDifferent={send} />;
  return (
    <Panel
      title={form.title}
      onClose={onClose}
      footer={
        <>
          {missing.length ? <span className="self-center !text-xs !text-dx-muted">Still needed: {missing.join(', ')}</span> : null}
          <Button kind="secondary" disabled={busy} onClick={onClose}>Cancel</Button>
          <Button disabled={busy || waiting || missing.length > 0} onClick={() => send()}>{busy ? 'Sending…' : waiting ? 'Uploading…' : 'Send'}</Button>
        </>
      }
    >
      {choice}
      {extras.note ? <p className="!text-xs !text-dx-muted sm:col-span-2">{extras.note}</p> : null}
      <div className="sm:col-span-2"><VesselPicker label={extras.vesselLabel || 'Vessel'} value={vesselId} onChange={setVesselId} /></div>
      {copied ? <p className="!text-xs !text-dx-text sm:col-span-2">Filled in from {copied}. Change what is different now.</p> : null}
      {groupBySection(fields).map(([title, group]) => (
        <React.Fragment key={title || 'main'}>
          {title ? <h4 className="!mt-2 !text-xs font-semibold !text-dx-text sm:col-span-2">{title}</h4> : null}
          {group.map((f) => (
            <FieldInput
              key={f.key}
              field={f}
              value={values[f.key]}
              onChange={(v) => setValues((cur) => ({ ...cur, [f.key]: v }))}
              onBusy={(on) => setUploading((cur) => ({ ...cur, [f.key]: on }))}
            />
          ))}
        </React.Fragment>
      ))}
      {error ? <p role="alert" className="!text-xs !text-dx-danger sm:col-span-2">{error}</p> : null}
    </Panel>
  );
}

/** The forms of this name that this login may fill in: one, or a choice. */
function ChooseForm({ form, onClose }) {
  const [templates, setTemplates] = useState(null);
  const [chosen, setChosen] = useState('');
  const [error, setError] = useState('');
  useEffect(() => {
    let cancelled = false;
    listFormTemplates({ startable: 'true' })
      .then((r) => !cancelled && setTemplates(form.starterKeys.map((key) => (r.items || []).find((t) => t.starterKey === key)).filter(Boolean)))
      .catch((e) => !cancelled && setError(v2ErrorMessage(e, 'Could not load the form')));
    return () => {
      cancelled = true;
    };
  }, [form]);

  if (!templates?.length) {
    const message = error || (templates
      ? `${form.refused || 'Your position does not fill in this form.'} If it should, ask the DPA or QHSE Manager: the form may still have to be added in the forms library.`
      : 'Loading…');
    return (
      <Panel title={form.title} onClose={onClose}>
        <p role={error ? 'alert' : undefined} className="!text-xs !text-dx-muted sm:col-span-2">{message}</p>
      </Panel>
    );
  }
  const template = templates.length === 1 ? templates[0] : templates.find((t) => t.id === chosen);
  const choice = templates.length === 1 ? null : (
    <div className="flex flex-col gap-1 !text-xs sm:col-span-2">
      <span className="font-medium text-dx-muted">Which form</span>
      <Select value={chosen} onChange={setChosen} options={[{ value: '', label: 'Choose' }, ...templates.map((t) => ({ value: t.id, label: t.title }))]} />
    </div>
  );
  if (!template) return <Panel title={form.title} onClose={onClose}>{choice}</Panel>;
  return <FormToSend key={template.id} form={form} template={template} choice={choice} onClose={onClose} />;
}

/** name: a key of FORM_DIALOGS. */
export default function FormDialog({ name, onClose }) {
  const form = FORM_DIALOGS[name];
  return (
    <div role="dialog" aria-modal="true" aria-label={form.title} className={`max-h-[90vh] w-full overflow-y-auto rounded-[var(--dx-radius)] bg-dx-surface ${form.wide ? 'max-w-[1240px]' : 'max-w-[720px]'}`}>
      <NewLoginGate title={form.title} intro="Sign in with your new DexCentral login. It is sent in your name." onCancel={onClose}>
        {() => <ChooseForm form={form} onClose={onClose} />}
      </NewLoginGate>
    </div>
  );
}
