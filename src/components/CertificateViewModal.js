import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import toast from 'react-hot-toast';
import { formatDateShort, certStatusBadge } from '../services/assignmentsWiring';
import { openCertificateScan } from '../services/certificatesApi';

import { findPortalHost, isLightPortal } from '../utils/portalTheme';

const Field = ({ label, value }) => (
  <div className="co-cert-field">
    <div className="co-cert-field-label">{label}</div>
    <div className="co-cert-field-value">{value || '—'}</div>
  </div>
);

export default function CertificateViewModal({ open, certificates = [], crewMember = '', onClose }) {
  const [portalHost, setPortalHost] = useState(null);
  const [openingScanId, setOpeningScanId] = useState(null);

  useEffect(() => {
    if (!open) {
      setPortalHost(null);
      return undefined;
    }
    setPortalHost(findPortalHost());
    return undefined;
  }, [open]);

  const handleViewScan = async (cert) => {
    const id = cert?.id || cert?._id;
    if (!id) {
      toast.error('Certificate id missing');
      return;
    }
    try {
      setOpeningScanId(id);
      await openCertificateScan(id);
    } catch (err) {
      toast.error(err?.response?.data?.message || err?.message || 'Could not open document');
    } finally {
      setOpeningScanId(null);
    }
  };

  if (!open || !portalHost) return null;

  const rows = Array.isArray(certificates) ? certificates : [];
  const light = isLightPortal(portalHost);

  return createPortal(
    <div
      className={`co-modal-overlay open${light ? ' co-theme-light' : ''}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose?.();
      }}
      role="presentation"
    >
      <div className="co-modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="co-modal-content" role="dialog" aria-modal="true" aria-label="Certificate details">
          <div className="co-modal-header">
            <h3>
              <i className="fa-solid fa-certificate" style={{ color: 'var(--brand)' }} />
              {crewMember ? `Certificates — ${crewMember}` : 'Certificate Details'}
            </h3>
            <button type="button" className="co-modal-close" aria-label="Close" onClick={onClose}>
              <i className="fa-solid fa-xmark" />
            </button>
          </div>

          <div className="co-modal-body">
            {rows.length === 0 ? (
              <p style={{ color: 'var(--text2)', margin: 0 }}>No certificate records found.</p>
            ) : (
              rows.map((cert, index) => (
                <div
                  key={cert.id || `${cert.certificateNumber}-${cert.certificateType}`}
                  className={index < rows.length - 1 ? 'co-cert-block co-cert-block-divider' : 'co-cert-block'}
                >
                  <div className="co-cert-detail-grid">
                    <Field label="Certificate Type" value={cert.certificateTypeLabel || cert.certificateType} />
                    <Field label="Certificate Number" value={cert.certificateNumber} />
                    <Field label="Vessel" value={cert.vessel} />
                    <Field label="Rank" value={cert.rank} />
                    <Field label="Issuing Authority" value={cert.issuingAuthority} />
                    <Field label="Issue Date" value={formatDateShort(cert.issueDate)} />
                    <Field label="Expiry Date" value={formatDateShort(cert.expiryDate)} />
                    <Field
                      label="Status"
                      value={
                        cert.status ? (
                          <span className={certStatusBadge(cert.status)}>{cert.status}</span>
                        ) : '—'
                      }
                    />
                  </div>
                  {cert.scanUrl ? (
                    <div className="co-cert-scan-row">
                      <button
                        type="button"
                        className="tbtn pri"
                        disabled={openingScanId === (cert.id || cert._id)}
                        onClick={() => handleViewScan(cert)}
                      >
                        <i className="fa-solid fa-file-arrow-down" /> View Scan
                      </button>
                    </div>
                  ) : null}
                </div>
              ))
            )}
          </div>

          <div className="co-modal-footer">
            <button type="button" className="tbtn" onClick={onClose}>Close</button>
          </div>
        </div>
      </div>
    </div>,
    portalHost
  );
}
