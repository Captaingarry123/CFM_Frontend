import React, { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { createAgent, listAgents } from '../../services/agentsApi';

const EMPTY_MANNING = {
  name: '',
  country: '',
  licenseNumber: '',
  licenseExpiry: '',
  contactPerson: '',
  phone: '',
  email: '',
  website: '',
  services: '',
  feeStructure: '',
  contractValue: '',
  contractStart: '',
  contractEnd: '',
  exclusivity: '',
  portalAccess: '',
  kpiTargets: '',
  notes: '',
};

const EMPTY_PORT = {
  name: '',
  port: '',
  country: '',
  fee: '',
  phone: '',
  email: '',
  contractRef: '',
  contractEnd: '',
  services: '',
};

function formatDateShort(value) {
  if (!value) return '—';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return String(value);
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: '2-digit' });
}

function statusBadge(status) {
  const s = String(status || '').toLowerCase();
  if (s === 'active') return 'b b-green';
  if (s === 'renewing') return 'b b-gold';
  if (s === 'pending') return 'b b-blue';
  if (s === 'inactive') return 'b b-red';
  return 'b b-blue';
}

/**
 * STEP 7 — Manning / Port Agents
 * Shared GET /api/agents list for Crew Superintendent (write) and Crewing Officer (VIEW ONLY).
 */
