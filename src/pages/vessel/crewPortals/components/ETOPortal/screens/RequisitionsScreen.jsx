import React from 'react';

const RequisitionsScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-cart-shopping" style={{ color: 'var(--brand)' }}></i>
                  Requisitions
                </h3>
                <div className="ca">
                  <button className="btn btn-sm btn-primary">
                    <i className="fa-solid fa-plus"></i>
                    New Requisition
                  </button>
                </div>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(activeTabs['rq'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('rq', 0)}>
                  My Requisitions
                </button>
                <button type="button" className={`tb${(activeTabs['rq'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('rq', 1)}>
                  Create New
                </button>
                <button type="button" className={`tb${(activeTabs['rq'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('rq', 2)}>
                  Pending Approval
                </button>
                <button type="button" className={`tb${(activeTabs['rq'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('rq', 3)}>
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
                        Items
                      </th>
                      <th>
                        Est. Cost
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
                        REQ-EL-089
                      </td>
                      <td>
                        X-band radar magnetron + cal service
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        $4,500
                      </td>
                      <td>
                        8 Jun
                      </td>
                      <td>
                        <span className="status status-warning">
                          Approved â€” In Transit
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
                        REQ-EL-090
                      </td>
                      <td>
                        UPS batteries (12V 18Ah VRLA Ã—6)
                      </td>
                      <td>
                        6
                      </td>
                      <td>
                        $1,200
                      </td>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        <span className="status status-info">
                          Under Review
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
                        REQ-EL-091
                      </td>
                      <td>
                        ER vent fan motor (spare 45kW)
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        $3,800
                      </td>
                      <td>
                        13 Jun
                      </td>
                      <td>
                        <span className="status status-info">
                          Submitted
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
                  Create New Requisition
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      Requisition Title
                    </label>
                    <input type="text" placeholder="e.g., Navigation spares Q3" />
                  </div>
                  <div className="form-group">
                    <label>
                      Category
                    </label>
                    <select>
                      <option>
                        Electrical Spares
                      </option>
                      <option>
                        Electronic Spares
                      </option>
                      <option>
                        Consumables
                      </option>
                      <option>
                        Tools
                      </option>
                      <option>
                        Safety Equipment
                      </option>
                      <option>
                        IT Equipment
                      </option>
                    </select>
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
                        Urgent
                      </option>
                      <option>
                        Emergency
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Required By
                    </label>
                    <input type="date" />
                  </div>
                  <div className="form-group">
                    <label>
                      Delivery Port
                    </label>
                    <input type="text" placeholder="e.g., Busan" />
                  </div>
                  <div className="form-group">
                    <label>
                      Budget Code
                    </label>
                    <input type="text" placeholder="e.g., OPEX-EL-2024" />
                  </div>
                </div>
                <h4 style={{ margin: '16px 0 8px' }}>
                  Items
                </h4>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Item
                      </th>
                      <th>
                        Part #
                      </th>
                      <th>
                        Qty
                      </th>
                      <th>
                        Unit Price
                      </th>
                      <th>
                        Total
                      </th>
                      <th>
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td colSpan="6" style={{ textAlign: 'center', color: 'var(--text2)', padding: '20px' }}>
                        No items added yet. Click "Add Item" to start.
                      </td>
                    </tr>
                  </tbody>
                </table>
                <div className="form-actions">
                  <button className="btn btn-outline">
                    <i className="fa-solid fa-plus"></i>
                    Add Item
                  </button>
                  <button className="btn btn-primary">
                    <i className="fa-solid fa-paper-plane"></i>
                    Submit Requisition
                  </button>
                  <button className="btn btn-outline">
                    Save as Draft
                  </button>
                </div>
              </div>
              <div className={`tp${(activeTabs['rq'] ?? 0) === 2 ? ' active' : ''}`} id="rq-2">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Req #
                      </th>
                      <th>
                        From
                      </th>
                      <th>
                        Description
                      </th>
                      <th>
                        Items
                      </th>
                      <th>
                        Cost
                      </th>
                      <th>
                        Submitted
                      </th>
                      <th>
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        REQ-EL-090
                      </td>
                      <td>
                        ETO
                      </td>
                      <td>
                        UPS batteries
                      </td>
                      <td>
                        6
                      </td>
                      <td>
                        $1,200
                      </td>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          Review
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <div className="alert-box alert-info">
                  <i className="fa-solid fa-info-circle"></i>
                  Requisitions are submitted to C/E for approval, then forwarded to Superintendent / Purchasing.
                </div>
              </div>
              <div className={`tp${(activeTabs['rq'] ?? 0) === 3 ? ' active' : ''}`} id="rq-3">
                <div className="form-grid" style={{ marginBottom: '12px' }}>
                  <div className="form-group">
                    <label>
                      Period
                    </label>
                    <select>
                      <option>
                        Last 3 Months
                      </option>
                      <option>
                        Last 6 Months
                      </option>
                      <option>
                        This Year
                      </option>
                    </select>
                  </div>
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
                        Cost
                      </th>
                      <th>
                        Delivered
                      </th>
                      <th>
                        Port
                      </th>
                      <th>
                        Condition
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        REQ-EL-085
                      </td>
                      <td>
                        LED lighting spares
                      </td>
                      <td>
                        24
                      </td>
                      <td>
                        $890
                      </td>
                      <td>
                        5 Jun
                      </td>
                      <td>
                        Singapore
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        REQ-EL-082
                      </td>
                      <td>
                        PLC I/O modules (spare)
                      </td>
                      <td>
                        4
                      </td>
                      <td>
                        $2,200
                      </td>
                      <td>
                        28 May
                      </td>
                      <td>
                        Hong Kong
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        REQ-EL-078
                      </td>
                      <td>
                        ACB contact kits
                      </td>
                      <td>
                        5
                      </td>
                      <td>
                        $3,500
                      </td>
                      <td>
                        20 May
                      </td>
                      <td>
                        Shanghai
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
            </div>
    </>
  );
};

export default RequisitionsScreen;
