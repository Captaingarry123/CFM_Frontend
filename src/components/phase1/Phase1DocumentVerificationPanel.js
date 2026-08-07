import React, { useCallback, useEffect, useState } from 'react';
import {
  createDocumentVerification,
  fetchDocumentVerifications,
  submitDocumentVerification
} from '../../services/crewingPhase1Api';
import Phase1ApprovalsInbox from './Phase1ApprovalsInbox';

const STATUS_CLASS = {
  draft: 'b-gold',
  pending_approval: 'b-gold',
  verified: 'b-green',
  rejected: 'b-red'
};

/**
 * Coordinator document verification queue + list.
 * Submit sends approval to crewing_coordinator role (APPROVAL_CHAIN).
 */
const Phase1DocumentVerificationPanel = ({
  title = 'Document Verification (Live)',
  showCoordinatorInbox = true,
}) => {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [busyId, setBusyId] = useState('');
  const [form, setForm] = useState({
    title: '',
    category: 'stcw',
    documentNumber: '',
    fileName: '',
    notes: '',
    submitNow: true
  });

  const load = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const res = await fetchDocumentVerifications({ limit: 50 });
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

  const handleCreate = async (event) => {
    event.preventDefault();
    if (!form.title.trim()) {
      setError('Title is required');
      return;
    }
    try {
      setBusyId('create');
      setError('');
      const created = await createDocumentVerification({
        title: form.title.trim(),
        category: form.category,
        documentNumber: form.documentNumber.trim(),
        fileName: form.fileName.trim(),
        notes: form.notes.trim()
      });
      if (form.submitNow && created?.data?._id) {
        await submitDocumentVerification(created.data._id);
      }
      setForm({
        title: '',
        category: 'stcw',
        documentNumber: '',
        fileName: '',
        notes: '',
        submitNow: true
      });
      await load();
    } catch (err) {
      setError(err?.response?.data?.error || err.message || 'Create failed');
    } finally {
      setBusyId('');
    }
  };

  const handleSubmit = async (id) => {
    try {
      setBusyId(id);
      setError('');
      await submitDocumentVerification(id);
      await load();
    } catch (err) {
      setError(err?.response?.data?.error || err.message || 'Submit failed');
    } finally {
      setBusyId('');
    }
  };

  return (
    <div className="phase1-doc-verify">
      {showCoordinatorInbox ? (
        <div style={{ marginBottom: 16 }}>
          <Phase1ApprovalsInbox
            title="Coordinator Approval Inbox"
            subtitle="Document verification requests waiting on crewing_coordinator."
          />
        </div>
      ) : null}

      <div className="card" style={{ marginBottom: 16 }}>
        <div className="ch" style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}>
          <h3 style={{ margin: 0 }}>
            <i className="fa-solid fa-folder-open" style={{ marginRight: 8, color: 'var(--brand)' }} />
            {title}
          </h3>
          <button type="button" className="tbtn" onClick={load} disabled={loading}>
            <i className="fa-solid fa-rotate" /> Refresh
          </button>
        </div>
        {error ? (
          <div style={{ padding: 12, color: 'var(--danger, #e84545)', fontSize: 13 }}>{error}</div>
        ) : null}
        {loading ? (
          <div style={{ padding: 24, opacity: 0.7 }}>Loading…</div>
        ) : rows.length === 0 ? (
          <div style={{ padding: 24, opacity: 0.7 }}>No document verification requests yet.</div>
        ) : (
          <div className="tbl-wrap tw">
            <table className="tbl" style={{ width: '100%' }}>
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Category</th>
                  <th>Doc #</th>
                  <th>File</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row._id}>
                    <td>{row.title}</td>
                    <td>{row.category}</td>
                    <td>{row.documentNumber || '—'}</td>
                    <td>{row.fileName || '—'}</td>
                    <td>
                      <span className={`b ${STATUS_CLASS[row.status] || 'b-blue'}`}>
                        {String(row.status || '').replace(/_/g, ' ')}
                      </span>
                    </td>
                    <td>
                      {row.status === 'draft' || row.status === 'rejected' ? (
                        <button
                          type="button"
                          className="tbtn tbtn-primary"
                          disabled={busyId === row._id}
                          onClick={() => handleSubmit(row._id)}
                        >
                          Submit
                        </button>
                      ) : (
                        <span style={{ opacity: 0.55, fontSize: 12 }}>—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="card">
        <div className="ch">
          <h3 style={{ margin: 0 }}>New Verification Request</h3>
        </div>
        <form onSubmit={handleCreate} style={{ padding: 12 }}>
          <div className="form-row" style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <div className="fi" style={{ flex: 2, minWidth: 180 }}>
              <label>Title</label>
              <input
                value={form.title}
                onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
                placeholder="e.g. STCW BST — Capt. Smith"
                required
              />
            </div>
            <div className="fi" style={{ flex: 1, minWidth: 120 }}>
              <label>Category</label>
              <select
                value={form.category}
                onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
              >
                <option value="passport">Passport</option>
                <option value="seaman_book">Seaman Book</option>
                <option value="stcw">STCW</option>
                <option value="medical">Medical</option>
                <option value="visa">Visa</option>
                <option value="contract">Contract</option>
                <option value="flag_endorsement">Flag Endorsement</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div className="fi" style={{ flex: 1, minWidth: 120 }}>
              <label>Document #</label>
              <input
                value={form.documentNumber}
                onChange={(e) => setForm((p) => ({ ...p, documentNumber: e.target.value }))}
              />
            </div>
            <div className="fi" style={{ flex: 1, minWidth: 140 }}>
              <label>File name</label>
              <input
                value={form.fileName}
                onChange={(e) => setForm((p) => ({ ...p, fileName: e.target.value }))}
                placeholder="scan.pdf"
              />
            </div>
          </div>
          <label style={{ display: 'flex', gap: 8, alignItems: 'center', marginTop: 10, fontSize: 13 }}>
            <input
              type="checkbox"
              checked={form.submitNow}
              onChange={(e) => setForm((p) => ({ ...p, submitNow: e.target.checked }))}
            />
            Submit to Coordinator immediately
          </label>
          <div style={{ marginTop: 12 }}>
            <button type="submit" className="tbtn tbtn-primary" disabled={busyId === 'create'}>
              <i className="fa-solid fa-paper-plane" />{' '}
              {busyId === 'create' ? 'Saving…' : form.submitNow ? 'Create & Submit' : 'Save Draft'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Phase1DocumentVerificationPanel;
