import React, { useState, useEffect } from 'react';
import { api } from '../../utils/api';
import { useAuth } from '../../contexts/AuthContext';
import toast from 'react-hot-toast';
import { Users, Calendar, ArrowRight } from 'lucide-react';
import './DailyCrewList.css';

const RelieversUpdate = () => {
  const { user } = useAuth();
  const [relievers, setRelievers] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadRelievers();
  }, []);

  const loadRelievers = async () => {
    try {
      setLoading(true);
      console.log('[FRONTEND RELIEVERS] Loading relievers...');
      console.log('[FRONTEND RELIEVERS] User:', user);
      const response = await api.get('/vessel/relievers');
      console.log('[FRONTEND RELIEVERS] Response:', response);
      console.log('[FRONTEND RELIEVERS] Data:', response.data);
      setRelievers(response.data || []);
    } catch (error) {
      console.error('[FRONTEND RELIEVERS] Error:', error);
      console.error('[FRONTEND RELIEVERS] Error response:', error.response);
      console.error('[FRONTEND RELIEVERS] Error data:', error.response?.data);
      toast.error(error.response?.data?.message || 'Failed to load relievers update');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="daily-crew-list-container w-full max-w-[100%] mx-auto px-2 sm:px-3 md:px-4 py-4 sm:py-6 min-h-screen bg-slate-50/50">
      <div className="max-w-[1600px] mx-auto">
        {/* Premium Header */}
        <div className="premium-vessel-header mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
            <div className="header-title-section">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2.5 bg-white/10 rounded-xl backdrop-blur-sm">
                  <Users className="h-7 w-7 text-sky-400" />
                </div>
                <h1 className="text-white">RELIEVERS UPDATE</h1>
              </div>
              <p className="text-slate-400 font-medium">
                View assigned reliever crew and replacement mapping
              </p>
            </div>
          </div>
        </div>

        {/* Card */}
        <div className="bg-white rounded-3xl shadow-[0_18px_45px_rgba(15,23,42,0.08)] border border-slate-100 overflow-hidden">
          {loading ? (
            <div className="text-center py-16">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-sky-500 mx-auto"></div>
              <p className="mt-4 text-gray-600 font-medium">Loading relievers...</p>
            </div>
          ) : (
            <div className="space-y-4 p-6">
              {relievers.map((assignment) => (
                <div
                  key={assignment._id}
                  className="border border-slate-100 rounded-2xl p-4 lg:p-5 bg-slate-50/70 hover:border-sky-200 hover:shadow-md transition-all"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="mb-3 p-3 bg-sky-50 rounded-xl border border-sky-100">
                        <div className="flex items-center flex-wrap gap-2 mb-2">
                          <h3 className="font-semibold text-slate-900">
                            {assignment.crew?.fullName || 'N/A'}
                          </h3>
                          <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-slate-900/5 text-slate-500">
                            {assignment.crew?.rank || 'N/A'}
                          </span>
                          <span className="text-[11px] text-slate-400 uppercase tracking-wide">
                            is being replaced by
                          </span>
                        </div>
                        {assignment.relieverName ? (
                          <div className="flex items-center gap-2 text-sm font-semibold text-sky-700">
                            <ArrowRight className="h-4 w-4" />
                            <span>{assignment.relieverName}</span>
                          </div>
                        ) : (
                          <div className="text-sm text-slate-500 italic">
                            Reliever not yet assigned
                          </div>
                        )}
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-2">
                        {assignment.signOffDate && (
                          <div className="flex items-center gap-2 text-sm text-slate-600">
                            <Calendar className="h-4 w-4 text-slate-500" />
                            <div>
                              <span className="font-semibold text-slate-800">
                                Sign-Off Date:{' '}
                              </span>
                              <span>
                                {new Date(assignment.signOffDate).toLocaleDateString()}
                              </span>
                            </div>
                          </div>
                        )}
                        {assignment.joiningDate && (
                          <div className="flex items-center gap-2 text-sm text-slate-600">
                            <Calendar className="h-4 w-4 text-emerald-500" />
                            <div>
                              <span className="font-semibold text-slate-800">
                                Expected Joining:{' '}
                              </span>
                              <span className="text-emerald-600 font-semibold">
                                {new Date(assignment.joiningDate).toLocaleDateString()}
                              </span>
                            </div>
                          </div>
                        )}
                      </div>

                      {(assignment.joiningNotes || assignment.signOffNote) && (
                        <div className="mt-3 px-3 py-2 bg-slate-50 rounded-xl border-l-4 border-sky-500">
                          <p className="text-[11px] font-semibold text-slate-700 mb-1 uppercase">
                            Office Remarks
                          </p>
                          {assignment.joiningNotes && (
                            <p className="text-xs sm:text-sm text-slate-600">
                              {assignment.joiningNotes}
                            </p>
                          )}
                          {assignment.signOffNote && (
                            <p className="text-xs sm:text-sm text-slate-600 mt-1">
                              {assignment.signOffNote}
                            </p>
                          )}
                        </div>
                      )}

                      {assignment.signOffReason && (
                        <p className="text-xs sm:text-sm text-slate-600 mt-2">
                          <span className="font-semibold text-slate-800">Sign-Off Reason: </span>
                          {assignment.signOffReason}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
              {relievers.length === 0 && (
                <div className="text-center py-16 text-gray-500">
                  <Users className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                  <p className="font-medium">No relievers assigned yet</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RelieversUpdate;
