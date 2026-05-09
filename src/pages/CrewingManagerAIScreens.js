import React from 'react';

export const renderAiScreen = ({ activeScreen, setOpenModal }) => {
  if (activeScreen === 's-ai-match') {
    return (
      <div className="screen active" id="s-ai-match">
        <div className="info-bar"><i className="fa-solid fa-brain" /> AI-powered crew matching for strategic hiring.</div>
        <div className="card ai-glow">
          <div className="ch">
            <h3><i className="fa-solid fa-brain" style={{ color: '#a855f7' }} /> AI Crew Matching</h3>
            <span className="ai-tag"><i className="fa-solid fa-robot" /> AI POWERED</span>
          </div>
          <div className="tw">
            <table>
              <thead><tr><th>#</th><th>Candidate</th><th>Score</th><th>Experience</th><th>Available</th><th>Action</th></tr></thead>
              <tbody>
                <tr><td>1</td><td>Michael Brown</td><td><span className="b b-green">94%</span></td><td>18 yrs</td><td>Now</td><td><button className="tbtn green" onClick={() => setOpenModal('m-approve')}>Approve</button></td></tr>
                <tr><td>2</td><td>James Wilson</td><td><span className="b b-green">89%</span></td><td>15 yrs</td><td>Now</td><td><button className="tbtn green" onClick={() => setOpenModal('m-approve')}>Approve</button></td></tr>
                <tr><td>3</td><td>Kim Sung-Ho</td><td><span className="b b-gold">82%</span></td><td>12 yrs</td><td>30 May</td><td><button className="tbtn">Review</button></td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  if (activeScreen === 's-ai-cert') {
    return (
      <div className="screen active" id="s-ai-cert">
        <div className="info-bar"><i className="fa-solid fa-wand-magic-sparkles" /> AI certificate expiry predictor.</div>
        <div className="card ai-glow">
          <div className="ch"><h3><i className="fa-solid fa-wand-magic-sparkles" style={{ color: '#a855f7' }} /> AI Cert Expiry Predictor</h3><span className="ai-tag"><i className="fa-solid fa-robot" /> AI POWERED</span></div>
          <div className="tw">
            <table>
              <thead><tr><th>Crew</th><th>Certificate</th><th>Expiry</th><th>Risk</th><th>Budget Impact</th></tr></thead>
              <tbody>
                <tr><td>Ahmed Khan</td><td>STCW BST</td><td>28-Apr-26</td><td><span className="b b-red">High</span></td><td>$1,200</td></tr>
                <tr><td>Raj Patel</td><td>GMDSS</td><td>01-Jun-26</td><td><span className="b b-gold">Medium</span></td><td>$800</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  if (activeScreen === 's-ai-rotation') {
    return (
      <div className="screen active" id="s-ai-rotation">
        <div className="info-bar"><i className="fa-solid fa-rotate" /> AI rotation optimization.</div>
        <div className="card ai-glow">
          <div className="ch"><h3><i className="fa-solid fa-rotate" style={{ color: '#a855f7' }} /> AI Rotation Optimizer</h3><span className="ai-tag"><i className="fa-solid fa-robot" /> AI POWERED</span></div>
          <div className="row">
            <div className="c3"><div className="sc"><div className="sl">COST SAVINGS</div><div className="sv">$42.8K</div></div></div>
            <div className="c3"><div className="sc"><div className="sl">FATIGUE INDEX</div><div className="sv">-15%</div></div></div>
            <div className="c3"><div className="sc"><div className="sl">COMPLIANCE</div><div className="sv">100%</div></div></div>
          </div>
        </div>
      </div>
    );
  }

  if (activeScreen === 's-ai-wage') {
    return (
      <div className="screen active" id="s-ai-wage">
        <div className="info-bar"><i className="fa-solid fa-scale-balanced" /> AI wage benchmark against market and CBA.</div>
        <div className="card ai-glow">
          <div className="ch"><h3><i className="fa-solid fa-scale-balanced" style={{ color: '#a855f7' }} /> AI Wage Benchmarking</h3><span className="ai-tag"><i className="fa-solid fa-robot" /> AI POWERED</span></div>
          <div className="tw">
            <table>
              <thead><tr><th>Rank</th><th>Your Rate</th><th>Industry</th><th>Difference</th></tr></thead>
              <tbody>
                <tr><td>Master</td><td>$12,500</td><td>$13,200</td><td><span className="b b-red">-5.3%</span></td></tr>
                <tr><td>C/E</td><td>$10,800</td><td>$10,500</td><td><span className="b b-green">+2.9%</span></td></tr>
                <tr><td>AB</td><td>$1,800</td><td>$1,750</td><td><span className="b b-green">+2.9%</span></td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  if (activeScreen === 's-ai-gap') {
    return (
      <div className="screen active" id="s-ai-gap">
        <div className="info-bar"><i className="fa-solid fa-puzzle-piece" /> AI competency gap analysis.</div>
        <div className="card ai-glow">
          <div className="ch"><h3><i className="fa-solid fa-puzzle-piece" style={{ color: '#a855f7' }} /> AI Competency Gap</h3><span className="ai-tag"><i className="fa-solid fa-robot" /> AI POWERED</span></div>
          <div className="tw">
            <table>
              <thead><tr><th>Area</th><th>Gaps</th><th>Critical</th><th>Cost</th></tr></thead>
              <tbody>
                <tr><td>ECDIS</td><td>12</td><td><span className="b b-red">4</span></td><td>$18K</td></tr>
                <tr><td>High Voltage</td><td>8</td><td><span className="b b-gold">2</span></td><td>$12K</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  if (activeScreen === 's-ai-travel') {
    return (
      <div className="screen active" id="s-ai-travel">
        <div className="info-bar"><i className="fa-solid fa-route" /> AI travel optimizer for cost savings.</div>
        <div className="card ai-glow">
          <div className="ch"><h3><i className="fa-solid fa-route" style={{ color: '#a855f7' }} /> AI Travel Cost Optimizer</h3><span className="ai-tag"><i className="fa-solid fa-robot" /> AI POWERED</span></div>
          <div className="row">
            <div className="c3"><div className="sc"><div className="sl">CURRENT</div><div className="sv">$8,420</div></div></div>
            <div className="c3"><div className="sc"><div className="sl">OPTIMIZED</div><div className="sv">$6,180</div></div></div>
            <div className="c3"><div className="sc"><div className="sl">SAVINGS</div><div className="sv">$2,240</div></div></div>
          </div>
        </div>
      </div>
    );
  }

  if (activeScreen === 's-ai-forecast') {
    return (
      <div className="screen active" id="s-ai-forecast">
        <div className="info-bar"><i className="fa-solid fa-chart-line" /> AI forecast for future manning demand.</div>
        <div className="card ai-glow">
          <div className="ch"><h3><i className="fa-solid fa-chart-line" style={{ color: '#a855f7' }} /> AI Manning Forecast</h3><span className="ai-tag"><i className="fa-solid fa-robot" /> AI POWERED</span></div>
          <div className="tw">
            <table>
              <thead><tr><th>Rank</th><th>Current</th><th>Needed</th><th>Gap</th><th>Budget</th></tr></thead>
              <tbody>
                <tr><td>Master</td><td>48</td><td>52</td><td><span className="b b-red">+4</span></td><td>$150K</td></tr>
                <tr><td>AB</td><td>192</td><td>208</td><td><span className="b b-red">+16</span></td><td>$48K</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  return null;
};
