import React from 'react';
import { Link, useLocation } from 'react-router-dom';

/**
 * Shared public site footer matching the DexCentral website design.
 */
export default function WebsiteFooter() {
  const { pathname } = useLocation();
  const year = new Date().getFullYear();

  const handleHashClick = (targetPath, hashId) => {
    if (pathname === targetPath) {
      const el = document.getElementById(hashId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <Link
              className="logo"
              to="/"
              onClick={() => {
                if (pathname === '/') window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              <span className="logo-badge" aria-hidden="true">
                <img
                  src="/images/dexcentral-cube-transparent.png"
                  alt=""
                  className="logo-mark"
                />
              </span>
              <span>DEXCENTRAL</span>
            </Link>
            <p className="powered">
              Powered by <b>Charter Fleet Marine</b>
            </p>
          </div>
          <div>
            <h4>Platform</h4>
            <ul>
              <li>
                <Link to="/modules">Modules</Link>
              </li>
              <li>
                <Link to="/platform">Roles &amp; access</Link>
              </li>
              <li>
                <Link to="/platform#workflows" onClick={() => handleHashClick('/platform', 'workflows')}>
                  Workflows
                </Link>
              </li>
              <li>
                <Link to="/platform#partners" onClick={() => handleHashClick('/platform', 'partners')}>
                  Partner portals
                </Link>
              </li>
              <li>
                <Link to="/pricing">Pricing</Link>
              </li>
            </ul>
          </div>
          <div>
            <h4>Company</h4>
            <ul>
              <li>
                <Link to="/#story" onClick={() => handleHashClick('/', 'story')}>
                  Our story
                </Link>
              </li>
              <li>
                <a href="https://sky-nav.net" target="_blank" rel="noopener noreferrer">
                  SkyNav
                </a>
              </li>
              <li>
                <Link to="/#contact" onClick={() => handleHashClick('/', 'contact')}>
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4>Get in touch</h4>
            <ul>
              <li>
                <a href="mailto:hello@dexcentral.net">hello@dexcentral.net</a>
              </li>
              <li>
                <a href="https://www.dexcentral.net" target="_blank" rel="noopener noreferrer">
                  www.dexcentral.net
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="foot-base">
          <span>
            &copy; <span id="yr">{year}</span> DexCentral. A Charter Fleet Marine company.
          </span>
          <span>
            Designed and developed by <b>Charter Fleet Marine</b>
          </span>
        </div>
      </div>
    </footer>
  );
}
