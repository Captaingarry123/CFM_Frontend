import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ProductPreviewModal from './ProductPreviewModal';

const LOGO = '/logo_dex.png?v=3';

export default function LandingNav({ current = '' }) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeMobileNav = useCallback(() => setMobileNavOpen(false), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navClassName = [
    mobileNavOpen ? 'nav-open' : '',
    scrolled ? 'scrolled' : '',
  ].filter(Boolean).join(' ');

  return (
    <>
      <nav id="nav" className={navClassName}>
        <Link to="/" className="logo" onClick={closeMobileNav}>
          <img
            src={LOGO}
            alt="DexCentral — Connecting Maritime Operations"
            className="logo-img"
          />
        </Link>
        <ul className="nav-links">
          <li><Link to="/#why" onClick={closeMobileNav}>Why one record</Link></li>
          <li><Link to="/#crew" onClick={closeMobileNav}>Who uses it</Link></li>
          <li><Link to="/#preview" onClick={closeMobileNav}>Product</Link></li>
          <li><Link to="/#contact" onClick={closeMobileNav}>Contact</Link></li>
        </ul>
        <button
          type="button"
          className="nav-mobile-toggle"
          aria-label={mobileNavOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileNavOpen}
          onClick={() => setMobileNavOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
      </nav>
      {mobileNavOpen ? (
        <button
          type="button"
          className="nav-mobile-backdrop"
          aria-label="Close menu"
          onClick={closeMobileNav}
        />
      ) : null}
      <ProductPreviewModal />
    </>
  );
}
