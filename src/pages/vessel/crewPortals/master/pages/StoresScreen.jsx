import React from 'react';

const StoresScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-boxes-stacked" style={{ color: 'var(--cy)' }}></i>
                        Stores & Provisions
                      </h3>
                      <div className="ca">
                        <button type="button" className="tbtn tbtn-p tbtn-sm">
                          <i className="fa-solid fa-plus"></i>
                          New Requisition
                        </button>
                      </div>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(activeTabs['str'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('str', 0)}>
                        Requisitions
                      </button>
                      <button type="button" className={`tb${(activeTabs['str'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('str', 1)}>
                        Provision Status
                      </button>
                      <button type="button" className={`tb${(activeTabs['str'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('str', 2)}>
                        Spare Parts
                      </button>
                      <button type="button" className={`tb${(activeTabs['str'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('str', 3)}>
                        Submit Requisition
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['str'] ?? 0) === 0 ? ' active' : ''}`} id="str-0">
                      <h4 style={{ marginBottom: '12px' }}>
                        Active Requisitions
                      </h4>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Req #
                          </th>
                          <th>
                            Type
                          </th>
                          <th>
                            Items
                          </th>
                          <th>
                            Submitted
                          </th>
                          <th>
                            For Port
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
                            REQ-2026-045
                          </td>
                          <td>
                            Provisions
                          </td>
                          <td>
                            Fresh vegetables, fruits, meat
                          </td>
                          <td>
                            Jun 1
                          </td>
                          <td>
                            Fujairah
                          </td>
                          <td>
                            <span className="b gn">
                              Confirmed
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
                            REQ-2026-044
                          </td>
                          <td>
                            Spare Parts
                          </td>
                          <td>
                            FO purifier bowl gaskets
                          </td>
                          <td>
                            May 28
                          </td>
                          <td>
                            Fujairah
                          </td>
                          <td>
                            <span className="b gn">
                              Delivered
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
                            REQ-2026-043
                          </td>
                          <td>
                            Deck Stores
                          </td>
                          <td>
                            Paint, ropes, shackles
                          </td>
                          <td>
                            May 25
                          </td>
                          <td>
                            Fujairah
                          </td>
                          <td>
                            <span className="b yl">
                              Processing
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              Track
                            </button>
                          </td>
                        </tr>
                      </tbody></table>
                      <h4 style={{ marginTop: '16px' }}>
                        Quick Requisition Action
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Requisition
                          </label>
                          <select>
                            <option>
                              REQ-045 — Provisions
                            </option>
                            <option>
                              REQ-044 — Spare Parts
                            </option>
                            <option>
                              REQ-043 — Deck Stores
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Action
                          </label>
                          <select>
                            <option>
                              Track Status
                            </option>
                            <option>
                              Confirm Receipt
                            </option>
                            <option>
                              Report Discrepancy
                            </option>
                            <option>
                              Cancel
                            </option>
                          </select>
                        </div>
                      </div>
                      <button type="button" className="tbtn tbtn-s">
                        <i className="fa-solid fa-check"></i>
                        Process
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['str'] ?? 0) === 1 ? ' active' : ''}`} id="str-1">
                      <h4 style={{ marginBottom: '12px' }}>
                        Provision Status
                      </h4>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Category
                          </th>
                          <th>
                            Stock Level
                          </th>
                          <th>
                            Days Remaining
                          </th>
                          <th>
                            Status
                          </th>
                        </tr>
                        <tr>
                          <td>
                            Dry Provisions (Rice, Flour, etc.)
                          </td>
                          <td>
                            Adequate
                          </td>
                          <td>
                            45+ days
                          </td>
                          <td>
                            <span className="b gn">
                              Good
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Fresh Vegetables
                          </td>
                          <td>
                            Low
                          </td>
                          <td>
                            3 days
                          </td>
                          <td>
                            <span className="b yl">
                              Order Placed
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Fresh Fruits
                          </td>
                          <td>
                            Low
                          </td>
                          <td>
                            2 days
                          </td>
                          <td>
                            <span className="b yl">
                              Order Placed
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Meat / Poultry
                          </td>
                          <td>
                            Adequate
                          </td>
                          <td>
                            20 days
                          </td>
                          <td>
                            <span className="b gn">
                              Good
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Dairy Products
                          </td>
                          <td>
                            Adequate
                          </td>
                          <td>
                            10 days
                          </td>
                          <td>
                            <span className="b gn">
                              Good
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Cleaning Supplies
                          </td>
                          <td>
                            Adequate
                          </td>
                          <td>
                            30+ days
                          </td>
                          <td>
                            <span className="b gn">
                              Good
                            </span>
                          </td>
                        </tr>
                      </tbody></table>
                    </div>
                    <div className={`tp${(activeTabs['str'] ?? 0) === 2 ? ' active' : ''}`} id="str-2">
                      <h4 style={{ marginBottom: '12px' }}>
                        Critical Spare Parts Status
                      </h4>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Equipment
                          </th>
                          <th>
                            Part
                          </th>
                          <th>
                            Stock
                          </th>
                          <th>
                            Min Qty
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
                            Main Engine
                          </td>
                          <td>
                            Cylinder liner
                          </td>
                          <td>
                            1
                          </td>
                          <td>
                            1
                          </td>
                          <td>
                            <span className="b yl">
                              At Minimum
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-p tbtn-sm">
                              Order
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            FO Purifier
                          </td>
                          <td>
                            Bowl gasket set
                          </td>
                          <td>
                            2
                          </td>
                          <td>
                            1
                          </td>
                          <td>
                            <span className="b gn">
                              OK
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
                            Cargo Pump
                          </td>
                          <td>
                            Mechanical seal
                          </td>
                          <td>
                            2
                          </td>
                          <td>
                            2
                          </td>
                          <td>
                            <span className="b yl">
                              At Minimum
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-p tbtn-sm">
                              Order
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Emergency Generator
                          </td>
                          <td>
                            Injector nozzle
                          </td>
                          <td>
                            1
                          </td>
                          <td>
                            1
                          </td>
                          <td>
                            <span className="b yl">
                              At Minimum
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-p tbtn-sm">
                              Order
                            </button>
                          </td>
                        </tr>
                      </tbody></table>
                      <h4 style={{ marginTop: '16px' }}>
                        Quick Spare Part Order
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Part
                          </label>
                          <select>
                            <option>
                              ME Cylinder liner — At Minimum
                            </option>
                            <option>
                              Cargo Pump mechanical seal — At Minimum
                            </option>
                            <option>
                              Emergency Gen injector nozzle — At Minimum
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Qty Required
                          </label>
                          <input type="number" defaultValue="1" />
                        </div>
                        <div className="fi">
                          <label>
                            Required At
                          </label>
                          <input type="text" placeholder="Port name" />
                        </div>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-cart-plus"></i>
                        Order from Shore
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['str'] ?? 0) === 3 ? ' active' : ''}`} id="str-3">
                      <h4 style={{ marginBottom: '12px' }}>
                        Submit New Requisition
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Requisition Type
                          </label>
                          <select>
                            <option>
                              Provisions — Fresh
                            </option>
                            <option>
                              Provisions — Dry/Frozen
                            </option>
                            <option>
                              Deck Stores
                            </option>
                            <option>
                              Engine Stores
                            </option>
                            <option>
                              Spare Parts
                            </option>
                            <option>
                              Safety Equipment
                            </option>
                            <option>
                              Medical Supplies
                            </option>
                            <option>
                              Stationery / Office
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Required At Port
                          </label>
                          <input type="text" placeholder="e.g., Fujairah" />
                        </div>
                        <div className="fi">
                          <label>
                            Required By Date
                          </label>
                          <input type="date" />
                        </div>
                        <div className="fi">
                          <label>
                            Priority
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
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Items Required
                          </label>
                          <textarea rows="4" placeholder="List items with quantities:
            1. Item — Qty — Unit
            2. Item — Qty — Unit
            3. ..."></textarea>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Justification
                          </label>
                          <textarea placeholder="Reason for requisition..."></textarea>
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button type="button" className="tbtn tbtn-p">
                          <i className="fa-solid fa-paper-plane"></i>
                          Submit to Shore
                        </button>
                        <button type="button" className="tbtn tbtn-s">
                          Save Draft
                        </button>
                      </div>
                    </div>
                  </div>
    </>
  );
};

export default StoresScreen;
