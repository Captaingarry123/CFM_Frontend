import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { formatDateShort, formatStatusLabel, statusBadgeClass } from '../services/crewChangeWiring';

function findPortalHost() {
  if (typeof document === 'undefined') return null;
  return (
    document.querySelector('.crewing-co-portal') ||
    document.querySelector('.crewing-supt-portal') ||
    document.querySelector('.cm-portal-dom-root') ||
    document.querySelector('.cm-portal-app') ||
    document.querySelector('.ca-co-embedded-host') ||
    document.body
  );
}

function hostIsLight(host) {
  if (!host) return false;
  if (
    host.classList?.contains('co-theme-light') ||
    host.classList?.contains('cm-theme-light') ||
    host.classList?.contains('supt-theme-light')
  ) {
    return true;
  }
  let node = host;
  while (node && node !== document.body) {
    if (
      node.classList?.contains('co-theme-light') ||
      node.classList?.contains('cm-theme-light') ||
      node.classList?.contains('supt-theme-light')
    ) {
      return true;
    }
    node = node.parentElement;
  }
  return Boolean(
    document.querySelector(
      '.crewing-co-portal.co-theme-light, .crewing-supt-portal.co-theme-light, .crewing-supt-portal.supt-theme-light, .cm-portal-dom-root.cm-theme-light, .ca-co-embedded-host.co-theme-light'
    )
  );
}

function ViewField({ label, value, multiline = false, flex = 1 }) {
  return (
    <div className="fi co-soo-view-field" style={flex !== 1 ? { flex } : undefined}>
      <label>{label}</label>
      {multiline ? (
        <div className="co-soo-view-value co-soo-view-value--multiline">{value || '—'}</div>
      ) : (
        <div className="co-soo-view-value">{value || '—'}</div>
      )}
    </div>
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
          className="co-modal-content co-soo-view-modal"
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
          {/* Header — same structure as Process Sign-On/Off form */}
          <div className="co-modal-header">
            <h3>
              <i
                className={isSignOn ? 'fa-solid fa-plane-arrival' : 'fa-solid fa-plane-departure'}
                style={{ color: isSignOn ? 'var(--brand)' : '#e65100' }}
              />
              Sign-{isSignOn ? 'On' : 'Off'} Record — {seafarerName}
            </h3>
            <div className="co-modal-header-actions">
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

          <div className="co-modal-body">
            <div className="form-row">
              <ViewField label="CREW MEMBER" value={seafarerName} />
              <ViewField label="VESSEL" value={vesselName} />
            </div>

            {isSignOn ? (
              <div className="form-row">
                <ViewField label="RANK ON BOARD" value={rank} />
                <ViewField label="SIGN-ON DATE" value={dateStr} />
                <ViewField label="PORT OF EMBARKATION" value={port} />
              </div>
            ) : (
              <div className="form-row">
                <ViewField label="SIGN-OFF DATE" value={dateStr} />
                <ViewField label="PORT OF DISEMBARKATION" value={port} />
                <ViewField label="SIGN-OFF REASON" value={reason} />
              </div>
            )}

            {isSignOn ? (
              <div className="form-row">
                <ViewField label="CONTRACT DURATION" value={contractDuration} />
                <ViewField label="CONTRACT TYPE" value={contractType} />
                <ViewField label="WAGE SCALE" value={wageScale} />
              </div>
            ) : (
              <div className="form-row">
                <ViewField label="REPLACEMENT REQUIRED?" value={record.replacementRequired || 'Yes — Find Relief'} />
                <ViewField label="REPLACEMENT CREW" value={record.replacementCrew || '—'} />
                <ViewField label="TRAVEL ARRANGEMENT" value={record.travelArrangement || 'Company Arranged (SkyNav)'} />
              </div>
            )}

            <h4 className="co-modal-section-title">
              {isSignOn ? 'Pre-Joining Checklist' : 'Sign-Off Clearance Checklist'}
            </h4>

            {isSignOn ? (
              <>
                <div className="form-row">
                  <ViewField label="MEDICAL CERTIFICATE VALID?" value={checklist.medical || 'Yes — Valid'} />
                  <ViewField label="ALL STCW CERTIFICATES VALID?" value={checklist.stcw || 'Yes — All Valid'} />
                  <ViewField label="FLAG STATE ENDORSEMENT?" value={checklist.flagState || 'Yes — Valid'} />
                </div>
                <div className="form-row">
                  <ViewField label="DRUG & ALCOHOL TEST" value={checklist.drugAlcohol || 'Passed'} />
                  <ViewField
                    label="OTB LETTER GENERATED?"
                    value={record.otbLetterGenerated ? 'Yes — Issued' : 'No'}
                  />
                  <ViewField label="TRAVEL ARRANGED?" value={checklist.travel || 'Yes — Booked'} />
                </div>
              </>
            ) : (
              <div className="form-row">
                <ViewField label="DISCHARGE BOOK UPDATED?" value={record.dischargeBook || 'Yes'} />
                <ViewField label="APPRAISAL FROM MASTER?" value={record.appraisal || 'Received'} />
                <ViewField label="TRAVEL ARRANGED?" value={checklist.travel || 'Yes — Booked'} />
              </div>
            )}

            <div className="form-row">
              <ViewField
                label="NOTES"
                value={record.notes || 'No additional notes recorded.'}
                multiline
                flex={3}
              />
            </div>
          </div>

          {/* Footer — same order as Process Sign-On/Off (cancel left, action right) */}
          <div className="co-modal-footer">
            <button type="button" className="tbtn co-modal-cancel" onClick={onClose}>
              Close
            </button>
            <button type="button" className="tbtn blue" onClick={handlePrint}>
              <i className="fa-solid fa-print" /> Print Record
            </button>
          </div>
        </div>
      </div>
    </div>,
    portalHost
  );
}
