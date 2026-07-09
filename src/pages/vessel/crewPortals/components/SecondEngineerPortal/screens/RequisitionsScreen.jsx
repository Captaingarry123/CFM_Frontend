import React from 'react';

const RequisitionsScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-file-invoice" style={{ color: 'var(--bl)' }}></i>
                  Requisitions
                </h3>
                <div className="ca">
                  <button className="btn btn-primary">
                    <i className="fa-solid fa-plus"></i>
                    New Requisition
                  </button>
                </div>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(activeTabs['rq'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0">
                  My Requisitions
                </button>
                <button type="button" className={`tb${(activeTabs['rq'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1">
                  Create New
                </button>
                <button type="button" className={`tb${(activeTabs['rq'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2">
                  Pending Approval
                </button>
                <button type="button" className={`tb${(activeTabs['rq'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3">
                  Delivered
                </button>
              </div>
              <div className={`tp${(activeTabs['rq'] ?? 0) === 0 ? ' active' : ''}`} id="rq-0">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Req #
                      </th>
                      <th>
                        Description
                      </th>
                      <th>
                        Category
                      </th>
                      <th>
                        Items
                      </th>
                      <th>
                        Submitted
                      </th>
                      <th>
                        Status
                      </th>
                      <th>
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        REQ-2847
                      </td>
                      <td>
                        ME Spares — Injectors & Rings
                      </td>
                      <td>
                        Critical Spares
                      </td>
                      <td>
                        4
                      </td>
                      <td>
                        8 Jun
                      </td>
                      <td>
                        <span className="status status-pending">
                          Awaiting C/E Approval
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        REQ-2843
                      </td>
                      <td>
                        Purifier Seal Kits
                      </td>
                      <td>
                        Spares
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        5 Jun
                      </td>
                      <td>
                        <span className="status status-good">
                          Approved — On Order
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          Track
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        REQ-2840
                      </td>
                      <td>
                        Engine Room Chemicals
                      </td>
                      <td>
                        Consumables
                      </td>
                      <td>
                        6
                      </td>
                      <td>
                        1 Jun
                      </td>
                      <td>
                        <span className="status status-info">
                          Shipped
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          Track
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        REQ-2835
                      </td>
                      <td>
                        Pump Mechanical Seals
                      </td>
                      <td>
                        Spares
                      </td>
                      <td>
                        3
                      </td>
                      <td>
                        28 May
                      </td>
                      <td>
                        <span className="status status-good">
                          Delivered
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(activeTabs['rq'] ?? 0) === 1 ? ' active' : ''}`} id="rq-1">
                <h4 style={{ marginBottom: '12px' }}>
                  New Requisition
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      Requisition Title
                    </label>
                    <input type="text" placeholder="Brief description" />
                  </div>
                  <div className="form-group">
                    <label>
                      Category
                    </label>
                    <select>
                      <option>
                        Critical Spares
                      </option>
                      <option>
                        General Spares
                      </option>
                      <option>
                        Consumables
                      </option>
                      <option>
                        Chemicals
                      </option>
                      <option>
                        Tools
                      </option>
                      <option>
                        Safety Equipment
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Priority
                    </label>
                    <select>
                      <option>
                        Urgent — Next Port
                      </option>
                      <option>
                        Normal — Next Supply
                      </option>
                      <option>
                        Low — Next Convenient
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Required By
                    </label>
                    <input type="date" />
                  </div>
                </div>
                <h4 style={{ margin: '16px 0 8px' }}>
                  Items
                </h4>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Part #
                      </th>
                      <th>
                        Description
                      </th>
                      <th>
                        Qty
                      </th>
                      <th>
                        Unit
                      </th>
                      <th>
                        Justification
                      </th>
                      <th>
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <input className="se-inline-input" type="text" placeholder="Part #" />
                      </td>
                      <td>
                        <input className="se-inline-input" type="text" placeholder="Description" />
                      </td>
                      <td>
                        <input className="se-inline-input" type="number" placeholder="0" />
                      </td>
                      <td>
                        <select className="se-inline-select">
                          <option>
                            pcs
                          </option>
                          <option>
                            sets
                          </option>
                          <option>
                            kg
                          </option>
                          <option>
                            L
                          </option>
                        </select>
                      </td>
                      <td>
                        <input className="se-inline-input" type="text" placeholder="Reason for request" />
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          Remove
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <button className="btn btn-sm btn-outline" style={{ marginTop: '8px' }}>
                  <i className="fa-solid fa-plus"></i>
                  Add Item
                </button>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    <i className="fa-solid fa-paper-plane"></i>
                    Submit to C/E
                  </button>
                  <button className="btn btn-outline">
                    Save Draft
                  </button>
                </div>
              </div>
              <div className={`tp${(activeTabs['rq'] ?? 0) === 2 ? ' active' : ''}`} id="rq-2">
                <div className="alert-box alert-info">
                  <i className="fa-solid fa-clock"></i>
                  1 requisition pending C/E approval
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Req #
                      </th>
                      <th>
                        Description
                      </th>
                      <th>
                        Items
                      </th>
                      <th>
                        Est. Cost
                      </th>
                      <th>
                        Submitted
                      </th>
                      <th>
                        Approver
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        REQ-2847
                      </td>
                      <td>
                        ME Spares — Injectors & Rings
                      </td>
                      <td>
                        4
                      </td>
                      <td>
                        $12,500
                      </td>
                      <td>
                        8 Jun
                      </td>
                      <td>
                        C/E
                      </td>
                      <td>
                        <span className="status status-pending">
                          Pending
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(activeTabs['rq'] ?? 0) === 3 ? ' active' : ''}`} id="rq-3">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Req #
                      </th>
                      <th>
                        Description
                      </th>
                      <th>
                        Delivered
                      </th>
                      <th>
                        Port
                      </th>
                      <th>
                        Items OK
                      </th>
                      <th>
                        Receipt
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        REQ-2835
                      </td>
                      <td>
                        Pump Mechanical Seals
                      </td>
                      <td>
                        5 Jun
                      </td>
                      <td>
                        Fujairah
                      </td>
                      <td>
                        3/3 ✓
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        REQ-2828
                      </td>
                      <td>
                        Boiler Chemicals
                      </td>
                      <td>
                        28 May
                      </td>
                      <td>
                        Colombo
                      </td>
                      <td>
                        4/4 ✓
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        REQ-2820
                      </td>
                      <td>
                        AE Injector Set + Gaskets
                      </td>
                      <td>
                        20 May
                      </td>
                      <td>
                        Colombo
                      </td>
                      <td>
                        5/5 ✓
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
    </>
  );
};

export default RequisitionsScreen;
