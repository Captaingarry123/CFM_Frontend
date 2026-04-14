import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

/**
 * Placeholder route so existing HR/Crewing links don't break.
 * It currently redirects users to the full client details page.
 */
export default function AdminHrCrewingStaffDetails() {
  const navigate = useNavigate();
  const { clientId } = useParams();

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-3xl mx-auto rounded-2xl border border-slate-200 bg-white p-6">
        <button
          type="button"
          onClick={() => navigate('/admin/clients')}
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-slate-900 mb-4"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to clients
        </button>
        <h1 className="text-xl font-bold text-slate-900 mb-2">HR / Crewing Details</h1>
        <p className="text-sm text-slate-600 mb-4">
          Opening full client details page for this client.
        </p>
        <button
          type="button"
          onClick={() => navigate(`/admin/clients/${clientId}/details`, { replace: true })}
          className="px-4 py-2 rounded-lg bg-primary text-white font-semibold hover:bg-primary/90"
        >
          Open client details
        </button>
      </div>
    </div>
  );
}
