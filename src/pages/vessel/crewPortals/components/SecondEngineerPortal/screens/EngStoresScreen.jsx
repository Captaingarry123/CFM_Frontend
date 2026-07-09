import React from 'react';

const EngStoresScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-warehouse" style={{ color: 'var(--tl)' }}></i>
                  Engine Stores
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(activeTabs['es'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0">
                  Consumables
                </button>
                <button type="button" className={`tb${(activeTabs['es'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1">
                  Chemicals
                </button>
                <button type="button" className={`tb${(activeTabs['es'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2">
                  Safety Equipment
                </button>
                <button type="button" className={`tb${(activeTabs['es'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3">
                  Store Rooms
                </button>
              </div>
              <div className={`tp${(activeTabs['es'] ?? 0) === 0 ? ' active' : ''}`} id="es-0">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Item
                      </th>
                      <th>
                        Unit
                      </th>
                      <th>
                        ROB
                      </th>
                      <th>
                        Min Stock
                      </th>
                      <th>
                        Monthly Use
                      </th>
                      <th>
                        Months Left
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Welding Electrodes (3.2mm)
                      </td>
                      <td>
                        kg
                      </td>
                      <td>
                        45
                      </td>
                      <td>
                        20
                      </td>
                      <td>
                        8
                      </td>
                      <td>
                        3.1
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Welding Wire (MIG)
                      </td>
                      <td>
                        kg
                      </td>
                      <td>
                        20
                      </td>
                      <td>
                        10
                      </td>
                      <td>
                        4
                      </td>
                      <td>
                        2.5
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Grinding Discs (125mm)
                      </td>
                      <td>
                        pcs
                      </td>
                      <td>
                        35
                      </td>
                      <td>
                        15
                      </td>
                      <td>
                        10
                      </td>
                      <td>
                        2.0
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Cutting Discs (125mm)
                      </td>
                      <td>
                        pcs
                      </td>
                      <td>
                        28
                      </td>
                      <td>
                        15
                      </td>
                      <td>
                        8
                      </td>
                      <td>
                        1.6
                      </td>
                      <td>
                        <span className="status status-warning">
                          Low
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Gasket Material (sheet)
                      </td>
                      <td>
                        sheets
                      </td>
                      <td>
                        8
                      </td>
                      <td>
                        4
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        2.0
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        O-Ring Kit (Assorted)
                      </td>
                      <td>
                        sets
                      </td>
                      <td>
                        5
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        3.0
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Packing Material
                      </td>
                      <td>
                        kg
                      </td>
                      <td>
                        12
                      </td>
                      <td>
                        5
                      </td>
                      <td>
                        3
                      </td>
                      <td>
                        2.3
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
              <div className={`tp${(activeTabs['es'] ?? 0) === 1 ? ' active' : ''}`} id="es-1">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Chemical
                      </th>
                      <th>
                        Purpose
                      </th>
                      <th>
                        ROB (L/kg)
                      </th>
                      <th>
                        Min Stock
                      </th>
                      <th>
                        Monthly Use
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Boiler Water Treatment
                      </td>
                      <td>
                        Oxygen scavenger + alkalinity
                      </td>
                      <td>
                        45 L
                      </td>
                      <td>
                        20 L
                      </td>
                      <td>
                        8 L
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        FW Generator Treatment
                      </td>
                      <td>
                        Anti-scale
                      </td>
                      <td>
                        20 L
                      </td>
                      <td>
                        10 L
                      </td>
                      <td>
                        3 L
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Cooling Water Treatment
                      </td>
                      <td>
                        Corrosion inhibitor
                      </td>
                      <td>
                        30 L
                      </td>
                      <td>
                        15 L
                      </td>
                      <td>
                        5 L
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Degreaser
                      </td>
                      <td>
                        Engine room cleaning
                      </td>
                      <td>
                        50 L
                      </td>
                      <td>
                        20 L
                      </td>
                      <td>
                        12 L
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Rust Preventive
                      </td>
                      <td>
                        Equipment preservation
                      </td>
                      <td>
                        15 L
                      </td>
                      <td>
                        10 L
                      </td>
                      <td>
                        4 L
                      </td>
                      <td>
                        <span className="status status-warning">
                          Order Soon
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(activeTabs['es'] ?? 0) === 2 ? ' active' : ''}`} id="es-2">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Item
                      </th>
                      <th>
                        Location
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
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Safety Goggles
                      </td>
                      <td>
                        ER Store #1
                      </td>
                      <td>
                        24 pcs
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
                        Ear Plugs (disposable)
                      </td>
                      <td>
                        ER Store #1
                      </td>
                      <td>
                        200 pcs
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
                        Heat Resistant Gloves
                      </td>
                      <td>
                        ER Store #1
                      </td>
                      <td>
                        12 pairs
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
                        Face Shields (welding)
                      </td>
                      <td>
                        Workshop
                      </td>
                      <td>
                        4 pcs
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
                        Chemical Gloves (nitrile)
                      </td>
                      <td>
                        ER Store #2
                      </td>
                      <td>
                        50 pairs
                      </td>
                      <td>
                        Dec 2027
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Overalls (flame retardant)
                      </td>
                      <td>
                        ER Store #2
                      </td>
                      <td>
                        8 sets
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
              <div className={`tp${(activeTabs['es'] ?? 0) === 3 ? ' active' : ''}`} id="es-3">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Store Room
                      </th>
                      <th>
                        Location
                      </th>
                      <th>
                        Contents
                      </th>
                      <th>
                        Last Inspected
                      </th>
                      <th>
                        Condition
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        ER Store #1
                      </td>
                      <td>
                        Engine Room, Upper Platform
                      </td>
                      <td>
                        General consumables, PPE
                      </td>
                      <td>
                        1 Jun
                      </td>
                      <td>
                        Good, organized
                      </td>
                    </tr>
                    <tr>
                      <td>
                        ER Store #2
                      </td>
                      <td>
                        Engine Room, Lower Platform
                      </td>
                      <td>
                        Chemicals, heavy items
                      </td>
                      <td>
                        1 Jun
                      </td>
                      <td>
                        Good
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Spare Parts Store
                      </td>
                      <td>
                        Shaft Tunnel Forward
                      </td>
                      <td>
                        Engine spare parts
                      </td>
                      <td>
                        1 Jun
                      </td>
                      <td>
                        Good, cataloged
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Workshop Store
                      </td>
                      <td>
                        Workshop
                      </td>
                      <td>
                        Tools, cutting fluids
                      </td>
                      <td>
                        5 Jun
                      </td>
                      <td>
                        Good
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Bosun Store (Engine)
                      </td>
                      <td>
                        Aft Peak
                      </td>
                      <td>
                        Rope, wire, shackles
                      </td>
                      <td>
                        28 May
                      </td>
                      <td>
                        Good
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
    </>
  );
};

export default EngStoresScreen;
