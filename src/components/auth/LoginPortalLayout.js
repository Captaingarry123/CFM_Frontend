import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import '../../landing_page/landing.css';
import '../../landing_page/login-portal.css';

export const LOGIN_PORTAL_BG = { backgroundImage: 'url("/images/login-portal-bg.png")' };

export function LoginPortalBack({ to, onClick, children }) {
  const label = children || 'Back';
  if (onClick) {
    return (
      <button type="button" className="login-portal-back-link" onClick={onClick}>
        <ArrowLeft size={16} aria-hidden="true" />
        <span>{label}</span>
      </button>
    );
  }
  return (
    <Link to={to} className="login-portal-back-link">
      <ArrowLeft size={16} aria-hidden="true" />
      <span>{label}</span>
    </Link>
  );
}

export default function LoginPortalLayout({ children, width = 'md' }) {
  return (
    <div className="dexcentral-root login-portal-page" style={LOGIN_PORTAL_BG}>
      <section className="login-portal-shell">
        <div className={`login-portal-inner login-portal-inner--${width}`}>
          {children}
        </div>
      </section>
    </div>
  );
}

export function LoginPortalCard({ children }) {
  return <div className="login-portal-card">{children}</div>;
}

export function LoginPortalHeader({ title, subtitle, portalTitle, badge }) {
  return (
    <div className="login-portal-head login-portal-head--card">
      <img src="/logo_dex.png?v=3" alt="DexCentral" className="login-portal-logo" />
      {badge}
      <h1 className="login-portal-title">{title}</h1>
      {portalTitle ? <p className="login-portal-portal-title">{portalTitle}</p> : null}
      {subtitle ? <p className="login-portal-sub">{subtitle}</p> : null}
    </div>
  );
}

export function LoginPortalSubmit({ isLoading, label = 'Log in' }) {
  return (
    <button type="submit" disabled={isLoading} className="login-portal-submit">
      {isLoading ? (
        <>
          <span className="login-portal-spinner" aria-hidden="true" />
          Signing in...
        </>
      ) : (
        label
      )}
    </button>
  );
}
