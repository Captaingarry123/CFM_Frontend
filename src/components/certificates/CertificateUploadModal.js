import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import toast from 'react-hot-toast';
import {
  createCertificateWithDocument,
  CERTIFICATE_CATEGORIES,
} from '../../services/certificatesWiring';
import { coModalThemeClass, findPortalHost } from '../../utils/portalTheme';
import './certificateModals.css';

const emptyForm = (defaultCategory = 'stcw') => ({
  ownerType: 'crew',
  crewMemberId: '',
  vesselId: '',
  crewMember: '',
  rank: '',
  vesselName: '',
  category: defaultCategory || 'stcw',
  certificateName: '',
  certificateNumber: '',
  issuingAuthority: '',
  issueDate: '',
  expiryDate: '',
  documentId: '',
  notes: '',
});

const inputStyle = {
  width: '100%',
  padding: '8px 12px',
  borderRadius: 7,
  border: '1px solid var(--border, #cbd5e1)',
  background: 'var(--field-bg, var(--card, #fff))',
  color: 'var(--text, inherit)',
  fontFamily: 'inherit',
  fontSize: 12,
};

function Field({ label, children }) {
  return (
    <label style={{ display: 'flex', flexDirection: 'column', gap: 6, minWidth: 160, flex: '1 1 200px' }}>
      <span style={{ fontSize: 12, fontWeight: 600 }}>{label}</span>
      {children}
    </label>
  );
}

