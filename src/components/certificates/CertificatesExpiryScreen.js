/**
 * STEP 23 — Shared Certificates & Expiry screen
 *
 * Used by: Officer / Coordinator / Senior Officer (write),
 * DPA, Master, Crew Manager, Fleet Director, HR Director (read)
 *
 * Dashboard                       → GET /api/certificates
 * Critical                        → GET /api/certificates?severity=critical
 * Expiring 30d / Expiring 90d     → GET /api/certificates?expiringDays=90
 * Renewal Progress                → POST /api/certificates
 */
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import {
  loadCertificateDashboard,
  loadCriticalCertificates,
  loadExpiringCertificates,
  createCertificateRecord,
  formatDate,
  statusTone,
  statusLabel,
  certNameOf,
  CERTIFICATE_CATEGORIES,
} from '../../services/certificatesWiring';

const PRESET_SECTIONS = {
  full: [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'critical', label: 'Critical' },
    { id: '30d', label: 'Expiring 30d' },
    { id: '90d', label: 'Expiring 90d' },
    { id: 'progress', label: 'Renewal Progress' },
  ],
  writer: [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'critical', label: 'Critical' },
    { id: '30d', label: 'Expiring 30d' },
    { id: '90d', label: 'Expiring 90d' },
    { id: 'progress', label: 'Renewal Progress' },
  ],
  reader: [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'critical', label: 'Critical' },
    { id: '30d', label: 'Expiring 30d' },
    { id: '90d', label: 'Expiring 90d' },
    { id: 'progress', label: 'Renewal Progress' },
  ],
};

const emptyRenewal = {
  ownerType: 'crew',
  crewMemberId: '',
  vesselId: '',
  crewMember: '',
  rank: '',
  vesselName: '',
  category: 'stcw',
  certificateName: '',
  certificateNumber: '',
  issuingAuthority: '',
  issueDate: '',
  expiryDate: '',
  notes: '',
};

const inputStyle = () => ({
  width: '100%',
  minWidth: 180,
  padding: '8px 10px',
  borderRadius: 6,
  border: '1px solid var(--border, #cbd5e1)',
  background: 'var(--surface, #fff)',
  color: 'inherit',
});

function Stat({ name, value, color }) {
  return (
    <div className="sc" style={{ minWidth: 140, flex: '1 1 140px' }}>
      <div className="sl">{name}</div>
      <div className="sv" style={color ? { color } : undefined}>{value}</div>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <label style={{ display: 'flex', flexDirection: 'column', gap: 6, minWidth: 180, flex: '1 1 220px' }}>
      <span style={{ fontSize: 12, fontWeight: 600 }}>{label}</span>
      {children}
    </label>
  );
}

function Badge({ tone, children }) {
  const cls = tone === 'gn' ? 'b b-green' : tone === 'yl' ? 'b b-gold' : tone === 'rd' ? 'b b-red' : 'b b-blue';
  return <span className={cls}>{children}</span>;
}

function Btn({ tone, icon, disabled, onClick, children }) {
  const cls = tone === 'p' ? 'tbtn pri' : 'tbtn';
  return (
    <button type="button" className={cls} disabled={disabled} onClick={onClick}>
      {icon ? <i className={`fa-solid ${icon}`} /> : null} {children}
    </button>
  );
}

