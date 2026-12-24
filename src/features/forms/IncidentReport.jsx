/**
 * Report an incident or near miss from the office. Opened by the button of the QHSE
 * Manager, Vetting, PSC and Environment portals.
 *
 * WHY it draws the company's own form: the questions come from the forms hub, so a
 * change the DPA makes there shows here too, and office and ship reports stay in one
 * register. The server sends it to the Safety Manager and then the DPA.
 *
 * WHY closing cancels the draft: the server keeps a draft from the first try to send.
 * Without this, every "it is the same incident" would leave a half report behind.
 */
import React, { useEffect, useRef, useState } from 'react';
import { v2ErrorMessage } from '../../services/v2/apiV2Client';
import { listFormTemplates, saveFormRecord, startFormRecord, submitFormRecord, voidFormRecord } from '../../services/v2/formsApi';
import { Button, Panel } from '../client-admin/parts';
import { VesselPicker } from '../management/fields';
import NewLoginGate from '../shared/NewLoginGate';
import DuplicateQuestion from './DuplicateQuestion';
import FieldInput from './FieldInput';
import { cleanValues, duplicatesIn, groupBySection, missingFields } from './formRules';

const TITLE = 'Report an incident or near miss';
export const INCIDENT_FORM = 'incident-report-office';

function Sent({ record, onClose }) {
  const next = record.waitingOn;
  return (
    <Panel title="Report sent" onClose={onClose} footer={<Button onClick={onClose}>Close</Button>}>
      <div role="status" className="!space-y-1 !text-xs !text-dx-text sm:col-span-2">
        <p>Saved as <strong>{record.reference}</strong>.</p>
        <p>
          {next ? `It is now with the ${next.roleName || next.roleKey}. ` : ''}
          {next?.roleKey === 'safety-manager' && record.reviewChain?.includes('dpa') ? 'The DPA can read it now and closes it after the Safety Manager. ' : ''}
          Follow it in your Live Inbox.
        </p>
      </div>
    </Panel>
  );
}

function IncidentForm({ onClose }) {
  const [template, setTemplate] = useState(undefined); // undefined = loading, null = not available
  const [vesselId, setVesselId] = useState('');
  const [values, setValues] = useState({});
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [found, setFound] = useState(null);
  const [sent, setSent] = useState(null);
  const draft = useRef(null); // { id, vesselId } saved on the server and not sent yet
  const whyCancelled = useRef('Closed without sending');

  useEffect(() => {
    let cancelled = false;
    listFormTemplates({ startable: 'true' })
      .then((r) => !cancelled && setTemplate((r.items || []).find((t) => t.starterKey === INCIDENT_FORM) || null))
      .catch((e) => !cancelled && setError(v2ErrorMessage(e, 'Could not load the form')));
    return () => {
      cancelled = true;
    };
  }, []);
  useEffect(() => () => {
    if (draft.current) voidFormRecord(draft.current.id, whyCancelled.current).catch(() => {}); // it stays a private draft
  }, []);

  if (sent) return <Sent record={sent} onClose={onClose} />;
  if (!template) {
    const message = error || (template === undefined
      ? 'Loading…'
      : 'Your login cannot use this form. Either your position does not report incidents here, or the DPA or QHSE Manager still has to add the form in the forms library.');
    return (
      <Panel title={TITLE} onClose={onClose}>
        <p role={error ? 'alert' : undefined} className="!text-xs !text-dx-muted sm:col-span-2">{message}</p>
      </Panel>
    );
  }

  const fields = template.version.fields;
  const missing = [...(vesselId ? [] : ['Vessel']), ...missingFields(fields, values)];

  const saveDraft = async () => {
    const answers = cleanValues(values);
    if (draft.current && draft.current.vesselId !== vesselId) {
      await voidFormRecord(draft.current.id, 'Started for another vessel');
      draft.current = null;
    }
    if (draft.current) await saveFormRecord(draft.current.id, answers);
    else draft.current = { id: (await startFormRecord({ templateId: template.id, vesselId, values: answers })).id, vesselId };
    return draft.current.id;
  };
  const send = async (differentFrom) => {
    setBusy(true);
    setError('');
    try {
      const record = await submitFormRecord(await saveDraft(), undefined, differentFrom);
      draft.current = null;
      setSent(record);
    } catch (e) {
      const duplicates = duplicatesIn(e);
      setFound(duplicates);
      if (!duplicates) setError(v2ErrorMessage(e, 'Could not send the report'));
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
      title={TITLE}
      onClose={onClose}
      footer={
        <>
          {missing.length ? <span className="self-center !text-xs !text-dx-muted">Still needed: {missing.join(', ')}</span> : null}
          <Button kind="secondary" disabled={busy} onClick={onClose}>Cancel</Button>
          <Button disabled={busy || missing.length > 0} onClick={() => send()}>{busy ? 'Sending…' : 'Send report'}</Button>
        </>
      }
    >
      <div className="sm:col-span-2"><VesselPicker label="Vessel" value={vesselId} onChange={setVesselId} /></div>
      {groupBySection(fields).map(([title, group]) => (
        <React.Fragment key={title || 'main'}>
          {title ? <h4 className="!mt-2 !text-xs font-semibold !text-dx-text sm:col-span-2">{title}</h4> : null}
          {group.map((f) => (
            <FieldInput key={f.key} field={f} value={values[f.key]} onChange={(v) => setValues((cur) => ({ ...cur, [f.key]: v }))} />
          ))}
        </React.Fragment>
      ))}
      {error ? <p role="alert" className="!text-xs !text-dx-danger sm:col-span-2">{error}</p> : null}
    </Panel>
  );
}

export default function IncidentReport({ onClose }) {
  return (
    <div role="dialog" aria-modal="true" aria-label={TITLE} className="max-h-[90vh] w-full max-w-[720px] overflow-y-auto rounded-[var(--dx-radius)] bg-dx-surface">
      <NewLoginGate title={TITLE} intro="Sign in with your new DexCentral login. The report is sent in your name." onCancel={onClose}>
        {() => <IncidentForm onClose={onClose} />}
      </NewLoginGate>
    </div>
  );
}
