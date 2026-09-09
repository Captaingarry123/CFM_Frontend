import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import toast from 'react-hot-toast';
import { getClientVessels } from '../constants/clientFleet';
import { storeLocalSignOnOff } from '../services/crewChangeWiring';
import { createCrewChange } from '../services/crewChangesApi';
import { emitSignOnOffChange } from '../services/socket';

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

const DEFAULT_SIGNON_CREW = [
  { name: 'Andrei Kozlov', rank: 'C/O', label: 'Andrei Kozlov — C/O (Available)' },
  { name: 'Michael Torres', rank: 'AB', label: 'Michael Torres — AB (Available)' },
  { name: 'Pedro Garcia', rank: '2/E', label: 'Pedro Garcia — 2/E (Available)' },
  { name: 'Fernando Lopez', rank: '2/O', label: 'Fernando Lopez — 2/O (Available)' },
  { name: 'Ahmed Hassan', rank: 'AB', label: 'Ahmed Hassan — AB (Available)' },
];

const DEFAULT_SIGNOFF_CREW = [
  { name: 'Capt. John Smith', rank: 'Master', vessel: 'MV Nordic Spirit', label: 'Capt. John Smith — Master — MV Nordic Spirit' },
  { name: 'Viktor Petrov', rank: 'C/O', vessel: 'MV Nordic Spirit', label: 'Viktor Petrov — C/O — MV Nordic Spirit' },
  { name: 'Raj Patel', rank: '2/O', vessel: 'MV Nordic Spirit', label: 'Raj Patel — 2/O — MV Nordic Spirit' },
  { name: 'Wei Chen', rank: '3/E', vessel: 'MV Gulf Pioneer', label: 'Wei Chen — 3/E — MV Gulf Pioneer' },
  { name: 'Carlos Mendez', rank: 'Bosun', vessel: 'MV Nordic Spirit', label: 'Carlos Mendez — Bosun — MV Nordic Spirit' },
];

