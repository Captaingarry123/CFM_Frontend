import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import toast from 'react-hot-toast';
import { getClientVessels } from '../constants/clientFleet';
import { createCrewChange } from '../services/crewChangesApi';
import { loadClientCrewList } from '../services/clientCrewWiring';

import { findPortalHost, isLightPortal } from '../utils/portalTheme';

/**
 * Crew options come from the live crew list (shared /crew, falling back to
 * /client/crew). There used to be 10 hard-coded demo names here, which meant a
 * real crew member could not be selected.
 */
const crewOptionFromRecord = (c) => {
  const name = String(c?.fullName || c?.name || [c?.firstName, c?.lastName].filter(Boolean).join(' ') || '').trim();
  if (!name) return null;
  const rank = String(c?.rank || c?.rankCode || '').trim();
  const vesselName = String(c?.vesselName || c?.currentVessel?.name || c?.vessel || '').trim();
  return {
    id: String(c?._id || c?.id || name),
    name,
    rank,
    vessel: vesselName,
    label: [name, rank, vesselName].filter(Boolean).join(' — '),
  };
};

/** Pre-joining checklist answers must be chosen by the officer; there is no pre-filled "Yes". */
const CHECKLIST_LABELS = {
  medical: 'Medical certificate',
  stcw: 'STCW certificates',
  flagState: 'Flag state endorsement',
  drugAlcohol: 'Drug & alcohol test',
  travel: 'Travel',
};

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
  const [medical, setMedical] = useState('');
  const [stcw, setStcw] = useState('');
  const [flagState, setFlagState] = useState('');
  const [drugAlcohol, setDrugAlcohol] = useState('');
  const [otbLetter, setOtbLetter] = useState('Yes');
  const [travel, setTravel] = useState('');
  const [notes, setNotes] = useState('');

  const [vesselOptions, setVesselOptions] = useState([]);
  const [crewOptions, setCrewOptions] = useState([]);
  const [crewLoading, setCrewLoading] = useState(false);

  const isSignOn = type === 'Sign On';

  useEffect(() => {
    if (!open) {
      setPortalHost(null);
      return undefined;
    }
    setPortalHost(findPortalHost());

    // Vessels come from the logged-in client's real fleet only. No demo vessel names.
    const fleet = getClientVessels();
    setVesselOptions(fleet || []);
    setVessel('');
    setRank('');
    setPort('');
    setMedical('');
    setStcw('');
    setFlagState('');
    setDrugAlcohol('');
    setTravel('');

    let cancelled = false;
    setCrewLoading(true);
    loadClientCrewList()
      .then(({ crews }) => {
        if (cancelled) return;
        const opts = (crews || []).map(crewOptionFromRecord).filter(Boolean);
        opts.sort((x, y) => x.name.localeCompare(y.name));
        setCrewOptions(opts);
      })
      .catch(() => {
        if (!cancelled) toast.error('Could not load the crew list');
      })
      .finally(() => {
        if (!cancelled) setCrewLoading(false);
      });

    const today = new Date().toISOString().slice(0, 10);
    setDate(today);
    setCrewMember('');
    setNotes('');

    return () => {
      cancelled = true;
    };
  }, [open, type]);

  const handleCrewChange = (e) => {
    const val = e.target.value;
    setCrewMember(val);
    const match = crewOptions.find((c) => c.label === val);
    if (match?.rank) setRank(match.rank);
    if (!isSignOn && match?.vessel) setVessel(match.vessel);
  };

  if (!open || !portalHost) return null;

  const light = isLightPortal(portalHost);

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

    const selectedRank = rank;
    const selectedPort = port.trim();
    const targetDate = date;
    if (!targetDate) {
      toast.error(`Please enter the ${isSignOn ? 'sign-on' : 'sign-off'} date`);
      return;
    }
    if (isSignOn && !selectedRank) {
      toast.error('Please select the rank on board');
      return;
    }
    if (isSignOn && !selectedPort) {
      toast.error('Please enter the port of embarkation');
      return;
    }
    // Every checklist answer must be an explicit choice. Never record a check that wasn't made.
    const checklist = { medical, stcw, flagState, drugAlcohol, travel };
    if (isSignOn) {
      const missing = Object.keys(CHECKLIST_LABELS).filter((k) => !checklist[k]);
      if (missing.length) {
        toast.error(`Answer the pre-joining checklist: ${missing.map((k) => CHECKLIST_LABELS[k]).join(', ')}`);
        return;
      }
    }

    setSubmitting(true);

    try {
      const vesselMatch = vesselOptions.find((v) => v.name === vessel || v.id === vessel);
      const vesselId = vesselMatch?.id || vesselMatch?._id;
      const isValidVesselId = vesselId && /^[a-f\d]{24}$/i.test(String(vesselId));

      if (!isValidVesselId) {
        toast.error('Select a valid vessel from the fleet list');
        return;
      }

      const res = await createCrewChange({
        vesselId,
        vesselName: vessel,
        changeType: isSignOn ? 'Sign On' : 'Sign Off',
        port: selectedPort,
        targetDate,
        reason: isSignOn ? `${contractDuration} (${contractType})` : signOffReason,
        notes: [notes, isSignOn ? `Checklist: ${JSON.stringify(checklist)}` : ''].filter(Boolean).join(' | '),
        onSigners: isSignOn ? [{ name: nameStr, rank: selectedRank }] : [],
        offSigners: !isSignOn ? [{ name: nameStr, rank: selectedRank }] : [],
      });
      const created = res?.data?.data || res?.data;
      if (!created?._id) {
        throw new Error('No record returned from server');
      }

      toast.success(`${type} record saved (draft) — submit for approval when ready`);
      if (onCreated) onCreated(created);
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
                    <option value="">{crewLoading ? 'Loading crew…' : crewOptions.length ? 'Select crew member' : 'No crew found'}</option>
                    {crewOptions.map((c) => (
                      <option key={c.id} value={c.label}>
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
                        <option value="">Select…</option>
                        <option value="Yes — Valid">Yes — Valid</option>
                        <option value="No — Expired">No — Expired</option>
                        <option value="Pending Pre-Employment Medical">Pending Pre-Employment Medical</option>
                      </select>
                    </div>
                    <div className="fi">
                      <label>ALL STCW CERTIFICATES VALID?</label>
                      <select value={stcw} onChange={(e) => setStcw(e.target.value)}>
                        <option value="">Select…</option>
                        <option value="Yes — All Valid">Yes — All Valid</option>
                        <option value="No — Some Expired">No — Some Expired</option>
                        <option value="Checking">Checking</option>
                      </select>
                    </div>
                    <div className="fi">
                      <label>FLAG STATE ENDORSEMENT?</label>
                      <select value={flagState} onChange={(e) => setFlagState(e.target.value)}>
                        <option value="">Select…</option>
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
                        <option value="">Select…</option>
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
                        <option value="">Select…</option>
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
