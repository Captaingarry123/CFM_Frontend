import React from 'react';
import { CmTableWrap } from '../CrewingManagerPortalDashboard';

const CustomSelect = ({ options, value, placeholder = '— Select —' }) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const [selected, setSelected] = React.useState(value);

  const handleSelect = (option) => {
    setSelected(option);
    setIsOpen(false);
  };

  return (
    <div className="ai-select-wrapper">
      <div className="ai-select-trigger" onClick={() => setIsOpen(!isOpen)}>
        <span>{selected || placeholder}</span>
        <i className={`fa-solid ${isOpen ? 'fa-chevron-up' : 'fa-chevron-down'}`} />
      </div>
      {isOpen && (
        <div className="ai-select-menu">
          {options.map((option, idx) => (
            <div 
              key={idx}
              className={`ai-select-option ${option === selected ? 'selected' : ''}`}
              onClick={() => handleSelect(option)}
            >
              {option}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export const RenderAiScreen = ({ activeScreen, setOpenModal }) => {
  const [showAi, setShowAi] = React.useState(false);

  // Helper to render the toggle button
  const renderToggleButton = () => (
    <button 
      type="button" 
      className="tbtn pri" 
      onClick={() => setShowAi(!showAi)} 
      style={{ marginBottom: 15, padding: '10px 20px', fontSize: '13px' }}
    >
      <i className={`fa-solid ${showAi ? 'fa-eye-slash' : 'fa-robot'}`} /> {showAi ? 'Hide AI Form' : 'Show AI Form'}
    </button>
  );

  if (activeScreen === 's-ai-match') {
    return (
      <div className="screen active" id="s-ai-match">
        <div className="info-bar"><i className="fa-solid fa-brain" /> AI-powered crew matching — find optimal candidates based on qualifications, experience, and vessel requirements. Strategic tool for Crewing Manager recruitment decisions.</div>
        
        {renderToggleButton()}

        {showAi && (
          <div className="card ai-card-premium ai-form-stacked">
            <div className="ch">
              <h3><i className="fa-solid fa-brain" style={{ color: 'var(--brand-light)' }} /> AI Matching Engine</h3>
              <span className="ai-tag ai-tag-pulsate"><i className="fa-solid fa-robot" /> AI POWERED</span>
            </div>
            
            <div className="ai-form-row">
              <div className="ai-form-col-2">
                <div className="fg"><label className="fl">Vessel</label><CustomSelect options={['MV Pacific Star', 'MV Dragon Bulk', 'MV Atlantic Glory', 'MV Horizon Trader', 'MV Nordic Wave']} /></div>
              </div>
              <div className="ai-form-col-2">
                <div className="fg"><label className="fl">Rank/Position</label><CustomSelect options={['Master', 'Chief Officer', '2nd Officer', '3rd Officer', 'Chief Engineer', '2nd Engineer', '3rd Engineer', '4th Engineer', 'Bosun', 'AB', 'OS']} /></div>
              </div>
            </div>

            <div className="ai-form-row">
              <div className="ai-form-col-2">
                <div className="fg"><label className="fl">Vessel Type Experience</label><CustomSelect options={['Any', 'Bulk Carrier', 'Tanker', 'Container', 'LNG', 'Offshore']} /></div>
              </div>
              <div className="ai-form-col-2">
                <div className="fg"><label className="fl">Preferred Nationality</label><CustomSelect options={['Any', 'British', 'Filipino', 'Indian', 'Russian', 'Chinese', 'Greek', 'Turkish', 'Ukrainian']} /></div>
              </div>
            </div>

            <div className="ai-form-row">
              <div className="ai-form-col-2">
                <div className="fg"><label className="fl">Min Sea Service (months)</label><input type="number" className="fi" placeholder="36" /></div>
              </div>
              <div className="ai-form-col-2">
                <div className="fg"><label className="fl">Additional Requirements</label><textarea className="fi" rows={3} placeholder="ECDIS, DP, specific trade area..." /></div>
              </div>
            </div>

            <button type="button" className="tbtn pri" style={{ width: '100%', justifyContent: 'center', padding: 12, marginTop: 20 }}><i className="fa-solid fa-wand-magic-sparkles" /> Run AI Matching</button>
          </div>
        )}

        <div className="card">
          <div className="ch"><h3>AI Match Results</h3><div className="ca"><span className="ai-tag ai-tag-pulsate"><i className="fa-solid fa-robot" /> 5 Matches</span></div></div>
          <div className="tw"><CmTableWrap><table><thead><tr><th>#</th><th>Candidate</th><th>Score</th><th>Experience</th><th>Available</th><th>Agency</th><th>Action</th></tr></thead><tbody>
            <tr><td>1</td><td>Michael Brown</td><td><span className="ai-score-glow" style={{ color: '#2ecc71', fontWeight: 700 }}>94%</span></td><td>18 yrs</td><td><span className="b b-green">Now</span></td><td>Direct</td><td><button type="button" className="tbtn green" onClick={() => setOpenModal('m-approve')}><i className="fa-solid fa-check" /> Approve</button></td></tr>
            <tr><td>2</td><td>James Wilson</td><td><span className="ai-score-glow" style={{ color: '#2ecc71', fontWeight: 700 }}>89%</span></td><td>15 yrs</td><td><span className="b b-green">Now</span></td><td>ABC Manning</td><td><button type="button" className="tbtn green" onClick={() => setOpenModal('m-approve')}><i className="fa-solid fa-check" /> Approve</button></td></tr>
            <tr><td>3</td><td>Kim Sung-Ho</td><td><span className="ai-score-glow" style={{ color: '#f39c12', fontWeight: 700 }}>82%</span></td><td>12 yrs</td><td><span className="b b-gold">30 May</span></td><td>XYZ Crew</td><td><button type="button" className="tbtn green" onClick={() => setOpenModal('m-approve')}><i className="fa-solid fa-check" /> Approve</button></td></tr>
          </tbody></table></CmTableWrap></div>
        </div>
      </div>
    );
  }

  if (activeScreen === 's-ai-cert') {
    return (
      <div className="screen active" id="s-ai-cert">
        <div className="info-bar"><i className="fa-solid fa-wand-magic-sparkles" /> Predict certificate expiry risks and recommend proactive renewal schedules.</div>
        
        {renderToggleButton()}

        {showAi && (
          <div className="card ai-card-premium ai-form-stacked">
            <div className="ch"><h3><i className="fa-solid fa-wand-magic-sparkles" style={{ color: 'var(--brand-light)' }} /> Prediction Engine</h3><span className="ai-tag ai-tag-pulsate"><i className="fa-solid fa-robot" /> AI POWERED</span></div>
            <div className="ai-form-row">
              <div className="ai-form-col-3">
                <div className="fg"><label className="fl">Scope</label><CustomSelect options={['All Fleet', 'Selected Vessel', 'Selected Crew']} /></div>
              </div>
              <div className="ai-form-col-3">
                <div className="fg"><label className="fl">Window</label><CustomSelect options={['30 days', '60 days', '90 days', '180 days', '12 months']} /></div>
              </div>
              <div className="ai-form-col-3">
                <div className="fg"><label className="fl">Certificate Types</label><CustomSelect options={['All', 'STCW CoC', 'STCW CoP', 'Flag', 'Medical', 'GMDSS']} /></div>
              </div>
            </div>
            <button type="button" className="tbtn pri" style={{ width: '100%', justifyContent: 'center', padding: 12, marginTop: 20 }}><i className="fa-solid fa-chart-line" /> Generate Predictions</button>
          </div>
        )}

        <div className="card">
          <div className="ch"><h3>Results</h3><div className="ca"><span className="ai-tag ai-tag-pulsate"><i className="fa-solid fa-robot" /> 28 Risks</span></div></div>
          <div style={{ marginBottom: 10 }}><span style={{ fontSize: 11, color: 'var(--text2)' }}>High Risk</span><div className="progress-bar"><div className="progress-fill" style={{ width: '30%', background: 'var(--danger)' }} /></div><span style={{ fontSize: 10, color: 'var(--danger)' }}>8 — likely to expire before renewal</span></div>
          <div style={{ marginBottom: 10 }}><span style={{ fontSize: 11, color: 'var(--text2)' }}>Medium Risk</span><div className="progress-bar"><div className="progress-fill" style={{ width: '45%', background: 'var(--warn)' }} /></div><span style={{ fontSize: 10, color: 'var(--warn)' }}>12 — tight timeline</span></div>
          <div><span style={{ fontSize: 11, color: 'var(--text2)' }}>Low Risk</span><div className="progress-bar"><div className="progress-fill" style={{ width: '20%', background: 'var(--success)' }} /></div><span style={{ fontSize: 10, color: 'var(--success)' }}>8 — manageable</span></div>
          <hr className="section-divider" />
          <div className="tw"><CmTableWrap><table><thead><tr><th>Crew</th><th>Certificate</th><th>Expiry</th><th>Risk</th><th>Budget Impact</th><th>Action</th></tr></thead><tbody>
            <tr><td>Ahmed Khan</td><td>STCW BST</td><td>28-Apr-26</td><td><span className="b b-red">High</span></td><td>$1,200</td><td><button type="button" className="tbtn danger" onClick={() => setOpenModal('m-approve')} title="Immediate enrollment"><i className="fa-solid fa-rotate" /> Enroll</button></td></tr>
            <tr><td>Raj Patel</td><td>GMDSS</td><td>01-Jun-26</td><td><span className="b b-gold">Medium</span></td><td>$800</td><td><button type="button" className="tbtn gold" onClick={() => setOpenModal('m-approve')} title="Schedule by 01-May"><i className="fa-solid fa-calendar" /> Schedule</button></td></tr>
          </tbody></table></CmTableWrap></div>
        </div>
      </div>
    );
  }

  if (activeScreen === 's-ai-rotation') {
    return (
      <div className="screen active" id="s-ai-rotation">
        <div className="info-bar"><i className="fa-solid fa-rotate" /> Optimize crew rotation schedules to minimize costs, reduce fatigue, and maintain compliance.</div>
        
        {renderToggleButton()}

        {showAi && (
          <div className="card ai-card-premium ai-form-stacked">
            <div className="ch"><h3><i className="fa-solid fa-rotate" style={{ color: 'var(--brand-light)' }} /> Rotation Optimizer</h3><span className="ai-tag ai-tag-pulsate"><i className="fa-solid fa-robot" /> AI POWERED</span></div>
            <div className="ai-form-row">
              <div className="ai-form-col-3">
                <div className="fg"><label className="fl">Focus</label><CustomSelect options={['Cost Minimization', 'Fatigue Reduction', 'Balanced', 'Compliance First']} /></div>
              </div>
              <div className="ai-form-col-3">
                <div className="fg"><label className="fl">Fleet</label><CustomSelect options={['All Vessels', 'Bulk Carriers', 'Tankers', 'Container', 'LNG']} /></div>
              </div>
              <div className="ai-form-col-3">
                <div className="fg"><label className="fl">Horizon</label><CustomSelect options={['3 months', '6 months', '12 months']} /></div>
              </div>
            </div>
            <button type="button" className="tbtn pri" style={{ width: '100%', justifyContent: 'center', padding: 12, marginTop: 20 }}><i className="fa-solid fa-cogs" /> Optimize</button>
          </div>
        )}

        <div className="card">
          <div className="ch"><h3>Optimization Results</h3></div>
          <div className="ai-form-row">
            <div className="ai-form-col-3">
              <div className="ai-stat-card">
                <div className="icon-wrap"><i className="fa-solid fa-dollar-sign" /></div>
                <div className="sc-info">
                  <div className="sl">COST SAVINGS</div>
                  <div className="sv" style={{ color: '#2ecc71' }}>$42.8K</div>
                  <div className="ss">vs current</div>
                </div>
              </div>
            </div>
            <div className="ai-form-col-3">
              <div className="ai-stat-card">
                <div className="icon-wrap"><i className="fa-solid fa-heart-pulse" /></div>
                <div className="sc-info">
                  <div className="sl">FATIGUE INDEX</div>
                  <div className="sv" style={{ color: 'var(--brand-light)' }}>-15%</div>
                  <div className="ss">Improvement</div>
                </div>
              </div>
            </div>
            <div className="ai-form-col-3">
              <div className="ai-stat-card">
                <div className="icon-wrap"><i className="fa-solid fa-clipboard-check" /></div>
                <div className="sc-info">
                  <div className="sl">COMPLIANCE</div>
                  <div className="sv" style={{ color: '#2ecc71' }}>100%</div>
                  <div className="ss">MLC met</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (activeScreen === 's-ai-wage') {
    return (
      <div className="screen active" id="s-ai-wage">
        <div className="info-bar"><i className="fa-solid fa-scale-balanced" /> Benchmark wages against industry standards and CBA rates. Strategic tool for salary policy decisions.</div>
        
        {renderToggleButton()}

        {showAi && (
          <div className="card ai-card-premium ai-form-stacked">
            <div className="ch"><h3><i className="fa-solid fa-scale-balanced" style={{ color: 'var(--brand-light)' }} /> Wage Benchmarking</h3><span className="ai-tag ai-tag-pulsate"><i className="fa-solid fa-robot" /> AI POWERED</span></div>
            <div className="ai-form-row">
              <div className="ai-form-col-3">
                <div className="fg"><label className="fl">Benchmark</label><CustomSelect options={['Industry Average', 'ITF CBA', 'IBF CBA', 'Regional Market', 'Top Quartile']} /></div>
              </div>
              <div className="ai-form-col-3">
                <div className="fg"><label className="fl">Rank</label><CustomSelect options={['All Ranks', 'Officers Only', 'Ratings Only']} /></div>
              </div>
              <div className="ai-form-col-3">
                <div className="fg"><label className="fl">Vessel Type</label><CustomSelect options={['All', 'Bulk', 'Tanker', 'Container', 'LNG']} /></div>
              </div>
            </div>
            <button type="button" className="tbtn pri" style={{ width: '100%', justifyContent: 'center', padding: 12, marginTop: 20 }}><i className="fa-solid fa-chart-bar" /> Run Benchmark</button>
          </div>
        )}

        <div className="card">
          <div className="ch"><h3>Benchmark Results</h3></div>
          <div className="tw"><CmTableWrap><table><thead><tr><th>Rank</th><th>Your Rate</th><th>Industry</th><th>CBA Min</th><th>Difference</th><th>Action</th></tr></thead><tbody>
            <tr><td>Master</td><td>$12,500</td><td>$13,200</td><td>$10,800</td><td><span style={{ color: '#e84545' }}>-5.3%</span></td><td><button type="button" className="tbtn" onClick={() => setOpenModal('m-approve')} title="Consider increase"><i className="fa-solid fa-scale-balanced" /> Review policy</button></td></tr>
            <tr><td>C/E</td><td>$10,800</td><td>$10,500</td><td>$8,900</td><td><span style={{ color: '#2ecc71' }}>+2.9%</span></td><td><button type="button" className="tbtn green" onClick={() => setOpenModal('m-approve')} title="Within range"><i className="fa-solid fa-check" /> OK</button></td></tr>
            <tr><td>AB</td><td>$1,800</td><td>$1,750</td><td>$1,500</td><td><span style={{ color: '#2ecc71' }}>+2.9%</span></td><td><button type="button" className="tbtn green" onClick={() => setOpenModal('m-approve')} title="Competitive"><i className="fa-solid fa-check" /> OK</button></td></tr>
          </tbody></table></CmTableWrap></div>
        </div>
      </div>
    );
  }

  if (activeScreen === 's-ai-gap') {
    return (
      <div className="screen active" id="s-ai-gap">
        <div className="info-bar"><i className="fa-solid fa-puzzle-piece" /> Identify fleet-wide competency gaps. Budget implications for Crewing Manager training decisions.</div>
        
        {renderToggleButton()}

        {showAi && (
          <div className="card ai-card-premium ai-form-stacked">
            <div className="ch"><h3><i className="fa-solid fa-puzzle-piece" style={{ color: 'var(--brand-light)' }} /> Competency Gap Analysis</h3><span className="ai-tag ai-tag-pulsate"><i className="fa-solid fa-robot" /> AI POWERED</span></div>
            <div className="ai-form-row">
              <div className="ai-form-col-3">
                <div className="fg"><label className="fl">Scope</label><CustomSelect options={['Full Fleet', 'By Vessel', 'By Department', 'By Rank']} /></div>
              </div>
              <div className="ai-form-col-3">
                <div className="fg"><label className="fl">Framework</label><CustomSelect options={['STCW', 'Company Standards', 'ISM Code', 'Flag State']} /></div>
              </div>
              <div className="ai-form-col-3">
                <div className="fg"><label className="fl">Include</label><CustomSelect options={['All', 'Technical Only', 'Safety Only', 'Leadership Only']} /></div>
              </div>
            </div>
            <button type="button" className="tbtn pri" style={{ width: '100%', justifyContent: 'center', padding: 12, marginTop: 20 }}><i className="fa-solid fa-magnifying-glass-chart" /> Analyze</button>
          </div>
        )}

        <div className="card">
          <div className="ch"><h3>Analysis Results</h3></div>
          <div className="ai-form-row">
            <div className="ai-form-col-4">
              <div className="ai-stat-card">
                <div className="icon-wrap" style={{ background: '#e84545' }}><i className="fa-solid fa-triangle-exclamation" /></div>
                <div className="sc-info">
                  <div className="sl">GAPS</div>
                  <div className="sv" style={{ color: '#e84545' }}>47</div>
                </div>
              </div>
            </div>
            <div className="ai-form-col-4">
              <div className="ai-stat-card">
                <div className="icon-wrap" style={{ background: '#e84545' }}><i className="fa-solid fa-radiation" /></div>
                <div className="sc-info">
                  <div className="sl">CRITICAL</div>
                  <div className="sv" style={{ color: '#e84545' }}>8</div>
                </div>
              </div>
            </div>
            <div className="ai-form-col-4">
              <div className="ai-stat-card">
                <div className="icon-wrap" style={{ background: '#f39c12' }}><i className="fa-solid fa-graduation-cap" /></div>
                <div className="sc-info">
                  <div className="sl">TRAINING NEEDED</div>
                  <div className="sv" style={{ color: '#f39c12' }}>23</div>
                </div>
              </div>
            </div>
            <div className="ai-form-col-4">
              <div className="ai-stat-card">
                <div className="icon-wrap"><i className="fa-solid fa-money-bill-wave" /></div>
                <div className="sc-info">
                  <div className="sl">BUDGET IMPACT</div>
                  <div className="sv" style={{ color: 'var(--brand-light)' }}>$68K</div>
                </div>
              </div>
            </div>
          </div>
          <div className="tw" style={{ marginTop: 20 }}><CmTableWrap><table><thead><tr><th>Area</th><th>Gaps</th><th>Critical</th><th>Cost</th><th>Priority</th><th>Action</th></tr></thead><tbody>
            <tr><td>ECDIS</td><td>12</td><td><span className="b b-red">4</span></td><td>$18K</td><td><span className="b b-red">High</span></td><td><button type="button" className="tbtn green" onClick={() => setOpenModal('m-approve')}><i className="fa-solid fa-check" /> Approve Training</button></td></tr>
            <tr><td>High Voltage</td><td>8</td><td><span className="b b-gold">2</span></td><td>$12K</td><td><span className="b b-gold">Medium</span></td><td><button type="button" className="tbtn green" onClick={() => setOpenModal('m-approve')}><i className="fa-solid fa-check" /> Approve Training</button></td></tr>
          </tbody></table></CmTableWrap></div>
        </div>
      </div>
    );
  }

  if (activeScreen === 's-ai-travel') {
    return (
      <div className="screen active" id="s-ai-travel">
        <div className="info-bar"><i className="fa-solid fa-route" /> Optimize travel routes and bookings. Strategic budget tool for Crewing Manager.</div>
        
        {renderToggleButton()}

        {showAi && (
          <div className="card ai-card-premium ai-form-stacked">
            <div className="ch"><h3><i className="fa-solid fa-route" style={{ color: 'var(--brand-light)' }} /> Travel Optimizer</h3><span className="ai-tag ai-tag-pulsate"><i className="fa-solid fa-robot" /> AI POWERED</span></div>
            <div className="ai-form-row">
              <div className="ai-form-col-3">
                <div className="fg"><label className="fl">Mode</label><CustomSelect options={['Lowest Cost', 'Fastest', 'Best Value', 'Group Booking']} /></div>
              </div>
              <div className="ai-form-col-3">
                <div className="fg"><label className="fl">Port</label><CustomSelect options={['Singapore', 'Rotterdam', 'Dubai', 'Fujairah', 'Houston', 'Shanghai', 'Mumbai', 'Manila']} /></div>
              </div>
              <div className="ai-form-col-3">
                <div className="fg"><label className="fl">Crew Count</label><input type="number" className="fi" placeholder="4" /></div>
              </div>
            </div>
            <div className="form-row" style={{ marginTop: 15 }}><div className="fg"><label className="fl">Origins</label><input type="text" className="fi" placeholder="Manila, Mumbai, London" /></div></div>
            <button type="button" className="tbtn pri" style={{ width: '100%', justifyContent: 'center', padding: 12, marginTop: 20 }}><i className="fa-solid fa-magnifying-glass-dollar" /> Find Routes</button>
          </div>
        )}

        <div className="card">
          <div className="ch"><h3>Optimized Routes</h3></div>
          <div className="ai-form-row">
            <div className="ai-form-col-3">
              <div className="ai-stat-card">
                <div className="icon-wrap" style={{ background: '#64748b' }}><i className="fa-solid fa-money-bill" /></div>
                <div className="sc-info">
                  <div className="sl">CURRENT</div>
                  <div className="sv">$8,420</div>
                </div>
              </div>
            </div>
            <div className="ai-form-col-3">
              <div className="ai-stat-card">
                <div className="icon-wrap"><i className="fa-solid fa-bolt" /></div>
                <div className="sc-info">
                  <div className="sl">OPTIMIZED</div>
                  <div className="sv" style={{ color: '#2ecc71' }}>$6,180</div>
                </div>
              </div>
            </div>
            <div className="ai-form-col-3">
              <div className="ai-stat-card">
                <div className="icon-wrap" style={{ background: '#2ecc71' }}><i className="fa-solid fa-piggy-bank" /></div>
                <div className="sc-info">
                  <div className="sl">SAVINGS</div>
                  <div className="sv" style={{ color: '#2ecc71' }}>$2,240</div>
                  <div className="ss">26.6%</div>
                </div>
              </div>
            </div>
          </div>
          <div className="tw" style={{ marginTop: 20 }}><CmTableWrap><table><thead><tr><th>Crew</th><th>Route</th><th>Airline</th><th>Cost</th><th>Saving</th><th>Action</th></tr></thead><tbody>
            <tr><td>Michael Brown</td><td>LHR→IST→SIN</td><td>Turkish</td><td>$1,280</td><td><span style={{ color: '#2ecc71' }}>$570</span></td><td><button type="button" className="tbtn green" onClick={() => setOpenModal('m-approve')}><i className="fa-solid fa-check" /> Approve</button></td></tr>
          </tbody></table></CmTableWrap></div>
        </div>
      </div>
    );
  }

  if (activeScreen === 's-ai-forecast') {
    return (
      <div className="screen active" id="s-ai-forecast">
        <div className="info-bar"><i className="fa-solid fa-chart-line" /> Predict crew requirements. Strategic planning tool for budget and recruitment decisions.</div>
        
        {renderToggleButton()}

        {showAi && (
          <div className="card ai-card-premium ai-form-stacked">
            <div className="ch"><h3><i className="fa-solid fa-chart-line" style={{ color: 'var(--brand-light)' }} /> Manning Forecast</h3><span className="ai-tag ai-tag-pulsate"><i className="fa-solid fa-robot" /> AI POWERED</span></div>
            <div className="ai-form-row">
              <div className="ai-form-col-3">
                <div className="fg"><label className="fl">Period</label><CustomSelect options={['3 months', '6 months', '12 months', '24 months']} /></div>
              </div>
              <div className="ai-form-col-3">
                <div className="fg"><label className="fl">Fleet</label><CustomSelect options={['All', 'Bulk', 'Tanker', 'Container', 'LNG']} /></div>
              </div>
              <div className="ai-form-col-3">
                <div className="fg"><label className="fl">Scenario</label><CustomSelect options={['Base Case', 'Fleet Growth (+5)', 'Fleet Reduction (-3)', 'Trade Change']} /></div>
              </div>
            </div>
            <button type="button" className="tbtn pri" style={{ width: '100%', justifyContent: 'center', padding: 12, marginTop: 20 }}><i className="fa-solid fa-chart-line" /> Generate Forecast</button>
          </div>
        )}

        <div className="card">
          <div className="ch"><h3>Forecast Results</h3></div>
          <div className="ai-form-row">
            <div className="ai-form-col-4">
              <div className="ai-stat-card">
                <div className="icon-wrap"><i className="fa-solid fa-users" /></div>
                <div className="sc-info">
                  <div className="sl">CURRENT</div>
                  <div className="sv">1,892</div>
                </div>
              </div>
            </div>
            <div className="ai-form-col-4">
              <div className="ai-stat-card">
                <div className="icon-wrap"><i className="fa-solid fa-chart-line" /></div>
                <div className="sc-info">
                  <div className="sl">FORECAST (6M)</div>
                  <div className="sv" style={{ color: 'var(--brand-light)' }}>1,964</div>
                  <div className="ss">+72 needed</div>
                </div>
              </div>
            </div>
            <div className="ai-form-col-4">
              <div className="ai-stat-card">
                <div className="icon-wrap" style={{ background: '#f39c12' }}><i className="fa-solid fa-user-minus" /></div>
                <div className="sc-info">
                  <div className="sl">ATTRITION</div>
                  <div className="sv" style={{ color: '#f39c12' }}>8.2%</div>
                </div>
              </div>
            </div>
            <div className="ai-form-col-4">
              <div className="ai-stat-card">
                <div className="icon-wrap" style={{ background: '#e84545' }}><i className="fa-solid fa-user-plus" /></div>
                <div className="sc-info">
                  <div className="sl">RECRUIT NEED</div>
                  <div className="sv" style={{ color: '#e84545' }}>156</div>
                  <div className="ss">12 months</div>
                </div>
              </div>
            </div>
          </div>
          <div className="tw" style={{ marginTop: 20 }}><CmTableWrap><table><thead><tr><th>Rank</th><th>Current</th><th>Needed</th><th>Gap</th><th>Budget</th><th>Plan</th></tr></thead><tbody>
            <tr><td>Master</td><td>48</td><td>52</td><td><span className="b b-red">+4</span></td><td>$150K</td><td>2 internal + 2 external</td></tr>
            <tr><td>AB</td><td>192</td><td>208</td><td><span className="b b-red">+16</span></td><td>$48K</td><td>Manning agent recruitment</td></tr>
          </tbody></table></CmTableWrap></div>
        </div>
      </div>
    );
  }

  return null;
};

export const renderAiScreen = (props) => <RenderAiScreen {...props} />;