function Table({ columns, rows, empty }) {
  return (
    <div className="tw" style={{ overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', color: 'var(--text, inherit)' }}>
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col} style={{ color: 'var(--text2, inherit)', background: 'transparent' }}>{col}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {!rows.length ? (
            <tr>
              <td colSpan={columns.length} style={{ textAlign: 'center', padding: 16, color: 'var(--text2, inherit)' }}>
                {empty}
              </td>
            </tr>
          ) : rows.map((row) => (
            <tr key={row.key}>{row.cells.map((cell, i) => <td key={i} style={{ color: 'var(--text, inherit)' }}>{cell}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function certRows(items) {
  return (items || []).map((row) => ({
    key: row.id || row._id,
    cells: [
      row.crewMember || (row.vesselId ? row.vesselName || 'Vessel' : '—'),
      row.rank || '—',
      row.vesselName || row.vessel || '—',
      certNameOf(row),
      formatDate(row.expiryDate),
      row.daysLeft == null ? '—' : row.daysLeft < 0 ? 'EXPIRED' : `${row.daysLeft} days`,
      <Badge key="st" tone={statusTone(row.status)}>{statusLabel(row.status)}</Badge>,
    ],
  }));
}

export default function CertificatesExpiryScreen({
  canWrite = false,
  preset = 'full',
  embedded = false,
  title = 'Certificates',
  subtitle = 'Shared GET/POST /api/certificates — same Certificate records across Officer, Coordinator, Senior Officer, DPA, Crew Manager, Fleet Director, and HR Director',
}) {
  const sections = PRESET_SECTIONS[preset] || PRESET_SECTIONS.full;
  const [section, setSection] = useState(sections[0]?.id || 'dashboard');
  const [payload, setPayload] = useState(null);
  const [criticalRows, setCriticalRows] = useState([]);
  const [expiringRows, setExpiringRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [renewalForm, setRenewalForm] = useState(emptyRenewal);

  const refresh = useCallback(async (tab = section) => {
    setLoading(true);
    try {
      const [dash, critical, expiring] = await Promise.all([
        loadCertificateDashboard(),
        loadCriticalCertificates(),
        loadExpiringCertificates(90),
      ]);
      setPayload(dash);
      setCriticalRows(critical);
      setExpiringRows(expiring);
      if (tab === 'critical' || tab === '30d' || tab === '90d') {
        /* query already issued with the documented endpoints */
      }
    } catch (err) {
      console.error('[Certificates] load failed', err);
      toast.error(err?.response?.data?.error || err?.response?.data?.message || 'Failed to load certificates');
    } finally {
      setLoading(false);
    }
  }, [section]);

  useEffect(() => {
    refresh(section);
  }, [refresh, section]);

  const stats = payload?.stats || {};
  const dashboard = payload?.dashboard || payload?.certificates || [];

  const rows30 = useMemo(
    () => expiringRows.filter((c) => c.daysLeft != null && c.daysLeft >= 0 && c.daysLeft <= 30),
    [expiringRows]
  );

  const handleSave = async () => {
    if (!canWrite) {
      toast.error('Read-only role cannot write certificates');
      return;
    }
    const name = String(renewalForm.certificateName || '').trim();
    if (name.length < 2 || name.length > 120) {
      toast.error('Certificate name must be 2–120 characters');
      return;
    }
    const ownerType = renewalForm.ownerType;
    const crewMemberId = String(renewalForm.crewMemberId || '').trim();
    const vesselId = String(renewalForm.vesselId || '').trim();
    if (ownerType === 'crew' && !crewMemberId) {
      toast.error('Crew member ID is required for a crew certificate');
      return;
    }
    if (ownerType === 'vessel' && !vesselId) {
      toast.error('Vessel ID is required for a vessel certificate');
      return;
    }
    setSaving(true);
    try {
      const payloadBody = {
        category: renewalForm.category,
        certificateName: name,
        certificateNumber: renewalForm.certificateNumber,
        issuingAuthority: renewalForm.issuingAuthority,
        issueDate: renewalForm.issueDate,
        expiryDate: renewalForm.expiryDate,
        crewMember: renewalForm.crewMember,
        rank: renewalForm.rank,
        vesselName: renewalForm.vesselName,
        notes: renewalForm.notes,
        sourceChannel: 'renewal',
      };
      if (ownerType === 'crew') payloadBody.crewMemberId = crewMemberId;
      else payloadBody.vesselId = vesselId;
      const saved = await createCertificateRecord(payloadBody);
      toast.success(saved?.message || 'Certificate updated/created');
      setRenewalForm(emptyRenewal);
      await refresh('progress');
    } catch (err) {
      toast.error(err?.response?.data?.error || err?.response?.data?.message || 'Failed to save certificate');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className={embedded ? '' : 'card'} style={embedded ? undefined : { padding: 16 }}>
      {!embedded && (
        <div className="sh" style={{ marginBottom: 12 }}>
          <div>
            <h2>{title}</h2>
            <div className="sub">{subtitle}</div>
          </div>
        </div>
      )}
      {embedded && (
        <div style={{ marginBottom: 12 }}>
          <h3 style={{ margin: 0 }}>{title}</h3>
          <p style={{ color: 'var(--text2, #64748b)', fontSize: 13, marginTop: 4 }}>{subtitle}</p>
        </div>
      )}

      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 14 }}>
        {sections.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={`tb ${section === tab.id ? 'active' : ''}`}
            onClick={() => setSection(tab.id)}
            style={{
              padding: '8px 12px',
              borderRadius: 6,
              border: section === tab.id ? '1px solid var(--brand, #2563eb)' : '1px solid var(--border, #cbd5e1)',
              background: section === tab.id ? 'rgba(37,99,235,.08)' : 'transparent',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            {tab.label}
          </button>
        ))}
        <Btn icon="fa-rotate" onClick={() => refresh(section)}>Refresh</Btn>
      </div>

      {loading && !payload ? (
        <div className="card" style={{ padding: 20 }}>Loading Certificates from GET /api/certificates…</div>
      ) : (
        <>
          {section === 'dashboard' && (
            <div className="card">
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 16 }}>
                <Stat name="Total" value={stats.total || 0} color="var(--brand, #2563eb)" />
                <Stat name="Valid" value={stats.valid || 0} color="#16a34a" />
                <Stat name="Expiring 90d" value={stats.expiring90 || 0} color="#ca8a04" />
                <Stat name="Critical" value={stats.critical || 0} color="#dc2626" />
              </div>
              <h3>Certificates Dashboard</h3>
              <p style={{ color: 'var(--text2, #64748b)', fontSize: 13 }}>GET /api/certificates — same Certificate collection across connected portals.</p>
              <Table
                columns={['Crew / Vessel', 'Rank', 'Vessel', 'Certificate', 'Expiry', 'Days Left', 'Status']}
                rows={certRows(dashboard)}
                empty="No certificates yet"
              />
            </div>
          )}

          {section === 'critical' && (
            <div className="card">
              <h3>Critical</h3>
              <p style={{ color: 'var(--text2, #64748b)', fontSize: 13 }}>GET /api/certificates?severity=critical</p>
              <Table
                columns={['Crew / Vessel', 'Rank', 'Vessel', 'Certificate', 'Expiry', 'Days Left', 'Status']}
                rows={certRows(criticalRows)}
                empty="No critical certificates"
              />
            </div>
          )}

          {section === '30d' && (
            <div className="card">
              <h3>Expiring 30d</h3>
              <p style={{ color: 'var(--text2, #64748b)', fontSize: 13 }}>
                UI calls GET /api/certificates?expiringDays=90 — the specification maps this view to 90 days. Do not invent a 30-day endpoint.
              </p>
              <Table
                columns={['Crew / Vessel', 'Rank', 'Vessel', 'Certificate', 'Expiry', 'Days Left', 'Status']}
                rows={certRows(rows30.length ? rows30 : expiringRows)}
                empty="No certificates in the documented expiring window"
              />
            </div>
          )}

          {section === '90d' && (
            <div className="card">
              <h3>Expiring 90d</h3>
              <p style={{ color: 'var(--text2, #64748b)', fontSize: 13 }}>GET /api/certificates?expiringDays=90</p>
              <Table
                columns={['Crew / Vessel', 'Rank', 'Vessel', 'Certificate', 'Expiry', 'Days Left', 'Status']}
                rows={certRows(expiringRows)}
                empty="No certificates expiring within 90 days"
              />
            </div>
          )}

          {section === 'progress' && (
            <div className="card">
              <h3>Renewal Progress</h3>
              <p style={{ color: 'var(--text2, #64748b)', fontSize: 13 }}>
                {canWrite
                  ? 'POST /api/certificates — Officer / Coordinator / Senior Officer. Same record is visible immediately in Fleet Director, HR Director, DPA, Crew Manager, Senior Officer, Officer, and Coordinator.'
                  : 'Read-only. Renewals are written by Officer / Coordinator / Senior Officer. Writes return 403.'}
              </p>
              {canWrite && (
                <>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, margin: '12px 0' }}>
                    <Field label="Owner">
                      <select
                        style={inputStyle()}
                        value={renewalForm.ownerType}
                        onChange={(e) => setRenewalForm((p) => ({ ...p, ownerType: e.target.value }))}
                      >
                        <option value="crew">Crew member</option>
                        <option value="vessel">Vessel</option>
                      </select>
                    </Field>
                    {renewalForm.ownerType === 'crew' ? (
                      <Field label="Crew Member ID">
                        <input
                          style={inputStyle()}
                          value={renewalForm.crewMemberId}
                          onChange={(e) => setRenewalForm((p) => ({ ...p, crewMemberId: e.target.value }))}
                          placeholder="Existing crew ObjectId"
                        />
                      </Field>
                    ) : (
                      <Field label="Vessel ID">
                        <input
                          style={inputStyle()}
                          value={renewalForm.vesselId}
                          onChange={(e) => setRenewalForm((p) => ({ ...p, vesselId: e.target.value }))}
                          placeholder="Existing vessel ObjectId"
                        />
                      </Field>
                    )}
                    <Field label="Name">
                      <input
                        style={inputStyle()}
                        value={renewalForm.crewMember}
                        onChange={(e) => setRenewalForm((p) => ({ ...p, crewMember: e.target.value }))}
                        placeholder={renewalForm.ownerType === 'crew' ? 'Crew name' : 'Vessel name'}
                      />
                    </Field>
                    <Field label="Rank">
                      <input
                        style={inputStyle()}
                        value={renewalForm.rank}
                        onChange={(e) => setRenewalForm((p) => ({ ...p, rank: e.target.value }))}
                        placeholder="Rank"
                      />
                    </Field>
                    <Field label="Category">
                      <select
                        style={inputStyle()}
                        value={renewalForm.category}
                        onChange={(e) => setRenewalForm((p) => ({ ...p, category: e.target.value }))}
                      >
                        {CERTIFICATE_CATEGORIES.map((c) => (
                          <option key={c.value} value={c.value}>{c.label}</option>
                        ))}
                      </select>
                    </Field>
                    <Field label="Certificate Name">
                      <input
                        style={inputStyle()}
                        value={renewalForm.certificateName}
                        onChange={(e) => setRenewalForm((p) => ({ ...p, certificateName: e.target.value }))}
                        placeholder="2–120 characters"
                      />
                    </Field>
                    <Field label="Certificate Number">
                      <input
                        style={inputStyle()}
                        value={renewalForm.certificateNumber}
                        onChange={(e) => setRenewalForm((p) => ({ ...p, certificateNumber: e.target.value }))}
                      />
                    </Field>
                    <Field label="Issuing Authority">
                      <input
                        style={inputStyle()}
                        value={renewalForm.issuingAuthority}
                        onChange={(e) => setRenewalForm((p) => ({ ...p, issuingAuthority: e.target.value }))}
                      />
                    </Field>
                    <Field label="Issue Date">
                      <input
                        type="date"
                        style={inputStyle()}
                        value={renewalForm.issueDate}
                        onChange={(e) => setRenewalForm((p) => ({ ...p, issueDate: e.target.value }))}
                      />
                    </Field>
                    <Field label="Expiry Date">
                      <input
                        type="date"
                        style={inputStyle()}
                        value={renewalForm.expiryDate}
                        onChange={(e) => setRenewalForm((p) => ({ ...p, expiryDate: e.target.value }))}
                      />
                    </Field>
                  </div>
                  <Btn tone="p" icon="fa-save" disabled={saving} onClick={handleSave}>Save Renewal</Btn>
                </>
              )}
              <div style={{ marginTop: 16 }}>
                <Table
                  columns={['Crew / Vessel', 'Rank', 'Vessel', 'Certificate', 'Expiry', 'Days Left', 'Status']}
                  rows={certRows(payload?.renewal || expiringRows)}
                  empty="No certificates in renewal window"
                />
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
