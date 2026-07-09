import React from 'react';

const StoresScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-warehouse" style={{ color: 'var(--am)' }}></i>
                    Stores & Inventory
                  </h3>
                  <div className="ca">
                    <button className="tbtn tbtn-p tbtn-sm">
                      <i className="fa-solid fa-plus"></i>
                      New Requisition
                    </button>
                  </div>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(activeTabs['si'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('si', 0)}>
                    Deck Stores
                  </button>
                  <button type="button" className={`tb${(activeTabs['si'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('si', 1)}>
                    Requisition
                  </button>
                  <button type="button" className={`tb${(activeTabs['si'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('si', 2)}>
                    Received Stores Log
                  </button>
                </div>
                <div className={`tp${(activeTabs['si'] ?? 0) === 0 ? ' active' : ''}`} id="si-0">
                  <h4 style={{ marginBottom: '10px' }}>
                    Deck Store Inventory
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Item
                      </th>
                      <th>
                        Category
                      </th>
                      <th>
                        Stock
                      </th>
                      <th>
                        Min Level
                      </th>
                      <th>
                        Unit
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                    <tr>
                      <td>
                        Mooring rope — HMPE 220m
                      </td>
                      <td>
                        Mooring
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        Coil
                      </td>
                      <td>
                        <span className="b gn">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Wire rope — 16mm
                      </td>
                      <td>
                        Rigging
                      </td>
                      <td>
                        150
                      </td>
                      <td>
                        100
                      </td>
                      <td>
                        m
                      </td>
                      <td>
                        <span className="b gn">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Shackles — assorted
                      </td>
                      <td>
                        Rigging
                      </td>
                      <td>
                        24
                      </td>
                      <td>
                        12
                      </td>
                      <td>
                        pcs
                      </td>
                      <td>
                        <span className="b gn">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Anti-corrosive primer
                      </td>
                      <td>
                        Paint
                      </td>
                      <td>
                        120
                      </td>
                      <td>
                        50
                      </td>
                      <td>
                        L
                      </td>
                      <td>
                        <span className="b gn">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Topcoat white
                      </td>
                      <td>
                        Paint
                      </td>
                      <td>
                        45
                      </td>
                      <td>
                        40
                      </td>
                      <td>
                        L
                      </td>
                      <td>
                        <span className="b am">
                          Low
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Welding rods — 3.2mm
                      </td>
                      <td>
                        Workshop
                      </td>
                      <td>
                        15
                      </td>
                      <td>
                        10
                      </td>
                      <td>
                        kg
                      </td>
                      <td>
                        <span className="b gn">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        PPE — hard hats
                      </td>
                      <td>
                        Safety
                      </td>
                      <td>
                        8
                      </td>
                      <td>
                        6
                      </td>
                      <td>
                        pcs
                      </td>
                      <td>
                        <span className="b gn">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        PPE — safety gloves
                      </td>
                      <td>
                        Safety
                      </td>
                      <td>
                        20
                      </td>
                      <td>
                        12
                      </td>
                      <td>
                        pairs
                      </td>
                      <td>
                        <span className="b gn">
                          OK
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(activeTabs['si'] ?? 0) === 1 ? ' active' : ''}`} id="si-1">
                  <h4 style={{ marginBottom: '10px' }}>
                    New Requisition
                  </h4>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Requisition Type
                      </label>
                      <select>
                        <option>
                          Deck Stores
                        </option>
                        <option>
                          Safety Equipment
                        </option>
                        <option>
                          Paint & Chemicals
                        </option>
                        <option>
                          Mooring Equipment
                        </option>
                        <option>
                          Navigation Stores
                        </option>
                      </select>
                    </div>
                    <div className="fi">
                      <label>
                        Priority
                      </label>
                      <select>
                        <option>
                          Normal
                        </option>
                        <option>
                          Urgent
                        </option>
                        <option>
                          Critical
                        </option>
                      </select>
                    </div>
                    <div className="fi">
                      <label>
                        Required By Port
                      </label>
                      <input type="text" placeholder="e.g., Rotterdam" />
                    </div>
                  </div>
                  <h4 style={{ marginTop: '12px', marginBottom: '8px' }}>
                    Items
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Item Description
                      </th>
                      <th>
                        Part No. / Spec
                      </th>
                      <th>
                        Qty
                      </th>
                      <th>
                        Unit
                      </th>
                    </tr>
                    <tr>
                      <td>
                        <input type="text" placeholder="Item 1" />
                      </td>
                      <td>
                        <input type="text" placeholder="" />
                      </td>
                      <td>
                        <input type="number" style={{ width: '60px' }} />
                      </td>
                      <td>
                        <input type="text" placeholder="pcs" style={{ width: '60px' }} />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <input type="text" placeholder="Item 2" />
                      </td>
                      <td>
                        <input type="text" placeholder="" />
                      </td>
                      <td>
                        <input type="number" style={{ width: '60px' }} />
                      </td>
                      <td>
                        <input type="text" placeholder="" style={{ width: '60px' }} />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <input type="text" placeholder="Item 3" />
                      </td>
                      <td>
                        <input type="text" placeholder="" />
                      </td>
                      <td>
                        <input type="number" style={{ width: '60px' }} />
                      </td>
                      <td>
                        <input type="text" placeholder="" style={{ width: '60px' }} />
                      </td>
                    </tr>
                  </table>
                  <div className="form-row">
                    <div className="fi" style={{ gridColumn: '1/-1' }}>
                      <label>
                        Justification / Remarks
                      </label>
                      <textarea placeholder="Reason for requisition..."></textarea>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
                    <button className="tbtn tbtn-p">
                      <i className="fa-solid fa-paper-plane"></i>
                      Submit Requisition
                    </button>
                    <button className="tbtn tbtn-s">
                      <i className="fa-solid fa-save"></i>
                      Save Draft
                    </button>
                  </div>
                </div>
                <div className={`tp${(activeTabs['si'] ?? 0) === 2 ? ' active' : ''}`} id="si-2">
                  <h4 style={{ marginBottom: '10px' }}>
                    Received Stores Log
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Port
                      </th>
                      <th>
                        Req #
                      </th>
                      <th>
                        Items
                      </th>
                      <th>
                        Received By
                      </th>
                      <th>
                        Condition
                      </th>
                    </tr>
                    <tr>
                      <td>
                        25 May 2026
                      </td>
                      <td>
                        Singapore
                      </td>
                      <td>
                        DK-REQ-042
                      </td>
                      <td>
                        Mooring rope HMPE x2, Paint primer 60L
                      </td>
                      <td>
                        Bosun B. Osei
                      </td>
                      <td>
                        <span className="b gn">
                          All OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        10 May 2026
                      </td>
                      <td>
                        Rotterdam
                      </td>
                      <td>
                        DK-REQ-039
                      </td>
                      <td>
                        Shackles x12, Wire rope 100m, Welding rods 20kg
                      </td>
                      <td>
                        Bosun B. Osei
                      </td>
                      <td>
                        <span className="b gn">
                          All OK
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
              </div>
    </>
  );
};

export default StoresScreen;