export default function CertificateUploadModal({
  open,
  onClose,
  onSaved,
  defaultCategory = 'stcw',
}) {
  const [portalTarget, setPortalTarget] = useState(null);
  const [themeClass, setThemeClass] = useState('');
  const [form, setForm] = useState(() => emptyForm(defaultCategory));
  const [scanFile, setScanFile] = useState(null);
  const [saving, setSaving] = useState(false);
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (!open) {
      setPortalTarget(null);
      setThemeClass('');
      return undefined;
    }
    const target = findPortalHost();
    setPortalTarget(target);
    setThemeClass(coModalThemeClass(target));
    setForm(emptyForm(defaultCategory));
    setScanFile(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
    return undefined;
  }, [open, defaultCategory]);

  const handleClose = () => {
    if (saving) return;
    onClose?.();
  };

  const handleSave = async () => {
    const name = String(form.certificateName || '').trim();
    if (name.length < 2 || name.length > 120) {
      toast.error('Certificate name must be 2–120 characters');
      return;
    }
    const ownerType = form.ownerType;
    const crewMemberId = String(form.crewMemberId || '').trim();
    const vesselId = String(form.vesselId || '').trim();
    if (ownerType === 'crew' && !crewMemberId) {
      toast.error('Crew member ID is required for a crew certificate');
      return;
    }
    if (ownerType === 'vessel' && !vesselId) {
      toast.error('Vessel ID is required for a vessel certificate');
      return;
    }
    if (!scanFile) {
      toast.error('Upload a certificate document (PDF, JPG, or PNG)');
      return;
    }

    setSaving(true);
    try {
      const payloadBody = {
        category: form.category,
        certificateName: name,
        certificateNumber: form.certificateNumber,
        issuingAuthority: form.issuingAuthority,
        issueDate: form.issueDate,
        expiryDate: form.expiryDate,
        documentId: form.documentId,
        crewMember: form.crewMember,
        rank: form.rank,
        vesselName: form.vesselName,
        notes: form.notes,
        sourceChannel: 'renewal',
      };
      if (ownerType === 'crew') payloadBody.crewMemberId = crewMemberId;
      else payloadBody.vesselId = vesselId;

      const saved = await createCertificateWithDocument(payloadBody, scanFile);
      toast.success(saved?.message || saved?.certificate?.message || 'Certificate saved with document');
      onSaved?.();
      onClose?.();
    } catch (err) {
      toast.error(err?.response?.data?.error || err?.response?.data?.message || 'Failed to save certificate');
    } finally {
      setSaving(false);
    }
  };

  if (!open || !portalTarget) return null;

  return createPortal(
    <div
      className={`co-modal-overlay open cert-upload-overlay${themeClass}`}
      role="dialog"
      aria-modal="true"
      aria-label="Upload certificate"
      style={{
        display: 'flex',
        position: 'fixed',
        inset: 0,
        zIndex: 10050,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div
        className="co-modal-panel cert-upload-panel"
        style={{ width: '100%', maxWidth: 860, maxHeight: 'min(92vh, 920px)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="co-modal-content">
          <div className="co-modal-header">
            <h3>
              <i className="fa-solid fa-cloud-arrow-up" style={{ color: 'var(--brand)' }} />
              Upload Certificate
            </h3>
            <button type="button" className="co-modal-close" aria-label="Close" onClick={handleClose} disabled={saving}>
              <i className="fa-solid fa-xmark" />
            </button>
          </div>

          <div className="co-modal-body">
            <p style={{ color: 'var(--text2, #64748b)', fontSize: 13, margin: '0 0 14px' }}>
              Fill in the certificate details, attach the document scan, then save. After saving, open the row and submit for Coordinator verification.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <Field label="Owner">
                <select
                  style={inputStyle}
                  value={form.ownerType}
                  onChange={(e) => setForm((p) => ({ ...p, ownerType: e.target.value }))}
                >
                  <option value="crew">Crew member</option>
                  <option value="vessel">Vessel</option>
                </select>
              </Field>
              {form.ownerType === 'crew' ? (
                <Field label="Crew Member ID *">
                  <input
                    style={inputStyle}
                    value={form.crewMemberId}
                    onChange={(e) => setForm((p) => ({ ...p, crewMemberId: e.target.value }))}
                    placeholder="Existing crew ObjectId"
                  />
                </Field>
              ) : (
                <Field label="Vessel ID *">
                  <input
                    style={inputStyle}
                    value={form.vesselId}
                    onChange={(e) => setForm((p) => ({ ...p, vesselId: e.target.value }))}
                    placeholder="Existing vessel ObjectId"
                  />
                </Field>
              )}
              <Field label="Name">
                <input
                  style={inputStyle}
                  value={form.crewMember}
                  onChange={(e) => setForm((p) => ({ ...p, crewMember: e.target.value }))}
                  placeholder={form.ownerType === 'crew' ? 'Crew name' : 'Vessel name'}
                />
              </Field>
              <Field label="Rank">
                <input
                  style={inputStyle}
                  value={form.rank}
                  onChange={(e) => setForm((p) => ({ ...p, rank: e.target.value }))}
                  placeholder="Rank"
                />
              </Field>
              <Field label="Category *">
                <select
                  style={inputStyle}
                  value={form.category}
                  onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
                >
                  {CERTIFICATE_CATEGORIES.map((c) => (
                    <option key={c.value} value={c.value}>{c.label}</option>
                  ))}
                </select>
              </Field>
              <Field label="Certificate Name *">
                <input
                  style={inputStyle}
                  value={form.certificateName}
                  onChange={(e) => setForm((p) => ({ ...p, certificateName: e.target.value }))}
                  placeholder="2–120 characters"
                />
              </Field>
              <Field label="Certificate Number">
                <input
                  style={inputStyle}
                  value={form.certificateNumber}
                  onChange={(e) => setForm((p) => ({ ...p, certificateNumber: e.target.value }))}
                />
              </Field>
              <Field label="Issuing Authority">
                <input
                  style={inputStyle}
                  value={form.issuingAuthority}
                  onChange={(e) => setForm((p) => ({ ...p, issuingAuthority: e.target.value }))}
                />
              </Field>
              <Field label="Issue Date">
                <input
                  type="date"
                  style={inputStyle}
                  value={form.issueDate}
                  onChange={(e) => setForm((p) => ({ ...p, issueDate: e.target.value }))}
                />
              </Field>
              <Field label="Expiry Date">
                <input
                  type="date"
                  style={inputStyle}
                  value={form.expiryDate}
                  onChange={(e) => setForm((p) => ({ ...p, expiryDate: e.target.value }))}
                />
              </Field>
              <Field label="Document Reference (optional)">
                <input
                  style={inputStyle}
                  value={form.documentId}
                  onChange={(e) => setForm((p) => ({ ...p, documentId: e.target.value }))}
                  placeholder="Internal doc ref / file ID"
                />
              </Field>
            </div>

            <div className="cert-upload-block">
              <div className="cert-upload-label">
                <i className="fa-solid fa-cloud-arrow-up" />
                Upload Document *
              </div>
              <p className="cert-upload-hint">
                Attach the certificate scan for verification. Accepted: PDF, JPG, PNG (max 20 MB).
              </p>
              <label className="cert-upload-drop">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
                  onChange={(e) => setScanFile(e.target.files?.[0] || null)}
                />
                <div className="cert-upload-inner">
                  {scanFile ? (
                    <>
                      <i className="fa-solid fa-file-circle-check" style={{ color: 'var(--success, #16a34a)', fontSize: 22 }} />
                      <span className="cert-upload-name">{scanFile.name}</span>
                      <span className="cert-upload-size">
                        {(scanFile.size / 1024).toFixed(1)} KB — click to replace
                      </span>
                    </>
                  ) : (
                    <>
                      <i className="fa-solid fa-file-arrow-up" style={{ fontSize: 22, opacity: 0.7 }} />
                      <span>Click to choose file or drag here</span>
                      <span className="cert-upload-size">PDF · JPG · PNG</span>
                    </>
                  )}
                </div>
              </label>
              {scanFile ? (
                <button
                  type="button"
                  className="tbtn cert-upload-clear"
                  onClick={() => {
                    setScanFile(null);
                    if (fileInputRef.current) fileInputRef.current.value = '';
                  }}
                >
                  <i className="fa-solid fa-xmark" /> Remove file
                </button>
              ) : null}
            </div>
          </div>

          <div className="co-modal-footer">
            <button type="button" className="tbtn co-modal-cancel" onClick={handleClose} disabled={saving}>
              Cancel
            </button>
            <button type="button" className="tbtn tbtn-primary pri" disabled={saving} onClick={handleSave}>
              <i className="fa-solid fa-save" /> {saving ? 'Saving…' : 'Save Certificate'}
            </button>
          </div>
        </div>
      </div>
    </div>,
    portalTarget
  );
}
