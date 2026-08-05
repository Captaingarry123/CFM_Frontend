import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { HeartHandshake, LogOut } from 'lucide-react';
import { PARTNER_AUTH_KEY } from './ExternalPartnerLogin';

const ExternalPartnerDashboard = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');

  useEffect(() => {
    try {
      const raw = localStorage.getItem(PARTNER_AUTH_KEY);
      if (!raw) {
        navigate('/partner/login?force=1', { replace: true });
        return;
      }
      const parsed = JSON.parse(raw);
      setEmail(parsed?.email || 'Partner');
    } catch (_) {
      navigate('/partner/login?force=1', { replace: true });
    }
  }, [navigate]);

  const handleLogout = () => {
    try {
      localStorage.removeItem(PARTNER_AUTH_KEY);
    } catch (_) {
      // ignore
    }
    navigate('/login', { replace: true });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
      <header className="border-b border-slate-200/80 bg-white/80 backdrop-blur-sm">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <img src="/logo_dex.png?v=2" alt="DexCentral" className="h-10 w-auto" />
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-wider text-primary-600">
                External Partner
              </p>
              <h1 className="text-lg font-bold text-slate-900 truncate">Partner Portal</h1>
            </div>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
          >
            <LogOut className="h-4 w-4" />
            Log out
          </button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <div className="flex items-start gap-4">
            <div className="rounded-xl bg-primary-50 p-3 text-primary-700">
              <HeartHandshake className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">Welcome, {email}</h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed max-w-2xl">
                You are signed in to the External Partner portal. Shared collaboration tools and
                partner workflows will appear here as they are enabled for your organization.
              </p>
              <Link
                to="/login"
                className="inline-block mt-5 text-sm font-semibold text-primary-600 hover:text-primary-700 underline underline-offset-2"
              >
                Back to portal selection
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ExternalPartnerDashboard;
