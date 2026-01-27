import React, { useState, useEffect } from 'react';
import { api } from '../../utils/api';
import { useAuth } from '../../contexts/AuthContext';
import toast from 'react-hot-toast';
import { Users, Calendar, UserCheck, AlertCircle } from 'lucide-react';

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
    <div className="p-8">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-gray-900 flex items-center">
              <Users className="h-6 w-6 mr-2" />
              Vessel Crew List
            </h1>
            <p className="text-gray-600 mt-1">View current onboard crew</p>
          </div>

          {loading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
              <p className="mt-4 text-gray-600">Loading crew list...</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Crew Member
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Rank
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Sign-On Date
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Sign-Off Date
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Upcoming Sign-Off
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {crewList.map((assignment) => (
                    <tr key={assignment._id} className="hover:bg-gray-50 cursor-pointer">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <a
                          href={`/vessel/dashboard/onboard-profile/${assignment.crew?._id || assignment.crew}`}
                          className="text-primary-600 hover:text-primary-800 hover:underline"
                        >
                          {assignment.crew?.fullName || 'N/A'}
                        </a>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {assignment.crew?.rank || 'N/A'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {assignment.joiningDate
                          ? new Date(assignment.joiningDate).toLocaleDateString()
                          : 'N/A'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`px-2 py-1 text-xs font-semibold rounded-full ${
                            assignment.status === 'Active'
                              ? 'bg-green-100 text-green-800'
                              : assignment.status === 'Pending Joining'
                              ? 'bg-yellow-100 text-yellow-800'
                              : 'bg-gray-100 text-gray-800'
                          }`}
                        >
                          {assignment.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {assignment.signOffDate
                          ? new Date(assignment.signOffDate).toLocaleDateString()
                          : 'N/A'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {assignment.signOffDate ? (() => {
                          const signOffDate = new Date(assignment.signOffDate);
                          const today = new Date();
                          const daysUntilSignOff = Math.ceil((signOffDate - today) / (1000 * 60 * 60 * 24));
                          
                          if (daysUntilSignOff > 0 && daysUntilSignOff <= 30) {
                            return (
                              <span className="flex items-center text-orange-600">
                                <AlertCircle className="h-4 w-4 mr-1" />
                                {daysUntilSignOff} days
                              </span>
                            );
                          } else if (daysUntilSignOff > 30) {
                            return (
                              <span className="text-gray-600">
                                {daysUntilSignOff} days
                              </span>
                            );
                          } else {
                            return <span className="text-gray-400">Past</span>;
                          }
                        })() : (
                          <span className="text-gray-400">Not scheduled</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {crewList.length === 0 && (
                <div className="text-center py-12 text-gray-500">
                  <Users className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                  <p>No crew members assigned to this vessel</p>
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
