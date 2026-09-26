import { Link } from 'react-router-dom';
import { openProductPreview } from './productPreviewBus';

const LOGO = '/logo_dex.png?v=3';

export default function LandingFooter() {
  return (
    <footer className="site-footer">
      <div className="site-container">
        <div className="site-footer-main">
          <div className="site-footer-brand">
            <Link to="/" className="site-footer-logo">
              <img
                src={LOGO}
                alt="DexCentral"
                className="site-footer-logo-img"
              />
            </Link>
            <p className="site-footer-tagline">
              Ship management platform — crewing, vessels, operations, finance and compliance.
            </p>
          </div>

          <div className="site-footer-columns">
            <div className="site-footer-col">
              <h4>Platform</h4>
              <ul>
                <li><Link to="/#modules">All modules</Link></li>
                <li><Link to="/#ch-hr">HR / Crewing</Link></li>
                <li><Link to="/#ch-vessel">Vessel</Link></li>
                <li><Link to="/#ch-ops">Operations</Link></li>
                <li><Link to="/#ch-finance">Finance</Link></li>
              </ul>
            </div>
            <div className="site-footer-col">
              <h4>Portals</h4>
              <ul>
                <li><Link to="/#portals">Manning Agent</Link></li>
                <li><Link to="/#portals">Port Agent</Link></li>
                <li><Link to="/#portals">Seafarer</Link></li>
                <li><Link to="/seafarers">Manning Pool</Link></li>
              </ul>
            </div>
            <div className="site-footer-col">
              <h4>Company</h4>
              <ul>
                <li><Link to="/about">About</Link></li>
                <li><Link to="/portfolio">Portfolio</Link></li>
                <li>
                  <button type="button" className="site-footer-link-btn" onClick={openProductPreview}>
                    Product Preview
                  </button>
                </li>
                <li><Link to="/#showcase">Role impact</Link></li>
                <li><a href="mailto:hello@dexcentral.net">Email</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="site-footer-bottom">
          <span>© 2026 DexCentral</span>
          <div className="site-footer-bottom-links">
            <Link to="/privacy">Privacy</Link>
            <Link to="/#design-partners">Design partners</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
