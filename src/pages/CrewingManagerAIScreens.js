import React from 'react';
import { CmTableWrap } from './CrewingManagerPortalDashboard';

export const renderAiScreen = ({ activeScreen, setOpenModal }) => {
  if (activeScreen === 's-ai-match') {
    return (
      <div className="screen active" id="s-ai-match">
        <div className="info-bar"><i className="fa-solid fa-brain" /> AI-powered crew matching — find optimal candidates based on qualifications, experience, and vessel requirements. Strategic tool for Crewing Manager recruitment decisions.</div>
        <div className="row">
          <div className="c2">
            <div className="card ai-glow">
              <div className="ch">
                <h3><i className="fa-solid fa-brain" style={{ color: '#a855f7' }} /> AI Matching Engine</h3>
                <span className="ai-tag"><i className="fa-solid fa-robot" /> AI POWERED</span>
              </div>
              <div className="form-row"><div className="fg"><label className="fl">Vessel</label><select className="fi"><option value="">— Select —</option><option>MV Pacific Star</option><option>MV Dragon Bulk</option><option>MV Atlantic Glory</option><option>MV Horizon Trader</option><option>MV Nordic Wave</option></select></div></div>
              <div className="form-row"><div className="fg"><label className="fl">Rank/Position</label><select className="fi"><option value="">— Select —</option><option>Master</option><option>Chief Officer</option><option>2nd Officer</option><option>3rd Officer</option><option>Chief Engineer</option><option>2nd Engineer</option><option>3rd Engineer</option><option>4th Engineer</option><option>Bosun</option><option>AB</option><option>OS</option></select></div></div>
              <div className="form-row"><div className="fg"><label className="fl">Vessel Type Experience</label><select className="fi"><option value="">— Select —</option><option>Any</option><option>Bulk Carrier</option><option>Tanker</option><option>Container</option><option>LNG</option><option>Offshore</option></select></div></div>
              <div className="form-row"><div className="fg"><label className="fl">Preferred Nationality</label><select className="fi"><option value="">— Select —</option><option>Any</option><option>British</option><option>Filipino</option><option>Indian</option><option>Russian</option><option>Chinese</option><option>Greek</option><option>Turkish</option><option>Ukrainian</option></select></div></div>
              <div className="form-row"><div className="fg"><label className="fl">Min Sea Service (months)</label><input type="number" className="fi" placeholder="36" /></div></div>
              <div className="fg"><label className="fl">Additional Requirements</label><textarea className="fi" rows={3} placeholder="ECDIS, DP, specific trade area..." /></div>
              <button type="button" className="tbtn pri" style={{ width: '100%', justifyContent: 'center', padding: 10 }}><i className="fa-solid fa-wand-magic-sparkles" /> Run AI Matching</button>
            </div>
          </div>
          <div className="c2">
            <div className="card">
              <div className="ch"><h3>AI Match Results</h3><div className="ca"><span className="ai-tag"><i className="fa-solid fa-robot" /> 5 Matches</span></div></div>
              <div className="tw"><CmTableWrap><table><thead><tr><th>#</th><th>Candidate</th><th>Score</th><th>Experience</th><th>Available</th><th>Agency</th><th>Action</th></tr></thead><tbody>
                <tr><td>1</td><td><strong>Michael Brown</strong></td><td><span style={{ color: '#2ecc71', fontWeight: 700 }}>94%</span></td><td>18 yrs</td><td><span className="b b-green">Now</span></td><td>Direct</td><td><button type="button" className="tbtn green" onClick={() => setOpenModal('m-approve')}><i className="fa-solid fa-check" /> Approve</button></td></tr>
                <tr><td>2</td><td><strong>James Wilson</strong></td><td><span style={{ color: '#2ecc71', fontWeight: 700 }}>89%</span></td><td>15 yrs</td><td><span className="b b-green">Now</span></td><td>ABC Manning</td><td><button type="button" className="tbtn green" onClick={() => setOpenModal('m-approve')}><i className="fa-solid fa-check" /> Approve</button></td></tr>
                <tr><td>3</td><td><strong>Kim Sung-Ho</strong></td><td><span style={{ color: '#f39c12', fontWeight: 700 }}>82%</span></td><td>12 yrs</td><td><span className="b b-gold">30 May</span></td><td>XYZ Crew</td><td><button type="button" className="tbtn green" onClick={() => setOpenModal('m-approve')}><i className="fa-solid fa-check" /> Approve</button></td></tr>
              </tbody></table></CmTableWrap></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (activeScreen === 's-ai-cert') {
    return (
      <div className="screen active" id="s-ai-cert">
        <div className="info-bar"><i className="fa-solid fa-wand-magic-sparkles" /> Predict certificate expiry risks and recommend proactive renewal schedules.</div>
        <div className="row">
          <div className="c2">
            <div className="card ai-glow">
              <div className="ch"><h3><i className="fa-solid fa-wand-magic-sparkles" style={{ color: '#a855f7' }} /> Prediction Engine</h3><span className="ai-tag"><i className="fa-solid fa-robot" /> AI POWERED</span></div>
              <div className="fg"><label className="fl">Scope</label><select className="fi"><option value="">— Select —</option><option>All Fleet</option><option>Selected Vessel</option><option>Selected Crew</option></select></div>
              <div className="fg"><label className="fl">Window</label><select className="fi"><option value="">— Select —</option><option>30 days</option><option>60 days</option><option>90 days</option><option>180 days</option><option>12 months</option></select></div>
              <div className="fg"><label className="fl">Certificate Types</label><select className="fi"><option value="">— Select —</option><option>All</option><option>STCW CoC</option><option>STCW CoP</option><option>Flag</option><option>Medical</option><option>GMDSS</option></select></div>
              <button type="button" className="tbtn pri" style={{ width: '100%', justifyContent: 'center', padding: 10 }}><i className="fa-solid fa-chart-line" /> Generate Predictions</button>
            </div>
          </div>
          <div className="c2">
            <div className="card">
              <div className="ch"><h3>Results</h3><div className="ca"><span className="ai-tag"><i className="fa-solid fa-robot" /> 28 Risks</span></div></div>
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
        </div>
      </div>
    );
  }

  if (activeScreen === 's-ai-rotation') {
    return (
      <div className="screen active" id="s-ai-rotation">
        <div className="info-bar"><i className="fa-solid fa-rotate" /> Optimize crew rotation schedules to minimize costs, reduce fatigue, and maintain compliance.</div>
        <div className="card ai-glow">
          <div className="ch"><h3><i className="fa-solid fa-rotate" style={{ color: '#a855f7' }} /> Rotation Optimizer</h3><span className="ai-tag"><i className="fa-solid fa-robot" /> AI POWERED</span></div>
          <div className="row">
            <div className="c3"><div className="fg"><label className="fl">Focus</label><select className="fi"><option value="">— Select —</option><option>Cost Minimization</option><option>Fatigue Reduction</option><option>Balanced</option><option>Compliance First</option></select></div></div>
            <div className="c3"><div className="fg"><label className="fl">Fleet</label><select className="fi"><option value="">— Select —</option><option>All Vessels</option><option>Bulk Carriers</option><option>Tankers</option><option>Container</option><option>LNG</option></select></div></div>
            <div className="c3"><div className="fg"><label className="fl">Horizon</label><select className="fi"><option value="">— Select —</option><option>3 months</option><option>6 months</option><option>12 months</option></select></div></div>
          </div>
          <button type="button" className="tbtn pri" style={{ padding: '10px 24px' }}><i className="fa-solid fa-cogs" /> Optimize</button>
          <hr className="section-divider" />
          <div className="row">
            <div className="c3"><div className="sc"><div className="sl">COST SAVINGS</div><div className="sv" style={{ color: '#2ecc71' }}>$42.8K</div><div className="ss">vs current</div></div></div>
            <div className="c3"><div className="sc"><div className="sl">FATIGUE INDEX</div><div className="sv" style={{ color: 'var(--brand-light)' }}>-15%</div><div className="ss">Improvement</div></div></div>
            <div className="c3"><div className="sc"><div className="sl">COMPLIANCE</div><div className="sv" style={{ color: '#2ecc71' }}>100%</div><div className="ss">MLC met</div></div></div>
          </div>
        </div>
      </div>
    );
  }

  if (activeScreen === 's-ai-wage') {
    return (
      <div className="screen active" id="s-ai-wage">
        <div className="info-bar"><i className="fa-solid fa-scale-balanced" /> Benchmark wages against industry standards and CBA rates. Strategic tool for salary policy decisions.</div>
        <div className="card ai-glow">
          <div className="ch"><h3><i className="fa-solid fa-scale-balanced" style={{ color: '#a855f7' }} /> Wage Benchmarking</h3><span className="ai-tag"><i className="fa-solid fa-robot" /> AI POWERED</span></div>
          <div className="row">
            <div className="c3"><div className="fg"><label className="fl">Benchmark</label><select className="fi"><option value="">— Select —</option><option>Industry Average</option><option>ITF CBA</option><option>IBF CBA</option><option>Regional Market</option><option>Top Quartile</option></select></div></div>
            <div className="c3"><div className="fg"><label className="fl">Rank</label><select className="fi"><option value="">— Select —</option><option>All Ranks</option><option>Officers Only</option><option>Ratings Only</option></select></div></div>
            <div className="c3"><div className="fg"><label className="fl">Vessel Type</label><select className="fi"><option value="">— Select —</option><option>All</option><option>Bulk</option><option>Tanker</option><option>Container</option><option>LNG</option></select></div></div>
          </div>
          <button type="button" className="tbtn pri" style={{ padding: '10px 24px' }}><i className="fa-solid fa-chart-bar" /> Run Benchmark</button>
          <hr className="section-divider" />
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
        <div className="card ai-glow">
          <div className="ch"><h3><i className="fa-solid fa-puzzle-piece" style={{ color: '#a855f7' }} /> Competency Gap Analysis</h3><span className="ai-tag"><i className="fa-solid fa-robot" /> AI POWERED</span></div>
          <div className="row">
            <div className="c3"><div className="fg"><label className="fl">Scope</label><select className="fi"><option value="">— Select —</option><option>Full Fleet</option><option>By Vessel</option><option>By Department</option><option>By Rank</option></select></div></div>
            <div className="c3"><div className="fg"><label className="fl">Framework</label><select className="fi"><option value="">— Select —</option><option>STCW</option><option>Company Standards</option><option>ISM Code</option><option>Flag State</option></select></div></div>
            <div className="c3"><div className="fg"><label className="fl">Include</label><select className="fi"><option value="">— Select —</option><option>All</option><option>Technical Only</option><option>Safety Only</option><option>Leadership Only</option></select></div></div>
          </div>
          <button type="button" className="tbtn pri" style={{ padding: '10px 24px' }}><i className="fa-solid fa-magnifying-glass-chart" /> Analyze</button>
          <hr className="section-divider" />
          <div className="row">
            <div className="c4"><div className="sc"><div className="sl">GAPS</div><div className="sv" style={{ color: '#e84545' }}>47</div></div></div>
            <div className="c4"><div className="sc"><div className="sl">CRITICAL</div><div className="sv" style={{ color: '#e84545' }}>8</div></div></div>
            <div className="c4"><div className="sc"><div className="sl">TRAINING NEEDED</div><div className="sv" style={{ color: '#f39c12' }}>23</div></div></div>
            <div className="c4"><div className="sc"><div className="sl">BUDGET IMPACT</div><div className="sv" style={{ color: 'var(--brand-light)' }}>$68K</div></div></div>
          </div>
          <div className="tw"><CmTableWrap><table><thead><tr><th>Area</th><th>Gaps</th><th>Critical</th><th>Cost</th><th>Priority</th><th>Action</th></tr></thead><tbody>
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
        <div className="card ai-glow">
          <div className="ch"><h3><i className="fa-solid fa-route" style={{ color: '#a855f7' }} /> Travel Optimizer</h3><span className="ai-tag"><i className="fa-solid fa-robot" /> AI POWERED</span></div>
          <div className="row">
            <div className="c3"><div className="fg"><label className="fl">Mode</label><select className="fi"><option value="">— Select —</option><option>Lowest Cost</option><option>Fastest</option><option>Best Value</option><option>Group Booking</option></select></div></div>
            <div className="c3"><div className="fg"><label className="fl">Port</label><select className="fi"><option value="">— Select —</option><option>Singapore</option><option>Rotterdam</option><option>Dubai</option><option>Fujairah</option><option>Houston</option><option>Shanghai</option><option>Mumbai</option><option>Manila</option></select></div></div>
            <div className="c3"><div className="fg"><label className="fl">Crew Count</label><input type="number" className="fi" placeholder="4" /></div></div>
          </div>
          <div className="form-row"><div className="fg"><label className="fl">Origins</label><input type="text" className="fi" placeholder="Manila, Mumbai, London" /></div></div>
          <button type="button" className="tbtn pri" style={{ padding: '10px 24px' }}><i className="fa-solid fa-magnifying-glass-dollar" /> Find Routes</button>
          <hr className="section-divider" />
          <div className="row">
            <div className="c3"><div className="sc"><div className="sl">CURRENT</div><div className="sv">$8,420</div></div></div>
            <div className="c3"><div className="sc"><div className="sl">OPTIMIZED</div><div className="sv" style={{ color: '#2ecc71' }}>$6,180</div></div></div>
            <div className="c3"><div className="sc"><div className="sl">SAVINGS</div><div className="sv" style={{ color: '#2ecc71' }}>$2,240</div><div className="ss">26.6%</div></div></div>
          </div>
          <div className="tw"><CmTableWrap><table><thead><tr><th>Crew</th><th>Route</th><th>Airline</th><th>Cost</th><th>Saving</th><th>Action</th></tr></thead><tbody>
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
        <div className="card ai-glow">
          <div className="ch"><h3><i className="fa-solid fa-chart-line" style={{ color: '#a855f7' }} /> Manning Forecast</h3><span className="ai-tag"><i className="fa-solid fa-robot" /> AI POWERED</span></div>
          <div className="row">
            <div className="c3"><div className="fg"><label className="fl">Period</label><select className="fi"><option value="">— Select —</option><option>3 months</option><option>6 months</option><option>12 months</option><option>24 months</option></select></div></div>
            <div className="c3"><div className="fg"><label className="fl">Fleet</label><select className="fi"><option value="">— Select —</option><option>All</option><option>Bulk</option><option>Tanker</option><option>Container</option><option>LNG</option></select></div></div>
            <div className="c3"><div className="fg"><label className="fl">Scenario</label><select className="fi"><option value="">— Select —</option><option>Base Case</option><option>Fleet Growth (+5)</option><option>Fleet Reduction (-3)</option><option>Trade Change</option></select></div></div>
          </div>
          <button type="button" className="tbtn pri" style={{ padding: '10px 24px' }}><i className="fa-solid fa-chart-line" /> Generate Forecast</button>
          <hr className="section-divider" />
          <div className="row">
            <div className="c4"><div className="sc"><div className="sl">CURRENT</div><div className="sv">1,892</div></div></div>
            <div className="c4"><div className="sc"><div className="sl">FORECAST (6M)</div><div className="sv" style={{ color: 'var(--brand-light)' }}>1,964</div><div className="ss">+72 needed</div></div></div>
            <div className="c4"><div className="sc"><div className="sl">ATTRITION</div><div className="sv" style={{ color: '#f39c12' }}>8.2%</div></div></div>
            <div className="c4"><div className="sc"><div className="sl">RECRUIT NEED</div><div className="sv" style={{ color: '#e84545' }}>156</div><div className="ss">12 months</div></div></div>
          </div>
          <div className="tw"><CmTableWrap><table><thead><tr><th>Rank</th><th>Current</th><th>Needed</th><th>Gap</th><th>Budget</th><th>Plan</th></tr></thead><tbody>
            <tr><td>Master</td><td>48</td><td>52</td><td><span className="b b-red">+4</span></td><td>$150K</td><td>2 internal + 2 external</td></tr>
            <tr><td>AB</td><td>192</td><td>208</td><td><span className="b b-red">+16</span></td><td>$48K</td><td>Manning agent recruitment</td></tr>
          </tbody></table></CmTableWrap></div>
        </div>
      </div>
    );
  }

  return null;
};
