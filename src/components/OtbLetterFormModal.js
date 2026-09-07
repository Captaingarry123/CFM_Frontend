import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import toast from 'react-hot-toast';
import { getClientVessels } from '../constants/clientFleet';
import { formatDateShort } from '../services/crewChangeWiring';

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

const DEFAULT_CREW_OPTIONS = [
  'Andrei Kozlov — C/O',
  'Michael Torres — AB',
  'Pedro Garcia — 2/E',
  'Paulo Garcia — AB',
  'M. Cruz — AB',
  'Fernando Lopez — 2/O',
  'Ahmed Hassan — AB',
];

const OTB_LOCAL_KEY = 'co-local-otb-letters';

export function getLocalOtbLetters() {
  try {
    const raw = localStorage.getItem(OTB_LOCAL_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function storeLocalOtbLetter(letter) {
  try {
    const existing = getLocalOtbLetters();
    const updated = [letter, ...existing];
    localStorage.setItem(OTB_LOCAL_KEY, JSON.stringify(updated));
  } catch {
    // ignore
  }
}

export default function OtbLetterFormModal({ open, onClose, onGenerated }) {
  const [portalHost, setPortalHost] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const [crewMember, setCrewMember] = useState('');
  const [vessel, setVessel] = useState('');
  const [port, setPort] = useState('');
  const [signOnDate, setSignOnDate] = useState('');
  const [contractDuration, setContractDuration] = useState('6 months');
  const [vesselOptions, setVesselOptions] = useState([]);

  useEffect(() => {
    if (!open) {
      setPortalHost(null);
      return undefined;
    }
    setPortalHost(findPortalHost());

    const fleet = getClientVessels();
    if (fleet && fleet.length) {
      setVesselOptions(fleet);
      setVessel(fleet[0].name || fleet[0].id);
    } else {
      setVesselOptions([
        { name: 'MV Nordic Spirit' },
        { name: 'MV Gulf Pioneer' },
        { name: 'MV Sea Falcon' },
        { name: 'MV Coral Voyager' },
      ]);
      setVessel('MV Gulf Pioneer');
    }

    const today = new Date().toISOString().slice(0, 10);
    setSignOnDate(today);
    setCrewMember('');
    setPort('');
    setContractDuration('6 months');

    return undefined;
  }, [open]);

  if (!open || !portalHost) return null;

  const light = hostIsLight(portalHost);

  const handleGenerate = (e) => {
    if (e) e.preventDefault();

    let nameStr = crewMember ? crewMember.split('—')[0].trim() : '';
    if (!nameStr && crewMember) nameStr = crewMember.trim();

    if (!nameStr) {
      toast.error('Please select a Crew Member');
      return;
    }
    if (!vessel) {
      toast.error('Please select a Vessel');
      return;
    }
    if (!port.trim()) {
      toast.error('Please enter an Embarkation Port');
      return;
    }

    setSubmitting(true);

    const letterRecord = {
      id: 'otb-' + Date.now(),
      date: formatDateShort(signOnDate || new Date().toISOString().slice(0, 10)),
      crew: crewMember,
      vessel: vessel,
      port: port.trim(),
      contractDuration,
      createdAt: new Date().toISOString(),
    };

    storeLocalOtbLetter(letterRecord);

    toast.success('Order to Board (OTB) Letter generated successfully!');
    if (onGenerated) onGenerated(letterRecord);
    setSubmitting(false);
    onClose();
  };

  const handleDownloadTemplate = () => {
    toast.success('OTB Letter Template downloaded');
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
          maxWidth: 720,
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
          aria-label="Generate Order to Board (OTB) Letter"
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
            <h3>
              <i className="fa-solid fa-file-contract" style={{ color: 'var(--brand)' }} />
              Order to Board (OTB) Letters
            </h3>
            <button
              type="button"
              className="co-modal-close"
              aria-label="Close"
              onClick={onClose}
            >
              <i className="fa-solid fa-xmark" />
            </button>
          </div>

          {/* Form */}
          <form
            onSubmit={handleGenerate}
            style={{
              display: 'flex',
              flexDirection: 'column',
              flex: 1,
              minHeight: 0,
              overflow: 'hidden',
            }}
          >
            <div
              className="co-modal-body"
              style={{
                flex: 1,
                minHeight: 0,
                overflowY: 'auto',
                padding: '20px 24px',
              }}
            >
              <div className="form-row">
                <div className="fi">
                  <label>CREW MEMBER *</label>
                  <select value={crewMember} onChange={(e) => setCrewMember(e.target.value)}>
                    <option value="">Select Crew Member</option>
                    {DEFAULT_CREW_OPTIONS.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="fi">
                  <label>VESSEL *</label>
                  <select value={vessel} onChange={(e) => setVessel(e.target.value)}>
                    <option value="">Select Vessel</option>
                    {vesselOptions.map((v) => (
                      <option key={v.name || v.id} value={v.name || v.id}>
                        {v.name || v.id}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="fi">
                  <label>EMBARKATION PORT *</label>
                  <input
                    type="text"
                    placeholder="e.g. Fujairah, Singapore"
                    value={port}
                    onChange={(e) => setPort(e.target.value)}
                  />
                </div>

                <div className="fi">
                  <label>SIGN-ON DATE *</label>
                  <input
                    type="date"
                    value={signOnDate}
                    onChange={(e) => setSignOnDate(e.target.value)}
                  />
                </div>

                <div className="fi">
                  <label>CONTRACT DURATION</label>
                  <select value={contractDuration} onChange={(e) => setContractDuration(e.target.value)}>
                    <option value="3 months">3 months</option>
                    <option value="4 months">4 months</option>
                    <option value="6 months">6 months</option>
                    <option value="8 months">8 months</option>
                    <option value="9 months">9 months</option>
                    <option value="12 months">12 months</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Footer Buttons */}
            <div className="co-modal-footer" style={{ flexShrink: 0 }}>
              <button type="button" className="tbtn blue" onClick={handleDownloadTemplate}>
                Download Template
              </button>
              <button type="button" className="tbtn co-modal-cancel" onClick={onClose} disabled={submitting}>
                Cancel
              </button>
              <button type="submit" className="tbtn tbtn-primary" disabled={submitting}>
                {submitting ? 'Generating...' : 'Generate OTB Letter'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>,
    portalHost
  );
}
