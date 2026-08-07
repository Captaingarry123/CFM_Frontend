import React, { useCallback, useEffect, useState } from 'react';
import { createMessage, fetchMessages, markMessageRead } from '../../services/crewingPhase1Api';

const ROLE_OPTIONS = [
  { value: 'crewing_officer', label: 'Crewing Officer' },
  { value: 'crewing_coordinator', label: 'Coordinator' },
  { value: 'crewing_superintendent', label: 'Superintendent' },
  { value: 'crewing_manager', label: 'Manager' },
  { value: 'fleet_director', label: 'Fleet Director' },
  { value: 'hr_director', label: 'HR Director' },
  { value: 'dpa', label: 'DPA' }
];

const Phase1MessagesPanel = ({
  title = 'Communications (Live)',
  canCompose = true,
}) => {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState('');
  const [form, setForm] = useState({
    subject: '',
    body: '',
    category: 'message',
    toRole: 'crewing_officer',
    priority: 'medium'
  });

  const load = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const res = await fetchMessages({ limit: 50 });
      setRows(res?.data || []);
    } catch (err) {
      setError(err?.response?.data?.error || err.message || 'Failed to load');
      setRows([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!form.subject.trim()) {
      setError('Subject is required');
      return;
    }
    try {
      setBusy('send');
      setError('');
      await createMessage({
        subject: form.subject.trim(),
        body: form.body.trim(),
        category: form.category,
        toRole: form.toRole,
        priority: form.priority
      });
      setForm((p) => ({ ...p, subject: '', body: '' }));
      await load();
    } catch (err) {
      setError(err?.response?.data?.error || err.message || 'Send failed');
    } finally {
      setBusy('');
    }
  };

  const handleRead = async (id) => {
    try {
      setBusy(id);
      await markMessageRead(id);
      await load();
    } catch (err) {
      setError(err?.response?.data?.error || err.message);
    } finally {
      setBusy('');
    }
  };

  return (
    <div className="phase1-messages">
      {canCompose ? (
        <div className="card" style={{ marginBottom: 16 }}>
          <div className="ch">
            <h3 style={{ margin: 0 }}>
              <i className="fa-solid fa-paper-plane" style={{ marginRight: 8, color: 'var(--brand)' }} />
              Compose
            </h3>
          </div>
          <form onSubmit={handleSend} style={{ display: 'grid', gap: 10 }}>
            <label style={{ fontSize: 12 }}>
              Subject
              <input
                value={form.subject}
                onChange={(e) => setForm((p) => ({ ...p, subject: e.target.value }))}
                style={{ display: 'block', width: '100%', marginTop: 4 }}
              />
            </label>
            <label style={{ fontSize: 12 }}>
              Body
              <textarea
                value={form.body}
                onChange={(e) => setForm((p) => ({ ...p, body: e.target.value }))}
                rows={3}
                style={{ display: 'block', width: '100%', marginTop: 4 }}
              />
            </label>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <label style={{ fontSize: 12 }}>
                Category
                <select
                  value={form.category}
                  onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
                  style={{ display: 'block', marginTop: 4 }}
                >
                  <option value="message">Message</option>
                  <option value="notice">Notice</option>
                  <option value="directive">Directive</option>
                </select>
              </label>
              <label style={{ fontSize: 12 }}>
                To role
                <select
                  value={form.toRole}
                  onChange={(e) => setForm((p) => ({ ...p, toRole: e.target.value }))}
                  style={{ display: 'block', marginTop: 4 }}
                >
                  {ROLE_OPTIONS.map((r) => (
                    <option key={r.value} value={r.value}>
                      {r.label}
                    </option>
                  ))}
                </select>
              </label>
              <label style={{ fontSize: 12 }}>
                Priority
                <select
                  value={form.priority}
                  onChange={(e) => setForm((p) => ({ ...p, priority: e.target.value }))}
                  style={{ display: 'block', marginTop: 4 }}
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                  <option value="urgent">Urgent</option>
                </select>
              </label>
            </div>
            <button type="submit" className="tbtn pri" disabled={busy === 'send'}>
              {busy === 'send' ? 'Sending…' : 'Send'}
            </button>
          </form>
        </div>
      ) : null}

      <div className="card">
        <div className="ch" style={{ display: 'flex', justifyContent: 'space-between' }}>
          <h3 style={{ margin: 0 }}>{title}</h3>
          <button type="button" className="tbtn" onClick={load} disabled={loading}>
            Refresh
          </button>
        </div>
        {error ? <div className="info-bar">{error}</div> : null}
        {loading ? (
          <p style={{ fontSize: 13, color: 'var(--text2)' }}>Loading…</p>
        ) : rows.length === 0 ? (
          <p style={{ fontSize: 13, color: 'var(--text2)' }}>No messages.</p>
        ) : (
          <div className="tw">
            <table className="tbl" style={{ width: '100%' }}>
              <thead>
                <tr>
                  <th>When</th>
                  <th>From</th>
                  <th>To</th>
                  <th>Subject</th>
                  <th>Category</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {rows.map((m) => (
                  <tr key={m._id}>
                    <td style={{ fontSize: 11 }}>
                      {m.createdAt ? new Date(m.createdAt).toLocaleString() : '—'}
                    </td>
                    <td style={{ fontSize: 11 }}>
                      {m.fromStaff?.fullName || m.fromRole?.replace(/_/g, ' ') || '—'}
                    </td>
                    <td style={{ fontSize: 11 }}>{m.toRole?.replace(/_/g, ' ') || '—'}</td>
                    <td>
                      <strong>{m.subject}</strong>
                      {m.body ? (
                        <div style={{ fontSize: 11, color: 'var(--text2)' }}>
                          {String(m.body).slice(0, 80)}
                          {String(m.body).length > 80 ? '…' : ''}
                        </div>
                      ) : null}
                    </td>
                    <td>
                      <span className="b b-teal">{m.category}</span>
                    </td>
                    <td>
                      <button
                        type="button"
                        className="tbtn"
                        disabled={busy === m._id}
                        onClick={() => handleRead(m._id)}
                      >
                        Mark read
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Phase1MessagesPanel;
