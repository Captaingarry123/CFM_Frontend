/**
 * STEP 23 — Shared Certificates & Expiry screen
 *
 * Used by: Officer / Coordinator / Senior Officer / Crewing Manager (write),
 * DPA, Master, Fleet Director, HR Director (read)
 *
 * Dashboard                       → GET /api/certificates
 * Critical                        → GET /api/certificates?severity=critical
 * Expiring 30d / Expiring 90d     → GET /api/certificates?expiringDays=90
 * Renewal Progress                → POST /api/certificates
 */
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { useAuth } from '../../contexts/AuthContext';
import ScreenTabs from '../shared/ScreenTabs';
import CertificateActionModal from './CertificateActionModal';
import CertificateReadOnlyNoticeModal from './CertificateReadOnlyNoticeModal';
import CertificateUploadModal from './CertificateUploadModal';
import './certificateModals.css';
import {
  loadCertificateDashboard,
  loadCriticalCertificates,
  loadExpiringCertificates,
  formatDate,
  statusTone,
  statusLabel,
  verificationTone,
  verificationLabel,
  certNameOf,
  filterByCategory,
} from '../../services/certificatesWiring';
import { listCertificates } from '../../services/certificatesApi';
import useLiveSocketRefresh from '../../hooks/useLiveSocketRefresh';
import { CERTIFICATE_REFRESH_EVENTS } from '../../services/socket';

const PRESET_SECTIONS = {
  full: [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'critical', label: 'Critical' },
    { id: '30d', label: 'Expiring 30d' },
    { id: '90d', label: 'Expiring 90d' },
    { id: 'progress', label: 'Renewal Progress' },
  ],
  writer: [
    { id: 'dashboard', label: 'All Expiry' },
    { id: 'critical', label: 'Critical' },
    { id: '30d', label: 'Expiring 30d' },
    { id: '90d', label: 'Expiring 90d' },
    { id: 'pending', label: 'Pending Verification' },
    { id: 'progress', label: 'Renewals' },
  ],
  reader: [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'critical', label: 'Critical' },
    { id: '30d', label: 'Expiring 30d' },
    { id: '90d', label: 'Expiring 90d' },
    { id: 'pending', label: 'Pending Verification' },
    { id: 'progress', label: 'Renewal Progress' },
  ],
  medical: [
    { id: 'dashboard', label: 'Medical Status' },
    { id: 'critical', label: 'Critical' },
    { id: '90d', label: 'Expiring 90d' },
    { id: 'pending', label: 'Pending Verification' },
    { id: 'progress', label: 'Renewals' },
  ],
  tracker: [
    { id: 'dashboard', label: 'COC Overview' },
    { id: 'critical', label: 'Critical' },
    { id: '90d', label: 'Expiring 90d' },
    { id: 'pending', label: 'Pending Verification' },
    { id: 'progress', label: 'Renewals' },
  ],
};

