import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import toast from 'react-hot-toast';
import { createAgent, listAgentCompanies, listAgents } from '../../services/agentsApi';
import { mergeAgentRecord, subscribeToAgentUpdates } from '../../services/socket';
import './AgentDirectoryScreen.css';

const EMPTY = {
  name: '',
  type: 'manning',
  country: '',
  city: '',
  contactPerson: '',
  email: '',
  phone: '',
  ranksSupplied: '',
  rating: '',
};

function rowsFrom(res) {
  return res?.data?.data || res?.data?.agents || [];
}

export default function AgentDirectoryScreen({
  title = 'Port Agents',
  agentType = '',
  canWrite = false,
  mode = 'agents',
  tabLabel = 'Agent Directory',
}) {
  const [agents, setAgents] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState(EMPTY);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      if (mode === 'vendors') {
        const res = await listAgentCompanies();
        setCompanies(res.data?.data || []);
        setAgents([]);
        return;
      }
      const params = { page, limit: 20 };
      if (agentType) params.type = agentType;
      if (search.trim()) params.search = search.trim();
      const res = await listAgents(params);
      setAgents(rowsFrom(res));
      setPages(res.data?.pages || 1);
    } catch (err) {
      toast.error(err.response?.data?.error || err.response?.data?.message || 'Failed to load agents');
    } finally {
      setLoading(false);
    }
  }, [agentType, mode, page, search]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  useEffect(() => {
    if (mode === 'vendors') return undefined;
    return subscribeToAgentUpdates((payload) => {
      if (payload?.action === 'reconcile' || !payload?.agent) {
        refresh();
        return;
      }
      setAgents((current) => mergeAgentRecord(current, payload.agent));
    });
  }, [mode, refresh]);

  const visible = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q || mode === 'vendors') return mode === 'vendors' ? companies : agents;
    return agents.filter((row) => {
      const blob = [row.agentId, row.name, row.country, row.city, row.type, row.email].join(' ').toLowerCase();
      return blob.includes(q);
    });
  }, [agents, companies, mode, search]);

  const save = async () => {
    if (!canWrite) {
      toast.error('Role not permitted for this action');
      return;
    }
    if (!form.name.trim()) {
      toast.error('Agent name is required');
      return;
    }
    setSaving(true);
    try {
      const res = await createAgent({
        name: form.name.trim(),
        type: form.type || agentType || 'manning',
        country: form.country,
        city: form.city,
        contactPerson: form.contactPerson,
        email: form.email,
        phone: form.phone,
        ranksSupplied: form.ranksSupplied.split(',').map((r) => r.trim()).filter(Boolean),
        rating: form.rating,
      });
      const saved = res.data?.data || res.data?.agent;
      if (res.data?.duplicate) toast.success('Agent already exists');
      else toast.success('Agent saved');
      setModalOpen(false);
      setForm({ ...EMPTY, type: agentType || 'manning' });
      if (saved?.agentId) setSearch(saved.agentId);
      await refresh();
    } catch (err) {
      toast.error(err.response?.data?.error || err.response?.data?.message || 'Failed to save agent');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="agent-directory">
      <div className="tabs" style={{ marginBottom: 12 }}>
        <button type="button" className="tb active">
          {tabLabel}
        </button>
      </div>
      <div className="card">
        <div className="ch">
          <h3>{title}</h3>
          <div className="ca agent-directory-actions">
            <input
              className="fi agent-directory-search"
              type="search"
              placeholder="Search id, name, country, city, type"
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            />
            {canWrite && mode !== 'vendors' && (
              <button type="button" className="tbtn pri" onClick={() => { setForm({ ...EMPTY, type: agentType || 'manning' }); setModalOpen(true); }}>
                <i className="fa-solid fa-plus" /> Add / New Agent
              </button>
            )}
            <button type="button" className="tbtn" onClick={refresh} disabled={loading}>Refresh</button>
          </div>
        </div>
        <div className="tw" style={{ marginTop: 10 }}>
          {mode === 'vendors' ? (
            <table>
              <thead>
                <tr><th>Company</th><th>Contact</th><th>Email</th><th>Phone</th><th>Active</th></tr>
              </thead>
              <tbody>
                {visible.length === 0 ? (
                  <tr><td colSpan={5}>No company records.</td></tr>
                ) : visible.map((row) => (
                  <tr key={row.companyId}>
                    <td>{row.name}</td>
                    <td>{row.contactPerson}</td>
                    <td>{row.email}</td>
                    <td>{row.phone}</td>
                    <td>{row.active ? 'Active' : 'Inactive'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Agent ID</th><th>Name</th><th>Type</th><th>Country</th><th>City</th>
                  <th>Contact</th><th>Ranks</th><th>Rating</th><th>Active</th><th>Status</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan={10}>Loading…</td></tr>
                ) : visible.length === 0 ? (
                  <tr><td colSpan={10}>No agents yet.</td></tr>
                ) : visible.map((row) => (
                  <tr key={row.agentId || row._id}>
                    <td>{row.agentId}</td>
                    <td>{row.name}</td>
                    <td>{row.type}</td>
                    <td>{row.country || '—'}</td>
                    <td>{row.city || '—'}</td>
                    <td>{[row.contactPerson, row.email, row.phone].filter(Boolean).join(' · ') || '—'}</td>
                    <td>{(row.ranksSupplied || []).join(', ') || '—'}</td>
                    <td>{row.rating || '—'}</td>
                    <td>{row.active ? 'true' : 'false'}</td>
                    <td>{row.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
        {mode !== 'vendors' && pages > 1 && (
          <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
            <button type="button" className="tbtn" disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>Previous</button>
            <span>Page {page} of {pages}</span>
            <button type="button" className="tbtn" disabled={page >= pages} onClick={() => setPage((p) => p + 1)}>Next</button>
          </div>
        )}
      </div>

      {modalOpen && createPortal(
        <div
          className={`agent-form-overlay${document.querySelector('.supt-theme-light, .co-theme-light, .cm-theme-light') ? ' agent-form-light' : ''}`}
          role="dialog"
          aria-modal="true"
          aria-label="Add / New Agent"
          onClick={(e) => { if (e.target === e.currentTarget) setModalOpen(false); }}
        >
          <div className="agent-form-modal" onClick={(e) => e.stopPropagation()}>
            <div className="agent-form-header">
              <h2><i className="fa-solid fa-user-plus" /> Add / New Agent</h2>
              <button type="button" className="agent-form-close" onClick={() => setModalOpen(false)} aria-label="Close">
                <i className="fa-solid fa-xmark" />
              </button>
            </div>
            <div className="agent-form-body">
              <div className="agent-form-field">
                <span className="agent-form-label">Name *</span>
                <input value={form.name} placeholder="Agent name" onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} />
              </div>
              <div className="agent-form-field">
                <span className="agent-form-label">Type</span>
                <select value={form.type} onChange={(e) => setForm((p) => ({ ...p, type: e.target.value }))}>
                  <option value="manning">Manning</option>
                  <option value="port">Port</option>
                  <option value="vendor">Vendor</option>
                </select>
              </div>
              <div className="agent-form-field">
                <span className="agent-form-label">Country</span>
                <input value={form.country} placeholder="Singapore" onChange={(e) => setForm((p) => ({ ...p, country: e.target.value }))} />
              </div>
              <div className="agent-form-field">
                <span className="agent-form-label">City</span>
                <input value={form.city} placeholder="Singapore" onChange={(e) => setForm((p) => ({ ...p, city: e.target.value }))} />
              </div>
              <div className="agent-form-field">
                <span className="agent-form-label">Contact person</span>
                <input value={form.contactPerson} placeholder="Full name" onChange={(e) => setForm((p) => ({ ...p, contactPerson: e.target.value }))} />
              </div>
              <div className="agent-form-field">
                <span className="agent-form-label">Email</span>
                <input type="email" value={form.email} placeholder="name@company.com" onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))} />
              </div>
              <div className="agent-form-field">
                <span className="agent-form-label">Phone</span>
                <input value={form.phone} placeholder="+65 6123 4567" onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))} />
              </div>
              <div className="agent-form-field">
                <span className="agent-form-label">Ranks supplied</span>
                <input value={form.ranksSupplied} placeholder="Master, Chief Officer" onChange={(e) => setForm((p) => ({ ...p, ranksSupplied: e.target.value }))} />
              </div>
              <div className="agent-form-field">
                <span className="agent-form-label">Rating</span>
                <input value={form.rating} placeholder="A" onChange={(e) => setForm((p) => ({ ...p, rating: e.target.value }))} />
              </div>
            </div>
            <div className="agent-form-footer">
              <button type="button" className="tbtn" onClick={() => setModalOpen(false)}>Cancel</button>
              <button type="button" className="tbtn pri" disabled={saving} onClick={save}>{saving ? 'Saving…' : 'Save'}</button>
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}
