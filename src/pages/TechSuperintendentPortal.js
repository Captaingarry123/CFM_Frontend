import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const TechSuperintendentPortal = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [portalHtml, setPortalHtml] = useState('');

  const initials = useMemo(() => {
    const name = user?.staffName || user?.contactPerson || user?.fullName || user?.email || 'Tech Superintendent';
    return (
      name
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part.charAt(0).toUpperCase())
        .join('') || 'TS'
    );
  }, [user]);

  useEffect(() => {
    const handleMessage = (event) => {
      if (event.data?.type === 'ts-portal-logout') {
        logout();
        navigate('/client/login?portal=technical&role=tech-superintendent', { replace: true });
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [logout, navigate]);

  useEffect(() => {
    let cancelled = false;

    fetch(`${process.env.PUBLIC_URL || ''}/portals/tech-superintendent.html`)
      .then((res) => {
        if (!res.ok) throw new Error(`Failed to load Tech Superintendent portal (${res.status})`);
        return res.text();
      })
      .then((html) => {
        if (!cancelled) {
          setPortalHtml(html.replaceAll('__TS_INITIALS__', initials));
        }
      })
      .catch((err) => {
        console.error(err);
        if (!cancelled) {
          setPortalHtml(
            `<!DOCTYPE html><html><body style="font-family:system-ui;padding:24px;color:#b91c1c">Unable to load Tech Superintendent Portal.</body></html>`
          );
        }
      });

    return () => {
      cancelled = true;
    };
  }, [initials]);

  if (!portalHtml) {
    return (
      <div
        style={{
          width: '100%',
          height: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#f8fafc',
          color: '#64748b',
          fontFamily: 'Segoe UI, system-ui, sans-serif',
          fontSize: 14,
        }}
      >
        Loading Tech Superintendent Portal…
      </div>
    );
  }

  return (
    <iframe
      title="Tech Superintendent Portal"
      srcDoc={portalHtml}
      sandbox="allow-scripts allow-forms allow-modals"
      style={{ width: '100%', height: '100vh', border: 0, display: 'block', background: '#f8fafc' }}
    />
  );
};

export default TechSuperintendentPortal;
