import { Link } from 'react-router-dom';

const SUPPORT_EMAIL = 'hello@dexcentral.net';

export default function LandingFooter() {
  return (
    <footer className="site-footer">
      <div className="site-container site-footer-inner">
        <div className="site-footer-copy">
          <p>© 2026 DexCentral, a product of Charter Fleet Marine. ABN 75 706 581 894</p>
          <p>12 Maranoa St, Parramatta Park, Cairns QLD 4870,. ....Australia</p>
        </div>
        <div className="site-footer-links">
          <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
          <Link to="/privacy">Privacy</Link>
        </div>
      </div>
    </footer>
  );
}
