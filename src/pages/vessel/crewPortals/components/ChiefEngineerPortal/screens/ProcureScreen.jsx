import React from 'react';

const ProcureScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-cart-shopping" style={{ color: 'var(--brand)' }}></i>
                        Procurement
                      </h3>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(activeTabs['pr'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('pr', 0)}>
                        Requisitions
                      </button>
                      <button type="button" className={`tb${(activeTabs['pr'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('pr', 1)}>
                        Create Requisition
                      </button>
                      <button type="button" className={`tb${(activeTabs['pr'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('pr', 2)}>
                        Order Tracking
                      </button>
                      <button type="button" className={`tb${(activeTabs['pr'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('pr', 3)}>
                        Budget Overview
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['pr'] ?? 0) === 0 ? ' active' : ''}`} id="pr-0">
                      <div className="section-title">
                        <i className="fa-solid fa-cart-shopping"></i>
                        Open Requisitions
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Req #
                            </th>
                            <th>
                              Date
                            </th>
                            <th>
                              Description
                            </th>
                            <th>
                              Priority
                            </th>
                            <th>
                              Est. Cost
                            </th>
                            <th>
                              Status
                            </th>
                            <th>
                              Actions
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              REQ-2026-0234
                            </td>
                            <td>
                              06 Jun
                            </td>
                            <td>
                              FO Separator #2 — Bowl gasket kit + O-rings
                            </td>
                            <td>
                              <span className="sts sts-r">
                                Urgent
                              </span>
                            </td>
                            <td>
                              $4,200
                            </td>
                            <td>
                              <span className="sts sts-y">
                                Awaiting Shore Approval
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
                              REQ-2026-0231
                            </td>
                            <td>
                              02 Jun
                            </td>
                            <td>
                              ME T/C bearing replacement kit (ME-TC-BRG-001)
                            </td>
                            <td>
                              <span className="sts sts-r">
                                High
                              </span>
                            </td>
                            <td>
                              $12,800
                            </td>
                            <td>
                              <span className="sts sts-y">
                                Quoted — Pending Approval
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
                              REQ-2026-0228
                            </td>
                            <td>
                              28 May
                            </td>
                            <td>
                              Air compressor #1 — valve service kit
                            </td>
                            <td>
                              <span className="sts sts-y">
                                Normal
                              </span>
                            </td>
                            <td>
                              $1,650
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Approved — On Order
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
                              REQ-2026-0225
                            </td>
                            <td>
                              22 May
                            </td>
                            <td>
                              Boiler flame eye sensor (replacement)
                            </td>
                            <td>
                              <span className="sts sts-y">
                                Normal
                              </span>
                            </td>
                            <td>
                              $890
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Delivered (ETA Fujairah)
                              </span>
                            </td>
                            <td>
                              <button type="button" className="tbtn tbtn-s tbtn-sm">
                                View
                              </button>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div className={`tp${(activeTabs['pr'] ?? 0) === 1 ? ' active' : ''}`} id="pr-1">
                      <div className="section-title">
                        <i className="fa-solid fa-file-circle-plus"></i>
                        Create Requisition
                      </div>
                      <div className="fg-row">
                        <div className="fg">
                          <label>
                            Requisition Number
                          </label>
                          <input type="text" value="REQ-2026-0235" readOnly />
                        </div>
                        <div className="fg">
                          <label>
                            Priority
                            <span className="req">
                              *
                            </span>
                          </label>
                          <select>
                            <option>
                              Normal
                            </option>
                            <option>
                              High
                            </option>
                            <option>
                              Urgent — Safety Critical
                            </option>
                          </select>
                        </div>
                      </div>
                      <div className="fg-row">
                        <div className="fg">
                          <label>
                            Department
                          </label>
                          <select>
                            <option>
                              Engine
                            </option>
                            <option>
                              Deck
                            </option>
                            <option>
                              Catering
                            </option>
                          </select>
                        </div>
                        <div className="fg">
                          <label>
                            Linked WO / Defect
                          </label>
                          <input type="text" placeholder="e.g. CDX/JOB/202606-0087" />
                        </div>
                      </div>
                      <div className="sub-title">
                        Line Items
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              #
                            </th>
                            <th>
                              Part / Description
                            </th>
                            <th>
                              Part No.
                            </th>
                            <th>
                              Qty
                            </th>
                            <th>
                              Unit
                            </th>
                            <th>
                              Est. Unit Price
                            </th>
                            <th>
                              Total
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              1
                            </td>
                            <td>
                              <input type="text" placeholder="Item description" style={{ width: '200px' }} />
                            </td>
                            <td>
                              <input type="text" placeholder="Maker P/N" style={{ width: '100px' }} />
                            </td>
                            <td>
                              <input type="number" style={{ width: '50px' }} value="1" />
                            </td>
                            <td>
                              <select style={{ width: '60px' }}>
                                <option>
                                  PC
                                </option>
                                <option>
                                  SET
                                </option>
                                <option>
                                  LTR
                                </option>
                                <option>
                                  KG
                                </option>
                              </select>
                            </td>
                            <td>
                              <input type="number" style={{ width: '80px' }} step="0.01" />
                            </td>
                            <td>
                              —
                            </td>
                          </tr>
                          <tr>
                            <td>
                              2
                            </td>
                            <td>
                              <input type="text" placeholder="Item description" style={{ width: '200px' }} />
                            </td>
                            <td>
                              <input type="text" placeholder="Maker P/N" style={{ width: '100px' }} />
                            </td>
                            <td>
                              <input type="number" style={{ width: '50px' }} value="1" />
                            </td>
                            <td>
                              <select style={{ width: '60px' }}>
                                <option>
                                  PC
                                </option>
                                <option>
                                  SET
                                </option>
                                <option>
                                  LTR
                                </option>
                                <option>
                                  KG
                                </option>
                              </select>
                            </td>
                            <td>
                              <input type="number" style={{ width: '80px' }} step="0.01" />
                            </td>
                            <td>
                              —
                            </td>
                          </tr>
                          <tr>
                            <td>
                              3
                            </td>
                            <td>
                              <input type="text" placeholder="Item description" style={{ width: '200px' }} />
                            </td>
                            <td>
                              <input type="text" placeholder="Maker P/N" style={{ width: '100px' }} />
                            </td>
                            <td>
                              <input type="number" style={{ width: '50px' }} value="1" />
                            </td>
                            <td>
                              <select style={{ width: '60px' }}>
                                <option>
                                  PC
                                </option>
                                <option>
                                  SET
                                </option>
                                <option>
                                  LTR
                                </option>
                                <option>
                                  KG
                                </option>
                              </select>
                            </td>
                            <td>
                              <input type="number" style={{ width: '80px' }} step="0.01" />
                            </td>
                            <td>
                              —
                            </td>
                          </tr>
                        </tbody>
                      </table>
                      <button type="button" className="tbtn tbtn-s tbtn-sm" style={{ marginTop: '8px' }}>
                        <i className="fa-solid fa-plus"></i>
                        Add Line
                      </button>
                      <div className="fg" style={{ marginTop: '12px' }}>
                        <label>
                          Justification / Remarks
                        </label>
                        <textarea placeholder="Why is this item needed? Link to PM schedule, defect, or safety requirement..."></textarea>
                      </div>
                      <div className="fg">
                        <label>
                          Preferred Delivery Port
                        </label>
                        <input type="text" placeholder="e.g. Fujairah (ETA 12 Jun)" />
                      </div>
                      <button type="button" className="tbtn tbtn-p" style={{ marginTop: '12px' }}>
                        <i className="fa-solid fa-paper-plane"></i>
                        Submit Requisition
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['pr'] ?? 0) === 2 ? ' active' : ''}`} id="pr-2">
                      <div className="section-title">
                        <i className="fa-solid fa-truck"></i>
                        Order Tracking
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              PO #
                            </th>
                            <th>
                              Supplier
                            </th>
                            <th>
                              Items
                            </th>
                            <th>
                              Value
                            </th>
                            <th>
                              Order Date
                            </th>
                            <th>
                              Delivery Port
                            </th>
                            <th>
                              ETA
                            </th>
                            <th>
                              Status
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              PO-2026-0198
                            </td>
                            <td>
                              Alfa Laval Singapore
                            </td>
                            <td>
                              FO Sep bowl gasket kit
                            </td>
                            <td>
                              $4,200
                            </td>
                            <td>
                              06 Jun
                            </td>
                            <td>
                              Fujairah
                            </td>
                            <td>
                              11 Jun
                            </td>
                            <td>
                              <span className="sts sts-y">
                                Shipping
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              PO-2026-0195
                            </td>
                            <td>
                              Sperre Marine
                            </td>
                            <td>
                              Compressor valve service kit
                            </td>
                            <td>
                              $1,650
                            </td>
                            <td>
                              01 Jun
                            </td>
                            <td>
                              Fujairah
                            </td>
                            <td>
                              10 Jun
                            </td>
                            <td>
                              <span className="sts sts-g">
                                In Transit
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              PO-2026-0192
                            </td>
                            <td>
                              Saacke Marine
                            </td>
                            <td>
                              Flame eye sensor UV type
                            </td>
                            <td>
                              $890
                            </td>
                            <td>
                              25 May
                            </td>
                            <td>
                              Fujairah
                            </td>
                            <td>
                              12 Jun
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Confirmed
                              </span>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div className={`tp${(activeTabs['pr'] ?? 0) === 3 ? ' active' : ''}`} id="pr-3">
                      <div className="section-title">
                        <i className="fa-solid fa-chart-pie"></i>
                        Engine Department Budget — 2026
                      </div>
                      <div className="kpi-grid">
                        <div className="kpi">
                          <div className="kpi-label">
                            Annual Budget
                          </div>
                          <div className="kpi-val">
                            $320,000
                          </div>
                          <div className="kpi-sub">
                            Spares, stores, maintenance
                          </div>
                        </div>
                        <div className="kpi kpi-ok">
                          <div className="kpi-label">
                            Spent YTD
                          </div>
                          <div className="kpi-val">
                            $142,800
                          </div>
                          <div className="kpi-sub">
                            44.6% of annual
                          </div>
                        </div>
                        <div className="kpi kpi-info">
                          <div className="kpi-label">
                            Committed
                          </div>
                          <div className="kpi-val">
                            $19,540
                          </div>
                          <div className="kpi-sub">
                            Open POs + approved REQs
                          </div>
                        </div>
                        <div className="kpi kpi-ok">
                          <div className="kpi-label">
                            Available
                          </div>
                          <div className="kpi-val">
                            $157,660
                          </div>
                          <div className="kpi-sub">
                            49.3% remaining
                          </div>
                        </div>
                      </div>
                      <div className="sub-title">
                        Spend by Category
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Category
                            </th>
                            <th>
                              Budget
                            </th>
                            <th>
                              Spent
                            </th>
                            <th>
                              %
                            </th>
                            <th>
                              Status
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              ME Spares
                            </td>
                            <td>
                              $120,000
                            </td>
                            <td>
                              $48,200
                            </td>
                            <td>
                              40%
                            </td>
                            <td>
                              <span className="sts sts-g">
                                On Track
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              AE Spares
                            </td>
                            <td>
                              $65,000
                            </td>
                            <td>
                              $32,400
                            </td>
                            <td>
                              50%
                            </td>
                            <td>
                              <span className="sts sts-g">
                                On Track
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Separator / Purifier
                            </td>
                            <td>
                              $25,000
                            </td>
                            <td>
                              $14,200
                            </td>
                            <td>
                              57%
                            </td>
                            <td>
                              <span className="sts sts-y">
                                Slightly Over
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Safety Equipment
                            </td>
                            <td>
                              $30,000
                            </td>
                            <td>
                              $12,800
                            </td>
                            <td>
                              43%
                            </td>
                            <td>
                              <span className="sts sts-g">
                                On Track
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Lub Oil & Chemicals
                            </td>
                            <td>
                              $45,000
                            </td>
                            <td>
                              $22,400
                            </td>
                            <td>
                              50%
                            </td>
                            <td>
                              <span className="sts sts-g">
                                On Track
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              General Stores
                            </td>
                            <td>
                              $35,000
                            </td>
                            <td>
                              $12,800
                            </td>
                            <td>
                              37%
                            </td>
                            <td>
                              <span className="sts sts-g">
                                On Track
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

export default ProcureScreen;
