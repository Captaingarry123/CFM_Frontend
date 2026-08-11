import React from 'react';

const RequisitionsScreen = ({ portalHandlers }) => {
  const { activeTabs, onOpenModal } = portalHandlers;

  return (
    <>
<div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-file-invoice" style={{ color: 'var(--bl)' }}></i>
                  Requisitions
                </h3>
                <div className="ca">
                  <button type="button" className="btn btn-primary" onClick={() => onOpenModal('modal-new-requisition')}>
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
                  Pending Approval
                </button>
                <button type="button" className={`tb${(activeTabs['rq'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2">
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
              <div className={`tp${(activeTabs['rq'] ?? 0) === 2 ? ' active' : ''}`} id="rq-2">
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
