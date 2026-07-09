import React from 'react';

const MedLockerScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-kit-medical" style={{ color: 'var(--rd)' }}></i>
                      Medical Locker
                    </h3>
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(activeTabs['ml'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('ml', 0)}>
                      Inventory
                    </button>
                    <button type="button" className={`tb${(activeTabs['ml'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('ml', 1)}>
                      Controlled Drugs
                    </button>
                    <button type="button" className={`tb${(activeTabs['ml'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('ml', 2)}>
                      Expiry Tracker
                    </button>
                    <button type="button" className={`tb${(activeTabs['ml'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('ml', 3)}>
                      Order / Requisition
                    </button>
                  </div>
                  <div className={`tp${(activeTabs['ml'] ?? 0) === 0 ? ' active' : ''}`} id="ml-0">
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Category
                          </th>
                          <th>
                            Item
                          </th>
                          <th>
                            Qty
                          </th>
                          <th>
                            Min Stock
                          </th>
                          <th>
                            Expiry
                          </th>
                          <th>
                            Status
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            First Aid
                          </td>
                          <td>
                            Bandages (assorted)
                          </td>
                          <td>
                            50
                          </td>
                          <td>
                            20
                          </td>
                          <td>
                            N/A
                          </td>
                          <td>
                            <span className="status status-good">
                              OK
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            First Aid
                          </td>
                          <td>
                            Adhesive dressings
                          </td>
                          <td>
                            100
                          </td>
                          <td>
                            40
                          </td>
                          <td>
                            Dec 2025
                          </td>
                          <td>
                            <span className="status status-good">
                              OK
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            First Aid
                          </td>
                          <td>
                            Burn dressings
                          </td>
                          <td>
                            15
                          </td>
                          <td>
                            10
                          </td>
                          <td>
                            Mar 2025
                          </td>
                          <td>
                            <span className="status status-good">
                              OK
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Medications
                          </td>
                          <td>
                            Paracetamol 500mg
                          </td>
                          <td>
                            200
                          </td>
                          <td>
                            100
                          </td>
                          <td>
                            Sep 2025
                          </td>
                          <td>
                            <span className="status status-good">
                              OK
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Medications
                          </td>
                          <td>
                            Ibuprofen 400mg
                          </td>
                          <td>
                            100
                          </td>
                          <td>
                            50
                          </td>
                          <td>
                            Jul 2025
                          </td>
                          <td>
                            <span className="status status-good">
                              OK
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Medications
                          </td>
                          <td>
                            Amoxicillin 500mg
                          </td>
                          <td>
                            60
                          </td>
                          <td>
                            30
                          </td>
                          <td>
                            Aug 2025
                          </td>
                          <td>
                            <span className="status status-good">
                              OK
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Medications
                          </td>
                          <td>
                            Seasickness tablets
                          </td>
                          <td>
                            150
                          </td>
                          <td>
                            50
                          </td>
                          <td>
                            Dec 2025
                          </td>
                          <td>
                            <span className="status status-good">
                              OK
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Equipment
                          </td>
                          <td>
                            Disposable gloves (pairs)
                          </td>
                          <td>
                            80
                          </td>
                          <td>
                            40
                          </td>
                          <td>
                            N/A
                          </td>
                          <td>
                            <span className="status status-good">
                              OK
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Equipment
                          </td>
                          <td>
                            Splints
                          </td>
                          <td>
                            6
                          </td>
                          <td>
                            4
                          </td>
                          <td>
                            N/A
                          </td>
                          <td>
                            <span className="status status-good">
                              OK
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Equipment
                          </td>
                          <td>
                            Cervical collars
                          </td>
                          <td>
                            3
                          </td>
                          <td>
                            2
                          </td>
                          <td>
                            N/A
                          </td>
                          <td>
                            <span className="status status-good">
                              OK
                            </span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className={`tp${(activeTabs['ml'] ?? 0) === 1 ? ' active' : ''}`} id="ml-1">
                    <div className="alert-box alert-danger">
                      <i className="fa-solid fa-lock"></i>
                      <strong>
                        Controlled Drugs Register:
                      </strong>
                      Access restricted to Master and 2/O. All administrations must be recorded with witness signature.
                    </div>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Drug
                          </th>
                          <th>
                            Category
                          </th>
                          <th>
                            Qty
                          </th>
                          <th>
                            Expiry
                          </th>
                          <th>
                            Last Verified
                          </th>
                          <th>
                            Status
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            Morphine 10mg/ml
                          </td>
                          <td>
                            Schedule II
                          </td>
                          <td>
                            5 ampoules
                          </td>
                          <td>
                            Jun 2025
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            <span className="status status-good">
                              Verified
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Diazepam 10mg
                          </td>
                          <td>
                            Schedule IV
                          </td>
                          <td>
                            10 tablets
                          </td>
                          <td>
                            Sep 2025
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            <span className="status status-good">
                              Verified
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Codeine 30mg
                          </td>
                          <td>
                            Schedule II
                          </td>
                          <td>
                            20 tablets
                          </td>
                          <td>
                            Mar 2025
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            <span className="status status-good">
                              Verified
                            </span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                    <h4 style={{ margin: '16px 0 10px' }}>
                      Record Administration
                    </h4>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Drug
                        </label>
                        <select>
                          <option>
                            Morphine 10mg/ml
                          </option>
                          <option>
                            Diazepam 10mg
                          </option>
                          <option>
                            Codeine 30mg
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Quantity Used
                        </label>
                        <input type="number" placeholder="e.g., 1" />
                      </div>
                      <div className="form-group">
                        <label>
                          Patient Name
                        </label>
                        <input type="text" placeholder="Crew member name" />
                      </div>
                      <div className="form-group">
                        <label>
                          Reason
                        </label>
                        <textarea placeholder="Medical reason for administration..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Administered By
                        </label>
                        <input type="text" defaultValue="2/O" />
                      </div>
                      <div className="form-group">
                        <label>
                          Witness
                        </label>
                        <input type="text" placeholder="Witness name (required)" />
                      </div>
                      <div className="form-group">
                        <label>
                          Date / Time
                        </label>
                        <input type="datetime-local" />
                      </div>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-danger">
                        <i className="fa-solid fa-syringe"></i>
                        Record Administration
                      </button>
                    </div>
                  </div>
                  <div className={`tp${(activeTabs['ml'] ?? 0) === 2 ? ' active' : ''}`} id="ml-2">
                    <div className="alert-box alert-warning">
                      <i className="fa-solid fa-clock"></i>
                      <strong>
                        Expiry Alert:
                      </strong>
                      0 items expiring within 30 days. Next expiry: Burn dressings — Mar 2025.
                    </div>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Item
                          </th>
                          <th>
                            Expiry
                          </th>
                          <th>
                            Qty
                          </th>
                          <th>
                            Days Remaining
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            Burn dressings
                          </td>
                          <td>
                            Mar 2025
                          </td>
                          <td>
                            15
                          </td>
                          <td>
                            270
                          </td>
                          <td>
                            <span className="status status-good">
                              OK
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Morphine 10mg/ml
                          </td>
                          <td>
                            Jun 2025
                          </td>
                          <td>
                            5
                          </td>
                          <td>
                            365
                          </td>
                          <td>
                            <span className="status status-good">
                              OK
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Ibuprofen 400mg
                          </td>
                          <td>
                            Jul 2025
                          </td>
                          <td>
                            100
                          </td>
                          <td>
                            395
                          </td>
                          <td>
                            <span className="status status-good">
                              OK
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Amoxicillin 500mg
                          </td>
                          <td>
                            Aug 2025
                          </td>
                          <td>
                            60
                          </td>
                          <td>
                            425
                          </td>
                          <td>
                            <span className="status status-good">
                              OK
                            </span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className={`tp${(activeTabs['ml'] ?? 0) === 3 ? ' active' : ''}`} id="ml-3">
                    <h4 style={{ margin: '0 0 10px' }}>
                      Submit Medical Stores Requisition
                    </h4>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Item Required
                        </label>
                        <input type="text" placeholder="e.g., Paracetamol 500mg" />
                      </div>
                      <div className="form-group">
                        <label>
                          Quantity
                        </label>
                        <input type="number" placeholder="e.g., 100" />
                      </div>
                      <div className="form-group">
                        <label>
                          Priority
                        </label>
                        <select>
                          <option>
                            Routine
                          </option>
                          <option>
                            Urgent — Next Port
                          </option>
                          <option>
                            Emergency — Immediate
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Reason
                        </label>
                        <select>
                          <option>
                            Stock replenishment
                          </option>
                          <option>
                            Expired — replacement
                          </option>
                          <option>
                            Additional requirement
                          </option>
                          <option>
                            Damaged — replacement
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Preferred Port of Delivery
                        </label>
                        <input type="text" placeholder="e.g., Busan" />
                      </div>
                      <div className="form-group">
                        <label>
                          Remarks
                        </label>
                        <textarea placeholder="Additional notes..."></textarea>
                      </div>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-paper-plane"></i>
                        Submit Requisition
                      </button>
                    </div>
                  </div>
                </div>
    </>
  );
};

export default MedLockerScreen;
