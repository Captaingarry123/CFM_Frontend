import { CLIENT_LOGIN_PORTALS } from '../constants/clientLoginPortals';
import { AppIcon } from '../landing_page/icons';

const PORTAL_ICONS = {
  'hr-crewing': 'users',
  technical: 'wrench',
  finance: 'wallet',
  administration: 'shield',
  warehouse: 'package',
  purchasing: 'cart',
};

/**
 * Grid of client department portals (HR/Crewing, Technical, Finance, etc.)
 */
export default function ClientPortalGrid({ onSelect, className = '' }) {
  return (
    <div className={`login-portal-grid ${className}`.trim()}>
      {CLIENT_LOGIN_PORTALS.map((p) => (
        <button
          key={p.id}
          type="button"
          onClick={() => onSelect(p.id)}
          className="login-portal-item"
        >
          <span className="login-portal-item-icon">
            <AppIcon name={PORTAL_ICONS[p.id] || 'briefcase'} size={22} />
          </span>
          <span>
            <span className="login-portal-item-label">{p.label}</span>
            <span className="login-portal-item-desc">{p.description}</span>
          </span>
        </button>
      ))}
    </div>
  );
}
