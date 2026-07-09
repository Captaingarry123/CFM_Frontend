import React from 'react';

const MedicalScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-kit-medical" style={{ color: 'var(--rd)' }}></i>
                    Medical Log
                  </h3>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(activeTabs['md'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('md', 0)}>
                    Medical Chest
                  </button>
                  <button type="button" className={`tb${(activeTabs['md'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('md', 1)}>
                    Treatment Log
                  </button>
                  <button type="button" className={`tb${(activeTabs['md'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('md', 2)}>
                    Medical Contacts
                  </button>
                </div>
                <div className={`tp${(activeTabs['md'] ?? 0) === 0 ? ' active' : ''}`} id="md-0">
                  <h4 style={{ marginBottom: '10px' }}>
                    Medical Chest Inventory
                  </h4>
                  <div className="info-bar" style={{ background: '#FFF3E0', borderColor: 'var(--am)' }}>
                    <i className="fa-solid fa-info-circle" style={{ color: 'var(--am)' }}></i>
                    C/O is responsible for maintaining the medical chest. Last inspection: 08 Jun 2026.
                  </div>
                  <table className="tbl">
                    <tr>
                      <th>
                        Category
                      </th>
                      <th>
                        Items
                      </th>
                      <th>
                        Qty
                      </th>
                      <th>
                        Expiry
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                    <tr>
                      <td>
                        Analgesics
                      </td>
                      <td>
                        Paracetamol 500mg
                      </td>
                      <td>
                        200 tabs
                      </td>
                      <td>
                        Mar 2028
                      </td>
                      <td>
                        <span className="b gn">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Antibiotics
                      </td>
                      <td>
                        Amoxicillin 500mg
                      </td>
                      <td>
                        100 caps
                      </td>
                      <td>
                        Jan 2027
                      </td>
                      <td>
                        <span className="b gn">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Dressings
                      </td>
                      <td>
                        Sterile gauze pads
                      </td>
                      <td>
                        50
                      </td>
                      <td>
                        Dec 2027
                      </td>
                      <td>
                        <span className="b gn">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Anti-seasickness
                      </td>
                      <td>
                        Cinnarizine 25mg
                      </td>
                      <td>
                        60 tabs
                      </td>
                      <td>
                        Sep 2026
                      </td>
                      <td>
                        <span className="b am">
                          Low
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Emergency
                      </td>
                      <td>
                        Adrenaline auto-injector
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        Nov 2026
                      </td>
                      <td>
                        <span className="b gn">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Oxygen
                      </td>
                      <td>
                        Medical O₂ cylinder
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        N/A
                      </td>
                      <td>
                        <span className="b gn">
                          Full
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(activeTabs['md'] ?? 0) === 1 ? ' active' : ''}`} id="md-1">
                  <h4 style={{ marginBottom: '10px' }}>
                    Treatment Log
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Patient
                      </th>
                      <th>
                        Complaint
                      </th>
                      <th>
                        Treatment
                      </th>
                      <th>
                        Outcome
                      </th>
                      <th>
                        Treated By
                      </th>
                    </tr>
                    <tr>
                      <td>
                        08 Jun
                      </td>
                      <td>
                        AB J. Santos
                      </td>
                      <td>
                        Headache
                      </td>
                      <td>
                        Paracetamol 500mg x 2
                      </td>
                      <td>
                        Recovered
                      </td>
                      <td>
                        C/O
                      </td>
                    </tr>
                    <tr>
                      <td>
                        18 May
                      </td>
                      <td>
                        OS D. Mensah
                      </td>
                      <td>
                        Hand abrasion (mooring)
                      </td>
                      <td>
                        Wound cleaned, dressed
                      </td>
                      <td>
                        Healed
                      </td>
                      <td>
                        C/O
                      </td>
                    </tr>
                  </table>
                  <h4 style={{ marginTop: '14px' }}>
                    New Treatment Entry
                  </h4>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Date
                      </label>
                      <input type="date" />
                    </div>
                    <div className="fi">
                      <label>
                        Patient
                      </label>
                      <select>
                        <option>
                          Select crew member...
                        </option>
                      </select>
                    </div>
                    <div className="fi">
                      <label>
                        Treated By
                      </label>
                      <input type="text" value="C/O S. Raghavan" />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Complaint
                      </label>
                      <textarea placeholder="Symptoms / complaint..."></textarea>
                    </div>
                    <div className="fi">
                      <label>
                        Treatment Given
                      </label>
                      <textarea placeholder="Medication, dosage, procedure..."></textarea>
                    </div>
                  </div>
                  <button className="tbtn tbtn-p" style={{ marginTop: '8px' }}>
                    <i className="fa-solid fa-save"></i>
                    Log Treatment
                  </button>
                </div>
                <div className={`tp${(activeTabs['md'] ?? 0) === 2 ? ' active' : ''}`} id="md-2">
                  <h4 style={{ marginBottom: '10px' }}>
                    Medical Contacts
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Service
                      </th>
                      <th>
                        Contact
                      </th>
                      <th>
                        Available
                      </th>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          TMAS (Telemedical Assistance)
                        </strong>
                      </td>
                      <td>
                        +39 06 5923 3333
                      </td>
                      <td>
                        24/7
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Company Medical Advisor
                        </strong>
                      </td>
                      <td>
                        +65 6789 0125
                      </td>
                      <td>
                        Office hours
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          P&I Medical
                        </strong>
                      </td>
                      <td>
                        +44 20 7234 5680
                      </td>
                      <td>
                        24/7
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Nearest RCC
                        </strong>
                      </td>
                      <td>
                        VHF Ch 16
                      </td>
                      <td>
                        24/7
                      </td>
                    </tr>
                  </table>
                </div>
              </div>
    </>
  );
};

export default MedicalScreen;
