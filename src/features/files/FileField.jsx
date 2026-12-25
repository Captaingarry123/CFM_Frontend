/**
 * The upload field for every form.
 *
 * value: [{ id, name }], only files that have arrived. A form must not be sent
 * while one is on its way, or it would be left out without anybody noticing:
 * `onBusy(true / false)` says when to hold the send button.
 * The other props (id, aria-*, data-field) go to the file input.
 */
import React, { useEffect, useRef, useState } from 'react';
import { v2ErrorMessage } from '../../services/v2/apiV2Client';
import { ACCEPT, MAX_FILES, problemWith, RULES_TEXT, uploadFile } from '../../services/v2/filesApi';

let nextKey = 1;

export default function FileField({ value = [], onChange, onBusy, ...input }) {
  const [sending, setSending] = useState([]); // { key, name, percent, stop }
  const [problems, setProblems] = useState([]);
  // Uploads finish later than the render that started them, so they read the newest props here.
  const latest = useRef();
  latest.current = { value, onChange, onBusy };
  const running = useRef(new Map());

  useEffect(() => {
    const uploads = running.current;
    return () => uploads.forEach((stop) => stop());
  }, []);

  const send = async (file) => {
    const key = nextKey++;
    const abort = new AbortController();
    const patch = (change) => setSending((all) => all.map((s) => (s.key === key ? { ...s, ...change } : s)));
    running.current.set(key, () => abort.abort());
    latest.current.onBusy?.(true);
    setSending((all) => [...all, { key, name: file.name, percent: 0 }]);
    try {
      const saved = await uploadFile(file, { signal: abort.signal, onProgress: (percent) => patch({ percent }) });
      if (!abort.signal.aborted) {
        const files = [...latest.current.value, saved];
        latest.current.value = files; // two uploads can finish before the next render
        latest.current.onChange(files);
      }
    } catch (error) {
      if (!abort.signal.aborted) setProblems((all) => [...all, `${file.name}: ${v2ErrorMessage(error, 'could not be uploaded')}`]);
    }
    running.current.delete(key);
    setSending((all) => all.filter((s) => s.key !== key));
    if (!running.current.size) latest.current.onBusy?.(false);
  };

  const choose = (event) => {
    const chosen = [...event.target.files];
    event.target.value = ''; // so that the same file can be chosen again after an error
    const refused = chosen.filter(problemWith);
    const good = chosen.filter((file) => !problemWith(file));
    const room = Math.max(0, MAX_FILES - value.length - running.current.size);
    setProblems([
      ...refused.map((file) => `${file.name}: ${problemWith(file)}`),
      ...good.slice(room).map((file) => `${file.name}: no more than ${MAX_FILES} files`),
    ]);
    good.slice(0, room).forEach(send);
  };

  return (
    <div className="!space-y-1">
      {/* The browser's own "No file chosen" is hidden: the list below says what is attached. */}
      <input
        {...input}
        type="file"
        multiple
        accept={ACCEPT}
        onChange={choose}
        className="w-full rounded-[var(--dx-radius-sm)] border border-dx-border-strong bg-dx-surface !px-3 !py-1.5 !text-[13px] !text-transparent file:!text-[13px] file:text-dx-text"
      />
      <p className="!text-[11px] !text-dx-muted">{RULES_TEXT}</p>
      <ul className="!space-y-1 !text-xs">
        {value.map((file) => (
          <Row key={file.id} name={file.name} state="Uploaded" action="Remove" onAction={() => onChange(value.filter((f) => f.id !== file.id))} />
        ))}
        {sending.map((s) => (
          <Row key={s.key} name={s.name} state={s.percent < 100 ? `Uploading ${s.percent}%` : 'Checking'} action="Stop" onAction={() => running.current.get(s.key)?.()} />
        ))}
      </ul>
      {problems.map((text) => (
        <p key={text} role="alert" className="!text-[11px] !text-dx-danger">{text}</p>
      ))}
    </div>
  );
}

function Row({ name, state, action, onAction }) {
  return (
    <li className="flex items-center gap-2 rounded-[var(--dx-radius-sm)] border border-dx-border !px-2 !py-1">
      <i className="fa-solid fa-paperclip !text-dx-muted" aria-hidden="true" />
      <span className="min-w-0 flex-1 break-all !text-dx-text">{name}</span>
      <span className="shrink-0 !text-dx-muted">{state}</span>
      <button type="button" aria-label={`${action} ${name}`} className="shrink-0 !text-dx-brand hover:underline" onClick={onAction}>
        {action}
      </button>
    </li>
  );
}
