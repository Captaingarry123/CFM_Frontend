import { Link } from 'react-router-dom';
import { AppIcon } from '../icons';
import LoginPortalLayout, { LoginPortalCard } from '../../components/auth/LoginPortalLayout';

const DexCentralItems = [
  {
    to: '/client/login?force=1',
    label: 'Client Login',
    icon: 'user',
    description: 'Client portal — choose HR/Crewing, Operational/Technical, Finance, and more',
  },
  {
    to: '/vessel/login?force=1',
    label: 'Vessel Login',
    icon: 'ship',
    description: 'Onboard vessel access and operations',
  },
  {
    to: '/admin/login?force=1',
    label: 'Admin Login',
    icon: 'shield',
    description: 'Admin portal — system setup, user management, and security controls',
  },
  {
    to: '/partner/login?force=1',
    label: 'External Partner Login',
    icon: 'link',
    description: 'Portal for external collaborators, vendors, and partners',
  },
];

export default function DexCentralLogin() {
  return (
    <LoginPortalLayout width="lg">
      <div className="login-portal-head">
        <p className="login-portal-eyebrow">DexCentral Login</p>
        <h1 className="login-portal-title">Choose Your Portal</h1>
        <p className="login-portal-sub">You will be redirected to the secure login page.</p>
      </div>

      <LoginPortalCard>
        <div className="login-portal-grid">
          {DexCentralItems.map((item) => (
            <Link key={item.to} to={item.to} className="login-portal-item">
              <span className="login-portal-item-icon">
                <AppIcon name={item.icon} size={22} />
              </span>
              <span>
                <span className="login-portal-item-label">{item.label}</span>
                <span className="login-portal-item-desc">{item.description}</span>
              </span>
            </Link>
          ))}
        </div>
      </LoginPortalCard>

      <Link to="/" className="login-portal-back">
        Back to home
      </Link>
    </LoginPortalLayout>
  );
}
