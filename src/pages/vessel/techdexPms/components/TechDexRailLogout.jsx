import React, { useCallback, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { logoutPmsSession } from '../../../../utils/pmsSessionService';

export default function TechDexRailLogout({ onLogout }) {
  const navigate = useNavigate();
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = useCallback(async () => {
    if (loggingOut) return;
    setLoggingOut(true);

    onLogout?.();
    try {
      await logoutPmsSession();
    } catch (_) {
      /* session cleared locally */
    }

    if (window.opener && !window.opener.closed) {
      window.close();
      return;
    }

    window.close();
    window.setTimeout(() => {
      navigate('/vessel/login', { replace: true });
    }, 120);
  }, [loggingOut, navigate, onLogout]);

  return (
    <div className="rail-footer">
      <button
        type="button"
        className="rail-logout-btn"
        onClick={handleLogout}
        disabled={loggingOut}
        title="Sign out of TechDex PMS"
      >
        <i className={`fa-solid ${loggingOut ? 'fa-spinner fa-spin' : 'fa-right-from-bracket'}`} aria-hidden />
        <span>{loggingOut ? 'Signing out…' : 'Logout'}</span>
      </button>
    </div>
  );
}
