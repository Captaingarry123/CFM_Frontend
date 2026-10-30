import React from 'react';

const MedicalScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-kit-medical" style={{ color: 'var(--pk)' }}></i>
                        Medical Log & Inventory
                      </h3>
                      <div className="ca">
                        <button type="button" className="tbtn tbtn-p tbtn-sm">
                          <i className="fa-solid fa-plus"></i>
                          Record Case
                        </button>
                      </div>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(activeTabs['med'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('med', 0)}>
                        Medical Cases
                      </button>
                      <button type="button" className={`tb${(activeTabs['med'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('med', 1)}>
                        Medical Chest
                      </button>
                      <button type="button" className={`tb${(activeTabs['med'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('med', 2)}>
                        Record Treatment
                      </button>
                      <button type="button" className={`tb${(activeTabs['med'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('med', 3)}>
                        Telemedicine
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['med'] ?? 0) === 0 ? ' active' : ''}`} id="med-0">
                      <h4 style={{ marginBottom: '12px' }}>
                        Active Medical Cases
                      </h4>
                      <div className="info-bar" style={{ background: '#E8F5E9', borderColor: '#4CAF50' }}>
                        <i className="fa-solid fa-kit-medical" style={{ color: '#2E7D32' }}></i>
                        No active medical cases. All crew medically fit for duty.
                      </div>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Date
                          </th>
                          <th>
                            Crew
                          </th>
                          <th>
                            Complaint
                          </th>
                          <th>
                            Treatment
                          </th>
                          <th>
                            Status
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                        <tr>
                          <td>
                            May 20
                          </td>
                          <td>
                            AB Singh
                          </td>
                          <td>
                            Minor cut — left hand
                          </td>
                          <td>
                            Cleaned, dressed, tetanus check
                          </td>
                          <td>
                            <span className="b gn">
                              Resolved
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Apr 10
                          </td>
                          <td>
                            OS Alam
                          </td>
                          <td>
                            Headache / seasickness
                          </td>
                          <td>
                            Medication administered
                          </td>
                          <td>
                            <span className="b gn">
                              Resolved
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                      </tbody></table>
                      <h4 style={{ marginTop: '16px' }}>
                        Quick Medical Action
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Crew
                          </label>
                          <select>
                            <option>
                              Select crew member...
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Action
                          </label>
                          <select>
                            <option>
                              Record New Case
                            </option>
                            <option>
                              Follow-up Previous Case
                            </option>
                            <option>
                              Request Telemedicine
                            </option>
                            <option>
                              Order Medical Supplies
                            </option>
                          </select>
                        </div>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-kit-medical"></i>
                        Proceed
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['med'] ?? 0) === 1 ? ' active' : ''}`} id="med-1">
                      <h4 style={{ marginBottom: '12px' }}>
                        Medical Chest Inventory
                      </h4>
                      <div className="info-bar" style={{ background: '#FFF3E0', borderColor: '#FF9800' }}>
                        <i className="fa-solid fa-exclamation-triangle" style={{ color: '#E65100' }}></i>
                        <strong>
                          Next quarterly check due Jun 5.
                        </strong>
                        Medical chest contents per MLC 2006 Guideline B4.1.1.
                      </div>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Category
                          </th>
                          <th>
                            Items
                          </th>
                          <th>
                            Status
                          </th>
                          <th>
                            Expiring
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                        <tr>
                          <td>
                            Medicines — Analgesics
                          </td>
                          <td>
                            Paracetamol, Ibuprofen, Morphine
                          </td>
                          <td>
                            <span className="b gn">
                              Adequate
                            </span>
                          </td>
                          <td>
                            0
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              Detail
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Medicines — Antibiotics
                          </td>
                          <td>
                            Amoxicillin, Ciprofloxacin
                          </td>
                          <td>
                            <span className="b gn">
                              Adequate
                            </span>
                          </td>
                          <td>
                            0
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              Detail
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Wound Care
                          </td>
                          <td>
                            Bandages, sutures, dressings
                          </td>
                          <td>
                            <span className="b gn">
                              Adequate
                            </span>
                          </td>
                          <td>
                            0
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              Detail
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Resuscitation Equipment
                          </td>
                          <td>
                            AED, oxygen, bag-valve mask
                          </td>
                          <td>
                            <span className="b gn">
                              Operational
                            </span>
                          </td>
                          <td>
                            0
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              Detail
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Immobilization
                          </td>
                          <td>
                            Stretcher, neck collar, splints
                          </td>
                          <td>
                            <span className="b gn">
                              Good
                            </span>
                          </td>
                          <td>
                            0
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              Detail
                            </button>
                          </td>
                        </tr>
                      </tbody></table>
                      <h4 style={{ marginTop: '16px' }}>
                        Request Medical Supplies
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Item
                          </label>
                          <input type="text" placeholder="e.g., Amoxicillin 500mg" />
                        </div>
                        <div className="fi">
                          <label>
                            Quantity
                          </label>
                          <input type="number" placeholder="e.g., 2 boxes" />
                        </div>
                        <div className="fi">
                          <label>
                            Priority
                          </label>
                          <select>
                            <option>
                              Routine — Next Port
                            </option>
                            <option>
                              Urgent — ASAP
                            </option>
                            <option>
                              Emergency
                            </option>
                          </select>
                        </div>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-paper-plane"></i>
                        Request from Shore
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['med'] ?? 0) === 2 ? ' active' : ''}`} id="med-2">
                      <h4 style={{ marginBottom: '12px' }}>
                        Record Medical Treatment
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Date & Time
                          </label>
                          <input type="datetime-local" />
                        </div>
                        <div className="fi">
                          <label>
                            Crew Member
                          </label>
                          <select>
                            <option>
                              Select crew...
                            </option>
                            <option>
                              Capt. V. Mehta
                            </option>
                            <option>
                              C/O S. Raghavan
                            </option>
                            <option>
                              2/O K. Tanaka
                            </option>
                            <option>
                              3/O R. Fernandez
                            </option>
                            <option>
                              AB Singh
                            </option>
                            <option>
                              AB Mendoza
                            </option>
                            <option>
                              Bosun Osei
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Case Type
                          </label>
                          <select>
                            <option>
                              Illness
                            </option>
                            <option>
                              Injury — Work Related
                            </option>
                            <option>
                              Injury — Non-Work
                            </option>
                            <option>
                              Dental
                            </option>
                            <option>
                              Skin Condition
                            </option>
                            <option>
                              Mental Health
                            </option>
                            <option>
                              Seasickness
                            </option>
                            <option>
                              Other
                            </option>
                          </select>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Complaint / Symptoms
                          </label>
                          <input type="text" placeholder="Describe symptoms..." />
                        </div>
                        <div className="fi">
                          <label>
                            Severity
                          </label>
                          <select>
                            <option>
                              Minor
                            </option>
                            <option>
                              Moderate
                            </option>
                            <option>
                              Serious
                            </option>
                            <option>
                              Critical — Evacuate
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Fit for Duty?
                          </label>
                          <select>
                            <option>
                              Yes — Full Duty
                            </option>
                            <option>
                              Yes — Light Duty
                            </option>
                            <option>
                              No — Off Duty
                            </option>
                            <option>
                              Medical Evacuation Required
                            </option>
                          </select>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Treatment Given
                          </label>
                          <textarea placeholder="Describe treatment provided..."></textarea>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Medication Administered
                          </label>
                          <textarea placeholder="List medications, dosage, frequency..."></textarea>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Follow-up Required?
                          </label>
                          <select>
                            <option>
                              No
                            </option>
                            <option>
                              Yes — On Board
                            </option>
                            <option>
                              Yes — Shore Medical Facility
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Telemedicine Consulted?
                          </label>
                          <select>
                            <option>
                              No
                            </option>
                            <option>
                              Yes
                            </option>
                            <option>
                              Pending
                            </option>
                          </select>
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button type="button" className="tbtn tbtn-p">
                          <i className="fa-solid fa-save"></i>
                          Save Record
                        </button>
                        <button type="button" className="tbtn tbtn-d">
                          <i className="fa-solid fa-phone"></i>
                          Request Telemedicine
                        </button>
                        <button type="button" className="tbtn tbtn-s">
                          Notify Shore Office
                        </button>
                      </div>
                    </div>
                    <div className={`tp${(activeTabs['med'] ?? 0) === 3 ? ' active' : ''}`} id="med-3">
                      <h4 style={{ marginBottom: '12px' }}>
                        Telemedicine Consultation Log
                      </h4>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Date
                          </th>
                          <th>
                            Crew
                          </th>
                          <th>
                            Issue
                          </th>
                          <th>
                            Doctor
                          </th>
                          <th>
                            Advice
                          </th>
                          <th>
                            Outcome
                          </th>
                        </tr>
                        <tr>
                          <td>
                            Apr 10
                          </td>
                          <td>
                            OS Alam
                          </td>
                          <td>
                            Persistent headaches
                          </td>
                          <td>
                            Dr. Patel — TMAS
                          </td>
                          <td>
                            Rest, hydration, monitor. Evacuate if worsens.
                          </td>
                          <td>
                            <span className="b gn">
                              Resolved
                            </span>
                          </td>
                        </tr>
                      </tbody></table>
                      <h4 style={{ marginTop: '16px' }}>
                        Request Telemedicine Consultation
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Patient
                          </label>
                          <select>
                            <option>
                              Select crew...
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Urgency
                          </label>
                          <select>
                            <option>
                              Routine
                            </option>
                            <option>
                              Urgent
                            </option>
                            <option>
                              Emergency
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Preferred Time
                          </label>
                          <input type="datetime-local" />
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Symptoms / Case Summary
                          </label>
                          <textarea placeholder="Describe the case for the telemedicine doctor..."></textarea>
                        </div>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-phone"></i>
                        Request Consultation
                      </button>
                    </div>
                  </div>
    </>
  );
};

export default MedicalScreen;
