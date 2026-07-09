import React from 'react';

const CalibrationScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-ruler-combined" style={{ color: 'var(--bl)' }}></i>
                  Calibration Register
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(activeTabs['ca'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('ca', 0)}>
                  Due / Overdue
                </button>
                <button type="button" className={`tb${(activeTabs['ca'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('ca', 1)}>
                  Full Register
                </button>
                <button type="button" className={`tb${(activeTabs['ca'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('ca', 2)}>
                  Certificates
                </button>
                <button type="button" className={`tb${(activeTabs['ca'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('ca', 3)}>
                  Schedule
                </button>
              </div>
              <div className={`tp${(activeTabs['ca'] ?? 0) === 0 ? ' active' : ''}`} id="ca-0">
                <div className="alert-box alert-warning">
                  <i className="fa-solid fa-exclamation-triangle"></i>
                  <strong>
                    1 item overdue, 3 due within 30 days.
                  </strong>
                  Arrange calibration at next port or via service engineer.
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Item
                      </th>
                      <th>
                        Serial #
                      </th>
                      <th>
                        Cal. Due
                      </th>
                      <th>
                        Days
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
                        X-band Radar (performance)
                      </td>
                      <td>
                        FAR-2228-0152
                      </td>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        -4
                      </td>
                      <td>
                        <span className="status status-danger">
                          Overdue
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-danger">
                          Arrange
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Vibration Meter
                      </td>
                      <td>
                        CMAS-SL-0891
                      </td>
                      <td>
                        30 Jun
                      </td>
                      <td>
                        16
                      </td>
                      <td>
                        <span className="status status-warning">
                          Due Soon
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-warning">
                          Plan
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Insulation Tester
                      </td>
                      <td>
                        MIT525-1234
                      </td>
                      <td>
                        15 Sep
                      </td>
                      <td>
                        93
                      </td>
                      <td>
                        <span className="status status-info">
                          Scheduled
                        </span>
                      </td>
                      <td>
                        â€”
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Thermal Camera
                      </td>
                      <td>
                        E75-5678
                      </td>
                      <td>
                        15 Mar 2025
                      </td>
                      <td>
                        275
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                      <td>
                        â€”
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(activeTabs['ca'] ?? 0) === 1 ? ' active' : ''}`} id="ca-1">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Item
                      </th>
                      <th>
                        Serial #
                      </th>
                      <th>
                        Category
                      </th>
                      <th>
                        Last Cal.
                      </th>
                      <th>
                        Next Cal.
                      </th>
                      <th>
                        Interval
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Megger MIT525
                      </td>
                      <td>
                        MIT525-1234
                      </td>
                      <td>
                        Test Equipment
                      </td>
                      <td>
                        15 Mar 2024
                      </td>
                      <td>
                        15 Sep 2024
                      </td>
                      <td>
                        6 months
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Fluke 87V #1
                      </td>
                      <td>
                        87V-5601
                      </td>
                      <td>
                        Test Equipment
                      </td>
                      <td>
                        15 Jun 2024
                      </td>
                      <td>
                        15 Dec 2024
                      </td>
                      <td>
                        6 months
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Fluke 87V #2
                      </td>
                      <td>
                        87V-5602
                      </td>
                      <td>
                        Test Equipment
                      </td>
                      <td>
                        15 Jun 2024
                      </td>
                      <td>
                        15 Dec 2024
                      </td>
                      <td>
                        6 months
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Fluke 376 FC
                      </td>
                      <td>
                        376-8901
                      </td>
                      <td>
                        Test Equipment
                      </td>
                      <td>
                        15 Jun 2024
                      </td>
                      <td>
                        15 Dec 2024
                      </td>
                      <td>
                        6 months
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        FLIR E75
                      </td>
                      <td>
                        E75-5678
                      </td>
                      <td>
                        Test Equipment
                      </td>
                      <td>
                        15 Sep 2024
                      </td>
                      <td>
                        15 Mar 2025
                      </td>
                      <td>
                        6 months
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Megger DET4TC2
                      </td>
                      <td>
                        DET4-3456
                      </td>
                      <td>
                        Test Equipment
                      </td>
                      <td>
                        15 Mar 2024
                      </td>
                      <td>
                        15 Sep 2024
                      </td>
                      <td>
                        6 months
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        SKF CMAS 100-SL
                      </td>
                      <td>
                        CMAS-SL-0891
                      </td>
                      <td>
                        Test Equipment
                      </td>
                      <td>
                        15 Dec 2023
                      </td>
                      <td>
                        30 Jun 2024
                      </td>
                      <td>
                        6 months
                      </td>
                      <td>
                        <span className="status status-warning">
                          Due Soon
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        X-band Radar
                      </td>
                      <td>
                        FAR-2228-0152
                      </td>
                      <td>
                        Navigation
                      </td>
                      <td>
                        10 Dec 2023
                      </td>
                      <td>
                        10 Jun 2024
                      </td>
                      <td>
                        6 months
                      </td>
                      <td>
                        <span className="status status-danger">
                          Overdue
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(activeTabs['ca'] ?? 0) === 2 ? ' active' : ''}`} id="ca-2">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Item
                      </th>
                      <th>
                        Certificate #
                      </th>
                      <th>
                        Issued By
                      </th>
                      <th>
                        Date
                      </th>
                      <th>
                        Valid Until
                      </th>
                      <th>
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Megger MIT525
                      </td>
                      <td>
                        CAL-2024-0312
                      </td>
                      <td>
                        Megger UK
                      </td>
                      <td>
                        15 Mar 2024
                      </td>
                      <td>
                        15 Sep 2024
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Fluke 87V #1
                      </td>
                      <td>
                        CAL-2024-0615
                      </td>
                      <td>
                        Fluke SG
                      </td>
                      <td>
                        15 Jun 2024
                      </td>
                      <td>
                        15 Dec 2024
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        FLIR E75
                      </td>
                      <td>
                        CAL-2024-0915
                      </td>
                      <td>
                        FLIR SG
                      </td>
                      <td>
                        15 Sep 2023
                      </td>
                      <td>
                        15 Mar 2024
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <h4 style={{ margin: '16px 0 10px' }}>
                  Upload Calibration Certificate
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      Equipment
                    </label>
                    <select>
                      <option>
                        Megger MIT525
                      </option>
                      <option>
                        Fluke 87V #1
                      </option>
                      <option>
                        Fluke 87V #2
                      </option>
                      <option>
                        Fluke 376 FC
                      </option>
                      <option>
                        FLIR E75
                      </option>
                      <option>
                        Megger DET4TC2
                      </option>
                      <option>
                        SKF CMAS 100-SL
                      </option>
                      <option>
                        X-band Radar
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Certificate Number
                    </label>
                    <input type="text" placeholder="e.g., CAL-2024-0615" />
                  </div>
                  <div className="form-group">
                    <label>
                      Issued By
                    </label>
                    <input type="text" placeholder="e.g., Fluke SG" />
                  </div>
                  <div className="form-group">
                    <label>
                      Calibration Date
                    </label>
                    <input type="date" />
                  </div>
                  <div className="form-group">
                    <label>
                      Valid Until
                    </label>
                    <input type="date" />
                  </div>
                  <div className="form-group">
                    <label>
                      Certificate File
                    </label>
                    <input type="file" accept=".pdf,.jpg,.png" />
                  </div>
                </div>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    <i className="fa-solid fa-upload"></i>
                    Upload Certificate
                  </button>
                </div>
              </div>
              <div className={`tp${(activeTabs['ca'] ?? 0) === 3 ? ' active' : ''}`} id="ca-3">
                <h4 style={{ marginBottom: '10px' }}>
                  Calibration Schedule â€” Next 12 Months
                </h4>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Month
                      </th>
                      <th>
                        Items Due
                      </th>
                      <th>
                        Planned Location
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Jun 2024
                      </td>
                      <td>
                        Vibration Meter, X-band Radar
                      </td>
                      <td>
                        Next port (Busan)
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Sep 2024
                      </td>
                      <td>
                        Megger, Earth Tester
                      </td>
                      <td>
                        Singapore (scheduled)
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Dec 2024
                      </td>
                      <td>
                        Fluke 87V Ã—2, Clamp Meter
                      </td>
                      <td>
                        TBD
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Mar 2025
                      </td>
                      <td>
                        Thermal Camera
                      </td>
                      <td>
                        TBD
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
    </>
  );
};

export default CalibrationScreen;