export default function SignOnOffFormModal({ open, type = 'Sign On', onClose, onCreated }) {
  const [portalHost, setPortalHost] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  // Form State
  const [crewMember, setCrewMember] = useState('');
  const [vessel, setVessel] = useState('');
  const [rank, setRank] = useState('');
  const [date, setDate] = useState('');
  const [port, setPort] = useState('');
  const [contractDuration, setContractDuration] = useState('6 months');
  const [contractType, setContractType] = useState('SEA Contract (MLC)');
  const [wageScale, setWageScale] = useState('CBA Standard');
  const [signOffReason, setSignOffReason] = useState('Contract Completion');
  const [replacementRequired, setReplacementRequired] = useState('Yes — Find Relief');
  const [replacementCrew, setReplacementCrew] = useState('');
  const [travelArrangement, setTravelArrangement] = useState('Company Arranged (SkyNav)');
  const [dischargeBook, setDischargeBook] = useState('Yes');
  const [appraisal, setAppraisal] = useState('Received');

  // Pre-joining checklist
  const [medical, setMedical] = useState('Yes — Valid');
  const [stcw, setStcw] = useState('Yes — All Valid');
  const [flagState, setFlagState] = useState('Yes — Valid');
  const [drugAlcohol, setDrugAlcohol] = useState('Passed');
  const [otbLetter, setOtbLetter] = useState('Yes');
  const [travel, setTravel] = useState('Yes — Booked');
  const [notes, setNotes] = useState('');

  const [vesselOptions, setVesselOptions] = useState([]);

  const isSignOn = type === 'Sign On';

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
      setVessel('MV Nordic Spirit');
    }

    const today = new Date().toISOString().slice(0, 10);
    setDate(today);
    setCrewMember('');
    setNotes('');

    return undefined;
  }, [open, type]);

  const handleCrewChange = (e) => {
    const val = e.target.value;
    setCrewMember(val);
    if (!isSignOn && val) {
      const match = DEFAULT_SIGNOFF_CREW.find((c) => c.label === val || c.name === val);
      if (match) {
        if (match.vessel) setVessel(match.vessel);
        if (match.rank) setRank(match.rank);
      }
    } else if (isSignOn && val) {
      const match = DEFAULT_SIGNON_CREW.find((c) => c.label === val || c.name === val);
      if (match?.rank) setRank(match.rank);
    }
  };

  if (!open || !portalHost) return null;

  const light = hostIsLight(portalHost);

  const handleSubmit = async (e) => {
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

    setSubmitting(true);

    const checklist = {
      medical: medical || 'Yes — Valid',
      stcw: stcw || 'Yes — All Valid',
      flagState: flagState || 'Yes — Valid',
      drugAlcohol: drugAlcohol || 'Passed',
      travel: travel || 'Yes — Booked',
    };

    const targetDate = date || new Date().toISOString().slice(0, 10);
    const selectedRank = rank || (isSignOn ? 'AB' : 'C/O');
    const selectedPort = port || (isSignOn ? 'Fujairah' : 'Singapore');

    const recordData = {
      _id: 'soo-' + Date.now(),
      id: 'soo-' + Date.now(),
      referenceCode: 'SOO-' + Math.floor(1000 + Math.random() * 9000),
      crewMember: nameStr,
      seafarerName: nameStr,
      rank: selectedRank,
      vesselName: vessel,
      vessel: vessel,
      changeType: isSignOn ? 'Sign On' : 'Sign Off',
      port: selectedPort,
      targetDate: targetDate,
      createdAt: new Date().toISOString(),
      status: 'completed',
      otbLetterGenerated: otbLetter === 'Yes' || isSignOn,
      checklist,
      notes: notes || '',
      contractDuration,
      contractType,
      wageScale,
      signOffReason,
      replacementRequired,
      replacementCrew,
      travelArrangement,
      dischargeBook,
      appraisal,
      onSigners: isSignOn ? [{ name: nameStr, rank: selectedRank }] : [],
      offSigners: !isSignOn ? [{ name: nameStr, rank: selectedRank }] : [],
    };

    try {
      const vesselMatch = vesselOptions.find((v) => v.name === vessel || v.id === vessel);
      const vesselId = vesselMatch?.id || vesselMatch?._id;
      const isValidVesselId = vesselId && /^[a-f\d]{24}$/i.test(String(vesselId));

      let savedRecord = recordData;

      if (isValidVesselId) {
        try {
          const res = await createCrewChange({
            vesselId,
            vesselName: vessel,
            changeType: isSignOn ? 'Sign On' : 'Sign Off',
            port: selectedPort,
            targetDate,
            reason: isSignOn ? `${contractDuration} (${contractType})` : signOffReason,
            notes: notes || '',
            onSigners: recordData.onSigners,
            offSigners: recordData.offSigners,
            status: 'completed',
          });
          const created = res?.data?.data || res?.data;
          if (created && created._id) {
            savedRecord = {
              ...recordData,
              _id: created._id,
              id: created._id,
              referenceCode: created.referenceCode || recordData.referenceCode,
            };
          }
        } catch (e) {
          console.warn('Backend POST fallback to local', e);
        }
      }

      storeLocalSignOnOff(savedRecord);
      emitSignOnOffChange(savedRecord);

      toast.success(`${type} record created successfully!`);
      if (onCreated) onCreated(savedRecord);
      onClose();
    } catch (err) {
      toast.error(err?.message || 'Failed to submit form');
    } finally {
      setSubmitting(false);
    }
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
          aria-label={`Process ${type}`}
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
          <div className="co-modal-header">
            <h3>
              <i
                className={isSignOn ? 'fa-solid fa-plane-arrival' : 'fa-solid fa-plane-departure'}
                style={{ color: isSignOn ? 'var(--brand)' : '#e65100' }}
              />
              Process New Sign-{isSignOn ? 'On' : 'Off'}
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

          {/* Form Body */}
          <form
            onSubmit={handleSubmit}
            style={{
              display: 'flex',
              flexDirection: 'column',
              flex: 1,
              minHeight: 0,
              overflow: 'hidden',
            }}
          >
            <div className="co-modal-body">
              {/* Row 1: Crew & Vessel */}
              <div className="form-row">
                <div className="fi">
                  <label>CREW MEMBER *</label>
                  <select value={crewMember} onChange={handleCrewChange}>
                    <option value="">Select Crew {isSignOn ? '(Available)' : '(Onboard)'}</option>
                    {(isSignOn ? DEFAULT_SIGNON_CREW : DEFAULT_SIGNOFF_CREW).map((c) => (
                      <option key={c.label} value={c.label}>
                        {c.label}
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

              {/* Row 2: Rank, Date, Port */}
              {isSignOn ? (
                <div className="form-row">
                  <div className="fi">
                    <label>RANK ON BOARD *</label>
                    <select value={rank} onChange={(e) => setRank(e.target.value)}>
                      <option value="">Select Rank</option>
                      {['Master', 'C/O', '2/O', '3/O', 'C/E', '2/E', '3/E', 'ETO', 'Bosun', 'AB', 'OS', 'Cook', 'Steward', 'Wiper', 'Fitter'].map((r) => (
                        <option key={r} value={r}>
                          {r}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="fi">
                    <label>SIGN-ON DATE *</label>
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                    />
                  </div>
                  <div className="fi">
                    <label>PORT OF EMBARKATION *</label>
                    <input
                      type="text"
                      placeholder="e.g. Fujairah, Singapore"
                      value={port}
                      onChange={(e) => setPort(e.target.value)}
                    />
                  </div>
                </div>
              ) : (
                <div className="form-row">
                  <div className="fi">
                    <label>SIGN-OFF DATE *</label>
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                    />
                  </div>
                  <div className="fi">
                    <label>PORT OF DISEMBARKATION *</label>
                    <input
                      type="text"
                      placeholder="e.g. Singapore, Rotterdam"
                      value={port}
                      onChange={(e) => setPort(e.target.value)}
                    />
                  </div>
                  <div className="fi">
                    <label>SIGN-OFF REASON *</label>
                    <select value={signOffReason} onChange={(e) => setSignOffReason(e.target.value)}>
                      <option value="Contract Completion">Contract Completion</option>
                      <option value="Mutual Agreement">Mutual Agreement</option>
                      <option value="Medical Repatriation">Medical Repatriation</option>
                      <option value="Compassionate Leave">Compassionate Leave</option>
                      <option value="Performance Issues">Performance Issues</option>
                      <option value="Company Request">Company Request</option>
                      <option value="Vessel Dry Dock">Vessel Dry Dock</option>
                    </select>
                  </div>
                </div>
              )}

              {/* Row 3: Contract / Sign-off specifics */}
              {isSignOn ? (
                <div className="form-row">
                  <div className="fi">
                    <label>CONTRACT DURATION *</label>
                    <select value={contractDuration} onChange={(e) => setContractDuration(e.target.value)}>
                      <option value="3 months">3 months</option>
                      <option value="4 months">4 months</option>
                      <option value="6 months">6 months</option>
                      <option value="8 months">8 months</option>
                      <option value="9 months">9 months</option>
                      <option value="12 months">12 months</option>
                    </select>
                  </div>
                  <div className="fi">
                    <label>CONTRACT TYPE *</label>
                    <select value={contractType} onChange={(e) => setContractType(e.target.value)}>
                      <option value="SEA Contract (MLC)">SEA Contract (MLC)</option>
                      <option value="Fixed Term">Fixed Term</option>
                      <option value="Relief/Temporary">Relief/Temporary</option>
                    </select>
                  </div>
                  <div className="fi">
                    <label>WAGE SCALE</label>
                    <select value={wageScale} onChange={(e) => setWageScale(e.target.value)}>
                      <option value="CBA Standard">CBA Standard</option>
                      <option value="ITF Rate">ITF Rate</option>
                      <option value="Company Rate">Company Rate</option>
                    </select>
                  </div>
                </div>
              ) : (
                <div className="form-row">
                  <div className="fi">
                    <label>REPLACEMENT REQUIRED?</label>
                    <select value={replacementRequired} onChange={(e) => setReplacementRequired(e.target.value)}>
                      <option value="Yes — Find Relief">Yes — Find Relief</option>
                      <option value="Yes — Already Identified">Yes — Already Identified</option>
                      <option value="No — Position Can Wait">No — Position Can Wait</option>
                    </select>
                  </div>
                  <div className="fi">
                    <label>REPLACEMENT CREW</label>
                    <select value={replacementCrew} onChange={(e) => setReplacementCrew(e.target.value)}>
                      <option value="">Select if identified</option>
                      <option value="Andrei Kozlov — C/O (Available)">Andrei Kozlov — C/O (Available)</option>
                      <option value="Michael Torres — AB (Available)">Michael Torres — AB (Available)</option>
                    </select>
                  </div>
                  <div className="fi">
                    <label>TRAVEL ARRANGEMENT</label>
                    <select value={travelArrangement} onChange={(e) => setTravelArrangement(e.target.value)}>
                      <option value="Company Arranged (SkyNav)">Company Arranged (SkyNav)</option>
                      <option value="Self-Arranged (Reimbursed)">Self-Arranged (Reimbursed)</option>
                      <option value="Already at Port">Already at Port</option>
                    </select>
                  </div>
                </div>
              )}

              {/* Checklist Section */}
              <h4 className="co-modal-section-title">
                {isSignOn ? 'Pre-Joining Checklist' : 'Sign-Off Clearance Checklist'}
              </h4>

              {isSignOn ? (
                <>
                  <div className="form-row">
                    <div className="fi">
                      <label>MEDICAL CERTIFICATE VALID?</label>
                      <select value={medical} onChange={(e) => setMedical(e.target.value)}>
                        <option value="Yes — Valid">Yes — Valid</option>
                        <option value="No — Expired">No — Expired</option>
                        <option value="Pending Pre-Employment Medical">Pending Pre-Employment Medical</option>
                      </select>
                    </div>
                    <div className="fi">
                      <label>ALL STCW CERTIFICATES VALID?</label>
                      <select value={stcw} onChange={(e) => setStcw(e.target.value)}>
                        <option value="Yes — All Valid">Yes — All Valid</option>
                        <option value="No — Some Expired">No — Some Expired</option>
                        <option value="Checking">Checking</option>
                      </select>
                    </div>
                    <div className="fi">
                      <label>FLAG STATE ENDORSEMENT?</label>
                      <select value={flagState} onChange={(e) => setFlagState(e.target.value)}>
                        <option value="Yes — Valid">Yes — Valid</option>
                        <option value="Applied — Pending">Applied — Pending</option>
                        <option value="Not Required">Not Required</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="fi">
                      <label>DRUG & ALCOHOL TEST</label>
                      <select value={drugAlcohol} onChange={(e) => setDrugAlcohol(e.target.value)}>
                        <option value="Passed">Passed</option>
                        <option value="Pending">Pending</option>
                        <option value="Not Required">Not Required</option>
                      </select>
                    </div>
                    <div className="fi">
                      <label>OTB LETTER GENERATED?</label>
                      <select value={otbLetter} onChange={(e) => setOtbLetter(e.target.value)}>
                        <option value="Yes">Yes</option>
                        <option value="No — Generate Now">No — Generate Now</option>
                      </select>
                    </div>
                    <div className="fi">
                      <label>TRAVEL ARRANGED?</label>
                      <select value={travel} onChange={(e) => setTravel(e.target.value)}>
                        <option value="Yes — Booked">Yes — Booked</option>
                        <option value="Pending Booking">Pending Booking</option>
                        <option value="Self-Arrangement">Self-Arrangement</option>
                      </select>
                    </div>
                  </div>
                </>
              ) : (
                <div className="form-row">
                  <div className="fi">
                    <label>DISCHARGE BOOK UPDATED?</label>
                    <select value={dischargeBook} onChange={(e) => setDischargeBook(e.target.value)}>
                      <option value="Yes">Yes</option>
                      <option value="Pending">Pending</option>
                    </select>
                  </div>
                  <div className="fi">
                    <label>APPRAISAL FROM MASTER?</label>
                    <select value={appraisal} onChange={(e) => setAppraisal(e.target.value)}>
                      <option value="Received">Received</option>
                      <option value="Pending — Remind Master">Pending — Remind Master</option>
                    </select>
                  </div>
                </div>
              )}

              {/* Notes */}
              <div className="form-row">
                <div className="fi" style={{ flex: 3 }}>
                  <label>NOTES</label>
                  <textarea
                    rows={2}
                    placeholder={isSignOn ? 'Additional sign-on notes...' : 'Sign-off notes, handover comments...'}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                  />
                </div>
              </div>
            </div>

            {/* Footer Buttons */}
            <div className="co-modal-footer">
              <button type="button" className="tbtn co-modal-cancel" onClick={onClose} disabled={submitting}>
                Cancel
              </button>
              <button
                type="submit"
                className={`tbtn ${isSignOn ? 'tbtn-primary' : 'orange'}`}
                disabled={submitting}
              >
                {submitting ? 'Processing...' : isSignOn ? 'Process Sign-On' : 'Process Sign-Off'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>,
    portalHost
  );
}
