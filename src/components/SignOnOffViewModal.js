import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { formatDateShort, formatStatusLabel, statusBadgeClass } from '../services/crewChangeWiring';

function findPortalHost() {
  if (typeof document === 'undefined') return null;
  return (
    document.querySelector('.crewing-co-portal') ||
    document.querySelector('.crewing-supt-portal') ||
    document.querySelector('.ca-co-embedded-host') ||
    document.body
  );
}

function hostIsLight(host) {
  if (!host) return false;
  if (host.classList?.contains('co-theme-light')) return true;
  return Boolean(
    document.querySelector(
      '.crewing-co-portal.co-theme-light, .crewing-supt-portal.co-theme-light, .ca-co-embedded-host.co-theme-light'
    )
  );
}

export default function SignOnOffViewModal({ open, record, onClose }) {
  const [portalHost, setPortalHost] = useState(null);

  useEffect(() => {
    if (!open) {
      setPortalHost(null);
      return undefined;
    }
    setPortalHost(findPortalHost());
    return undefined;
  }, [open]);

  if (!open || !portalHost || !record) return null;

  const light = hostIsLight(portalHost);

  const isSignOn =
    String(record.changeType || record.type || '').toLowerCase().includes('sign on') ||
    Boolean(record.onSigners?.length && !record.offSigners?.length);

  const seafarerName =
    record.crewMember ||
    record.seafarerName ||
    (record.onSigners?.length
      ? record.onSigners.map((s) => s.name || s.crew?.personalInfo?.firstName).join(', ')
      : record.offSigners?.length
      ? record.offSigners.map((s) => s.name || s.crew?.personalInfo?.firstName).join(', ')
      : 'Seafarer');

  const rank =
    record.rank ||
    record.onSigners?.[0]?.rank ||
    record.offSigners?.[0]?.rank ||
    '—';

  const vesselName =
    typeof record.vessel === 'object'
      ? record.vessel.name
      : record.vesselName || record.vessel || '—';

  const port = record.port || record.embarkationPort || record.disembarkationPort || '—';

  const dateStr = formatDateShort(record.targetDate || record.date || record.createdAt);

  const contractDuration = record.contractDuration || record.duration || '6 months';
  const contractType = record.contractType || 'SEA Contract (MLC)';
  const wageScale = record.wageScale || 'CBA Standard';
  const reason = record.reason || record.signOffReason || (isSignOn ? 'New Joining' : 'Contract Completion');

  const status = record.status || 'completed';

  const checklist = record.checklist || {
    medical: 'Yes — Valid',
    stcw: 'Yes — All Valid',
    flagState: 'Yes — Valid',
    drugAlcohol: 'Passed',
    travel: 'Yes — Booked',
  };

  const handlePrint = () => {
    window.print();
  };

  return createPortal(
    <div
      className={`co-modal-overlay open${light ? ' co-theme-light' : ''}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose?.();
      }}
      role="presentation"
    >
      <div
        className="co-modal-panel"
        onClick={(e) => e.stopPropagation()}
        style={{
          maxWidth: 800,
          maxHeight: 'min(90vh, 840px)',
          display: 'flex',
          flexDirection: 'column',
          minHeight: 0,
        }}
      >
        <div
          className="co-modal-content"
          role="dialog"
          aria-modal="true"
          aria-label={`View Sign-${isSignOn ? 'On' : 'Off'} Record`}
          style={{
            display: 'flex',
            flexDirection: 'column',
            flex: 1,
            minHeight: 0,
            maxHeight: 'min(90vh, 840px)',
            overflow: 'hidden',
          }}
        >
          {/* Header */}
          <div className="co-modal-header" style={{ flexShrink: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <i
                className={isSignOn ? 'fa-solid fa-plane-arrival' : 'fa-solid fa-plane-departure'}
                style={{ color: isSignOn ? 'var(--brand)' : '#e65100', fontSize: 18 }}
              />
              <h3 style={{ margin: 0 }}>
                Sign-{isSignOn ? 'On' : 'Off'} Record — {seafarerName}
              </h3>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span className={isSignOn ? 'b green' : 'b danger'}>
                {isSignOn ? 'Sign On' : 'Sign Off'}
              </span>
              <span className={statusBadgeClass(status)}>
                {formatStatusLabel(status)}
              </span>
              <button
                type="button"
                className="co-modal-close"
                aria-label="Close"
                onClick={onClose}
              >
                <i className="fa-solid fa-xmark" />
              </button>
            </div>
          </div>

          {/* Form Body - exactly styled like Create Form */}
          <div
            className="co-modal-body"
            style={{
              flex: 1,
              minHeight: 0,
              overflowY: 'auto',
              padding: '20px 24px',
            }}
          >
            {/* Row 1: Crew & Vessel */}
            <div className="form-row">
              <div className="fi">
                <label>CREW MEMBER</label>
                <input type="text" value={seafarerName} readOnly disabled style={{ cursor: 'default' }} />
              </div>
              <div className="fi">
                <label>VESSEL</label>
                <input type="text" value={vesselName} readOnly disabled style={{ cursor: 'default' }} />
              </div>
            </div>

            {/* Row 2: Rank, Date, Port / Reason */}
            {isSignOn ? (
              <div className="form-row">
                <div className="fi">
                  <label>RANK ON BOARD</label>
                  <input type="text" value={rank} readOnly disabled style={{ cursor: 'default' }} />
                </div>
                <div className="fi">
                  <label>SIGN-ON DATE</label>
                  <input type="text" value={dateStr} readOnly disabled style={{ cursor: 'default' }} />
                </div>
                <div className="fi">
                  <label>PORT OF EMBARKATION</label>
                  <input type="text" value={port} readOnly disabled style={{ cursor: 'default' }} />
                </div>
              </div>
            ) : (
              <div className="form-row">
                <div className="fi">
                  <label>SIGN-OFF DATE</label>
                  <input type="text" value={dateStr} readOnly disabled style={{ cursor: 'default' }} />
                </div>
                <div className="fi">
                  <label>PORT OF DISEMBARKATION</label>
                  <input type="text" value={port} readOnly disabled style={{ cursor: 'default' }} />
                </div>
                <div className="fi">
                  <label>SIGN-OFF REASON</label>
                  <input type="text" value={reason} readOnly disabled style={{ cursor: 'default' }} />
                </div>
              </div>
            )}

            {/* Row 3: Contract / Sign-Off specifics */}
            {isSignOn ? (
              <div className="form-row">
                <div className="fi">
                  <label>CONTRACT DURATION</label>
                  <input type="text" value={contractDuration} readOnly disabled style={{ cursor: 'default' }} />
                </div>
                <div className="fi">
                  <label>CONTRACT TYPE</label>
                  <input type="text" value={contractType} readOnly disabled style={{ cursor: 'default' }} />
                </div>
                <div className="fi">
                  <label>WAGE SCALE</label>
                  <input type="text" value={wageScale} readOnly disabled style={{ cursor: 'default' }} />
                </div>
              </div>
            ) : (
              <div className="form-row">
                <div className="fi">
                  <label>REPLACEMENT REQUIRED?</label>
                  <input type="text" value={record.replacementRequired || 'Yes — Find Relief'} readOnly disabled style={{ cursor: 'default' }} />
                </div>
                <div className="fi">
                  <label>REPLACEMENT CREW</label>
                  <input type="text" value={record.replacementCrew || '—'} readOnly disabled style={{ cursor: 'default' }} />
                </div>
                <div className="fi">
                  <label>TRAVEL ARRANGEMENT</label>
                  <input type="text" value={record.travelArrangement || 'Company Arranged (SkyNav)'} readOnly disabled style={{ cursor: 'default' }} />
                </div>
              </div>
            )}

            {/* Checklist Section */}
            <h4 style={{ margin: '14px 0 8px 0', fontSize: 13, color: 'var(--brand)', fontWeight: 600 }}>
              {isSignOn ? 'Pre-Joining Checklist' : 'Sign-Off Clearance Checklist'}
            </h4>

            {isSignOn ? (
              <>
                <div className="form-row">
                  <div className="fi">
                    <label>MEDICAL CERTIFICATE VALID?</label>
                    <input type="text" value={checklist.medical || 'Yes — Valid'} readOnly disabled style={{ cursor: 'default' }} />
                  </div>
                  <div className="fi">
                    <label>ALL STCW CERTIFICATES VALID?</label>
                    <input type="text" value={checklist.stcw || 'Yes — All Valid'} readOnly disabled style={{ cursor: 'default' }} />
                  </div>
                  <div className="fi">
                    <label>FLAG STATE ENDORSEMENT?</label>
                    <input type="text" value={checklist.flagState || 'Yes — Valid'} readOnly disabled style={{ cursor: 'default' }} />
                  </div>
                </div>

                <div className="form-row">
                  <div className="fi">
                    <label>DRUG & ALCOHOL TEST</label>
                    <input type="text" value={checklist.drugAlcohol || 'Passed'} readOnly disabled style={{ cursor: 'default' }} />
                  </div>
                  <div className="fi">
                    <label>OTB LETTER GENERATED?</label>
                    <input type="text" value={record.otbLetterGenerated ? 'Yes — Issued' : 'No'} readOnly disabled style={{ cursor: 'default' }} />
                  </div>
                  <div className="fi">
                    <label>TRAVEL ARRANGED?</label>
                    <input type="text" value={checklist.travel || 'Yes — Booked'} readOnly disabled style={{ cursor: 'default' }} />
                  </div>
                </div>
              </>
            ) : (
              <div className="form-row">
                <div className="fi">
                  <label>DISCHARGE BOOK UPDATED?</label>
                  <input type="text" value={record.dischargeBook || 'Yes'} readOnly disabled style={{ cursor: 'default' }} />
                </div>
                <div className="fi">
                  <label>APPRAISAL FROM MASTER?</label>
                  <input type="text" value={record.appraisal || 'Received'} readOnly disabled style={{ cursor: 'default' }} />
                </div>
                <div className="fi">
                  <label>TRAVEL ARRANGED?</label>
                  <input type="text" value={checklist.travel || 'Yes — Booked'} readOnly disabled style={{ cursor: 'default' }} />
                </div>
              </div>
            )}

            {/* Notes */}
            <div className="form-row">
              <div className="fi" style={{ flex: 3 }}>
                <label>NOTES</label>
                <textarea
                  rows={2}
                  value={record.notes || 'No additional notes recorded.'}
                  readOnly
                  disabled
                  style={{ cursor: 'default' }}
                />
              </div>
            </div>
          </div>

          {/* Footer Buttons */}
          <div className="co-modal-footer" style={{ flexShrink: 0 }}>
            <button type="button" className="tbtn blue" onClick={handlePrint}>
              <i className="fa-solid fa-print" /> Print Record
            </button>
            <button type="button" className="tbtn co-modal-cancel" onClick={onClose}>
              Close
            </button>
          </div>
        </div>
      </div>
    </div>,
    portalHost
  );
}
