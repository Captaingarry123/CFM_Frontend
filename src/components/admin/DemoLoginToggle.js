import React, { useCallback, useState } from 'react';
import toast from 'react-hot-toast';
import { Loader2 } from 'lucide-react';
import { api } from '../../utils/api';
import useDemoLoginMode, { applyDemoLoginPayload } from '../../hooks/useDemoLoginMode';
import './DemoLoginToggle.css';

export default function DemoLoginToggle() {
  const { enabled } = useDemoLoginMode();
  const [saving, setSaving] = useState(false);

  const handleToggle = useCallback(async () => {
    if (saving) return;
    const nextVal = !enabled;
    setSaving(true);
    applyDemoLoginPayload({ enabled: nextVal }, { broadcast: true });
    try {
      const { data } = await api.patch('/demo-login', { enabled: nextVal });
      applyDemoLoginPayload(data, { broadcast: true });
      toast.success(
        data?.message
          || (data?.enabled
            ? 'Demo login ON — portals can sign in with filled demo email and password'
            : 'Demo login OFF — password is required again')
      );
    } catch (error) {
      applyDemoLoginPayload({ enabled }, { broadcast: true });
      toast.error(error.response?.data?.message || 'Could not update demo login');
    } finally {
      setSaving(false);
    }
  }, [enabled, saving]);

  return (
    <button
      type="button"
      role="switch"
      aria-checked={enabled}
      aria-label={enabled ? 'Turn demo login off' : 'Turn demo login on'}
      disabled={saving}
      onClick={handleToggle}
      className={`demo-login-toggle${enabled ? ' is-on' : ''}${saving ? ' is-saving' : ''}`}
      title={
        enabled
          ? 'Demo login is ON. Click to require passwords again.'
          : 'Demo login is OFF. Click to fill demo email and password on all portal logins.'
      }
    >
      <span className="demo-login-toggle__copy">
        <span className="demo-login-toggle__label">Demo login</span>
        <span className="demo-login-toggle__state">{enabled ? 'ON' : 'OFF'}</span>
      </span>
      <span className="demo-login-toggle__track" aria-hidden="true">
        <span className="demo-login-toggle__thumb">
          {saving ? <Loader2 className="demo-login-toggle__spin" size={11} /> : null}
        </span>
      </span>
    </button>
  );
}
