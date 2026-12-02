import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

/**
 * Shared public site header matching the DexCentral website design.
 */
export default function WebsiteHeader({ light = false }) {
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const updateScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    return () => window.removeEventListener('scroll', updateScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const closeMenu = () => setMenuOpen(false);
  const handleHashLink = (targetPath, hashId) => {
    closeMenu();
    if (pathname === targetPath) {
      const el = document.getElementById(hashId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };
  const solid = scrolled || menuOpen;

  const headerClass = [
    'top',
    light ? 'light' : '',
    solid ? 'solid' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <header className={headerClass} id="top">
      <div className="wrap">
        <Link
          className="logo"
          to="/"
          aria-label="DexCentral home"
          onClick={() => {
            closeMenu();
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
        <button
          type="button"
          className="menu"
          aria-expanded={menuOpen}
          aria-controls="nav"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <line x1="6" y1="6" x2="18" y2="18" />
              <line x1="18" y1="6" x2="6" y2="18" />
            </svg>
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="8" y1="12" x2="21" y2="12" />
              <line x1="13" y1="18" x2="21" y2="18" />
            </svg>
          )}
        </button>
        <nav className={`nav${menuOpen ? ' open' : ''}`} id="nav" aria-label="Main">
          <Link
            to="/modules"
            aria-current={pathname === '/modules' ? 'page' : undefined}
            onClick={closeMenu}
          >
            Modules
          </Link>
          <Link
            to="/platform"
            aria-current={pathname === '/platform' ? 'page' : undefined}
            onClick={closeMenu}
          >
            Roles &amp; access
          </Link>
          <Link to="/#story" onClick={() => handleHashLink('/', 'story')}>
            Our story
          </Link>
          <Link
            to="/pricing"
            aria-current={pathname === '/pricing' ? 'page' : undefined}
            onClick={closeMenu}
          >
            Pricing
          </Link>
          <Link className="btn" to="/#contact" onClick={() => handleHashLink('/', 'contact')}>
            Book a demo
          </Link>
        </nav>
      </div>
    </header>
  );
}
