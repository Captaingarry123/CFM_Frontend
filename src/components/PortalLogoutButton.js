import React from 'react';
import { LogOut } from 'lucide-react';
/* CSS loaded once via App.js (fixed order) to avoid mini-css-extract conflicts */

const PortalLogoutButton = ({ onClick, className = '', ...rest }) => (
  <button
    type="button"
    className={['portal-logout-btn', className].filter(Boolean).join(' ')}
    onClick={(event) => {
      event.preventDefault();
      event.stopPropagation();
      if (onClick) onClick(event);
    }}
    title="Logout"
    aria-label="Logout"
    {...rest}
  >
    <LogOut size={15} strokeWidth={2.2} aria-hidden />
  </button>
);

export default PortalLogoutButton;