function Stat({ name, value, color }) {
  return (
    <div className="sc" style={{ minWidth: 140, flex: '1 1 140px' }}>
      <div className="sl">{name}</div>
      <div className="sv" style={color ? { color } : undefined}>{value}</div>
    </div>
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

function resolveViewerMode(user, canWrite) {
  const designation = String(user?.staffDesignation || user?.designation || user?.role || '').toLowerCase();
  if (/coordinator|assistant/.test(designation)) return 'coordinator';
  if (canWrite) return 'writer';
  return 'reader';
}

function certRows(items, { showVerification = false, onView } = {}) {
  return (items || []).map((row) => {
    const id = row.id || row._id;
    const cells = [
      row.crewMember || (row.vesselId ? row.vesselName || 'Vessel' : '—'),
      row.rank || '—',
      row.vesselName || row.vessel || '—',
      certNameOf(row),
      formatDate(row.expiryDate),
      row.daysLeft == null ? '—' : row.daysLeft < 0 ? 'EXPIRED' : `${row.daysLeft} days`,
      <Badge key="st" tone={statusTone(row.status)}>{statusLabel(row.status)}</Badge>,
    ];
    if (showVerification) {
      cells.push(
        <Badge key="vf" tone={verificationTone(row)}>{verificationLabel(row)}</Badge>
      );
    }
    cells.push(
      <Btn key="act" onClick={() => onView?.(row)}>
        <i className="fa-solid fa-eye" /> View
      </Btn>
    );
    return { key: id, cells };
  });
}

export default function CertificatesExpiryScreen({
  canWrite = false,
  preset = 'full',
  embedded = false,
  categoryFilter = '',
  showVerification = true,
  viewerMode = '',
  viewerRoleLabel = '',
  title = 'Certificates',
  subtitle = '',
}) {
  const { user } = useAuth();
  const roleLabel = viewerRoleLabel || user?.staffDesignation || user?.designation || user?.role || '';
  const mode = viewerMode || resolveViewerMode(user, canWrite);

  const sections = PRESET_SECTIONS[preset] || PRESET_SECTIONS.full;
  const [section, setSection] = useState(sections[0]?.id || 'dashboard');
  const [payload, setPayload] = useState(null);
  const [criticalRows, setCriticalRows] = useState([]);
  const [expiringRows, setExpiringRows] = useState([]);
  const [pendingRows, setPendingRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCert, setSelectedCert] = useState(null);
  const [readOnlyNoticeOpen, setReadOnlyNoticeOpen] = useState(false);
  const [uploadOpen, setUploadOpen] = useState(false);

  const defaultUploadCategory = categoryFilter || 'stcw';

  const handleOpenUpload = () => {
    if (!canWrite) {
      setReadOnlyNoticeOpen(true);
      return;
    }
    setUploadOpen(true);
  };

  const applyCategory = useCallback(
    (items) => filterByCategory(items, categoryFilter),
    [categoryFilter]
  );

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const [dash, critical, expiring, pendingRes] = await Promise.all([
        loadCertificateDashboard(),
        loadCriticalCertificates(),
        loadExpiringCertificates(90),
        listCertificates({ status: 'pending' }),
      ]);
      setPayload(dash);
      setCriticalRows(applyCategory(critical));
      setExpiringRows(applyCategory(expiring));
      const pendingBody = pendingRes?.data?.data || pendingRes?.data || {};
      const pendingList = pendingBody.certificates || pendingBody.records || pendingBody.pending || [];
      setPendingRows(applyCategory(pendingList));
    } catch (err) {
      console.error('[Certificates] load failed', err);
      toast.error(err?.response?.data?.error || err?.response?.data?.message || 'Failed to load certificates');
    } finally {
      setLoading(false);
    }
  }, [applyCategory]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  useLiveSocketRefresh(refresh, CERTIFICATE_REFRESH_EVENTS);

  const stats = payload?.stats || {};
  const dashboard = applyCategory(payload?.dashboard || payload?.certificates || []);

  const tableColumns = useMemo(() => {
    const cols = ['Crew / Vessel', 'Rank', 'Vessel', 'Certificate', 'Expiry', 'Days Left', 'Status'];
    if (showVerification) cols.push('Verified');
    cols.push('Actions');
    return cols;
  }, [showVerification]);

  const rowOptions = useMemo(() => ({
    showVerification,
    onView: (row) => setSelectedCert(row),
  }), [showVerification]);

  const rows30 = useMemo(
    () => expiringRows.filter((c) => c.daysLeft != null && c.daysLeft >= 0 && c.daysLeft <= 30),
    [expiringRows]
  );

  return (
    <div className={embedded ? '' : 'card'} style={embedded ? undefined : { padding: 16 }}>
      {!embedded && (
        <div className="sh" style={{ marginBottom: 12 }}>
          <div>
            <h2>{title}</h2>
            {subtitle ? <div className="sub">{subtitle}</div> : null}
          </div>
        </div>
      )}
      {embedded && (
        <div style={{ marginBottom: 12 }}>
          <h3 style={{ margin: 0 }}>{title}</h3>
          {subtitle ? (
            <p style={{ color: 'var(--text2, #64748b)', fontSize: 13, marginTop: 4 }}>{subtitle}</p>
          ) : null}
        </div>
      )}

      {mode === 'reader' && (
        <div className="cert-action-notice" data-state="info" style={{ marginBottom: 12 }}>
          <i className="fa-solid fa-eye" />
          <span>
            <strong>{roleLabel || 'Your position'}</strong> — view only. You can open any row to see details,
            but cannot upload, submit, or verify certificates from this position.
          </span>
        </div>
      )}
      {mode === 'writer' && (
        <div className="cert-action-notice" data-state="info" style={{ marginBottom: 12 }}>
          <i className="fa-solid fa-pen" />
          <span>
            <strong>{roleLabel || 'Crewing Office'}</strong> — click Upload Certificate, save with document,
            then open a row and submit for Coordinator verification.
          </span>
        </div>
      )}
      {mode === 'coordinator' && (
        <div className="cert-action-notice" data-state="pending" style={{ marginBottom: 12 }}>
          <i className="fa-solid fa-clipboard-check" />
          <span>
            <strong>{roleLabel || 'Crewing Coordinator'}</strong> — verify pending documents from the
            Approvals queue or use View → Verify on pending rows.
          </span>
        </div>
      )}

      <ScreenTabs
        tabs={sections}
        current={section}
        onChange={setSection}
        actions={(
          <>
            {canWrite ? (
              <Btn tone="p" icon="fa-plus" onClick={handleOpenUpload}>Upload Certificate</Btn>
            ) : null}
            <Btn icon="fa-rotate" onClick={() => refresh()}>Refresh</Btn>
          </>
        )}
      />

      {loading && !payload ? (
        <div className="card" style={{ padding: 20 }}>Loading certificates…</div>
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
              <p style={{ color: 'var(--text2, #64748b)', fontSize: 13 }}>Fleet-wide certificate overview with expiry status and verification state.</p>
              <Table
                columns={tableColumns}
                rows={certRows(dashboard, rowOptions)}
                empty="No certificates yet"
              />
            </div>
          )}

          {section === 'critical' && (
            <div className="card">
              <h3>Critical</h3>
              <p style={{ color: 'var(--text2, #64748b)', fontSize: 13 }}>Expired and urgent certificates requiring immediate action.</p>
              <Table
                columns={tableColumns}
                rows={certRows(criticalRows, rowOptions)}
                empty="No critical certificates"
              />
            </div>
          )}

          {section === '30d' && (
            <div className="card">
              <h3>Expiring 30d</h3>
              <p style={{ color: 'var(--text2, #64748b)', fontSize: 13 }}>
                Certificates expiring within the next 30 days.
              </p>
              <Table
                columns={tableColumns}
                rows={certRows(rows30.length ? rows30 : expiringRows, rowOptions)}
                empty="No certificates in the documented expiring window"
              />
            </div>
          )}

          {section === '90d' && (
            <div className="card">
              <h3>Expiring 90d</h3>
              <p style={{ color: 'var(--text2, #64748b)', fontSize: 13 }}>Certificates expiring within the next 90 days.</p>
              <Table
                columns={tableColumns}
                rows={certRows(expiringRows, rowOptions)}
                empty="No certificates expiring within 90 days"
              />
            </div>
          )}

          {section === 'pending' && (
            <div className="card">
              <h3>Pending Verification</h3>
              <p style={{ color: 'var(--text2, #64748b)', fontSize: 13 }}>
                Documents submitted and awaiting Coordinator verification.
              </p>
              <Table
                columns={tableColumns}
                rows={certRows(pendingRows, rowOptions)}
                empty="No certificates awaiting verification"
              />
            </div>
          )}

          {section === 'progress' && (
            <div className="card">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap', marginBottom: 12 }}>
                <div>
                  <h3 style={{ margin: 0 }}>Renewals</h3>
                  <p style={{ color: 'var(--text2, #64748b)', fontSize: 13, margin: '4px 0 0' }}>
                    {canWrite
                      ? 'Certificates in renewal window. Use Upload Certificate to add a new record.'
                      : 'View only — renewals are handled by Crewing Office.'}
                  </p>
                </div>
                {canWrite ? (
                  <Btn tone="p" icon="fa-plus" onClick={handleOpenUpload}>Upload Certificate</Btn>
                ) : null}
              </div>
              <Table
                columns={tableColumns}
                rows={certRows(applyCategory(payload?.renewal || expiringRows), rowOptions)}
                empty="No certificates in renewal window"
              />
            </div>
          )}
        </>
      )}

      <CertificateActionModal
        open={Boolean(selectedCert)}
        certificate={selectedCert}
        mode={mode}
        roleLabel={roleLabel}
        onClose={() => setSelectedCert(null)}
        onChanged={refresh}
      />
      <CertificateReadOnlyNoticeModal
        open={readOnlyNoticeOpen}
        roleLabel={roleLabel}
        onClose={() => setReadOnlyNoticeOpen(false)}
      />
      <CertificateUploadModal
        open={uploadOpen}
        defaultCategory={defaultUploadCategory}
        onClose={() => setUploadOpen(false)}
        onSaved={refresh}
      />
    </div>
  );
}
