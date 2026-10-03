import React, { useEffect, useRef, useState } from 'react';
import toast from 'react-hot-toast';
import { Loader2, Paperclip, Send, X } from 'lucide-react';
import { sendPreviewDemoEmail } from '../../utils/productPreviewAccess';
import './demo-compose-email-modal.css';

const MAX_ATTACHMENTS = 5;
const MAX_FILE_BYTES = 10 * 1024 * 1024;

const defaultSubject = (request) => {
  const company = String(request?.company || '').trim();
  const name = String(request?.fullName || '').trim();
  return `DexCentral product demo — ${company || name || 'follow-up'}`;
};

const defaultNote = (request) => {
  const firstName = String(request?.fullName || '').trim().split(/\s+/)[0] || 'there';
  return [
    `Hi ${firstName},`,
    '',
    'Thank you for requesting a DexCentral product demo.',
    '',
    '',
    'Best regards,',
  ].join('\n');
};

export default function DemoComposeEmailModal({ open, request, onClose, onSent }) {
  const fileInputRef = useRef(null);
  const [subject, setSubject] = useState('');
  const [note, setNote] = useState('');
  const [attachments, setAttachments] = useState([]);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    if (!open || !request) return;
    setSubject(defaultSubject(request));
    setNote(defaultNote(request));
    setAttachments([]);
    setSending(false);
  }, [open, request]);

  if (!open || !request) return null;

  const addFiles = (fileList) => {
    const incoming = Array.from(fileList || []);
    if (!incoming.length) return;

    const next = [...attachments];
    for (const file of incoming) {
      if (next.length >= MAX_ATTACHMENTS) {
        toast.error(`Maximum ${MAX_ATTACHMENTS} attachments allowed.`);
        break;
      }
      if (file.size > MAX_FILE_BYTES) {
        toast.error(`${file.name} is too large (max 10 MB).`);
        continue;
      }
      next.push(file);
    }
    setAttachments(next);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const removeAttachment = (index) => {
    setAttachments((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (sending) return;

    const trimmedSubject = subject.trim();
    const trimmedNote = note.trim();
    if (!trimmedSubject) {
      toast.error('Subject is required.');
      return;
    }
    if (!trimmedNote) {
      toast.error('Write your message before sending.');
      return;
    }

    const formData = new FormData();
    formData.append('subject', trimmedSubject);
    formData.append('note', trimmedNote);
    attachments.forEach((file) => {
      formData.append('attachments', file);
    });

    try {
      setSending(true);
      const data = await sendPreviewDemoEmail(request.id, formData);
      if (data?.request) {
        onSent?.(data.request);
      }
      toast.success(data.message || `Email sent to ${request.workEmail}`);
      onClose?.();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to send email');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="pp-demo-compose" role="dialog" aria-modal="true" aria-labelledby="pp-demo-compose-title">
      <button type="button" className="pp-demo-compose__backdrop" aria-label="Close" onClick={onClose} />
      <form className="pp-demo-compose__panel" onSubmit={handleSubmit}>
        <div className="pp-demo-compose__header">
          <div>
            <p className="pp-demo-compose__kicker">Compose email</p>
            <h2 id="pp-demo-compose-title">Email visitor</h2>
            <p className="pp-demo-compose__sub">{request.fullName} · {request.company}</p>
          </div>
          <button type="button" className="pp-demo-compose__close" aria-label="Close" onClick={onClose}>
            <X aria-hidden="true" />
          </button>
        </div>

        <div className="pp-demo-compose__body">
          <label className="pp-demo-compose__field">
            <span className="pp-demo-compose__label">To</span>
            <input type="email" value={request.workEmail} readOnly className="pp-demo-compose__input readonly" />
          </label>

          <label className="pp-demo-compose__field">
            <span className="pp-demo-compose__label">Subject</span>
            <input
              type="text"
              value={subject}
              onChange={(event) => setSubject(event.target.value)}
              className="pp-demo-compose__input"
              placeholder="Email subject"
              required
              disabled={sending}
            />
          </label>

          <label className="pp-demo-compose__field">
            <span className="pp-demo-compose__label">Message</span>
            <textarea
              value={note}
              onChange={(event) => setNote(event.target.value)}
              className="pp-demo-compose__textarea"
              rows={8}
              placeholder="Write your email to the visitor…"
              required
              disabled={sending}
            />
          </label>

          <div className="pp-demo-compose__field">
            <span className="pp-demo-compose__label">Attachments</span>
            <div className="pp-demo-compose__attach-row">
              <button
                type="button"
                className="pp-demo-compose__attach-btn"
                onClick={() => fileInputRef.current?.click()}
                disabled={sending || attachments.length >= MAX_ATTACHMENTS}
              >
                <Paperclip aria-hidden="true" />
                Add file
              </button>
              <span className="pp-demo-compose__attach-hint">Up to {MAX_ATTACHMENTS} files, 10 MB each</span>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              className="pp-demo-compose__file-input"
              multiple
              onChange={(event) => addFiles(event.target.files)}
              disabled={sending}
            />
            {attachments.length > 0 ? (
              <ul className="pp-demo-compose__file-list">
                {attachments.map((file, index) => (
                  <li key={`${file.name}-${index}`}>
                    <span className="pp-demo-compose__file-name">{file.name}</span>
                    <button
                      type="button"
                      className="pp-demo-compose__file-remove"
                      onClick={() => removeAttachment(index)}
                      disabled={sending}
                      aria-label={`Remove ${file.name}`}
                    >
                      <X aria-hidden="true" />
                    </button>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </div>

        <div className="pp-demo-compose__footer">
          <button type="button" className="pp-demo-compose__btn ghost" onClick={onClose} disabled={sending}>
            Cancel
          </button>
          <button type="submit" className="pp-demo-compose__btn primary" disabled={sending}>
            {sending ? <Loader2 className="pp-demo-compose__spin" aria-hidden="true" /> : <Send aria-hidden="true" />}
            Send email
          </button>
        </div>
      </form>
    </div>
  );
}