export default function SuperintendentAgentsScreen({
  agentType = 'port',
  readOnly = false,
  roleLabel = 'Crewing Superintendent',
  screenId,
}) {
  const isManning = agentType === 'manning';
  const [tab, setTab] = useState('all');
  const [agents, setAgents] = useState([]);
  const [activeAgents, setActiveAgents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [manningForm, setManningForm] = useState(EMPTY_MANNING);
  const [portForm, setPortForm] = useState(EMPTY_PORT);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const type = isManning ? 'manning' : 'port';
      const [allRes, activeRes] = await Promise.all([
        listAgents({ type, limit: 100 }),
        listAgents({ type, status: 'active', limit: 100 }),
      ]);
      setAgents(allRes.data?.agents || []);
      setActiveAgents(activeRes.data?.agents || []);
    } catch (err) {
      console.error('[Supt agents] load failed', err);
      toast.error(err.response?.data?.message || 'Failed to load agents');
    } finally {
      setLoading(false);
    }
  }, [isManning]);

  useEffect(() => {
    setTab('all');
    refresh();
  }, [refresh]);

  const openNewRequest = () => {
    if (readOnly) {
      toast.error('Not Authorized');
      return;
    }
    if (isManning) setManningForm(EMPTY_MANNING);
    else setPortForm(EMPTY_PORT);
    setModalOpen(true);
  };

  const handleSave = async () => {
    if (readOnly) {
      toast.error('Not Authorized');
      return;
    }
    if (isManning) {
      if (!String(manningForm.name || '').trim()) {
        toast.error('Agency name is required');
        return;
      }
    } else if (!String(portForm.name || '').trim()) {
      toast.error('Agent / company name is required');
      return;
    }

    setSaving(true);
    try {
      if (isManning) {
        await createAgent({
          type: 'manning',
          name: manningForm.name.trim(),
          company: manningForm.name.trim(),
          country: manningForm.country,
          licenseNumber: manningForm.licenseNumber,
          licenseExpiry: manningForm.licenseExpiry || undefined,
          contactPerson: manningForm.contactPerson,
          phone: manningForm.phone,
          email: manningForm.email,
          website: manningForm.website,
          services: manningForm.services,
          feeStructure: manningForm.feeStructure,
          contractValue: manningForm.contractValue,
          contractStart: manningForm.contractStart || undefined,
          contractEnd: manningForm.contractEnd || undefined,
          exclusivity: manningForm.exclusivity,
          portalAccess: manningForm.portalAccess,
          kpiTargets: manningForm.kpiTargets,
          notes: manningForm.notes,
          status: 'active',
        });
        toast.success('Manning agency saved');
      } else {
        await createAgent({
          type: 'port',
          name: portForm.name.trim(),
          company: portForm.name.trim(),
          port: portForm.port,
          country: portForm.country,
          fee: portForm.fee,
          phone: portForm.phone,
          email: portForm.email,
          contractRef: portForm.contractRef,
          contractEnd: portForm.contractEnd || undefined,
          services: portForm.services,
          status: 'active',
        });
        toast.success('Port agent saved');
      }
      setModalOpen(false);
      await refresh();
    } catch (err) {
      console.error('[Supt agents] save failed', err);
      toast.error(err.response?.data?.message || 'Failed to save agent');
    } finally {
      setSaving(false);
    }
  };

  const list = tab === 'assignments' ? activeAgents : agents;

  return (
    <div id={screenId || (isManning ? 's-manningagent' : 's-portagent')}>
      <div className="info-bar">
        <i className={`fa-solid ${isManning ? 'fa-building' : 'fa-anchor'}`} />{' '}
        {readOnly ? (
          <>
            <strong>VIEW ONLY</strong> — {roleLabel} sees the same shared Agent Directory as Crew Manager
            (GET <code>/api/agents</code>). Write actions return 403 / Not Authorized.
          </>
        ) : (
          <>
            <strong>{roleLabel}</strong> — same shared Agent data as Crew Manager
            (GET/POST <code>/api/agents</code>). Create/update is immediately visible across portals.
          </>
        )}
      </div>

      <div className="tabs" style={{ marginBottom: 12 }}>
        <button
          type="button"
          className={`tb ${tab === 'all' ? 'active' : ''}`}
          onClick={() => setTab('all')}
        >
          {isManning ? 'All Manning Agents' : 'All Port Agents'}
        </button>
        <button
          type="button"
          className={`tb ${tab === 'directory' ? 'active' : ''}`}
          onClick={() => setTab('directory')}
        >
          Agent Directory
        </button>
        {!readOnly && (
          <button
            type="button"
            className={`tb ${tab === 'assignments' ? 'active' : ''}`}
            onClick={() => setTab('assignments')}
          >
            Active Assignments
          </button>
        )}
      </div>

      <div className="card">
        <div className="ch">
          <h3>
            {tab === 'assignments'
              ? 'Active Assignments'
              : tab === 'all'
                ? (isManning ? 'All Manning Agents' : 'All Port Agents')
                : isManning
                  ? 'Manning Agency Register'
                  : 'Port Agent Directory'}
            {readOnly && (
              <span className="b b-gold" style={{ marginLeft: 8 }}>VIEW ONLY</span>
            )}
          </h3>
          <div className="ca">
            {!readOnly && (
              <button type="button" className="tbtn pri" onClick={openNewRequest}>
                <i className="fa-solid fa-plus" /> New Request
              </button>
            )}
            <button type="button" className="tbtn" onClick={refresh} disabled={loading}>
              <i className="fa-solid fa-rotate" /> Refresh
            </button>
          </div>
        </div>

        <div className="tw" style={{ marginTop: 10 }}>
          <table>
            <thead>
              {isManning ? (
                <tr>
                  <th>Agency</th>
                  <th>Country</th>
                  <th>License</th>
                  <th>Contact</th>
                  <th>Contract End</th>
                  <th>Portal Access</th>
                  <th>Status</th>
                </tr>
              ) : tab === 'assignments' ? (
                <tr>
                  <th>Port Agent</th>
                  <th>Port</th>
                  <th>Vessel</th>
                  <th>CC ID</th>
                  <th>Date</th>
                  <th>Crew Count</th>
                  <th>Stage</th>
                  <th>Status</th>
                </tr>
              ) : (
                <tr>
                  <th>Agent</th>
                  <th>Port</th>
                  <th>Country</th>
                  <th>Contact</th>
                  <th>Avg Cost</th>
                  <th>Rating</th>
                  <th>Status</th>
                </tr>
              )}
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={8} style={{ textAlign: 'center', padding: 16, color: 'var(--text2)' }}>
                    Loading…
                  </td>
                </tr>
              ) : list.length === 0 ? (
                <tr>
                  <td colSpan={8} style={{ textAlign: 'center', padding: 16, color: 'var(--text2)' }}>
                    {readOnly
                      ? 'No agents yet. Agents created by Crew Manager appear here immediately.'
                      : 'No agents yet. Click New Request to create one (or create from Crew Manager — same data).'}
                  </td>
                </tr>
              ) : isManning ? (
                list.map((a) => (
                  <tr key={a._id || a.id}>
                    <td><strong>{a.name || a.company || '—'}</strong></td>
                    <td>{a.country || '—'}</td>
                    <td>{a.licenseNumber || '—'}</td>
                    <td>{a.phone || a.email || a.contactPerson || '—'}</td>
                    <td>{formatDateShort(a.contractEnd)}</td>
                    <td>{a.portalAccess || '—'}</td>
                    <td><span className={statusBadge(a.status)}>{a.status || 'pending'}</span></td>
                  </tr>
                ))
              ) : tab === 'assignments' ? (
                list.map((a) => (
                  <tr key={a._id || a.id}>
                    <td><strong>{a.name || a.company || '—'}</strong></td>
                    <td>{a.port || '—'}</td>
                    <td>{a.vessel || '—'}</td>
                    <td>{a.ccId || '—'}</td>
                    <td>{formatDateShort(a.assignmentDate)}</td>
                    <td>{a.crewCount ?? '—'}</td>
                    <td>{a.stage || '—'}</td>
                    <td><span className={statusBadge(a.status)}>{a.status || 'active'}</span></td>
                  </tr>
                ))
              ) : (
                list.map((a) => (
                  <tr key={a._id || a.id}>
                    <td><strong>{a.name || a.company || '—'}</strong></td>
                    <td>{a.port || '—'}</td>
                    <td>{a.country || '—'}</td>
                    <td>{a.phone || a.email || '—'}</td>
                    <td>{a.fee || '—'}</td>
                    <td>{a.rating || '—'}</td>
                    <td><span className={statusBadge(a.status)}>{a.status || 'pending'}</span></td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {modalOpen && !readOnly && (
        <div className="modal-overlay open">
          <div className="modal">
            <div className="mh">
              <h2>
                <i className={`fa-solid ${isManning ? 'fa-building' : 'fa-anchor'}`} />{' '}
                {isManning ? 'Manning Agency — New Request' : 'Port Agent — New Request'}
              </h2>
              <button type="button" className="mx" onClick={() => setModalOpen(false)}>
                <i className="fa-solid fa-xmark" />
              </button>
            </div>
            <div className="mb">
              {isManning ? (
                <>
                  <div className="form-row">
                    <div className="fg">
                      <label className="fl">AGENCY NAME</label>
                      <input
                        type="text"
                        className="fi"
                        placeholder="Manning agency name"
                        value={manningForm.name}
                        onChange={(e) => setManningForm((p) => ({ ...p, name: e.target.value }))}
                      />
                    </div>
                    <div className="fg">
                      <label className="fl">COUNTRY</label>
                      <input
                        type="text"
                        className="fi"
                        placeholder="Country"
                        value={manningForm.country}
                        onChange={(e) => setManningForm((p) => ({ ...p, country: e.target.value }))}
                      />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fg">
                      <label className="fl">LICENSE NUMBER</label>
                      <input
                        type="text"
                        className="fi"
                        value={manningForm.licenseNumber}
                        onChange={(e) => setManningForm((p) => ({ ...p, licenseNumber: e.target.value }))}
                      />
                    </div>
                    <div className="fg">
                      <label className="fl">PHONE</label>
                      <input
                        type="text"
                        className="fi"
                        value={manningForm.phone}
                        onChange={(e) => setManningForm((p) => ({ ...p, phone: e.target.value }))}
                      />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fg">
                      <label className="fl">EMAIL</label>
                      <input
                        type="email"
                        className="fi"
                        value={manningForm.email}
                        onChange={(e) => setManningForm((p) => ({ ...p, email: e.target.value }))}
                      />
                    </div>
                    <div className="fg">
                      <label className="fl">CONTRACT END</label>
                      <input
                        type="date"
                        className="fi"
                        value={manningForm.contractEnd}
                        onChange={(e) => setManningForm((p) => ({ ...p, contractEnd: e.target.value }))}
                      />
                    </div>
                  </div>
                  <div className="fg">
                    <label className="fl">CM NOTES</label>
                    <textarea
                      className="fi"
                      rows="2"
                      value={manningForm.notes}
                      onChange={(e) => setManningForm((p) => ({ ...p, notes: e.target.value }))}
                    />
                  </div>
                </>
              ) : (
                <>
                  <div className="form-row">
                    <div className="fg">
                      <label className="fl">Agent / Company</label>
                      <input
                        type="text"
                        className="fi"
                        placeholder="Legal name"
                        value={portForm.name}
                        onChange={(e) => setPortForm((p) => ({ ...p, name: e.target.value }))}
                      />
                    </div>
                    <div className="fg">
                      <label className="fl">Port</label>
                      <input
                        type="text"
                        className="fi"
                        placeholder="Port name"
                        value={portForm.port}
                        onChange={(e) => setPortForm((p) => ({ ...p, port: e.target.value }))}
                      />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fg">
                      <label className="fl">Country</label>
                      <input
                        type="text"
                        className="fi"
                        value={portForm.country}
                        onChange={(e) => setPortForm((p) => ({ ...p, country: e.target.value }))}
                      />
                    </div>
                    <div className="fg">
                      <label className="fl">Standard Fee (per CC)</label>
                      <input
                        type="text"
                        className="fi"
                        placeholder="e.g. $850"
                        value={portForm.fee}
                        onChange={(e) => setPortForm((p) => ({ ...p, fee: e.target.value }))}
                      />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fg">
                      <label className="fl">Phone</label>
                      <input
                        type="text"
                        className="fi"
                        value={portForm.phone}
                        onChange={(e) => setPortForm((p) => ({ ...p, phone: e.target.value }))}
                      />
                    </div>
                    <div className="fg">
                      <label className="fl">Email</label>
                      <input
                        type="email"
                        className="fi"
                        value={portForm.email}
                        onChange={(e) => setPortForm((p) => ({ ...p, email: e.target.value }))}
                      />
                    </div>
                  </div>
                  <div className="fg">
                    <label className="fl">Services / Terms</label>
                    <textarea
                      className="fi"
                      rows="2"
                      value={portForm.services}
                      onChange={(e) => setPortForm((p) => ({ ...p, services: e.target.value }))}
                    />
                  </div>
                </>
              )}
            </div>
            <div className="mf">
              <button type="button" className="tbtn" onClick={() => setModalOpen(false)} disabled={saving}>
                Cancel
              </button>
              <button type="button" className="tbtn pri" onClick={handleSave} disabled={saving}>
                <i className="fa-solid fa-save" /> {saving ? 'Saving…' : 'Save'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
