import React from 'react';

const WeatherScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-cloud-sun" style={{ color: 'var(--tl)' }}></i>
                      Weather & Routing
                    </h3>
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(activeTabs['wx'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('wx', 0)}>
                      Current Weather
                    </button>
                    <button type="button" className={`tb${(activeTabs['wx'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('wx', 1)}>
                      Forecast
                    </button>
                    <button type="button" className={`tb${(activeTabs['wx'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('wx', 2)}>
                      Weather Routing
                    </button>
                    <button type="button" className={`tb${(activeTabs['wx'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('wx', 3)}>
                      Heavy Weather Log
                    </button>
                  </div>
                  <div className={`tp${(activeTabs['wx'] ?? 0) === 0 ? ' active' : ''}`} id="wx-0">
                    <div className="kpi-grid">
                      <div className="kpi-card blue">
                        <h4>
                          Wind
                        </h4>
                        <div className="value">
                          NE 18 kn
                        </div>
                        <div className="sub">
                          Beaufort 5
                        </div>
                      </div>
                      <div className="kpi-card teal">
                        <h4>
                          Sea State
                        </h4>
                        <div className="value">
                          1.8m
                        </div>
                        <div className="sub">
                          NE swell
                        </div>
                      </div>
                      <div className="kpi-card purple">
                        <h4>
                          Barometer
                        </h4>
                        <div className="value">
                          1012 hPa
                        </div>
                        <div className="sub">
                          Steady
                        </div>
                      </div>
                      <div className="kpi-card green">
                        <h4>
                          Visibility
                        </h4>
                        <div className="value">
                          12 nm
                        </div>
                        <div className="sub">
                          Good
                        </div>
                      </div>
                      <div className="kpi-card blue">
                        <h4>
                          Air Temp
                        </h4>
                        <div className="value">
                          24°C
                        </div>
                        <div className="sub">
                          Sea: 22°C
                        </div>
                      </div>
                      <div className="kpi-card amber">
                        <h4>
                          Cloud
                        </h4>
                        <div className="value">
                          5/8
                        </div>
                        <div className="sub">
                          Cumulus, base 2000ft
                        </div>
                      </div>
                    </div>
                    <h4 style={{ margin: '12px 0 8px' }}>
                      Weather Observation Log
                    </h4>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Time
                          </th>
                          <th>
                            Wind
                          </th>
                          <th>
                            Sea
                          </th>
                          <th>
                            Swell
                          </th>
                          <th>
                            Baro
                          </th>
                          <th>
                            Vis
                          </th>
                          <th>
                            By
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            12:00
                          </td>
                          <td>
                            NE 18kn
                          </td>
                          <td>
                            1.8m
                          </td>
                          <td>
                            NE 1.5m
                          </td>
                          <td>
                            1012
                          </td>
                          <td>
                            12nm
                          </td>
                          <td>
                            2/O
                          </td>
                        </tr>
                        <tr>
                          <td>
                            08:00
                          </td>
                          <td>
                            NE 15kn
                          </td>
                          <td>
                            1.5m
                          </td>
                          <td>
                            NE 1.2m
                          </td>
                          <td>
                            1013
                          </td>
                          <td>
                            15nm
                          </td>
                          <td>
                            3/O
                          </td>
                        </tr>
                        <tr>
                          <td>
                            04:00
                          </td>
                          <td>
                            NE 12kn
                          </td>
                          <td>
                            1.2m
                          </td>
                          <td>
                            NE 1.0m
                          </td>
                          <td>
                            1014
                          </td>
                          <td>
                            15nm
                          </td>
                          <td>
                            C/O
                          </td>
                        </tr>
                      </tbody>
                    </table>
                    <h4 style={{ margin: '16px 0 10px' }}>
                      Record Weather Observation
                    </h4>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Date / Time (UTC)
                        </label>
                        <input type="datetime-local" />
                      </div>
                      <div className="form-group">
                        <label>
                          Wind Direction
                        </label>
                        <select>
                          <option>
                            N
                          </option>
                          <option>
                            NE
                          </option>
                          <option>
                            E
                          </option>
                          <option>
                            SE
                          </option>
                          <option>
                            S
                          </option>
                          <option>
                            SW
                          </option>
                          <option>
                            W
                          </option>
                          <option>
                            NW
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Wind Speed (kn)
                        </label>
                        <input type="number" placeholder="e.g., 18" />
                      </div>
                      <div className="form-group">
                        <label>
                          Sea Height (m)
                        </label>
                        <input type="number" step="0.1" placeholder="e.g., 1.8" />
                      </div>
                      <div className="form-group">
                        <label>
                          Swell Height (m)
                        </label>
                        <input type="number" step="0.1" placeholder="e.g., 1.5" />
                      </div>
                      <div className="form-group">
                        <label>
                          Swell Direction
                        </label>
                        <select>
                          <option>
                            N
                          </option>
                          <option>
                            NE
                          </option>
                          <option>
                            E
                          </option>
                          <option>
                            SE
                          </option>
                          <option>
                            S
                          </option>
                          <option>
                            SW
                          </option>
                          <option>
                            W
                          </option>
                          <option>
                            NW
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Barometer (hPa)
                        </label>
                        <input type="number" step="0.1" placeholder="e.g., 1012.5" />
                      </div>
                      <div className="form-group">
                        <label>
                          Visibility (nm)
                        </label>
                        <input type="number" step="0.1" placeholder="e.g., 12" />
                      </div>
                      <div className="form-group">
                        <label>
                          Air Temp (°C)
                        </label>
                        <input type="number" step="0.1" placeholder="e.g., 24" />
                      </div>
                      <div className="form-group">
                        <label>
                          Sea Temp (°C)
                        </label>
                        <input type="number" step="0.1" placeholder="e.g., 22" />
                      </div>
                      <div className="form-group">
                        <label>
                          Cloud Cover (oktas)
                        </label>
                        <select>
                          <option>
                            0 — Clear
                          </option>
                          <option>
                            1-2 — Few
                          </option>
                          <option>
                            3-4 — Scattered
                          </option>
                          <option>
                            5-7 — Broken
                          </option>
                          <option>
                            8 — Overcast
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Observed By
                        </label>
                        <input type="text" defaultValue="2/O" />
                      </div>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-save"></i>
                        Save Observation
                      </button>
                    </div>
                  </div>
                  <div className={`tp${(activeTabs['wx'] ?? 0) === 1 ? ' active' : ''}`} id="wx-1">
                    <div className="alert-box alert-warning">
                      <i className="fa-solid fa-exclamation-triangle"></i>
                      <strong>
                        Advisory:
                      </strong>
                      Heavy weather expected Korean Strait from 17 Jun — NE swell 2-3m, wind gusting 30 kn. Monitor closely.
                    </div>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Date/Time
                          </th>
                          <th>
                            Wind
                          </th>
                          <th>
                            Sea
                          </th>
                          <th>
                            Swell
                          </th>
                          <th>
                            Baro
                          </th>
                          <th>
                            Remarks
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            17 Jun 00:00
                          </td>
                          <td>
                            NE 22kn
                          </td>
                          <td>
                            2.2m
                          </td>
                          <td>
                            NE 2.0m
                          </td>
                          <td>
                            1010
                          </td>
                          <td>
                            Increasing
                          </td>
                        </tr>
                        <tr>
                          <td>
                            17 Jun 06:00
                          </td>
                          <td>
                            NE 28kn
                          </td>
                          <td>
                            2.8m
                          </td>
                          <td>
                            NE 2.5m
                          </td>
                          <td>
                            1008
                          </td>
                          <td>
                            Peak expected
                          </td>
                        </tr>
                        <tr>
                          <td>
                            17 Jun 12:00
                          </td>
                          <td>
                            NE 25kn
                          </td>
                          <td>
                            2.5m
                          </td>
                          <td>
                            NE 2.2m
                          </td>
                          <td>
                            1009
                          </td>
                          <td>
                            Moderating
                          </td>
                        </tr>
                        <tr>
                          <td>
                            17 Jun 18:00
                          </td>
                          <td>
                            NE 20kn
                          </td>
                          <td>
                            2.0m
                          </td>
                          <td>
                            NE 1.8m
                          </td>
                          <td>
                            1010
                          </td>
                          <td>
                            Easing
                          </td>
                        </tr>
                        <tr>
                          <td>
                            18 Jun 00:00
                          </td>
                          <td>
                            NE 15kn
                          </td>
                          <td>
                            1.5m
                          </td>
                          <td>
                            NE 1.2m
                          </td>
                          <td>
                            1012
                          </td>
                          <td>
                            Moderate
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className={`tp${(activeTabs['wx'] ?? 0) === 2 ? ' active' : ''}`} id="wx-2">
                    <div className="kpi-grid">
                      <div className="kpi-card green">
                        <h4>
                          Routing Status
                        </h4>
                        <div className="value">
                          Active
                        </div>
                        <div className="sub">
                          Optimized route in use
                        </div>
                      </div>
                      <div className="kpi-card blue">
                        <h4>
                          Route Savings
                        </h4>
                        <div className="value">
                          2.5 hrs
                        </div>
                        <div className="sub">
                          vs. Great Circle route
                        </div>
                      </div>
                      <div className="kpi-card purple">
                        <h4>
                          Next Update
                        </h4>
                        <div className="value">
                          17 Jun
                        </div>
                        <div className="sub">
                          12:00 UTC
                        </div>
                      </div>
                    </div>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Date
                          </th>
                          <th>
                            Advisory
                          </th>
                          <th>
                            Recommendation
                          </th>
                          <th>
                            Action Taken
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            WR Advisory #3
                          </td>
                          <td>
                            Alter to 055°T to avoid worst swell axis
                          </td>
                          <td>
                            Accepted — course altered
                          </td>
                        </tr>
                        <tr>
                          <td>
                            13 Jun
                          </td>
                          <td>
                            WR Advisory #2
                          </td>
                          <td>
                            Maintain current track
                          </td>
                          <td>
                            Noted — no change
                          </td>
                        </tr>
                        <tr>
                          <td>
                            12 Jun
                          </td>
                          <td>
                            WR Advisory #1
                          </td>
                          <td>
                            Initial routing — southern route via 30°N
                          </td>
                          <td>
                            Accepted — route uploaded to ECDIS
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className={`tp${(activeTabs['wx'] ?? 0) === 3 ? ' active' : ''}`} id="wx-3">
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Date
                          </th>
                          <th>
                            Max Wind
                          </th>
                          <th>
                            Max Sea
                          </th>
                          <th>
                            Actions Taken
                          </th>
                          <th>
                            Duration
                          </th>
                          <th>
                            Damage
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            28 May
                          </td>
                          <td>
                            SW 40kn
                          </td>
                          <td>
                            4.5m
                          </td>
                          <td>
                            Reduced to 8kn, altered course, secured deck
                          </td>
                          <td>
                            18 hrs
                          </td>
                          <td>
                            1 container lashing parted (secured)
                          </td>
                        </tr>
                        <tr>
                          <td>
                            10 Apr
                          </td>
                          <td>
                            NW 35kn
                          </td>
                          <td>
                            3.8m
                          </td>
                          <td>
                            Reduced to 10kn, heavy weather ballast
                          </td>
                          <td>
                            12 hrs
                          </td>
                          <td>
                            Nil
                          </td>
                        </tr>
                      </tbody>
                    </table>
                    <h4 style={{ margin: '16px 0 10px' }}>
                      Log Heavy Weather Event
                    </h4>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Date / Start Time
                        </label>
                        <input type="datetime-local" />
                      </div>
                      <div className="form-group">
                        <label>
                          Date / End Time
                        </label>
                        <input type="datetime-local" />
                      </div>
                      <div className="form-group">
                        <label>
                          Max Wind (kn)
                        </label>
                        <input type="number" placeholder="e.g., 40" />
                      </div>
                      <div className="form-group">
                        <label>
                          Max Sea Height (m)
                        </label>
                        <input type="number" step="0.1" placeholder="e.g., 4.5" />
                      </div>
                      <div className="form-group">
                        <label>
                          Actions Taken
                        </label>
                        <textarea placeholder="Speed reduction, course alteration, cargo securing..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Damage / Incidents
                        </label>
                        <textarea placeholder="Any damage or incidents during heavy weather..."></textarea>
                      </div>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-save"></i>
                        Save Heavy Weather Log
                      </button>
                    </div>
                  </div>
                </div>
    </>
  );
};

export default WeatherScreen;
