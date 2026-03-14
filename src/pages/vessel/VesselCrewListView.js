import React, { useState, useEffect } from 'react';
import { api } from '../../utils/api';
import { useAuth } from '../../contexts/AuthContext';
import toast from 'react-hot-toast';
import { Users, Calendar, UserCheck, AlertCircle } from 'lucide-react';
import './DailyCrewList.css';

const VesselCrewListView = () => {
  const { user } = useAuth();
  const [crewList, setCrewList] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    console.log('[VESSEL CREW LIST VIEW] Component mounted, user:', user);
    loadCrewList();
  }, []);

  const loadCrewList = async () => {
    try {
      setLoading(true);
      console.log('[FRONTEND] Loading crew list...');
      console.log('[FRONTEND] User:', user);
      const response = await api.get('/vessel/crew-list');
      console.log('[FRONTEND] Crew list response:', response);
      console.log('[FRONTEND] Crew list data:', response.data);
      setCrewList(response.data || []);
    } catch (error) {
      console.error('[FRONTEND] Load crew list error:', error);
      console.error('[FRONTEND] Error response:', error.response);
      console.error('[FRONTEND] Error data:', error.response?.data);
      toast.error(error.response?.data?.message || 'Failed to load crew list');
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
                <h1 className="text-white">VESSEL CREW LIST</h1>
              </div>
              <p className="text-slate-400 font-medium">View current onboard crew</p>
            </div>
          </div>
        </div>

        {/* Card */}
        <div className="bg-white rounded-3xl shadow-[0_18px_45px_rgba(15,23,42,0.08)] border border-slate-100 overflow-hidden">
          {loading ? (
            <div className="text-center py-16">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-sky-500 mx-auto"></div>
              <p className="mt-4 text-gray-600 font-medium">Loading crew list...</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-100">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                      Crew Member
                    </th>
                    <th className="px-6 py-3 text-left text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                      Rank
                    </th>
                    <th className="px-6 py-3 text-left text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                      Sign-On Date
                    </th>
                    <th className="px-6 py-3 text-left text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                      Sign-Off Date
                    </th>
                    <th className="px-6 py-3 text-left text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                      Upcoming Sign-Off
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-slate-100">
                  {crewList.map((assignment) => (
                    <tr key={assignment._id} className="hover:bg-slate-50/80 cursor-pointer">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">
                        <a
                          href={`/vessel/dashboard/onboard-profile/${assignment.crew?._id || assignment.crew}`}
                          className="text-sky-600 hover:text-sky-700 hover:underline"
                        >
                          {assignment.crew?.fullName || 'N/A'}
                        </a>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">
                        {assignment.crew?.rank || 'N/A'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">
                        {assignment.joiningDate
                          ? new Date(assignment.joiningDate).toLocaleDateString()
                          : 'N/A'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`px-2.5 py-1 text-[11px] font-semibold rounded-full ${
                            assignment.status === 'Active'
                              ? 'bg-emerald-50 text-emerald-600'
                              : assignment.status === 'Pending Joining'
                              ? 'bg-amber-50 text-amber-600'
                              : 'bg-slate-50 text-slate-600'
                          }`}
                        >
                          {assignment.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">
                        {assignment.signOffDate
                          ? new Date(assignment.signOffDate).toLocaleDateString()
                          : 'N/A'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        {assignment.signOffDate ? (() => {
                          const signOffDate = new Date(assignment.signOffDate);
                          const today = new Date();
                          const daysUntilSignOff = Math.ceil(
                            (signOffDate - today) / (1000 * 60 * 60 * 24)
                          );

                          if (daysUntilSignOff > 0 && daysUntilSignOff <= 30) {
                            return (
                              <span className="inline-flex items-center text-amber-600 text-xs font-semibold">
                                <AlertCircle className="h-3 w-3 mr-1" />
                                {daysUntilSignOff} days
                              </span>
                            );
                          }
                          if (daysUntilSignOff > 30) {
                            return (
                              <span className="text-slate-600 text-xs font-semibold">
                                {daysUntilSignOff} days
                              </span>
                            );
                          }
                          return <span className="text-slate-400 text-xs">Past</span>;
                        })() : (
                          <span className="text-slate-400 text-xs">Not scheduled</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {crewList.length === 0 && (
                <div className="text-center py-16 text-gray-500">
                  <Users className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                  <p className="font-medium">No crew members assigned to this vessel</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default VesselCrewListView;
