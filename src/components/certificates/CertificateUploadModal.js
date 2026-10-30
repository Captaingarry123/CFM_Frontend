import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import toast from 'react-hot-toast';
import {
  createCertificateWithDocument,
  CERTIFICATE_CATEGORIES,
} from '../../services/certificatesWiring';
import { loadCrewOptions } from '../../services/onboardingWiring';
import { loadLiveVesselOptions, subscribeClientVessels } from '../../constants/clientFleet';
import {
  crewReferenceId,
  crewSelectLabel,
  vesselReferenceId,
  vesselSelectLabel,
} from '../../utils/entityReferenceIds';
import {
  enhanceCoModalSelects,
  resetCoCustomSelectEnhancement,
} from '../../pages/hr-crewing/crewing-officer/shared/coModalSelects';
import usePortalModalTheme from '../../hooks/usePortalModalTheme';
import './certificateModals.css';
import '../shared/portalModalLight.css';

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

export default function CertificateUploadModal({
  open,
  onClose,
  onSaved,
  defaultCategory = 'stcw',
}) {
  const { portalHost: portalTarget, themeClass } = usePortalModalTheme(open);
  const [form, setForm] = useState(() => emptyForm(defaultCategory));
  const [scanFile, setScanFile] = useState(null);
  const [saving, setSaving] = useState(false);
  const [crewOptions, setCrewOptions] = useState([]);
  const [vesselOptions, setVesselOptions] = useState([]);
  const [loadingOwners, setLoadingOwners] = useState(true);
  const panelRef = useRef(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    setForm(emptyForm(defaultCategory));
    setScanFile(null);
    setLoadingOwners(true);
    if (fileInputRef.current) fileInputRef.current.value = '';
    return undefined;
  }, [open, defaultCategory]);

  useEffect(() => {
    if (!open) return undefined;
    let cancelled = false;
    setLoadingOwners(true);

    const applyVessels = (vessels) => {
      if (cancelled) return;
      setVesselOptions(Array.isArray(vessels) ? vessels : []);
    };

    Promise.all([loadCrewOptions(), loadLiveVesselOptions()])
      .then(([crews, vessels]) => {
        if (cancelled) return;
        setCrewOptions(Array.isArray(crews) ? crews : []);
        applyVessels(vessels);
      })
      .catch(() => {
        if (!cancelled) toast.error('Could not load crew or vessel list');
      })
      .finally(() => {
        if (!cancelled) setLoadingOwners(false);
      });

    const unsub = subscribeClientVessels((cached) => {
      if (cached.length) {
        applyVessels(cached.map((v) => ({ _id: v.id, id: v.id, name: v.name })));
      }
    });

    return () => {
      cancelled = true;
      unsub();
    };
  }, [open]);

  useEffect(() => {
    if (!open || loadingOwners) return undefined;
    const panel = panelRef.current;
    if (!panel) return undefined;

    let cleanup = () => {};
    const frame = window.requestAnimationFrame(() => {
      resetCoCustomSelectEnhancement(panel);
      cleanup = enhanceCoModalSelects(panel) || (() => {});
    });

    return () => {
      window.cancelAnimationFrame(frame);
      cleanup();
    };
  }, [
    open,
    loadingOwners,
    form.ownerType,
    form.category,
    crewOptions.length,
    vesselOptions.length,
  ]);

  const handleClose = () => {
    if (saving) return;
    onClose?.();
  };

  const handleCrewSelect = (crewId) => {
    const selected = crewOptions.find((c) => String(c._id || c.id) === String(crewId));
    setForm((p) => ({
      ...p,
      crewMemberId: crewId,
      crewMember: selected?.fullName || selected?.name || p.crewMember,
      rank: selected?.rank || p.rank,
    }));
  };

  const handleVesselSelect = (vesselId) => {
    const selected = vesselOptions.find((v) => String(v._id || v.id) === String(vesselId));
    setForm((p) => ({
      ...p,
      vesselId,
      vesselName: selected?.name || p.vesselName,
      crewMember: selected?.name || p.crewMember,
    }));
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
      toast.error('Select a crew member');
      return;
    }
    if (ownerType === 'vessel' && !vesselId) {
      toast.error('Select a vessel');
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

      if (ownerType === 'crew') {
        const selected = crewOptions.find((c) => String(c._id || c.id) === crewMemberId);
        const liveId = crewReferenceId(selected) || crewMemberId;
        payloadBody.crewMemberId = liveId;
      } else {
        const selected = vesselOptions.find((v) => String(v._id || v.id) === vesselId);
        const liveId = vesselReferenceId(selected) || vesselId;
        payloadBody.vesselId = liveId;
      }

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
        ref={panelRef}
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

            <div className="cert-upload-form-grid">
              <div className="fi">
                <label htmlFor="cert-upload-owner">Owner</label>
                <select
                  id="cert-upload-owner"
                  value={form.ownerType}
                  onChange={(e) => setForm((p) => ({ ...p, ownerType: e.target.value }))}
                >
                  <option value="crew">Crew member</option>
                  <option value="vessel">Vessel</option>
                </select>
              </div>

              {form.ownerType === 'crew' ? (
                <div className="fi">
                  <label htmlFor="cert-upload-crew">Crew Member *</label>
                  <select
                    id="cert-upload-crew"
                    value={form.crewMemberId}
                    onChange={(e) => handleCrewSelect(e.target.value)}
                    disabled={loadingOwners || saving}
                  >
                    <option value="">
                      {loadingOwners ? 'Loading crew…' : 'Select crew member (CRW-YYYY-NNNN)'}
                    </option>
                    {crewOptions.map((c) => {
                      const id = String(c._id || c.id || '');
                      return (
                        <option key={id} value={id}>
                          {crewSelectLabel(c)}
                        </option>
                      );
                    })}
                  </select>
                </div>
              ) : (
                <div className="fi">
                  <label htmlFor="cert-upload-vessel">Vessel *</label>
                  <select
                    id="cert-upload-vessel"
                    value={form.vesselId}
                    onChange={(e) => handleVesselSelect(e.target.value)}
                    disabled={loadingOwners || saving}
                  >
                    <option value="">
                      {loadingOwners ? 'Loading vessels…' : 'Select vessel (VSL-YYYY-NNNN)'}
                    </option>
                    {vesselOptions.map((v) => {
                      const id = String(v._id || v.id || '');
                      return (
                        <option key={id} value={id}>
                          {vesselSelectLabel(v)}
                        </option>
                      );
                    })}
                  </select>
                </div>
              )}

              <div className="fi">
                <label htmlFor="cert-upload-name">Name</label>
                <input
                  id="cert-upload-name"
                  type="text"
                  value={form.crewMember}
                  onChange={(e) => setForm((p) => ({ ...p, crewMember: e.target.value }))}
                  placeholder={form.ownerType === 'crew' ? 'Crew name' : 'Vessel name'}
                />
              </div>

              <div className="fi">
                <label htmlFor="cert-upload-rank">Rank</label>
                <input
                  id="cert-upload-rank"
                  type="text"
                  value={form.rank}
                  onChange={(e) => setForm((p) => ({ ...p, rank: e.target.value }))}
                  placeholder="Rank"
                  disabled={form.ownerType === 'vessel'}
                />
              </div>

              <div className="fi">
                <label htmlFor="cert-upload-category">Category *</label>
                <select
                  id="cert-upload-category"
                  value={form.category}
                  onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
                >
                  {CERTIFICATE_CATEGORIES.map((c) => (
                    <option key={c.value} value={c.value}>{c.label}</option>
                  ))}
                </select>
              </div>

              <div className="fi">
                <label htmlFor="cert-upload-cert-name">Certificate Name *</label>
                <input
                  id="cert-upload-cert-name"
                  type="text"
                  value={form.certificateName}
                  onChange={(e) => setForm((p) => ({ ...p, certificateName: e.target.value }))}
                  placeholder="2–120 characters"
                />
              </div>

              <div className="fi">
                <label htmlFor="cert-upload-cert-no">Certificate Number</label>
                <input
                  id="cert-upload-cert-no"
                  type="text"
                  value={form.certificateNumber}
                  onChange={(e) => setForm((p) => ({ ...p, certificateNumber: e.target.value }))}
                />
              </div>

              <div className="fi">
                <label htmlFor="cert-upload-authority">Issuing Authority</label>
                <input
                  id="cert-upload-authority"
                  type="text"
                  value={form.issuingAuthority}
                  onChange={(e) => setForm((p) => ({ ...p, issuingAuthority: e.target.value }))}
                />
              </div>

              <div className="fi">
                <label htmlFor="cert-upload-issue">Issue Date</label>
                <input
                  id="cert-upload-issue"
                  type="date"
                  value={form.issueDate}
                  onChange={(e) => setForm((p) => ({ ...p, issueDate: e.target.value }))}
                />
              </div>

              <div className="fi">
                <label htmlFor="cert-upload-expiry">Expiry Date</label>
                <input
                  id="cert-upload-expiry"
                  type="date"
                  value={form.expiryDate}
                  onChange={(e) => setForm((p) => ({ ...p, expiryDate: e.target.value }))}
                />
              </div>

              <div className="fi">
                <label htmlFor="cert-upload-doc-ref">Document Reference (optional)</label>
                <input
                  id="cert-upload-doc-ref"
                  type="text"
                  value={form.documentId}
                  onChange={(e) => setForm((p) => ({ ...p, documentId: e.target.value }))}
                  placeholder="Internal doc ref / file ID"
                />
              </div>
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
